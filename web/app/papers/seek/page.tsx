import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/seek/paper";
import { reportMarkdown,evidenceTargets } from "../../data/papers/seek/report";
export const metadata: Metadata = {"title": "SEEK · 精读 | Paper Atlas", "description": "SEEK：通过执行知识实现机器人智能体自演化"};
export default function PaperPage(){return <PaperReaderApp paperMeta={{"slug": "seek", "readerLabel": "SEEK · READER", "eyebrow": "AGENTS · MEMORY · WORLD MODELS · 2026", "title": "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation", "authors": "Zeyang Guan · Qihao Zhao · Rui Gong · Zhang Haitian · Yalun Dai · Yangyu Huang · Lingao Xiao · Haozhe Du · Xuehui Yu · Ye Lu · Jianjun Gao · Ruoyu Wang · Haowen Bai · Hao Li · Scarlett Li · Kim-Hui Yap", "affiliations": "作者与机构以官方原文为准", "pdfHref": "https://arxiv.org/pdf/2611.33915v1", "pageCount": 17}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}/>;}
