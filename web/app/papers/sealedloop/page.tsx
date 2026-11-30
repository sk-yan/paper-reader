import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/sealedloop/paper";
import { reportMarkdown,evidenceTargets } from "../../data/papers/sealedloop/report";
export const metadata: Metadata = {"title": "SealedLoop · 精读 | Paper Atlas", "description": "SealedLoop：用循环外封存评审验收具身策略自改进"};
export default function PaperPage(){return <PaperReaderApp paperMeta={{"slug": "sealedloop", "readerLabel": "SealedLoop · READER", "eyebrow": "AGENTS · MEMORY · WORLD MODELS · 2026", "title": "Keep or Roll Back? Out-of-Loop Judges for Self-Improving VLA and End-to-End Embodied Policies", "authors": "Zilin Huang · Zhengyang Wan · Kangan Qian · Zihao Sheng · Sikai Chen", "affiliations": "作者与机构以官方原文为准", "pdfHref": "https://arxiv.org/pdf/2611.33794v1", "pageCount": 28}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}/>;}
