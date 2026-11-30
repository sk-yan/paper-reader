import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/mem-x/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/mem-x/report";
export const metadata: Metadata = {"title": "Mem-X · 导师精读 | Paper Atlas", "description": "把历史对象、局部坐标对齐与历史路线遵循分开评测，避免用终点成功率冒充记忆能力。"};
export default function PaperPage() { return <PaperReaderApp paperMeta={{"slug": "mem-x", "readerLabel": "Mem-X · READER", "eyebrow": "Agent Memory · Robot Navigation · Benchmark · 2026", "title": "Mem-X: A Memory-Dependent Cross-Episode Benchmark for Vision-and-Language Navigation", "authors": "Zhikang Shi · Yuk Tung Samuel Fang · Hongyu Ding · Zixuan Chen · Yujin Wang · Junhui Guo · You Wu · Jieqi Shi · Jing Huo · Yang Gao", "affiliations": "作者及单位详见官方论文", "pdfHref": "https://arxiv.org/pdf/2611.27166v1", "pageCount": 9}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />; }
