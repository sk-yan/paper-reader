import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/lapa/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/lapa/report";
export const metadata: Metadata = { title: "LAPA · 导师精读 | Paper Atlas", description: "闭环落点建模与失败归因：全文对照、图表与导师报告" };
export default function Page() {
  return <PaperReaderApp sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} paperMeta={{slug:"lapa",readerLabel:"LAPA · READER",eyebrow:"PAPER ATLAS · 2026",title:"Plan Where You Land: Closed-Loop Adaptation for Hierarchical World Models",authors:"Jinhao Li · Xinche Zhang · Shanghong Xie · Annan Wang · Zirong Ma · Zhiyuan Ma · Yixuan Liu · Zhongye Xia · Tianlin Huo · Sen Song · Xueqiao Han",affiliations:"作者及单位见固定版原文",pdfHref:"https://arxiv.org/pdf/2612.04158v1",pageCount:47}} />;
}
