import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/loco-wam/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/loco-wam/report";
export const metadata: Metadata = {"title": "LoCo-WAM · 导师精读 | Paper Atlas", "description": "LoCo-WAM：用回合内测试时训练替代更长视觉上下文"};
export default function Page() {
  return <PaperReaderApp paperMeta={{"slug": "loco-wam", "readerLabel": "LoCo-WAM · READER", "eyebrow": "PAPER ATLAS · SOURCE-GROUNDED READING · 2026", "title": "LoCo-WAM: Test-Time Training as Long Context for World-Action Models", "authors": "Sheng Cheng · Deqian Kong", "affiliations": "作者与机构请见官方原文", "pdfHref": "https://arxiv.org/pdf/2611.26853v1", "pageCount": 13}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />;
}
