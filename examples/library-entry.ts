export const examplePaper = {
  slug: "example-paper",
  collection: "world-models",
  // Illustrative only. Omit a track if the actual paper does not support that reading.
  trackNotes: {
    ysk: "对比跨回合保留与清空修复规则，检验经验能否迁移到下一次抓取。",
    ls: "沿单次抓取失败追踪告警、接管与交还，区分检测到异常和完成恢复。",
  },
  titleEn: "Example Paper Title",
  titleZh: "示例论文标题",
  authors: "First Author et al.",
  year: 2026,
  domains: ["Agents", "World Models"],
  publication: {
    kind: "preprint" as const,
    status: "preprint" as const,
    venue: "arXiv",
    year: 2026,
    url: "https://arxiv.org/abs/0000.00000",
  },
  status: "reading" as const,
  progress: 45,
  stage: "英文原文与中文逐段对齐",
  summary: "Replace this placeholder with a source-grounded one-sentence summary.",
  updatedAt: "2026-01-01",
  isExample: true,
};
