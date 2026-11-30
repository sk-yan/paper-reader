import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/sana-robot/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/sana-robot/report";
export const metadata: Metadata = {"title": "SANA-Robot · 导师精读 | Paper Atlas", "description": "以GDN全局状态、滑窗注意力和相位对齐异步执行，同时处理分钟级记忆与实时机器人控制。"};
export default function PaperPage() { return <PaperReaderApp paperMeta={{"slug": "sana-robot", "readerLabel": "SANA-Robot · READER", "eyebrow": "World Action Models · Robotics · 2026", "title": "SANA-Robot: Efficient World Action Model with Hybrid Memory", "authors": "Yuyang Zhao · Zekai Li · Yicheng Pan · Jiaming Tang · Zhuoyang Zhang · Jiaxu Xing · Moritz Reuss · Quanquan Peng · Junsong Chen · Enze Xie · Zhijian Liu · Song Han", "affiliations": "作者及单位详见官方论文", "pdfHref": "https://arxiv.org/pdf/2611.28943v1", "pageCount": 24}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />; }
