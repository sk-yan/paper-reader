import { describe, expect, it } from "vitest";
import { zettaPaperSections } from "../data/papers/zetta/paper";
import { alignedUnits } from "./text-alignment";

const blocks = zettaPaperSections.flatMap(s => s.blocks);
describe("bilingual correspondence", () => {
  it("preserves all source/translation characters in reviewed mappings", () => {
    const mapped = blocks.filter(b => alignedUnits(b).precision === "sentence");
    expect(mapped.map(b => b.id)).toEqual(["zetta-s001", "zetta-f001", "zetta-s002", "zetta-s003", "zetta-s004", "zetta-s005", "zetta-s006"]);
    for (const b of mapped) {
      const { units } = alignedUnits(b);
      expect(units.map(u => u.english).join("")).toBe(b.english);
      expect(units.map(u => u.chinese).join("")).toBe(b.chinese);
    }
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
