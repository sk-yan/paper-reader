import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/reset/paper";
import { reportMarkdown,evidenceTargets } from "../../data/papers/reset/report";
export const metadata: Metadata = {"title": "RESET · 精读 | Paper Atlas", "description": "RESET：从单次示范重建验证世界并演化跨形态机器人技能"};
export default function PaperPage(){return <PaperReaderApp paperMeta={{"slug": "reset", "readerLabel": "RESET · READER", "eyebrow": "AGENTS · MEMORY · WORLD MODELS · 2026", "title": "RESET: One Demonstration, One Verified World, Self-Improved Skills Across Embodiments", "authors": "Zheng Sun · Zhuo Li · Zhihao Li · Hengyi Sim · Ge Wang · Ziyue Zhu · Mingkai Jia · Fei Chen", "affiliations": "作者与机构以官方原文为准", "pdfHref": "https://arxiv.org/pdf/2611.31894v1", "pageCount": 16}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}/>;}
