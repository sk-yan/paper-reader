// Explicit opt-in: do not change existing licensed bilingual readers or older entries.
export const officialPdfReaders = [
  "gems", "skillplumber", "embodied-harness", "mem-x", "sana-robot",
  "leanwam", "dreamcatcher", "seek", "sealedloop", "embodievo",
] as const;

export function getOfficialPdfUrl(slug: string, href: string): string | null {
  if (!(officialPdfReaders as readonly string[]).includes(slug)) return null;
  try {
    const url = new URL(href);
    if (url.protocol !== "https:" || url.hostname !== "arxiv.org" ||
        url.port || url.username || url.password ||
        !/^\/pdf\/\d{4}\.\d{4,5}v\d+$/.test(url.pathname)) return null;
    // Pin the reviewed version; no proxy, mirrored file, or third-party viewer.
    return `${url.origin}${url.pathname}`;
  } catch { return null; }
}
