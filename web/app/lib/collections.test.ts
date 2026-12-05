import { describe, expect, it } from "vitest";
import { libraryPapers, publishedPapers } from "../data/library";
import { paperCollections } from "../data/collections";
import {
  papersForCollection,
  summarizeNonEmptyCollections,
} from "./collections";

describe("paper collections", () => {
  it("keeps historical reports reachable but outside the formal catalogue", () => {
    const archived = publishedPapers.filter(p => p.archived);
    expect(archived.map(p => p.slug).sort()).toEqual(["gems", "leanwam", "reset", "skillplumber"]);
    for (const paper of archived) {
      expect(paper.href).toBe(`/papers/${paper.slug}`);
      expect(libraryPapers.some(p => p.slug === paper.slug)).toBe(false);
    }
  });
  it("shows active world-model entries, without pulling in archived reports", () => {
    const papers = papersForCollection(libraryPapers, "world-models");

    expect(papers.map(p=>p.slug)).toContain("openwam");
    expect(papers).toHaveLength(libraryPapers.filter(p=>p.collection==="world-models").length);
    expect(
      papers.every((paper) => paper.collection === "world-models"),
    ).toBe(true);
  });

  it("does not fall back for an unknown collection", () => {
    expect(papersForCollection(libraryPapers, "missing-topic")).toEqual([]);
  });

  it("keeps explicitly opened empty topics but omits incidental empty collections", () => {
    const summaries = summarizeNonEmptyCollections(
      [
        ...paperCollections,
        {
          slug: "empty",
          titleZh: "空主题",
          titleEn: "Empty",
          description: "No papers",
          eyebrow: "EMPTY",
          accent: "moss" as const,
          order: 99,
        },
        { slug: "new-topic", titleZh: "新主题", titleEn: "New Topic", description: "", eyebrow: "NEW", accent: "moss", order: 100, showWhenEmpty: true },
      ],
      libraryPapers,
    );

    expect(summaries.map((item) => item.slug)).toEqual(["world-models", "new-topic"]);
    expect(summaries[1]).toMatchObject({
      paperCount: 0, latestUpdate: "", href: "/collections/new-topic",
      titleEn: "New Topic", showWhenEmpty: true,
    });
    expect(papersForCollection(libraryPapers, "latent-reasoning")).toEqual([]);
    expect(summaries[0]).toMatchObject({
      paperCount: libraryPapers.filter(p=>p.collection==="world-models").length,
      latestUpdate: libraryPapers.filter(p=>p.collection==="world-models").map(p=>p.updatedAt).sort().at(-1),
      href: "/collections/world-models",
    });
  });
});
