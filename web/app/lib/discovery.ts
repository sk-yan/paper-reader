export type DiscoveryPaper = {
  id: string;
  title: string;
  authors: string[];
  published: string;
  updated: string;
  version: string;
  url: string;
  topics: string[];
  reassessment?: {
    label: string;
    note: string;
    basis: string;
  };
};

export type DiscoveryReadingGuide = {
  /** Reading priority for the current research direction, not paper quality. */
  essential: boolean;
  role: string;
  focus: { section: string; question: string; url: string }[];
  caution: string;
};

export type DiscoveryPriority = {
  id: string;
  label: string;
  reason?: string;
  readingGuide?: DiscoveryReadingGuide;
};

export function readingPriorityLabel(guide?: DiscoveryReadingGuide) {
  return guide ? guide.essential ? "优先读" : "按需参考" : "导读待补";
}

export type DiscoveryDigest = {
  trackPicks: Record<"ysk" | "ls", {id: string; label: string; reason: string; section: string; question: string; sectionUrl?: string}[]>;
  date: string;
  scopeRemovals?: number;
  windowStart: string;
  windowEnd: string;
  summary: string;
  priorities: DiscoveryPriority[];
  reportMarkdown: string;
  appendixMarkdown: string;
  candidates: DiscoveryPaper[];
  updates: DiscoveryPaper[];
};

export function filterDiscoveryPapers(papers: DiscoveryPaper[], query: string, topic: string) {
  const q = query.trim().toLocaleLowerCase();
  return papers.filter((paper) =>
    (topic === "all" || paper.topics.includes(topic)) &&
    (!q || [paper.id, paper.title, ...paper.authors].join(" ").toLocaleLowerCase().includes(q)),
  );
}
