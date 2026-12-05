---
name: paper-reader
description: Use when the user sends a research paper PDF or link and asks to read a paper, translate a PDF, create a deep-reading report, build a bilingual paper reader, add a paper to a reading library, “论文精读”, “逐段翻译”, “加入论文库”, or continue a paper already being processed.
---

# Paper Reader

## Goal

Turn one supplied paper into a source-grounded bilingual reader, a 13-chapter Chinese close-reading report, a Paper Atlas library card, and a verified deployment when hosting is configured.

The website is the reading surface; the agent is the processor.

## Required reading

Read completely before acting:

- `references/web-reader-contract.md`
- `references/report-contract.md`
- `references/sentence-alignment-contract.md` (required for every new or revised bilingual paper)

Load equivalent capabilities available in the current environment:

- PDF extraction and visual inspection for PDF sources
- full-paper extraction and bilingual alignment
- site building and hosting when `.openai/hosting.json` exists
- verification before claiming delivery

If a named capability is unavailable, state the fallback and preserve the same evidence and validation contract.

## Default workflow

### 1. Resolve and register

Resolve the source and an existing paper-reader web project. Use the site path supplied by the user; otherwise search the current workspace for the architecture in the project contract. If multiple plausible projects remain, ask before editing.

Derive a stable slug, search for prior work, and resume rather than duplicate. Create the progress file specified by the project contract. Register truthful metadata with `status: "reading"`, an explicit high-level `collection`, and structured `publication` evidence. Name a conference or journal only when acceptance is confirmed by an official venue, publisher, or paper record; label workshop papers as workshops, and use `arXiv` preprint status for unconfirmed or under-review work. Add optional `codeUrl` only when the paper, author project page, or official research organization identifies the repository; omit it rather than guessing or linking a third-party reproduction. Reuse an existing collection when justified, otherwise use `uncategorized`. Never infer `world-models` merely because the current library began with that topic. Replace at most one appropriate example card. Publish an intermediate state only when processing spans multiple turns and the user benefits from seeing progress.

### Research-track assignment (automatic in Paper Atlas)

On a target with ysk/ls catalogue views, follow [the research-track contract](references/research-track-contract.md) for every new or resumed formal reading. Deduplicate first, choose the applicable track(s) from the paper's evidence, and write a distinct Chinese reading reason for each in the same entry's `trackNotes`. Do not ask the user to choose a track in routine cases. Never create per-track copies or change personal read status. Before release, verify that the paper appears exactly once in the full library and on each intended track, with the same reader link.

### 2. Build a source map

Recover bibliographic metadata, abstract, sections, equations, algorithms, figures, tables, appendices, and references. Prefer selectable text; use OCR only when required. Use HTML only to repair layout or formulas and record that fallback. The paper remains the source of truth.

### 3. Build aligned bilingual content

Create `PaperSection[]` with stable IDs, block kinds, verbatim English, meaning-preserving Chinese, and evidence keys. Preserve formulas and code, translate terms consistently, and place each figure or table near the source passage that introduces or analyzes it. Keep the main paper expanded; appendices, prompts, and references may start collapsed but remain accessible.

By default, also produce meaning-based sentence/group mappings for the entire supplied body and appendices, including captions. Support split/merged translations, retain exact text and stable source offsets, and invalidate mappings when either language changes. Follow the sentence-alignment contract; abstract/introduction-only mappings and paragraph-only fallbacks are not a completed ingestion. Do not wait for the user to request this separately.

### 4. Write the report

Apply the mandatory [mentor interpretation rule](references/report-contract.md#mentor-interpretation-rule) to every new paper. Work through the central mechanism with a concrete example and teach the decisive comparison from the source. Author the notes in the report; never fill them with a generic chapter-end template.

Follow the report contract exactly: 13 numbered chapters, evidence-bound conclusions, fact/evaluation separation, plain-language `导师解读` after every substantive subsection, five research directions, and 10 answered reading-check questions. Each mentor paragraph must explain what the subsection is doing, the causal sequence, why the design is necessary, and the practical consequence instead of paraphrasing the preceding prose. Label unsupported analysis `这是推断`; use `不确定` when evidence is insufficient.

### 5. Add the reader route

Store the paper-specific PDF, extracted figures, and typed data; create `/papers/<slug>`; update the registry; retain the existing reader design and accessible typography; and link back to the paper's collection page. When introducing an intentional new research theme, add its collection definition and `/collections/<collection>` route; uncertain classifications stay in `uncategorized`. Generalize shared reader metadata if another paper's identity, PDF path, figure base path, or local-storage key remains hard-coded.

Reuse shared bidirectional hover highlighting and click-pinned positioning. Hover previews both languages without scrolling; leaving clears only the preview. Keep keyboard/touch behavior and Markdown structure intact. Apply this in the shared reader, not per-paper interaction forks.

### 6. Validate and publish

Run the report contract's closed-paper teaching check on the rendered notes before marking the paper complete. If the reader cannot replay the mechanism or distinguish evidence from a missing control, revise the explanation even when all structural tests pass.

Resolve the application root (this repository uses `web/`). Run the mandatory alignment gate from the skill root, against the new route and the full registered reader set:

```bash
node --experimental-strip-types scripts/validate-sentence-alignment.mjs "<app-root>" "<slug>"
node --experimental-strip-types scripts/validate-sentence-alignment.mjs "<app-root>" --all
```

Run the site's full tests and production build, then visually inspect the library card, bilingual blocks, formulas, figure placement, report navigation, and PDF link.

Check hover in both directions, leave clearing, no hover scroll after navigation settles, click retention, keyboard cancellation and mobile tap. Sample the middle/final body and last appendix, not just the first screen; verify full source coverage separately. Do not mark `completed` until mapping coverage and interactions pass. The legacy `validate-paper-entry.sh` remains available for compatible templates; current repository release checks take precedence over its legacy layout assumptions.

Formula rendering is part of validation, not an optional extra: run the library-wide math render audit (`app/lib/math-lint.test.ts`) that ships with the site. KaTeX accepts a formula whose escaping was doubled and then prints its control sequences as prose, so a passing build and a clean `katex-error` check do not prove the page is readable. Follow the formula contract in `references/web-reader-contract.md`.

When publication is authorized, follow the actual provider: GitHub Pages uses its CI/static-export/deployment workflow; Sites uses the existing project, saved version and access level. Verify the live reader URL after deployment succeeds. Never create a second hosting project or change permissions to satisfy obsolete configuration.

### 7. Handoff

Return the homepage URL or path, direct reader URL or path, final status, validation evidence, and any source limitation. Never expose deployment credentials, API tokens, private repository details, or local personal paths.

## Boundaries

Do not add model API billing, browser-side private-PDF processing, ChatGPT-cookie automation, or account impersonation. Do not invent paper content. Stop only when the source is unreadable, paper identity is ambiguous, the project cannot be located, or publication needs a new access decision. Otherwise proceed.

## Trigger example

User: `把这篇 PDF 加入论文精读库，做完精读放到前端。`

Start the workflow immediately; do not ask the user to restate requirements already captured by the contracts.
