import { describe, expect, it } from "vitest";
import { cataloguePapers } from "./catalogue";
import { libraryPapers, publishedPapers } from "../data/library";
import { papersForTrack, researchTracks } from "./library";

const filters = { query: "", collection: "all", status: "all", read: "all" } as const;

describe("content-first catalogue", () => {
  it("assigns every active paper to a research track without copying entries", () => {
    const groups = researchTracks.map(t => papersForTrack(libraryPapers, t));
    expect(new Set(groups.flat())).toEqual(new Set(libraryPapers));
    for(const paper of libraryPapers) {
      expect(paper.archived).not.toBe(true);
      if (paper.href) expect(paper.href.replace(/\/$/,""), paper.slug).toBe(`/papers/${paper.slug}`);
      const notes = Object.entries(paper.trackNotes ?? {});
      expect(notes.length, paper.slug).toBeGreaterThan(0);
      const reasons = notes.map(([track,reason]) => {
        expect([...researchTracks] as string[]).toContain(track);
        expect(reason, paper.slug).toMatch(/[\u3400-\u9fff]/u);
        return reason.trim().replace(/\s+/g," ");
      });
      expect(new Set(reasons).size, paper.slug).toBe(notes.length);
      for(const track of researchTracks) {
        expect(papersForTrack(libraryPapers,track).filter(p=>p.slug===paper.slug))
          .toHaveLength(paper.trackNotes?.[track] ? 1 : 0);
      }
    }
  });
  it("never forks a paper identity or slug for a second track or new arXiv revision", () => {
    const identities = publishedPapers.map(p=>{
      const url = new URL(p.publication.url);
      const id = url.hostname === "arxiv.org" && /^\/(?:abs|pdf)\/(.+?)(?:v\d+)?(?:\.pdf)?\/?$/.exec(url.pathname);
      return id ? "arxiv:"+id[1] : p.publication.url.toLowerCase().replace(/\/$/,"");
    });
    expect(new Set(identities).size).toBe(publishedPapers.length);
    expect(new Set(publishedPapers.map(p=>p.slug)).size).toBe(publishedPapers.length);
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
