# Paper Atlas · Paper Reader

## [打开精读库前端 →](https://sk-yan.github.io/paper-reader/)

直接在浏览器阅读，无需下载代码、安装依赖或启动本地服务。
[ysk 精读库](https://sk-yan.github.io/paper-reader/tracks/ysk/) · [ls 精读库](https://sk-yan.github.io/paper-reader/tracks/ls/) ·
[世界模型书架](https://sk-yan.github.io/paper-reader/collections/world-models/) · [OpenWAM 精读](https://sk-yan.github.io/paper-reader/papers/openwam/)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-6f42c1)](SKILL.md)

Paper Reader is a complete research-paper reading workflow for AI agents. Give
your agent a PDF or paper link and it turns the source into a bilingual reader,
a source-grounded deep-reading report, and a verified web-library entry.

它把“读 PDF、逐段翻译、精读论文、提取图表、写报告、放到前端”收敛成一个
可重复执行的 Agent Skill。

This repository now includes the reusable **skill**, the **Paper Atlas web reader**,
and source-grounded **reading reports**. It does not include private deployment
configuration, user accounts, API keys, or build/dependency caches.

中文：这是可开源维护的论文精读库，不再只是 Skill。先读
[在线精读库](https://sk-yan.github.io/paper-reader/)，也可以查看
[32 篇在库、4 篇归档的 Markdown](readings/README.md) 或 [web 源码说明](web/README.md)。

## Run the reader

```bash
git clone https://github.com/sk-yan/paper-reader.git
cd paper-reader/web
npm ci
npm run dev
```

Node.js 22.13 or newer is required; CI uses Node.js 24. The terminal prints the
local address. `npm run build` and `npm start` build and serve the portable Node
version. No ChatGPT Pro subscription, commercial model API, or original owner's
hosting credentials are needed **to run the reader**. Producing new translations
still requires an agent/model and source-extraction tools.

### Manage without filling a Mac

- Browse and edit reports directly under `readings/` on GitHub.
- GitHub Actions validates commits; dependencies/build outputs stay on disposable
  runners rather than being committed to the repository.
- For full cloud editing, a GitHub Codespace is an option; check your account's
  allowance and billing first. No Codespace is created automatically.
- To install only the small skill, use a sparse clone as shown below instead of
  downloading the bundled papers and images.
- The public frontend is deployed automatically to GitHub Pages after its static
  export passes all checks. The maintainer's original private Site is unchanged.

## Paper content is not all MIT

The repository retains **36 original reading reports**: 32 in the active catalogue and four archived. Fourteen source versions
permit redistribution under their recorded licenses, so their bilingual full text
and figures are included. For the other twenty-two, the public reader contains the
report and official source link, but no copied full text, full translation, PDF,
or original figures. This means reuse permission has not been confirmed—not that
the original paper is unavailable to read.

Nine full-text entries use CC BY 4.0. World-Ego, RoboMemory, LoCo-WAM,
RoboLiveMem and Agent-on-Guard use
**CC BY-NC-SA 4.0**: attribution, noncommercial use and share-alike apply to their
source materials and adaptations. The software MIT license does not override them.
See [content-licenses.json](content-licenses.json) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for per-paper sources and terms.

The 15 November daily-priority papers now have dedicated 13-chapter mentor
reports. Six additionally include licensed full English–Chinese readers, figures,
and reviewed sentence-group mappings across their available body and appendices.
Daily recommendation cards link to the reviewed exact paper version; ordinary
screened candidates are not counted as completed readings.

## What You Get

For each paper, the workflow produces:

- a complete source map covering sections, equations, algorithms, figures,
  tables, appendices, and references;
- aligned English source blocks and meaning-preserving Chinese translation;
- original paper figures and tables placed beside the relevant discussion;
- a fixed 13-chapter Chinese close-reading report with plain-language mentor explanations after substantive subsections;
- exactly five research directions and 10 answered reading-check questions;
- a resumable processing record and deterministic structural validation;
- optionally, a paper card and reader route in an existing web library.

## Quickstart

Install the skill, then give your agent a paper:

```text
Read this paper from scratch. Build an English-Chinese reader, write the
13-chapter deep-reading report, and add it to my paper library.
```

中文直接说：

```text
把这篇论文加入论文精读库，逐段翻译，完成 13 章精读报告并放到前端。
```

You can also invoke the installed skill explicitly:

```text
$paper-reader Read arXiv:2506.18088 from scratch and add it to my bilingual paper library.
```

The skill triggers from natural requests. You do not need to memorize a command
or restate the reading rubric every time.

## How it works

Paper Reader starts with the source, not with a generic summary.

First, the agent maps the complete paper: metadata, sections, equations,
algorithms, figures, tables, appendices, and references. It then aligns the
verbatim English text with meaning-preserving Chinese translation, keeping
stable evidence IDs throughout.

Next, it teaches the paper in a fixed 13-chapter report: background, problem
definition, method, formulas, experiments, cost, real contributions, related
work, reproduction, research ideas, and reading-check questions. Paper facts,
evaluation, inference, and uncertainty stay visibly separate. Every substantive
subsection ends with a paper-specific mentor explanation. The reader follows a
concrete example through the mechanism and learns which comparison supports
the claim, what changed between conditions, and what remains untested.
See the [mentor writing standard and worked examples](references/report-contract.md#mentor-interpretation-rule);
generic chapter-end templates do not meet the standard.

Finally, it adds the PDF, figures, bilingual content, report, route, and library
card to an existing web reader. Structural checks, a production build, and
visual inspection happen before the agent claims completion.

## Installation

### Codex App and Codex CLI

Install just the skill without downloading the website's paper assets:

```bash
git clone --filter=blob:none --sparse https://github.com/sk-yan/paper-reader.git \
  ~/.codex/skills/paper-reader
git -C ~/.codex/skills/paper-reader sparse-checkout set references scripts examples
```

Restart Codex or begin a new task so the skill catalog refreshes.

Then attach a PDF, provide an arXiv/DOI/publisher link, or name an identifiable
paper. If you want web integration, also open the existing reader project or
provide its local path.

### Existing checkout

If you want to edit the skill locally, clone it anywhere and link it:

```bash
git clone https://github.com/sk-yan/paper-reader.git
mkdir -p ~/.codex/skills
ln -s "$PWD/paper-reader" ~/.codex/skills/paper-reader
```

### Other Agent Skills-compatible tools

Copy or link this repository into the tool's skills directory. The essential
entrypoint is `SKILL.md`; keep `references/`, `scripts/`, and `examples/`
beside it because the workflow reads them at runtime.

## Requirements

- An Agent Skills-compatible coding agent that can read `SKILL.md`.
- PDF extraction and page-rendering capability for PDF sources.
- Enough model context or a resumable workflow for full-paper translation.
- An existing web-reader project only if you want a deployed library entry.

The skill itself does not require a specific commercial model API. Individual
agents may use whatever PDF, translation, browser, or hosting capabilities are
configured in their environment. When a capability is unavailable, the skill
requires the agent to disclose the fallback and preserve the evidence contract.

## The Basic Workflow

1. **Resolve and register** — Find the source and web-reader project, reuse an
   existing paper slug, and record truthful `reading`, `queued`, or `completed`
   state.

2. **Map the source** — Recover every main section, formula, algorithm, figure,
   table, appendix, and reference before writing conclusions.

3. **Align bilingual content** — Preserve English source text and create
   meaning-aligned Chinese blocks with stable IDs and evidence targets.

4. **Place figures and tables** — Extract readable assets, preserve numbering
   and captions, and put them beside the source discussion they belong to.

5. **Write the deep-reading report** — Produce exactly 13 chapters, five
   research directions, and 10 answered reading-check questions.

6. **Build the reader** — Add the PDF, assets, typed data, paper route, and
   library card without leaking metadata from another paper.

7. **Verify and publish** — Run structural checks, tests, production build, and
   visual QA; deploy only when the target project already has an approved
   hosting path.

## Collection-aware libraries

Every paper registry entry must name one high-level `collection`. Collections
are independent shelves such as `world-models`, `medical-ai`, or `agents`;
multi-valued `domains` remain filters inside a shelf.

Reuse an existing collection only when the paper belongs there. If the topic is
genuinely unclear, register the paper as `uncategorized` for later review.
Never default a new paper to `world-models` merely because the first papers in a
library happened to use that topic. A deliberate new theme should receive a
collection definition and a `/collections/<collection>` route.

## Verified publication labels

Every paper card should state where the work was published or accepted. Use an
official venue, publisher, or paper record as evidence. Workshop papers must be
labeled as workshops and must not be presented as main-track papers. If no
acceptance can be confirmed—or the paper is only under review—display it as an
`arXiv` preprint instead of guessing a venue.

Store this as structured `publication` metadata (`kind`, `status`, `venue`,
`year`, and evidence `url`). Use an optional note when the accepted version has
a materially different title from the current preprint.

Official code links are optional. Add `codeUrl` only when the paper, an author
project page, or the official research organization identifies the repository.
If that evidence is missing, omit the button entirely—never guess from a
same-name repository or link a third-party reproduction.

## Personal reading marks

For readers that support an “already read” card flip, keep the user's reading
mark separate from processing status: a report can be fully generated without
having been read. A completion back face may use a checkmark seal and a reversible
flip action. Preserve existing marks when adding papers, and explain that
browser-local storage does not synchronize between devices. Respect keyboard
navigation and reduced-motion settings.

The bundled `web/` application demonstrates these behaviors. Its public content
is filtered by source-license evidence; it is not a copy of private accounts or
browser reading history.

## What's Inside

### Skill

- **`SKILL.md`** — Trigger phrases, end-to-end workflow, boundaries, and
  handoff requirements.

### Reader and library

- **`web/`** — Portable bilingual reader, topic shelves, image zoom, formula
  rendering and device-local completion cards.
- **`readings/`** — Markdown mentor reports and licensed bilingual companions.
- **`content-licenses.json`** — Explicit source-version reuse decisions.
- **`scripts/check-public-release.mjs`** — Fail-closed public content checks.
- **`.github/workflows/ci.yml`** — Automatic tests, type checks and production build.

### Contracts

- **`references/web-reader-contract.md`** — Web project discovery, typed paper
  data, route, registry, figure placement, progress, and publication rules.
- **`references/report-contract.md`** — The complete 13-chapter teaching and
  evidence contract.

### Validation

- **`scripts/validate-paper-entry.sh`** — Resolves paper/report modules from the
  route and checks the registry, PDF, bilingual blocks, 13 chapters, and 10
  reading questions.

### Examples

- **`examples/library-entry.ts`** — Typed library-card example.
- **`examples/progress.json`** — Resumable processing-state example.

## Website Contract

The default integration target is a Next.js paper library with shared reader
components:

```text
app/
  components/PaperReaderApp.tsx
  data/library.ts
  data/<paper-modules>.ts
  lib/content.ts
  papers/<slug>/page.tsx
public/papers/
```

Nested paper data directories and flat paper modules are both supported. The
paper route's relative imports are the source of truth. Adapt
[`references/web-reader-contract.md`](references/web-reader-contract.md) before
using the skill with a different architecture.

If no compatible site is available, the paper-reading artifacts can still be
completed locally. The agent should ask before creating a new production site
or changing its access policy.

## Validation

Run the structural validator against a completed entry:

```bash
bash scripts/validate-paper-entry.sh /absolute/path/to/site paper-slug
```

The validator is intentionally narrow. It cannot prove that a translation is
faithful, an experimental claim is correct, or a figure matches its caption;
the agent must still inspect those against the source PDF.

## Philosophy

- **Source before summary** — Build a complete paper map before explaining it.
- **Evidence over confidence** — Bind important claims to sections, equations,
  algorithms, figures, tables, or experiments.
- **Facts are not critique** — Separate what the paper says from evaluation and
  new research proposals.
- **Figures belong in context** — Put scientific assets where the paper
  introduces or interprets them.
- **Progress must be truthful** — `reading`, `queued`, and `completed` are
  operational states, not decoration.
- **Verification before completion** — A generated page is not delivered until
  its structure, build, and visual reading experience are checked.

## Privacy and Safety

Paper Reader contains no API keys, login automation, billing logic, or browser
cookie handling. It does not require client-side upload of private PDFs.

Do not commit source PDFs without permission. Never publish local absolute
paths, hosting project IDs, progress files, account details, tokens, or
deployment credentials.

## License

Software and skill: MIT — see [LICENSE](LICENSE). Paper materials and adaptations:
the per-paper licenses in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
