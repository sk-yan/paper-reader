import type { PaperSection } from "../../../lib/content";

export const paperSections: PaperSection[] = [
  {
    "id": "source-notice",
    "number": "·",
    "titleEn": "Source and reuse notice",
    "titleZh": "原文与转载说明",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "sealedloop-source-notice",
        "sectionId": "source-notice",
        "kind": "paragraph",
        "label": "来源说明（非论文原文）",
        "english": "Full text is not redistributed in this public repository because a suitable reuse permission has not been confirmed. Read the original paper at [the official source](https://arxiv.org/abs/2611.33794v1). The report is independently written reading analysis.",
        "chinese": "本公开仓库未确认可公开转载该版本的全文、译文和原图，因此这里只显示来源说明，不冒充论文原文。请访问[官方原文](https://arxiv.org/abs/2611.33794v1)；右侧为独立撰写的完整精读报告。",
        "evidenceKeys": []
      }
    ]
  }
];
