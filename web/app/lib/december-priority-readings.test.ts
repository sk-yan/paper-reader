import {describe, it, expect} from "vitest";
import {readFileSync} from "node:fs";
import {libraryPapers} from "../data/library";
import {discoveryDigests} from "../data/discovery";
import {paperSections} from "../data/papers/lapa/paper";
import {reportMarkdown as lapa} from "../data/papers/lapa/report";
import {reportMarkdown as evo} from "../data/papers/embodievo/report";
import {contentRights} from "../data/content-rights";

describe("December 3 priority readings",()=>{
  it("resolves both essential cards once by their exact reviewed version",()=>{
    const issue=discoveryDigests.find(d=>d.date==="2026-12-03")!;
    const picks=issue.priorities.filter(p=>p.readingGuide?.essential);
    expect(picks.map(p=>p.id).sort()).toEqual(["2612.03276","2612.04158"]);
    for(const pick of picks){
      const candidate=issue.candidates.find(c=>c.id===pick.id)!;
      expect(libraryPapers.filter(p=>p.publication.url===candidate.url && p.status==="completed")).toHaveLength(1);
    }
  });
  it("keeps reports in sync, retains all LAPA figures, tables and appendix sections",()=>{
    for(const [slug,md] of [["lapa",lapa],["embodievo",evo]] as const){
      expect(readFileSync(`../readings/${slug}/report.md`,"utf8").replaceAll("../../web/public/","/")).toBe(md);
      expect(md.match(/^## \d+\./gm)).toHaveLength(13);
      expect(md.match(/^### 题\d+：/gm)).toHaveLength(10);
      for(const section of md.split(/^## \d+\./m).slice(1)) expect(section).toContain("**导师解读**");
    }
    const blocks=paperSections.flatMap(s=>s.blocks);
    expect(blocks.filter(b=>b.imageSrc)).toHaveLength(11);
    expect(blocks.filter(b=>b.kind==="table")).toHaveLength(33);
    for(let i=1;i<=18;i++)expect(paperSections.some(s=>s.id===`lapa-S${i}`)).toBe(true);
    expect(blocks.every(b=>!/[⟦⟧]/.test(b.english+b.chinese))).toBe(true);
    expect(contentRights.lapa.decision).toBe("include");
    expect(contentRights.embodievo.decision).toBe("exclude");
  });
});
