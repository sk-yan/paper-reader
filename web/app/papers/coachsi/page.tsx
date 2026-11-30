import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/coachsi/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/coachsi/report";
export const metadata: Metadata = {"title": "CoachSI · 导师精读 | Paper Atlas", "description": "CoachSI：语言教练辅助实践与独立机器人策略改进"};
export default function Page() {
  return <PaperReaderApp paperMeta={{"slug": "coachsi", "readerLabel": "CoachSI · READER", "eyebrow": "PAPER ATLAS · SOURCE-GROUNDED READING · 2026", "title": "CoachSI: Self-Improvement of Robot Policies with a Language Coach", "authors": "Jiachen Tao · Gengyu Zhang · Haoxuan Wang · Bing Liu · Yan Yan", "affiliations": "作者与机构请见官方原文", "pdfHref": "https://arxiv.org/pdf/2611.25529v1", "pageCount": 11}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />;
}
