import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { getOfficialPdfUrl, officialPdfReaders } from "./official-pdf";
import { OfficialPdfReader } from "../components/OfficialPdfReader";
import { PaperReaderApp } from "../components/PaperReaderApp";
import { contentRights } from "../data/content-rights";
import type { PaperSection } from "./content";

const sections: PaperSection[] = [{id:"source-notice",titleEn:"Source",titleZh:"来源",collapsedByDefault:false,blocks:[{id:"notice",sectionId:"source-notice",kind:"paragraph",english:"Full text is not redistributed.",chinese:"来源说明。"}]}];
const meta = {slug:"gems",readerLabel:"GEMS",eyebrow:"PAPER",title:"GEMS",authors:"Authors",affiliations:"",pdfHref:"https://arxiv.org/pdf/2611.25134v1",pageCount:11};

describe("official PDF reading surface", () => {
  it("opts in the reviewed report-only papers, including EmbodiEvo", () => {
    expect(officialPdfReaders).toContain("embodievo");
    expect(officialPdfReaders).toHaveLength(10);
    for (const slug of officialPdfReaders) {
      const rights = contentRights[slug];
      expect(rights.decision).toBe("exclude");
      const pdf = rights.source_url.replace("/abs/", "/pdf/");
      expect(getOfficialPdfUrl(slug, pdf)).toBe(pdf);
    }
    expect(getOfficialPdfUrl("coachsi", meta.pdfHref)).toBeNull();
    expect(getOfficialPdfUrl("worldevolver", meta.pdfHref)).toBeNull();
  });
  it("rejects untrusted or unversioned embedded URLs", () => {
    for (const url of ["javascript:alert(1)", "https://example.org/pdf/2611.25134v1", "http://arxiv.org/pdf/2611.25134v1", "https://arxiv.org/abs/2611.25134v1", "https://arxiv.org/pdf/2611.25134", "https://user@arxiv.org/pdf/2611.25134v1", "https://arxiv.org:8443/pdf/2611.25134v1"])
      expect(getOfficialPdfUrl("gems", url)).toBeNull();
    expect(getOfficialPdfUrl("gems", meta.pdfHref+"?tracking=1#page=2")).toBe(meta.pdfHref);
  });
  it("keeps an external fallback and honest limitations without claiming iframe load success", () => {
    const html=renderToStaticMarkup(<OfficialPdfReader url={meta.pdfHref} title={meta.title}/>);
    expect(html).toContain(`src="${meta.pdfHref}#page=1&amp;view=FitH&amp;navpanes=0"`);
    expect(html).toContain('title="GEMS · 官方 PDF"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("新窗口打开 PDF");
    expect(html).toContain("显示空白或被拦截");
    expect(html).toContain("不提供本站逐句翻译");
    expect(html).not.toContain("加载成功");
  });
  it("starts the opted-in desktop reader in split mode and removes the notice-only surface", () => {
    const html=renderToStaticMarkup(<PaperReaderApp paperMeta={meta} sections={sections} reportMarkdown="## 1. 导师报告\n\n原创分析。" evidenceTargets={{}}/>);
    expect(html).toContain('data-reader-view="split"');
    expect(html).toContain('aria-label="官方论文 PDF"');
    expect(html).toContain("PDF + 精读");
    expect(html).toContain("原创分析。");
    expect(html).not.toContain('data-block-id="notice"');
    expect(html).not.toContain('aria-label="语言显示模式"');
  });
  it("preserves normal bilingual content and report-first behavior elsewhere", () => {
    const html=renderToStaticMarkup(<PaperReaderApp paperMeta={{...meta,slug:"coachsi"}} sections={sections} reportMarkdown="## 1. 报告\n\n原文不变。" evidenceTargets={{}}/>);
    expect(html).toContain('data-reader-view="report"');
    expect(html).toContain('data-block-id="notice"');
    expect(html).not.toContain("<iframe");
  });
});
