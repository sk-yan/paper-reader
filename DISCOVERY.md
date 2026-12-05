# 发布每日发现

公开页面：[每日发现](https://sk-yan.github.io/paper-reader/discovery/)。每期永久链接为 `/paper-reader/discovery/YYYY-MM-DD/`。

## 栏目边界

独立推荐以每期 JSON 的 `trackPicks: {ysk: [...], ls: [...]}` 为准，不从旧的 `priorities` 或关键词自动平分。分别为两条线选出最值得读的两篇并排序；相关性不足时允许 0–1 篇，页面会说明缺额。每项填写本期 candidates 或 updates 中的 id、短标题 label、面向该线的 reason、原文阅读位置 section、带着读的 question。两栏若选中同一论文，各写独立理由与问题；公共候选元数据只存一次。旧版 priorities 保留在折叠的原期记录中，不再作为默认推荐。

- 每日发现是候选初筛，不是13章精读。不得把候选追加到 `libraryPapers` 并标记 completed。
- 只发布已核验论文元数据、官方链接与原创简述/评论。不得复制全文、完整译文、原图或PDF；不上传私人库、抓取缓存、自动化状态、令牌或本地绝对路径。
- 区分简报日期、首次提交日期和修订日期；有范围与数量上限的查询不能宣称全网覆盖。部分来源失败时注明缺口，不能把失败当零新增。
- 同一篇论文跨主题只有一条 candidate，topics 可多选。旧稿更新单列 updates。不要将主观初筛分数写成作者指标或质量认证。

## 新一期发布步骤

1. 读取当前 `web/app/data/research-focus.ts` 与公开库登记，完成去重、日期和来源核验。
2. 创建 `web/app/data/discovery/YYYY-MM-DD.json`，沿用已发布样例与 `web/app/lib/discovery.ts` 类型。保留 windowStart/windowEnd、summary、priorities、candidates、updates、原创 reportMarkdown 与 appendixMarkdown。
3. 在 `web/app/data/discovery/index.ts` 导入并注册该期。日期页通过 generateStaticParams 自动导出，列表入口和“最新一期”自动更新。重复运行同一天时更新原日期，不新增重复日报。
4. 简报内部的筛选附录链接使用 `#screening`；完整候选可用 `#candidates`。不要留下 `.md` 相对链接或本地文件链接。
5. 执行 `npm test`、`npm run typecheck`、`node ../scripts/check-public-release.mjs`；使用 `PAPER_ATLAS_STATIC_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/paper-reader npm run build:pages` 构建，再执行 `node ../scripts/check-pages-export.mjs`。检查新数据不包含私有路径、原文媒体、密钥。
6. 只提交本期数据与必要注册改动，推送 `sk-yan/paper-reader`，等待 GitHub Pages 成功后读取真实日期URL。内容已生成、已推送、已上线是三个不同状态。
7. 在 Codex 聊天给出线上链接；若推送或部署失败，报告失败阶段，不声称已上线。清理本次生成的临时依赖和构建目录，保留可恢复的源码。

## 每张推荐卡必须回答的问题

`priorities` 不是标题列表。每篇推荐都必须填写 `reason` 和 `readingGuide`，让读者在网页上直接看懂为什么推荐、应读多深、重点在哪。完整候选列表中同一推荐也会显示导读入口。

```json
{
  "id": "2611.27166",
  "label": "Mem-X",
  "reason": "借鉴如何检验任务确实依赖历史，而不是把终点成功误认为记忆有效。",
  "readingGuide": {
    "essential": false,
    "role": "评测参考",
    "focus": [
      {
        "section": "§III-A / III-E：任务与指标",
        "question": "历史对象与路线如何进入任务，哪些指标检查有序历史锚点？",
        "url": "https://arxiv.org/html/2611.27166v1#S3"
      },
      {
        "section": "§V / Table III、V：结果与消融",
        "question": "为什么 SR 与 C-SR 差距大，定位、检索和探索各解决什么问题？",
        "url": "https://arxiv.org/html/2611.27166v1#S5"
      }
    ],
    "caution": "这是仿真导航评测，不是机器人操作自进化已被验证的证据。"
  }
}
```

- `essential: true` 显示「优先读」，`false` 显示「按需参考」。依据当前研究相关性判断，不把全部推荐机械地设为优先，也不把它当论文质量分数。
- `role` 说明阅读定位，例如方法近邻、评测参考、训练底座参考、邻域启发；定位与「已完成精读」状态相互独立。
- `reason` 写具体研究联系，不能只复述标题或“效果很好”。
- `focus` 给 2–4 个已核对的位置和带着读的问题；章节/表图编号不得猜测。URL 锁定推荐对应的官方版本；未确认 HTML 锚点可链接该版本 HTML 根页面。
- `caution` 明确不能据此推出的结论，尤其区分训练/冻结、回合内/跨回合、仿真/真机、同任务修复/未见任务泛化。
- 信息不足时先保留为普通候选，不生成虚假的详细导读来凑推荐。类型保留旧数据兼容，但测试要求所有正式推荐卡具备完整导读。
- 历史卡片可根据已核实的原期内容补充阅读建议，不改论文版本、候选数量、原报告或精读完成状态。

经过方向复审，只有关键词相似、对当前任何研究线都没有可说明的机制、对照或评测价值的候选，不进入活跃列表。不要将“暂时不优先”当作移除理由。历史清理只处理逐项核对过的条目；保留原期筛选文字，并用 `scopeRemovals` 说明日期页计数与原始检索记录的差异。旧版本仅因日期重叠再次出现时，不重新收录已确认无关的论文。

日常调度由 Codex 中的「Paper Atlas 每日论文发现」执行，不依赖新增GitHub定时工作流，也不恢复私人库同步。
