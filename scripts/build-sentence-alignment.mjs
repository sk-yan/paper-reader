// Build-time only: no model/API code is shipped to the browser.
// Usage: ALIGN_RUNTIME=/temporary/node_modules/@huggingface/transformers/src/transformers.js
// ALIGN_CACHE=/temporary/cache node --experimental-strip-types scripts/build-sentence-alignment.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sentenceEnds, fingerprint } from './alignment-segments.mjs';
import { reviewedStructure } from './reviewed-structural-alignment.mjs';
const root=process.cwd();
const {pipeline,env}=await import(pathToFileURL(process.env.ALIGN_RUNTIME).href);
env.cacheDir=process.env.ALIGN_CACHE;
const model=await pipeline('feature-extraction','Xenova/paraphrase-multilingual-MiniLM-L12-v2',{dtype:'q8'});
const data=path.join(root,'web/app/data');
const files=['paper.ts','wem-paper.ts',...fs.readdirSync(path.join(data,'papers')).map(p=>`papers/${p}/paper.ts`)];
const blocks=[];
for(const f of files){const m=await import(pathToFileURL(path.join(data,f)).href);const sections=Object.values(m).find(Array.isArray);for(const s of sections) for(const b of s.blocks) blocks.push({...b,paper:f,section:s.id});}
function pieces(text,ends){let a=0;return ends.map(b=>{const s=text.slice(a,b);a=b;return s;});}
const clean=s=>s.replace(/\$([^$]+)\$/g,' $1 ').replace(/https?:\/\/\S+/g,' ').replace(/[#*_`|]/g,' ').slice(0,1500);
const items=blocks.map(b=>({...b,en:sentenceEnds(b.english),zh:sentenceEnds(b.chinese)}));
const all=[...new Set(items.flatMap(b=>[...pieces(b.english,b.en),...pieces(b.chinese,b.zh)]).map(clean))];
const cachePath=path.join(process.env.ALIGN_CACHE,'embeddings.json');
const cache=fs.existsSync(cachePath)?JSON.parse(fs.readFileSync(cachePath,'utf8')):{};
const missing=all.filter(s=>!cache[s]);
for(let i=0;i<missing.length;i+=12){const batch=missing.slice(i,i+12);const vectors=(await model(batch,{pooling:'mean',normalize:true,truncation:true,max_length:256})).tolist();batch.forEach((s,k)=>cache[s]=vectors[k]);if(i%120===0){console.log('Embedded',i,'/',missing.length);fs.writeFileSync(cachePath,JSON.stringify(cache));}}
fs.writeFileSync(cachePath,JSON.stringify(cache));
function average(v){const a=v[0].map((_,k)=>v.reduce((s,x)=>s+x[k],0)/v.length);const n=Math.hypot(...a);return a.map(x=>x/n);}
const dot=(a,b)=>a.reduce((s,x,k)=>s+x*b[k],0);
const output={},review=[];
for(const b of items){
 const e=pieces(b.english,b.en),z=pieces(b.chinese,b.zh),ev=e.map(s=>cache[clean(s)]),zv=z.map(s=>cache[clean(s)]),n=e.length,m=z.length;
 const dp=Array.from({length:n+1},()=>Array(m+1).fill(Infinity)),prev=Array.from({length:n+1},()=>Array(m+1));dp[0][0]=0;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(Number.isFinite(dp[i][j]))for(let a=1;a<=Math.min(n-i,m-j===1?n-i:3);a++)for(let c=1;c<=Math.min(m-j,n-i===1?m-j:3);c++){
  const sim=dot(average(ev.slice(i,i+a)),average(zv.slice(j,j+c)));
  const cost=(1-sim)*(a+c)/2+0.09*(a+c-2);
  if(dp[i][j]+cost<dp[i+a][j+c]){dp[i+a][j+c]=dp[i][j]+cost;prev[i+a][j+c]=[i,j,sim];}
 }
 let i=n,j=m;const groups=[],scores=[];
 while(i||j){const p=prev[i][j];if(!p)throw Error('no path '+b.id);groups.unshift([b.en[i-1],b.zh[j-1]]);scores.unshift(p[2]);i=p[0];j=p[1];}
 const structural=reviewedStructure(b);
 output[b.id]={hash:fingerprint(b.english,b.chinese),ends:structural??groups,method:structural?'reviewed-structure':'semantic'};
 if(n!==m||Math.min(...scores)<0.50||/\n|```|\|/.test(b.english))review.push({id:b.id,paper:b.paper,kind:b.kind,n,m,groups,scores,en:e,zh:z});
}
fs.writeFileSync(path.join(root,'web/app/data/sentence-alignments.json'),JSON.stringify(output,null,2)+'\n');
fs.writeFileSync(path.join(process.env.ALIGN_CACHE,'review.json'),JSON.stringify(review,null,2));
console.log(JSON.stringify({blocks:blocks.length,groups:Object.values(output).reduce((s,b)=>s+b.ends.length,0),review:review.length}));
