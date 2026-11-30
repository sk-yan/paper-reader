import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/m2-wam/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/m2-wam/report";
export const metadata: Metadata = {title:"M²-WAM · 精读 | Paper Atlas",description:"跨模态、跨时间尺度的有界机器人记忆"};
export default function PaperPage(){return <PaperReaderApp paperMeta={{"slug": "m2-wam", "readerLabel": "M²-WAM · READER", "eyebrow": "WORLD-ACTION MODELS · EPISODE MEMORY · 2026", "title": "M²-WAM: Efficient Hierarchical Memory Across Modalities and Timescales for World-Action Models", "authors": "Xiaopeng Zhang · Weiqi Yuan · Xin Zhu · Jiaxi Huang · Yueqi Hu · Yin Zhang · Jian Yao · Yanjie Li", "affiliations": "Harbin Institute of Technology, Shenzhen · XPENG Robotics Foundation Model Team", "pdfHref": "https://arxiv.org/pdf/2611.33710v1", "pageCount": 26}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}/>;}
