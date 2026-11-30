# Bilingual alignment

The public reader uses source-character ranges in `web/app/data/sentence-alignments.json`. English and Chinese remain unchanged. Each pair can contain one or several sentences when the translation splits or combines them. Tables, lists, formulas and code retain their original Markdown tree; alignment markers are applied to rendered fragments, not to reconstructed Markdown snippets.

The offline builder uses a multilingual sentence embedding model and monotonic dynamic programming within each existing bilingual block. It never matches across paper blocks. It supports one-to-many/many-to-one groups; it does not assume equal sentence counts imply correspondence. The explicitly reviewed Zetta introduction mappings remain overrides in `text-alignment.ts`.

The current registry covers all 1,701 existing blocks (six public full-text papers and twelve source notices), with 5,341 sentence/structural groups. `reviewed-structural-alignment.mjs` anchors seven algorithms by their checked step labels and explicitly pairs the multi-level English header of V-JEPA 2 Table 2 with its combined Chinese header. Translator-note paragraphs are not attributed to author text. Shared, deduplicated equations remain a single neutral display.

To rebuild: install `@huggingface/transformers@3.8.1` in a temporary build directory, set `ALIGN_RUNTIME` to that installation's `src/transformers.js` and `ALIGN_CACHE` to a temporary model/cache directory, then run `node --experimental-strip-types scripts/build-sentence-alignment.mjs` from the repository root. No API credentials are required, and no model is shipped to the browser. Review the generated `review.json` before release. Delete only the build directory you created when finished.

Records include a fingerprint of both source strings. Changed text invalidates the old ranges. Coverage tests require every existing public full-text block, including appendices, to have a valid mapping; the publication guard remains unchanged. Alignment is not a new translation or a claim that the stored translation has been independently re-audited.
