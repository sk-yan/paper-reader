import type { Metadata } from "next";
import { PaperReaderApp } from "../../components/PaperReaderApp";
import { paperSections } from "../../data/papers/skillplumber/paper";
import { reportMarkdown, evidenceTargets } from "../../data/papers/skillplumber/report";
export const metadata: Metadata = {"title": "SkillPlumber · 导师精读 | Paper Atlas", "description": "SkillPlumber：按指令覆盖证据修订智能体技能"};
export default function Page() {
  return <PaperReaderApp paperMeta={{"slug": "skillplumber", "readerLabel": "SkillPlumber · READER", "eyebrow": "PAPER ATLAS · SOURCE-GROUNDED READING · 2026", "title": "Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills", "authors": "Boyin Tan · Jiadong Zhang · Xiaosong Ma · Chun Jason Xue · Xiaowei Huang · Youcheng Sun", "affiliations": "作者与机构请见官方原文", "pdfHref": "https://arxiv.org/pdf/2611.25429v1", "pageCount": 15}} sections={paperSections} reportMarkdown={reportMarkdown} evidenceTargets={evidenceTargets} />;
}
