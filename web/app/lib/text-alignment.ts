import type { PaperBlock } from "./content";
import records from "../data/sentence-alignments.json";
import { fingerprint } from "../../../scripts/alignment-segments.mjs";

type AlignmentRecord = { hash: string; ends: number[][]; method: string };
const registry = records as Record<string, AlignmentRecord>;

// Reviewed semantic boundaries, not sentence-count matching. The last group
// consumes the rest. In s004, two English sentences share one Chinese sentence.
const boundaries: Record<string, [string, string][]> = {
  "zetta-s001": [
    ["end-to-end policy models.", "端到端策略模型的不足。"],
    ["an episode completes.", "整个回合结束后才反思。"],
    ["large agentic models.", "无法达到这一频率。"],
    ["base policy frozen.", "运行时检查器与恢复技能。"],
    ["validation-gated skill updates.", "决定是否更新技能。"],
    ["“Aha Moments” emerge.", "机器人“顿悟时刻”。"],
  ],
  "zetta-f001": [
    ["embodied self-evolution.", "具身自演化建立闭环。"],
    ["skills across rollouts.", "可复用检查器与恢复技能。"],
    ["CPUs, and GPUs.", "CPU 和 GPU。"],
  ],
  "zetta-s002": [
    ["for effective scaling.", "有效的规模扩展。"],
    ["[27, 28].", "[27, 28]。"],
  ],
  "zetta-s003": [
    ["self-exploration in environments.", "环境中的自主探索学习。"],
    ["actually realize this learning.", "没有真正实现这种学习。"],
    ["the episode is completed.", "直到回合结束后才反思。"],
  ],
  "zetta-s004": [
    ["robots and changing environments.", "机器人与变化环境之间的高频交互。"],
    ["[39, 40].", "[39, 40]。"],
    ["[41, 42, 43].", "[41, 42, 43]。"],
    ["[44, 45, 46, 47, 48].", "[44, 45, 46, 47, 48]。"],
    ["at the moment of failure.", "失败瞬间的精确状态。"],
  ],
  "zetta-s005": [
    ["actions and environments.", "并触发智能体介入。"],
    ["(Figure 1).", "执行框架（图 1）。"],
    ["skills from the rollouts.", "框架 $H=\\{C,R,T\\}$。"],
    ["loops to enable self-evolution.", "三个不同时间尺度的循环。"],
    ["recovery skills when necessary.", "调用对应恢复技能。"],
    ["candidate critics and recoveries.", "提出候选检查器与恢复方案。"],
    ["stable updates in code space.", "范围受限、稳定的更新。"],
    ["adds them to the skill memory.", "再将其加入技能记忆。"],
  ],
  "zetta-s006": [
    ["learning from self-exploration.", "从自主探索中学习。"],
    ["produce faster evolution.", "演化就越快。"],
    ["self-evolving embodied agents.", "环境执行基础设施。"],
    ["and asynchronous scheduling.", "与异构执行资源解耦。"],
  ],
};

function splitAtEnds(text: string, ends: string[]): string[] | null {
  let start = 0;
  const parts: string[] = [];
  for (const end of ends) {
    const found = text.indexOf(end, start);
    if (found < start) return null;
    const next = found + end.length;
    parts.push(text.slice(start, next));
    start = next;
  }
  if (!text.slice(start).trim()) return null;
  return [...parts, text.slice(start)];
}

export function alignedUnits(block: PaperBlock) {
  const ends = boundaries[block.id];
  if (ends) {
    const en = splitAtEnds(block.english, ends.map(([e]) => e));
    const zh = splitAtEnds(block.chinese, ends.map(([, z]) => z));
    if (en && zh) return { precision: "sentence" as const,
      units: en.map((english, i) => ({ english, chinese: zh[i] })) };
  }
  const record = registry[block.id];
  if (record && record.hash === fingerprint(block.english, block.chinese)) {
    let enStart = 0, zhStart = 0;
    const valid = record.ends.length > 0 && record.ends.every(([e,z]) => {
      const ok = Number.isInteger(e) && Number.isInteger(z) && e > enStart && z > zhStart && e <= block.english.length && z <= block.chinese.length;
      enStart=e;zhStart=z;return ok;
    }) && enStart === block.english.length && zhStart === block.chinese.length;
    if (valid) {
      enStart=0;zhStart=0;
      return { precision: "sentence" as const, units: record.ends.map(([e,z]) => {
        const unit={english:block.english.slice(enStart,e),chinese:block.chinese.slice(zhStart,z)};
        enStart=e;zhStart=z;return unit;
      }) };
    }
  }
  // Never guess semantic correspondence from punctuation or equal counts.
  return { precision: "paragraph" as const,
    units: [{ english: block.english, chinese: block.chinese }] };
}
