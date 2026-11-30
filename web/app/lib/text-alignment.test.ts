import { describe, expect, it } from "vitest";
import { zettaPaperSections } from "../data/papers/zetta/paper";
import { alignedUnits } from "./text-alignment";
import { openwamPaperSections } from "../data/papers/openwam/paper";
import { memoirPaperSections } from "../data/papers/memoir/paper";
import { robomemoryPaperSections } from "../data/papers/robomemory/paper";
import { vJepa2PaperSections } from "../data/papers/v-jepa-2/paper";
import { wemPaperSections } from "../data/wem-paper";
import { sentenceEnds } from "../../../scripts/alignment-segments.mjs";

const blocks = zettaPaperSections.flatMap(s => s.blocks);
describe("bilingual correspondence", () => {
  it("preserves all source/translation characters in reviewed mappings", () => {
    const mapped = blocks.filter(b => alignedUnits(b).precision === "sentence");
    expect(mapped).toHaveLength(blocks.length);
    for (const b of mapped) {
      const { units } = alignedUnits(b);
      expect(units.map(u => u.english).join("")).toBe(b.english);
      expect(units.map(u => u.chinese).join("")).toBe(b.chinese);
    }
  });
  for (const [name, sections] of Object.entries({zetta:zettaPaperSections,openwam:openwamPaperSections,memoir:memoirPaperSections,robomemory:robomemoryPaperSections,vjepa:vJepa2PaperSections,wem:wemPaperSections})) {
    it(`${name}: complete body/appendix coverage with lossless source ranges`, () => {
      for (const section of sections) for (const block of section.blocks) {
        const result=alignedUnits(block);
        expect(result.precision,block.id).toBe("sentence");
        expect(result.units.map(u=>u.english).join(""),block.id).toBe(block.english);
        expect(result.units.map(u=>u.chinese).join(""),block.id).toBe(block.chinese);
        expect(result.units.every(u=>u.english.trim()&&u.chinese.trim()),block.id).toBeTruthy();
      }
    });
  }
  it("protects decimals, abbreviations, URLs, math and code during segmentation", () => {
    const source="See Fig. 2 and 11.1%. Use $a.b$ here. Visit https://example.org/a.b now.";
    expect(sentenceEnds(source)).toHaveLength(3);
    const code="```python\nx = 1.2\nprint(x)\n```\n";
    expect(sentenceEnds(code)).toEqual([code.length]);
  });
  it("groups two English sentences when the translation merges them", () => {
    const b = blocks.find(b => b.id === "zetta-s004")!;
    const last = alignedUnits(b).units.at(-1)!;
    expect(last.english).toContain("The experience adapts poorly");
    expect(last.english).toContain("As a result");
    expect(last.chinese).toContain("也难以适应");
  });
  it("falls back honestly for unknown blocks or stale boundaries", () => {
    const b = blocks.find(b => b.id === "zetta-s001")!;
    expect(alignedUnits({ ...b, id: "unknown" }).precision).toBe("paragraph");
    expect(alignedUnits({ ...b, chinese: "new translation" }).precision).toBe("paragraph");
  });
});
