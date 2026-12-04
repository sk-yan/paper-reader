# Thirteen-Chapter Close-Reading Report Contract

## Grounding rules

- Write in Chinese.
- Explain a term before relying on it.
- Bind important conclusions to the paper's section, equation, algorithm, figure, table, appendix, or experiment.
- Use `论文事实` for claims explicitly supported by the source.
- Use `评价` for evidence-based critique.
- Use `这是推断` for reasoned conclusions not explicitly made by the authors.
- Use `不确定` when the available paper content does not support a reliable answer.
- Do not turn the report into an expanded abstract. Teach the paper from global understanding to mechanisms, evidence, critique, and transfer.
- Preserve narrow claims: prediction quality is not automatically planning quality; confidence is not automatically calibration; engineering integration is not automatically a new learning principle.

## Math in the report

Formulas are evidence, so a formula that renders wrong invalidates the paragraph
that cites it. KaTeX does not error on these mistakes — it silently prints the
LaTeX control words.

- Escape LaTeX exactly once. Inside a string literal `\mathrm` is `\\mathrm`;
  `\\\\mathrm` reaches KaTeX as a line break plus the literal word `mathrm`.
- Never put `\\` inside `$...$`, or inside a display formula that is not a
  multi-line environment (`aligned`, `cases`, `array`, `matrix`). It becomes an
  invisible line break and displaces the rest of the formula.
- Keep formulas to the KaTeX subset and add missing package commands as macros
  in the site's `app/lib/math-options.ts` rather than changing the notation.
- Verify by rendering, not by reading: see the formula contract in
  `web-reader-contract.md`. A stray `\\` survives every structural check.

## Mentor interpretation rule

Keep the 13-chapter outline; **do not template the teaching**. After each substantive subsection, write an original Chinese block beginning with `> **导师解读**：`. One block can connect adjacent short equations or paragraphs. Write it in the paper's report Markdown itself. Do not substitute profile interpolation, a shared chapter-end fallback, or paraphrases of the preceding paragraph.

- **讲机制：让读者亲自走一遍。** Pick a concrete case that exposes why the mechanism is needed. Trace what is known at the decision point, what is computed, read or updated, and what output changes the next decision. Walk the central formula or algorithm through one value, branch or limiting case. Show what would go wrong under a plausible alternative. Prefer a case in the paper and cite its location. Mark invented conditions or numbers as `教学例（非论文实验）`; an untested explanation is `这是推断`, not an ablation result.
- **读实验：从要区分的解释出发。** For each key experiment, point to the original table rows, figure axes or ablation. Identify the two conditions, what changed, what actually stayed fixed, and what was counted (unit, denominator, budget or time axis as relevant). Interpret the verified result in plain Chinese: which explanation does the comparison favor, and which can it not separate? Distinguish method comparisons from learning curves, percentage points from relative changes, and cumulative success from per-attempt performance. If the decisive control, uncertainty estimate or matching protocol is missing, say so; a proposed control is not a reported result.
- **换论文类型，换讲法。** For a benchmark, score the same behavior under the old and new rule to reveal the shortcut. For a system, follow one decision across components and find the comparison that isolates the claimed gain. For theory without experiments, work a minimal example and show which assumption the conclusion needs; do not invent a control group.

**Worked examples — calibrate the reasoning, do not reuse the wording:**

> **导师解读**：教学例（非论文实验）：夹爪两次都到了试管口，一次抬起，一次滑落。写入时结果已经发生，所以 Zeva 的合并分数可以同时比较阶段和效果；下次生成动作时，新效果还没发生，只能先用当前阶段找过去的效果，再交给策略决定动作。若用下一步的真实效果作查询，就把未来信息泄露给了策略。这里解释的是写入和读取为何不对称，不是声称合并规则一定能区分每次滑落。（Zeva，式 8–11）

> **导师解读**：Robo-Cortex 表 2 的第一轮里，Basic 和加短期记忆的配置都有 IGNav 成功率：36.11% 对 40.18%。这是同一轮两种配置相差 4.07 个百分点。第三轮完整系统是 44.29%，但没有第三轮 Basic 那一格；拿它减第一轮的 36.11%，轮次与系统配置同时变了。因此前一比较支持短期记忆在这个设置下有帮助，后一差值不能单独归因于长期记忆积累。想检验积累，需要同轮、同任务与同预算的记忆开关对照。

