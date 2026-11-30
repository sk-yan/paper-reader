import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {fingerprint,validateSections} from './validate-sentence-alignment.mjs';

function fixture(){
 const sections=['body','appendix'].map(id=>({id,blocks:[{id:id+'-block',sectionId:id,english:'First. Second.',chinese:'第一句。第二句。'}]}));
 const records=Object.fromEntries(sections.map(s=>{const b=s.blocks[0];return [b.id,{hash:fingerprint(b.english,b.chinese),ends:[[7,4],[b.english.length,b.chinese.length]],method:'reviewed'}];}));
 return {sections,records};
}
test('accepts complete source-preserving body and appendix mappings',()=>{
 const {sections,records}=fixture();const result=validateSections(sections,records);
 assert.deepEqual(result,{errors:[],blocks:2,groups:4});
});
test('rejects abstract/body-only registry with an unmapped appendix',()=>{
 const {sections,records}=fixture();delete records['appendix-block'];
 assert.ok(validateSections(sections,records).errors.some(e=>e.includes('missing alignment: appendix-block')));
});
test('rejects mappings after a translation edit',()=>{
 const {sections,records}=fixture();sections[1].blocks[0].chinese+='补充。';
 const errors=validateSections(sections,records).errors;
 assert.ok(errors.some(e=>e.includes('stale alignment')));
 assert.ok(errors.some(e=>e.includes('uncovered text')));
});
test('rejects non-monotone and incomplete offsets',()=>{
 const {sections,records}=fixture();records['body-block'].ends=[[7,4],[6,8]];
 assert.ok(validateSections(sections,records).errors.some(e=>e.includes('invalid bounds')));
 records['body-block'].ends=[[7,4]];
 assert.ok(validateSections(sections,records).errors.some(e=>e.includes('uncovered text')));
});
test('rejects duplicate IDs and empty groups',()=>{
 const {sections,records}=fixture();sections[1].blocks[0].id='body-block';
 assert.ok(validateSections(sections,records).errors.some(e=>e.includes('duplicate/missing block')));
 const b=sections[0].blocks[0];b.english=' A';b.chinese=' 甲';
 records[b.id]={hash:fingerprint(b.english,b.chinese),ends:[[1,1],[2,2]]};
 assert.ok(validateSections(sections,records).errors.some(e=>e.includes('empty group')));
});
test('CLI discovers a new route and fails closed on its missing appendix mapping',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'alignment-gate-test-'));
 try{
  const {sections,records}=fixture();
  fs.mkdirSync(path.join(root,'app/data/papers/fresh'),{recursive:true});
  fs.mkdirSync(path.join(root,'app/papers/fresh'),{recursive:true});
  fs.writeFileSync(path.join(root,'app/data/papers/fresh/paper.ts'),'export const body = '+JSON.stringify(sections)+';');
  fs.writeFileSync(path.join(root,'app/papers/fresh/page.tsx'),'import { body as paperSections } from "../../data/papers/fresh/paper";\nexport default function Page(){return <PaperReaderApp sections={paperSections}/>;}');
  const data=path.join(root,'app/data/sentence-alignments.json');fs.writeFileSync(data,JSON.stringify(records));
  const run=()=>spawnSync(process.execPath,['--experimental-strip-types',fileURLToPath(new URL('./validate-sentence-alignment.mjs',import.meta.url)),root,'--all'],{encoding:'utf8'});
  const good=run();assert.equal(good.status,0,good.stderr);assert.match(good.stdout,/2 blocks/);
  delete records['appendix-block'];fs.writeFileSync(data,JSON.stringify(records));
  const bad=run();assert.notEqual(bad.status,0);assert.match(bad.stderr,/missing alignment: appendix-block/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
