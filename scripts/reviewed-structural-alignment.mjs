// Reviewed against both source strings. Shared algorithm step IDs and table
// row semantics are stronger anchors than multilingual embedding similarity.
const algorithms=new Set(['memoir-restored-algorithm-1','memoir-restored-algorithm-2','memoir-restored-algorithm-3','robomemory-algorithm1-source','robomemory-algorithm2-source','zetta-a002','zetta-a003']);
export function reviewedStructure(block) {
 if(algorithms.has(block.id)) {
  const markers=t=>[...t.matchAll(/^(?:\s*)(\d+\.?|-) /gm)].map(m=>({at:m.index,label:m[1]}));
  const e=markers(block.english),z=markers(block.chinese);
  if(e.length!==z.length||e.some((x,i)=>x.label!==z[i].label))throw Error('Algorithm markers changed: '+block.id);
  const eTitle=block.english.indexOf('\n\n')+2,zTitle=block.chinese.indexOf('\n\n')+2;
  return [[eTitle,zTitle],...e.map((x,i)=>[x.at,z[i].at]),[block.english.length,block.chinese.length]].filter(([a,b],i,rows)=>i===0||a>rows[i-1][0]&&b>rows[i-1][1]);
 }
 if(block.id==='v-jepa-2-s4-t2') {
  const e=block.english,z=block.chinese;
  const er=[...e.matchAll(/^\|.*$/gm)],zr=[...z.matchAll(/^\|.*$/gm)];
  if(er.length!==9||zr.length!==8)throw Error('V-JEPA Table2 layout changed');
  // English has a grouped header plus Method subheader; Chinese has one combined header.
  const captionE=[e.indexOf(' All models'),e.indexOf(' Given image'),e.indexOf(' Success rates'),er[0].index];
  const captionZ=[z.indexOf('模型部署'),z.indexOf('给定任务'),z.indexOf('各成功率'),zr[0].index];
  return [...captionE.map((x,i)=>[x,captionZ[i]]),[er[3].index,zr[2].index],...er.slice(4).map((x,i)=>[x.index,zr[i+3].index]),[e.length,z.length]];
 }
 return null;
}
