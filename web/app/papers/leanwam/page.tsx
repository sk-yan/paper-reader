import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/leanwam/paper";
import { reportMarkdown,evidenceTargets } from "../../data/papers/leanwam/report";
export const metadata: Metadata = {"title": "LeanWAM · 精读 | Paper Atlas", "description": "LeanWAM：从冻结视频模型学习轻量潜在世界动作模型"};
export default function PaperPage(){return <PaperReaderApp paperMeta={{"slug": "leanwam", "readerLabel": "LeanWAM · READER", "eyebrow": "AGENTS · MEMORY · WORLD MODELS · 2026", "title": "LeanWAM: Learning Latent World Action Models from Frozen Video Models", "authors": "Shaolong Li · Hongze Fu · Joyce Chai · Yinpei Dai", "affiliations": "作者与机构以官方原文为准", "pdfHref": "https://arxiv.org/pdf/2611.31740v1", "pageCount": 23}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets}/>;}
