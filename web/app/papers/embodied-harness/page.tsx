import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/embodied-harness/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/embodied-harness/report";
export const metadata: Metadata = {"title": "Embodied-Harness · 导师精读 | Paper Atlas", "description": "Embodied-Harness：基于执行证据与分层记忆的机器人框架改进"};
export default function Page() {
  return <PaperReaderApp paperMeta={{"slug": "embodied-harness", "readerLabel": "Embodied-Harness · READER", "eyebrow": "PAPER ATLAS · SOURCE-GROUNDED READING · 2026", "title": "Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation", "authors": "Zhenxuan Fan · Zhuoya Wang · Yuqian Yuan · Wenqiao Zhang · Juncheng Li · Jun Xiao · Siliang Tang · Yueting Zhuang", "affiliations": "作者与机构请见官方原文", "pdfHref": "https://arxiv.org/pdf/2611.27689v1", "pageCount": 20}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />;
}
