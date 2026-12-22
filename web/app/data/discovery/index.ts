import firstDigest from "./2026-11-20.json";
import november21 from "./2026-11-21.json";
import november22 from "./2026-11-22.json";
import november23 from "./2026-11-23.json";
import november24 from "./2026-11-24.json";
import november25 from "./2026-11-25.json";
import november26 from "./2026-11-26.json";
import november27 from "./2026-11-27.json";
import november28 from "./2026-11-28.json";
import november29 from "./2026-11-29.json";
import november30 from "./2026-11-30.json";
import december2 from "./2026-12-02.json";
import december3 from "./2026-12-03.json";
import december4 from "./2026-12-04.json";
import december5 from "./2026-12-05.json";
import december6 from "./2026-12-06.json";
import december7 from "./2026-12-07.json";
import december8 from "./2026-12-08.json";
import december9 from "./2026-12-09.json";
import december10 from "./2026-12-10.json";
import december11 from "./2026-12-11.json";
import december12 from "./2026-12-12.json";
import december13 from "./2026-12-13.json";
import december14 from "./2026-12-14.json";
import december15 from "./2026-12-15.json";
import december16 from "./2026-12-16.json";
import december17 from "./2026-12-17.json";
import december18 from "./2026-12-18.json";
import december19 from "./2026-12-19.json";
import december20 from "./2026-12-20.json";
import december21 from "./2026-12-21.json";
import type { DiscoveryDigest } from "../../lib/discovery";

// Add future daily JSON imports here. New dates are statically exported.
export const discoveryDigests: DiscoveryDigest[] = [firstDigest, november21, november22, november23, november24, november25, november26, november27, november28, november29, november30, december2, december3, december4, december5, december6, december7, december8, december9, december10, december11, december12, december13, december14, december15, december16, december17, december18, december19, december20, december21]
  .sort((a, b) => b.date.localeCompare(a.date));

// Pass only this small teaser to the library's client component, not all reports.
export const latestDiscoverySummary = discoveryDigests[0] ? {
  date: discoveryDigests[0].date,
  candidateCount: discoveryDigests[0].candidates.length,
  updateCount: discoveryDigests[0].updates.length,
} : undefined;
