import { describe, expect, it } from "vitest";
import { cataloguePapers } from "./catalogue";
import { libraryPapers } from "../data/library";
import { papersForTrack, researchTracks } from "./library";

const filters = { query: "", collection: "all", status: "all", read: "all" } as const;

describe("content-first catalogue", () => {
  it("assigns every active paper to a research track without copying entries", () => {
    const groups = researchTracks.map(t => papersForTrack(libraryPapers, t));
    expect(new Set(groups.flat())).toEqual(new Set(libraryPapers));
    expect(groups.map(g => g.length)).toEqual([23,15]);
    expect(groups[0].filter(p => groups[1].includes(p))).toHaveLength(6);
    for(const paper of libraryPapers) expect(paper.archived).not.toBe(true);
  });
  it("uses the same canonical slug and read mark on both desks", () => {
    const marks = new Set(["zetta"]);
    for (const t of researchTracks) {
      const group = papersForTrack(libraryPapers,t);
      const result = cataloguePapers(group,{...filters,read:"read"},marks);
      expect(result.map(p=>p.href)).toEqual(["/papers/zetta"]);
      expect(cataloguePapers(group,{...filters,read:"unread"},marks)).not.toContain(result[0]);
    }
    expect([...marks]).toEqual(["zetta"]);
  });
  it("includes all papers, sorted by date without mutating source data", () => {
    const before = [...libraryPapers];
    const actual = cataloguePapers(libraryPapers, filters, new Set());
    expect(actual).toHaveLength(libraryPapers.length);
    expect(actual.map((p) => p.updatedAt)).toEqual(actual.map((p) => p.updatedAt).sort().reverse());
    expect(libraryPapers).toEqual(before);
  });
  it("composes keyword, topic, workflow, and personal-read filters", () => {
    const read = new Set(["worldevolver"]);
    expect(cataloguePapers(libraryPapers, { ...filters, query: "WorldEvolver", collection: "world-models", status: "completed", read: "read" }, read).map((p) => p.slug)).toEqual(["worldevolver"]);
    expect(cataloguePapers(libraryPapers, { ...filters, query: "WorldEvolver", read: "unread" }, read)).toEqual([]);
    expect(cataloguePapers(libraryPapers, { ...filters, status: "queued" }, read)).toEqual([]);
    expect(cataloguePapers(libraryPapers, { ...filters, read: "unread" }, read)).toHaveLength(libraryPapers.length - read.size);
  });
  it("keeps an empty topic empty instead of displaying unrelated papers", () => {
    expect(cataloguePapers(libraryPapers, { ...filters, collection: "latent-reasoning" }, new Set())).toEqual([]);
    expect(cataloguePapers(libraryPapers, { ...filters, query: "nonexistent-paper" }, new Set())).toEqual([]);
  });
});
