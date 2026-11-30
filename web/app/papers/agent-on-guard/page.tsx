import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/agent-on-guard/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/agent-on-guard/report";
export const metadata: Metadata = {"title": "Agent on Guard · 导师精读 | Paper Atlas", "description": "冻结策略与编程模型，跨轮改进运行时监测和恢复，并检查修复是否真正帮助后续策略继续执行。"};
export default function PaperPage() { return <PaperReaderApp paperMeta={{"slug": "agent-on-guard", "readerLabel": "Agent on Guard · READER", "eyebrow": "Robotics · RSI · Runtime Intervention · 2026", "title": "Agent on Guard: Self-Improving Runtime Intervention for Robust Robotic Manipulation", "authors": "Gengming Cui · Mingfei Han · Jiawei Zhang · Mozheng Liao · Yunkai Guo · Minghao Jin · Tingwen Du · Salman Khan · Xiaojun Chang · Zhihui Li", "affiliations": "作者及单位详见官方论文", "pdfHref": "https://arxiv.org/pdf/2611.30101v1", "pageCount": 14}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />; }
