import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/robolivemem/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/robolivemem/report";
export const metadata: Metadata = {"title": "RoboLiveMem · 导师精读 | Paper Atlas", "description": "通过暂停与实时世界、可见孪生任务和行动前检查，区分慢、没及时看与真正记错。"};
export default function PaperPage() { return <PaperReaderApp paperMeta={{"slug": "robolivemem", "readerLabel": "RoboLiveMem · READER", "eyebrow": "Agent Memory · Robotics · Real-Time Benchmark · 2026", "title": "RoboLiveMem: Is Robot Memory Solved When the World Does Not Wait?", "authors": "Yunbei Zhang · Yuyou Zhang · Janet Wang · Ming Liu · Yijiang Li · Yikai Wang · Weirui Ye · Ding Zhao · Jihun Hamm", "affiliations": "作者及单位详见官方论文", "pdfHref": "https://arxiv.org/pdf/2611.30047v1", "pageCount": 15}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />; }
