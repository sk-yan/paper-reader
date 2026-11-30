import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/gems/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/gems/report";
export const metadata: Metadata = {"title": "GEMS · 导师精读 | Paper Atlas", "description": "GEMS：用生成子目标与真实经验支持长程世界模型规划"};
export default function Page() {
  return <PaperReaderApp paperMeta={{"slug": "gems", "readerLabel": "GEMS · READER", "eyebrow": "PAPER ATLAS · SOURCE-GROUNDED READING · 2026", "title": "GEMS: Generation and Experience Memory for Subgoal-Guided Long-Horizon World Model Planning", "authors": "Yangchen Zhao · Ali Payani · Caiwen Ding", "affiliations": "作者与机构请见官方原文", "pdfHref": "https://arxiv.org/pdf/2611.25134v1", "pageCount": 11}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />;
}
