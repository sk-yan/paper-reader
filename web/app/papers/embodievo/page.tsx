import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/embodievo/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/embodievo/report";
export const metadata: Metadata = { title: "EmbodiEvo · 导师精读 | Paper Atlas", description: "跨任务经验图如何联合修订：原创导师精读与官方原文" };
export default function Page() {
  return <PaperReaderApp sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} paperMeta={{slug:"embodievo",readerLabel:"EmbodiEvo · READER",eyebrow:"PAPER ATLAS · 2026",title:"EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents",authors:"Zhifeng Gu · Ying Chen · Zhe Hu · Rui Jiang · Zhengjie Zhang · Lei Yi · Wenwei Zhang · Yixiao Ge · Bing Wang",affiliations:"作者及单位见固定版原文",pdfHref:"https://arxiv.org/pdf/2612.03276v1",pageCount:20}} />;
}
