import React from "react";
import { readFileSync, existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { describe, expect, it } from "vitest";
import { paperSections } from "../data/papers/zeva/paper";
import { reportMarkdown, evidenceTargets } from "../data/papers/zeva/report";
import { libraryPapers } from "../data/library";
import { validatePaperSections } from "./content";
import { alignedUnits } from "./text-alignment";
import { paperMathOptions, rehypePaperMathCompatibility } from "./math-options";

const blocks = paperSections.flatMap((s) => s.blocks);
describe("Zeva v2 full reader", () => {
  it("covers all checked source sections, formulas, figures, tables and references", () => {
    expect(validatePaperSections(paperSections)).toEqual([]);
    expect(blocks).toHaveLength(192);
    expect(blocks.filter((b) => b.kind === "equation")).toHaveLength(14);
    expect(blocks.filter((b) => b.kind === "figure-caption")).toHaveLength(10);
    expect(blocks.filter((b) => b.kind === "table")).toHaveLength(3);
    expect(blocks.filter((b) => b.kind === "algorithm")).toHaveLength(1);
    expect(paperSections.find((s) => s.id === "zeva-bib")!.blocks.filter((b) => b.kind !== "heading")).toHaveLength(42);
    const map = JSON.parse(readFileSync("../readings/zeva/source_map.json", "utf8"));
    expect(map.pages).toBe(11);
    expect(map.appendices).toEqual([]);
    expect(map.blocks.map((b: {id: string}) => b.id)).toEqual(blocks.map((b) => b.id));
    expect(blocks.find((b) => b.id === "zeva-fig1")?.imageSrc).toContain("fig1.png");
  });
  it("keeps source-meaning groups valid through the final body and bibliography", () => {
    let count = 0;
    for (const b of blocks) {
      const aligned = alignedUnits(b);
      expect(aligned.precision, b.id).toBe("sentence");
      expect(aligned.units.map((u) => u.english).join("")).toBe(b.english);
      expect(aligned.units.map((u) => u.chinese).join("")).toBe(b.chinese);
      count += aligned.units.length;
      if (b.kind === "paragraph" && b.sectionId !== "zeva-bib") expect(b.chinese).not.toBe(b.english);
      if (b.imageSrc) expect(existsSync(`public${b.imageSrc}`)).toBe(true);
    }
    expect(count).toBe(417);
    expect(alignedUnits(blocks.find((b) => b.id === "zeva-b116")!).units).toHaveLength(6);
    expect(alignedUnits(blocks.find((b) => b.id === "zeva-b145")!).units).toHaveLength(2);
  });
  it("preserves important scope statements rather than translating them away", () => {
    expect(blocks.find((b) => b.id === "zeva-b063")!.chinese).toContain("下一个任务实例开始前清空");
    expect(blocks.find((b) => b.id === "zeva-b080")!.chinese).toContain("优化历史投影器");
    expect(blocks.find((b) => b.id === "zeva-b116")!.chinese).toContain("而非连续尝试的编号");
    expect(blocks.find((b) => b.id === "zeva-b055")!.english).toContain("27. return");
    expect(blocks.find((b) => b.id === "zeva-b055")!.chinese).toContain("27. 返回");
  });
  it("contains 13 grounded chapters, five proposals, ten answers and mentor explanations", () => {
    expect(reportMarkdown.match(/^## \d+\./gm)).toHaveLength(13);
    expect(reportMarkdown.match(/^### 方向 \d/gm)).toHaveLength(5);
    expect(reportMarkdown.match(/^### 题\d+/gm)).toHaveLength(10);
    expect(reportMarkdown.match(/^答：/gm)).toHaveLength(10);
    for (const section of reportMarkdown.split(/(?=^### )/m).slice(1)) {
      if (!section.startsWith("### 题")) expect(section, section.slice(0,80)).toContain("导师解读");
    }
    for (const target of Object.values(evidenceTargets)) expect(blocks.some((b) => b.id === target), target).toBe(true);
    for (const caution of ["累计成功率", "里程碑", "离线", "8×A100", "不确定", "success-replay-enabled", "76.8%", "7.5"]) expect(reportMarkdown).toContain(caution);
    for (let n=1;n<=10;n++) expect(reportMarkdown).toContain(`/papers/zeva/assets/fig${n}.png`);
    expect(readFileSync("../readings/zeva/report.md", "utf8").replaceAll("../../web/public/", "/")).toBe(reportMarkdown);
  });
  it("renders body, report and complex equations without KaTeX errors", () => {
    for (const text of [reportMarkdown, ...blocks.flatMap((b) => [b.english,b.chinese])]) {
      const rendered = renderToStaticMarkup(<ReactMarkdown remarkPlugins={[remarkGfm,remarkMath]} rehypePlugins={[rehypePaperMathCompatibility,[rehypeKatex,paperMathOptions]]}>{text}</ReactMarkdown>);
      expect(rendered, text.slice(0,150)).not.toContain("katex-error");
    }
  });
  it("uses exact v2 metadata and the author-identified repository", () => {
    const entries=libraryPapers.filter((p)=>p.slug==="zeva");expect(entries).toHaveLength(1);
    expect(entries[0].publication.url).toBe("https://arxiv.org/abs/2608.30880v2");
    expect(entries[0].publication.kind).toBe("preprint");
    expect(entries[0].codeUrl).toBe("https://github.com/air-embodied-brain/Zeva");
    expect(entries[0].status).toBe("completed");
    expect(entries[0].href).toBe("/papers/zeva");
    expect(readFileSync("app/globals.css", "utf8")).toMatch(/\.paper-block--algorithm \.markdown ol\s*\{\s*list-style: decimal;/);
  });
});
