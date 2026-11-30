// Source offsets, not rendered line numbers. Never split math, code or URLs.
export function sentenceEnds(text) {
  const protectedRanges = [];
  const protectedPattern = /```[\s\S]*?```|~~~[\s\S]*?~~~|\$\$[\s\S]*?\$\$|\$[^$\n]+\$|`[^`\n]+`|https?:\/\/[^\s)\]]+/g;
  for (const m of text.matchAll(protectedPattern)) protectedRanges.push([m.index, m.index + m[0].length]);
  const inside = i => protectedRanges.some(([a,b]) => i >= a && i < b);
  const ends = [];
  for (let i=0;i<text.length;i++) {
    if (inside(i)) continue;
    const c=text[i];
    const lineStart=text.lastIndexOf('\n',i-1)+1;
    // GFM table rows are structural units; abbreviations inside cells are not boundaries.
    if (text.slice(lineStart,i+1).trimStart().startsWith('|')) {
      if (c==='\n') ends.push(i+1);
      continue;
    }
    if (c === '\n' && (text[i+1] === '\n' || /^\s*(?:[-*+] |\d+[.)] |\||#{1,6} )/.test(text.slice(i+1)))) { ends.push(i+1); continue; }
    if (!/[.!?。！？]/.test(c)) continue;
    if (c === '.' && (/\d/.test(text[i-1]||'') && /\d/.test(text[i+1]||''))) continue;
    if (c === '.' && /(?:^|\n)\s*\d+\.$/.test(text.slice(0,i+1))) continue;
    if (c === '.' && /(?:\b(?:Fig|Figs|Eq|Eqs|Sec|Secs|Tab|Dr|Mr|Ms|Prof|vs|al|et|i\.e|e\.g)|\b[A-Z])\.$/i.test(text.slice(0,i+1))) continue;
    let j=i+1; while (/["'”’）)*_]/.test(text[j]||'') && j<text.length) j++;
    if (c==='.' && j<text.length && !/\s/.test(text[j])) continue;
    while (j<text.length && /[ \t]/.test(text[j])) j++;
    ends.push(j); i=j-1;
  }
  const result=[]; let start=0;
  for(const end of [...new Set([...ends,text.length])].sort((a,b)=>a-b)) {
    if(text.slice(start,end).trim()) {result.push(end);start=end;}
  }
  if(result.length) result[result.length-1]=text.length;
  return result.length ? result : [text.length];
}
export function fingerprint(en,zh) {
  let h=2166136261;
  const text=en+'\u0000'+zh;
  for(let i=0;i<text.length;i++) h=Math.imul(h^text.charCodeAt(i),16777619);
  return (h>>>0).toString(16);
}
