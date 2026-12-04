export type ReadingStatus = "read" | "reading" | "unread";
export function newMarks(slugs: Iterable<string>, known: ReadonlyMap<string,ReadingStatus>, catalogue: ReadonlySet<string>) {
  return [...new Set(slugs)].filter(s=>catalogue.has(s) && !known.has(s));
}
export function canRewrite(status: ReadingStatus | undefined) {
  return status === "reading" || status === "unread";
}