**Before marking a report complete**, read its actual exported mentor text alongside the cited source. Could a student, with the paper closed, replay the key decision, explain why a specified control matters, and name one claim the evidence does not establish? If replacing the paper name leaves the explanation equally usable, or the paragraph merely tells the student to “注意输入输出 / 结合消融理解”, rewrite it. Heading counts, mentor labels and a successful build are not evidence of teaching quality.

## Required opening

Start with:

```markdown
# 《<Paper title>》中文精读报告

> 论文：<verified citation>
> 阅读约定：
> - “论文事实”……
> - “评价”……
> - “这是推断”……
```

## Required chapters

### 1. 这篇论文一句话在做什么

State in direct language:

- the research object;
- the problem;
- the proposed method.

End with one technically precise sentence and its source anchor.

### 2. 背景从 0 讲起

Explain:

- what the field originally tries to solve;
- mainstream prior approaches;
- their limitations;
- why this problem matters.

### 3. 论文的问题定义

Explicitly identify:

- inputs;
- outputs;
- optimization objective;
- training, testing, and runtime behavior;
- frozen and updated components;
- environment, reward, and feedback.

If no loss or training exists, say so directly.

### 4. 方法总览

Give a numbered step-by-step workflow before formulas. Explain the purpose of each step and why it is required. Include a compact text flow diagram when the method has at least three connected modules.

### 5. 核心机制精读

For every key module, cover:

- problem solved;
- operation;
- inputs;
- outputs;
- connections;
- expected effect if removed.

Tie removal claims to ablations when available.

### 6. 公式/算法逐行解释

Do not skip equations or algorithms. For each:

- define every symbol;
- state what is calculated;
- map it to the workflow;
- explain intuition;
- show implementation-oriented pseudocode.

For an algorithm, explain initialization, every branch or update, and returned values.

### 7. 实验部分精读

Cover:

- datasets, benchmarks, and environments;
- backbone models;
- API, local, and trainable status;
- baselines;
- metric definitions;
- meaning of every main-table row and column;
- key results;
- ablations;
- weak, mixed, or cautionary results.

Quote exact numbers only after verifying the table.

### 8. 训练和推理成本分析

State:

- whether model parameters train;
- whether only memory, context, or cache changes;
- GPU and API requirements;
- dominant experiment cost;
- minimum reproduction configuration.

Do not invent unreported cost numbers.

### 9. 这篇论文真正的贡献

Separate:

- claimed contributions;
- defensible contributions;
- engineering combinations;
- likely reviewer objections.

### 10. 和相关论文的关系

Compare against:

- RAG and memory agents;
- test-time adaptation;
- reinforcement learning;
- world models;
- agent planning;
- self-evolving agents.

Also compare concrete related works named in the paper.

### 11. 我应该怎么复现一个最小版本

Provide:

- minimum environment;
- minimum model;
- stored data structures;
- stepwise pseudocode;
- required logs;
- minimum experiment tables.

Separate paper-required fields from reproduction improvements proposed by the reviewer.

### 12. 如果我要基于它做新论文

Give exactly five feasible directions. For each:

- idea;
- change from the paper;
- why it may work;
- required experiments;
- risks.

Label the whole chapter as research proposals rather than paper content.

### 13. 阅读检查题与参考答案

Provide exactly 10 questions and answers spanning:

- background;
- method;
- formulas or algorithms;
- experiments;
- limitations;
- reproducibility.

Questions must test understanding rather than recall of section titles.

## Final report checks

For an authorized library retrofit, check every in-scope report after rendering; preserve heading boundaries and ensure repeated composition does not duplicate notes. These structural checks supplement, rather than replace, the mentor review above.

- Exactly 13 numbered `##` chapters.
- Exactly five directions in Chapter 12.
- Exactly 10 questions with answers in Chapter 13.
- Every main table and central algorithm is discussed.
- Strongest positive and strongest cautionary result are both reported.
- All uncertain or inferred statements are labeled.
- No chapter is empty or generic.
- Every substantive subsection ends with a non-redundant `导师解读` block.
