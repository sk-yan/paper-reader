import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { publishedPapers as libraryPapers } from "../data/library";
import { discoveryDigests } from "../data/discovery";
import { contentRights } from "../data/content-rights";

const slugs = ["gems", "coachsi", "skillplumber", "embodied-harness", "loco-wam", "mem-x", "robolivemem", "agent-on-guard", "sana-robot", "reset", "leanwam", "dreamcatcher", "seek", "m2-wam", "sealedloop"];
const full = new Set(["coachsi", "loco-wam", "robolivemem", "agent-on-guard", "reset", "m2-wam"]);

describe("November priority papers are real readings, not discovery placeholders", () => {
  it("registers all fifteen selected papers exactly once with a reviewed source version", () => {
    // This assertion covers the completed Nov20–26 batch, not future discovery picks.
    const selected = new Set(discoveryDigests
      .filter(d => d.date >= "2026-11-20" && d.date <= "2026-11-26")
      .flatMap(d => d.priorities.map(p => p.id)));
    expect(selected.size).toBe(15);
    expect(libraryPapers).toHaveLength(36);
    for (const slug of slugs) {
      const entries = libraryPapers.filter(p => p.slug === slug);
      expect(entries).toHaveLength(1);
      const entry = entries[0];
      const version = entry.publication.url.match(/\/abs\/(\d{4}\.\d+)v\d+$/);
      expect(version).not.toBeNull();
      expect(selected.has(version![1])).toBe(true);
      expect(entry.href).toBe(`/papers/${slug}`);
      expect(entry.status).toBe("completed");
      expect(entry.progress).toBe(100);
      expect(entry.collection).toBe("world-models");
      expect(existsSync(`app/papers/${slug}/page.tsx`)).toBe(true);
    }
  });
  for (const slug of slugs) {
    it(`${slug}: has a complete original report and truthful source-reuse boundary`, () => {
      const report = readFileSync(`../readings/${slug}/report.md`, "utf8");
      expect((report.match(/^## \d+\./gm) ?? [])).toHaveLength(13);
      expect((report.match(/^### 题\s*\d+/gm) ?? [])).toHaveLength(10);
      expect((report.match(/导师解读/g) ?? []).length).toBeGreaterThanOrEqual(13);
      expect(report.length).toBeGreaterThan(5000);
      expect(contentRights[slug].decision).toBe(full.has(slug) ? "include" : "exclude");
      expect(existsSync(`../readings/${slug}/paper.md`)).toBe(full.has(slug));
      if (full.has(slug)) {
        const source = readFileSync(`app/data/papers/${slug}/paper.ts`, "utf8");
        expect((source.match(/"english":/g) ?? []).length).toBeGreaterThan(80);
        expect(source).toContain('"imageSrc":');
        expect(report).toMatch(/!\[[^\]]*\]\(\.\.\/\.\.\/web\/public\/papers\//);
        for (const image of report.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
          expect(existsSync(`../readings/${slug}/${image[1]}`), image[1]).toBe(true);
        }
      } else {
        expect(report).not.toMatch(/!\[[^\]]*\]\(|<img\b/i);
      }
    });
  }
  it("links reviewed exact versions from daily recommendations without relabeling all candidates", () => {
    const component = readFileSync("app/components/DailyDiscoveryApp.tsx", "utf8");
    expect(component).toContain("entry.publication.url === paper.url");
    expect(component).toContain("打开导师精读");
    expect(component).toContain("新论文候选 · 未完成精读");
  });
});
