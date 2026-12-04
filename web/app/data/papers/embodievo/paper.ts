import type { PaperSection } from "../../../lib/content";
export const paperSections: PaperSection[] = [
  {
    "id": "source-notice",
    "collapsedByDefault": false,
    "titleEn": "Official source",
    "titleZh": "官方原文",
    "blocks": [
      {
        "id": "embodievo-source-notice",
        "sectionId": "source-notice",
        "kind": "paragraph",
        "label": "来源说明（非原文）",
        "english": "Full text is not redistributed here. Read [the official version](https://arxiv.org/abs/2612.03276v1) alongside the independent mentor report.",
        "chinese": "左侧可打开[作者在 arXiv 发布的原文](https://arxiv.org/abs/2612.03276v1)，右侧为独立撰写的中文导师报告。",
        "evidenceKeys": []
      }
    ]
  }
];
