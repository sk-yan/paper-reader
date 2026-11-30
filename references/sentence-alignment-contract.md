# Full-paper sentence alignment and hover contract

This is a default ingestion deliverable, not an optional UI enhancement. It applies whenever bilingual content is created or revised.

## Content coverage

- Cover every supplied main-body and appendix section, including captions, lists and explanatory prose. Keep stable block IDs and source anchors. References and structured material remain accessible when supplied.
- Create meaning-based sentence pairs while translating. Support one-to-many and many-to-one sentence groups when the translation splits or combines statements. Equal sentence counts, punctuation order and visual line numbers are not evidence of correspondence.
- Preserve source and translation text exactly when adding mappings. Keep Markdown structure: mark rendered fragments; do not render independently cut fragments that break emphasis, lists, links, code or formulas.
- Tables align by meaningful row/header groups; algorithms by checked steps. Preserve fenced code and display math as structural units. Do not duplicate language-neutral equations merely to make two columns clickable.
- Translator notes and mentor commentary have no author-language counterpart unless one actually exists; show them without inventing a match.
- Review ambiguous, low-confidence and split/merged mappings. Automatic semantic matching is allowed, but label its provenance honestly; it is not manual retranslation.
- A long paragraph must not be left as one catch-all unit just to satisfy a coverage count. A genuinely inseparable translation may form a multi-sentence group, with review recorded.

## Current implementation and data

Resolve the application root first: in the public repository it is `web/`; some installations use `app/` directly. Never hard-code a personal or temporary checkout path.

Reuse the existing shared implementation:
- `app/lib/text-alignment.ts`
- `app/lib/alignment-markdown.ts`
- `app/components/PaperReaderApp.tsx`
- `app/data/sentence-alignments.json`

Each registry record is keyed by a globally unique block ID:

```ts
type AlignmentRecord = {
  hash: string; // fingerprint of runtime English + NUL + Chinese strings
  ends: [number, number][]; // cumulative, exclusive UTF-16 source offsets
  method: string; // honest provenance, e.g. semantic or reviewed-structure
};
```

Offsets must strictly increase on both sides, cover both strings to their ends, and produce no empty groups. Preserve all prior papers' records. Changed source or translation invalidates the old fingerprint; regenerate and review that block before release. Use the site's actual fingerprint function; the bundled validator matches the current FNV-1a implementation.

If present, read `scripts/alignment-README.md` and reuse `scripts/build-sentence-alignment.mjs`, `scripts/alignment-segments.mjs` and `scripts/reviewed-structural-alignment.mjs`. Inspect builder coverage for the new route, especially flat/legacy layouts; do not assume a fixed list of six papers. Models are optional build-time helpers, never browser dependencies. Do not add paid APIs, credentials or model weights to the site. Remove only temporary model/runtime caches you created after verification.

## Shared interaction requirements

Implement or reuse this once in the common reader; no paper-specific interaction components or abstract-only allowlists.

- Hovering English or Chinese highlights **all rendered fragments of the same aligned group in both languages**.
- Leaving the sentence/block clears the hover preview. Hover does not scroll, change language mode or pin a selection.
- Clicking pins/toggles the group and may locate its counterpart. Moving the mouse away does not erase a click-pinned group.
- Keyboard Enter/Space selects; Escape cancels. Touch remains tap-driven without sticky simulated hover. Respect reduced motion.
- Preserve text selection/copy, native links, image zoom, formula rendering and the existing reader typography.

## Completion gate

Do not set `completed`/100% until all of these pass:

1. Compare the source map with the paper: all supplied body and appendix content is present. A validator can only inspect stored content; it cannot detect an omitted source appendix.
2. Run the bundled coverage validator against the **actual route's imported sections**, including a newly added paper:
   `node --experimental-strip-types scripts/validate-sentence-alignment.mjs <app-root> <slug>`.
   Run `--all` before release for existing-paper regressions. It exits nonzero on missing/stale/invalid ranges, duplicate IDs, empty groups or uncovered text. It does not certify semantic correctness.
3. Run the site's alignment/Markdown/math tests and production build. Add the new paper to any fixed test imports, or use dynamic route discovery; do not rely on old hard-coded coverage lists.
4. In a real browser, test both hover directions and clearing, no hover scroll after navigation settles, click retention, keyboard cancellation, and mobile tap. Include the new paper's middle/final body and last appendix, plus structured content when present. Check shared behavior on another existing paper.
5. If publication is authorized, follow the current repository's release/access rules and verify the deployed URL, not just the local build or commit.

If evidence or mappings remain incomplete, keep the paper in progress and name the remaining blocks. Never call an abstract/introduction-only implementation a completed full-paper ingestion. Preserve existing public-content restrictions; a source-only notice is not a completed bilingual full text.
