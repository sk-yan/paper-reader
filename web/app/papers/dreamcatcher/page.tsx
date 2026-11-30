import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/dreamcatcher/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/dreamcatcher/report";
export const metadata: Metadata = {"title": "Dreamcatcher · 导师精读 | Paper Atlas", "description": "冻结V-JEPA2指导原生视觉token写入，提问时筛选相对当前视野新增的历史证据，严格区分存储与问答成本。"};
export default function PaperPage() { return <PaperReaderApp paperMeta={{"slug": "dreamcatcher", "readerLabel": "Dreamcatcher · READER", "eyebrow": "World Models · Agent Memory · Streaming Video · 2026", "title": "Dreamcatcher: Remembering What Surprises a World Model in Video Streams", "authors": "Jinxi He · Ce Zhang · Wenhe Liu · Jianshu Zhang · Katia P. Sycara · Yaqi Xie", "affiliations": "作者及单位详见官方论文", "pdfHref": "https://arxiv.org/pdf/2611.31765v1", "pageCount": 21}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />; }
