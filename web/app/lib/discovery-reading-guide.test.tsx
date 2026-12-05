import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { discoveryDigests } from "../data/discovery";
import { DailyDiscoveryApp } from "../components/DailyDiscoveryApp";
import { DiscoveryReadingGuide, ReadingGuideBadge } from "../components/DiscoveryReadingGuide";
import { readingPriorityLabel, type DiscoveryPriority } from "./discovery";

describe("recommendation reading guidance", () => {
  it("keeps the original shortlist and shows both retrospective tracks", () => {
    const digest = discoveryDigests.find(item => item.date === "2026-12-04")!;
    const html = renderToStaticMarkup(<DailyDiscoveryApp digest={digest} dates={[digest.date]} />);
    expect(html).toContain('id="desk-ysk"');
    expect(html).toContain('id="desk-ls"');
    expect(html).toContain("Introspective Features for Failure Prediction");
    expect(html).toContain("原期简报与推荐（历史记录）");
    expect(digest.priorities.map(p => p.label)).toContain("LoopEngine");
  });
  for (const digest of discoveryDigests) {
    it(`${digest.date}: independent desks link to real candidates, with specific guidance`, () => {
      for (const picks of Object.values(digest.trackPicks)) {
        expect(picks.length).toBeLessThanOrEqual(2);
        expect(new Set(picks.map(p=>p.id)).size).toBe(picks.length);
        for (const p of picks) {
          expect([...digest.candidates,...digest.updates].some(x=>x.id===p.id)).toBe(true);
          expect(p.section.length).toBeGreaterThan(3);
          expect(p.question.length).toBeGreaterThan(10);
          expect(p.reason.length).toBeGreaterThan(10);
        }
      }
    });
    it(`${digest.date}: every recommendation explains why, what to read and its limits`, () => {
      for (const pick of digest.priorities) {
        const paper = digest.candidates.find((item) => item.id === pick.id)!;
        expect(pick.reason?.trim().length).toBeGreaterThan(10);
        const guide = pick.readingGuide;
        expect(guide, pick.label).toBeDefined();
        expect(typeof guide!.essential).toBe("boolean");
        expect(guide!.role.trim().length).toBeGreaterThan(1);
        expect(guide!.caution.trim().length).toBeGreaterThan(10);
        expect(guide!.focus.length).toBeGreaterThanOrEqual(2);
        expect(guide!.focus.length).toBeLessThanOrEqual(4);
        for (const focus of guide!.focus) {
          expect(focus.section.trim().length).toBeGreaterThan(2);
          expect(focus.question.trim().length).toBeGreaterThan(10);
          const url = new URL(focus.url);
          expect(url.protocol).toBe("https:");
          expect(url.hostname).toBe("arxiv.org");
          expect(url.pathname).toBe(`/html/${paper.version}`);
        }
      }
    });
  }

  it("keeps Mem-X as a selective benchmark reference rather than a core manipulation method", () => {
    const digest = discoveryDigests.find((item) => item.date === "2026-11-23")!;
    const pick = digest.priorities.find((item) => item.label === "Mem-X")!;
    expect(pick.readingGuide?.essential).toBe(false);
    expect(pick.readingGuide?.role).toBe("评测参考");
    const html = renderToStaticMarkup(<><ReadingGuideBadge pick={pick} /><DiscoveryReadingGuide pick={pick} /></>);
    expect(html).toContain("按需参考");
    expect(html).toContain("重点读什么");
    expect(html).toContain("III-E");
    expect(html).toContain("C-SR");
    expect(html).toContain("别把它理解成");
    expect(html).toContain('rel="noreferrer"');
  });

  it("does not fabricate guidance or promote a missing guide to essential reading", () => {
    const pick: DiscoveryPriority = { id: "example", label: "Legacy" };
    expect(readingPriorityLabel()).toBe("导读待补");
    const html = renderToStaticMarkup(<><ReadingGuideBadge pick={pick} /><DiscoveryReadingGuide pick={pick} /></>);
    expect(html).toContain("重点阅读位置尚待核对");
    expect(html).not.toContain('class="discovery-guide-focus"');
  });

  it("renders guidance, filtering controls and independent reading status on dated pages", () => {
    const digest = discoveryDigests.find((item) => item.date === "2026-11-23")!;
    const html = renderToStaticMarkup(<DailyDiscoveryApp digest={digest} dates={[digest.date]} />);
    expect(html).toContain("为什么推荐，重点读哪里");
    expect(html).toContain("跳到研究线推荐");
    expect(html).toContain("精读已入库");
    expect(html.match(/class="discovery-priority-card"/g)).toHaveLength(4);
    expect(html.match(/class="discovery-guide-reason"/g)).toHaveLength(4);
  });

  it("does not show empty recommendations on zero-new days", () => {
    const digest = discoveryDigests.find((item) => item.priorities.length === 0)!;
    const html = renderToStaticMarkup(<DailyDiscoveryApp digest={digest} dates={[digest.date]} />);
    expect(html).not.toContain('id="reading-guide-title"');
    expect(html).not.toContain("只看优先读");
    expect(html.match(/本期没有与这条研究线足够相关的论文/g)).toHaveLength(2);
  });
});
