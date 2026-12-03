import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/zeva/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/zeva/report";

export const metadata: Metadata = {
  title: "Zeva · 中英对照与导师精读 | Paper Atlas",
  description: "冻结策略如何利用动作—效果记忆：11页全文中英对照、10张原图、13章导师解读与跨尝试学习证据审计。",
};

export default function PaperPage() {
  return <PaperReaderApp
    paperMeta={{
      slug: "zeva", readerLabel: "ZEVA · READER",
      eyebrow: "WORLD-ACTION MODELS · INTERACTION MEMORY · 2026",
      title: "Zeva: In-Context Causal Learning for Generalizable Embodied Manipulation",
      authors: "Fu Chen · Xin Ding · Bingjia Huang · Xiangyu Li · Mingju Wang · Jiawei He · Kun Li · Wei Sun · Yunxin Liu · Hao Wu · Ting Cao",
      affiliations: "AIR, Tsinghua University · Z-Trans AI",
      pdfHref: "https://arxiv.org/pdf/2608.30880v2", pageCount: 11,
    }}
    sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}
  />;
}
