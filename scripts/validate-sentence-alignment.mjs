#!/usr/bin/env node
// Read-only structural gate. Run with Node >=22.13 and --experimental-strip-types.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export function fingerprint(en,zh) {
  let h=2166136261;
  const text=en+'\u0000'+zh;
  for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
  return (h>>>0).toString(16);
}

export function validateSections(sections, registry, seen=new Set()) {
  const errors=[], sectionIds=new Set();let blocks=0,groups=0;
  if(!Array.isArray(sections)||!sections.length)return {errors:['empty sections'],blocks,groups};
  for(const section of sections){
    if(!section.id||sectionIds.has(section.id))errors.push('duplicate/missing section: '+section.id);
    sectionIds.add(section.id);
    if(!Array.isArray(section.blocks)||!section.blocks.length){errors.push('empty section: '+section.id);continue;}
    for(const b of section.blocks){
      blocks++;
      if(!b.id||seen.has(b.id))errors.push('duplicate/missing block: '+b.id);
      seen.add(b.id);
      if(b.sectionId!==section.id)errors.push('section mismatch: '+b.id);
      if(typeof b.english!=='string'||typeof b.chinese!=='string'||!b.english.trim()||!b.chinese.trim()){errors.push('missing bilingual text: '+b.id);continue;}
      const r=registry[b.id];
      if(!r){errors.push('missing alignment: '+b.id);continue;}
      if(r.hash!==fingerprint(b.english,b.chinese))errors.push('stale alignment: '+b.id);
      if(!Array.isArray(r.ends)||!r.ends.length){errors.push('empty alignment: '+b.id);continue;}
      let e=0,z=0;
      for(const pair of r.ends){
        if(!Array.isArray(pair)||pair.length!==2){errors.push('invalid pair: '+b.id);break;}
        const [ne,nz]=pair;
        if(!Number.isInteger(ne)||!Number.isInteger(nz)||ne<=e||nz<=z||ne>b.english.length||nz>b.chinese.length){errors.push('invalid bounds: '+b.id);break;}
        if(!b.english.slice(e,ne).trim()||!b.chinese.slice(z,nz).trim())errors.push('empty group: '+b.id);
        e=ne;z=nz;groups++;
      }
      if(e!==b.english.length||z!==b.chinese.length)errors.push('uncovered text: '+b.id);
    }
  }
  return {errors,blocks,groups};
}

export async function sectionsForRoute(appRoot,slug) {
  if(!/^[a-z0-9][a-z0-9-]*$/.test(slug))throw Error('Invalid slug');
  const route=path.join(appRoot,'app/papers',slug,'page.tsx');
  const text=fs.readFileSync(route,'utf8');
  const variable=text.match(/\bsections\s*=\s*\{\s*(\w+)\s*\}/)?.[1];
  if(!variable)throw Error('Cannot resolve sections prop: '+slug);
  for(const match of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']([^"']+)["']/g)){
    for(const item of match[1].split(',')){
      const [exported,alias]=item.trim().split(/\s+as\s+/);
      if((alias||exported)!==variable)continue;
      if(!match[2].startsWith('.'))throw Error('Unsupported sections import; use the site TS runner explicitly: '+slug);
      const base=path.resolve(path.dirname(route),match[2]);
      const file=[base,base+'.ts',base+'.tsx',path.join(base,'index.ts')].find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
      if(!file||path.relative(appRoot,file).startsWith('..'))throw Error('Missing/outside-app sections module: '+slug);
      const module=await import(pathToFileURL(file).href);
      return module[exported];
    }
  }
  throw Error('Cannot resolve imported sections: '+slug);
}

export async function main(args) {
  if(args.length!==2)throw Error('Usage: validate-sentence-alignment.mjs <app-root> <slug|--all>');
  const root=path.resolve(args[0]),target=args[1];
  const registry=JSON.parse(fs.readFileSync(path.join(root,'app/data/sentence-alignments.json'),'utf8'));
  const routes=path.join(root,'app/papers');
  const slugs=target==='--all'?fs.readdirSync(routes).filter(s=>fs.existsSync(path.join(routes,s,'page.tsx'))).sort():[target];
  if(!slugs.length)throw Error('No paper routes');
  const seen=new Set();let blocks=0,groups=0;const errors=[];
  for(const slug of slugs){
    const result=validateSections(await sectionsForRoute(root,slug),registry,seen);
    errors.push(...result.errors.map(e=>slug+': '+e));blocks+=result.blocks;groups+=result.groups;
  }
  if(errors.length)throw Error(errors.join('\n'));
  console.log('PASS: '+slugs.length+' routes; '+blocks+' blocks; '+groups+' aligned groups (stored-content coverage only)');
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  main(process.argv.slice(2)).catch(e=>{console.error('FAIL: '+e.message);process.exitCode=1;});
}
