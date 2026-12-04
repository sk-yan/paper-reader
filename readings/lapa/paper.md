# LAPA · 全文对照

Jinhao Li, Xinche Zhang, Shanghong Xie, Annan Wang, Zirong Ma, Zhiyuan Ma, Yixuan Liu, Zhongye Xia, Tianlin Huo, Sen Song, Xueqiao Han (2026). [arXiv:2612.04158v1](https://arxiv.org/abs/2612.04158v1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。原文与图表归作者。译文、公式与表格重排、图像格式转换为改编；不代表作者认可。

## 题名与摘要

<a id="lapa-b0001"></a>

**Source:** p.1 · pdf-p1

**Original:**

Jinhao Li¹²*, Xinche Zhang²*, Shanghong Xie²³*, Annan Wang¹, Zirong Ma¹, Zhiyuan Ma², Yixuan Liu², Zhongye Xia², Tianlin Huo²†, Sen Song²†, Xueqiao Han¹† ¹ Shenyuan Robotics; ² Tsinghua University; ³ Peking University. * Equal contribution; † Corresponding author.

**中文:**

Jinhao Li¹²*、Xinche Zhang²*、Shanghong Xie²³*、Annan Wang¹、Zirong Ma¹、Zhiyuan Ma²、Yixuan Liu²、Zhongye Xia²、Tianlin Huo²†、Sen Song²†、Xueqiao Han¹† ¹ Shenyuan Robotics；² 清华大学；³ 北京大学。* 同等贡献；† 通讯作者。

<a id="lapa-b0002"></a>

**Source:** p.1 · front

**Original:**

Plan Where You Land: Closed-Loop Adaptation for Hierarchical World Models

**中文:**

按实际落点规划：层次化世界模型的闭环适配

<a id="lapa-b0003"></a>

**Source:** abstract1

**Original:**

Abstract

**中文:**

摘要

<a id="lapa-b0004"></a>

**Source:** p.1 · abstract1.1

**Original:**

Hierarchical latent world models plan long-horizon behaviour by letting a high level propose subgoals that a low-level planner pursues. Because the high level is trained offline, it learns where the demonstrator goes, not where the agent’s own low-level planner lands. We call this mismatch the competence gap, prove that offline data cannot identify it once the agent leaves the demonstrations’ support, and find it in both HWM-style hierarchies and H-JEPA, where subgoals miss the agent’s actual landing by 2–210$\times$ the high level’s error on held-out demonstrations. We introduce Landing-Aware Planning and Adaptation (LAPA), which closes the gap with the agent in the loop: a landing model of “world plus my own controller”, learned from a few hundred practice episodes, lets the high level plan by where the agent will actually land, and failure attribution, computed from the low-level planner’s own prediction, decides which level learns from the practice. A minimal model predicts, and the planners’ logs agree, that correcting the high level’s model of the agent beats penalising unreachable subgoals or relabelling the high level. Across two families of hierarchical world models with two or three levels, sampling- and gradient-based planners and seven domains, LAPA improves on the offline hierarchy in seventeen hierarchy–task combinations, by 6 to 52 points within two rounds and including released H-JEPA and HWM checkpoints; the same landing model trained on 100k demonstrator transitions does not help. On two domains held out until every setting was fixed, attribution chose opposite levels to update before any update was evaluated, in both the chosen update helped more than the other, and success on the held-out maze rose from 9% to 61%.

**中文:**

层次化潜空间世界模型用高层提出子目标，再由低层规划器去追，从而规划长时行为。 高层经离线训练，学到的是示范者会到哪里，而非智能体自身低层规划器最终会到哪里。 我们称之为能力缺口，证明当智能体离开示范的支持集，离线数据无法辨识这一缺口；在 HWM 式层次结构和 H-JEPA 中，子目标与实际落点间的误差是高层在留出示范上预测误差的 2–210$\times$。 我们提出落点感知规划与适配（LAPA），把智能体自身纳入闭环：用数百个练习回合学出“环境加上自身控制器”的落点模型，使高层能按实际落点规划；再利用低层规划器本来就有的预测进行失败归因，决定哪一层从实践中学习。 一个简化模型预测，校正高层对智能体自身能力的建模优于惩罚不可达子目标或重新标记高层；规划日志印证了这一预测。 实验覆盖两类层次世界模型、两层与三层结构、采样与梯度规划器以及七个域；在含已发布 H-JEPA 和 HWM 检查点的 17 个层次结构—任务组合中，LAPA 在两轮内相对离线系统提高了 6–52 个百分点，而同样的落点模型用十万条示范转移训练没有帮助。 在所有设置固定后才引入的两个留出域上，尚未测量更新效果，归因就分别选择了相反的层；两域中被选的更新都更有帮助，留出迷宫的成功率从 9% 升至 61%。

## 1 引言

<a id="lapa-b0005"></a>

**Source:** S1

**Original:**

1 Introduction

**中文:**

1 引言

<a id="lapa-b0006"></a>

**Source:** p.2 · S1.F1

![LAPA 图 1](../../web/public/papers/lapa/assets/fig1.png)

**Original:**

Figure 1: A few hundred practice episodes beat 100k demonstrator transitions. (a) The same landing model $\Phi$ lowers success by 5 points on average when trained on 100k demonstrator transitions, and raises it by 15 when trained on 200–600 of the agent’s own practice episodes (24–80$\times$ fewer transitions), in all six settings of (b); two rounds of LAPA raise it by 25. (b) Success per setting; numbers: gain of LAPA over the offline hierarchy (gray), in points. Mean $\pm$ s.e. over three seeds or released checkpoints; †held out until every setting was fixed.

**中文:**

图 1：数百回合的自身练习胜过十万条示范转移。 (a) 在图 (b) 所示的六种设置中，同一个落点模型 $\Phi$ 用十万条示范转移训练后，成功率平均下降 5 个百分点；用智能体自身 200–600 个回合训练（转移数少 24–80$\times$），成功率平均提高 15 个百分点；两轮 LAPA 后提高 25 个百分点。 (b) 各设置的成功率；数字为 LAPA 相对离线层次模型（灰色）的百分点增益。 结果为三个种子或三个已发布检查点的均值 $\pm$ 标准误；† 表示直到所有设置固定后才启用的留出域。

<a id="lapa-b0007"></a>

**Source:** p.1 · S1.p1.1

**Original:**

Latent world models let agents plan from offline data alone: an encoder maps images to latents, an action-conditioned predictor rolls them forward, and model-predictive control (MPC) searches for actions whose predicted outcome matches a goal image (Zhou et al., 2025a; Sobal et al., 2025; Assran et al., 2025; Maes et al., 2026; Nam et al., 2026; Zholus et al., 2026). Planning with a single model degrades quickly with the horizon, because prediction errors compound and the search space grows (Yalovetzky et al., 2026; Psenka et al., 2026). Hierarchical world models (LeCun, 2022; Zhang et al., 2026b; Zhang et al., 2026a; Li et al., 2026) address this with a high-level model over temporally abstract macro-actions: the high level proposes latent subgoals and a low-level planner pursues them.

**中文:**

有了潜空间世界模型，智能体仅凭离线数据即可学习规划：编码器将图像映射为隐状态，动作条件预测器向前展开，模型预测控制（MPC）再搜索预测结果与目标图像相符的动作（Zhou 等，2025a；Sobal 等，2025；Assran 等，2025；Maes 等，2026；Nam 等，2026；Zholus 等，2026）。 预测误差累积、搜索空间增大，导致单模型规划随时域延长而迅速退化（Yalovetzky 等，2026；Psenka 等，2026）。 层次世界模型（LeCun，2022；Zhang 等，2026b、2026a；Li 等，2026）在时间抽象的宏动作上建立高层模型：高层提出潜在子目标，低层规划器负责追踪。

<a id="lapa-b0008"></a>

**Source:** p.1 · S1.p2.1

**Original:**

Whether the levels share one latent space (HWM) or learn one each (H-JEPA), and whether they plan by sampling or by gradient descent, these hierarchies rest on an assumption that is rarely stated: the high level treats the subgoal it predicts as the state the agent will reach. But its transition model is learned from the offline trajectories of a different agent, the demonstrator. The agent’s own low-level planner, which optimises an imperfect model with a finite sampling budget, reaches different states. We call this mismatch the competence gap. HWM itself observes that its subgoals “are not always reachable by the low-level planner” and leaves low-level feedback to future work (Zhang et al., 2026b).

**中文:**

无论两个层级共享潜空间（HWM）还是分别学习潜空间（H-JEPA），无论采用采样还是梯度下降规划，它们都依赖一个很少明说的假设：高层把预测子目标当作智能体将实际达到的状态。 但这个转移模型是从另一个智能体——示范者——的离线轨迹中学来的。 智能体自己的低层规划器在有限采样预算内优化并不完美的模型，实际到达的状态与示范者不同。 我们称这种错位为能力缺口。 HWM 的作者也发现低层规划器并非总能抵达其子目标，并把引入低层反馈留作后续工作（Zhang 等，2026b）。

<a id="lapa-b0009"></a>

**Source:** p.1 · S1.p3.1

**Original:**

The gap is large, the demonstrations do not reveal it, and it matters for planning. In HWM-style hierarchies on LeWM (Maes et al., 2026) and in the end-to-end H-JEPA alike, the subgoals miss where the agent actually lands by far more than the high level errs on held-out demonstrations, by more than two orders of magnitude on PointMaze, and a landing model fit on the demonstrator data does not reduce the miss (Sec. 5.2). Proposition 1 explains why: beyond the demonstrations’ support, offline data does not in general identify where the agent lands. Proposition 2 shows that the resulting planning error accumulates over the horizon.

**中文:**

能力缺口很大，示范数据揭示不了它，而且它确实影响规划。 无论是在 LeWM 上搭建的 HWM 式模型（Maes 等，2026）还是端到端的 H-JEPA，子目标偏离实际落点的程度都远大于高层在留出示范上的误差；PointMaze 上相差超过两个数量级。用示范数据拟合落点模型也没能消除偏差（§5.2）。 命题 1 给出原因：一旦离开示范支持集，离线数据一般无法辨识智能体会落在哪里。 命题 2 表明由此产生的规划误差会随时域累积。

<a id="lapa-b0010"></a>

**Source:** p.2 · S1.p4.1

**Original:**

Our key observation is that the agent’s own practice reveals the gap, and that every hierarchical MPC already computes what is needed to use it. Each executed segment records the subgoal it was given, what the low-level planner expected to achieve, and where the agent actually landed. From these records, Landing-Aware Planning and Adaptation (LAPA) (i) learns a landing model $\Phi$ of “world plus my own controller” and lets the high level plan through it (Fig. 2b); (ii) uses failure attribution to assign each missed subgoal to the high level when the shortfall that the low-level planner itself predicted dominates the miss (a competence failure), or to the low level when its model’s error on the executed actions dominates (a dynamics failure; Fig. 2a); and (iii) routes the data to the corresponding level and re-collects it with the updated planner (Fig. 2c). A minimal model (Proposition 3) explains why correcting the high level’s model of the agent beats both penalising unreachable subgoals and re-training the high level on agent data: commanding and predicting must be decoupled.

**中文:**

我们的关键观察是：智能体自己的练习能揭示缺口，而层次 MPC 已经计算了利用这一缺口所需的信息。 每个执行片段都记录了接到的子目标、低层预计达到的结果，以及真实落点。 落点感知规划与适配（LAPA）利用这些记录：（i）学习“环境加自身控制器”的落点模型 $\Phi$，让高层按它展开（图 2b）；（ii）若不足主要已体现在低层自己预计的结果中，则将失手归到高层（能力型失败），若模型对实际动作的预测误差占主导，则归到低层（动力学失败；图 2a）；（iii）把数据分配到对应层，并让更新后的规划器重新采集（图 2c）。 简化模型（命题 3）说明为何校正高层对智能体的建模胜过惩罚不可达子目标或用智能体数据重训高层：下达什么命令与预计落在哪里必须分开。

<a id="lapa-b0011"></a>

**Source:** p.2 · S1.p5.1

**Original:**

We test LAPA on two families of hierarchies that differ in latent structure, training and planner: HWM-style hierarchies on LeWM in five simulated domains, two of which we held out until every setting was fixed, and the released H-JEPA (Zhang et al., 2026a) and HWM checkpoints with two and three levels, to which the rule applies recursively. Across seven domains, LAPA improves on the offline hierarchy in seventeen combinations of hierarchy and task set, by 6 to 52 points within two rounds (Fig. 1, Table 2): it doubles success on Push-T (24%$\to$50%), lifts the three-level H-JEPA from 51% to 93%, and raises a held-out maze from 9% to 61%. The gains come from the agent’s own data: the same models trained on demonstrator data do not achieve them. On the two held-out domains, attribution selected opposite levels to update before any update was evaluated, and in both the selected update helped more than the other. Our contributions are:

**中文:**

我们在两类层次模型上检验 LAPA；它们的潜空间、训练与规划器均不同。一类是在五个仿真域中基于 LeWM 构建的 HWM 式模型，其中两域直到参数全部固定后才加入；另一类是已发布的两层和三层 H-JEPA（Zhang 等，2026a）与 HWM 检查点，规则可递归使用。 在七个域的 17 个层次结构—任务集组合上，两轮内相对离线系统提高 6–52 个百分点（图 1、表 2）：Push-T 的成功率约翻倍（24%$\to$50%），三层 H-JEPA 由 51% 升至 93%，留出迷宫由 9% 升至 61%。 收益来自智能体自身的数据，同模型用示范数据训练得不到这些改善。 对于两个留出域，在任何更新效果被测量之前，归因就分别选择了不同层，且两个域中被选中的更新都更有效。 本文贡献如下：

<a id="lapa-b0012"></a>

**Source:** p.2 · S1.I1.i1.p1.1

**Original:**

The competence gap: a formalisation with a non-identifiability result for offline data, a planning-error bound and a minimal model of why correcting the high level beats penalising or relabelling subgoals (Sec. 3), and measurements showing that the gap is large in two families of hierarchies (Sec. 5.2).

**中文:**

能力缺口：给出形式化定义、离线不可辨识性结果和规划误差界；用极简模型解释为何应校正高层而非惩罚或重标子目标（§3），并在两类层次模型中测得明显缺口（§5.2）。

<a id="lapa-b0013"></a>

**Source:** p.2 · S1.I1.i2.p1.1

**Original:**

LAPA: landing-aware planning through a landing model $\Phi$, and adaptation guided by a free failure attribution of each missed subgoal that routes practice to the level that should learn, using only quantities that a hierarchical MPC already computes (Sec. 4).

**中文:**

LAPA：通过落点模型 $\Phi$ 做落点感知规划；根据失手子目标的归因决定哪层从练习中学习。归因只用层次 MPC 已经计算的量，不增加额外推断开销（§4）。

<a id="lapa-b0014"></a>

**Source:** S1.I1.i3.p1.1

**Original:**

Evidence for the mechanism: planning through $\Phi$ changes the commanded subgoals as the minimal model predicts (Sec. 5.3); attribution selects an update that helps, including on two held-out domains (Secs. 5.4–5.5); and practice should be re-collected by the current planner (Sec. 5.4).

**中文:**

机制证据：按 $\Phi$ 规划后，下达的子目标发生了简化模型所预测的变化（§5.3）；在包括两个留出域的实验中，归因选中了有效的更新（§5.4–5.5）；练习应由当前规划器重新采集（§5.4）。

<a id="lapa-b0015"></a>

**Source:** p.3 · S1.F2

![LAPA 图 2](../../web/public/papers/lapa/assets/fig2.png)

**Original:**

Figure 2: How LAPA learns from the agent’s own practice. (a) Failure attribution. The high level commands a subgoal $c$, the low level predicts that it will end at $\hat{z}^{\mathrm{term}}$, and the agent lands at $z^{\mathrm{real}}$. The larger of the planned miss $p$ and the model error $e$ tells whether a failed segment is a competence or a dynamics failure; $\Phi$ estimates the landing. (b) Landing-aware planning. The high level still commands $c_{k}=f_{H}(z_{k},u_{k})$ but rolls forward from the landings that $\Phi$ predicts, scores the trajectory against the goal $z_{g}$, and sends the first subgoal (or the goal, if one segment suffices) to the low level. (c) Closed-loop adaptation. The practice $D_{r}$ of round $r$ joins the log $D$. Competence failures call for refitting $\Phi$ and dynamics failures for adapting the low-level model $M$, each when its share of the round’s failures is large enough (Sec. 4); the selected models train on all practice so far, and the updated planner collects the next round.

**中文:**

图 2：LAPA 怎样从智能体自身的练习中学习。 (a) 失败归因。 高层下达子目标 $c$，低层预计终点为 $\hat{z}^{\mathrm{term}}$，智能体实际落在 $z^{\mathrm{real}}$。 比较计划偏差 $p$ 与模型误差 $e$，由较大者判断失手片段属于能力型还是动力学型；$\Phi$ 估计落点。 (b) 落点感知规划。 高层仍下达 $c_{k}=f_{H}(z_{k},u_{k})$，但从 $\Phi$ 预测的落点继续展开，按最终目标 $z_{g}$ 给轨迹评分，再把第一个子目标（若一段就够则交付最终目标）发送给低层。 (c) 闭环适配。 第 $r$ 轮实践 $D_{r}$ 加入日志 $D$。 当两种失败各自在本轮失手中的占比足够大时，能力型失败触发重拟合 $\Phi$，动力学型失败触发更新低层模型 $M$（§4）；选中的模型用迄今所有实践训练，下一轮由更新后的规划器收集。

## 2 相关工作

<a id="lapa-b0016"></a>

**Source:** S2

**Original:**

2 Related Work

**中文:**

2 相关工作

<a id="lapa-b0017"></a>

**Source:** p.3 · S2.p1.1

**Original:**

LAPA sits where three lines of work meet: latent world models and their adaptation, hierarchies with subgoals that may be unreachable, and models of an agent’s own closed loop. App. 9 extends this section.

**中文:**

LAPA 位于三条研究线的交点：潜空间世界模型及其适配、子目标未必可达的层次规划，以及对智能体自身闭环的建模。 附录 9 进一步讨论相关研究。

<a id="lapa-b0018"></a>

**Source:** p.3 · S2.SS0.SSS0.Px1

**Original:**

Latent world models and their adaptation.

**中文:**

潜空间世界模型及其适配。

<a id="lapa-b0019"></a>

**Source:** p.3 · S2.SS0.SSS0.Px1.p1.1

**Original:**

DINO-WM (Zhou et al., 2025a) plans on frozen DINOv2 features; PLDM (Sobal et al., 2025) and LeWM (Maes et al., 2026) train JEPA world models end-to-end from reward-free offline data (Zhao et al., 2026; Wang et al., 2026c; Cui et al., 2026); V-JEPA 2-AC (Assran et al., 2025) plans manipulation with a video-pretrained encoder (Kuhn et al., 2026). Test-time and sim-to-real adaptation adapt a flat model’s dynamics (Wang et al., 2026a; Levy et al., 2026); LAPA adapts a hierarchy, and failure attribution decides which level.

**中文:**

DINO-WM（Zhou 等，2025a）在冻结的 DINOv2 特征上规划；PLDM（Sobal 等，2025）和 LeWM（Maes 等，2026）利用无奖励离线数据端到端训练 JEPA 世界模型（Zhao 等，2026；Wang 等，2026c；Cui 等，2026）；V-JEPA 2-AC（Assran 等，2025）用视频预训练编码器规划操作（Kuhn 等，2026）。 测试时适配及仿真到真实的适配会调整平坦模型的动力学（Wang 等，2026a；Levy 等，2026）；LAPA 适配层次系统，并由失败归因决定调整哪一层。

<a id="lapa-b0020"></a>

**Source:** p.3 · S2.SS0.SSS0.Px2

**Original:**

Unreachable subgoals: relabel, penalise or predict.

**中文:**

不可达子目标：重标、惩罚还是预测？

<a id="lapa-b0021"></a>

**Source:** p.3 · S2.SS0.SSS0.Px2.p1.1

**Original:**

HWM (Zhang et al., 2026b) plans in a latent space shared by both levels; H-JEPA (Zhang et al., 2026a) learns a separate latent space per level end-to-end; both train the high level offline. Hierarchical RL handles unreachable subgoals by relabelling high-level actions with what the low level achieved (Nachum et al., 2018; Levy et al., 2019), adjacency constraints (Zhang et al., 2020), value-based reachability (Eysenbach et al., 2019; Nasiriany et al., 2019) or the worker’s imagined returns (Hafner et al., 2022; Vezhnevets et al., 2017); offline goal-conditioned RL uses latent subgoals as high-level actions (Park et al., 2023). These methods learn reachability jointly with the low-level policy through RL. We keep a planning hierarchy with frozen pretrained models, learn the agent’s closed loop from a few hundred practice episodes, and show that predicting where the agent lands beats penalising or relabelling subgoals (Prop. 3, Sec. 5.3).

**中文:**

HWM（Zhang 等，2026b）在两层共享的潜空间中规划；H-JEPA（Zhang 等，2026a）为每层端到端学习独立潜空间；二者均离线训练高层。 层次强化学习处理不可达子目标的方式包括：用低层实际达到的结果重标高层动作（Nachum 等，2018；Levy 等，2019）、邻接约束（Zhang 等，2020）、基于价值的可达性（Eysenbach 等，2019；Nasiriany 等，2019），或利用执行层的想象回报（Hafner 等，2022；Vezhnevets 等，2017）；离线目标条件强化学习也有把隐子目标用作高层动作的做法（Park 等，2023）。 这些方法通过强化学习将可达性与低层策略联合学习。 我们保留带冻结预训练模型的规划层次系统，从数百个自身练习回合学习闭环，并证明预测实际落点优于惩罚或重标子目标（命题 3、§5.3）。

<a id="lapa-b0022"></a>

**Source:** p.4 · S2.SS0.SSS0.Px3

**Original:**

Models of the closed loop and of the agent’s own distribution.

**中文:**

闭环及智能体自身访问分布的模型。

<a id="lapa-b0023"></a>

**Source:** p.4 · S2.SS0.SSS0.Px3.p1.1

**Original:**

Option models predict the outcome of executing a temporally extended behaviour (Sutton et al., 1999; Precup, 2000); $\Phi$ is an option model whose option is the agent’s own MPC, learned from its executions. Planners exploit model errors away from the training data (Lambert et al., 2020; Chua et al., 2018; Janner et al., 2019; Talvitie, 2017), and DAgger-style aggregation counters this by training on the states the current policy visits (Ross et al., 2011; Ross and Bagnell, 2012). LAPA applies both ideas inside a hierarchy: $\Phi$ models the closed loop for the high level, and re-collected practice keeps the low-level model accurate where its planner goes (Sec. 5.4).

**中文:**

选项模型用于预测执行一段跨时间行为后的结果（Sutton 等，1999；Precup，2000）；$\Phi$ 所建模的选项正是智能体自身的 MPC，数据来自其实际执行。 规划器会利用偏离训练分布处的模型误差（Lambert 等，2020；Chua 等，2018；Janner 等，2019；Talvitie，2017）；DAgger 式数据聚合通过在当前策略实际访问的状态上训练来应对这一问题（Ross 等，2011；Ross 和 Bagnell，2012）。 LAPA 在层次结构中结合两者：$\Phi$ 为高层建模闭环，而重新采集的实践使低层模型在自身规划器实际去到的区域保持准确（§5.4）。

## 3 能力缺口

<a id="lapa-b0024"></a>

**Source:** S3

**Original:**

3 The Competence Gap

**中文:**

3 能力缺口

<a id="lapa-b0025"></a>

**Source:** S3.SS0.SSS0.Px1

**Original:**

Two-level latent MPC.

**中文:**

两层潜空间模型预测控制。

<a id="lapa-b0026"></a>

**Source:** S3.SS0.SSS0.Px1.p1.1

**Original:**

An encoder $E$ maps an observation $o$ to a latent $z\in\mathcal{Z}\subset\mathbb{R}^{d}$, and a low-level world model $M$ predicts the latent after an action sequence. Given a target latent $\hat{z}$, the low-level controller $\pi_{L}$ runs a planner, e.g. the cross-entropy method (CEM) or gradient descent (Psenka et al., 2026), over a segment of $T$ steps to minimise $\lVert M(z_{t},a_{1:T})-\hat{z}\rVert^{2}$, executes the result and lands at $z^{\mathrm{real}}=E(o_{t+T})$. The high level has a macro-action encoder and a predictor $f_{H}(z,u)$ of the latent one segment after macro-action $u\in\mathbb{R}^{m}$; both are fit on offline trajectories. At each replanning step the high level searches $u_{0:K-1}$ to minimise $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$ under a high-level transition model, sends the first subgoal $c=\hat{z}^{\mathrm{sub}}=f_{H}(z_{t},u_{0})$ to the low level (or the goal itself if the best plan reaches it within one segment), executes one segment, and replans. HWM-style planners (Zhang et al., 2026b) use the transition model $z_{k+1}=f_{H}(z_{k},u_{k})$. When the high level has its own latent space, as in H-JEPA (Zhang et al., 2026a), subgoals, landings and every quantity below live in that latent, and the low level’s predicted outcome is encoded into it.

**中文:**

编码器 $E$ 把观察 $o$ 映射到隐状态 $z\in\mathcal{Z}\subset\mathbb{R}^{d}$，低层世界模型 $M$ 预测执行一串动作后的隐状态。 给定目标隐状态 $\hat{z}$，低层控制器 $\pi_{L}$ 在长为 $T$ 步的片段上运行交叉熵法（CEM）或梯度下降等规划器（Psenka 等，2026），最小化 $\lVert M(z_{t},a_{1:T})-\hat{z}\rVert^{2}$；执行所得动作后，实际落在 $z^{\mathrm{real}}=E(o_{t+T})$。 高层包含宏动作编码器以及预测器 $f_{H}(z,u)$，后者预测执行宏动作 $u\in\mathbb{R}^{m}$ 一个片段后的隐状态，二者都由离线轨迹拟合。 每次重规划时，高层在其转移模型下搜索 $u_{0:K-1}$ 以最小化 $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$，将首个子目标 $c=\hat{z}^{\mathrm{sub}}=f_{H}(z_{t},u_{0})$ 交给低层（若最优计划一个片段就能到达终点，则直接交付最终目标），执行一个片段后重新规划。 HWM 式规划器（Zhang 等，2026b）采用转移模型 $z_{k+1}=f_{H}(z_{k},u_{k})$。 若高层像 H-JEPA 那样拥有独立潜空间（Zhang 等，2026a），则子目标、落点和下文各量都在该空间中表示，低层预测的结果也编码到这里。

<a id="lapa-b0027"></a>

**Source:** S3.SS0.SSS0.Px2

**Original:**

The closed loop.

**中文:**

闭环。

<a id="lapa-b0028"></a>

**Source:** S3.SS0.SSS0.Px2.p1.1

**Original:**

Executing a command $\hat{z}$ from $z$ with $\pi_{L}$ induces a landing distribution

**中文:**

使用控制器 $\pi_{L}$ 从状态 $z$ 执行命令 $\hat{z}$，会诱导出如下落点分布：

<a id="lapa-b0029"></a>

**Source:** S3.E1 · (1)

**Original:**

$$
P_{L}(z^{\prime}\mid z,\hat{z})=\textstyle\int\mathcal{T}(z^{\prime}\mid z,a_{1:T})\,\pi_{L}(\mathrm{d}a_{1:T}\mid z,\hat{z}),
$$

**中文:**

$$
P_{L}(z^{\prime}\mid z,\hat{z})=\textstyle\int\mathcal{T}(z^{\prime}\mid z,a_{1:T})\,\pi_{L}(\mathrm{d}a_{1:T}\mid z,\hat{z}),
$$

<a id="lapa-b0030"></a>

**Source:** p.4 · S3.SS0.SSS0.Px2.p1.2

**Original:**

an option model (Sutton et al., 1999) whose option is the agent’s own MPC; $\mathcal{T}$ denotes the environment’s segment dynamics in latent space. We write $\varphi(z,\hat{z})=\mathbb{E}[z^{\prime}\mid z,\hat{z}]$ for its mean and define the competence gap of a command as $\Delta(z,u)=\varphi\big(z,f_{H}(z,u)\big)-f_{H}(z,u)$. HWM-style planning assumes $\Delta\equiv 0$: the agent lands on every subgoal. Because $f_{H}$ is fit to demonstrator data, it describes where the demonstrator goes under $u$; whether the agent’s planner can follow is a property of $\pi_{L}$, not of the data. We measure the landing error $\ell=\mathbb{E}\lVert z^{\mathrm{real}}-\hat{z}^{\mathrm{sub}}\rVert^{2}$ on the agent’s own segments, a mean squared gap plus the landing’s dispersion (App. 10.4), and compare it with $f_{H}$’s error on held-out demonstrator transitions.

**中文:**

这是一种选项模型（Sutton 等，1999），其中选项就是智能体自己的 MPC；$\mathcal{T}$ 是环境在潜空间中的片段动力学。 令 $\varphi(z,\hat{z})=\mathbb{E}[z^{\prime}\mid z,\hat{z}]$ 为其均值，将命令的能力缺口定义为 $\Delta(z,u)=\varphi\big(z,f_{H}(z,u)\big)-f_{H}(z,u)$。 HWM 式规划假定 $\Delta\equiv 0$，即智能体恰好落在每个子目标上。 由于 $f_{H}$ 用示范者数据拟合，它描述的是示范者执行 $u$ 会去哪；本智能体能否追上由 $\pi_{L}$ 决定，而非由示范数据决定。 我们在智能体自身片段上测量落点误差 $\ell=\mathbb{E}\lVert z^{\mathrm{real}}-\hat{z}^{\mathrm{sub}}\rVert^{2}$；它由均值缺口的平方项与落点离散项构成（附录 10.4），并与 $f_{H}$ 在留出示范转移上的误差比较。

<a id="lapa-b0031"></a>

**Source:** p.4 · S3.SS0.SSS0.Px3

**Original:**

Offline data need not reveal the gap.

**中文:**

离线数据不一定能揭示缺口。

<a id="lapa-b0032"></a>

**Source:** p.4 · S3.SS0.SSS0.Px3.p1.1

**Original:**

The landing kernel depends on how the environment responds to the actions the agent’s controller chooses. Where these leave the support of the demonstrations, offline data is silent about it.

**中文:**

落点核取决于环境如何响应智能体的控制器所选动作。 一旦这些动作越出示范支持集，离线数据便不再提供这方面的信息。

<a id="lapa-b0033"></a>

**Source:** p.4 · Thmproposition1

**Original:**

Proposition 1 (Non-identifiability).

**中文:**

命题 1（不可辨识性）。

<a id="lapa-b0034"></a>

**Source:** Thmproposition1.p1.1

**Original:**

Let the offline dataset $\mathcal{D}$ be drawn from a start distribution, a demonstrator policy and dynamics $\mathcal{T}$, unrestricted outside the support $S$ of the data’s state-action distribution, and let the controller $\pi_{L}$ be any function of $\mathcal{D}$ (e.g. CEM on a model trained on $\mathcal{D}$). Suppose that from some $(z,\hat{z})$, $\pi_{L}$ chooses with positive probability action segments whose state-action pairs lie outside $S$. Then there are dynamics $\mathcal{T}_{1}\neq\mathcal{T}_{2}$ that induce the same distribution of $\mathcal{D}$ but landing means $\varphi_{1}(z,\hat{z})\neq\varphi_{2}(z,\hat{z})$, and every estimator $\hat{\varphi}$ computed from $\mathcal{D}$ satisfies $\max_{i}\mathbb{E}_{i}\lVert\hat{\varphi}(z,\hat{z})-\varphi_{i}(z,\hat{z})\rVert\geq\tfrac{1}{2}\lVert\varphi_{1}(z,\hat{z})-\varphi_{2}(z,\hat{z})\rVert$.

**中文:**

设离线数据集 $\mathcal{D}$ 由初始分布、示范者策略及动力学 $\mathcal{T}$ 生成，在数据状态—动作分布的支持集 $S$ 之外不对动力学作限制；控制器 $\pi_{L}$ 可以是 $\mathcal{D}$ 的任意函数（例如，在用 $\mathcal{D}$ 训练的模型上运行 CEM）。 假设从某个 $(z,\hat{z})$ 出发，$\pi_{L}$ 以正概率选择包含支持集 $S$ 之外状态—动作对的片段。 那么存在动力学 $\mathcal{T}_{1}\neq\mathcal{T}_{2}$，使 $\mathcal{D}$ 的分布相同但落点均值 $\varphi_{1}(z,\hat{z})\neq\varphi_{2}(z,\hat{z})$ 不同；任何从 $\mathcal{D}$ 算出的估计量 $\hat{\varphi}$ 都满足 $\max_{i}\mathbb{E}_{i}\lVert\hat{\varphi}(z,\hat{z})-\varphi_{i}(z,\hat{z})\rVert\geq\tfrac{1}{2}\lVert\varphi_{1}(z,\hat{z})-\varphi_{2}(z,\hat{z})\rVert$。

<a id="lapa-b0035"></a>

**Source:** S3.SS0.SSS0.Px3.p2.1

**Original:**

The proof (App. 10) changes $\mathcal{T}$ only off the data support: the data, $\pi_{L}$ and $\hat{\varphi}$ stay the same, but the landing moves. The agent’s own segments, in contrast, are samples from $P_{L}$, so for a fixed controller regressing $z^{\mathrm{real}}$ on $(z,\hat{z})$ estimates $\varphi$ consistently. Section 5.2 measures the gap and tests this prediction.

**中文:**

证明（附录 10）仅在支持集之外改变 $\mathcal{T}$：数据、$\pi_{L}$ 和 $\hat{\varphi}$ 均保持不变，但落点发生移动。 相反，智能体自己的执行片段来自 $P_{L}$；固定控制器时，用 $z^{\mathrm{real}}$ 作为回归目标、$(z,\hat{z})$ 作为输入，即可一致估计 $\varphi$。 第 5.2 节测量这一缺口并检验该预测。

<a id="lapa-b0036"></a>

**Source:** p.4 · S3.SS0.SSS0.Px4

**Original:**

Planning through the closed loop.

**中文:**

沿闭环规划。

<a id="lapa-b0037"></a>

**Source:** S3.SS0.SSS0.Px4.p1.1

**Original:**

Let a landing model $\Phi\approx\varphi$ replace the HWM assumption inside the high-level rollout, $z_{k+1}=\Phi\big(z_{k},f_{H}(z_{k},u_{k})\big)$. For a plan $U=u_{0:K-1}$ let $J(U)$ be the cost of the terminal latent of the mean recursion $\bar{z}_{k+1}=\varphi\big(\bar{z}_{k},f_{H}(\bar{z}_{k},u_{k})\big)$, and $\hat{J}_{\Phi}(U)$, $\hat{J}_{H}(U)$ the costs predicted by the two rollouts.

**中文:**

在高层展开中，用落点模型 $\Phi\approx\varphi$ 替换 HWM 的假设，即 $z_{k+1}=\Phi\big(z_{k},f_{H}(z_{k},u_{k})\big)$。 对于计划 $U=u_{0:K-1}$，令 $J(U)$ 表示均值递推 $\bar{z}_{k+1}=\varphi\big(\bar{z}_{k},f_{H}(\bar{z}_{k},u_{k})\big)$ 的终点隐状态代价，$\hat{J}_{\Phi}(U)$ 与 $\hat{J}_{H}(U)$ 则是两种模型展开给出的预测代价。

<a id="lapa-b0038"></a>

**Source:** p.4 · Thmproposition2

**Original:**

Proposition 2 (Planning error).

**中文:**

命题 2（规划误差）。

<a id="lapa-b0039"></a>

**Source:** Thmproposition2.p1.1

**Original:**

Assume the step $z\mapsto\varphi(z,f_{H}(z,u))$ is $L$-Lipschitz for every $u$, the cost is $\beta$-Lipschitz on the reachable set, and $\lVert\Phi-\varphi\rVert\leq\varepsilon$ on the set $\mathcal{Q}$ of state-command pairs that rollouts of candidate plans query. Then for every plan, with $S_{K}=\sum_{k<K}L^{k}$,

**中文:**

假定对每个 $u$，单步映射 $z\mapsto\varphi(z,f_{H}(z,u))$ 均为 $L$-Lipschitz；代价函数在可达集上为 $\beta$-Lipschitz；在候选计划展开会查询的状态—命令集合 $\mathcal{Q}$ 上有 $\lVert\Phi-\varphi\rVert\leq\varepsilon$。 那么对每个计划，令 $S_{K}=\sum_{k<K}L^{k}$，可得：

<a id="lapa-b0040"></a>

**Source:** S3.EGx1

**Original:**

$$
\begin{gathered}\big|\hat{J}_{\Phi}(U)-J(U)\big| \leq\beta\,\varepsilon\,S_{K}, \\ \big|\hat{J}_{H}(U)-J(U)\big| \leq\beta\textstyle\sum_{k<K}L^{K-1-k}\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert,\end{gathered}
$$

**中文:**

$$
\begin{gathered}\big|\hat{J}_{\Phi}(U)-J(U)\big| \leq\beta\,\varepsilon\,S_{K}, \\ \big|\hat{J}_{H}(U)-J(U)\big| \leq\beta\textstyle\sum_{k<K}L^{K-1-k}\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert,\end{gathered}
$$

<a id="lapa-b0041"></a>

**Source:** Thmproposition2.p1.2

**Original:**

where $\hat{z}^{H}_{k}$ is the HWM-predicted latent. Hence a plan that minimises $\hat{J}_{\Phi}$ up to $\delta$ is within $2\beta\varepsilon S_{K}+\delta$ of the best plan.

**中文:**

其中 $\hat{z}^{H}_{k}$ 为 HWM 预测的隐状态。 因此，若计划在优化 $\hat{J}_{\Phi}$ 时距最小值不超过 $\delta$，其代价距最佳计划不超过 $2\beta\varepsilon S_{K}+\delta$。

<a id="lapa-b0042"></a>

**Source:** S3.SS0.SSS0.Px4.p2.1

**Original:**

The bound asks $\Phi$ to be accurate only where rollouts query it, which is where practice collected by the current planner puts the data (App. 10 states its scope).

**中文:**

该界只要求 $\Phi$ 在规划展开实际查询的位置准确；用当前规划器实践采集的数据恰好集中在这些位置（适用范围见附录 10）。

<a id="lapa-b0043"></a>

**Source:** p.5 · S3.SS0.SSS0.Px5

**Original:**

Correcting versus penalising.

**中文:**

校正还是惩罚？

<a id="lapa-b0044"></a>

**Source:** p.5 · S3.SS0.SSS0.Px5.p1.1

**Original:**

A tempting alternative keeps the HWM transition and penalises subgoals the agent is predicted to miss, as reachability-aware hierarchies do (Eysenbach et al., 2019; Nasiriany et al., 2019; Zhang et al., 2020); another re-trains $f_{H}$ on the agent’s own transitions, as HIRO relabels high-level actions (Nachum et al., 2018). A minimal model shows why neither substitutes for $\Phi$. Let the agent systematically undershoot, $\varphi(z,\hat{z})=z+\alpha(\hat{z}-z)$ with $\alpha\in(0,1)$, let commands be feasible within radius $R$ of $z$, and let the goal lie at distance $D$ with $D\leq\alpha R$.

**中文:**

一个直观替代方案是保留 HWM 转移模型，像可达性感知的层次系统一样惩罚预计追不上的子目标（Eysenbach 等，2019；Nasiriany 等，2019；Zhang 等，2020）；另一方案是用智能体自己的转移重训 $f_{H}$，类似 HIRO 重标高层动作（Nachum 等，2018）。 一个极简模型说明两者为什么都不能代替 $\Phi$。 设智能体系统性欠达，即 $\varphi(z,\hat{z})=z+\alpha(\hat{z}-z)$，其中 $\alpha\in(0,1)$；可行命令位于以 $z$ 为中心、半径 $R$ 的范围内，目标距离为 $D$，满足 $D\leq\alpha R$。

<a id="lapa-b0045"></a>

**Source:** p.5 · Thmproposition3

**Original:**

Proposition 3 (Correct, do not penalise).

**中文:**

命题 3（应校正，而非惩罚）。

<a id="lapa-b0046"></a>

**Source:** p.5 · Thmproposition3.p1.1

**Original:**

With one segment per replanning step and each planner executing the command that minimises its own predicted cost, the distance to the goal after the segment is (i) $0$ when planning through $\Phi=\varphi$, which commands the point $z+(z_{g}-z)/\alpha$ beyond the goal; (ii) $(1-\alpha)D$ for the HWM planner, which commands $z_{g}$; (iii) $\big(1-\tfrac{\alpha}{1+\lambda(1-\alpha)^{2}}\big)D>(1-\alpha)D$ for HWM with a miss penalty $\lambda\,\kappa(z,\hat{z})$, $\kappa=\mathbb{E}\lVert z^{\prime}-\hat{z}\rVert^{2}$, $\lambda>0$, which commands a point short of the goal; and (iv) $(1-\alpha)D$ for a high level re-trained on the agent’s transitions and used both to command and to predict, whose commands now undershoot again.

**中文:**

每次重规划只执行一个片段，各规划器都执行令自身预测代价最小的命令。该段结束后距目标的距离分别为：（i）按 $\Phi=\varphi$ 规划，距离为 $0$，命令瞄准目标之外的 $z+(z_{g}-z)/\alpha$；（ii）HWM 命令 $z_{g}$，距离为 $(1-\alpha)D$；（iii）带偏差惩罚 $\lambda\,\kappa(z,\hat{z})$、$\kappa=\mathbb{E}\lVert z^{\prime}-\hat{z}\rVert^{2}$、$\lambda>0$ 的 HWM 命令位于目标之前，距离为 $\big(1-\tfrac{\alpha}{1+\lambda(1-\alpha)^{2}}\big)D>(1-\alpha)D$；（iv）若高层用智能体自身转移重新训练，既负责预测又负责下达命令，则再次欠达，距离为 $(1-\alpha)D$。

<a id="lapa-b0047"></a>

**Source:** p.5 · S3.SS0.SSS0.Px5.p2.1

**Original:**

Part (i) governs the subgoal segments; on the final segment our planner, like HWM’s, hands over $z_{g}$ itself (Remark 3). The model predicts the signatures tested in Sec. 5.3: $\Phi$ commands farther subgoals, a miss penalty timid ones, and a relabelled $f_{H}$ commands what it predicts, so commanding and predicting must be decoupled. $\Phi$ only needs a shortfall to be systematic, whether it lies in the low level’s plan or in its model’s error; the attribution below separates the two.

**中文:**

第（i）项描述的是追逐子目标的片段；最后一个片段与 HWM 相同，我们直接交付 $z_{g}$（注 3）。 该模型预言了第 5.3 节检验的行为：$\Phi$ 会给出更远的子目标，惩罚偏差使指令更保守，重标的 $f_{H}$ 则把预测结果本身当命令；因此命令与预测必须分离。 $\Phi$ 只要求欠达是系统性的，不论它来自低层计划本身还是模型误差；下文的归因区分二者。

<a id="lapa-b0048"></a>

**Source:** S3.SS0.SSS0.Px6

**Original:**

Failure attribution.

**中文:**

失败归因。

<a id="lapa-b0049"></a>

**Source:** p.5 · S3.SS0.SSS0.Px6.p1.1

**Original:**

For each executed segment, the low-level planner already computes its predicted terminal latent $\hat{z}^{\mathrm{term}}=M(z_{t},a^{\star}_{1:T})$. Define the miss $m=\lVert z^{\mathrm{real}}-c\rVert^{2}$, the planned miss $p=\lVert\hat{z}^{\mathrm{term}}-c\rVert^{2}$ and the model error $e=\lVert z^{\mathrm{real}}-\hat{z}^{\mathrm{term}}\rVert^{2}$ (Fig. 2a). By the triangle inequality,

**中文:**

对每个实际执行片段，低层规划器已经算出了预测终点 $\hat{z}^{\mathrm{term}}=M(z_{t},a^{\star}_{1:T})$。 定义实际偏差 $m=\lVert z^{\mathrm{real}}-c\rVert^{2}$、计划偏差 $p=\lVert\hat{z}^{\mathrm{term}}-c\rVert^{2}$ 与模型误差 $e=\lVert z^{\mathrm{real}}-\hat{z}^{\mathrm{term}}\rVert^{2}$（图 2a）。 由三角不等式可得：

<a id="lapa-b0050"></a>

**Source:** S3.E2 · (2)

**Original:**

$$
\big|\sqrt{p}-\sqrt{e}\big|\;\leq\;\sqrt{m}\;\leq\;\sqrt{p}+\sqrt{e},
$$

**中文:**

$$
\big|\sqrt{p}-\sqrt{e}\big|\;\leq\;\sqrt{m}\;\leq\;\sqrt{p}+\sqrt{e},
$$

<a id="lapa-b0051"></a>

**Source:** p.5 · S3.SS0.SSS0.Px6.p1.2

**Original:**

so the larger deviation accounts for at least half of the miss distance. A missed segment ($m>\tau$) is a competence failure if $p>e$, i.e. the shortfall was mostly in the plan the low level chose, and a dynamics failure otherwise, i.e. the model’s error on the executed actions dominates. We use the labels to predict which update will help and test this prediction in every domain (Secs. 5.4 and 5.5; App. 10.7 discusses what they do and do not establish). Both quantities are by-products of MPC, so attribution costs nothing at deployment.

**中文:**

因而两项偏离中较大的一项至少占实际偏离距离的一半。 在未命中片段（$m>\tau$）中，若 $p>e$，则归为能力型失败，即不足主要已体现在低层选定的计划里；否则归为动力学失败，即模型对实际执行动作的预测误差占主导。 我们用该标签预判哪种更新更有效，并逐域检验（§5.4、5.5；它能与不能证明什么，见附录 10.7）。 这两个量都是 MPC 的副产物，部署时归因不需要额外模型计算。

## 4 落点感知规划与适配

<a id="lapa-b0052"></a>

**Source:** p.5 · S4

**Original:**

4 Landing-Aware Planning and Adaptation

**中文:**

4 落点感知规划与适配

<a id="lapa-b0053"></a>

**Source:** p.5 · S4.p1.1

**Original:**

The analysis suggests LAPA: let the agent practise, learn its closed loop from its own segments, plan through it (landing-aware planning), and use failure attribution to decide which level to update (adaptation). We describe what the agent logs, what it learns, how the learned models are used at test time, and how attribution routes the data; Alg. 1 summarises one round.

**中文:**

上述分析导出 LAPA：让智能体自行练习，从自身片段中学习闭环，按这个闭环规划（落点感知规划），并根据失败归因决定更新哪个层级（适配）。 下文说明记录什么、学习什么、测试时怎样使用学到的模型，以及如何按归因分配数据；算法 1 概括一轮流程。

<a id="lapa-b0054"></a>

**Source:** S4.SS0.SSS0.Px1

**Original:**

Practice and logging.

**中文:**

练习与日志记录。

<a id="lapa-b0055"></a>

**Source:** p.5 · S4.SS0.SSS0.Px1.p1.1

**Original:**

The agent practises on training tasks, disjoint from the evaluation tasks, with its current planner, and adds $(z_{t},c,\hat{z}^{\mathrm{term}},z^{\mathrm{real}},a^{\star})$ of every segment to its log $\mathcal{D}$. No rewards, labels or additional demonstrations are needed.

**中文:**

智能体用当前规划器在与评估任务不相交的训练任务上练习，将每段的 $(z_{t},c,\hat{z}^{\mathrm{term}},z^{\mathrm{real}},a^{\star})$ 加入日志 $\mathcal{D}$。 不需要奖励、额外标签或新示范。

<a id="lapa-b0056"></a>

**Source:** p.6 · S4.SS0.SSS0.Px2

**Original:**

Learning where the agent lands.

**中文:**

学习智能体会落在哪里。

<a id="lapa-b0057"></a>

**Source:** S4.SS0.SSS0.Px2.p1.1

**Original:**

The landing model $\Phi$ predicts where the agent lands when it commands a subgoal,

**中文:**

落点模型 $\Phi$ 预测下达某个子目标时智能体实际会到哪里：

<a id="lapa-b0058"></a>

**Source:** S4.E3 · (3)

**Original:**

$$
\Phi(z_{t},c)=c+g_{\theta}\big([z_{t},\;c,\;c-z_{t}]\big),
$$

**中文:**

$$
\Phi(z_{t},c)=c+g_{\theta}\big([z_{t},\;c,\;c-z_{t}]\big),
$$

<a id="lapa-b0059"></a>

**Source:** S4.SS0.SSS0.Px2.p1.2

**Original:**

where $g_{\theta}$ is a three-layer MLP (1024 units) whose last layer is zero-initialised, so that an untrained $\Phi$ is exactly the HWM assumption and only the correction is learned. We train five members on bootstrap resamples with squared error to $z^{\mathrm{real}}$, add hindsight pseudo-labels $(z_{t},z^{\mathrm{real}})\mapsto z^{\mathrm{real}}$ (had the agent aimed where it landed, it would have landed there; App. 10.5), and use the ensemble mean.

**中文:**

$g_{\theta}$ 为三层 MLP（1024 个单元），末层零初始化，故未训练的 $\Phi$ 恰好等于 HWM 的默认假设，只需学习校正量。 我们通过自助重采样训练五个成员，以 $z^{\mathrm{real}}$ 为目标最小化平方误差，并加入事后伪标签 $(z_{t},z^{\mathrm{real}})\mapsto z^{\mathrm{real}}$（假设当初瞄准实际落点也会落在那里；附录 10.5），推理时取集成均值。

<a id="lapa-b0060"></a>

**Source:** S4.SS0.SSS0.Px3

**Original:**

Landing-aware planning.

**中文:**

落点感知规划。

<a id="lapa-b0061"></a>

**Source:** p.6 · S4.SS0.SSS0.Px3.p1.1

**Original:**

At test time the high level plans in the closed-loop dynamics

**中文:**

在测试时，高层按如下闭环动力学规划：

<a id="lapa-b0062"></a>

**Source:** S4.E4 · (4)

**Original:**

$$
z_{k+1}=\Phi(z_{k},c_{k}),\qquad c_{k}=f_{H}(z_{k},u_{k}),
$$

**中文:**

$$
z_{k+1}=\Phi(z_{k},c_{k}),\qquad c_{k}=f_{H}(z_{k},u_{k}),
$$

<a id="lapa-b0063"></a>

**Source:** p.6 · S4.SS0.SSS0.Px3.p1.2

**Original:**

with the same cost (Fig. 2b). It still commands subgoals through $f_{H}$ but judges them by where the agent will land, so it can command farther subgoals when the agent systematically falls short (Prop. 3). $f_{H}$, $M$ and $E$ are unchanged.

**中文:**

代价函数保持不变（图 2b）。 它仍经 $f_{H}$ 下达子目标，却按智能体实际会到哪里给候选打分；若系统性欠达，就可以给出更远的命令（命题 3）。 $f_{H}$、$M$ 与 $E$ 均不变。

<a id="lapa-b0064"></a>

**Source:** S4.SS0.SSS0.Px4

**Original:**

Low-level adaptation.

**中文:**

低层适配。

<a id="lapa-b0065"></a>

**Source:** p.6 · S4.SS0.SSS0.Px4.p1.1

**Original:**

To reduce dynamics failures we fine-tune the predictor and action encoder of $M$ on practice segments with the $T$-step open-loop latent rollout loss that the planner relies on, mixing in demonstrator windows 1:1 to limit forgetting. The encoder $E$ stays frozen, so latents keep their meaning for $f_{H}$ and $\Phi$.

**中文:**

为减少动力学失败，我们在实践片段上微调 $M$ 的预测器和动作编码器，采用规划器实际依赖的 $T$ 步开环隐状态展开损失；以 1:1 混入示范窗口来限制遗忘。 编码器 $E$ 保持冻结，让隐状态对 $f_{H}$ 和 $\Phi$ 仍有相同的含义。

<a id="lapa-b0066"></a>

**Source:** p.6 · S4.SS0.SSS0.Px5

**Original:**

Failure attribution and routing.

**中文:**

失败归因与更新路由。

<a id="lapa-b0067"></a>

**Source:** p.6 · S4.SS0.SSS0.Px5.p1.1

**Original:**

After each practice round, attribution selects the level(s) to update (Fig. 2c): with $r_{H}$ and $r_{L}=1-r_{H}$ the shares of competence and dynamics failures among the round’s failed segments, $\Phi$ is refit if $r_{H}\geq\rho_{H}$ and the low level is adapted if $r_{L}\geq\rho_{L}$; the two gates are independent, so both can fire. With more levels the rule recurses: dynamics failures at an interface pass the data to the hierarchy below. The updated planner collects the next round, and the selected models are refit on all data so far, so that the low-level model is trained on the states its own planner visits (Ross and Bagnell, 2012); $\Phi$ fit on pooled rounds then targets a mixture of the controllers’ landing kernels (App. 10.6). We set $\rho_{H}=5\%$ and $\rho_{L}=50\%$ on the three development domains (Push-T, Cube, TwoRoom) and use them unchanged on the held-out domains (Scene, PointMaze) and on the released H-JEPA and HWM checkpoints, which were added afterwards. To test whether attribution predicts which update helps, we nevertheless evaluate every update in every domain.

**中文:**

每轮练习后，归因决定更新哪些层（图 2c）：$r_{H}$ 与 $r_{L}=1-r_{H}$ 分别是本轮失败片段中能力型与动力学型所占比例；若 $r_{H}\geq\rho_{H}$ 则重拟合 $\Phi$；若 $r_{L}\geq\rho_{L}$，则适配低层。两个门独立，可以同时打开。 层数更多时递归应用该规则：一个接口上的动力学失败把数据传给它下面的层次。 由更新后的规划器收集下一轮，选中的模型在迄今全部数据上重新拟合，使低层在自身规划器会访问的状态上受训（Ross 和 Bagnell，2012）；若 $\Phi$ 混用多轮数据，目标就是不同版本控制器落点核的混合（附录 10.6）。 我们在三个开发域（Push-T、Cube、TwoRoom）确定 $\rho_{H}=5\%$ 和 $\rho_{L}=50\%$，不加修改用于留出域（Scene、PointMaze）及随后加入的 H-JEPA、HWM 已发布检查点。 为验证归因能否预测哪种更新有用，我们仍在每个域实测所有更新方式。

<a id="lapa-b0068"></a>

**Source:** S4.SS0.SSS0.Px6

**Original:**

What LAPA needs.

**中文:**

LAPA 需要什么？

<a id="lapa-b0069"></a>

**Source:** p.6 · S4.SS0.SSS0.Px6.p1.1

**Original:**

No rewards are used, and $E$ and $f_{H}$ stay frozen. Beyond the offline data, each round needs a few hundred practice episodes on training tasks; attribution reuses $\hat{z}^{\mathrm{term}}$, which the low-level planner computes anyway. At test time, $\Phi$ adds one small MLP evaluation per step of every high-level rollout, about 40% more planning time per replanning step on Push-T with the five-member ensemble (App. 18).

**中文:**

不使用奖励，$E$ 和 $f_{H}$ 始终冻结。 除离线数据外，每轮需在训练任务上进行数百个练习回合；归因复用低层规划器本来就要计算的 $\hat{z}^{\mathrm{term}}$。 测试时，高层每条候选展开的每一步，$\Phi$ 都增加一次小型 MLP 计算；Push-T 上五成员集成使每次重规划约多耗时 40%（附录 18）。

<a id="lapa-b0070"></a>

**Source:** alg1

**Original:**

Algorithm 1 One Round of LAPA

**中文:**

算法 1：一轮 LAPA

<a id="lapa-b0071"></a>

**Source:** alg1.l0

**Original:**

0: offline $f_{H}$, $M$; $\Phi$ ($g_{\theta}\equiv 0$ at round 0); log $\mathcal{D}$

**中文:**

0：输入离线模型 $f_{H}$、$M$；$\Phi$（第 0 轮 $g_{\theta}\equiv 0$）；日志 $\mathcal{D}$。

<a id="lapa-b0072"></a>

**Source:** p.6 · alg1.l1

**Original:**

1: for each practice episode on a training task do

**中文:**

1：遍历训练任务上的练习回合。

<a id="lapa-b0073"></a>

**Source:** p.6 · alg1.l2

**Original:**

2: while goal not reached and budget left do

**中文:**

2：当目标尚未达到且仍有预算时，重复以下步骤。

<a id="lapa-b0074"></a>

**Source:** alg1.l3

**Original:**

3: $u^{\star}\leftarrow$ high-level planner (CEM or gradient) under (4)

**中文:**

3：$u^{\star}\leftarrow$ 使用式（4）的高层规划器（CEM 或梯度法）。

<a id="lapa-b0075"></a>

**Source:** alg1.l4

**Original:**

4: $c\leftarrow f_{H}(z_{t},u^{\star}_{0})$ {or $z_{g}$ if one segment suffices}

**中文:**

4：$c\leftarrow f_{H}(z_{t},u^{\star}_{0})$（若一个片段足够，则取 $z_{g}$）。

<a id="lapa-b0076"></a>

**Source:** alg1.l5

**Original:**

5: $a^{\star}\leftarrow$ low-level planner with $M$; $\hat{z}^{\mathrm{term}}\leftarrow M(z_{t},a^{\star})$

**中文:**

5：$a^{\star}\leftarrow$ 使用 $M$ 的低层规划器；$\hat{z}^{\mathrm{term}}\leftarrow M(z_{t},a^{\star})$。

<a id="lapa-b0077"></a>

**Source:** alg1.l6

**Original:**

6: execute $a^{\star}$; add $(z_{t},c,\hat{z}^{\mathrm{term}},z^{\mathrm{real}},a^{\star})$ to $\mathcal{D}$

**中文:**

6：执行 $a^{\star}$，将 $(z_{t},c,\hat{z}^{\mathrm{term}},z^{\mathrm{real}},a^{\star})$ 加入 $\mathcal{D}$。

<a id="lapa-b0078"></a>

**Source:** alg1.l7

**Original:**

7: end while

**中文:**

7：结束段内循环。

<a id="lapa-b0079"></a>

**Source:** alg1.l8

**Original:**

8: end for

**中文:**

8：结束回合循环。

<a id="lapa-b0080"></a>

**Source:** alg1.l9

**Original:**

9: shares $r_{H}$, $r_{L}$ of this round’s failed segments ($m>\tau$) by (2)

**中文:**

9：用式（2）统计本轮失败片段（$m>\tau$）中两类失败的占比 $r_{H}$、$r_{L}$。

<a id="lapa-b0081"></a>

**Source:** alg1.l10

**Original:**

10: if $r_{H}\geq\rho_{H}$ then refit $\Phi$ on $\mathcal{D}$

**中文:**

10：若 $r_{H}\geq\rho_{H}$，用 $\mathcal{D}$ 重新拟合 $\Phi$。

<a id="lapa-b0082"></a>

**Source:** alg1.l11

**Original:**

11: if $r_{L}\geq\rho_{L}$ then adapt $M$ on $\mathcal{D}$ + demos

**中文:**

11：若 $r_{L}\geq\rho_{L}$，用 $\mathcal{D}$ 配合示范适配 $M$。

## 5 实验

<a id="lapa-b0083"></a>

**Source:** S5

**Original:**

5 Experiments

**中文:**

5 实验

<a id="lapa-b0084"></a>

**Source:** p.7 · S5.p1.1

**Original:**

Neither the gap nor LAPA assumes a particular world model, latent structure or planner, so we test both on two families of hierarchies that differ in all three, with one protocol. We ask four questions. Is the gap real, and do the demonstrations reveal it (Sec. 5.2)? Does planning through $\Phi$ close it, and do the alternatives that Proposition 3 rules out fail as predicted (Sec. 5.3)? Does attribution tell which level to update, and must practice data come from the current planner (Sec. 5.4)? Does attribution predict which update helps on domains held out until the method was fixed (Sec. 5.5)?

**中文:**

能力缺口及 LAPA 都不预设特定的世界模型、潜空间结构或规划器，因此我们采用同一套协议，在这三方面均不同的两类层次模型上检验它们。 我们考察四个问题。 缺口是否实际存在，示范能否揭示它（§5.2）？ 沿 $\Phi$ 规划能否弥合缺口，命题 3 排除的替代方法是否如预测般失效（§5.3）？ 归因能否指出应更新哪层，实践数据是否必须来自当前规划器（§5.4）？ 在方法定型后才加入的留出域上，归因能否预判哪种更新有用（§5.5）？

<a id="lapa-b0085"></a>

**Source:** S5.SS1

**Original:**

5.1 Setup

**中文:**

5.1 实验设置

<a id="lapa-b0086"></a>

**Source:** S5.SS1.SSS0.Px1

**Original:**

Two families of hierarchies.

**中文:**

两类层次模型。

<a id="lapa-b0087"></a>

**Source:** p.7 · S5.SS1.SSS0.Px1.p1.1

**Original:**

HWM-style hierarchies on LeWM share one latent space between the levels. The low level is a LeWM world model (Maes et al., 2026) with LeWM’s CEM planner under its public protocol (300 samples, 30 iterations, 30 elites; a segment is $T=25$ steps); the high level follows HWM (Zhang et al., 2026b): a macro encoder maps a segment’s actions to $u\in\mathbb{R}^{8}$, $f_{H}$ is a residual MLP trained offline on free three-segment rollouts, and it plans with CEM over $K=6$ macro-actions (App. 12). H-JEPA (Zhang et al., 2026a) learns a separate latent space per level end-to-end (the level-2 latent encodes level-1 latents), acts at level 2 through 4-dimensional latent macro-actions, and plans by gradient descent at both levels; a segment is one level-2 step (10 environment steps). We use its three released two-level checkpoints per domain with their planners and evaluation configuration unchanged and add only $\Phi$, attribution and low-level adaptation, all in the level-2 latent in which subgoals are commanded (App. 16). We also use the released HWM checkpoints (one latent space for all levels) on FourRoom and Cube, and the three-level checkpoints of both on FourRoom.

**中文:**

基于 LeWM 的 HWM 式模型在两个层级之间共享潜空间。 低层采用 LeWM 世界模型（Maes 等，2026）及其公开协议下的 CEM 规划器（300 个样本、30 轮迭代、30 个精英样本；每段 $T=25$ 步）。高层沿用 HWM（Zhang 等，2026b）：宏编码器把段内动作映为 $u\in\mathbb{R}^{8}$，$f_{H}$ 是用三个片段自由展开进行离线训练的残差 MLP，再用 CEM 搜索 $K=6$ 个宏动作（附录 12）。 H-JEPA（Zhang 等，2026a）端到端地为每层学习独立潜空间，第二层编码第一层隐状态；第二层使用四维潜在宏动作，两层均以梯度下降规划。每段相当于一个二层步，即 10 个环境步。 每个域采用发布的三个双层检查点，保留原规划器与评估配置，仅增加 $\Phi$、归因与低层适配，均在用于发送子目标的二层潜空间中处理（附录 16）。 我们还在 FourRoom 和 Cube 上使用已发布的 HWM 检查点（各层共用潜空间），并在 FourRoom 上使用两种方法的三层检查点。

<a id="lapa-b0088"></a>

**Source:** S5.SS1.SSS0.Px2

**Original:**

Domains.

**中文:**

实验域。

<a id="lapa-b0089"></a>

**Source:** p.7 · S5.SS1.SSS0.Px2.p1.1

**Original:**

For the LeWM family, three development domains, on which we designed the method and set every hyperparameter and both routing thresholds: Push-T (Chi et al., 2023), OGBench Cube (Park et al., 2025) and TwoRoom (Sobal et al., 2025), with the released LeWM models and data; and two held-out domains, added afterwards: OGBench Scene (long multi-object tasks) and PointMaze (medium maze), with our own data and LeWM models (App. 7). For the released checkpoints, FourRoom (a point agent in four rooms whose doors may be closed), Push-T, AntMaze and Cube, with new tasks from the released generators: on FourRoom the official two-room distribution with its budget (210 steps) and with one planning horizon (120 steps), and three-room tasks behind a closed door (240 steps); on Push-T, AntMaze and Cube the official distributions and budgets (90, 350 and 30 steps). The experiments on released checkpoints started after every setting had been fixed.

**中文:**

LeWM 系列的开发域为 Push-T（Chi 等，2023）、OGBench Cube（Park 等，2025）与 TwoRoom（Sobal 等，2025），采用已发布的模型和数据；方法设计、超参数和两个路由门限都在这三域确定。之后才加入两个留出域：OGBench Scene（长程多物体任务）与 PointMaze（中型迷宫），使用我们自己的数据和 LeWM 模型（附录 7）。 对发布的模型，采用 FourRoom（四间房内移动的点，房门可能关闭）、Push-T、AntMaze 与 Cube，并用发布的生成器生成新任务：FourRoom 包含官方两房间分布的原预算（210 步）及一个规划时域预算（120 步），另有需经过关闭房门的三房间任务（240 步）；Push-T、AntMaze 和 Cube 使用官方分布与 90、350、30 步预算。 这些检查点的实验是在全部设置固定后启动的。

<a id="lapa-b0090"></a>

**Source:** S5.SS1.SSS0.Px3

**Original:**

Protocol and reporting.

**中文:**

实验协议与报告口径。

<a id="lapa-b0091"></a>

**Source:** p.7 · S5.SS1.SSS0.Px3.p1.1

**Original:**

For the LeWM family, a task starts from a state of a held-out episode and uses the state $G$ steps later as the goal, with a budget of $2G$ steps; each of three high-level models (seeds 0–2) runs LAPA on its own from 600 practice episodes per round (400 on TwoRoom), and every method is evaluated with each of them on the same 250 held-out tasks per goal offset with shared CEM random streams. For released models, the three checkpoints play the role of the seeds, a round has 200 practice episodes (400 on Push-T, 600 on Cube), and every method runs on the same 100 tasks per set. We report success averaged over the three seeds and test paired differences over tasks; tables mark the differences with $p<0.05$, error bars in figures are s.e. over the three seeds unless a caption says otherwise, and App. 13 and App. 14 give confidence intervals and $p$-values for every comparison.

**中文:**

LeWM 系列任务从一个留出回合的状态出发，取 $G$ 步后的状态为目标，给 $2G$ 步预算；三个高层模型（种子 0–2）各自用每轮 600 个练习回合运行 LAPA（TwoRoom 为 400）。对每个目标时距，各方法在相同的 250 个留出任务上评估并共享 CEM 随机流。 发布模型以三个检查点充当种子，每轮 200 个练习回合（Push-T 为 400，Cube 为 600），每个任务集各方法均跑相同的 100 题。 报告三个种子的平均成功率，按任务检验配对差；表中标出满足 $p<0.05$ 的差别。图中误差线若无另注，为三种子的标准误；附录 13、14 提供各比较的置信区间与 $p$ 值。

<a id="lapa-b0092"></a>

**Source:** p.8 · S5.T1

**Original:**

Table 1: The gap, and what offline data cannot fix. Squared latent error on held-out tasks, mean over seeds; the agent rows of a block use the same segments (high level: segments that pursued a subgoal). A segment is 25 steps for the LeWM family and 10 steps (one level-2 step) for H-JEPA, whose high level is measured in its own level-2 latent and whose low level in the level-1 latent.

**中文:**

表 1：能力缺口，以及离线数据无法修复的部分。 留出任务的潜空间平方误差，按种子取均值；同组智能体行使用相同执行片段（高层只取追踪子目标的片段）。 LeWM 一段 25 步，H-JEPA 一段 10 步（一个二层步）；H-JEPA 的高层在二层潜空间度量，低层在一层潜空间度量。

<a id="lapa-b0093"></a>

**Source:** S5.T1

**Original:**

|  | HWM-style on LeWM | HWM-style on LeWM | HWM-style on LeWM | HWM-style on LeWM | HWM-style on LeWM | H-JEPA |
| --- | --- | --- | --- | --- | --- | --- |
|  | Push-T | Cube | TwoRoom | Scene | PointMaze | FourRoom |
| High level: where does one segment land? | High level: where does one segment land? | High level: where does one segment land? | High level: where does one segment land? | High level: where does one segment land? | High level: where does one segment land? | High level: where does one segment land? |
| Demonstrator transitions, $f_{H}$ | 14.6 | 9.3 | 50.9 | 6.5 | 1.3 | 2.1 |
| Agent segments, $f_{H}$ subgoal | 80.7 | 255 | 117 | 110 | 271 | 6.8 |
| ratio agent / demonstrator | $5.5\times$ | $27.5\times$ | $2.3\times$ | $16.8\times$ | $210.2\times$ | $3.2\times$ |
| no motion ($z_{t}$) | 122 | 101 | 302 | 68.7 | 222 | 44.3 |
| $\Phi$, 100k demonstrator pairs | 80.6 | 255 | 118 | 110 | 271 | 5.7 |
| $\Phi$, agent practice (ours) | 54.5 | 92.0 | 91.3 | 56.9 | 106 | 3.8 |
| Low level: one-segment error of $M$ | Low level: one-segment error of $M$ | Low level: one-segment error of $M$ | Low level: one-segment error of $M$ | Low level: one-segment error of $M$ | Low level: one-segment error of $M$ | Low level: one-segment error of $M$ |
| Demonstrator actions | 13.9 | 8.3 | 28.0 | 7.6 | 1.2 | 1.7 |
| Agent actions | 48.4 | 242 | 124 | 106 | 80.5 | 7.4 |
| $M$ adapted, demonstrator data | 40.6 | 238 | 114 | 101 | 79.5 | 6.4 |
| $M$ adapted, agent data | 32.9 | 73.6 | 76.5 | 41.0 | 6.6 | 3.6 |

**中文:**

|  | LeWM 上的 HWM 式结构 | LeWM 上的 HWM 式结构 | LeWM 上的 HWM 式结构 | LeWM 上的 HWM 式结构 | LeWM 上的 HWM 式结构 | H-JEPA |
| --- | --- | --- | --- | --- | --- | --- |
|  | Push-T | Cube | TwoRoom | Scene | PointMaze | FourRoom |
| 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ | 高层：执行一个片段会落在哪里？ |
| 示范者转移，$f_{H}$ | 14.6 | 9.3 | 50.9 | 6.5 | 1.3 | 2.1 |
| 智能体片段，$f_{H}$ 子目标 | 80.7 | 255 | 117 | 110 | 271 | 6.8 |
| 误差比：智能体 / 示范者 | $5.5\times$ | $27.5\times$ | $2.3\times$ | $16.8\times$ | $210.2\times$ | $3.2\times$ |
| 假设不动（$z_{t}$） | 122 | 101 | 302 | 68.7 | 222 | 44.3 |
| $\Phi$，十万对示范样本 | 80.6 | 255 | 118 | 110 | 271 | 5.7 |
| $\Phi$，自身实践（本文） | 54.5 | 92.0 | 91.3 | 56.9 | 106 | 3.8 |
| 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 | 低层：$M$ 的单片段误差 |
| 示范者动作 | 13.9 | 8.3 | 28.0 | 7.6 | 1.2 | 1.7 |
| 智能体动作 | 48.4 | 242 | 124 | 106 | 80.5 | 7.4 |
| 适配 $M$，示范数据 | 40.6 | 238 | 114 | 101 | 79.5 | 6.4 |
| 适配 $M$，智能体数据 | 32.9 | 73.6 | 76.5 | 41.0 | 6.6 | 3.6 |

<a id="lapa-b0094"></a>

**Source:** p.7 · S5.SS2

**Original:**

5.2 Is the gap real, and do the demonstrations reveal it?

**中文:**

5.2 缺口是否存在？示范能否揭示它？

<a id="lapa-b0095"></a>

**Source:** p.7 · S5.SS2.p1.1

**Original:**

The subgoals miss where the agent lands by far more than the high level errs offline, and a landing model fit on the demonstrator data does not reveal the miss. We compare the high level’s error on held-out demonstrator transitions with how far its subgoals are from where the agent actually lands on held-out tasks (Table 1). In every domain and in both families the second is far larger: from $2.3\times$ on TwoRoom to $210\times$ on PointMaze in the LeWM family, and $3$–$4\times$ for H-JEPA, whose high level has its own latent space and planner. On Cube, Scene and PointMaze, the subgoal predicts the landing worse than assuming that the agent does not move at all. Consistent with the distribution-shift argument of Proposition 1 and Remark 1, a landing model fit on the demonstrator data does not reveal the gap: $\Phi$ trained on 100k demonstrator transitions, which supervise it only on the demonstrator’s own commands and not on those the agent’s planner issues, leaves the LeWM family’s landing error unchanged and removes only a small part of H-JEPA’s, whereas $\Phi$ trained on a few hundred practice episodes reduces it in every domain. The low level shows the same pattern: its error on the agent’s own actions is $3.5$–$69\times$ its error on demonstrator actions, and only adaptation on agent data reduces it; landings imagined by running the planner inside the offline model inherit this error where it dominates the misses (Remark 1, App. 17.3).

**中文:**

子目标与实际落点之间的误差远大于高层的离线误差，用示范数据拟合的落点模型无法揭示这种偏差。 我们把高层在留出示范转移上的误差，与它的子目标到智能体在留出任务中实际落点的距离作比较（表 1）。 两类模型、所有域中后者都大得多：LeWM 系列从 TwoRoom 的 $2.3\times$ 到 PointMaze 的 $210\times$；有独立高层潜空间和规划器的 H-JEPA 为 $3$–$4\times$。 在 Cube、Scene、PointMaze，甚至假设智能体完全不动也比用子目标预测落点更准。 与命题 1 和注 1 的分布偏移论证一致，示范训练的落点模型未能揭示缺口：用十万条示范转移训练的 $\Phi$ 只获得示范者自身命令的监督，看不到智能体规划器所发的命令；它对 LeWM 落点误差没有改善，对 H-JEPA 也只消除很小部分。相反，几百个自身练习回合训练的 $\Phi$ 在每个域都降低了误差。 低层同样如此：在智能体自身动作上的误差是示范动作误差的 $3.5$–$69\times$，只有基于智能体数据适配才会下降；若在离线模型内部运行规划器来想象落点，在模型误差主导失手的地方也会继承这一误差（注 1、附录 17.3）。

<a id="lapa-b0096"></a>

**Source:** p.9 · S5.T2

**Original:**

Table 2: Success (%) across hierarchies and domains. One row per hierarchy and task set: the LeWM family at its longest goal offset $G$ (budget $2G$; 250 held-out tasks; App. 14.1 gives every offset), the released H-JEPA and HWM checkpoints with the step budget in the $G$ column (100 new tasks); mean over three seeds or checkpoints. Offline: the hierarchy as trained offline (released checkpoints: the official planner); Flat: its low-level planner alone. $\Phi$, demo / agent: planning through $\Phi$ learned from 100k demonstrator transitions or from round-0 practice; Low level, agent: low-level adaptation on practice. Routed: the levels that attribution of round-0 practice selects (H: $\Phi$, L: low level; with three levels, M: the middle level’s $\Phi$, and the $\Phi$ columns are the top level’s; a slash separates seeds that differ), which LAPA updates in Round 1; Round 2 repeats Alg. 1 on practice re-collected by the round-1 planner. +/-: better/worse than Offline; ∗: better than the same update from control data (demonstrator data; for Round 2, as much round-0 data); paired permutation tests over tasks, $p<0.05$. Bold: best per row; –: not run. †Held out until the method and the routing rule were fixed.

**中文:**

表 2：不同层次结构与实验域上的成功率（%）。 每行对应一种层次结构和任务集：LeWM 系列展示最长目标时距 $G$（预算 $2G$；250 个留出任务；各时距详见附录 14.1）；H-JEPA 与 HWM 的已发布检查点则采用 $G$ 列的步数预算，评估 100 个新任务；结果为三个种子或检查点的均值。 Offline：离线训练的原层次系统（发布的检查点使用官方规划器）；Flat：仅用其低层规划器。 $\Phi$，demo / agent：按 $\Phi$ 规划，分别由十万条示范转移或第 0 轮自身实践拟合；Low level, agent：在自身实践上适配低层。 Routed：第 0 轮失败归因选出的更新层（H：$\Phi$；L：低层；三层时 M 为中层的 $\Phi$，此时 $\Phi$ 各列指顶层；斜杠分隔选择不同的种子）。第一轮按此选择更新，第二轮用第一轮规划器重新采集后重复算法 1。+/- 表示优于/劣于 Offline；星号表示优于用控制数据做同样更新（示范数据，或第二轮时等量的第 0 轮数据）；在任务上做配对置换检验，$p<0.05$。 粗体为各行最优，短横线是未运行；† 表示方法和路由规则确定前保持留出。

<a id="lapa-b0097"></a>

**Source:** S5.T2

**Original:**

| Hierarchy | Domain | $G$ | Flat | Offline | $\Phi$, demo | $\Phi$, agent | Low level, agent | Routed | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HWM-style on LeWM | Push-T | 150 | 9.6 | 24.1 | 21.2 | 36.7+∗ | 28.1+ | H+L | 42.8+ | **50.0+** |
| HWM-style on LeWM | Cube | 150 | 15.6 | 18.9 | 20.8 | 19.5 | 23.6+ | L | 23.6+ | **25.5+** |
| HWM-style on LeWM | TwoRoom | 100 | 10.0 | 73.2 | 67.3- | 80.4+∗ | 78.9+∗ | H+L | 86.3+ | **89.2+∗** |
| HWM-style on LeWM | Scene† | 150 | 18.0 | 27.7 | 26.8 | 30.8∗ | **38.0+∗** | L | **38.0+** | 35.1+ |
| HWM-style on LeWM | PointMaze† | 150 | 5.6 | 9.2 | 9.7 | 46.5+∗ | 9.2 | H | 46.5+ | **61.2+∗** |
| H-JEPA, 2 levels | FourRoom, 2 rooms | 210 | 35.0 | 82.0 | 83.7 | 86.3+ | 84.7 | H+L | 84.7 | **88.0+∗** |
| H-JEPA, 2 levels | FourRoom, 2 rooms | 120 | 12.0 | 69.7 | 62.7- | 80.0+∗ | 78.3+ | H+L | 80.7+ | **83.7+** |
| H-JEPA, 2 levels | FourRoom, 3 rooms | 240 | 0.0 | 24.0 | 19.7 | 35.0+∗ | 22.0 | H+L | 33.0+ | **44.3+∗** |
| H-JEPA, 2 levels | Push-T | 90 | 40.3 | 44.0 | 42.7 | 38.3 | 52.7+∗ | H+L/L | **53.7+** | 46.3 |
| H-JEPA, 2 levels | Cube | 30 | 32.3 | 38.0 | 35.7 | 38.3 | 41.0 | L | 41.0 | **47.0+** |
| H-JEPA, 2 levels | AntMaze | 350 | 25.0 | 35.3 | 36.7 | 29.3 | **43.0+∗** | L | **43.0+** | 41.7+ |
| HWM, 2 levels | FourRoom, 2 rooms | 120 | 12.0 | 57.7 | 49.3- | 70.3+∗ | 69.0+ | H+L/L | 70.3+ | **77.0+∗** |
| HWM, 2 levels | Cube | 30 | 32.3 | 46.3 | 48.0 | 36.3- | **56.0+∗** | L | **56.0+** | 54.0 |
| H-JEPA, 3 levels | FourRoom, 2 rooms | 120 | 12.0 | 51.3 | – | 74.0+ | 89.7+ | L/M+L | 87.0+ | **92.7+** |
| H-JEPA, 3 levels | FourRoom, 3 rooms | 240 | 0.0 | 75.7 | – | 66.0- | 86.0+ | L/M+L | 84.7+ | **88.7+** |
| H-JEPA, 3 levels | AntMaze | 350 | 25.0 | 67.3 | – | 41.0- | 74.7+ | L | 79.3+ | **81.0+** |
| HWM, 3 levels | FourRoom, 2 rooms | 120 | 12.0 | 69.0 | – | 85.0+ | **93.3+** | L/M+L | 92.0+ | 91.7+ |

**中文:**

| 层次结构 | 环境 | $G$ | 平坦模型 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，自身实践 | 路由选择 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LeWM 上的 HWM 式结构 | Push-T | 150 | 9.6 | 24.1 | 21.2 | 36.7+∗ | 28.1+ | H+L | 42.8+ | **50.0+** |
| LeWM 上的 HWM 式结构 | Cube | 150 | 15.6 | 18.9 | 20.8 | 19.5 | 23.6+ | L | 23.6+ | **25.5+** |
| LeWM 上的 HWM 式结构 | TwoRoom | 100 | 10.0 | 73.2 | 67.3- | 80.4+∗ | 78.9+∗ | H+L | 86.3+ | **89.2+∗** |
| LeWM 上的 HWM 式结构 | Scene† | 150 | 18.0 | 27.7 | 26.8 | 30.8∗ | **38.0+∗** | L | **38.0+** | 35.1+ |
| LeWM 上的 HWM 式结构 | PointMaze† | 150 | 5.6 | 9.2 | 9.7 | 46.5+∗ | 9.2 | H | 46.5+ | **61.2+∗** |
| 双层 H-JEPA | FourRoom，两房间 | 210 | 35.0 | 82.0 | 83.7 | 86.3+ | 84.7 | H+L | 84.7 | **88.0+∗** |
| 双层 H-JEPA | FourRoom，两房间 | 120 | 12.0 | 69.7 | 62.7- | 80.0+∗ | 78.3+ | H+L | 80.7+ | **83.7+** |
| 双层 H-JEPA | FourRoom，三房间 | 240 | 0.0 | 24.0 | 19.7 | 35.0+∗ | 22.0 | H+L | 33.0+ | **44.3+∗** |
| 双层 H-JEPA | Push-T | 90 | 40.3 | 44.0 | 42.7 | 38.3 | 52.7+∗ | H+L/L | **53.7+** | 46.3 |
| 双层 H-JEPA | Cube | 30 | 32.3 | 38.0 | 35.7 | 38.3 | 41.0 | L | 41.0 | **47.0+** |
| 双层 H-JEPA | AntMaze | 350 | 25.0 | 35.3 | 36.7 | 29.3 | **43.0+∗** | L | **43.0+** | 41.7+ |
| 双层 HWM | FourRoom，两房间 | 120 | 12.0 | 57.7 | 49.3- | 70.3+∗ | 69.0+ | H+L/L | 70.3+ | **77.0+∗** |
| 双层 HWM | Cube | 30 | 32.3 | 46.3 | 48.0 | 36.3- | **56.0+∗** | L | **56.0+** | 54.0 |
| 三层 H-JEPA | FourRoom，两房间 | 120 | 12.0 | 51.3 | – | 74.0+ | 89.7+ | L/M+L | 87.0+ | **92.7+** |
| 三层 H-JEPA | FourRoom，三房间 | 240 | 0.0 | 75.7 | – | 66.0- | 86.0+ | L/M+L | 84.7+ | **88.7+** |
| 三层 H-JEPA | AntMaze | 350 | 25.0 | 67.3 | – | 41.0- | 74.7+ | L | 79.3+ | **81.0+** |
| 三层 HWM | FourRoom，两房间 | 120 | 12.0 | 69.0 | – | 85.0+ | **93.3+** | L/M+L | 92.0+ | 91.7+ |

<a id="lapa-b0098"></a>

**Source:** S5.SS3

**Original:**

5.3 Does planning through $\Phi$ close the gap?

**中文:**

5.3 按 $\Phi$ 规划能否弥合缺口？

<a id="lapa-b0099"></a>

**Source:** S5.SS3.p1.1

**Original:**

Planning through $\Phi$ learned from practice raises success; the same $\Phi$ learned from demonstrations does not. We keep the hierarchy, the tasks and the planners’ random streams fixed and change only the high level’s transition model, from $f_{H}$ to $\Phi$ applied after $f_{H}$ (Eq. (4)). Planning through $\Phi$ learned from practice improves success on Push-T, TwoRoom and PointMaze and for the released H-JEPA and HWM checkpoints on FourRoom (Fig. 1, Table 2); on Push-T at the longest horizon it raises success from 24% to 37%. The gain comes from the agent’s data, not from an extra model: $\Phi$ trained on 100k demonstrator transitions does not help in any setting of Table 2, and on TwoRoom and on the FourRoom tasks with a budget of one planning horizon it lowers success.

**中文:**

用自身实践训练的 $\Phi$ 规划能提高成功率，而同样的 $\Phi$ 用示范训练则不能。 我们固定层次结构、任务和规划器随机流，仅把高层转移模型由 $f_{H}$ 改成在 $f_{H}$ 之后应用 $\Phi$（式 4）。 按实践学得的 $\Phi$ 规划，在 Push-T、TwoRoom、PointMaze 上有效，在 FourRoom 上对已发布的 H-JEPA 和 HWM 也有效（图 1、表 2）；Push-T 最长时域下从 24% 提升到 37%。 收益来自智能体数据，不是多了一个模型：用十万条示范转移训练的 $\Phi$ 在表 2 没有一项设置受益，在 TwoRoom 及仅给一个规划时域的 FourRoom 任务上反而下降。

<a id="lapa-b0100"></a>

**Source:** p.8 · S5.SS3.SSS0.Px1

**Original:**

The alternatives fail as Proposition 3 predicts.

**中文:**

替代方法的表现符合命题 3 的预测。

<a id="lapa-b0101"></a>

**Source:** S5.SS3.SSS0.Px1.p1.1

**Original:**

Penalising subgoals with a learned predictor $\kappa$ of the miss lowers success on Push-T and TwoRoom. Re-training $f_{H}$ on the agent’s relabelled transitions does not help on Push-T or Cube; on TwoRoom it helps as much as $\Phi$ (80.4% each; App. 14.4). The planners’ own logs show why (Fig. 3): planning through $\Phi$ commands subgoals 47% farther from the current latent and makes 32% more progress toward the goal per segment; the miss penalty commands shorter subgoals and makes less progress; the relabelled high level and $\Phi$ from demonstrator data behave like the offline hierarchy. This is the ordering of the undershoot model: $\Phi$ knows that the agent falls short and aims beyond, $\kappa$ knows only that it falls short and retreats, and a relabelled $f_{H}$ predicts the landing but then commands it, so the agent falls short again.

**中文:**

用习得的偏差预测器 $\kappa$ 惩罚子目标，会降低 Push-T 和 TwoRoom 的成功率。 在重标的智能体转移上重训 $f_{H}$ 对 Push-T 和 Cube 没有帮助；在 TwoRoom 则与 $\Phi$ 一样有效（二者均为 80.4%；附录 14.4）。 规划器日志揭示了原因（图 3）：按 $\Phi$ 规划，下达的子目标离当前隐状态远 47%，每段向目标推进多 32%；偏差惩罚使子目标更近、进展更少；重标的高层及示范数据训练的 $\Phi$ 则与离线层次系统相近。 这与欠达模型给出的次序一致：$\Phi$ 知道会欠达因而瞄准更远处，$\kappa$ 只知道会失手因而退缩，而重标的 $f_{H}$ 将自己预测的落点直接当指令，于是再次欠达。

<a id="lapa-b0102"></a>

**Source:** S5.F3

![LAPA 图 3](../../web/public/papers/lapa/assets/fig3.png)

**Original:**

Figure 3: Planning through $\Phi$ aims farther and gets farther, as Proposition 3 predicts. Push-T, $G{=}150$: (a) how far the commanded subgoal lies from the current latent, (b) progress toward the goal per segment, (c) success. The miss penalty does the opposite, and relabelling $f_{H}$ or learning $\Phi$ from demonstrator data changes little.

**中文:**

图 3：按 $\Phi$ 规划瞄得更远，也走得更远，符合命题 3。 Push-T，$G{=}150$：(a) 下达的子目标到当前隐状态的距离，(b) 每段朝最终目标的进展，(c) 成功率。 惩罚偏差的行为相反；对 $f_{H}$ 重标或用示范数据学习 $\Phi$ 时变化很小。

<a id="lapa-b0103"></a>

**Source:** p.10 · S5.F4

![LAPA 图 4](../../web/public/papers/lapa/assets/fig4.png)

**Original:**

Figure 4: Attribution tells the two failure modes apart, and the planner must collect its own practice. (a) Fate of the executed subgoal segments: reached ($m\leq\tau$), competence failure ($p>e$) or dynamics failure ($e\geq p$). $\Phi$ reduces competence failures on Push-T, while Cube fails almost only through dynamics. (b) Success after each round of LAPA (mean $\pm$ s.e. over three seeds); hollow: the round-1 levels refit on as much round-0 data instead of re-collected practice. (c) Cube: error of the low-level model $M_{k}$ on demonstrator segments and on the segments of planner $\pi_{j}$, which plans with $M_{j}$. Each model is accurate where it was trained, but its own planner finds states where it is wrong (bold).

**中文:**

图 4：归因能区分两种失败；规划器必须自行收集练习数据。 (a) 实际执行的子目标片段有三种结局：到达（$m\leq\tau$）、能力型失败（$p>e$）或动力学型失败（$e\geq p$）。 在 Push-T，$\Phi$ 减少能力型失败；Cube 的失败几乎都来自动力学。 (b) 各轮 LAPA 后的成功率（三种子均值 $\pm$ 标准误）；空心点表示用等量第 0 轮数据重新拟合第一轮所选层，而非重新采集。 (c) Cube：低层模型 $M_{k}$ 在示范片段上以及在规划器 $\pi_{j}$ 所产生片段上的误差；该规划器使用 $M_{j}$。 各模型在训练分布上准确，但自身规划器仍能找到它预测错误的状态（粗体）。

<a id="lapa-b0104"></a>

**Source:** p.8 · S5.SS4

**Original:**

5.4 Which level should learn, and from which data?

**中文:**

5.4 应让哪一层学，用谁的数据？

<a id="lapa-b0105"></a>

**Source:** p.3 · S5.SS4.SSS0.Px1

**Original:**

Attribution selects an update that helps.

**中文:**

归因选中了有效的更新。

<a id="lapa-b0106"></a>

**Source:** p.8 · S5.SS4.SSS0.Px1.p1.1

**Original:**

Attribution of round-0 practice splits the failed segments very differently across domains (Fig. 4a): competence failures make up between a quarter and a half of them on Push-T, about a tenth on TwoRoom and at most 1% on Cube, for every seed and threshold $\tau$ (App. 14.5). With $\rho_{H}=5\%$ and $\rho_{L}=50\%$, LAPA therefore updates both levels on Push-T and TwoRoom and only the low level on Cube. To test this choice, we evaluate every update in every domain. The gain of $\Phi$ grows with the share of competence failures (Fig. 5); on Cube, $\Phi$ does not help, while the low-level update does. On Push-T the two updates are complementary: $\Phi$ reduces competence failures, low-level adaptation reduces dynamics failures but turns some of them into competence failures, and together they raise success at $G{=}150$ from 24% to 43% in one round.

**中文:**

第 0 轮实践的归因在不同域之间大相径庭（图 4a）：对每个种子与阈值 $\tau$，能力型占 Push-T 失手片段的四分之一至一半，TwoRoom 约十分之一，Cube 至多 1%（附录 14.5）。 在 $\rho_{H}=5\%$、$\rho_{L}=50\%$ 的设置下，LAPA 对 Push-T 和 TwoRoom 更新两层，对 Cube 只更新低层。 为检验这个选择，我们在每个域都评估了所有更新方式。 $\Phi$ 的增益随能力型失败占比增加而变大（图 5）；Cube 上 $\Phi$ 无助，而改低层有效。 在 Push-T 两类更新互补：$\Phi$ 减少能力型失败；低层适配减少动力学失败，但把其中一部分转成能力型失败。两者合用在 $G{=}150$ 下一轮便从 24% 提高到 43%。

<a id="lapa-b0107"></a>

**Source:** p.9 · S5.SS4.SSS0.Px1.p2.1

**Original:**

The rule transfers to the released checkpoints unchanged. On FourRoom, 20–47% of H-JEPA’s failed round-0 segments are competence failures, so both levels are updated, and on three-room tasks $\Phi$ alone helps only the checkpoint with the largest competence share, as Fig. 5 predicts. On Push-T, AntMaze and Cube, competence failures are rare, so the rule updates only the low level (except for one Push-T checkpoint); the low-level updates help (H-JEPA on Cube only after the second round), whereas $\Phi$ alone does not (Table 2, App. 16).

**中文:**

规则不经改动也适用于发布的检查点。 FourRoom 中，H-JEPA 第 0 轮失败段的 20%–47% 为能力型，因此两层都更新；对于三房间任务，仅用 $\Phi$ 只对能力型占比最高的那个检查点有益，符合图 5 的预测。 在 Push-T、AntMaze、Cube，能力型失败罕见，故只更新低层（Push-T 的一个检查点例外）；低层更新有效（Cube 上的 H-JEPA 要到第二轮才见改善），单用 $\Phi$ 则无助（表 2、附录 16）。

<a id="lapa-b0108"></a>

**Source:** S5.SS4.SSS0.Px2

**Original:**

Three levels.

**中文:**

三层模型。

<a id="lapa-b0109"></a>

**Source:** p.9 · S5.SS4.SSS0.Px2.p1.1

**Original:**

In the released three-level checkpoints, competence failures make up at most 1.8% of the failed top-level segments, so round 1 leaves the top level and adapts the low level. This raises one-horizon success on FourRoom from 51% to 87% (H-JEPA) and from 69% to 92% (HWM) and also helps on three-room tasks and AntMaze, whereas $\Phi$ at the top level, which the rule does not select, raises FourRoom success to 74% (H-JEPA) and 85% (HWM), less than the low-level update, and lowers it on three-room tasks and AntMaze (66% and 41%; Table 2); adapting only the low level does as well as round 1 (App. 16).

**中文:**

发布的三层检查点中，顶层失手段的能力型占比至多 1.8%；第一轮不动顶层，适配低层。 FourRoom 一个时域预算下，H-JEPA 从 51% 升到 87%、HWM 从 69% 升到 92%，三房间任务与 AntMaze 也受益。相反，顶层 $\Phi$ 未被规则选择：在 FourRoom 它只把 H-JEPA 提到 74%、HWM 提到 85%，不及低层更新，在三房间任务与 AntMaze 还降低了成功率（66%、41%；表 2）；只改低层与第一轮相当（附录 16）。

<a id="lapa-b0110"></a>

**Source:** p.10 · S5.F5

![LAPA 图 5](../../web/public/papers/lapa/assets/fig5.png)

**Original:**

Figure 5: Attribution predicts when planning through $\Phi$ helps. The more of the round-0 failures are competence failures, the more $\Phi$ gains over the offline hierarchy (longest goal offset; bootstrap 95% CI over tasks). Filled: development domains (and Push-T with a weak low-level controller); hollow: held-out domains; dashed: $\rho_{H}$.

**中文:**

图 5：归因能预测何时按 $\Phi$ 规划有益。 第 0 轮失败中能力型占比越高，$\Phi$ 相对离线层次系统的增益越大（最长目标时距，按任务自助重采样得 95% 置信区间）。 实心为开发域（含弱低层控制器的 Push-T），空心为留出域，虚线为 $\rho_{H}$。

<a id="lapa-b0111"></a>

**Source:** p.10 · S5.SS4.SSS0.Px3

**Original:**

Practice should come from the current planner.

**中文:**

练习数据应由当前规划器收集。

<a id="lapa-b0112"></a>

**Source:** p.10 · S5.SS4.SSS0.Px3.p1.1

**Original:**

Every update changes where the planner goes, and the low-level model is wrong again there (Fig. 4c): on Cube, adaptation on round-0 data cuts the model’s error on the round-0 planner’s segments tenfold, but the planner that uses the adapted model reaches states where the error is large again. In success, refitting the round-1 levels on twice as much round-0 data adds nothing measurable on the three development domains, whereas as much data re-collected by the round-1 planner helps on all three (Fig. 4b). On H-JEPA’s FourRoom tasks, round 1 shifts the failures to the high level, so round 2 refits only $\Phi$; it again beats the same amount of round-0 data on the official and the three-room tasks ($+4.7$ and $+15.0$ points), but not significantly with a budget of 120 steps ($+3.7$, $p=0.14$). On Push-T and TwoRoom, further rounds help: after four rounds Push-T reaches 54% at $G{=}150$ and after three rounds TwoRoom reaches 93% at $G{=}100$, with most of the gain in the first two rounds (App. 14.1).

**中文:**

每次更新都会改变规划器访问的位置，低层模型又会在那里出错（图 4c）。在 Cube，用第 0 轮数据适配可将模型在第 0 轮规划器片段上的误差缩小十倍，但采用更新模型的规划器会抵达误差重新变大的状态。 就成功率而言，用双倍第 0 轮数据重拟合第一轮所选层，在三个开发域均未带来可测的额外收益；用第一轮规划器重新采集同量数据则三域都有帮助（图 4b）。 在 H-JEPA 的 FourRoom 任务上，第一轮后失败转向高层，第二轮遂只重拟合 $\Phi$；在官方任务和三房间任务上再次胜过同量第 0 轮数据（分别为 $+4.7$、$+15.0$ 个百分点），但 120 步预算下差异不显著（$+3.7$，$p=0.14$）。 Push-T 和 TwoRoom 的更多轮仍有用：四轮后 Push-T 在 $G{=}150$ 达到 54%，三轮后 TwoRoom 在 $G{=}100$ 达到 93%；大部分收益集中在最初两轮（附录 14.1）。

<a id="lapa-b0113"></a>

**Source:** p.11 · S5.SS5

**Original:**

5.5 Does attribution predict which update helps on held-out domains?

**中文:**

5.5 归因能否在留出域预判哪种更新有效？

<a id="lapa-b0114"></a>

**Source:** p.11 · S5.SS5.p1.1

**Original:**

Attribution selected opposite levels on the two held-out domains, and in both the selected update helped more than the other. Scene and PointMaze were added after every setting was fixed, so attribution of round-0 practice predicts, before any update is evaluated, which update will help. On Scene the gap is large (Table 1), but competence failures make up only about 2% of the failed segments: the agent misses its subgoals because its low-level model is wrong, not because it plans too short. LAPA therefore updates only the low level, predicting that this helps and $\Phi$ does not. Both predictions hold: the low-level update raises success at $G{=}150$ from 28% to 38%, whereas $\Phi$ changes it little and adds nothing to the low-level update in the first round. On PointMaze, three quarters of the failed segments are competence failures, so LAPA updates only $\Phi$. This prediction holds too: $\Phi$ raises success at $G{=}150$ from 9% to 47% (61% after a second round), whereas $\Phi$ trained on 100k demonstrator transitions changes nothing, and adapting the low level cuts its error on the agent’s actions twelvefold without raising success. An independent rebuild reproduces LAPA’s gains in all five LeWM domains ($+14.9$ points on average), including PointMaze (9% to 59%), and LAPA gains 9.8 points on average over adapting only the low level on the same practice budget (App. 17).

**中文:**

归因对两个留出域选了相反的更新层，且两域中所选更新都比另一种更有帮助。 Scene 和 PointMaze 在所有设置固定后才引入，所以第 0 轮实践得到的归因在任何更新被评估之前，就预测哪项更新更有效。 Scene 的缺口很大（表 1），但只有约 2% 失败段属能力型：失手的主因是低层模型有误，而非计划本身走得过短。 故 LAPA 只更新低层，预测该更新有帮助而 $\Phi$ 不会。 两条预测都成立：低层更新在 $G{=}150$ 下将成功率从 28% 提到 38%；$\Phi$ 带来的变化很小，与低层更新一起用也没有为第一轮增加收益。 PointMaze 则有四分之三的失败段属能力型，故只更新 $\Phi$。 预测同样成立：$\Phi$ 在 $G{=}150$ 下将成功率从 9% 提到 47%（第二轮后 61%）；十万条示范转移训练的 $\Phi$ 无效，适配低层虽把其在智能体动作上的误差降低十二倍，任务成功率却不提高。 独立重建在 LeWM 的五域均重现了 LAPA 的增益（平均 $+14.9$ 个百分点），含 PointMaze 从 9% 到 59%；同样实践预算下，LAPA 比只改低层平均多 9.8 个百分点（附录 17）。

## 6 结论与局限

<a id="lapa-b0115"></a>

**Source:** p.11 · S6

**Original:**

6 Conclusion and Limitations

**中文:**

6 结论与局限

<a id="lapa-b0116"></a>

**Source:** p.11 · S6.p1.1

**Original:**

Hierarchical world models trained offline model the demonstrator, not the agent that uses them, and offline data cannot reveal the difference once the agent leaves the demonstrations’ support. With LAPA, a few hundred practice episodes suffice to model the agent’s own closed loop. Planning through this model changes what the high level commands, as a minimal model predicts, and failure attribution, computed from the planner’s own predictions, tells which level should learn from the practice, across two families of hierarchies, two or three levels and seven domains.

**中文:**

离线训练的层次潜空间世界模型学的是示范者，而非实际使用模型的智能体；一旦后者离开示范支持集，离线数据就不能揭示二者的差异。 LAPA 用数百个练习回合即可建立智能体自身闭环的模型。 按此模型规划后，高层给出的指令发生了极简模型所预言的变化；利用规划器本身的预测进行失败归因，可以判断哪一层应从实践中学习，证据覆盖两类层次世界模型、两层与三层结构以及七个域。

<a id="lapa-b0117"></a>

**Source:** S6.SS0.SSS0.Px1

**Original:**

Limitations.

**中文:**

局限。

<a id="lapa-b0118"></a>

**Source:** p.11 · S6.SS0.SSS0.Px1.p1.1

**Original:**

Our evidence comes from simulation, two families of hierarchical world models and planning-based low levels; a learned low-level policy is a natural next step, which attribution covers if the policy comes with a model of its outcome. $\Phi$ cannot help when the low level makes no progress (Cube before adaptation), practice cannot repair a world model that is far too weak (LIBERO-Goal, App. 7.5), and with three levels re-collection added nothing measurable over refitting on round-0 data (App. 16). On hardware, practice requires resets and supervision.

**中文:**

我们的证据限于仿真、两类层次世界模型以及以规划为基础的低层；自然的下一步是习得的低层策略，只要能预测策略的执行结果，归因规则也可适用。 低层完全无法推进时 $\Phi$ 帮不上忙（适配前的 Cube）；实践也救不了过弱的世界模型（LIBERO-Goal，附录 7.5）；对三层系统，相比直接在第 0 轮数据上重新拟合，重新采样没有测出额外收益（附录 16）。 在实体机器人上，练习还需要复位和监督。

## 影响声明

<a id="lapa-b0119"></a>

**Source:** Sx1

**Original:**

Impact Statement

**中文:**

影响声明

<a id="lapa-b0120"></a>

**Source:** p.11 · Sx1.p1.1

**Original:**

This work studies how robots and other embodied agents that plan with learned world models can learn from their own practice. Better long-horizon planning from offline data and a few hundred autonomous practice episodes could lower the cost of deploying such agents. The usual risks of autonomous practice apply: an agent that practises in the physical world can damage itself or its surroundings, so practice should be supervised or confined to safe workspaces. We are not aware of other specific societal consequences of this work.

**中文:**

本文研究利用习得的世界模型进行规划的机器人及其他具身智能体，如何从自己的实践中学习。 通过离线数据和几百个自主练习回合提高长时规划能力，有望降低部署成本。 自主练习仍有常见风险：实体智能体可能损坏自己或周围设施，所以应在监督下或限定在安全工作区内练习。 我们尚未发现本工作的其他特定社会影响。

## 参考文献

<a id="lapa-b0121"></a>

**Source:** bib

**Original:**

References

**中文:**

参考文献

<a id="lapa-b0122"></a>

**Source:** bib.bib1

**Original:**

Ahmad et al. (2026) Hasaan Ahmad, Gaojie Jin, Zeyu Fu, Lu Yin, and Tianjin Huang. SURVEYOR: Certified speculative plan consumption for latent world-model planning. In NeurIPS Workshop on World Models in Physical AI, 2026.

**中文:**

Ahmad et al. (2026) Hasaan Ahmad, Gaojie Jin, Zeyu Fu, Lu Yin, and Tianjin Huang. SURVEYOR: Certified speculative plan consumption for latent world-model planning. In NeurIPS Workshop on World Models in Physical AI, 2026.

<a id="lapa-b0123"></a>

**Source:** bib.bib2

**Original:**

Assran et al. (2025) Mido Assran, Adrien Bardes, David Fan, Quentin Garrido, Russell Howes, et al. V-JEPA 2: Self-supervised video models enable understanding, prediction and planning. arXiv preprint arXiv:2506.09985, 2025.

**中文:**

Assran et al. (2025) Mido Assran, Adrien Bardes, David Fan, Quentin Garrido, Russell Howes, et al. V-JEPA 2: Self-supervised video models enable understanding, prediction and planning. arXiv preprint arXiv:2506.09985, 2025.

<a id="lapa-b0124"></a>

**Source:** bib.bib3

**Original:**

Balestriero and LeCun (2025) Randall Balestriero and Yann LeCun. LeJEPA: Provable and scalable self-supervised learning without the heuristics. arXiv preprint arXiv:2511.08544, 2025.

**中文:**

Balestriero and LeCun (2025) Randall Balestriero and Yann LeCun. LeJEPA: Provable and scalable self-supervised learning without the heuristics. arXiv preprint arXiv:2511.08544, 2025.

<a id="lapa-b0125"></a>

**Source:** bib.bib4

**Original:**

Balestriero and LeCun (2026) Randall Balestriero and Yann LeCun. Proving and improving the platonic representation hypothesis with JEPAs. arXiv preprint arXiv:2610.39302, 2026.

**中文:**

Balestriero and LeCun (2026) Randall Balestriero and Yann LeCun. Proving and improving the platonic representation hypothesis with JEPAs. arXiv preprint arXiv:2610.39302, 2026.

<a id="lapa-b0126"></a>

**Source:** bib.bib5

**Original:**

Black et al. (2024) Kevin Black, Mitsuhiko Nakamoto, Pranav Atreya, Homer Walke, Chelsea Finn, Aviral Kumar, and Sergey Levine. Zero-shot robotic manipulation with pretrained image-editing diffusion models. In International Conference on Learning Representations (ICLR), 2024.

**中文:**

Black et al. (2024) Kevin Black, Mitsuhiko Nakamoto, Pranav Atreya, Homer Walke, Chelsea Finn, Aviral Kumar, and Sergey Levine. Zero-shot robotic manipulation with pretrained image-editing diffusion models. In International Conference on Learning Representations (ICLR), 2024.

<a id="lapa-b0127"></a>

**Source:** bib.bib6

**Original:**

Chen et al. (2025) Delong Chen, Mustafa Shukor, Theo Moutakanni, Willy Chung, Jade Yu, Tejaswi Kasarla, Yejin Bang, Allen Bolourchi, Yann LeCun, and Pascale Fung. VL-JEPA: Joint embedding predictive architecture for vision-language. arXiv preprint arXiv:2512.10942, 2025.

**中文:**

Chen et al. (2025) Delong Chen, Mustafa Shukor, Theo Moutakanni, Willy Chung, Jade Yu, Tejaswi Kasarla, Yejin Bang, Allen Bolourchi, Yann LeCun, and Pascale Fung. VL-JEPA: Joint embedding predictive architecture for vision-language. arXiv preprint arXiv:2512.10942, 2025.

<a id="lapa-b0128"></a>

**Source:** bib.bib7

**Original:**

Chi et al. (2023) Cheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin Burchfiel, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion. In Robotics: Science and Systems (RSS), 2023.

**中文:**

Chi et al. (2023) Cheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin Burchfiel, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion. In Robotics: Science and Systems (RSS), 2023.

<a id="lapa-b0129"></a>

**Source:** bib.bib8

**Original:**

Chua et al. (2018) Kurtland Chua, Roberto Calandra, Rowan McAllister, and Sergey Levine. Deep reinforcement learning in a handful of trials using probabilistic dynamics models. In Advances in Neural Information Processing Systems (NeurIPS), 2018.

**中文:**

Chua et al. (2018) Kurtland Chua, Roberto Calandra, Rowan McAllister, and Sergey Levine. Deep reinforcement learning in a handful of trials using probabilistic dynamics models. In Advances in Neural Information Processing Systems (NeurIPS), 2018.

<a id="lapa-b0130"></a>

**Source:** bib.bib9

**Original:**

Cui et al. (2026) Taoyong Cui, Zhongyao Wang, Xinyue Xu, Weiyang Liu, Zhaochen Yu, Yuying Zhang, Qiang Gao, Mengyue Yang, et al. JEPA-Anything: Learning predictive models across different worlds. arXiv preprint arXiv:2609.20800, 2026.

**中文:**

Cui et al. (2026) Taoyong Cui, Zhongyao Wang, Xinyue Xu, Weiyang Liu, Zhaochen Yu, Yuying Zhang, Qiang Gao, Mengyue Yang, et al. JEPA-Anything: Learning predictive models across different worlds. arXiv preprint arXiv:2609.20800, 2026.

<a id="lapa-b0131"></a>

**Source:** bib.bib10

**Original:**

Du et al. (2023) Yilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Josh Tenenbaum, Dale Schuurmans, and Pieter Abbeel. Learning universal policies via text-guided video generation. In Advances in Neural Information Processing Systems (NeurIPS), 2023.

**中文:**

Du et al. (2023) Yilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Josh Tenenbaum, Dale Schuurmans, and Pieter Abbeel. Learning universal policies via text-guided video generation. In Advances in Neural Information Processing Systems (NeurIPS), 2023.

<a id="lapa-b0132"></a>

**Source:** bib.bib11

**Original:**

Eysenbach et al. (2019) Benjamin Eysenbach, Ruslan Salakhutdinov, and Sergey Levine. Search on the replay buffer: Bridging planning and reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

**中文:**

Eysenbach et al. (2019) Benjamin Eysenbach, Ruslan Salakhutdinov, and Sergey Levine. Search on the replay buffer: Bridging planning and reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

<a id="lapa-b0133"></a>

**Source:** bib.bib12

**Original:**

Fei et al. (2025) Senyu Fei, Siyin Wang, Junhao Shi, Zihao Dai, Jikun Cai, Pengfang Qian, Li Ji, Xinzhe He, Shiduo Zhang, Zhaoye Fei, Jinlan Fu, Jingjing Gong, and Xipeng Qiu. LIBERO-Plus: In-depth robustness analysis of vision-language-action models. arXiv preprint arXiv:2510.13626, 2025.

**中文:**

Fei et al. (2025) Senyu Fei, Siyin Wang, Junhao Shi, Zihao Dai, Jikun Cai, Pengfang Qian, Li Ji, Xinzhe He, Shiduo Zhang, Zhaoye Fei, Jinlan Fu, Jingjing Gong, and Xipeng Qiu. LIBERO-Plus: In-depth robustness analysis of vision-language-action models. arXiv preprint arXiv:2510.13626, 2025.

<a id="lapa-b0134"></a>

**Source:** bib.bib13

**Original:**

Feng et al. (2026) Yutong Feng, Bowen Liao, See Kiong Ng, and Yuxuan Liang. Does joint-embedding predictive architecture pretraining help time series forecasting? arXiv preprint arXiv:2609.31680, 2026.

**中文:**

Feng et al. (2026) Yutong Feng, Bowen Liao, See Kiong Ng, and Yuxuan Liang. Does joint-embedding predictive architecture pretraining help time series forecasting? arXiv preprint arXiv:2609.31680, 2026.

<a id="lapa-b0135"></a>

**Source:** bib.bib14

**Original:**

Giakoumoglou et al. (2026) Nikos Giakoumoglou, Paschalis Giakoumoglou, and Tania Stathaki. A stochastic latent variable generalization of joint-embedding predictive architectures. arXiv preprint arXiv:2611.09302, 2026.

**中文:**

Giakoumoglou et al. (2026) Nikos Giakoumoglou, Paschalis Giakoumoglou, and Tania Stathaki. A stochastic latent variable generalization of joint-embedding predictive architectures. arXiv preprint arXiv:2611.09302, 2026.

<a id="lapa-b0136"></a>

**Source:** bib.bib15

**Original:**

Gögl and Yau (2026) Moritz Gögl and Christopher Yau. Var-JEPA: A variational formulation of the joint-embedding predictive architecture - bridging predictive and generative self-supervised learning. arXiv preprint arXiv:2603.20111, 2026.

**中文:**

Gögl and Yau (2026) Moritz Gögl and Christopher Yau. Var-JEPA: A variational formulation of the joint-embedding predictive architecture - bridging predictive and generative self-supervised learning. arXiv preprint arXiv:2603.20111, 2026.

<a id="lapa-b0137"></a>

**Source:** bib.bib16

**Original:**

Hafner et al. (2022) Danijar Hafner, Kuang-Huei Lee, Ian Fischer, and Pieter Abbeel. Deep hierarchical planning from pixels. In Advances in Neural Information Processing Systems (NeurIPS), 2022.

**中文:**

Hafner et al. (2022) Danijar Hafner, Kuang-Huei Lee, Ian Fischer, and Pieter Abbeel. Deep hierarchical planning from pixels. In Advances in Neural Information Processing Systems (NeurIPS), 2022.

<a id="lapa-b0138"></a>

**Source:** bib.bib17

**Original:**

Hafner et al. (2023) Danijar Hafner, Jurgis Pasukonis, Jimmy Ba, and Timothy Lillicrap. Mastering diverse domains through world models. arXiv preprint arXiv:2301.04104, 2023.

**中文:**

Hafner et al. (2023) Danijar Hafner, Jurgis Pasukonis, Jimmy Ba, and Timothy Lillicrap. Mastering diverse domains through world models. arXiv preprint arXiv:2301.04104, 2023.

<a id="lapa-b0139"></a>

**Source:** bib.bib18

**Original:**

Hansen et al. (2022) Nicklas Hansen, Xiaolong Wang, and Hao Su. Temporal difference learning for model predictive control. In International Conference on Machine Learning (ICML), 2022.

**中文:**

Hansen et al. (2022) Nicklas Hansen, Xiaolong Wang, and Hao Su. Temporal difference learning for model predictive control. In International Conference on Machine Learning (ICML), 2022.

<a id="lapa-b0140"></a>

**Source:** bib.bib19

**Original:**

Huang et al. (2026) Hai Huang, Yann LeCun, and Randall Balestriero. Semantic tube prediction: Beating LLM data efficiency with JEPA. arXiv preprint arXiv:2602.22617, 2026.

**中文:**

Huang et al. (2026) Hai Huang, Yann LeCun, and Randall Balestriero. Semantic tube prediction: Beating LLM data efficiency with JEPA. arXiv preprint arXiv:2602.22617, 2026.

<a id="lapa-b0141"></a>

**Source:** bib.bib20

**Original:**

Huang (2026) Yongchao Huang. VJEPA: Variational joint embedding predictive architectures as probabilistic world models. arXiv preprint arXiv:2601.14354, 2026.

**中文:**

Huang (2026) Yongchao Huang. VJEPA: Variational joint embedding predictive architectures as probabilistic world models. arXiv preprint arXiv:2601.14354, 2026.

<a id="lapa-b0142"></a>

**Source:** bib.bib21

**Original:**

Janner et al. (2019) Michael Janner, Justin Fu, Marvin Zhang, and Sergey Levine. When to trust your model: Model-based policy optimization. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

**中文:**

Janner et al. (2019) Michael Janner, Justin Fu, Marvin Zhang, and Sergey Levine. When to trust your model: Model-based policy optimization. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

<a id="lapa-b0143"></a>

**Source:** bib.bib22

**Original:**

Klindt et al. (2026) David Klindt, Yann LeCun, and Randall Balestriero. When does LeJEPA learn a world model? arXiv preprint arXiv:2605.26379, 2026.

**中文:**

Klindt et al. (2026) David Klindt, Yann LeCun, and Randall Balestriero. When does LeJEPA learn a world model? arXiv preprint arXiv:2605.26379, 2026.

<a id="lapa-b0144"></a>

**Source:** bib.bib23

**Original:**

Kuhn et al. (2026) Lukas Kuhn, Lucas Maes, Giuseppe Serra, Quentin Le Lidec, Yann LeCun, Randall Balestriero, and Florian Buettner. LeVJEPA: Efficient & scalable video pretraining without the heuristics. arXiv preprint arXiv:2608.27395, 2026.

**中文:**

Kuhn et al. (2026) Lukas Kuhn, Lucas Maes, Giuseppe Serra, Quentin Le Lidec, Yann LeCun, Randall Balestriero, and Florian Buettner. LeVJEPA: Efficient & scalable video pretraining without the heuristics. arXiv preprint arXiv:2608.27395, 2026.

<a id="lapa-b0145"></a>

**Source:** bib.bib24

**Original:**

Lambert et al. (2020) Nathan Lambert, Brandon Amos, Omry Yadan, and Roberto Calandra. Objective mismatch in model-based reinforcement learning. In Learning for Dynamics and Control (L4DC), 2020.

**中文:**

Lambert et al. (2020) Nathan Lambert, Brandon Amos, Omry Yadan, and Roberto Calandra. Objective mismatch in model-based reinforcement learning. In Learning for Dynamics and Control (L4DC), 2020.

<a id="lapa-b0146"></a>

**Source:** bib.bib25

**Original:**

LeCun (2022) Yann LeCun. A path towards autonomous machine intelligence. OpenReview preprint, 2022.

**中文:**

LeCun (2022) Yann LeCun. A path towards autonomous machine intelligence. OpenReview preprint, 2022.

<a id="lapa-b0147"></a>

**Source:** bib.bib26

**Original:**

Levy et al. (2019) Andrew Levy, George Konidaris, Robert Platt, and Kate Saenko. Learning multi-level hierarchies with hindsight. In International Conference on Learning Representations (ICLR), 2019.

**中文:**

Levy et al. (2019) Andrew Levy, George Konidaris, Robert Platt, and Kate Saenko. Learning multi-level hierarchies with hindsight. In International Conference on Learning Representations (ICLR), 2019.

<a id="lapa-b0148"></a>

**Source:** bib.bib27

**Original:**

Levy et al. (2026) Jacob Levy, Tyler Westenbroek, Kevin Huang, Fernando Palafox, Patrick Yin, Shayegan Omidshafiei, Dong-Ki Kim, Abhishek Gupta, and David Fridovich-Keil. Simulation distillation: Pretraining world models in simulation for rapid real-world adaptation. In Robotics: Science and Systems (RSS), 2026.

**中文:**

Levy et al. (2026) Jacob Levy, Tyler Westenbroek, Kevin Huang, Fernando Palafox, Patrick Yin, Shayegan Omidshafiei, Dong-Ki Kim, Abhishek Gupta, and David Fridovich-Keil. Simulation distillation: Pretraining world models in simulation for rapid real-world adaptation. In Robotics: Science and Systems (RSS), 2026.

<a id="lapa-b0149"></a>

**Source:** bib.bib28

**Original:**

Li et al. (2026) Junjie Li, Zhaojiacheng Zhou, Kaixiang Wang, Zihan Wang, QingSong Zhao, Jiong Lou, and Jie Li. WARP-JEPA: World-model-in-the-loop amortized rollout planning for frozen hierarchical joint-embedding predictive architectures. arXiv preprint arXiv:2611.10806, 2026.

**中文:**

Li et al. (2026) Junjie Li, Zhaojiacheng Zhou, Kaixiang Wang, Zihan Wang, QingSong Zhao, Jiong Lou, and Jie Li. WARP-JEPA: World-model-in-the-loop amortized rollout planning for frozen hierarchical joint-embedding predictive architectures. arXiv preprint arXiv:2611.10806, 2026.

<a id="lapa-b0150"></a>

**Source:** bib.bib29

**Original:**

Liu et al. (2023) Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter Stone. LIBERO: Benchmarking knowledge transfer for lifelong robot learning. In Advances in Neural Information Processing Systems (NeurIPS), Datasets and Benchmarks Track, 2023.

**中文:**

Liu et al. (2023) Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter Stone. LIBERO: Benchmarking knowledge transfer for lifelong robot learning. In Advances in Neural Information Processing Systems (NeurIPS), Datasets and Benchmarks Track, 2023.

<a id="lapa-b0151"></a>

**Source:** bib.bib30

**Original:**

Maes et al. (2026) Lucas Maes, Quentin Le Lidec, Damien Scieur, Yann LeCun, and Randall Balestriero. LeWorldModel: Stable end-to-end joint-embedding predictive architecture from pixels. arXiv preprint arXiv:2603.19312, 2026.

**中文:**

Maes et al. (2026) Lucas Maes, Quentin Le Lidec, Damien Scieur, Yann LeCun, and Randall Balestriero. LeWorldModel: Stable end-to-end joint-embedding predictive architecture from pixels. arXiv preprint arXiv:2603.19312, 2026.

<a id="lapa-b0152"></a>

**Source:** bib.bib31

**Original:**

Nachum et al. (2018) Ofir Nachum, Shixiang Gu, Honglak Lee, and Sergey Levine. Data-efficient hierarchical reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2018.

**中文:**

Nachum et al. (2018) Ofir Nachum, Shixiang Gu, Honglak Lee, and Sergey Levine. Data-efficient hierarchical reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2018.

<a id="lapa-b0153"></a>

**Source:** bib.bib32

**Original:**

Nam et al. (2026) Heejeong Nam, Quentin Le Lidec, Lucas Maes, Yann LeCun, and Randall Balestriero. Causal-JEPA: Learning world models through object-level latent masking. arXiv preprint arXiv:2602.11389, 2026.

**中文:**

Nam et al. (2026) Heejeong Nam, Quentin Le Lidec, Lucas Maes, Yann LeCun, and Randall Balestriero. Causal-JEPA: Learning world models through object-level latent masking. arXiv preprint arXiv:2602.11389, 2026.

<a id="lapa-b0154"></a>

**Source:** bib.bib33

**Original:**

Nasiriany et al. (2019) Soroush Nasiriany, Vitchyr Pong, Steven Lin, and Sergey Levine. Planning with goal-conditioned policies. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

**中文:**

Nasiriany et al. (2019) Soroush Nasiriany, Vitchyr Pong, Steven Lin, and Sergey Levine. Planning with goal-conditioned policies. In Advances in Neural Information Processing Systems (NeurIPS), 2019.

<a id="lapa-b0155"></a>

**Source:** bib.bib34

**Original:**

Park et al. (2023) Seohong Park, Dibya Ghosh, Benjamin Eysenbach, and Sergey Levine. HIQL: Offline goal-conditioned RL with latent states as actions. In Advances in Neural Information Processing Systems (NeurIPS), 2023.

**中文:**

Park et al. (2023) Seohong Park, Dibya Ghosh, Benjamin Eysenbach, and Sergey Levine. HIQL: Offline goal-conditioned RL with latent states as actions. In Advances in Neural Information Processing Systems (NeurIPS), 2023.

<a id="lapa-b0156"></a>

**Source:** bib.bib35

**Original:**

Park et al. (2025) Seohong Park, Kevin Frans, Benjamin Eysenbach, and Sergey Levine. OGBench: Benchmarking offline goal-conditioned RL. In International Conference on Learning Representations (ICLR), 2025.

**中文:**

Park et al. (2025) Seohong Park, Kevin Frans, Benjamin Eysenbach, and Sergey Levine. OGBench: Benchmarking offline goal-conditioned RL. In International Conference on Learning Representations (ICLR), 2025.

<a id="lapa-b0157"></a>

**Source:** bib.bib36

**Original:**

Precup (2000) Doina Precup. Temporal Abstraction in Reinforcement Learning. PhD thesis, University of Massachusetts Amherst, 2000.

**中文:**

Precup (2000) Doina Precup. Temporal Abstraction in Reinforcement Learning. PhD thesis, University of Massachusetts Amherst, 2000.

<a id="lapa-b0158"></a>

**Source:** bib.bib37

**Original:**

Psenka et al. (2026) Michael Psenka, Michael Rabbat, Aditi Krishnapriyan, Yann LeCun, and Amir Bar. Parallel stochastic gradient-based planning for world models. arXiv preprint arXiv:2602.00475, 2026.

**中文:**

Psenka et al. (2026) Michael Psenka, Michael Rabbat, Aditi Krishnapriyan, Yann LeCun, and Amir Bar. Parallel stochastic gradient-based planning for world models. arXiv preprint arXiv:2602.00475, 2026.

<a id="lapa-b0159"></a>

**Source:** bib.bib38

**Original:**

Ross and Bagnell (2012) Stéphane Ross and J. Andrew Bagnell. Agnostic system identification for model-based reinforcement learning. In International Conference on Machine Learning (ICML), 2012.

**中文:**

Ross and Bagnell (2012) Stéphane Ross and J. Andrew Bagnell. Agnostic system identification for model-based reinforcement learning. In International Conference on Machine Learning (ICML), 2012.

<a id="lapa-b0160"></a>

**Source:** bib.bib39

**Original:**

Ross et al. (2011) Stéphane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell. A reduction of imitation learning and structured prediction to no-regret online learning. In International Conference on Artificial Intelligence and Statistics (AISTATS), 2011.

**中文:**

Ross et al. (2011) Stéphane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell. A reduction of imitation learning and structured prediction to no-regret online learning. In International Conference on Artificial Intelligence and Statistics (AISTATS), 2011.

<a id="lapa-b0161"></a>

**Source:** bib.bib40

**Original:**

Sobal et al. (2025) Vlad Sobal, Wancong Zhang, Kyunghyun Cho, Randall Balestriero, Tim G. J. Rudner, and Yann LeCun. Learning from reward-free offline data: A case for planning with latent dynamics models. arXiv preprint arXiv:2502.14819, 2025.

**中文:**

Sobal et al. (2025) Vlad Sobal, Wancong Zhang, Kyunghyun Cho, Randall Balestriero, Tim G. J. Rudner, and Yann LeCun. Learning from reward-free offline data: A case for planning with latent dynamics models. arXiv preprint arXiv:2502.14819, 2025.

<a id="lapa-b0162"></a>

**Source:** bib.bib41

**Original:**

Sutton et al. (1999) Richard S. Sutton, Doina Precup, and Satinder Singh. Between MDPs and semi-MDPs: A framework for temporal abstraction in reinforcement learning. Artificial Intelligence, 112(1–2):181–211, 1999.

**中文:**

Sutton et al. (1999) Richard S. Sutton, Doina Precup, and Satinder Singh. Between MDPs and semi-MDPs: A framework for temporal abstraction in reinforcement learning. Artificial Intelligence, 112(1–2):181–211, 1999.

<a id="lapa-b0163"></a>

**Source:** bib.bib42

**Original:**

Talvitie (2017) Erik Talvitie. Self-correcting models for model-based reinforcement learning. In AAAI Conference on Artificial Intelligence, 2017.

**中文:**

Talvitie (2017) Erik Talvitie. Self-correcting models for model-based reinforcement learning. In AAAI Conference on Artificial Intelligence, 2017.

<a id="lapa-b0164"></a>

**Source:** bib.bib43

**Original:**

Terver et al. (2026) Basile Terver, Randall Balestriero, Megi Dervishi, David Fan, Quentin Garrido, Tushar Nagarajan, Koustuv Sinha, Wancong Zhang, et al. A lightweight library for energy-based joint-embedding predictive architectures. arXiv preprint arXiv:2602.03604, 2026.

**中文:**

Terver et al. (2026) Basile Terver, Randall Balestriero, Megi Dervishi, David Fan, Quentin Garrido, Tushar Nagarajan, Koustuv Sinha, Wancong Zhang, et al. A lightweight library for energy-based joint-embedding predictive architectures. arXiv preprint arXiv:2602.03604, 2026.

<a id="lapa-b0165"></a>

**Source:** bib.bib44

**Original:**

Toso et al. (2026) Leonardo F. Toso, Yann LeCun, James Anderson, and Oumayma Bounou. Preserving unstable modes through inverse dynamics in JEPA world models. arXiv preprint arXiv:2610.07540, 2026.

**中文:**

Toso et al. (2026) Leonardo F. Toso, Yann LeCun, James Anderson, and Oumayma Bounou. Preserving unstable modes through inverse dynamics in JEPA world models. arXiv preprint arXiv:2610.07540, 2026.

<a id="lapa-b0166"></a>

**Source:** bib.bib45

**Original:**

Tsybakov (2009) Alexandre B. Tsybakov. Introduction to Nonparametric Estimation. Springer, 2009.

**中文:**

Tsybakov (2009) Alexandre B. Tsybakov. Introduction to Nonparametric Estimation. Springer, 2009.

<a id="lapa-b0167"></a>

**Source:** bib.bib46

**Original:**

Vezhnevets et al. (2017) Alexander Sasha Vezhnevets, Simon Osindero, Tom Schaul, Nicolas Heess, Max Jaderberg, David Silver, and Koray Kavukcuoglu. FeUdal networks for hierarchical reinforcement learning. In International Conference on Machine Learning (ICML), 2017.

**中文:**

Vezhnevets et al. (2017) Alexander Sasha Vezhnevets, Simon Osindero, Tom Schaul, Nicolas Heess, Max Jaderberg, David Silver, and Koray Kavukcuoglu. FeUdal networks for hierarchical reinforcement learning. In International Conference on Machine Learning (ICML), 2017.

<a id="lapa-b0168"></a>

**Source:** bib.bib47

**Original:**

Wang et al. (2026a) Ying Wang, Oumayma Bounou, Yann LeCun, and Mengye Ren. AdaJEPA: An adaptive latent world model. arXiv preprint arXiv:2606.32026, 2026a.

**中文:**

Wang et al. (2026a) Ying Wang, Oumayma Bounou, Yann LeCun, and Mengye Ren. AdaJEPA: An adaptive latent world model. arXiv preprint arXiv:2606.32026, 2026a.

<a id="lapa-b0169"></a>

**Source:** bib.bib48

**Original:**

Wang et al. (2026b) Ying Wang, Oumayma Bounou, Gaoyue Zhou, Randall Balestriero, Tim G. J. Rudner, Yann LeCun, and Mengye Ren. Temporal straightening for latent planning. arXiv preprint arXiv:2603.12231, 2026b.

**中文:**

Wang et al. (2026b) Ying Wang, Oumayma Bounou, Gaoyue Zhou, Randall Balestriero, Tim G. J. Rudner, Yann LeCun, and Mengye Ren. Temporal straightening for latent planning. arXiv preprint arXiv:2603.12231, 2026b.

<a id="lapa-b0170"></a>

**Source:** bib.bib49

**Original:**

Wang et al. (2026c) Ziyu Wang, Kun Fang, and Yann LeCun. Music-JEPA: Learning a world model of sound from action. arXiv preprint arXiv:2607.22000, 2026c.

**中文:**

Wang et al. (2026c) Ziyu Wang, Kun Fang, and Yann LeCun. Music-JEPA: Learning a world model of sound from action. arXiv preprint arXiv:2607.22000, 2026c.

<a id="lapa-b0171"></a>

**Source:** bib.bib50

**Original:**

Yalovetzky et al. (2026) Romina Yalovetzky, Randall Balestriero, and Yann LeCun. LeHami: Symplectic latent dynamics toward long-horizon rollouts in world models. arXiv preprint arXiv:2610.15267, 2026.

**中文:**

Yalovetzky et al. (2026) Romina Yalovetzky, Randall Balestriero, and Yann LeCun. LeHami: Symplectic latent dynamics toward long-horizon rollouts in world models. arXiv preprint arXiv:2610.15267, 2026.

<a id="lapa-b0172"></a>

**Source:** bib.bib51

**Original:**

Zhang et al. (2020) Tianren Zhang, Shangqi Guo, Tian Tan, Xiaolin Hu, and Feng Chen. Generating adjacency-constrained subgoals in hierarchical reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2020.

**中文:**

Zhang et al. (2020) Tianren Zhang, Shangqi Guo, Tian Tan, Xiaolin Hu, and Feng Chen. Generating adjacency-constrained subgoals in hierarchical reinforcement learning. In Advances in Neural Information Processing Systems (NeurIPS), 2020.

<a id="lapa-b0173"></a>

**Source:** bib.bib52

**Original:**

Zhang et al. (2026a) Wancong Zhang, Basile Terver, Michael Rabbat, Yann LeCun, and Randall Balestriero. H-JEPA: End-to-end learning of hierarchical world models for visual planning. arXiv preprint arXiv:2610.06805, 2026a.

**中文:**

Zhang et al. (2026a) Wancong Zhang, Basile Terver, Michael Rabbat, Yann LeCun, and Randall Balestriero. H-JEPA: End-to-end learning of hierarchical world models for visual planning. arXiv preprint arXiv:2610.06805, 2026a.

<a id="lapa-b0174"></a>

**Source:** bib.bib53

**Original:**

Zhang et al. (2026b) Wancong Zhang, Basile Terver, Artem Zholus, Soham Chitnis, Harsh Sutaria, Mido Assran, Randall Balestriero, Amir Bar, Yann LeCun, and Nicolas Ballas. Hierarchical planning with latent world models. In Conference on Robot Learning (CoRL), 2026b. arXiv:2604.03208.

**中文:**

Zhang et al. (2026b) Wancong Zhang, Basile Terver, Artem Zholus, Soham Chitnis, Harsh Sutaria, Mido Assran, Randall Balestriero, Amir Bar, Yann LeCun, and Nicolas Ballas. Hierarchical planning with latent world models. In Conference on Robot Learning (CoRL), 2026b. arXiv:2604.03208.

<a id="lapa-b0175"></a>

**Source:** bib.bib54

**Original:**

Zhao et al. (2026) Kai Zhao, Dongliang Nie, Yuchen Lin, Zhehan Luo, Yixiao Gu, Deng-Ping Fan, and Dan Zeng. Sub-JEPA: Subspace gaussian regularization for stable end-to-end world models. arXiv preprint arXiv:2605.09241, 2026.

**中文:**

Zhao et al. (2026) Kai Zhao, Dongliang Nie, Yuchen Lin, Zhehan Luo, Yixiao Gu, Deng-Ping Fan, and Dan Zeng. Sub-JEPA: Subspace gaussian regularization for stable end-to-end world models. arXiv preprint arXiv:2605.09241, 2026.

<a id="lapa-b0176"></a>

**Source:** bib.bib55

**Original:**

Zholus et al. (2026) Artem Zholus, Nicolas Beltran-Velez, Jianhao Yuan, Sarath Chandar, Tushar Nagarajan, Daniel Severo, Koustuv Sinha, Michal Drozdzal, et al. RoboJEPA: Scaling robotic latent world models. arXiv preprint arXiv:2610.10515, 2026.

**中文:**

Zholus et al. (2026) Artem Zholus, Nicolas Beltran-Velez, Jianhao Yuan, Sarath Chandar, Tushar Nagarajan, Daniel Severo, Koustuv Sinha, Michal Drozdzal, et al. RoboJEPA: Scaling robotic latent world models. arXiv preprint arXiv:2610.10515, 2026.

<a id="lapa-b0177"></a>

**Source:** bib.bib56

**Original:**

Zhou et al. (2025a) Gaoyue Zhou, Hengkai Pan, Yann LeCun, and Lerrel Pinto. DINO-WM: World models on pre-trained visual features enable zero-shot planning. In International Conference on Machine Learning (ICML), 2025a.

**中文:**

Zhou et al. (2025a) Gaoyue Zhou, Hengkai Pan, Yann LeCun, and Lerrel Pinto. DINO-WM: World models on pre-trained visual features enable zero-shot planning. In International Conference on Machine Learning (ICML), 2025a.

<a id="lapa-b0178"></a>

**Source:** bib.bib57

**Original:**

Zhou et al. (2025b) Xueyang Zhou, Yangming Xu, Guiyao Tie, Yongchao Chen, Guowen Zhang, Duanfeng Chu, Pan Zhou, and Lichao Sun. LIBERO-PRO: Towards robust and fair evaluation of vision-language-action models beyond memorization. arXiv preprint arXiv:2510.03827, 2025b.

**中文:**

Zhou et al. (2025b) Xueyang Zhou, Yangming Xu, Guiyao Tie, Yongchao Chen, Guowen Zhang, Duanfeng Chu, Pan Zhou, and Lichao Sun. LIBERO-PRO: Towards robust and fair evaluation of vision-language-action models beyond memorization. arXiv preprint arXiv:2510.03827, 2025b.

<a id="lapa-b0179"></a>

**Source:** bib.bib58

**Original:**

Zhu et al. (2026) Haoran Zhu, Wancong Zhang, Yann LeCun, and Anna Choromanska. AD-E2E-JEPA: A joint-embedding predictive architecture for end-to-end autonomous driving. arXiv preprint arXiv:2609.34085, 2026.

**中文:**

Zhu et al. (2026) Haoran Zhu, Wancong Zhang, Yann LeCun, and Anna Choromanska. AD-E2E-JEPA: A joint-embedding predictive architecture for end-to-end autonomous driving. arXiv preprint arXiv:2609.34085, 2026.

<a id="lapa-b0180"></a>

**Source:** bib.bib59

**Original:**

Zoabi et al. (2026) Tamim Zoabi, Ameen Ali, and Lior Wolf. Hamiltonian JEPA: Action-conditioned world models with an inherited control state. arXiv preprint arXiv:2609.33497, 2026.

**中文:**

Zoabi et al. (2026) Tamim Zoabi, Ameen Ali, and Lior Wolf. Hamiltonian JEPA: Action-conditioned world models with an inherited control state. arXiv preprint arXiv:2609.33497, 2026.

## 附录导读

<a id="lapa-b0181"></a>

**Source:** p3.1

**Original:**

The appendix is organised as follows. App. 7 shows one task of every task set and describes the five domains, how we generated the offline data for the two held-out domains, how we trained their world models, the task protocol, and a sixth domain (LIBERO-Goal) on which no planner works well enough to compare methods. App. 8 shows typical episodes and visualizes the landing model and attribution. App. 9 extends the related work. App. 10 proves Propositions 1–3, delimits their scope, and analyses hindsight pseudo-labels, a changing controller and what attribution certifies. App. 11 checks the assumptions on logged and dedicated runs. App. 12 lists every model, planner and training hyperparameter. App. 13 details the statistical analysis. App. 14 reports the full results: success per goal offset and high-level seed, all paired comparisons, the failure attribution per domain and round, the planners’ signatures in every domain, the low-level DAgger matrices, the controller-strength study, the baselines and the ablations. App. 15 analyses the released HWM implementation. App. 16 details the H-JEPA family: models, planners, tasks, attribution per round, the gap, and success per checkpoint. App. 17 reports an independent rebuild of the LeWM-family pipeline. App. 18 reports compute.

**中文:**

附录安排如下。 附录 7 为每个任务集展示一个例子，并介绍五个域、两个留出域的离线数据生成及世界模型训练方式、任务协议，以及所有规划器都不足以作有效比较的第六个域 LIBERO-Goal。 附录 8 给出典型回合，并将落点模型和失败归因可视化。 附录 9 补充相关工作。 附录 10 证明命题 1–3，界定其适用范围，分析事后伪标签、变化的控制器以及归因能证明的内容。 附录 11 用已记录和专门运行的实验检查假设。 附录 12 列出模型、规划器与训练超参数。 附录 13 详述统计分析。 附录 14 报告完整结果：各目标时距和高层种子的成功率、全部配对比较、各域各轮的失败归因、各域的规划行为特征、低层 DAgger 矩阵、控制器强度研究、基线与消融。 附录 15 分析已发布的 HWM 实现。 附录 16 展开 H-JEPA 系列，涵盖模型、规划器、任务、逐轮归因、能力缺口和逐检查点成功率。 附录 17 报告 LeWM 系列的独立重建。 附录 18 报告计算开销。

## 7 环境、数据与任务协议

<a id="lapa-b0182"></a>

**Source:** S7

**Original:**

7 Domains, Data and Task Protocol

**中文:**

7 环境、数据与任务协议

<a id="lapa-b0183"></a>

**Source:** p.15 · S7.p1.1

**Original:**

Fig. 6 shows one task of every task set as the planner receives it; App. 8 shows typical episodes.

**中文:**

图 6 按规划器实际收到的输入，为每个任务集展示一题；典型执行回合见附录 8。

<a id="lapa-b0184"></a>

**Source:** p.15 · S7.F6

![LAPA 图 6](../../web/public/papers/lapa/assets/fig6.png)

**Original:**

Figure 6: One task of every task set, as the planner receives it (start and goal image). Top: the HWM-style hierarchies on LeWM, the first held-out task at the longest goal offset $G$, a task on which every method is evaluated; †held out until the method was fixed. Bottom: the released H-JEPA and HWM checkpoints, the first task of each task set, whose goal lies $G$ steps after the start in the demonstration the task was cut from. AntMaze observations are $64\times 64$ pixels, all others $224\times 224$. On Push-T, the goal is the pose of the grey block.

**中文:**

图 6：每个任务集选取一例，展示规划器收到的起点与目标图像。 上：LeWM 上的 HWM 式模型，取最长目标时距 $G$ 的首个留出任务，所有方法都在该题上评估；† 表示方法定型前留出。 下：已发布的 H-JEPA 与 HWM 检查点，每个任务集取第一题；在截取任务所用的示范里，目标位于起点 $G$ 步之后。 AntMaze 观测为 $64\times 64$ 像素，其余为 $224\times 224$。 在 Push-T 中，灰色方块的位姿就是目标。

<a id="lapa-b0185"></a>

**Source:** S7.SS1

**Original:**

7.1 Task protocol (all domains)

**中文:**

7.1 全部环境共用的任务协议

<a id="lapa-b0186"></a>

**Source:** p.15 · S7.SS1.p1.1

**Original:**

A task starts from the recorded simulator state of a held-out episode and uses the state $G$ steps later in the same episode as the goal (Zhu et al., 2026); the planner receives the archived start and goal images, never the state. The step budget is $2G$. Held-out tasks come from the 10% of episodes reserved by a fixed seeded split (identical for every method and seed); practice tasks come from the remaining 90%. For each goal offset we draw 50 tasks per evaluation seed for five seeds, i.e. 250 tasks, and every method is evaluated on exactly these tasks with shared CEM random streams (the planner reseeds its generators per task). In every domain except Push-T, many tasks with small $G$ need no motion of the objects that define success and would be free successes; we therefore keep only non-trivial tasks, defined per domain below, in which the start does not already satisfy the goal with a margin.

**中文:**

任务从留出回合记录的模拟器状态启动，以同一回合 $G$ 步后的状态为目标（Zhu 等，2026）；规划器只接收归档的起点和目标图像，从不接收状态真值。 步数预算为 $2G$。 用固定种子的同一划分保留 10% 回合作评估，对所有方法和种子相同；其余 90% 用于练习。 对每种目标时距，在五个评估种子上各抽 50 题，共 250 题，各方法完全共用这些题和 CEM 随机流，规划器逐题重置随机生成器。 除 Push-T 外，小 $G$ 时许多题无需移动决定成功的物体就能达标，因此按下文各域定义，只保留初态与满足目标条件尚有一定间隔的非平凡任务。

<a id="lapa-b0187"></a>

**Source:** S7.SS2

**Original:**

7.2 Development domains

**中文:**

7.2 开发域

<a id="lapa-b0188"></a>

**Source:** S7.SS2.SSS0.Px1

**Original:**

Push-T (Chi et al., 2023).

**中文:**

Push-T（Chi 等，2023）。

<a id="lapa-b0189"></a>

**Source:** p.16 · S7.SS2.SSS0.Px1.p1.1

**Original:**

A point agent pushes a T-shaped block to a target pose; 2-D actions; LeWM’s released expert dataset (18.7k episodes) and checkpoint. Success uses the official pose tolerance and is checked after every step. $G\in\{25,50,100,150\}$.

**中文:**

点状智能体将 T 形块推到目标位姿；动作为二维，使用 LeWM 发布的专家数据集（1.87 万回合）和检查点。 按官方位姿容差判定成功，每步均检查。 $G\in\{25,50,100,150\}$。

<a id="lapa-b0190"></a>

**Source:** p.16 · S7.SS2.SSS0.Px2

**Original:**

OGBench Cube (single) (Park et al., 2025; Zoabi et al., 2026).

**中文:**

OGBench Cube（单方块；Park 等，2025；Zoabi 等，2026）。

<a id="lapa-b0191"></a>

**Source:** p.16 · S7.SS2.SSS0.Px2.p1.1

**Original:**

A 6-DoF arm with a gripper moves one cube; 5-D actions (end-effector displacement, yaw, gripper); LeWM’s released dataset (10k noisy-expert episodes of 201 steps) and checkpoint. Success: the cube within 4 cm of its goal position (the environment’s own criterion). Non-trivial: the demonstrator moved the cube by more than 5 cm between start and goal (26–46% of the standard tasks are free successes otherwise). $G\in\{25,50,100,150\}$.

**中文:**

六自由度机械臂以夹爪移动一个方块；动作五维（末端位移、偏航、夹爪）；数据为 LeWM 发布的 1 万条带噪专家回合（每条 201 步），使用发布的检查点。 成功：方块距目标位置不超过 4 厘米，这是环境自身的标准。 非平凡条件：从起点到目标，示范者把方块移动了超过 5 厘米，否则标准任务中 26–46% 无需行动就会成功。 $G\in\{25,50,100,150\}$。

<a id="lapa-b0192"></a>

**Source:** p.16 · S7.SS2.SSS0.Px3

**Original:**

TwoRoom (Sobal et al., 2025; Terver et al., 2026).

**中文:**

TwoRoom（Sobal 等，2025；Terver 等，2026）。

<a id="lapa-b0193"></a>

**Source:** p.16 · S7.SS2.SSS0.Px3.p1.1

**Original:**

A point agent navigates between two rooms through a door; 2-D actions; LeWM’s released dataset (10k episodes of at most 101 steps) and checkpoint. Success: within 16 px of the goal. Non-trivial: the agent moved by more than 32 px. $G\in\{25,50,100\}$.

**中文:**

点状智能体穿门往返两个房间，动作二维；使用 LeWM 的发布数据（1 万个回合，每个至多 101 步）与检查点。 成功：与目标相距不超过 16 像素。 非平凡：智能体移动超过 32 像素。 $G\in\{25,50,100\}$。

<a id="lapa-b0194"></a>

**Source:** S7.SS3

**Original:**

7.3 Held-out domains

**中文:**

7.3 留出域

<a id="lapa-b0195"></a>

**Source:** p.16 · S7.SS3.p1.1

**Original:**

Both held-out domains were added after the method, all hyperparameters and the routing thresholds had been fixed on the development domains; every setting is reused unchanged. PointMaze was added last, after the Scene routing decisions were known. Its rendering was changed once, before any hierarchy or update was evaluated on it, because flat CEM solved none of the non-trivial tasks with the first world model (see below).

**中文:**

两个留出域均在开发域上的方法、所有超参数和路由门限确定后才加入；全部设置不变。 PointMaze 最后加入，当时已知道 Scene 的路由结果。 在运行任何层次结构或更新实验之前，我们改过一次 PointMaze 的渲染，因为第一个世界模型下的平坦 CEM 没能解出任何非平凡任务（详见下文）。

<a id="lapa-b0196"></a>

**Source:** S7.SS3.SSS0.Px1

**Original:**

OGBench Scene (Park et al., 2025).

**中文:**

OGBench Scene（Park 等，2025）。

<a id="lapa-b0197"></a>

**Source:** p.16 · S7.SS3.SSS0.Px1.p1.1

**Original:**

The arm of Cube in a scene with a cube, a drawer, a sliding window and two buttons that lock and unlock the drawer and the window. Long-horizon tasks require sequences of sub-tasks (e.g. unlock, open, place, close). Data. No pixel dataset with simulator states exists at LeWM’s resolution, so we generated one with the stack LeWM used for Cube: stable-worldmodel’s OGBench environment with OGBench’s Markov oracles in data-collection mode (a new random sub-task whenever the current one is done, episode-level Gaussian action noise with standard deviation drawn from $U(0,0.1)$), 5,000 episodes of 301 steps (1.5M frames) rendered natively at $224\times 224$ with the camera and settings of the evaluation environment. Success: the environment’s task-mode criterion with the full goal configuration of the goal frame (cube within 4 cm, both button states equal, drawer and window within 4 cm). Non-trivial: the cube, drawer or window moved by more than 5 cm, or a button toggled. $G\in\{25,50,100,150\}$.

**中文:**

机械臂与 Cube 相同，场景中有方块、抽屉、滑窗，以及控制抽屉与滑窗锁定和解锁的两个按钮。 长时任务要求串联子任务，如解锁、打开、放入、关闭。 数据。 LeWM 的分辨率下没有同时包含像素和模拟器状态的数据集，我们沿用其 Cube 的工具栈生成：stable-worldmodel 的 OGBench 环境、数据采集模式的 Markov oracle（完成一个子任务后随机换一个；每回合的高斯动作噪声标准差采自 $U(0,0.1)$）。共 5000 个 301 步回合（150 万帧），使用评估环境的相机与设置，以 $224\times 224$ 原生渲染。 成功采用环境任务模式的标准，并匹配目标帧完整配置：方块相距小于 4 厘米，两个按钮状态一致，抽屉与滑窗均在 4 厘米以内。 非平凡：方块、抽屉或窗移动超过 5 厘米，或有按钮发生切换。 $G\in\{25,50,100,150\}$。

<a id="lapa-b0198"></a>

**Source:** p.16 · S7.SS3.SSS0.Px2

**Original:**

OGBench PointMaze (medium) (Park et al., 2025; Toso et al., 2026).

**中文:**

OGBench PointMaze（中等；Park 等，2025；Toso 等，2026）。

<a id="lapa-b0199"></a>

**Source:** S7.SS3.SSS0.Px2.p1.1

**Original:**

A point agent in OGBench’s medium maze (an $8\times 8$ grid of 4$\times$4-unit cells with walls on the border; 26 free cells), seen from OGBench’s fixed top-down camera, with the agent drawn as a disc of radius 2.0 instead of 0.7 (rendering only; the physics is unchanged; see below); 2-D actions that displace the agent by $0.2\,a$ per step. Data. As for Scene, no pixel dataset with simulator states exists at LeWM’s resolution, so we generated one with OGBench’s own shortest-path oracle (the next cell centre on a breadth-first path to the goal, as in OGBench’s navigate datasets): from a uniformly drawn free cell, the agent repeatedly walks to a uniformly drawn point in another free cell; the action is the unit vector to the next waypoint plus Gaussian noise whose standard deviation is drawn per episode from $U(0.1,0.5)$. 2,000 episodes of 501 steps (1.0M frames), rendered at $224\times 224$ in OGBench’s pixel mode (no goal marker); the agent’s position is stored with every frame, and placing the agent there reproduces the frame exactly. Success: OGBench’s criterion for the point agent, within 1.0 of the goal position. Non-trivial: start and goal more than 1.25 apart. Executed actions. The environment does not clip actions, so every executed primitive action is clipped to the action space $[-1,1]$, and the low-level CEM rolls the world model out on the clipped actions. $G\in\{25,50,100,150\}$.

**中文:**

点状智能体在 OGBench 中型迷宫中移动（$8\times 8$ 网格，每格 4$\times$4 单位，边界有墙、26 个可通行单元）；用固定俯视相机拍摄，将智能体绘成半径 2.0 而非 0.7 的圆盘，仅改渲染、不改物理。二维动作每步使其位移 $0.2\,a$。 数据。 与 Scene 类似，LeWM 分辨率下没有附模拟器状态的像素数据集，故采用 OGBench 的最短路径 oracle 生成，朝广度优先路径的下一个格心移动，与其 navigate 数据集一致。智能体从均匀抽取的可通行格出发，反复向另一可通行格中均匀抽取的点移动；动作是指向下个路标的单位向量加高斯噪声，每回合从 $U(0.1,0.5)$ 抽取标准差。 共 2000 个 501 步的回合（约 100 万帧），以 $224\times 224$ 在 OGBench 像素模式下渲染，无目标标记；逐帧保存位置，把智能体放回该位置即可精确重现画面。 成功按 OGBench 点智能体标准，距目标位置不超过 1.0。 非平凡：起点和目标相距超过 1.25。 实际执行动作。 环境本身不裁剪动作，故在执行前将每个原始动作裁剪到动作空间 $[-1,1]$，低层 CEM 也用裁剪后的动作展开世界模型。 $G\in\{25,50,100,150\}$。

<a id="lapa-b0200"></a>

**Source:** S7.SS4

**Original:**

7.4 World models for the held-out domains

**中文:**

7.4 留出域的世界模型

<a id="lapa-b0201"></a>

**Source:** p.16 · S7.SS4.p1.1

**Original:**

We train LeWM with the official recipe (le-wm’s configuration files): ViT-tiny/14 at 224 pixels, frameskip 5, history 3, one prediction step, loss = next-embedding MSE $+\,0.09\cdot$SIGReg (Balestriero and LeCun, 2025) (17 knots, 1024 projections), AdamW with learning rate $5\cdot 10^{-5}$ and weight decay $10^{-3}$, warm-up and cosine decay, bf16, gradient clipping at 1. We split by episode, with the same seeded split as the evaluation, so the world model never sees a held-out episode. Both train for 60k steps on one GPU (batch 128). PointMaze’s frames differ only in the position of a small agent, and the exponential running statistics of the BatchNorm layers in LeWM’s two projection heads lag the changing encoder during training: for the first PointMaze model (see below), the next-embedding error on validation windows at 5k steps was 0.75 in evaluation mode against 0.022 with batch statistics, and for the final model the evaluation-mode error caught up with the training error only as the learning rate decayed (0.74 at 10k steps, 0.0019 at 60k). After training we therefore recompute these statistics over 38,400 training windows with the weights fixed (as in SWA’s BatchNorm update). For the final model the gap had already closed, and the recomputation changes the evaluation-mode error only slightly (from 0.0019 to 0.0018, against 0.0044 with batch statistics); the planner always runs the model in evaluation mode. Scene does not need this (its evaluation-mode and batch-statistics errors agree). The released LeWM checkpoints of the development domains were trained by their authors on random windows of all episodes, including the held-out episodes our evaluation tasks are drawn from; this holds for every planner we compare on them. The Scene and PointMaze models never see an evaluation episode.

**中文:**

采用官方配方（le-wm 配置）训练 LeWM：224 像素输入的 ViT-tiny/14、跳帧 5、历史 3 帧、预测一步；损失为下一嵌入均方误差 $+\,0.09\cdot$ SIGReg（Balestriero 和 LeCun，2025；17 个节点、1024 个投影）；AdamW 学习率 $5\cdot 10^{-5}$、权重衰减 $10^{-3}$、预热后余弦衰减、bf16、梯度裁剪为 1。 按回合采用与评估一致的固定种子划分，因此世界模型看不到留出回合。 两者都在单 GPU 上训练 6 万步，批大小 128。 PointMaze 的帧几乎只在小智能体的位置上不同；两个投影头的 BatchNorm 滑动统计量在训练时滞后于变化的编码器。最初模型在 5000 步时，验证窗口的下一嵌入误差在评估模式下为 0.75，而用批统计量为 0.022；最终模型也要等学习率下降，评估误差才追上训练误差（1 万步为 0.74，6 万步为 0.0019）。 因此训练完成后固定权重，在 38400 个训练窗口上重算这些统计量（类似 SWA 的 BatchNorm 更新）。 对最终模型，差距已消失，重算只让评估模式误差从 0.0019 变为 0.0018；使用批统计量则为 0.0044。规划器始终运行在评估模式。 Scene 无需这一步，其评估模式和批统计量误差一致。 开发域中公开的 LeWM 检查点由原作者在所有回合的随机窗口上训练，包含本研究评估任务所取自的留出回合；在这些域比较的所有规划器都一样。 Scene 与 PointMaze 的模型从未看过评估回合。

<a id="lapa-b0202"></a>

**Source:** p.17 · S7.SS4.SSS0.Px1

**Original:**

Rendering of the PointMaze agent.

**中文:**

PointMaze 智能体的渲染方式。

<a id="lapa-b0203"></a>

**Source:** p.17 · S7.SS4.SSS0.Px1.p1.1

**Original:**

Our first PointMaze world model used OGBench’s rendering unchanged, in which the agent covers about ten pixels of the $224\times 224$ frame. Its one-step predictions were accurate, but latent CEM could not use it: flat CEM solved none of the non-trivial tasks at $G{=}25$ or $G{=}50$, on training tasks as on held-out ones. The squared latent distance between two frames was already close to its value for unrelated frames ($2\times 192\approx 384$ for SIGReg’s isotropic embeddings (Klindt et al., 2026)) when the agent had moved by less than a quarter of a cell, so the CEM objective carried no information about the direction to a goal. Before evaluating any planner, we therefore changed only the rendering (every hierarchy relies on the same latent distance (Wang et al., 2026b)), choosing among three render-only variants with a pilot on training data: 300 episodes per variant with identical trajectories, a LeWM trained for 15k steps with BatchNorm recalibration, and two world-model checks, the latent distance as a function of the distance between agent positions and flat CEM on 20 non-trivial training tasks per goal offset (Table 3). Drawing the agent larger and following it with an agent-centred camera over OGBench’s position-coded floor both make the latent distance grow smoothly over about half a cell and make short tasks solvable; we kept OGBench’s fixed view with the larger agent, which solved slightly more tasks, keeps the observation of the standard benchmark, and compresses to a third of the size. The study then used a new dataset and world model with this rendering (above) and every setting unchanged.

**中文:**

首个 PointMaze 世界模型原样使用 OGBench 渲染，在 $224\times 224$ 的帧中智能体只占约十个像素。 单步预测虽准确，潜空间 CEM 却不能利用它：无论训练题还是留出题，平坦 CEM 在 $G{=}25$ 或 $G{=}50$ 下都没有解出非平凡任务。 智能体移动不到四分之一格，两帧之间的潜空间平方距离便接近无关帧的距离（SIGReg 各向同性嵌入为 $2\times 192\approx 384$；Klindt 等，2026），导致 CEM 目标无法提供朝向终点的信息。 因此在评估各规划器之前，我们只改渲染（所有层次结构依赖同一潜空间距离；Wang 等，2026b）。在训练数据上比较三种纯渲染变体：每种用 300 个相同轨迹的回合，训练 LeWM 1.5 万步并重校 BatchNorm，检查潜空间距离与位置距离的关系，以及每种目标时距 20 个非平凡训练任务上的平坦 CEM（表 3）。 把智能体画大，或用以智能体为中心的相机跟随它、地面保留 OGBench 的位置编码，两种方案都能让潜空间距离在约半格内平滑增长，并使短任务可解；我们选固定视角加大智能体，因为它能多解少量任务、保持标准基准的观测形式，压缩后数据仅为另一方案的三分之一。 之后为该渲染重新生成数据集并训练世界模型（见上文），保留所有设置。

<a id="lapa-b0204"></a>

**Source:** p.17 · S7.T3

**Original:**

Table 3: PointMaze rendering pilot (training data only): next-embedding error on validation windows (evaluation mode, after BatchNorm recalibration), mean squared latent distance between frames whose agent positions are $d$ apart (unrelated frames: $\approx 384$), and flat CEM success on 20 non-trivial training tasks per goal offset.

**中文:**

表 3：PointMaze 的渲染预实验（仅训练数据）。列出验证窗口的下一嵌入误差（BatchNorm 重校准后，评估模式）、智能体位置相距 $d$ 的帧之间的潜空间均方距离（无关帧为 $\approx 384$），以及每种目标时距 20 个非平凡训练任务上的平坦 CEM 成功率。

<a id="lapa-b0205"></a>

**Source:** S7.T3

**Original:**

|  |  | latent dist. | latent dist. | flat success | flat success |
| --- | --- | --- | --- | --- | --- |
| Rendering | error | $d<0.94$ | $1.7{\leq}d{<}2.8$ | $G{=}25$ | $G{=}50$ |
| OGBench (radius 0.7) | 0.0051 | 323 | 326 | 0% | 0% |
| Larger agent (radius 2.0) | 0.0038 | 142 | 376 | 40% | 15% |
| Agent-centred camera | 0.0023 | 105 | 402 | 35% | 10% |

**中文:**

|  |  | 潜空间距离 | 潜空间距离 | 平坦模型成功率 | 平坦模型成功率 |
| --- | --- | --- | --- | --- | --- |
| 渲染方案 | 误差 | $d<0.94$ | $1.7{\leq}d{<}2.8$ | $G{=}25$ | $G{=}50$ |
| OGBench（半径 0.7） | 0.0051 | 323 | 326 | 0% | 0% |
| 放大智能体（半径 2.0） | 0.0038 | 142 | 376 | 40% | 15% |
| 以智能体为中心的相机 | 0.0023 | 105 | 402 | 35% | 10% |

<a id="lapa-b0206"></a>

**Source:** S7.SS5

**Original:**

7.5 LIBERO-Goal: a negative result

**中文:**

7.5 LIBERO-Goal：一个负结果

<a id="lapa-b0207"></a>

**Source:** p.17 · S7.SS5.p1.1

**Original:**

We also built LIBERO-Goal (Liu et al., 2023) (a Franka arm in one kitchen with ten tasks and 50 human demonstrations each): the demonstrations re-rendered at $224\times 224$ from their recorded simulator states, plus two noisy closed-loop replays per demonstration (1,500 episodes, 191k frames), a split by demonstration, and LeWM trained with the same recipe for 30k steps. With this world model, latent CEM is too weak for LIBERO’s contact-rich, 7-D control: flat CEM solves 10.0% of the non-trivial tasks at $G{=}25$, 2.0% at $G{=}50$ and 0.4% at $G{=}100$, even with the low-level CEM rolling the model out on the executed (clipped, binary-gripper) actions, and the HWM-style hierarchy and every variant of it solve 0–0.4% at $G{=}100$. In round-0 practice, 93–94% of the hierarchy’s subgoal segments reach their subgoal, every miss is a model error (competence share 0% for all three high-level seeds), and LAPA updates only the low level; but adapting the low level on 400 practice episodes does not raise success (practice tasks at $G{=}50$: 33.9% before, 33.0% after). A substantially better low-level model is a prerequisite for evaluating hierarchies on LIBERO, so we do not report method comparisons there.

**中文:**

我们还构建了 LIBERO-Goal（Liu 等，2023）：一台 Franka 在厨房中做十项任务，每项 50 条人工示范。依据已记录的模拟器状态，将示范重新渲染为 $224\times 224$，每条示范再做两次带噪闭环重放（1500 回合、19.1 万帧）。按示范划分，采用同样配方训练 LeWM 3 万步。 对于 LIBERO 接触密集的七维控制，这个世界模型配合潜空间 CEM 仍太弱：即使低层 CEM 按实际执行的动作（裁剪、二值夹爪）展开，在 $G{=}25$、$G{=}50$、$G{=}100$ 的非平凡任务上，平坦 CEM 也分别只有 10.0%、2.0%、0.4%；在 $G{=}100$ 下，HWM 式结构及其所有变体都只有 0–0.4%。 第 0 轮练习时，93–94% 的子目标片段达到了子目标，所有失手都归为模型误差（三个高层种子的能力型占比均为 0%），LAPA 因而只改低层；但 400 个练习回合的低层适配并未提高成功率（$G{=}50$ 下练习任务从 33.9% 变为 33.0%）。 要在 LIBERO 上评估层次模型，必须先有明显更好的低层模型，因此这里不报告方法间比较。

## 8 典型回合与机制

<a id="lapa-b0208"></a>

**Source:** S8

**Original:**

8 Typical Episodes and Mechanisms

**中文:**

8 典型回合与机制

<a id="lapa-b0209"></a>

**Source:** p.18 · S8.p1.1

**Original:**

Figs. 7–9 show typical held-out tasks on which LAPA, after one round of practice, succeeds and every other planner fails, in every LeWM domain and on FourRoom and AntMaze with the released H-JEPA. Figs. 10 and 11 visualize attribution. The PointMaze, Push-T and TwoRoom episodes are logged evaluation episodes, replayed from their logged actions; the Cube, Scene, FourRoom and AntMaze episodes are re-runs of the same tasks with the same models, seeds and settings, recorded for these figures. Subgoals and predicted landings are latent vectors and are drawn at their nearest frame: on PointMaze, the agent position whose rendered frame has the nearest latent; on Push-T and Cube, the nearest offline training frame.

**中文:**

图 7–9 展示典型留出题：每个 LeWM 域，以及 FourRoom、AntMaze 上的已发布 H-JEPA，都有 LAPA 一轮练习后成功而其余规划器全失败的实例。 图 10、11 展示归因。 PointMaze、Push-T、TwoRoom 使用已有评估日志并重放记录的动作；Cube、Scene、FourRoom、AntMaze 则为制图，用相同模型、种子和设置重跑同一题。 子目标与预测落点是隐向量，图上用最近帧表示：PointMaze 取渲染后隐状态最近的智能体位置；Push-T、Cube 取最近的离线训练帧。

<a id="lapa-b0210"></a>

**Source:** p.18 · S8.F7

![LAPA 图 7](../../web/public/papers/lapa/assets/fig7.png)

**Original:**

Figure 7: Typical held-out tasks ($G=150$). Top, PointMaze: (a) the offline hierarchy’s subgoals (open circles) often lie about a cell from where its agent lands (filled dots), and it does not reach the goal; (b) LAPA plans with $\Phi$’s prediction of each landing (open circles), lands within a unit of where it planned and reaches the goal in six segments; (c) the other planners stay near the start. Bottom, Push-T: LAPA pushes the block into its goal pose in four segments, whereas the offline hierarchy never moves it and the other planners fail too.

**中文:**

图 7：典型留出任务（$G=150$）。 上，PointMaze：(a) 离线层次模型的子目标（空心圆）往往与实际落点（实心点）相隔约一格，未到终点；(b) LAPA 用 $\Phi$ 预测各段落点（空心圆），实际与计划相差不到一个单位，六段到达目标；(c) 其余规划器停在起点附近。 下，Push-T：LAPA 在四段内把方块推到目标位姿，离线层次模型没推动方块，其他规划器也未成功。

<a id="lapa-b0211"></a>

**Source:** p.19 · S8.F8

![LAPA 图 8](../../web/public/papers/lapa/assets/fig8.png)

**Original:**

Figure 8: Typical held-out navigation tasks. Top, TwoRoom ($G=100$): LAPA leaves the start room through the door and reaches the goal; the other planners stay in the start room. Middle, FourRoom with three rooms and a closed door (released H-JEPA): LAPA takes the detour through three doors and reaches the goal; the offline planner and $\Phi$ from demonstrations stay in the start room. Bottom, AntMaze (released H-JEPA): with its low level adapted on its own practice, LAPA walks the ant along the corridor and up to the goal; the offline planner and the planners trained on demonstrations stay near the start.

**中文:**

图 8：典型留出导航任务。 上，TwoRoom（$G=100$）：LAPA 穿门离开起点房并抵达目标，其余规划器都留在起点房。 中，FourRoom 的三房间关门任务（发布的 H-JEPA）：LAPA 绕行穿过三道门抵达目标，离线规划器和示范训练的 $\Phi$ 都留在起点房。 下，AntMaze（发布的 H-JEPA）：基于自身练习适配低层后，LAPA 引导蚂蚁沿走廊到达目标；离线和示范训练的规划器留在起点附近。

<a id="lapa-b0212"></a>

**Source:** p.20 · S8.F9

![LAPA 图 9](../../web/public/papers/lapa/assets/fig9.png)

**Original:**

Figure 9: Typical held-out manipulation tasks ($G=150$). Cube: LAPA moves the cube to its goal position in two segments. Scene: the goal differs from the start only in the state of one button, and LAPA presses it in four segments. The offline hierarchy and the other planners fail on both tasks.

**中文:**

图 9：典型留出操作任务（$G=150$）。 Cube：LAPA 用两个片段将方块移到目标位置。 Scene：目标与起点只相差一个按钮的状态，LAPA 在四段内按下它。 离线层次模型和其余规划器在两项任务上都失败。

<a id="lapa-b0213"></a>

**Source:** p.20 · S8.F10

![LAPA 图 10](../../web/public/papers/lapa/assets/fig10.png)

**Original:**

Figure 10: Attribution at a glance. Every failed segment of round-0 practice (three high-level seeds) as a point: planned miss $p$ against model error $e$. Below the diagonal the plan already misses the subgoal (competence, blue); above it the model mispredicts the landing (dynamics, orange). The shares decide which level LAPA updates (above each panel).

**中文:**

图 10：失败归因总览。 第 0 轮实践（三个高层种子）中的每个失败片段用一个点表示，横纵量为计划偏差 $p$ 与模型误差 $e$。 对角线下方表示计划本就追不上子目标（能力型，蓝色），上方表示模型对落点判断有误（动力学型，橙色）。 这两类所占份额决定 LAPA 更新哪一层（标在各面板上方）。

<a id="lapa-b0214"></a>

**Source:** p.21 · S8.F11

![LAPA 图 11](../../web/public/papers/lapa/assets/fig11.png)

**Original:**

Figure 11: One failed segment of each class (offline hierarchy, the tasks of Fig. 6): segment start; subgoal and the low-level model’s predicted landing (nearest training frames, at squared latent distance $d$); actual landing. (a) Push-T, competence: by its own model the plan misses the subgoal ($p=76>e=14$). (b) Cube, dynamics: the predicted landing holds the cube in the gripper, but the cube stays on the table ($e=210>p=166$).

**中文:**

图 11：两类各选一个失败片段（离线层次模型，图 6 的任务）：依次为片段起点、子目标与低层预计落点（用训练集中最近的帧表示，潜空间平方距离为 $d$）、实际落点。 (a) Push-T，能力型：按低层自身模型，计划已无法达到子目标（$p=76>e=14$）。 (b) Cube，动力学型：预报夹爪抓着方块，实际方块仍在桌上（$e=210>p=166$）。

## 9 补充相关工作

<a id="lapa-b0215"></a>

**Source:** S9

**Original:**

9 Extended Related Work

**中文:**

9 补充相关工作

<a id="lapa-b0216"></a>

**Source:** p.21 · S9.SS0.SSS0.Px1

**Original:**

Where the competence gap comes from.

**中文:**

能力缺口从何而来？

<a id="lapa-b0217"></a>

**Source:** p.21 · S9.SS0.SSS0.Px1.p1.1

**Original:**

A hierarchical planner composes two learned objects: a model of where macro-actions lead and a controller that pursues the resulting subgoals. Whenever the first is learned from someone else’s behaviour, the composition inherits a mismatch. In hierarchical RL this is the non-stationarity of the worker as seen by the manager (Nachum et al., 2018; Levy et al., 2019), handled by relabelling transitions with what the worker achieved; in offline goal-conditioned RL, subgoal selection is regularised toward states the data reaches within $k$ steps (Park et al., 2023); in hierarchical policies with generative subgoal models, the subgoal generator is trained on demonstrations while the low-level policy is trained separately (Black et al., 2024; Du et al., 2023), and our attribution applies to them whenever the low level exposes a prediction of its own outcome. Our setting isolates the mismatch cleanly: both levels are frozen pretrained models, so the gap is measurable segment by segment, and the low level is an optimiser whose own prediction of its outcome is available for free.

**中文:**

层次规划器组合了两个学习对象：预测宏动作通向何处的模型，以及负责追踪这些子目标的控制器。 只要前者从别人的行为学习，这一组合就带有错配。 在层次 RL 中，这是管理者眼中执行者的非平稳性（Nachum 等，2018；Levy 等，2019），可用执行者实际达到的结果重标转移；离线目标条件 RL 让子目标选择倾向数据中 $k$ 步内可到达的状态（Park 等，2023）；生成式子目标模型的层次策略在示范上训练子目标生成器、独立训练低层策略（Black 等，2024；Du 等，2023）。只要低层可预报自身后果，本文的归因同样适用。 本文设置把错配清晰隔离出来：两层原本都是冻结的预训练模型，故缺口可逐段测量；低层本身是优化器，自己的结果预报无需额外计算。

<a id="lapa-b0218"></a>

**Source:** p.21 · S9.SS0.SSS0.Px2

**Original:**

Reachability estimates versus landing models.

**中文:**

可达性估计与落点模型。

<a id="lapa-b0219"></a>

**Source:** p.21 · S9.SS0.SSS0.Px2.p1.1

**Original:**

SoRB and LEAP (Eysenbach et al., 2019; Nasiriany et al., 2019) plan over subgoals whose reachability is scored by the agent’s goal-conditioned value function, HRAC (Zhang et al., 2020) restricts subgoals to a learned $k$-step adjacency region, and SURVEYOR (Ahmad et al., 2026) calibrates a tolerance for reusing latent plans. All of these keep the assumption that a subgoal, if chosen, is reached, and only restrict which subgoals may be chosen. Proposition 3 shows why this is weaker than predicting where the agent lands when the shortfall is systematic: a restriction can only shrink the set of commands, while a landing model can exploit the shortfall by commanding beyond the goal. Our miss-penalty baseline $\kappa$ is the planning analogue of these restrictions.

**中文:**

SoRB 与 LEAP（Eysenbach 等，2019；Nasiriany 等，2019）使用智能体的目标条件价值函数给子目标可达性打分；HRAC（Zhang 等，2020）将子目标限制在学到的 $k$ 步邻接区域；SURVEYOR（Ahmad 等，2026）校准容差以复用潜在计划。 它们都保留“一旦选中子目标就能到达”的假设，仅限制哪些子目标可被选中。 命题 3 说明，当欠达是系统性的，这比预测落点弱：约束只能缩小命令集合，而落点模型可瞄准目标之外，反而利用欠达。 我们的偏差惩罚基线 $\kappa$ 是这些约束在规划中的对应形式。

<a id="lapa-b0220"></a>

**Source:** p.21 · S9.SS0.SSS0.Px3

**Original:**

Model learning on the agent’s own distribution.

**中文:**

在智能体自身分布上学习模型。

<a id="lapa-b0221"></a>

**Source:** p.21 · S9.SS0.SSS0.Px3.p1.1

**Original:**

The value of training models on the states the current policy visits is classical in model-based RL (Ross and Bagnell, 2012; Talvitie, 2017; Janner et al., 2019) and in imitation (Ross et al., 2011); objective mismatch (Lambert et al., 2020) and model exploitation by planners (Chua et al., 2018) explain why offline models fail under optimisation. Our low-level adaptation and its DAgger matrices reproduce these effects for a JEPA (Chen et al., 2025; Balestriero and LeCun, 2026) world model under latent MPC; the new element is that the same logic applies one level up, where the “model” is the high level’s belief about the agent’s own controller, and that attribution tells which of the two models a given failure implicates.

**中文:**

在当前策略访问的状态上训练模型，是基于模型的强化学习（Ross 和 Bagnell，2012；Talvitie，2017；Janner 等，2019）和模仿学习（Ross 等，2011）的经典思想；目标错配（Lambert 等，2020）及规划器利用模型误差（Chua 等，2018）解释了离线模型为何在优化下失效。 我们的低层适配及 DAgger 矩阵在潜空间 MPC 下的 JEPA 世界模型上重现了这些效应（Chen 等，2025；Balestriero 和 LeCun，2026）。新意是相同道理也适用于上一层：这里的“模型”是高层对自身控制器的认知，而归因指出一次失败主要涉及哪个模型。

<a id="lapa-b0222"></a>

**Source:** p.21 · S9.SS0.SSS0.Px4

**Original:**

Test-time and real-world adaptation of latent world models.

**中文:**

潜空间世界模型的测试时与真实世界适配。

<a id="lapa-b0223"></a>

**Source:** p.21 · S9.SS0.SSS0.Px4.p1.1

**Original:**

AdaJEPA (Wang et al., 2026a) adapts a flat JEPA (Huang et al., 2026; Feng et al., 2026) world model at test time from observed transitions; SimDist (Levy et al., 2026) pretrains latent dynamics in simulation and fine-tunes them on real data. Both adapt the dynamics; in our terms they address dynamics failures only. Reward-based world models such as Dreamer and TD-MPC (Hafner et al., 2023; Hansen et al., 2022) learn on-policy from rewards, which is not our setting. On Push-T and TwoRoom, adapting the dynamics alone leaves most of the long-horizon gain on the table (Table 2), because competence failures remain and even increase as the model improves (Fig. 4a).

**中文:**

AdaJEPA（Wang 等，2026a）从测试时观测到的转移中适配平坦 JEPA 世界模型（Huang 等，2026；Feng 等，2026）；SimDist（Levy 等，2026）在仿真中预训练潜在动力学并在真实数据上微调。 两者均适配动力学，用本文术语说，只针对动力学型失败。 Dreamer 和 TD-MPC 等基于奖励的世界模型（Hafner 等，2023；Hansen 等，2022）用奖励在策略上学习，不属本文设置。 在 Push-T 和 TwoRoom，仅适配动力学会错过大部分长程收益（表 2），因为能力型失败仍在，甚至会随模型改善而增加（图 4a）。

<a id="lapa-b0224"></a>

**Source:** p.22 · S9.SS0.SSS0.Px5

**Original:**

Robustness evaluations of offline robot learning.

**中文:**

离线机器人学习的鲁棒性评估。

<a id="lapa-b0225"></a>

**Source:** p.22 · S9.SS0.SSS0.Px5.p1.1

**Original:**

LIBERO-PRO and LIBERO-Plus (Zhou et al., 2025b; Fei et al., 2025) perturb objects, initial states, instructions, camera viewpoints, lighting and backgrounds, and report that policies scoring above 90% on LIBERO (Liu et al., 2023) collapse under modest perturbations. These results and ours share a lesson: what is learned from demonstrations describes the demonstrations. Agent-in-the-loop practice is one way to learn what the deployed system will actually do.

**中文:**

LIBERO-PRO 和 LIBERO-Plus（Zhou 等，2025b；Fei 等，2025）扰动物体、初态、指令、视角、光照和背景，报告在 LIBERO（Liu 等，2023）得分超 90% 的策略在温和扰动下也会崩溃。 其结论与本文有共同点：从示范中学到的首先是对示范的描述。 让智能体参与闭环练习，是学习部署系统实际行为的一条途径。

## 10 证明

<a id="lapa-b0226"></a>

**Source:** S10

**Original:**

10 Proofs

**中文:**

10 证明

<a id="lapa-b0227"></a>

**Source:** p.22 · S10.p1.1

**Original:**

Throughout, latents evolve under a segment-level transition kernel $\mathcal{T}(z^{\prime}\mid z,a_{1:T})$ on $\mathcal{Z}$. Treating the latent process as Markov at segment boundaries is an idealisation (the encoder sees a single frame), which the planners themselves make. The low-level controller is a (possibly randomised) map $\pi_{L}(\mathrm{d}a_{1:T}\mid z,\hat{z})$ that may depend on the offline dataset $\mathcal{D}$ (e.g. through a world model trained on $\mathcal{D}$) and on its own random seed, but not on $\mathcal{T}$ directly.

**中文:**

下文统一假定隐状态在 $\mathcal{Z}$ 上按片段级转移核 $\mathcal{T}(z^{\prime}\mid z,a_{1:T})$ 演化。 编码器只看单帧，因此把片段边界上的隐状态过程视为马尔可夫过程是一项理想化假设，规划器本身也采用这一假设。 低层控制器是可随机化的映射 $\pi_{L}(\mathrm{d}a_{1:T}\mid z,\hat{z})$；它可以依赖离线数据 $\mathcal{D}$（例如，通过用 $\mathcal{D}$ 训练的世界模型）和自身随机种子，但不直接依赖 $\mathcal{T}$。

<a id="lapa-b0228"></a>

**Source:** S10.SS1

**Original:**

10.1 Proposition 1 (non-identifiability)

**中文:**

10.1 命题 1（不可辨识性）

<a id="lapa-b0229"></a>

**Source:** S10.SS1.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0230"></a>

**Source:** S10.SS1.p1.1

**Original:**

Construction. Let $d_{\mathcal{D}}$ be the distribution of segment-level state-action pairs $(z,a_{1:T})$ in the offline data, generated by a start distribution $\rho_{0}$, a demonstrator $\pi_{D}$ and dynamics $\mathcal{T}_{1}$, and let $S=\operatorname{supp}d_{\mathcal{D}}$. By assumption there is a command $(z_{0},\hat{z}_{0})$ from which the controller leaves $S$ with positive probability: the set $A=\{a:(z_{0},a)\notin S\}$ of action segments that leave the support (open, since $S$ is closed) has

**中文:**

构造。 令 $d_{\mathcal{D}}$ 为离线数据中片段级状态—动作对 $(z,a_{1:T})$ 的分布，它由初始分布 $\rho_{0}$、示范者 $\pi_{D}$ 与动力学 $\mathcal{T}_{1}$ 产生；令 $S=\operatorname{supp}d_{\mathcal{D}}$。 由假设，存在命令 $(z_{0},\hat{z}_{0})$，使控制器以正概率离开 $S$；越出支持集的动作片段集合 $A=\{a:(z_{0},a)\notin S\}$（由于 $S$ 闭，故该集合开）满足：

<a id="lapa-b0231"></a>

**Source:** S10.E1 · (10.1)

**Original:**

$$
q:=\pi_{L}(A\mid z_{0},\hat{z}_{0})>0.
$$

**中文:**

$$
q:=\pi_{L}(A\mid z_{0},\hat{z}_{0})>0.
$$

<a id="lapa-b0232"></a>

**Source:** S10.SS1.p1.2

**Original:**

Pick any $v\in\mathbb{R}^{d}$, $v\neq 0$, such that the shifted kernel stays in $\mathcal{Z}$ (e.g. $\mathcal{Z}=\mathbb{R}^{d}$), and define $\mathcal{T}_{2}$ by moving every landing by $v$ off the support:

**中文:**

任选 $v\in\mathbb{R}^{d}$、$v\neq 0$，使平移后的核仍位于 $\mathcal{Z}$ 中（例如 $\mathcal{Z}=\mathbb{R}^{d}$）。定义 $\mathcal{T}_{2}$：在支持集外把每个落点平移 $v$：

<a id="lapa-b0233"></a>

**Source:** S10.E2 · (10.2)

**Original:**

$$
\mathcal{T}_{2}(\cdot\mid z,a)=\begin{cases}\mathcal{T}_{1}(\cdot-v\mid z,a),&(z,a)\notin S,\\[2.0pt]
\mathcal{T}_{1}(\cdot\mid z,a),&(z,a)\in S.\end{cases}
$$

**中文:**

$$
\mathcal{T}_{2}(\cdot\mid z,a)=\begin{cases}\mathcal{T}_{1}(\cdot-v\mid z,a),&(z,a)\notin S,\\[2.0pt]
\mathcal{T}_{1}(\cdot\mid z,a),&(z,a)\in S.\end{cases}
$$

<a id="lapa-b0234"></a>

**Source:** p.22 · S10.SS1.p2.1

**Original:**

(i) The data distribution is unchanged. A trajectory of the demonstrator visits $S$ almost surely, and on $S$ the two kernels coincide. By induction over segments, the joint law of every trajectory, and therefore of $\mathcal{D}$, is the same under $\mathcal{T}_{1}$ and $\mathcal{T}_{2}$. In particular $\pi_{L}$, which is a function of $\mathcal{D}$ and of an independent seed, has the same law in both environments, and so has any estimator $\hat{\varphi}=\hat{\varphi}(\mathcal{D})$.

**中文:**

（i）数据分布不变。 示范者轨迹几乎必然访问 $S$，而两核在 $S$ 上一致。 按片段归纳可知，每条轨迹的联合分布，从而 $\mathcal{D}$ 的分布，在 $\mathcal{T}_{1}$ 和 $\mathcal{T}_{2}$ 下完全相同。 特别地，$\pi_{L}$ 只依赖 $\mathcal{D}$ 与一个独立种子，因此在两个环境下同分布，任意估计量 $\hat{\varphi}=\hat{\varphi}(\mathcal{D})$ 亦然。

<a id="lapa-b0235"></a>

**Source:** S10.SS1.p3.1

**Original:**

(ii) The landing differs. Let $\varphi_{i}$ be the mean of the landing kernel (1) under $\mathcal{T}_{i}$. The two kernels coincide for $a\notin A$, and for $a\in A$ the kernel $\mathcal{T}_{2}$ is $\mathcal{T}_{1}$ moved by $v$. Hence

**中文:**

（ii）落点不同。 令 $\varphi_{i}$ 为 $\mathcal{T}_{i}$ 下落点核（1）的均值。 两核在 $a\notin A$ 上一致；对 $a\in A$，核 $\mathcal{T}_{2}$ 是将 $\mathcal{T}_{1}$ 平移 $v$ 所得。 因此：

<a id="lapa-b0236"></a>

**Source:** S10.EGx2 · (10.3)

**Original:**

$$
\begin{gathered}\varphi_{2}(z_{0},\hat{z}_{0})-\varphi_{1}(z_{0},\hat{z}_{0}) =\int\Big(\int z^{\prime}\,\mathcal{T}_{2}(\mathrm{d}z^{\prime}\mid z_{0},a)-\int z^{\prime}\,\mathcal{T}_{1}(\mathrm{d}z^{\prime}\mid z_{0},a)\Big)\,\pi_{L}(\mathrm{d}a\mid z_{0},\hat{z}_{0}) \\ =\int_{A}\Big(\int(y+v)\,\mathcal{T}_{1}(\mathrm{d}y\mid z_{0},a)-\int y\,\mathcal{T}_{1}(\mathrm{d}y\mid z_{0},a)\Big)\,\pi_{L}(\mathrm{d}a\mid z_{0},\hat{z}_{0}) \\ =v\;\pi_{L}(A\mid z_{0},\hat{z}_{0}) \\ =q\,v\;\neq\;0.\end{gathered}
$$

**中文:**

$$
\begin{gathered}\varphi_{2}(z_{0},\hat{z}_{0})-\varphi_{1}(z_{0},\hat{z}_{0}) =\int\Big(\int z^{\prime}\,\mathcal{T}_{2}(\mathrm{d}z^{\prime}\mid z_{0},a)-\int z^{\prime}\,\mathcal{T}_{1}(\mathrm{d}z^{\prime}\mid z_{0},a)\Big)\,\pi_{L}(\mathrm{d}a\mid z_{0},\hat{z}_{0}) \\ =\int_{A}\Big(\int(y+v)\,\mathcal{T}_{1}(\mathrm{d}y\mid z_{0},a)-\int y\,\mathcal{T}_{1}(\mathrm{d}y\mid z_{0},a)\Big)\,\pi_{L}(\mathrm{d}a\mid z_{0},\hat{z}_{0}) \\ =v\;\pi_{L}(A\mid z_{0},\hat{z}_{0}) \\ =q\,v\;\neq\;0.\end{gathered}
$$

<a id="lapa-b0237"></a>

**Source:** S10.SS1.p4.1

**Original:**

(iii) Two-point bound. Fix a dataset, and with it $\pi_{L}$, the command and the two landing means. Because $\hat{\varphi}$ has the same law under both environments, both expectations can be taken under one law $\mathbb{E}$, and the triangle inequality gives

**中文:**

（iii）两点界。 固定数据集，也就固定了 $\pi_{L}$、命令和两个落点均值。 因为 $\hat{\varphi}$ 在两环境下同分布，两个期望都可在同一分布 $\mathbb{E}$ 下计算。由三角不等式：

<a id="lapa-b0238"></a>

**Source:** S10.EGx3 · (10.4)

**Original:**

$$
\begin{gathered}\mathbb{E}_{1}\lVert\hat{\varphi}-\varphi_{1}\rVert+\mathbb{E}_{2}\lVert\hat{\varphi}-\varphi_{2}\rVert =\mathbb{E}\big[\lVert\hat{\varphi}-\varphi_{1}\rVert+\lVert\hat{\varphi}-\varphi_{2}\rVert\big] \\ \geq\lVert\varphi_{1}-\varphi_{2}\rVert.\end{gathered}
$$

**中文:**

$$
\begin{gathered}\mathbb{E}_{1}\lVert\hat{\varphi}-\varphi_{1}\rVert+\mathbb{E}_{2}\lVert\hat{\varphi}-\varphi_{2}\rVert =\mathbb{E}\big[\lVert\hat{\varphi}-\varphi_{1}\rVert+\lVert\hat{\varphi}-\varphi_{2}\rVert\big] \\ \geq\lVert\varphi_{1}-\varphi_{2}\rVert.\end{gathered}
$$

<a id="lapa-b0239"></a>

**Source:** p.23 · S10.SS1.p4.2

**Original:**

The larger of the two terms on the left is therefore at least $\tfrac{1}{2}\lVert\varphi_{1}-\varphi_{2}\rVert$ (Tsybakov, 2009). The inequality holds for every dataset for which the support condition holds, and therefore also in expectation over $\mathcal{D}$, whose law is the same in both environments. ∎

**中文:**

因此左侧两项中的较大者至少为 $\tfrac{1}{2}\lVert\varphi_{1}-\varphi_{2}\rVert$（Tsybakov，2009）。 这个不等式对每个满足支持集条件的数据集都成立，故对 $\mathcal{D}$ 取期望后仍成立；该数据集在两环境中同分布。证毕。

<a id="lapa-b0240"></a>

**Source:** Thmremark1

**Original:**

Remark 1 (Scope).

**中文:**

注 1（适用范围）。

<a id="lapa-b0241"></a>

**Source:** p.23 · Thmremark1.p1.1

**Original:**

The support condition is an assumption on distributions. That the action segments a planner returns differ from every recorded demonstration does not establish it: a demonstrator with full-support noise covers them in principle, and the obstacle is then the finite sample and the shift between the data and the controller’s distribution, not identifiability. Our low-level DAgger matrices (Fig. 4c, App. 14.6) quantify that shift: on Cube the model’s 25-step error on the agent’s segments is $29\times$ its error on demonstrator segments, which shows that the demonstrations carry little mass where the agent acts, not that they carry none. The proposition also leaves $\mathcal{T}$ unrestricted outside $S$; under structural assumptions on the dynamics (a parametric or smooth class, say), offline data may identify $\varphi$. In short, the result rules out a general offline guarantee, not offline estimation in every case. Running the controller inside the offline low-level model gives an imagined landing $\hat{z}^{\mathrm{term}}$ without interaction. Its distance to the command is the planned miss $p$, a function of $\mathcal{D}$ that the proposition does not concern; its distance to the real landing is the model error $e$ on the controller’s own segments, which is the part the proposition concerns and which only execution measures. A landing model fit on imagined landings therefore captures the planned part of the gap and inherits the low level’s error, which dominates on Cube and Scene (Table 5); App. 17.3 tests this on landings predicted from practice states and commands.

**中文:**

支持集条件是对分布的假设。 规划器选的动作片段不同于每一条已记录示范，不足以证明该条件：若示范者噪声有全支持，原则上仍覆盖这些动作；此时障碍是有限样本及控制器和示范数据的分布偏移，而非不可辨识性。 低层 DAgger 矩阵（图 4c，附录 14.6）量化了这种偏移：Cube 中模型在智能体片段上的 25 步误差是示范片段误差的 $29\times$，说明示范分布在智能体行动区域的概率质量很小，并非严格为零。 命题也不限制支持集 $S$ 之外的动力学 $\mathcal{T}$；若对动力学施加参数族或光滑性等结构假设，离线数据可能辨识 $\varphi$。 简言之，结论排除一般性的离线保证，而非断言任何情形下都不能离线估计。 在离线低层模型内运行控制器，无需实际交互即可得到想象落点 $\hat{z}^{\mathrm{term}}$。 该点到命令的距离对应计划偏差 $p$，是 $\mathcal{D}$ 的函数，并非命题所讨论的对象；它与实际落点的偏差则是控制器自身片段上的模型误差 $e$，这才是命题涉及且只能通过执行测得的量。 因此，在想象落点上拟合的模型能捕获缺口中可由计划预见的部分，也会继承低层误差；在 Cube 和 Scene，后者占主导（表 5）。附录 17.3 用实践中的起点和命令所对应的预测落点检验此点。

<a id="lapa-b0242"></a>

**Source:** p.23 · Thmremark1.p2.1

**Original:**

Agent practice needs neither condition: for a fixed controller it samples $(z,\hat{z},z^{\mathrm{real}})$ from $P_{L}$ itself, so the least-squares regression of $z^{\mathrm{real}}$ on the executed pairs $(z,\hat{z})$ is a consistent estimator of $\varphi$ on the distribution of commands the planner issues. Pseudo-labels and a controller that changes between rounds alter the regression target; App. 10.5 and 10.6 quantify by how much.

**中文:**

智能体自行实践不需要上述两个条件：固定控制器时，$(z,\hat{z},z^{\mathrm{real}})$ 直接采自 $P_{L}$；因此在实际执行的输入对 $(z,\hat{z})$ 上以 $z^{\mathrm{real}}$ 为目标做最小二乘回归，可在规划器命令分布上得到 $\varphi$ 的一致估计。 伪标签以及轮次间控制器的变化会改变回归目标；附录 10.5、10.6 定量分析其幅度。

<a id="lapa-b0243"></a>

**Source:** S10.SS2

**Original:**

10.2 Proposition 2 (planning error)

**中文:**

10.2 命题 2（规划误差）

<a id="lapa-b0244"></a>

**Source:** S10.SS2.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0245"></a>

**Source:** p.23 · S10.SS2.p1.1

**Original:**

Notation. Fix a plan $U=u_{0:K-1}$. For each step $k$ write

**中文:**

记号。 固定一个计划 $U=u_{0:K-1}$。 对于每个步 $k$，记：

<a id="lapa-b0246"></a>

**Source:** S10.EGx4 · (10.5)

**Original:**

$$
\begin{gathered} F_{k}(z) =\varphi\big(z,f_{H}(z,u_{k})\big) \text{(the mean closed-loop step)}, \\ \hat{F}_{k}(z) =\Phi\big(z,f_{H}(z,u_{k})\big) \text{(its model)}, \\  G_{k}(z) =f_{H}(z,u_{k}) \text{(the HWM step)}.\end{gathered}
$$

**中文:**

$$
\begin{gathered} F_{k}(z) =\varphi\big(z,f_{H}(z,u_{k})\big) \text{(the mean closed-loop step)}, \\ \hat{F}_{k}(z) =\Phi\big(z,f_{H}(z,u_{k})\big) \text{(its model)}, \\  G_{k}(z) =f_{H}(z,u_{k}) \text{(the HWM step)}.\end{gathered}
$$

<a id="lapa-b0247"></a>

**Source:** S10.SS2.p1.2

**Original:**

From a common start $z_{0}=\hat{z}^{\Phi}_{0}=\hat{z}^{H}_{0}$, the mean recursion and the two rollouts are

**中文:**

从共同起点 $z_{0}=\hat{z}^{\Phi}_{0}=\hat{z}^{H}_{0}$ 出发，均值递推与两种模型展开分别为：

<a id="lapa-b0248"></a>

**Source:** S10.E6 · (10.6)

**Original:**

$$
z_{k+1}=F_{k}(z_{k}),\qquad\hat{z}^{\Phi}_{k+1}=\hat{F}_{k}(\hat{z}^{\Phi}_{k}),\qquad\hat{z}^{H}_{k+1}=G_{k}(\hat{z}^{H}_{k}).
$$

**中文:**

$$
z_{k+1}=F_{k}(z_{k}),\qquad\hat{z}^{\Phi}_{k+1}=\hat{F}_{k}(\hat{z}^{\Phi}_{k}),\qquad\hat{z}^{H}_{k+1}=G_{k}(\hat{z}^{H}_{k}).
$$

<a id="lapa-b0249"></a>

**Source:** S10.SS2.p1.3

**Original:**

The pairs $\big(\hat{z}^{\Phi}_{k},f_{H}(\hat{z}^{\Phi}_{k},u_{k})\big)$ belong to $\mathcal{Q}$ by definition, so $\lVert\hat{F}_{k}(\hat{z}^{\Phi}_{k})-F_{k}(\hat{z}^{\Phi}_{k})\rVert\leq\varepsilon$.

**中文:**

按定义，输入对 $\big(\hat{z}^{\Phi}_{k},f_{H}(\hat{z}^{\Phi}_{k},u_{k})\big)$ 属于 $\mathcal{Q}$，因此 $\lVert\hat{F}_{k}(\hat{z}^{\Phi}_{k})-F_{k}(\hat{z}^{\Phi}_{k})\rVert\leq\varepsilon$。

<a id="lapa-b0250"></a>

**Source:** S10.SS2.p2.1

**Original:**

Rollout through $\Phi$. Adding and subtracting $F_{k}(\hat{z}^{\Phi}_{k})$, and using that $F_{k}$ is $L$-Lipschitz,

**中文:**

沿 $\Phi$ 展开。 加上再减去 $F_{k}(\hat{z}^{\Phi}_{k})$，并利用 $F_{k}$ 是 $L$-Lipschitz 映射，可得：

<a id="lapa-b0251"></a>

**Source:** S10.EGx5 · (10.7)

**Original:**

$$
\begin{gathered}\lVert\hat{z}^{\Phi}_{k+1}-z_{k+1}\rVert \leq\lVert\hat{F}_{k}(\hat{z}^{\Phi}_{k})-F_{k}(\hat{z}^{\Phi}_{k})\rVert+\lVert F_{k}(\hat{z}^{\Phi}_{k})-F_{k}(z_{k})\rVert \\ \leq\varepsilon+L\,\lVert\hat{z}^{\Phi}_{k}-z_{k}\rVert.\end{gathered}
$$

**中文:**

$$
\begin{gathered}\lVert\hat{z}^{\Phi}_{k+1}-z_{k+1}\rVert \leq\lVert\hat{F}_{k}(\hat{z}^{\Phi}_{k})-F_{k}(\hat{z}^{\Phi}_{k})\rVert+\lVert F_{k}(\hat{z}^{\Phi}_{k})-F_{k}(z_{k})\rVert \\ \leq\varepsilon+L\,\lVert\hat{z}^{\Phi}_{k}-z_{k}\rVert.\end{gathered}
$$

<a id="lapa-b0252"></a>

**Source:** S10.SS2.p2.2

**Original:**

Unrolling this recursion from $\hat{z}^{\Phi}_{0}=z_{0}$ gives

**中文:**

从 $\hat{z}^{\Phi}_{0}=z_{0}$ 开始展开这一递推，得到：

<a id="lapa-b0253"></a>

**Source:** S10.E8 · (10.8)

**Original:**

$$
\lVert\hat{z}^{\Phi}_{K}-z_{K}\rVert\;\leq\;\varepsilon\sum_{k<K}L^{k}\;=\;\varepsilon S_{K}.
$$

**中文:**

$$
\lVert\hat{z}^{\Phi}_{K}-z_{K}\rVert\;\leq\;\varepsilon\sum_{k<K}L^{k}\;=\;\varepsilon S_{K}.
$$

<a id="lapa-b0254"></a>

**Source:** S10.SS2.p3.1

**Original:**

HWM rollout. By the definition of the gap, $G_{k}(z)=F_{k}(z)-\Delta(z,u_{k})$. Hence

**中文:**

HWM 展开。 由缺口的定义，$G_{k}(z)=F_{k}(z)-\Delta(z,u_{k})$。 因此：

<a id="lapa-b0255"></a>

**Source:** S10.EGx6 · (10.9)

**Original:**

$$
\begin{gathered}\lVert\hat{z}^{H}_{k+1}-z_{k+1}\rVert =\lVert F_{k}(\hat{z}^{H}_{k})-F_{k}(z_{k})-\Delta(\hat{z}^{H}_{k},u_{k})\rVert \\ \leq L\,\lVert\hat{z}^{H}_{k}-z_{k}\rVert+\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert,\end{gathered}
$$

**中文:**

$$
\begin{gathered}\lVert\hat{z}^{H}_{k+1}-z_{k+1}\rVert =\lVert F_{k}(\hat{z}^{H}_{k})-F_{k}(z_{k})-\Delta(\hat{z}^{H}_{k},u_{k})\rVert \\ \leq L\,\lVert\hat{z}^{H}_{k}-z_{k}\rVert+\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert,\end{gathered}
$$

<a id="lapa-b0256"></a>

**Source:** S10.SS2.p3.2

**Original:**

and unrolling from $\hat{z}^{H}_{0}=z_{0}$,

**中文:**

从 $\hat{z}^{H}_{0}=z_{0}$ 展开：

<a id="lapa-b0257"></a>

**Source:** S10.E10 · (10.10)

**Original:**

$$
\lVert\hat{z}^{H}_{K}-z_{K}\rVert\;\leq\;\sum_{k<K}L^{K-1-k}\,\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert.
$$

**中文:**

$$
\lVert\hat{z}^{H}_{K}-z_{K}\rVert\;\leq\;\sum_{k<K}L^{K-1-k}\,\lVert\Delta(\hat{z}^{H}_{k},u_{k})\rVert.
$$

<a id="lapa-b0258"></a>

**Source:** S10.SS2.p4.1

**Original:**

From latents to costs. Because the cost is $\beta$-Lipschitz,

**中文:**

从隐状态转到代价。 由于代价函数满足 $\beta$-Lipschitz 条件：

<a id="lapa-b0259"></a>

**Source:** S10.E11 · (10.11)

**Original:**

$$
\big|\hat{J}_{\Phi}(U)-J(U)\big|\;\leq\;\beta\,\lVert\hat{z}^{\Phi}_{K}-z_{K}\rVert\;\leq\;\beta\,\varepsilon\,S_{K},
$$

**中文:**

$$
\big|\hat{J}_{\Phi}(U)-J(U)\big|\;\leq\;\beta\,\lVert\hat{z}^{\Phi}_{K}-z_{K}\rVert\;\leq\;\beta\,\varepsilon\,S_{K},
$$

<a id="lapa-b0260"></a>

**Source:** p.24 · S10.SS2.p4.2

**Original:**

and the same step turns the HWM bound into the second inequality. For the planner’s cost $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$, the same argument applies to every prefix: the first bound is unchanged because $S_{k}\leq S_{K}$, and the second holds with the largest of its prefix sums, $\max_{k\leq K}\sum_{j<k}L^{k-1-j}\lVert\Delta(\hat{z}^{H}_{j},u_{j})\rVert$.

**中文:**

同样的步骤将 HWM 的界转化为第二个不等式。 对规划器代价 $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$，同样的论证逐个适用于所有前缀：因 $S_{k}\leq S_{K}$，第一个界不变；第二个界取所有前缀和的最大值，即 $\max_{k\leq K}\sum_{j<k}L^{k-1-j}\lVert\Delta(\hat{z}^{H}_{j},u_{j})\rVert$。

<a id="lapa-b0261"></a>

**Source:** S10.SS2.p5.1

**Original:**

Near-optimal plans. Let $U_{\Phi}$ minimise $\hat{J}_{\Phi}$ up to $\delta$, i.e. $\hat{J}_{\Phi}(U_{\Phi})\leq\inf_{U}\hat{J}_{\Phi}(U)+\delta$. For every plan $U^{\star}$,

**中文:**

近似最优计划。 令 $U_{\Phi}$ 以 $\hat{J}_{\Phi}$ 为目标近似最小化，误差不超过 $\delta$，即 $\hat{J}_{\Phi}(U_{\Phi})\leq\inf_{U}\hat{J}_{\Phi}(U)+\delta$。 对任意计划 $U^{\star}$，

<a id="lapa-b0262"></a>

**Source:** S10.EGx7 · (10.12)

**Original:**

$$
\begin{gathered} J(U_{\Phi}) \leq\hat{J}_{\Phi}(U_{\Phi})+\beta\varepsilon S_{K} \\ \leq\hat{J}_{\Phi}(U^{\star})+\delta+\beta\varepsilon S_{K} U_{\Phi} \delta \hat{J}_{\Phi} \\ \leq J(U^{\star})+2\beta\varepsilon S_{K}+\delta\end{gathered}
$$

**中文:**

$$
\begin{gathered} J(U_{\Phi}) \leq\hat{J}_{\Phi}(U_{\Phi})+\beta\varepsilon S_{K} \\ \leq\hat{J}_{\Phi}(U^{\star})+\delta+\beta\varepsilon S_{K} U_{\Phi} \delta \hat{J}_{\Phi} \\ \leq J(U^{\star})+2\beta\varepsilon S_{K}+\delta\end{gathered}
$$

<a id="lapa-b0263"></a>

**Source:** S10.SS2.p5.2

**Original:**

Taking the infimum over $U^{\star}$ gives the claim. ∎

**中文:**

对 $U^{\star}$ 取下确界即得结论。证毕。

<a id="lapa-b0264"></a>

**Source:** Thmremark2

**Original:**

Remark 2 (Scope).

**中文:**

注 2（适用范围）。

<a id="lapa-b0265"></a>

**Source:** p.24 · Thmremark2.p1.1

**Original:**

(a) Uniform versus average error. The assumption is a bound on $\mathcal{Q}$, the inputs that the planner’s rollouts query, not on the training distribution. Regression controls the average error where practice put data; an optimiser can steer rollouts to inputs where $\Phi$ is wrong in its favour, so the proposition is conditional: if the landing model is accurate where the planner looks, the planning error is controlled. Re-collecting practice with the current planner (Alg. 1) moves data to those inputs, and the ensemble spread we log is a diagnostic of where it is missing.

**中文:**

（a）一致误差与平均误差。 假设约束的是规划器展开查询的输入集合 $\mathcal{Q}$，而不是训练分布上的误差。 回归控制的是实践数据所在区域的平均误差；优化器可能专挑 $\Phi$ 预测得过于乐观的位置。因此命题是有条件的：仅当落点模型在规划器考虑的位置准确，规划误差才受控。 用当前规划器重新采集（算法 1）会把数据移到这些输入上；记录集成成员间的分歧有助于诊断哪些地方缺数据。

<a id="lapa-b0266"></a>

**Source:** p.24 · Thmremark2.p2.1

**Original:**

(b) A surrogate objective. $J$ is the cost of the deterministic mean recursion (Gögl and Yau, 2026). With stochastic landings $Z_{k}$ and a cost $c$,

**中文:**

（b）替代目标。 $J$ 是确定性均值递推的代价（Gögl 和 Yau，2026）。 若落点 $Z_{k}$ 随机、代价函数为 $c$，

<a id="lapa-b0267"></a>

**Source:** S10.EGx8 · (10.13)

**Original:**

$$
\begin{gathered}\mathbb{E}[Z_{k+1}]=\mathbb{E}[F_{k}(Z_{k})] \neq F_{k}(\mathbb{E}[Z_{k}]) \text{unless $F_{k}$ is affine}, \\ \mathbb{E}[c(Z_{K})] \neq c(\mathbb{E}[Z_{K}]) \text{for a nonlinear cost},\end{gathered}
$$

**中文:**

$$
\begin{gathered}\mathbb{E}[Z_{k+1}]=\mathbb{E}[F_{k}(Z_{k})] \neq F_{k}(\mathbb{E}[Z_{k}]) \text{unless $F_{k}$ is affine}, \\ \mathbb{E}[c(Z_{K})] \neq c(\mathbb{E}[Z_{K}]) \text{for a nonlinear cost},\end{gathered}
$$

<a id="lapa-b0268"></a>

**Source:** p.24 · Thmremark2.p2.2

**Original:**

so $J$ is neither the expected cost of the closed loop nor the cost of its mean trajectory; the three coincide when landings are deterministic. The proposition therefore bounds a planning error in latent cost, as both planners use point predictions (Huang, 2026; Giakoumoglou et al., 2026); it does not bound the success rate.

**中文:**

因而 $J$ 既不是闭环的期望代价，也不是其均值轨迹的代价；落点确定时三者一致。 两种规划器都采用点预测，故命题约束的是潜空间代价上的规划误差（Huang，2026；Giakoumoglou 等，2026），不是成功率界。

<a id="lapa-b0269"></a>

**Source:** p.24 · Thmremark2.p3.1

**Original:**

(c) Upper bounds. The second inequality says that the HWM rollout can be wrong by the accumulated gap, not that it is: a gap that shifts the cost of every plan equally leaves the chosen plan unchanged. That the loss can be real is shown by Proposition 3(ii) and, empirically, by Sec. 5.

**中文:**

（c）上界。 第二个不等式说明 HWM 展开误差可能达到累积缺口的量级，并非必然如此：若所有计划的代价都平移相同数值，被选的计划不会变化。 命题 3(ii) 以及第 5 节的实验证明这种损失确实可能发生。

<a id="lapa-b0270"></a>

**Source:** S10.SS3

**Original:**

10.3 Proposition 3 (correct, do not penalise)

**中文:**

10.3 命题 3（校正，而非惩罚）

<a id="lapa-b0271"></a>

**Source:** S10.SS3.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0272"></a>

**Source:** S10.SS3.p1.1

**Original:**

Setup. Write $z_{g}=z+De$ with $\lVert e\rVert=1$. By symmetry all optimal commands lie on the ray $z+se$, $s\geq 0$. Commanding $z+se$ lands the agent at

**中文:**

设定。 记 $z_{g}=z+De$，其中 $\lVert e\rVert=1$。 由对称性，所有最优命令都在射线 $z+se$、$s\geq 0$ 上。 下达命令 $z+se$ 后，智能体落在下列位置：

<a id="lapa-b0273"></a>

**Source:** S10.E14 · (10.14)

**Original:**

$$
\varphi(z,z+se)=z+\alpha s\,e,\qquad\text{at distance}\qquad\lVert\varphi(z,z+se)-z_{g}\rVert=|D-\alpha s|
$$

**中文:**

$$
\varphi(z,z+se)=z+\alpha s\,e,\qquad\text{at distance}\qquad\lVert\varphi(z,z+se)-z_{g}\rVert=|D-\alpha s|
$$

<a id="lapa-b0274"></a>

**Source:** S10.SS3.p1.2

**Original:**

from the goal. Each planner chooses $s\in[0,R]$ to minimise its own predicted cost.

**中文:**

即距目标的距离如上。 各规划器选择 $s\in[0,R]$ 以最小化各自预测的代价。

<a id="lapa-b0275"></a>

**Source:** S10.SS3.p2.1

**Original:**

(i) Planning through $\Phi=\varphi$. The planner predicts the landing correctly and solves

**中文:**

（i）沿 $\Phi=\varphi$ 规划。 规划器的落点预测正确，求解：

<a id="lapa-b0276"></a>

**Source:** S10.E15 · (10.15)

**Original:**

$$
\min_{0\leq s\leq R}\,(D-\alpha s)^{2}.
$$

**中文:**

$$
\min_{0\leq s\leq R}\,(D-\alpha s)^{2}.
$$

<a id="lapa-b0277"></a>

**Source:** S10.SS3.p2.2

**Original:**

Since $D\leq\alpha R$, the minimiser $s=D/\alpha\leq R$ is feasible, and the agent lands on the goal: the distance is $0$.

**中文:**

由于 $D\leq\alpha R$，极小点 $s=D/\alpha\leq R$ 可行，实际落点就是最终目标，距离为 $0$。

<a id="lapa-b0278"></a>

**Source:** p.24 · S10.SS3.p3.1

**Original:**

(ii) HWM. The planner predicts that the agent lands on its command $z+se$ and minimises $(D-s)^{2}$. It commands $s=D$, i.e. $z_{g}$ itself, and the agent lands at distance

**中文:**

（ii）HWM。 规划器假定智能体会落在所命令的 $z+se$，故最小化 $(D-s)^{2}$。 它下达 $s=D$，即 $z_{g}$ 本身，实际落点离目标的距离为：

<a id="lapa-b0279"></a>

**Source:** S10.E16 · (10.16)

**Original:**

$$
|D-\alpha D|=(1-\alpha)D.
$$

**中文:**

$$
|D-\alpha D|=(1-\alpha)D.
$$

<a id="lapa-b0280"></a>

**Source:** p.24 · S10.SS3.p4.1

**Original:**

(iii) HWM with a miss penalty. The penalty of commanding $z+se$ is its squared miss,

**中文:**

（iii）带偏差惩罚的 HWM。 命令 $z+se$ 的惩罚为其偏离量的平方：

<a id="lapa-b0281"></a>

**Source:** S10.E17 · (10.17)

**Original:**

$$
\kappa(z,z+se)=\lVert(z+\alpha s\,e)-(z+se)\rVert^{2}=(1-\alpha)^{2}s^{2},
$$

**中文:**

$$
\kappa(z,z+se)=\lVert(z+\alpha s\,e)-(z+se)\rVert^{2}=(1-\alpha)^{2}s^{2},
$$

<a id="lapa-b0282"></a>

**Source:** S10.SS3.p4.2

**Original:**

so the planner minimises $(D-s)^{2}+\lambda(1-\alpha)^{2}s^{2}$, a convex quadratic in $s$. Setting its derivative to zero,

**中文:**

因此规划器最小化 $(D-s)^{2}+\lambda(1-\alpha)^{2}s^{2}$，它关于 $s$ 是凸二次函数。 令导数为零：

<a id="lapa-b0283"></a>

**Source:** S10.E18 · (10.18)

**Original:**

$$
-2(D-s)+2\lambda(1-\alpha)^{2}s=0\qquad\Longrightarrow\qquad s=\frac{D}{1+\lambda(1-\alpha)^{2}}<D\quad(\lambda>0,\ \alpha<1).
$$

**中文:**

$$
-2(D-s)+2\lambda(1-\alpha)^{2}s=0\qquad\Longrightarrow\qquad s=\frac{D}{1+\lambda(1-\alpha)^{2}}<D\quad(\lambda>0,\ \alpha<1).
$$

<a id="lapa-b0284"></a>

**Source:** S10.SS3.p4.3

**Original:**

The agent lands at distance

**中文:**

实际落点到目标的距离为：

<a id="lapa-b0285"></a>

**Source:** S10.E19 · (10.19)

**Original:**

$$
D-\alpha s=\Big(1-\frac{\alpha}{1+\lambda(1-\alpha)^{2}}\Big)D>(1-\alpha)D.
$$

**中文:**

$$
D-\alpha s=\Big(1-\frac{\alpha}{1+\lambda(1-\alpha)^{2}}\Big)D>(1-\alpha)D.
$$

<a id="lapa-b0286"></a>

**Source:** p.25 · S10.SS3.p5.1

**Original:**

(iv) Re-trained high level. A high level re-trained on the agent’s transitions predicts

**中文:**

（iv）重训高层。 在智能体自身转移上重训的高层给出预测：

<a id="lapa-b0287"></a>

**Source:** S10.E20 · (10.20)

**Original:**

$$
f^{\prime}_{H}(z,u)=\varphi\big(z,f_{H}(z,u)\big)=z+\alpha\big(f_{H}(z,u)-z\big).
$$

**中文:**

$$
f^{\prime}_{H}(z,u)=\varphi\big(z,f_{H}(z,u)\big)=z+\alpha\big(f_{H}(z,u)-z\big).
$$

<a id="lapa-b0288"></a>

**Source:** p.25 · S10.SS3.p5.2

**Original:**

Its feasible commands therefore form the ball of radius $\alpha R\geq D$ around $z$, and, like HWM, it assumes that the agent lands on its command. It commands $z_{g}$, and the agent lands at distance $(1-\alpha)D$. If instead $\alpha R<D\leq R$, it commands $z+\alpha R\,e$, and the agent lands at distance $D-\alpha^{2}R>(1-\alpha)D$, i.e. strictly worse than with HWM.

**中文:**

其可行命令构成以 $z$ 为中心、半径 $\alpha R\geq D$ 的球；与 HWM 一样，它假设实际落点等于命令。 它下达 $z_{g}$，实际距目标 $(1-\alpha)D$。 若 $\alpha R<D\leq R$，则下达 $z+\alpha R\,e$，实际距目标 $D-\alpha^{2}R>(1-\alpha)D$，严格劣于 HWM。

<a id="lapa-b0289"></a>

**Source:** p.25 · S10.SS3.p6.1

**Original:**

Receding horizon. Under replanning with one segment per step, the same analysis applies at every step from the new state. With $D_{0}=D$ and $D_{n}$ the distance after $n$ segments,

**中文:**

滚动时域。 若每一步重规划并执行一个片段，可从每个新起点重复同一分析。 令 $D_{0}=D$ 且 $D_{n}$ 为 $n$ 段后的距离，则：

<a id="lapa-b0290"></a>

**Source:** S10.EGx9 · (10.21)

**Original:**

$$
\begin{gathered} D_{n+1} =(1-\alpha)\,D_{n} \text{(HWM)}, \\  D_{n+1} =\Big(1-\frac{\alpha}{1+\lambda(1-\alpha)^{2}}\Big)D_{n} \text{(miss penalty)}, \\  D_{1} =0 \text{(planning through $\Phi$)}.\end{gathered}
$$

**中文:**

$$
\begin{gathered} D_{n+1} =(1-\alpha)\,D_{n} \text{(HWM)}, \\  D_{n+1} =\Big(1-\frac{\alpha}{1+\lambda(1-\alpha)^{2}}\Big)D_{n} \text{(miss penalty)}, \\  D_{1} =0 \text{(planning through $\Phi$)}.\end{gathered}
$$

<a id="lapa-b0291"></a>

**Source:** p.25 · S10.SS3.p6.2

**Original:**

The corrected planner therefore reaches the goal in one segment, while the other two only shrink the distance by a constant factor per segment. ∎

**中文:**

因此校正规划器一段即到达目标，其余两种只能使距离每段乘上一个小于一的常数因子。证毕。

<a id="lapa-b0292"></a>

**Source:** Thmremark3

**Original:**

Remark 3 (Goal substitution).

**中文:**

注 3（最终目标替换）。

<a id="lapa-b0293"></a>

**Source:** p.25 · Thmremark3.p1.1

**Original:**

Part (i) is a statement about the command that is executed. A planner that plans through $\Phi$ but replaces its command by $z_{g}$ whenever the plan arrives within one segment executes the HWM command of part (ii) and lands at distance $(1-\alpha)D$: the substitution undoes the compensation exactly where the model says it matters. Our LeWM-family planner keeps HWM’s substitution (it sends $z_{g}$ when the best plan’s closest predicted landing is the first one), and the released H-JEPA and HWM planners hand the goal to the low level in the final replanning interval. Part (i) therefore describes their subgoal segments, in which $\Phi$ does command farther points (Fig. 3), and not the final approach, which contracts by $(1-\alpha)$ per segment as in (ii). Treating $z_{g}$ as one more candidate command, scored by $\Phi$ like any other, restores (i) in the final approach; on PointMaze this changes the executed command in 8–32% of the segments and raises success by 2.3 points ($p<0.001$; App. 11).

**中文:**

第（i）项说的是实际执行的命令。 若规划器用 $\Phi$ 展开，却在预计一段即可到达时将命令替换成 $z_{g}$，实际执行的就是（ii）的 HWM 命令，最终相距 $(1-\alpha)D$；恰在校正最应起作用的位置，这个替换抵消了补偿。 LeWM 系列规划器保留 HWM 的替换规则（若最优计划第一段的预计落点最接近目标，就传递 $z_{g}$）；发布的 H-JEPA 与 HWM 同样在最后一个重规划区间把最终目标交给低层。 因此（i）描述的是子目标片段，其中 $\Phi$ 确实会给出更远的命令（图 3），而不描述最终接近阶段；后者与（ii）一样每段按 $(1-\alpha)$ 收缩。 把 $z_{g}$ 当作另一个候选命令，与其他命令一样按 $\Phi$ 评分，可在最后阶段恢复（i）的补偿。在 PointMaze 上，这改变了 8–32% 片段的执行命令，使成功率提高 2.3 个百分点（$p<0.001$；附录 11）。

<a id="lapa-b0294"></a>

**Source:** Thmremark4

**Original:**

Remark 4.

**中文:**

注 4。

<a id="lapa-b0295"></a>

**Source:** p.25 · Thmremark4.p1.1

**Original:**

The model is deliberately minimal, but its signatures are measurable in the real planners: on Push-T at $G{=}150$ (three high-level seeds and all evaluation seeds pooled), planning through $\Phi$ commands subgoals that are farther from the current latent (median squared latent step 143 vs. 97 for the HWM-style hierarchy) and makes 32% more progress per segment (mean reduction of the squared latent distance to the goal, 20.2 vs. 15.3; Fig. 3, Table 17), while the miss penalty shortens subgoals and lowers success below the HWM baseline (Sec. 5).

**中文:**

这个模型刻意简化，但真实规划器中能测出它预言的行为。Push-T、$G{=}150$ 时（合并三个高层种子和全部评估种子），用 $\Phi$ 规划会发出离当前隐状态更远的子目标（潜空间步长平方的中位数 143，对比 HWM 式模型的 97），每段向最终目标推进多 32%（到目标的潜空间平方距离平均减少 20.2 对 15.3；图 3、表 17）；偏差惩罚则缩短子目标，使成功率低于 HWM 基线（§5）。

<a id="lapa-b0296"></a>

**Source:** S10.SS4

**Original:**

10.4 Landing error, gap and dispersion

**中文:**

10.4 落点误差、缺口与离散性

<a id="lapa-b0297"></a>

**Source:** Thmlemma1

**Original:**

Lemma 1.

**中文:**

引理 1。

<a id="lapa-b0298"></a>

**Source:** Thmlemma1.p1.1

**Original:**

Let $(z,u)$ follow any distribution, $c=f_{H}(z,u)$ and $z^{\prime}\sim P_{L}(\cdot\mid z,c)$. Then

**中文:**

设 $(z,u)$ 服从任意分布，$c=f_{H}(z,u)$ 且 $z^{\prime}\sim P_{L}(\cdot\mid z,c)$。 则：

<a id="lapa-b0299"></a>

**Source:** S10.E22 · (10.22)

**Original:**

$$
\ell=\mathbb{E}\lVert z^{\prime}-c\rVert^{2}=\mathbb{E}\lVert\Delta(z,u)\rVert^{2}+\mathbb{E}\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c),
$$

**中文:**

$$
\ell=\mathbb{E}\lVert z^{\prime}-c\rVert^{2}=\mathbb{E}\lVert\Delta(z,u)\rVert^{2}+\mathbb{E}\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c),
$$

<a id="lapa-b0300"></a>

**Source:** Thmlemma1.p1.2

**Original:**

and for every measurable $g$,

**中文:**

并且对任意可测的 $g$，

<a id="lapa-b0301"></a>

**Source:** S10.E23 · (10.23)

**Original:**

$$
\mathbb{E}\lVert\Delta(z,u)\rVert^{2}\;\geq\;\ell-\mathbb{E}\lVert z^{\prime}-g(z,c)\rVert^{2}.
$$

**中文:**

$$
\mathbb{E}\lVert\Delta(z,u)\rVert^{2}\;\geq\;\ell-\mathbb{E}\lVert z^{\prime}-g(z,c)\rVert^{2}.
$$

<a id="lapa-b0302"></a>

**Source:** S10.SS4.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0303"></a>

**Source:** S10.SS4.p1.1

**Original:**

Conditionally on $(z,c)$, the mean of $z^{\prime}$ is $\varphi(z,c)$, and $\varphi(z,c)-c=\Delta(z,u)$. The bias–variance decomposition therefore gives

**中文:**

给定 $(z,c)$，$z^{\prime}$ 的均值为 $\varphi(z,c)$，且 $\varphi(z,c)-c=\Delta(z,u)$。 由偏差—方差分解：

<a id="lapa-b0304"></a>

**Source:** S10.E24 · (10.24)

**Original:**

$$
\mathbb{E}\big[\lVert z^{\prime}-c\rVert^{2}\,\big|\,z,c\big]=\lVert\Delta(z,u)\rVert^{2}+\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c),
$$

**中文:**

$$
\mathbb{E}\big[\lVert z^{\prime}-c\rVert^{2}\,\big|\,z,c\big]=\lVert\Delta(z,u)\rVert^{2}+\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c),
$$

<a id="lapa-b0305"></a>

**Source:** p.26 · S10.SS4.p1.2

**Original:**

and taking expectations proves the identity. The conditional mean minimises the squared error, so for every $g$

**中文:**

再取期望即可证明恒等式。 条件均值使平方误差最小，因此对任意 $g$，

<a id="lapa-b0306"></a>

**Source:** S10.E25 · (10.25)

**Original:**

$$
\mathbb{E}\lVert z^{\prime}-g(z,c)\rVert^{2}\;\geq\;\mathbb{E}\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c)\;=\;\ell-\mathbb{E}\lVert\Delta(z,u)\rVert^{2},
$$

**中文:**

$$
\mathbb{E}\lVert z^{\prime}-g(z,c)\rVert^{2}\;\geq\;\mathbb{E}\operatorname{tr}\operatorname{Cov}(z^{\prime}\mid z,c)\;=\;\ell-\mathbb{E}\lVert\Delta(z,u)\rVert^{2},
$$

<a id="lapa-b0307"></a>

**Source:** p.26 · S10.SS4.p1.3

**Original:**

which rearranges to the inequality. ∎

**中文:**

移项即得不等式。证毕。

<a id="lapa-b0308"></a>

**Source:** p.26 · S10.SS4.p2.1

**Original:**

The landing error is thus a total error. It can be large with $\Delta\equiv 0$, and a ratio of landing errors under two input distributions (the agent’s segments and the demonstrator’s transitions in Table 1) is a ratio of total errors, not of mean gaps. The lemma turns any landing model into a certificate for the systematic part: with $g=\Phi$ evaluated on held-out practice episodes, $\ell-\mathbb{E}\lVert z^{\mathrm{real}}-\Phi\rVert^{2}$ is a lower bound on $\mathbb{E}\lVert\Delta\rVert^{2}$ on the practice distribution, conservative because $\Phi$’s own estimation error is charged to the dispersion. Table 4 reports it.

**中文:**

落点误差因此是总误差。 即使 $\Delta\equiv 0$，它也可能很大。两种输入分布（表 1 的自身片段与示范转移）上落点误差之比是总误差之比，并非均值缺口之比。 借助该引理，任意落点模型都能为系统性部分提供定量依据：在留出实践回合上评估 $g=\Phi$，则 $\ell-\mathbb{E}\lVert z^{\mathrm{real}}-\Phi\rVert^{2}$ 为实践分布上 $\mathbb{E}\lVert\Delta\rVert^{2}$ 的下界；这个下界偏保守，因为 $\Phi$ 自身的估计误差被计入了离散项。 结果见表 4。

<a id="lapa-b0309"></a>

**Source:** S10.SS5

**Original:**

10.5 Hindsight pseudo-labels

**中文:**

10.5 事后伪标签

<a id="lapa-b0310"></a>

**Source:** p.26 · S10.SS5.p1.1

**Original:**

Fix the controller. Let $p(z,c)$ be the density of executed state-command pairs and

**中文:**

固定控制器。 令 $p(z,c)$ 为实际执行的状态—命令对的密度，并令：

<a id="lapa-b0311"></a>

**Source:** S10.E26 · (10.26)

**Original:**

$$
q(z,x)=\int p(z,c)\,P_{L}(x\mid z,c)\,\mathrm{d}c
$$

**中文:**

$$
q(z,x)=\int p(z,c)\,P_{L}(x\mid z,c)\,\mathrm{d}c
$$

<a id="lapa-b0312"></a>

**Source:** S10.SS5.p1.2

**Original:**

the density of state-landing pairs. Training $\Phi$ with hindsight pseudo-labels of weight $w\geq 0$ minimises

**中文:**

上式为状态—落点对的密度。 用权重 $w\geq 0$ 的事后伪标签训练 $\Phi$，相当于最小化：

<a id="lapa-b0313"></a>

**Source:** S10.E27 · (10.27)

**Original:**

$$
R_{w}(\Phi)=\mathbb{E}_{p}\lVert z^{\prime}-\Phi(z,c)\rVert^{2}+w\,\mathbb{E}_{q}\lVert x-\Phi(z,x)\rVert^{2}.
$$

**中文:**

$$
R_{w}(\Phi)=\mathbb{E}_{p}\lVert z^{\prime}-\Phi(z,c)\rVert^{2}+w\,\mathbb{E}_{q}\lVert x-\Phi(z,x)\rVert^{2}.
$$

<a id="lapa-b0314"></a>

**Source:** Thmlemma2

**Original:**

Lemma 2.

**中文:**

引理 2。

<a id="lapa-b0315"></a>

**Source:** p.26 · Thmlemma2.p1.1

**Original:**

Wherever $p+wq>0$, the minimiser of $R_{w}$ is

**中文:**

在 $p+wq>0$ 之处，$R_{w}$ 的极小点为：

<a id="lapa-b0316"></a>

**Source:** S10.E28 · (10.28)

**Original:**

$$
\Phi_{w}(z,x)=(1-\lambda)\,\varphi(z,x)+\lambda\,x,\qquad\lambda(z,x)=\frac{w\,q(z,x)}{p(z,x)+w\,q(z,x)}\in[0,1].
$$

**中文:**

$$
\Phi_{w}(z,x)=(1-\lambda)\,\varphi(z,x)+\lambda\,x,\qquad\lambda(z,x)=\frac{w\,q(z,x)}{p(z,x)+w\,q(z,x)}\in[0,1].
$$

<a id="lapa-b0317"></a>

**Source:** Thmlemma2.p1.2

**Original:**

Hence the pseudo-labels bias $\Phi$ by the fraction $\lambda$ of the self-landing gap $x-\varphi(z,x)$, the miss of the controller when it is commanded to a point it has landed on:

**中文:**

因而伪标签使 $\Phi$ 产生偏差，其大小为自身落点缺口的 $\lambda$ 倍；自身落点缺口 $x-\varphi(z,x)$ 指把曾经到达的点作为命令时，控制器仍会产生的偏差：

<a id="lapa-b0318"></a>

**Source:** S10.E29 · (10.29)

**Original:**

$$
\Phi_{w}(z,x)-\varphi(z,x)=\lambda\,\big(x-\varphi(z,x)\big).
$$

**中文:**

$$
\Phi_{w}(z,x)-\varphi(z,x)=\lambda\,\big(x-\varphi(z,x)\big).
$$

<a id="lapa-b0319"></a>

**Source:** S10.SS5.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0320"></a>

**Source:** p.26 · S10.SS5.p2.1

**Original:**

At the input $(z,x)$ the risk is a weighted sum of two quadratics in $\Phi(z,x)$,

**中文:**

在输入 $(z,x)$ 处，风险是关于 $\Phi(z,x)$ 的两个二次项的加权和：

<a id="lapa-b0321"></a>

**Source:** S10.E30 · (10.30)

**Original:**

$$
p(z,x)\,\mathbb{E}\big[\lVert z^{\prime}-\Phi(z,x)\rVert^{2}\,\big|\,z,c=x\big]+w\,q(z,x)\,\lVert x-\Phi(z,x)\rVert^{2},
$$

**中文:**

$$
p(z,x)\,\mathbb{E}\big[\lVert z^{\prime}-\Phi(z,x)\rVert^{2}\,\big|\,z,c=x\big]+w\,q(z,x)\,\lVert x-\Phi(z,x)\rVert^{2},
$$

<a id="lapa-b0322"></a>

**Source:** S10.SS5.p2.2

**Original:**

whose minimiser is the weighted mean of $\varphi(z,x)$ and $x$:

**中文:**

其极小点为 $\varphi(z,x)$ 与 $x$ 的加权平均：

<a id="lapa-b0323"></a>

**Source:** S10.E31 · (10.31)

**Original:**

$$
\Phi_{w}(z,x)=\frac{p(z,x)\,\varphi(z,x)+w\,q(z,x)\,x}{p(z,x)+w\,q(z,x)}=(1-\lambda)\,\varphi(z,x)+\lambda\,x.
$$

**中文:**

$$
\Phi_{w}(z,x)=\frac{p(z,x)\,\varphi(z,x)+w\,q(z,x)\,x}{p(z,x)+w\,q(z,x)}=(1-\lambda)\,\varphi(z,x)+\lambda\,x.
$$

<a id="lapa-b0324"></a>

**Source:** S10.SS5.p2.3

**Original:**

Subtracting $\varphi(z,x)$ from both sides gives the bias $\lambda\,\big(x-\varphi(z,x)\big)$. ∎

**中文:**

等式两边减去 $\varphi(z,x)$，得到偏差 $\lambda\,\big(x-\varphi(z,x)\big)$。证毕。

<a id="lapa-b0325"></a>

**Source:** p.26 · S10.SS5.p3.1

**Original:**

The bias vanishes if $w=0$, at commands that are not landings ($q=0$), and for a controller that is idempotent on its landings, $\varphi(z,\varphi(z,c))=\varphi(z,c)$. It is never larger than the HWM error at that command, since $\Phi_{w}$ lies between the true landing mean and the command.

**中文:**

当 $w=0$、命令并非落点（$q=0$），或控制器在落点上幂等（$\varphi(z,\varphi(z,c))=\varphi(z,c)$）时，该偏差消失。 偏差绝不超过该命令处的 HWM 误差，因为 $\Phi_{w}$ 位于真实落点均值与命令之间。

<a id="lapa-b0326"></a>

**Source:** p.26 · S10.SS5.p4.1

**Original:**

The undershoot model of Proposition 3 is not idempotent. With $\varphi(z,x)=z+\alpha(x-z)$,

**中文:**

命题 3 的欠达模型不具幂等性。 令 $\varphi(z,x)=z+\alpha(x-z)$，

<a id="lapa-b0327"></a>

**Source:** S10.E32 · (10.32)

**Original:**

$$
\Phi_{w}(z,x)=(1-\lambda)\big(z+\alpha(x-z)\big)+\lambda\,x=z+\alpha_{w}\,(x-z),\qquad\alpha_{w}=\alpha+\lambda(1-\alpha)\in[\alpha,1],
$$

**中文:**

$$
\Phi_{w}(z,x)=(1-\lambda)\big(z+\alpha(x-z)\big)+\lambda\,x=z+\alpha_{w}\,(x-z),\qquad\alpha_{w}=\alpha+\lambda(1-\alpha)\in[\alpha,1],
$$

<a id="lapa-b0328"></a>

**Source:** S10.SS5.p4.2

**Original:**

so planning through $\Phi_{w}$ commands $s=D/\alpha_{w}$ and lands at distance

**中文:**

因此按 $\Phi_{w}$ 规划会给出命令 $s=D/\alpha_{w}$，实际距目标：

<a id="lapa-b0329"></a>

**Source:** S10.E33 · (10.33)

**Original:**

$$
D-\alpha\,\frac{D}{\alpha_{w}}=\Big(1-\frac{\alpha}{\alpha_{w}}\Big)D,
$$

**中文:**

$$
D-\alpha\,\frac{D}{\alpha_{w}}=\Big(1-\frac{\alpha}{\alpha_{w}}\Big)D,
$$

<a id="lapa-b0330"></a>

**Source:** S10.SS5.p4.3

**Original:**

between the $0$ of part (i) and the $(1-\alpha)D$ of HWM. Pseudo-labels therefore trade a bias towards the HWM assumption for a regulariser that keeps $\Phi$ near the identity on nearby commands, where practice issues few.

**中文:**

该距离介于（i）的 $0$ 与 HWM 的 $(1-\alpha)D$ 之间。 所以伪标签是一项取舍：引入朝向 HWM 假设的偏差，换取正则化，使 $\Phi$ 在实践很少下达的邻近命令上接近恒等映射。

<a id="lapa-b0331"></a>

**Source:** p.27 · S10.SS5.p5.1

**Original:**

The consistency statement of the remark after Proposition 1 is for $w=0$; with $w>0$, Proposition 2 applies with $\varepsilon+\sup_{\mathcal{Q}}\lambda\lVert x-\varphi(z,x)\rVert$ in place of $\varepsilon$. We use $w=1$ (one pseudo-label per executed pair). On PointMaze, re-commanding a landing lands within the controller’s own run-to-run spread, so the self-landing gap, and with it the bias, is at the noise floor; without pseudo-labels the planner’s success is unchanged (App. 11).

**中文:**

命题 1 后注释中的一致性结论针对 $w=0$；若 $w>0$，在命题 2 中应以 $\varepsilon+\sup_{\mathcal{Q}}\lambda\lVert x-\varphi(z,x)\rVert$ 代替 $\varepsilon$。 本文采用 $w=1$，即每个执行样本配一个伪标签。 在 PointMaze，把实际落点重新作为目标所得偏差处在控制器重复运行的自然波动范围内，故自身落点缺口及其引起的偏差均处于噪声底；去掉伪标签后成功率不变（附录 11）。

<a id="lapa-b0332"></a>

**Source:** S10.SS6

**Original:**

10.6 A controller that changes between rounds

**中文:**

10.6 控制器在轮次之间变化

<a id="lapa-b0333"></a>

**Source:** S10.SS6.p1.1

**Original:**

Let rounds $r=1,\dots,n$ be collected with controllers $\pi_{L}^{(r)}$, with landing means $\varphi_{r}$, densities $p_{r}(z,c)$ of executed pairs and shares $\omega_{r}$ of the pooled data.

**中文:**

各轮 $r=1,\dots,n$ 由控制器 $\pi_{L}^{(r)}$ 采集；各控制器落点的均值为 $\varphi_{r}$，执行对密度为 $p_{r}(z,c)$，各轮占合并数据的比例为 $\omega_{r}$。

<a id="lapa-b0334"></a>

**Source:** Thmlemma3

**Original:**

Lemma 3.

**中文:**

引理 3。

<a id="lapa-b0335"></a>

**Source:** Thmlemma3.p1.1

**Original:**

The minimiser of the pooled risk $\sum_{r}\omega_{r}\,\mathbb{E}_{p_{r}}\lVert z^{\prime}-\Phi(z,c)\rVert^{2}$ is

**中文:**

混合风险 $\sum_{r}\omega_{r}\,\mathbb{E}_{p_{r}}\lVert z^{\prime}-\Phi(z,c)\rVert^{2}$ 的极小点为：

<a id="lapa-b0336"></a>

**Source:** S10.E34 · (10.34)

**Original:**

$$
\bar{\Phi}(z,c)=\sum_{r}w_{r}(z,c)\,\varphi_{r}(z,c),\qquad w_{r}=\frac{\omega_{r}\,p_{r}}{\sum_{s}\omega_{s}\,p_{s}}.
$$

**中文:**

$$
\bar{\Phi}(z,c)=\sum_{r}w_{r}(z,c)\,\varphi_{r}(z,c),\qquad w_{r}=\frac{\omega_{r}\,p_{r}}{\sum_{s}\omega_{s}\,p_{s}}.
$$

<a id="lapa-b0337"></a>

**Source:** Thmlemma3.p1.2

**Original:**

For the controller in use, with landing mean $\varphi_{\star}$,

**中文:**

对当前在用的控制器，若落点均值为 $\varphi_{\star}$，

<a id="lapa-b0338"></a>

**Source:** S10.E35 · (10.35)

**Original:**

$$
\lVert\bar{\Phi}(z,c)-\varphi_{\star}(z,c)\rVert\;\leq\;\max_{r:\,p_{r}(z,c)>0}\lVert\varphi_{r}(z,c)-\varphi_{\star}(z,c)\rVert\;=:\;d(z,c).
$$

**中文:**

$$
\lVert\bar{\Phi}(z,c)-\varphi_{\star}(z,c)\rVert\;\leq\;\max_{r:\,p_{r}(z,c)>0}\lVert\varphi_{r}(z,c)-\varphi_{\star}(z,c)\rVert\;=:\;d(z,c).
$$

<a id="lapa-b0339"></a>

**Source:** S10.SS6.2

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0340"></a>

**Source:** p.27 · S10.SS6.p2.1

**Original:**

Pointwise weighted least squares, as in Lemma 2, gives $\bar{\Phi}$. Hence

**中文:**

与引理 2 相同，逐点加权最小二乘给出 $\bar{\Phi}$。 因此：

<a id="lapa-b0341"></a>

**Source:** S10.E36 · (10.36)

**Original:**

$$
\lVert\bar{\Phi}-\varphi_{\star}\rVert=\Big\lVert\sum_{r}w_{r}\,(\varphi_{r}-\varphi_{\star})\Big\rVert\leq\sum_{r}w_{r}\,\lVert\varphi_{r}-\varphi_{\star}\rVert\leq d,
$$

**中文:**

$$
\lVert\bar{\Phi}-\varphi_{\star}\rVert=\Big\lVert\sum_{r}w_{r}\,(\varphi_{r}-\varphi_{\star})\Big\rVert\leq\sum_{r}w_{r}\,\lVert\varphi_{r}-\varphi_{\star}\rVert\leq d,
$$

<a id="lapa-b0342"></a>

**Source:** S10.SS6.p2.2

**Original:**

where the equality uses $\sum_{r}w_{r}=1$, the first inequality is the triangle inequality for the non-negative weights $w_{r}$, and the last holds because $w_{r}=0$ whenever $p_{r}(z,c)=0$. ∎

**中文:**

等号用了 $\sum_{r}w_{r}=1$，第一个不等式对非负权重 $w_{r}$ 应用三角不等式，最后一步由“只要 $p_{r}(z,c)=0$ 就有 $w_{r}=0$”给出。证毕。

<a id="lapa-b0343"></a>

**Source:** p.27 · S10.SS6.p3.1

**Original:**

If only the high level changes between rounds (PointMaze, and every round that updates $\Phi$ alone), the controller and its kernel are the same, $d\equiv 0$, and pooling is exact: the new planner only changes which commands are issued. When the low-level model is adapted, the kernel changes, the pooled fit targets a mixture of old and new controllers, and LAPA deploys $\Phi$ together with a low level that has not yet executed a segment; Proposition 2 then holds with $\varepsilon+\sup_{\mathcal{Q}}d$ in place of $\varepsilon$. We do not prove that the drift $d$ vanishes over rounds. We measure it instead (App. 11): the error of the round-0 landing model on segments executed with the adapted low level, against its error on segments of the low level it was fit on. Staging the updates (adapt the low level, re-collect, then fit $\Phi$), weighting recent rounds or conditioning $\Phi$ on the controller version would remove the drift at the price of an extra practice round or of data.

**中文:**

若轮次之间只有高层变化（PointMaze 以及所有仅更新 $\Phi$ 的轮次），控制器及其核不变，$d\equiv 0$，合并数据仍然精确：新规划器只改变下达哪些命令。 若低层模型被适配，核随之改变，混合拟合的目标便是新旧控制器的混合。LAPA 会把 $\Phi$ 与尚未执行过片段的新低层一起部署；这时命题 2 要用 $\varepsilon+\sup_{\mathcal{Q}}d$ 替代 $\varepsilon$。 我们没有证明漂移 $d$ 会随轮次消失。 我们改为测量它（附录 11）：比较第 0 轮落点模型在新低层执行片段上的误差，和它在拟合时所对应低层片段上的误差。 分阶段更新（先适配低层，再采样，最后拟合 $\Phi$）、给近期轮次更高权重，或让 $\Phi$ 以控制器版本为条件，都可消除漂移，但需额外一轮练习或更多数据。

<a id="lapa-b0344"></a>

**Source:** S10.SS7

**Original:**

10.7 What attribution does and does not certify

**中文:**

10.7 归因能够证明什么，不能证明什么

<a id="lapa-b0345"></a>

**Source:** S10.SS7.SSS0.Px1

**Original:**

Dominant deviation.

**中文:**

占主导的偏离。

<a id="lapa-b0346"></a>

**Source:** p.27 · S10.SS7.SSS0.Px1.p1.1

**Original:**

Write the planned shortfall and the model’s error on the executed plan as $a=\hat{z}^{\mathrm{term}}-\hat{z}^{\mathrm{sub}}$ and $b=z^{\mathrm{real}}-\hat{z}^{\mathrm{term}}$, so that $z^{\mathrm{real}}-\hat{z}^{\mathrm{sub}}=a+b$ and

**中文:**

把计划中的不足及模型对已执行计划的预测误差分别记作 $a=\hat{z}^{\mathrm{term}}-\hat{z}^{\mathrm{sub}}$ 和 $b=z^{\mathrm{real}}-\hat{z}^{\mathrm{term}}$，因此 $z^{\mathrm{real}}-\hat{z}^{\mathrm{sub}}=a+b$ 且：

<a id="lapa-b0347"></a>

**Source:** S10.E37 · (10.37)

**Original:**

$$
m=\lVert a+b\rVert^{2}=p+e+2\langle a,b\rangle.
$$

**中文:**

$$
m=\lVert a+b\rVert^{2}=p+e+2\langle a,b\rangle.
$$

<a id="lapa-b0348"></a>

**Source:** S10.SS7.SSS0.Px1.p1.2

**Original:**

Eq. (2) gives

**中文:**

式（2）给出：

<a id="lapa-b0349"></a>

**Source:** S10.E38 · (10.38)

**Original:**

$$
\sqrt{m}\;\leq\;\sqrt{p}+\sqrt{e}\;\leq\;2\max\big(\sqrt{p},\sqrt{e}\big).
$$

**中文:**

$$
\sqrt{m}\;\leq\;\sqrt{p}+\sqrt{e}\;\leq\;2\max\big(\sqrt{p},\sqrt{e}\big).
$$

<a id="lapa-b0350"></a>

**Source:** S10.SS7.SSS0.Px1.p1.3

**Original:**

Hence a competence failure ($p>e$) has $p\geq m/4$, and a dynamics failure has $e\geq m/4$: the label names the deviation that accounts for at least half of the miss distance. It does not say that the other deviation is small, nor does it remove the cross term.

**中文:**

能力型失败（$p>e$）满足 $p\geq m/4$，动力学型失败满足 $e\geq m/4$：标签指的是至少占实际偏离距离一半的那项偏离。 这既不意味着另一项很小，也没有消掉两分量的交叉项。

<a id="lapa-b0351"></a>

**Source:** S10.SS7.SSS0.Px2

**Original:**

The planner’s own verdict.

**中文:**

规划器自身的判断。

<a id="lapa-b0352"></a>

**Source:** p.28 · S10.SS7.SSS0.Px2.p1.1

**Original:**

Whether the planner expected to reach the subgoal is a different question, answered by $p\leq\tau$. The two can disagree in two ways:

**中文:**

规划器是否预期能达到子目标是另一个问题，由 $p\leq\tau$ 回答。 两种判断可能在以下两种情况下不一致：

<a id="lapa-b0353"></a>

**Source:** S10.I1.i1.p1.1

**Original:**

$p\leq\tau$ and $e<p$: the segment misses although the plan was predicted to arrive and its prediction error is below the planned miss (the two deviations add up);

**中文:**

$p\leq\tau$ 且 $e<p$：计划预测可以到达，预测误差小于计划偏差，但两种偏离叠加后片段仍然失手；

<a id="lapa-b0354"></a>

**Source:** S10.I1.i2.p1.1

**Original:**

$p>\tau$ and $e\geq p$: the segment was predicted to miss, but its prediction was off by even more.

**中文:**

$p>\tau$ 且 $e\geq p$：规划时已预计会失手，但实际预测跑偏得更多。

<a id="lapa-b0355"></a>

**Source:** p.28 · S10.SS7.SSS0.Px2.p1.2

**Original:**

Table 5 cross-tabulates the failed segments of round-0 practice. We route by dominance and not by the verdict because the verdict alone would add $\Phi$ on Cube after round 1 (15–20% of failures have $p>\tau$, against 2–3.5% with $p>e$), an update that we evaluated and that does not help there (Sec. 5.4); requiring both would leave every round-0 decision at $\tau=75$ unchanged.

**中文:**

表 5 对第 0 轮实践的失败片段做了交叉统计。 我们按主导偏离而非规划器自身判断路由：若只看后者，Cube 第一轮后就会增加 $\Phi$（15–20% 失败满足 $p>\tau$，而满足 $p>e$ 的只有 2–3.5%）；我们实测该更新在那里无益（§5.4）。要求两条件都满足，则 $\tau=75$ 下第 0 轮的所有决策均不变。

<a id="lapa-b0356"></a>

**Source:** p.28 · S10.SS7.SSS0.Px3

**Original:**

When a planned shortfall certifies an unreachable subgoal.

**中文:**

何时能由计划不足证明子目标不可达？

<a id="lapa-b0357"></a>

**Source:** p.28 · S10.SS7.SSS0.Px3.p1.1

**Original:**

The quantity that decides which level can remove a failure is not observed: whether the subgoal is within reach of any action segment. Let the segment dynamics be deterministic, $z^{\prime}=\mathcal{T}(z,a)$, let $\mathcal{R}(z)=\{\mathcal{T}(z,a)\}$ be the set of latents reachable in one segment, and consider a segment from $z$ commanded to $c=\hat{z}^{\mathrm{sub}}$, so that $\sqrt{p}=\lVert M(z,a^{\star})-c\rVert$ for the executed plan $a^{\star}$.

**中文:**

真正决定哪一层可以消除失败的量并未被观察到：是否存在某段动作能达到子目标。 设片段动力学确定，$z^{\prime}=\mathcal{T}(z,a)$；令 $\mathcal{R}(z)=\{\mathcal{T}(z,a)\}$ 为一段内可达的隐状态集合。考虑从 $z$ 出发、被命令前往 $c=\hat{z}^{\mathrm{sub}}$ 的片段，对实际执行计划 $a^{\star}$ 有 $\sqrt{p}=\lVert M(z,a^{\star})-c\rVert$。

<a id="lapa-b0358"></a>

**Source:** Thmproposition4

**Original:**

Proposition 4.

**中文:**

命题 4。

<a id="lapa-b0359"></a>

**Source:** Thmproposition4.p1.1

**Original:**

Suppose the low-level search is exact up to $\delta$ in distance, and its model is accurate up to $\eta$ on every action segment from $z$:

**中文:**

假定低层搜索在距离上距离精确解不超过 $\delta$，且对从 $z$ 出发的每段动作，模型误差不超过 $\eta$：

<a id="lapa-b0360"></a>

**Source:** S10.E39 · (10.39)

**Original:**

$$
\lVert M(z,a^{\star})-c\rVert\leq\inf_{a}\lVert M(z,a)-c\rVert+\delta,\qquad\sup_{a}\lVert M(z,a)-\mathcal{T}(z,a)\rVert\leq\eta.
$$

**中文:**

$$
\lVert M(z,a^{\star})-c\rVert\leq\inf_{a}\lVert M(z,a)-c\rVert+\delta,\qquad\sup_{a}\lVert M(z,a)-\mathcal{T}(z,a)\rVert\leq\eta.
$$

<a id="lapa-b0361"></a>

**Source:** Thmproposition4.p1.2

**Original:**

Then

**中文:**

那么：

<a id="lapa-b0362"></a>

**Source:** S10.E40 · (10.40)

**Original:**

$$
\operatorname{dist}\big(c,\mathcal{R}(z)\big)\;\geq\;\sqrt{p}-\eta-\delta.
$$

**中文:**

$$
\operatorname{dist}\big(c,\mathcal{R}(z)\big)\;\geq\;\sqrt{p}-\eta-\delta.
$$

<a id="lapa-b0363"></a>

**Source:** Thmproposition4.p1.3

**Original:**

In particular, if $\sqrt{p}>\sqrt{\tau}+\eta+\delta$, no action segment brings the agent within the reach threshold of $c$: no change of the low level, to its model or to its search, can make the segment succeed, only a different command can. Conversely, if $\operatorname{dist}(c,\mathcal{R}(z))\leq\sqrt{\tau}-2\eta-\delta$, the executed plan reaches $c$.

**中文:**

特别地，若 $\sqrt{p}>\sqrt{\tau}+\eta+\delta$，任何动作片段都无法带智能体进入 $c$ 的可达阈值；无论改低层模型还是搜索器都不能让该段成功，只有更换命令才行。 反之，若 $\operatorname{dist}(c,\mathcal{R}(z))\leq\sqrt{\tau}-2\eta-\delta$，实际执行计划会到达 $c$。

<a id="lapa-b0364"></a>

**Source:** S10.SS7.SSS0.Px3.1

**Original:**

Proof.

**中文:**

证明。

<a id="lapa-b0365"></a>

**Source:** p.28 · S10.SS7.SSS0.Px3.p2.1

**Original:**

For every $a$, the model error bounds the difference between the predicted and the true distance to $c$:

**中文:**

对任意 $a$，模型误差限制了预测距离与到 $c$ 的真实距离之差：

<a id="lapa-b0366"></a>

**Source:** S10.E41 · (10.41)

**Original:**

$$
\big|\lVert M(z,a)-c\rVert-\lVert\mathcal{T}(z,a)-c\rVert\big|\leq\eta.
$$

**中文:**

$$
\big|\lVert M(z,a)-c\rVert-\lVert\mathcal{T}(z,a)-c\rVert\big|\leq\eta.
$$

<a id="lapa-b0367"></a>

**Source:** S10.SS7.SSS0.Px3.p2.2

**Original:**

Taking the infimum over $a$, and using $\operatorname{dist}(c,\mathcal{R}(z))=\inf_{a}\lVert\mathcal{T}(z,a)-c\rVert$,

**中文:**

对 $a$ 取下确界并使用 $\operatorname{dist}(c,\mathcal{R}(z))=\inf_{a}\lVert\mathcal{T}(z,a)-c\rVert$，

<a id="lapa-b0368"></a>

**Source:** S10.E42 · (10.42)

**Original:**

$$
\Big|\inf_{a}\lVert M(z,a)-c\rVert-\operatorname{dist}\big(c,\mathcal{R}(z)\big)\Big|\leq\eta.
$$

**中文:**

$$
\Big|\inf_{a}\lVert M(z,a)-c\rVert-\operatorname{dist}\big(c,\mathcal{R}(z)\big)\Big|\leq\eta.
$$

<a id="lapa-b0369"></a>

**Source:** S10.SS7.SSS0.Px3.p2.3

**Original:**

With the search bound,

**中文:**

再结合搜索误差界，

<a id="lapa-b0370"></a>

**Source:** S10.EGx10 · (10.43)

**Original:**

$$
\begin{gathered}\sqrt{p} \leq\inf_{a}\lVert M(z,a)-c\rVert+\delta \\ \leq\operatorname{dist}\big(c,\mathcal{R}(z)\big)+\eta+\delta,\end{gathered}
$$

**中文:**

$$
\begin{gathered}\sqrt{p} \leq\inf_{a}\lVert M(z,a)-c\rVert+\delta \\ \leq\operatorname{dist}\big(c,\mathcal{R}(z)\big)+\eta+\delta,\end{gathered}
$$

<a id="lapa-b0371"></a>

**Source:** p.28 · S10.SS7.SSS0.Px3.p2.4

**Original:**

which is the first claim. For the converse, the executed segment lands at $\mathcal{T}(z,a^{\star})$, and

**中文:**

即得第一项结论。 反过来，执行片段落在 $\mathcal{T}(z,a^{\star})$，且：

<a id="lapa-b0372"></a>

**Source:** S10.EGx11 · (10.44)

**Original:**

$$
\begin{gathered}\lVert\mathcal{T}(z,a^{\star})-c\rVert \leq\lVert M(z,a^{\star})-c\rVert+\eta\;=\;\sqrt{p}+\eta \\ \leq\operatorname{dist}\big(c,\mathcal{R}(z)\big)+2\eta+\delta \\ \leq\sqrt{\tau},\end{gathered}
$$

**中文:**

$$
\begin{gathered}\lVert\mathcal{T}(z,a^{\star})-c\rVert \leq\lVert M(z,a^{\star})-c\rVert+\eta\;=\;\sqrt{p}+\eta \\ \leq\operatorname{dist}\big(c,\mathcal{R}(z)\big)+2\eta+\delta \\ \leq\sqrt{\tau},\end{gathered}
$$

<a id="lapa-b0373"></a>

**Source:** S10.SS7.SSS0.Px3.p2.5

**Original:**

so the squared miss $m$ is at most $\tau$ and the segment counts as reached. ∎

**中文:**

因而实际偏差平方 $m$ 至多是 $\tau$，按判据该片段成功到达。证毕。

<a id="lapa-b0374"></a>

**Source:** p.28 · S10.SS7.SSS0.Px3.p3.1

**Original:**

With an accurate model and search, then, reachable subgoals are reached and every failure is a certified planned miss, which only the high level can remove. The observable model error $e=\lVert\mathcal{T}(z,a^{\star})-M(z,a^{\star})\rVert^{2}\leq\eta^{2}$ is the error on the executed plan only and bounds $\eta$ from below; it does not identify the outcome of other action segments.

**中文:**

因此当模型和搜索都准确时，可达子目标都能到达，每个失败都对应可证明的计划不足，只有高层可以消除它。 能观察到的模型误差 $e=\lVert\mathcal{T}(z,a^{\star})-M(z,a^{\star})\rVert^{2}\leq\eta^{2}$ 只针对实际执行计划，是 $\eta$ 的下界；它不能辨识其他动作片段会产生的结果。

<a id="lapa-b0375"></a>

**Source:** S10.SS7.SSS0.Px3.p4.1

**Original:**

The rule $p>e$ uses $\sqrt{e}$ as the available proxy for $\eta$: when $e\geq p$ the model errs by at least the shortfall it predicts, the certificate is void, and the segment is routed to the low level. This is the precise sense in which attribution is a heuristic for an unobserved distinction, and why its routing is validated by intervention: every update is evaluated in every domain (Sec. 5.4, Fig. 5), and the update it selects is the one that helps.

**中文:**

规则 $p>e$ 用可获得的 $\sqrt{e}$ 作为不可观测量 $\eta$ 的代理：当 $e\geq p$ 时，模型误差至少与其预判的不足同样大，证明不再成立，因此这个片段路由给低层。 这正是“归因只是对不可观测区别的启发式判断”的严格含义，也解释为何要通过干预验证路由：在每个域中评估所有更新（§5.4、图 5），检查规则所选是否确实有效。

## 11 假设检验

<a id="lapa-b0376"></a>

**Source:** S11

**Original:**

11 Checks of the Assumptions

**中文:**

11 假设检验

<a id="lapa-b0377"></a>

**Source:** p.29 · S11.p1.1

**Original:**

The analysis of Sec. 3 rests on quantities that practice data can test. This appendix reports them for the LeWM family, from the logged segments of the main study and from dedicated runs.

**中文:**

第 3 节的分析所依赖的量可以用实践数据检验。 本附录根据主实验的片段日志和专门运行的实验，报告 LeWM 系列的结果。

<a id="lapa-b0378"></a>

**Source:** S11.SS1

**Original:**

11.1 Systematic part of the landing error

**中文:**

11.1 落点误差中的系统性成分

<a id="lapa-b0379"></a>

**Source:** p.29 · S11.SS1.p1.1

**Original:**

Table 4 applies Lemma 1 to the held-out practice episodes of the round-0 landing models. At least a fifth (TwoRoom) and up to two thirds (Cube, PointMaze) of the landing error is a systematic gap that a landing model can learn, so the ratios of Table 1, which compare total errors, are not explained by a noisy low level alone.

**中文:**

表 4 对第 0 轮落点模型的留出实践回合应用引理 1。 在落点误差中，可由模型学习的系统性缺口至少占五分之一（TwoRoom），至多约三分之二（Cube、PointMaze）；因此表 1 比较总误差所得的比率不能单靠低层噪声解释。

<a id="lapa-b0380"></a>

**Source:** S11.T4

**Original:**

Table 4: How much of the landing error is systematic. $\ell$: landing error of the HWM assumption on held-out round-0 practice episodes; the held-out error of $\Phi$ bounds the dispersion of the landing from above, so their difference is a lower bound on the mean squared gap $\mathbb{E}\lVert\Delta\rVert^{2}$. Means over three high-level seeds; the share is the range over seeds.

**中文:**

表 4：落点误差中有多少是系统性的。 $\ell$ 表示 HWM 假设在第 0 轮留出实践回合上的落点误差；$\Phi$ 的留出误差给出落点离散项的上界，两者之差因此是均值缺口平方 $\mathbb{E}\lVert\Delta\rVert^{2}$ 的下界。 报告三个高层种子的均值，占比则给出种子间的范围。

<a id="lapa-b0381"></a>

**Source:** S11.T4

**Original:**

|  | $\ell$ | held-out error of $\Phi$ | lower bound on $\mathbb{E}\lVert\Delta\rVert^{2}$ | share of $\ell$ (%) |
| --- | --- | --- | --- | --- |
| Push-T | 70 | 47 | 23 | 27–36 |
| Cube | 256 | 99 | 157 | 57–69 |
| TwoRoom | 147 | 108 | 39 | 22–29 |
| Scene† | 114 | 47 | 68 | 51–68 |
| PointMaze† | 301 | 108 | 193 | 61–66 |

**中文:**

|  | $\ell$ | $\Phi$ 的留出误差 | $\mathbb{E}\lVert\Delta\rVert^{2}$ 的下界 | 占 $\ell$ 的比例（%） |
| --- | --- | --- | --- | --- |
| Push-T | 70 | 47 | 23 | 27–36 |
| Cube | 256 | 99 | 157 | 57–69 |
| TwoRoom | 147 | 108 | 39 | 22–29 |
| Scene† | 114 | 47 | 68 | 51–68 |
| PointMaze† | 301 | 108 | 193 | 61–66 |

<a id="lapa-b0382"></a>

**Source:** S11.SS2

**Original:**

11.2 The planner’s verdict and the dominant deviation

**中文:**

11.2 规划器自己的判断与主导偏离

<a id="lapa-b0383"></a>

**Source:** p.29 · S11.SS2.p1.1

**Original:**

Table 5 splits the failed segments of round-0 practice by the two criteria compared in App. 10.7: the planner’s verdict ($p>\tau$) and the dominant deviation ($p>e$). Figs. 10 and 11 (App. 8) show these segments.

**中文:**

表 5 按附录 10.7 的两种判据交叉划分第 0 轮的失败片段：规划器自己的判断（$p>\tau$）以及主导偏离（$p>e$）。 图 10 和 11（附录 8）展示了这些片段。

<a id="lapa-b0384"></a>

**Source:** p.29 · S11.T5

**Original:**

Table 5: Failed segments of round-0 practice by the planner’s verdict and the dominant deviation (% of failed segments, mean over three high-level seeds, $\tau=75$). LAPA routes by the dominant deviation ($p>e$); the last column is the share a rule based on the verdict alone would use.

**中文:**

表 5：按规划器判断和主导偏离划分第 0 轮失败片段（分母为失败片段，取三个高层种子的平均值，$\tau=75$）。 LAPA 按主导偏离（$p>e$）路由，最后一列是仅依赖规划器判断时会采用的占比。

<a id="lapa-b0385"></a>

**Source:** S11.T5

**Original:**

|  | predicted to miss ($p>\tau$) | predicted to miss ($p>\tau$) | predicted to reach ($p\leq\tau$) | predicted to reach ($p\leq\tau$) | share over seeds | share over seeds |
| --- | --- | --- | --- | --- | --- | --- |
|  | $p>e$ | $e\geq p$ | $p>e$ | $e\geq p$ | $p>e$ (LAPA) | $p>\tau$ |
| Push-T | 10.2 | 2.4 | 26.9 | 60.4 | 36.6–37.7 | 11.2–13.4 |
| Cube | 0.8 | 3.4 | 0.0 | 95.8 | 0.6–1.0 | 4.0–4.6 |
| TwoRoom | 10.0 | 10.6 | 1.0 | 78.3 | 10.2–11.6 | 20.0–21.9 |
| Scene† | 1.5 | 0.5 | 0.5 | 97.6 | 1.8–2.1 | 1.8–2.0 |
| PointMaze† | 75.3 | 16.2 | 1.0 | 7.5 | 74.7–77.8 | 91.1–92.4 |

**中文:**

|  | 预测失手（$p>\tau$） | 预测失手（$p>\tau$） | 预测到达（$p\leq\tau$） | 预测到达（$p\leq\tau$） | 跨种子的占比范围 | 跨种子的占比范围 |
| --- | --- | --- | --- | --- | --- | --- |
|  | $p>e$ | $e\geq p$ | $p>e$ | $e\geq p$ | $p>e$（LAPA） | $p>\tau$ |
| Push-T | 10.2 | 2.4 | 26.9 | 60.4 | 36.6–37.7 | 11.2–13.4 |
| Cube | 0.8 | 3.4 | 0.0 | 95.8 | 0.6–1.0 | 4.0–4.6 |
| TwoRoom | 10.0 | 10.6 | 1.0 | 78.3 | 10.2–11.6 | 20.0–21.9 |
| Scene† | 1.5 | 0.5 | 0.5 | 97.6 | 1.8–2.1 | 1.8–2.0 |
| PointMaze† | 75.3 | 16.2 | 1.0 | 7.5 | 74.7–77.8 | 91.1–92.4 |

<a id="lapa-b0386"></a>

**Source:** S11.SS3

**Original:**

11.3 Drift of the landing kernel under low-level adaptation

**中文:**

11.3 低层适配后落点核的漂移

<a id="lapa-b0387"></a>

**Source:** S11.SS3.p1.1

**Original:**

Table 6 tests the concern of App. 10.6 on held-out evaluation tasks with the HWM-style planner, so that the commands differ only through the visited states: $\Phi_{r0}$, fit on segments executed with the offline low level $M_{0}$, is evaluated on segments executed with $M_{0}$ and with the adapted $M_{1}$.

**中文:**

表 6 在留出评估任务上用 HWM 式规划器检查附录 10.6 的疑虑，使下达命令的差异只来自访问状态的不同：用离线低层 $M_{0}$ 执行片段拟合的 $\Phi_{r0}$，在用 $M_{0}$ 和适配后的 $M_{1}$ 执行的片段上分别评估。

<a id="lapa-b0388"></a>

**Source:** p.30 · S11.T6

**Original:**

Table 6: The round-0 landing model on segments of the adapted low level. Mean squared landing error; $\ell$ is the error of the HWM assumption. Last two columns: on a held-out half of the $M_{1}$ tasks, a landing model fit on the other half of the $M_{1}$ segments (one member, 3k steps, no pseudo-labels) against $\Phi_{r0}$.

**中文:**

表 6：第 0 轮落点模型在适配后低层片段上的表现。 度量为落点均方误差；$\ell$ 表示 HWM 默认假设的误差。 最后两列在一半留出的 $M_{1}$ 任务上，将另一半 $M_{1}$ 片段拟合的单成员落点模型（3000 步，无伪标签）与 $\Phi_{r0}$ 对比。

<a id="lapa-b0389"></a>

**Source:** S11.T6

**Original:**

|  | segments of $M_{0}$ | segments of $M_{0}$ | segments of $M_{1}$ | segments of $M_{1}$ | $M_{1}$, held-out half | $M_{1}$, held-out half |
| --- | --- | --- | --- | --- | --- | --- |
|  | $\ell$ | $\Phi_{r0}$ | $\ell$ | $\Phi_{r0}$ | $\Phi$ fit on $M_{1}$ | $\Phi_{r0}$ |
| Push-T | 79 | 54 | 75 | 54 | 62 | 55 |
| TwoRoom | 119 | 93 | 102 | 91 | 101 | 90 |
| Cube | 252 | 96 | 232 | 146 | 161 | 146 |
| Scene† | 106 | 54 | 102 | 60 | 64 | 60 |

**中文:**

|  | $M_{0}$ 的片段 | $M_{0}$ 的片段 | $M_{1}$ 的片段 | $M_{1}$ 的片段 | $M_{1}$，留出的一半 | $M_{1}$，留出的一半 |
| --- | --- | --- | --- | --- | --- | --- |
|  | $\ell$ | $\Phi_{r0}$ | $\ell$ | $\Phi_{r0}$ | 在 $M_{1}$ 上拟合的 $\Phi$ | $\Phi_{r0}$ |
| Push-T | 79 | 54 | 75 | 54 | 62 | 55 |
| TwoRoom | 119 | 93 | 102 | 91 | 101 | 90 |
| Cube | 252 | 96 | 232 | 146 | 161 | 146 |
| Scene† | 106 | 54 | 102 | 60 | 64 | 60 |

<a id="lapa-b0390"></a>

**Source:** S11.SS3.p2.1

**Original:**

On Push-T, TwoRoom and Scene, $\Phi_{r0}$ is about as accurate on segments of the adapted low level as on those it was fit on (54 and 54, 93 and 91, 54 and 60), and more accurate than a model fit on half of the new segments: there the drift $d$ of Lemma 3 is small against the gap. On Cube, its error rises from 96 to 146 while $\ell$ barely changes (252 and 232). Low-level adaptation, which cuts Cube’s low-level model error tenfold (Table 19), changes the landing kernel there, which is the case Lemma 3 warns about.

**中文:**

Push-T、TwoRoom、Scene 中，$\Phi_{r0}$ 在适配后低层片段上的误差与原拟合分布相近（54 对 54、93 对 91、54 对 60），且比仅在半数新片段上拟合的模型更准；这些域上引理 3 的漂移 $d$ 相对缺口很小。 在 Cube 上误差由 96 升到 146，而 $\ell$ 变化较小（252 和 232）。 低层适配使 Cube 的低层模型误差缩小十倍（表 19），却改变了落点核；这正是引理 3 提醒的情形。

<a id="lapa-b0391"></a>

**Source:** S11.SS4

**Original:**

11.4 Re-commanding landings

**中文:**

11.4 将实际落点重新作为命令

<a id="lapa-b0392"></a>

**Source:** p.30 · S11.SS4.p1.1

**Original:**

Hindsight pseudo-labels are unbiased if the controller lands where it is re-commanded (Lemma 2). We test this directly on PointMaze, where the simulator state can be reset. At each segment of 30 practice episodes (high-level model 0, $G\in\{50,100\}$, round-0 planner or planner with $\Phi$) the agent executes its command $c$ and lands at $y$; from the same state it then executes the command $y$ and lands at $y^{\prime}$, and executes $c$ once more and lands at $y^{\prime\prime}$, a second draw of the CEM planner’s random stream; the episode continues from $y$.

**中文:**

若重新以落点为命令时控制器仍落在那里，则事后伪标签无偏（引理 2）。 在可以复位模拟器状态的 PointMaze 中，我们直接检验这个条件。 对 30 个练习回合的每段（高层模型 0，$G\in\{50,100\}$，第 0 轮规划器或加入 $\Phi$ 的规划器），先执行命令 $c$ 并落在 $y$；从相同初始状态再执行命令 $y$ 并落在 $y^{\prime}$，然后再次执行 $c$、以 CEM 随机流的第二次抽样落在 $y^{\prime\prime}$；回合从 $y$ 继续。

<a id="lapa-b0393"></a>

**Source:** p.30 · S11.T7

**Original:**

Table 7: Re-commanding a landing on PointMaze (subgoal segments; squared latent distance, $\tau=75$). The HWM assumption $\lVert y-c\rVert^{2}$ against the self-landing gap $\lVert y^{\prime}-y\rVert^{2}$, which hindsight pseudo-labels assume to be zero, and the controller’s run-to-run spread for one command, $\lVert y^{\prime\prime}-y\rVert^{2}$.

**中文:**

表 7：在 PointMaze 将实际落点重新作为命令（子目标片段，潜空间平方距离，$\tau=75$）。 比较 HWM 的默认假设 $\lVert y-c\rVert^{2}$、伪标签假定为零的自落点缺口 $\lVert y^{\prime}-y\rVert^{2}$，以及同一命令重复运行时的波动 $\lVert y^{\prime\prime}-y\rVert^{2}$。

<a id="lapa-b0394"></a>

**Source:** S11.T7

**Original:**

|  |  | subgoal $c$: $\lVert y-c\rVert^{2}$ | subgoal $c$: $\lVert y-c\rVert^{2}$ | subgoal $c$: $\lVert y-c\rVert^{2}$ | re-commanded landing: $\lVert y^{\prime}-y\rVert^{2}$ | re-commanded landing: $\lVert y^{\prime}-y\rVert^{2}$ | re-commanded landing: $\lVert y^{\prime}-y\rVert^{2}$ | same command again: $\lVert y^{\prime\prime}-y\rVert^{2}$ | same command again: $\lVert y^{\prime\prime}-y\rVert^{2}$ | same command again: $\lVert y^{\prime\prime}-y\rVert^{2}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| planner | segments | median | mean | $\leq\tau$ (%) | median | mean | $\leq\tau$ (%) | median | mean | $\leq\tau$ (%) |
| round 0, $G{=}50$ | 65 | 236 | 223 | 12 | 1.73 | 40 | 92 | 1.95 | 50 | 83 |
| round 0, $G{=}100$ | 164 | 232 | 221 | 12 | 1.97 | 28 | 92 | 1.89 | 33 | 89 |
| with $\Phi$, $G{=}50$ | 66 | 169 | 176 | 17 | 1.32 | 32 | 92 | 1.13 | 31 | 91 |
| with $\Phi$, $G{=}100$ | 169 | 216 | 209 | 15 | 1.63 | 29 | 92 | 1.35 | 40 | 87 |

**中文:**

|  |  | 子目标 $c$：$\lVert y-c\rVert^{2}$ | 子目标 $c$：$\lVert y-c\rVert^{2}$ | 子目标 $c$：$\lVert y-c\rVert^{2}$ | 再次以落点为命令：$\lVert y^{\prime}-y\rVert^{2}$ | 再次以落点为命令：$\lVert y^{\prime}-y\rVert^{2}$ | 再次以落点为命令：$\lVert y^{\prime}-y\rVert^{2}$ | 再次下达相同命令：$\lVert y^{\prime\prime}-y\rVert^{2}$ | 再次下达相同命令：$\lVert y^{\prime\prime}-y\rVert^{2}$ | 再次下达相同命令：$\lVert y^{\prime\prime}-y\rVert^{2}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 规划器 | 片段数 | 中位数 | 均值 | $\leq\tau$ (%) | 中位数 | 均值 | $\leq\tau$ (%) | 中位数 | 均值 | $\leq\tau$ (%) |
| 第 0 轮，$G{=}50$ | 65 | 236 | 223 | 12 | 1.73 | 40 | 92 | 1.95 | 50 | 83 |
| 第 0 轮，$G{=}100$ | 164 | 232 | 221 | 12 | 1.97 | 28 | 92 | 1.89 | 33 | 89 |
| 带 $\Phi$，$G{=}50$ | 66 | 169 | 176 | 17 | 1.32 | 32 | 92 | 1.13 | 31 | 91 |
| 带 $\Phi$，$G{=}100$ | 169 | 216 | 209 | 15 | 1.63 | 29 | 92 | 1.35 | 40 | 87 |

<a id="lapa-b0395"></a>

**Source:** p.27 · S11.SS4.p2.1

**Original:**

Re-commanding a landing lands within the controller’s own run-to-run spread of that landing (Table 7; medians 1.3–2.0 against 1.1–2.0, 92% within $\tau$ against 83–91%), whereas the subgoal misses the landing by a median of 169–236 (12–17% within $\tau$). On PointMaze the controller is thus idempotent on its landings up to its own noise, the condition under which the pseudo-labels are unbiased. The undershoot model of Proposition 3 violates this condition by construction, because it undershoots every command, including reachable ones; the measured controller undershoots the subgoals it cannot reach and reaches the points it has reached before.

**中文:**

重新下达落点后产生的偏差接近控制器自身对该落点的运行间波动（表 7；中位数 1.3–2.0 对 1.1–2.0；落在 $\tau$ 内的比例为 92% 对 83–91%）；反之，原子目标偏离落点的距离中位数为 169–236（只有 12–17% 在 $\tau$ 内）。 所以在 PointMaze，除自身噪声外，控制器在落点上近似幂等，满足伪标签无偏的条件。 命题 3 的模型按构造对每个命令都欠达，包括可达命令，所以不满足这一条件；实际测得的控制器对难以到达的子目标欠达，但能再次抵达曾到过的位置。

<a id="lapa-b0396"></a>

**Source:** S11.SS5

**Original:**

11.5 Goal hand-off and pseudo-labels in the planner

**中文:**

11.5 最终目标交付与规划器中的伪标签

<a id="lapa-b0397"></a>

**Source:** p.30 · S11.SS5.p1.1

**Original:**

Table 8 evaluates two variants of the round-0 planner with $\Phi$ on the 1,000 held-out PointMaze tasks, each against the direct hand-off of the body (when the best plan arrives within one segment, the low level receives $z_{g}$ itself), run on the same server with the same CEM random streams (verified hand-off: high-level models 0–2; no pseudo-labels: model 0). $\Phi$-verified hand-off: when the best plan’s first landing is its closest ($k^{\star}=0$), $z_{g}$ is sent only if $\Phi$ predicts that it lands at least as close to the goal as the optimised subgoal (Remark 3). No pseudo-labels: $\Phi$ refit on the same round-0 practice without hindsight pseudo-labels ($w=0$; held-out error on executed pairs 101 instead of 113).

**中文:**

表 8 在 1000 个 PointMaze 留出任务上检验带 $\Phi$ 的第 0 轮规划器的两个变体。各自与正文的直接交付对照（最优计划若一段到达，就向低层发送 $z_{g}$ 本身），使用相同服务器与 CEM 随机流；核验交付使用高层模型 0–2，无伪标签使用模型 0。 $\Phi$ 核验交付：若最优计划首段落点离目标最近（$k^{\star}=0$），仅当 $\Phi$ 预计直接交付至少和优化子目标一样接近目标时，才下达 $z_{g}$（注 3）。 无伪标签：在相同的第 0 轮实践上重新拟合 $\Phi$，不加事后伪标签（$w=0$；执行对留出误差为 101 而非 113）。

<a id="lapa-b0398"></a>

**Source:** p.31 · S11.T8

**Original:**

Table 8: Planner variants on PointMaze (success in %, 250 tasks per goal offset and high-level model; $\Delta$: paired difference to the direct hand-off on the same models, tasks, server and CEM random streams, in points, bootstrap 95% CI over tasks and sign test on discordant tasks). Direct hand-off: success over models 0–2. Changed: share of all segments in which the verified hand-off sent the optimised subgoal instead of $z_{g}$.

**中文:**

表 8：PointMaze 规划器变体（成功率 %，每个目标时距、每个高层模型各 250 题；$\Delta$ 表示相对直接交付的百分点差，模型、任务、服务器和 CEM 随机流均配对；按任务给出自助法 95% 置信区间，并在结果不一致的任务上做符号检验）。 Direct hand-off：模型 0–2 的直接交付成功率。 Changed：核验交付用优化子目标替换 $z_{g}$ 的片段占全部片段的比例。

<a id="lapa-b0399"></a>

**Source:** S11.T8

**Original:**

|  | direct | $\Phi$-verified hand-off (models 0–2) | $\Phi$-verified hand-off (models 0–2) | $\Phi$-verified hand-off (models 0–2) | $\Phi$-verified hand-off (models 0–2) | no pseudo-labels (model 0) | no pseudo-labels (model 0) | no pseudo-labels (model 0) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | success | success | changed | $\Delta$ [95% CI] | $p$ | success | $\Delta$ [95% CI] | $p$ |
| $G{=}25$ | 46.8 | 49.7 | 31.5 | +2.9 [+1.3, +4.7] | $<$0.001 | 47.6 | +4.0 [-2.4, +10.4] | 0.275 |
| $G{=}50$ | 38.7 | 41.5 | 12.9 | +2.8 [+0.5, +5.1] | 0.022 | 33.6 | -7.2 [-14.0, -0.4] | 0.044 |
| $G{=}100$ | 34.9 | 34.7 | 7.8 | -0.3 [-3.2, +2.7] | 0.929 | 38.0 | +4.8 [-1.2, +11.2] | 0.169 |
| $G{=}150$ | 42.4 | 46.1 | 8.9 | +3.7 [+0.8, +6.7] | 0.018 | 41.6 | +0.0 [-6.0, +6.0] | 1.000 |
| pooled | 40.7 | 43.0 | – | +2.3 [+1.1, +3.6] | $<$0.001 | 40.2 | +0.4 [-2.7, +3.5] | 0.854 |

**中文:**

|  | 直接交付 | 用 $\Phi$ 核验交付（模型 0–2） | 用 $\Phi$ 核验交付（模型 0–2） | 用 $\Phi$ 核验交付（模型 0–2） | 用 $\Phi$ 核验交付（模型 0–2） | 无伪标签（模型 0） | 无伪标签（模型 0） | 无伪标签（模型 0） |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | 成功率 | 成功率 | 改变命令的比例 | $\Delta$ [95% 置信区间] | $p$ | 成功率 | $\Delta$ [95% 置信区间] | $p$ |
| $G{=}25$ | 46.8 | 49.7 | 31.5 | +2.9 [+1.3, +4.7] | $<$0.001 | 47.6 | +4.0 [-2.4, +10.4] | 0.275 |
| $G{=}50$ | 38.7 | 41.5 | 12.9 | +2.8 [+0.5, +5.1] | 0.022 | 33.6 | -7.2 [-14.0, -0.4] | 0.044 |
| $G{=}100$ | 34.9 | 34.7 | 7.8 | -0.3 [-3.2, +2.7] | 0.929 | 38.0 | +4.8 [-1.2, +11.2] | 0.169 |
| $G{=}150$ | 42.4 | 46.1 | 8.9 | +3.7 [+0.8, +6.7] | 0.018 | 41.6 | +0.0 [-6.0, +6.0] | 1.000 |
| 合并 | 40.7 | 43.0 | – | +2.3 [+1.1, +3.6] | $<$0.001 | 40.2 | +0.4 [-2.7, +3.5] | 0.854 |

<a id="lapa-b0400"></a>

**Source:** p.30 · S11.SS5.p2.1

**Original:**

The verified hand-off changes the executed command in 48–68% of the $k^{\star}=0$ segments (8–32% of all segments) and raises success by $+2.3$ points pooled ([1.1, 3.6], $p<0.001$), with gains at $G=25$, 50 and 150 ($+2.9$, $+2.8$ and $+3.7$; $p\leq 0.022$). Restoring Proposition 3(i) in the final approach thus pays off as the proposition predicts. The results in the body use the direct hand-off, which was fixed before the held-out domains were added, so they do not include this gain; changing the rule afterwards would void the held-out protocol. Proposition 3(i) is stated for their subgoal segments (Remark 3). Dropping the pseudo-labels changes pooled success by $+0.4$ points (n.s.); the only significant difference per goal offset favours them ($-7.2$ at $G{=}50$, $p=0.044$). The body uses $w=1$, the setting fixed before this test.

**中文:**

核验交付在 $k^{\star}=0$ 片段的 48–68%（全部片段的 8–32%）中改变了实际命令，合并成功率提高 $+2.3$ 个百分点（[1.1, 3.6]，$p<0.001$）；在 $G=25$、50、150 均有增益（$+2.9$、$+2.8$、$+3.7$；$p\leq 0.022$）。 因此在最终接近阶段恢复命题 3(i) 的补偿，确实如命题所预言的那样有益。 正文仍用直接交付，因为这项设置在加入留出域以前已固定；这些成绩不含此额外增益，事后更改会破坏留出协议。 命题 3(i) 只对这些规划器的子目标片段作陈述（注 3）。 去掉伪标签使合并成功率变化 $+0.4$ 个百分点（不显著）；分目标时距比较，唯一显著的差异有利于使用伪标签（$-7.2$，出现在 $G{=}50$，$p=0.044$）。 正文使用 $w=1$，这是本检验之前固定的设置。

## 12 实现细节

<a id="lapa-b0401"></a>

**Source:** S12

**Original:**

12 Implementation Details

**中文:**

12 实现细节

<a id="lapa-b0402"></a>

**Source:** S12.SS1

**Original:**

12.1 World models and low-level planner

**中文:**

12.1 世界模型与低层规划器

<a id="lapa-b0403"></a>

**Source:** p.31 · S12.SS1.p1.1

**Original:**

All domains use LeWM (Maes et al., 2026): a ViT-tiny/14 encoder at $224\times 224$ pixels whose CLS token is projected to a 192-dimensional latent, an autoregressive transformer predictor (6 layers, 16 heads, MLP width 2048) over a three-frame history, and an action encoder that embeds one action token of five primitive actions. For Push-T, Cube and TwoRoom we use the released checkpoints and datasets; for Scene and PointMaze we train LeWM ourselves with the official recipe (App. 7). The world model stays frozen except in low-level adaptation.

**中文:**

所有域使用 LeWM（Maes 等，2026）：$224\times 224$ 像素输入的 ViT-tiny/14 将 CLS token 投影为 192 维隐状态；自回归 Transformer 预测器基于三帧历史，6 层、16 头、MLP 宽 2048；动作编码器把五个原始动作编码成一个动作 token。 Push-T、Cube、TwoRoom 使用发布的检查点和数据；Scene 与 PointMaze 按官方配方自行训练（附录 7）。 除低层适配外，世界模型保持冻结。

<a id="lapa-b0404"></a>

**Source:** p.31 · S12.SS1.p2.1

**Original:**

The low level is LeWM’s CEM planner under its public evaluation protocol: a plan is five action tokens (25 primitive steps), CEM uses 300 samples, 30 iterations and 30 elites with an initial standard deviation of 1 in the standardised action space, the cost is the squared distance between the predicted terminal latent and the target, and the elite mean of the last iteration is executed open loop for the whole segment. Primitive actions are de-standardised with the population mean and standard deviation of the offline actions. The weak controller of the controller-strength study uses 50 samples, 10 iterations and 5 elites.

**中文:**

低层使用 LeWM 公开评估协议的 CEM：一个计划含五个动作 token（25 个原始步），300 个样本、30 轮迭代、30 个精英样本，标准化动作空间中的初始标准差为 1；代价为预测终点隐状态与目标的平方距离，最后一轮精英均值在整段内开环执行。 原始动作按离线动作的总体均值与标准差反标准化。 控制器强度实验中的弱控制器使用 50 个样本、10 轮迭代和 5 个精英。

<a id="lapa-b0405"></a>

**Source:** p.31 · S12.T9

**Original:**

Table 9: Hyperparameters (identical in all domains unless stated).

**中文:**

表 9：超参数（除非另注，各域相同）。

<a id="lapa-b0406"></a>

**Source:** p.31 · S12.T9

**Original:**

| Component | Setting | Value |
| --- | --- | --- |
| World model (LeWM) | encoder / latent | ViT-tiny/14 at $224^{2}$ / 192-d CLS projection |
|  | predictor | 6 layers, 16 heads, MLP 2048, history 3 frames |
|  | action token | 5 primitive actions (frameskip 5) |
| Low-level planner | CEM | 300 samples, 30 iterations, 30 elites, init. std 1 |
|  | horizon / execution | 5 tokens = 25 steps, executed open loop |
|  | weak controller (App. 14.3) | 50 samples, 10 iterations, 5 elites |
| High level $f_{H}$ | macro encoder | MLP $25\|a\|\to 512\to 512\to 8$, non-affine BatchNorm |
|  | predictor | residual MLP, 4 blocks of width 1024, FiLM by $u$ |
|  | training | AdamW $3\cdot 10^{-4}$, wd $10^{-4}$, batch 2048, 3-segment free rollouts |
|  | steps | Push-T 8k (of 30k schedule), others 10k |
| High-level planner | CEM | 1000 samples, 20 iterations, 50 elites, $K=6$, $u\in[-3,3]^{8}$ |
| Landing model $\Phi$ | network | 3-layer MLP, width 1024, LayerNorm, GELU, zero-init residual |
|  | ensemble / data | 5 bootstrap members, hindsight pseudo-labels ($w=1$) |
|  | training | AdamW $5\cdot 10^{-4}$, wd $10^{-4}$, batch 512 per member, 6k steps |
| Low-level adaptation | trained parts | predictor, action encoder, prediction projector |
|  | training | AdamW $3\cdot 10^{-5}$, batch 256 (half agent, half demonstrator), 3k steps |
| Miss penalty $\kappa$ | network / training | as $\Phi$ (5 members), 4k steps, learning rate $10^{-3}$, $\lambda=0.3$ |
| Relabelled $f_{H}$ | training | predictor only, AdamW $10^{-4}$, 1:1 agent/demonstrator, best held-out landing |
| Attribution | reach threshold / routing | $\tau=75$, $\rho_{H}=5\%$, $\rho_{L}=50\%$ |
| Practice | per round | 600 episodes ($G\in\{50,100,150\}$); TwoRoom 400 ($G\in\{50,100\}$) |
| Evaluation | tasks | 250 per goal offset (5 seeds $\times$ 50), budget $2G$, 3 high-level seeds |

**中文:**

| 组件 | 设置项 | 取值 |
| --- | --- | --- |
| 世界模型（LeWM） | 编码器 / 潜空间 | 输入 $224^{2}$ 的 ViT-tiny/14；CLS 投影至 192 维 |
|  | 预测器 | 6 层、16 头、MLP 宽 2048、历史 3 帧 |
|  | 动作 token | 5 个原始动作（跳帧 5） |
| 低层规划器 | CEM | 300 样本、30 轮、30 精英，初始标准差 1 |
|  | 规划时域 / 执行 | 5 个 token＝25 步，开环执行 |
|  | 弱控制器（附录 14.3） | 50 样本、10 轮、5 精英 |
| 高层 $f_{H}$ | 宏编码器 | MLP $25\|a\|\to 512\to 512\to 8$，无仿射参数的 BatchNorm |
|  | 预测器 | 残差 MLP，4 个宽 1024 的块，用 $u$ 做 FiLM 调制 |
|  | 训练 | AdamW $3\cdot 10^{-4}$，权重衰减 $10^{-4}$，批大小 2048，自由展开 3 段 |
|  | 步数 | Push-T 8000 步（三万步日程），其余一万步 |
| 高层规划器 | CEM | 1000 样本、20 轮、50 精英，$K=6$，$u\in[-3,3]^{8}$ |
| 落点模型 $\Phi$ | 网络 | 三层 MLP、宽 1024、LayerNorm、GELU，残差零初始化 |
|  | 集成 / 数据 | 5 个自助采样成员，事后伪标签（$w=1$） |
|  | 训练 | AdamW $5\cdot 10^{-4}$，权重衰减 $10^{-4}$，每成员批大小 512，6000 步 |
| 低层适配 | 训练的部件 | 预测器、动作编码器、预测投影器 |
|  | 训练 | AdamW $3\cdot 10^{-5}$，批大小 256（智能体与示范者各半），3000 步 |
| 偏差惩罚 $\kappa$ | 网络 / 训练 | 同 $\Phi$（5 成员），4000 步，学习率 $10^{-3}$，$\lambda=0.3$ |
| 重标的 $f_{H}$ | 训练 | 仅预测器，AdamW $10^{-4}$，自身与示范样本 1:1，按留出落点误差选最优 |
| 失败归因 | 到达阈值 / 路由 | $\tau=75$, $\rho_{H}=5\%$, $\rho_{L}=50\%$ |
| 实践 | 每轮 | 600 回合（$G\in\{50,100,150\}$）；TwoRoom 为 400（$G\in\{50,100\}$） |
| 评估 | 任务 | 每个目标时距 250 题（5 个种子 $\times$ 50），预算 $2G$，3 个高层种子 |

<a id="lapa-b0407"></a>

**Source:** S12.SS2

**Original:**

12.2 High level

**中文:**

12.2 高层

<a id="lapa-b0408"></a>

**Source:** p.32 · S12.SS2.p1.1

**Original:**

The HWM-style high level shares the low level’s latent space. A macro encoder (MLP $25\cdot|a|\to 512\to 512\to 8$ with GELU, followed by a non-affine batch normalisation) maps the five action tokens of a segment to a macro-action $u\in\mathbb{R}^{8}$; normalising $u$ lets the planner search $u\sim\mathcal{N}(0,I)$. The predictor $f_{H}(z,u)=z+W\,\mathrm{LN}(h_{4})$ is a residual MLP with four blocks of width 1024 in which $u$ modulates every block (FiLM-style scale and shift), and whose output layer is zero-initialised. Both are trained jointly on free three-segment rollouts of the training split with the mean squared latent error (AdamW, learning rate $3\cdot 10^{-4}$, weight decay $10^{-4}$, batch 2048, 1k warm-up steps and cosine decay, Gaussian input noise of standard deviation 0.05 on the start latent); Push-T trains for 8k of a 30k-step schedule, all other domains for 10k steps. The checkpoint with the lowest held-out loss is kept. The high-level planner runs CEM over $K=6$ macro-actions (1000 samples, 20 iterations, 50 elites, $u$ clipped to $[-3,3]$) with cost $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$; when the best plan’s closest predicted landing is the first one ($k^{\star}=0$), it sends the goal itself to the low level, with or without $\Phi$ (Remark 3).

**中文:**

HWM 式高层与低层共用潜空间。 宏编码器（MLP $25\cdot|a|\to 512\to 512\to 8$、GELU，接不含仿射参数的批归一化）把每段五个动作 token 映成宏动作 $u\in\mathbb{R}^{8}$；对 $u$ 归一化后，规划器可在 $u\sim\mathcal{N}(0,I)$ 搜索。 预测器 $f_{H}(z,u)=z+W\,\mathrm{LN}(h_{4})$ 为四个宽 1024 的残差块，每块由 $u$ 以 FiLM 式缩放和平移调制，输出层零初始化。 二者用训练集的三段自由展开联合训练，以潜空间均方误差为目标（AdamW，学习率 $3\cdot 10^{-4}$、权重衰减 $10^{-4}$、批大小 2048、预热 1000 步后余弦衰减，起始隐状态上加标准差 0.05 的高斯噪声）。Push-T 在三万步日程中训练前 8000 步，其他域训练一万步。 保留留出损失最低的检查点。 高层规划器用 CEM 搜索 $K=6$ 个宏动作（1000 样本、20 轮、50 精英，把 $u$ 裁剪到 $[-3,3]$），代价为 $\min_{k}\lVert z_{k}-z_{g}\rVert^{2}$；若最优计划首个预测落点离目标最近（$k^{\star}=0$），无论有无 $\Phi$ 都把目标本身交付给低层（注 3）。

<a id="lapa-b0409"></a>

**Source:** S12.SS3

**Original:**

12.3 Landing model, low-level adaptation and baselines

**中文:**

12.3 落点模型、低层适配与基线

<a id="lapa-b0410"></a>

**Source:** S12.SS3.SSS0.Px1

**Original:**

$\Phi$.

**中文:**

$\Phi$。

<a id="lapa-b0411"></a>

**Source:** S12.SS3.SSS0.Px1.p1.1

**Original:**

Three-layer MLP (width 1024, LayerNorm, GELU) on $[z_{t},\hat{z}^{\mathrm{sub}},\hat{z}^{\mathrm{sub}}-z_{t}]$ with a zero-initialised residual output (Eq. 3); five members trained on bootstrap resamples of the practice segments for 6k steps (AdamW, learning rate $5\cdot 10^{-4}$, weight decay $10^{-4}$, batch 512 per member, gradient clipping at 1), with one hindsight pseudo-label $(z_{t},z^{\mathrm{real}})\mapsto z^{\mathrm{real}}$ per executed pair and loss weight $w=1$ (App. 10.5). One-tenth of the practice episodes is held out to report the landing error on executed pairs.

**中文:**

以 $[z_{t},\hat{z}^{\mathrm{sub}},\hat{z}^{\mathrm{sub}}-z_{t}]$ 为输入的三层 MLP（宽 1024、LayerNorm、GELU），残差输出零初始化（式 3）；对实践片段做自助重采样，训练五个集成成员，各 6000 步（AdamW，学习率 $5\cdot 10^{-4}$、权重衰减 $10^{-4}$、每成员批大小 512，梯度裁剪至 1）；每对执行样本配一对事后伪标签 $(z_{t},z^{\mathrm{real}})\mapsto z^{\mathrm{real}}$，损失权重 $w=1$（附录 10.5）。 留出十分之一实践回合，以实际执行对报告落点误差。

<a id="lapa-b0412"></a>

**Source:** S12.SS3.SSS0.Px2

**Original:**

Low-level adaptation.

**中文:**

低层适配。

<a id="lapa-b0413"></a>

**Source:** p.32 · S12.SS3.SSS0.Px2.p1.1

**Original:**

The predictor, action encoder and prediction projector of $M$ are fine-tuned for 3k steps (AdamW, learning rate $3\cdot 10^{-5}$, batch 256 with half agent segments and half demonstrator windows) on the squared error of the five-token open-loop rollout from the segment’s first latent to its last, in evaluation mode (batch-norm statistics fixed), so the loss is exactly the planner-time model error. The demonstrator-data control uses only demonstrator windows.

**中文:**

用从片段首个隐状态到末个隐状态的五 token 开环展开平方误差，对 $M$ 的预测器、动作编码器和预测投影器微调 3000 步（AdamW，学习率 $3\cdot 10^{-5}$、批大小 256，其中自身片段和示范窗口各半）；采用评估模式固定批归一化统计量，故损失正是规划时所关心的模型误差。 示范数据对照只用示范窗口。

<a id="lapa-b0414"></a>

**Source:** S12.SS3.SSS0.Px3

**Original:**

Demonstrator-data $\Phi$.

**中文:**

用示范数据训练的 $\Phi$。

<a id="lapa-b0415"></a>

**Source:** S12.SS3.SSS0.Px3.p1.1

**Original:**

The same regression on 100k pairs $(z_{t},\,f_{H}(z_{t},\mathrm{enc}(a_{t:t+5})))\mapsto z_{t+5}$ from the training split: the high level’s prediction for the demonstrator’s own macro-action, and where the demonstrator actually went.

**中文:**

在训练集的十万对 $(z_{t},\,f_{H}(z_{t},\mathrm{enc}(a_{t:t+5})))\mapsto z_{t+5}$ 上做相同回归：一项是高层对示范者自身宏动作的预测，另一项是示范者的实际落点。

<a id="lapa-b0416"></a>

**Source:** S12.SS3.SSS0.Px4

**Original:**

Miss penalty $\kappa$.

**中文:**

偏差惩罚 $\kappa$。

<a id="lapa-b0417"></a>

**Source:** p.32 · S12.SS3.SSS0.Px4.p1.1

**Original:**

An ensemble (5 members, 4k steps, hindsight pairs) regresses the miss $m$ on $(z_{t},\hat{z}^{\mathrm{sub}})$; the planner adds $\lambda\sum_{j\leq k}\kappa(z_{j},\hat{z}_{j+1})$ to the cost of reaching step $k$, with $\lambda=0.3$ chosen on Push-T training tasks for seed 0 and reused unchanged.

**中文:**

集成模型（5 成员、4000 步、事后样本对）用 $(z_{t},\hat{z}^{\mathrm{sub}})$ 作为输入回归实际偏差 $m$；规划器在到达步 $k$ 的代价中加上 $\lambda\sum_{j\leq k}\kappa(z_{j},\hat{z}_{j+1})$；参数 $\lambda=0.3$ 在种子 0 的 Push-T 训练任务中选定，之后不变。

<a id="lapa-b0418"></a>

**Source:** S12.SS3.SSS0.Px5

**Original:**

Relabelled high level.

**中文:**

重标高层。

<a id="lapa-b0419"></a>

**Source:** p.32 · S12.SS3.SSS0.Px5.p1.1

**Original:**

$f_{H}$’s predictor is fine-tuned on the practice segments relabelled as $(z_{t},\mathrm{enc}(a^{\star}))\mapsto z^{\mathrm{real}}$, i.e. the macro-action the agent actually executed and the latent it actually reached, mixed 1:1 with demonstrator windows (3k steps, learning rate $10^{-4}$); the macro encoder is frozen so that the search space stays $\mathcal{N}(0,I)$, and the checkpoint with the lowest held-out landing error is kept. The planner commands and predicts with the relabelled model.

**中文:**

用重标为 $(z_{t},\mathrm{enc}(a^{\star}))\mapsto z^{\mathrm{real}}$ 的实践片段对 $f_{H}$ 的预测器微调，即实际执行的宏动作与实际到达的隐状态，与示范窗口 1:1 混合（3000 步，学习率 $10^{-4}$）；宏编码器冻结，保持搜索空间 $\mathcal{N}(0,I)$ 不变，并保留留出落点误差最低的检查点。 规划器用重标模型同时下达命令和预测后果。

<a id="lapa-b0420"></a>

**Source:** S12.SS4

**Original:**

12.4 Practice, attribution and routing

**中文:**

12.4 实践、归因与更新路由

<a id="lapa-b0421"></a>

**Source:** p.32 · S12.SS4.p1.1

**Original:**

Practice tasks are drawn from the training split only (start state of a training episode, goal $G$ steps later), with $G\in\{50,100,150\}$ (TwoRoom: $\{50,100\}$), four seeds and 50 episodes per $G$, i.e. 600 episodes per round (400 on TwoRoom). A segment counts as reached if $m\leq\tau=75$; failed segments are split by $p>e$ (Eq. 2; App. 10.7). Only fully executed segments that pursued a subgoal (not the final goal) enter attribution. The thresholds are $\rho_{H}=5\%$ and $\rho_{L}=50\%$; App. 14.5 shows that the decisions are identical for $\tau\in\{50,75,100\}$.

**中文:**

实践任务只从训练划分抽取（训练回合中的初态及 $G$ 步后的目标），$G\in\{50,100,150\}$（TwoRoom：$\{50,100\}$），四个种子、每个 $G$ 取 50 个回合，每轮共 600 个（TwoRoom 为 400）。 若 $m\leq\tau=75$ 则该段算作到达；失败段按 $p>e$ 分类（式 2、附录 10.7）。 归因只统计完整执行且追踪子目标（而非最终目标）的片段。 门限取 $\rho_{H}=5\%$ 与 $\rho_{L}=50\%$；附录 14.5 说明在 $\tau\in\{50,75,100\}$ 下决策一致。

## 13 统计分析

<a id="lapa-b0422"></a>

**Source:** S13

**Original:**

13 Statistical Analysis

**中文:**

13 统计分析

<a id="lapa-b0423"></a>

**Source:** S13.SS0.SSS0.Px1

**Original:**

Unit of analysis.

**中文:**

分析单位。

<a id="lapa-b0424"></a>

**Source:** S13.SS0.SSS0.Px1.p1.1

**Original:**

The unit is the task $(G,\text{evaluation seed},\text{start row})$: 250 tasks per goal offset, identical for every method. Each method that depends on the high level is run with each of the three high-level models; a method’s outcome on a task is its success averaged over the high-level seeds it was run with (flat CEM has no high level). For a comparison between methods $a$ and $b$, the per-task difference is averaged over the high-level seeds both have. Counting each task once keeps the test valid when the same tasks recur across high-level seeds and when a seed-independent baseline is compared with seed-dependent methods; pooling the three seeds’ episodes as if they were independent (e.g. in a pooled McNemar test) double-counts tasks and overstates significance.

**中文:**

分析单位是任务 $(G,\text{evaluation seed},\text{start row})$：每种目标时距 250 题，各方法完全相同。 依赖高层的方法分别使用三个高层模型运行；某方法在某题的结果，是在其使用的高层种子上平均成功与否（平坦 CEM 无高层）。 比较方法 $a$ 与 $b$ 时，逐题差值在双方共有的高层种子上平均。 每题只算一次，避免同一任务在不同高层种子下重复出现，以及不依赖种子的基线与依赖种子的方法比较时破坏检验；若把三个种子的回合当独立样本合并（例如合并做 McNemar 检验），会重复计题、夸大显著性。

<a id="lapa-b0425"></a>

**Source:** S13.SS0.SSS0.Px2

**Original:**

Tests.

**中文:**

检验。

<a id="lapa-b0426"></a>

**Source:** p.33 · S13.SS0.SSS0.Px2.p1.1

**Original:**

We report the mean paired difference in success (percentage points), a bootstrap 95% confidence interval over tasks (20k resamples), and a two-sided sign-flip permutation test over tasks (200k random sign patterns). Comparisons pooled over goal offsets use the union of the tasks. The random stream of each test is seeded by the comparison’s name, so adding or removing other comparisons leaves every reported $p$ and interval unchanged. Within a domain we Holm-correct over all comparisons and goal offsets; Table 15 gives the corrected $p$-values of the main comparisons. Table markers use uncorrected $p<0.05$.

**中文:**

报告配对成功率差均值（百分点）、按任务自助重采样 2 万次的 95% 置信区间，以及双侧符号翻转置换检验（随机取 20 万种符号组合）。 合并目标时距时使用各任务集合的并集。 每项检验以比较名称确定随机种子，因此增删其他比较不会改变已报告的 $p$ 或区间。 在同一域中，对所有比较及目标时距做 Holm 校正；表 15 给出主要比较校正后的 $p$ 值。 表内标记使用未校正的 $p<0.05$。

<a id="lapa-b0427"></a>

**Source:** S13.SS0.SSS0.Px3

**Original:**

Seed variability.

**中文:**

种子间波动。

<a id="lapa-b0428"></a>

**Source:** p.33 · S13.SS0.SSS0.Px3.p1.1

**Original:**

We additionally report, per cell, the standard deviation of the success rate across high-level seeds (App. 14.1) and per-seed differences for the main comparisons. The standard deviation across high-level seeds is at most 6.0 points on Push-T, 3.8 on Cube and 4.8 on TwoRoom for any cell.

**中文:**

我们还逐格报告高层种子间成功率标准差（附录 14.1），并为主要比较报告逐种子差异。 任一格的高层种子间标准差在 Push-T 不超过 6.0 个百分点，Cube 不超过 3.8，TwoRoom 不超过 4.8。

## 14 完整结果

<a id="lapa-b0429"></a>

**Source:** S14

**Original:**

14 Full Results

**中文:**

14 完整结果

<a id="lapa-b0430"></a>

**Source:** S14.SS1

**Original:**

14.1 Success per goal offset

**中文:**

14.1 各目标时距下的成功率

<a id="lapa-b0431"></a>

**Source:** p.33 · S14.SS1.p1.1

**Original:**

Tables 10–13 and 14 report every method at every goal offset, as the mean over three high-level seeds of the success on the same 250 held-out tasks, with the largest standard deviation across seeds in the row. Markers: +/- better/worse than the method the row modifies (for an indented row, the unindented row above it; for round $k\geq 2$ of LAPA, round $k-1$; for the $2\times$ control, round 1), ∗ better than the same model trained on control data (demonstrator data; for round 2, the $2\times$ control); task-level paired permutation tests, $p<0.05$, uncorrected.

**中文:**

表 10–14 给出每种方法在每个目标时距的表现：在相同 250 个留出任务上，按三个高层种子平均成功率，并列出各行最大的种子间标准差。 +/- 标记表示优于/劣于该行修改的方法（缩进行对照上方无缩进的行；LAPA 第 $k\geq 2$ 轮对照第 $k-1$ 轮；$2\times$ 对照第一轮）。星号表示优于用控制数据做相同更新的模型（示范数据；第二轮使用 $2\times$ 对照）。按任务做配对置换检验，$p<0.05$，未校正。

<a id="lapa-b0432"></a>

**Source:** S14.T10

**Original:**

Table 10: Push-T (all tasks).

**中文:**

表 10：Push-T（全部任务）。

<a id="lapa-b0433"></a>

**Source:** p.33 · S14.T10

**Original:**

| Goal offset $G$ | 25 | 50 | 100 | 150 | max s.d. |
| --- | --- | --- | --- | --- | --- |
| Flat CEM (LeWM) | 84.4 | 43.2 | 15.2 | 9.6 | – |
| HWM-style hierarchy | 79.1 | 69.2 | 37.2 | 24.1 | 2.6 |
| + $\Phi$, demonstrator data | 80.8 | 68.5 | 32.4- | 21.2 | 2.4 |
| + $\Phi$, agent data | 78.1 | 70.0 | 45.5+∗ | 36.7+∗ | 2.7 |
| + miss penalty $\kappa$ | 82.9+ | 68.0 | 25.9- | 15.1- | 1.1 |
| + relabelled $f_{H}$ | 79.5 | 70.4 | 36.4 | 22.9 | 4.8 |
| + low-level adapt., demonstrator data | 87.1+ | 74.8+ | 41.7+ | 26.8 | 4.2 |
| + low-level adapt., agent data | 86.0+ | 76.9+ | 42.1+ | 28.1+ | 5.4 |
| + both levels, agent data | 84.4+ | 74.0+ | 52.9+ | 42.8+ | 2.6 |
| LAPA, round 1 | 84.4+ | 74.0+ | 52.9+ | 42.8+ | 2.6 |
| levels refit on $2\times$ round-0 data | 83.2 | 72.7 | 53.5 | 46.1 | 4.0 |
| LAPA, round 2 | 84.4 | 76.7∗ | 54.0 | 50.0+ | 3.7 |
| LAPA, round 3 | 83.5 | 77.2 | 54.1 | 52.9 | 6.0 |
| LAPA, round 4 | 83.2 | 74.9 | 58.4+ | 53.5 | 4.2 |

**中文:**

| 目标时距 $G$ | 25 | 50 | 100 | 150 | 最大标准差 |
| --- | --- | --- | --- | --- | --- |
| 平坦 CEM（LeWM） | 84.4 | 43.2 | 15.2 | 9.6 | – |
| HWM 式层次模型 | 79.1 | 69.2 | 37.2 | 24.1 | 2.6 |
| + $\Phi$，示范数据 | 80.8 | 68.5 | 32.4- | 21.2 | 2.4 |
| + $\Phi$，自身数据 | 78.1 | 70.0 | 45.5+∗ | 36.7+∗ | 2.7 |
| + 偏差惩罚 $\kappa$ | 82.9+ | 68.0 | 25.9- | 15.1- | 1.1 |
| + 重标的 $f_{H}$ | 79.5 | 70.4 | 36.4 | 22.9 | 4.8 |
| + 低层适配，示范数据 | 87.1+ | 74.8+ | 41.7+ | 26.8 | 4.2 |
| + 低层适配，自身数据 | 86.0+ | 76.9+ | 42.1+ | 28.1+ | 5.4 |
| + 两层均更新，自身数据 | 84.4+ | 74.0+ | 52.9+ | 42.8+ | 2.6 |
| LAPA 第 1 轮 | 84.4+ | 74.0+ | 52.9+ | 42.8+ | 2.6 |
| 用 $2\times$ 第 0 轮数据重新拟合相应层 | 83.2 | 72.7 | 53.5 | 46.1 | 4.0 |
| LAPA 第 2 轮 | 84.4 | 76.7∗ | 54.0 | 50.0+ | 3.7 |
| LAPA 第 3 轮 | 83.5 | 77.2 | 54.1 | 52.9 | 6.0 |
| LAPA 第 4 轮 | 83.2 | 74.9 | 58.4+ | 53.5 | 4.2 |

<a id="lapa-b0434"></a>

**Source:** p.34 · S14.T11

**Original:**

Table 11: OGBench Cube (non-trivial tasks). Rounds 1–2 update the low level only. Once low-level adaptation has removed enough dynamics failures, competence failures exceed $\rho_{H}$ for some high-level seeds, and LAPA also refits $\Phi$ for them: for two of the three seeds in round 3 and for the third in round 4 (Table 18).

**中文:**

表 11：OGBench Cube（非平凡任务）。 第 1、2 轮只更新低层。 当低层适配消除了足够多动力学失败后，部分高层种子的能力型失败占比超过 $\rho_{H}$，LAPA 因此也重拟合 $\Phi$：三个种子中的两个在第 3 轮，第三个在第 4 轮（表 18）。

<a id="lapa-b0435"></a>

**Source:** p.34 · S14.T11

**Original:**

| Goal offset $G$ | 25 | 50 | 100 | 150 | max s.d. |
| --- | --- | --- | --- | --- | --- |
| Flat CEM (LeWM) | 45.2 | 39.6 | 36.4 | 15.6 | – |
| + low-level adapt., agent data | 54.8+∗ | 42.0 | 38.3 | 15.3 | 1.7 |
| HWM-style hierarchy | 46.8 | 42.4 | 31.3 | 18.9 | 1.6 |
| + $\Phi$, demonstrator data | 46.4 | 42.8 | 31.5 | 20.8 | 1.8 |
| + $\Phi$, agent data | 45.5 | 40.5 | 30.0 | 19.5 | 1.5 |
| + miss penalty $\kappa$ | 46.9 | 39.7- | 33.1 | 17.7 | 0.8 |
| + relabelled $f_{H}$ | 46.8 | 39.7- | 32.5 | 19.7 | 1.8 |
| + low-level adapt., agent data | 51.5 | 43.5 | 35.7+ | 23.6+ | 3.0 |
| + both levels, agent data | 50.7 | 41.3 | 33.6 | 22.3 | 3.6 |
| LAPA, round 1 | 51.5 | 43.5 | 35.7+ | 23.6+ | 3.0 |
| levels refit on $2\times$ round-0 data | 53.5 | 44.5 | 35.7 | 23.9 | 1.4 |
| LAPA, round 2 | 57.2+∗ | 44.5 | 37.9 | 25.5 | 3.8 |
| LAPA, round 3 | 51.9- | 44.4 | 37.1 | 23.7 | 3.1 |
| LAPA, round 4 | 53.3 | 43.6 | 37.3 | 24.3 | 3.4 |

**中文:**

| 目标时距 $G$ | 25 | 50 | 100 | 150 | 最大标准差 |
| --- | --- | --- | --- | --- | --- |
| 平坦 CEM（LeWM） | 45.2 | 39.6 | 36.4 | 15.6 | – |
| + 低层适配，自身数据 | 54.8+∗ | 42.0 | 38.3 | 15.3 | 1.7 |
| HWM 式层次模型 | 46.8 | 42.4 | 31.3 | 18.9 | 1.6 |
| + $\Phi$，示范数据 | 46.4 | 42.8 | 31.5 | 20.8 | 1.8 |
| + $\Phi$，自身数据 | 45.5 | 40.5 | 30.0 | 19.5 | 1.5 |
| + 偏差惩罚 $\kappa$ | 46.9 | 39.7- | 33.1 | 17.7 | 0.8 |
| + 重标的 $f_{H}$ | 46.8 | 39.7- | 32.5 | 19.7 | 1.8 |
| + 低层适配，自身数据 | 51.5 | 43.5 | 35.7+ | 23.6+ | 3.0 |
| + 两层均更新，自身数据 | 50.7 | 41.3 | 33.6 | 22.3 | 3.6 |
| LAPA 第 1 轮 | 51.5 | 43.5 | 35.7+ | 23.6+ | 3.0 |
| 用 $2\times$ 第 0 轮数据重新拟合相应层 | 53.5 | 44.5 | 35.7 | 23.9 | 1.4 |
| LAPA 第 2 轮 | 57.2+∗ | 44.5 | 37.9 | 25.5 | 3.8 |
| LAPA 第 3 轮 | 51.9- | 44.4 | 37.1 | 23.7 | 3.1 |
| LAPA 第 4 轮 | 53.3 | 43.6 | 37.3 | 24.3 | 3.4 |

<a id="lapa-b0436"></a>

**Source:** p.34 · S14.T12

**Original:**

Table 12: TwoRoom (non-trivial tasks; episodes last at most 101 steps, so $G\leq 100$).

**中文:**

表 12：TwoRoom（非平凡任务；每回合至多 101 步，因此 $G\leq 100$）。

<a id="lapa-b0437"></a>

**Source:** p.34 · S14.T12

**Original:**

| Goal offset $G$ | 25 | 50 | 100 | max s.d. |
| --- | --- | --- | --- | --- |
| Flat CEM (LeWM) | 82.4 | 46.0 | 10.0 | – |
| HWM-style hierarchy | 78.7 | 79.6 | 73.2 | 4.3 |
| + $\Phi$, demonstrator data | 80.5 | 77.7 | 67.3- | 4.8 |
| + $\Phi$, agent data | 77.1 | 77.6 | 80.4+∗ | 2.4 |
| + miss penalty $\kappa$ | 78.9 | 60.3- | 23.7- | 2.7 |
| + relabelled $f_{H}$ | 80.4 | 79.9 | 80.4+ | 1.4 |
| + low-level adapt., demonstrator data | 82.1+ | 77.9 | 75.1 | 3.2 |
| + low-level adapt., agent data | 83.5+ | 82.4∗ | 78.9+∗ | 4.2 |
| + both levels, agent data | 81.2 | 83.2+ | 86.3+ | 2.3 |
| LAPA, round 1 | 81.2 | 83.2+ | 86.3+ | 2.3 |
| levels refit on $2\times$ round-0 data | 81.5 | 84.8 | 84.4 | 1.6 |
| LAPA, round 2 | 82.8 | 86.1 | 89.2∗ | 2.2 |
| LAPA, round 3 | 82.9 | 88.5 | 92.8+ | 3.5 |

**中文:**

| 目标时距 $G$ | 25 | 50 | 100 | 最大标准差 |
| --- | --- | --- | --- | --- |
| 平坦 CEM（LeWM） | 82.4 | 46.0 | 10.0 | – |
| HWM 式层次模型 | 78.7 | 79.6 | 73.2 | 4.3 |
| + $\Phi$，示范数据 | 80.5 | 77.7 | 67.3- | 4.8 |
| + $\Phi$，自身数据 | 77.1 | 77.6 | 80.4+∗ | 2.4 |
| + 偏差惩罚 $\kappa$ | 78.9 | 60.3- | 23.7- | 2.7 |
| + 重标的 $f_{H}$ | 80.4 | 79.9 | 80.4+ | 1.4 |
| + 低层适配，示范数据 | 82.1+ | 77.9 | 75.1 | 3.2 |
| + 低层适配，自身数据 | 83.5+ | 82.4∗ | 78.9+∗ | 4.2 |
| + 两层均更新，自身数据 | 81.2 | 83.2+ | 86.3+ | 2.3 |
| LAPA 第 1 轮 | 81.2 | 83.2+ | 86.3+ | 2.3 |
| 用 $2\times$ 第 0 轮数据重新拟合相应层 | 81.5 | 84.8 | 84.4 | 1.6 |
| LAPA 第 2 轮 | 82.8 | 86.1 | 89.2∗ | 2.2 |
| LAPA 第 3 轮 | 82.9 | 88.5 | 92.8+ | 3.5 |

<a id="lapa-b0438"></a>

**Source:** p.35 · S14.T13

**Original:**

Table 13: OGBench Scene (held out; non-trivial tasks).

**中文:**

表 13：OGBench Scene（留出域，非平凡任务）。

<a id="lapa-b0439"></a>

**Source:** p.35 · S14.T13

**Original:**

| Goal offset $G$ | 25 | 50 | 100 | 150 | max s.d. |
| --- | --- | --- | --- | --- | --- |
| Flat CEM (LeWM) | 39.2 | 33.2 | 22.0 | 18.0 | – |
| + low-level adapt., agent data | 44.0 | 36.3 | 24.3 | 19.7 | 2.2 |
| HWM-style hierarchy | 32.4 | 28.0 | 28.4 | 27.7 | 1.8 |
| + $\Phi$, demonstrator data | 31.2 | 27.5 | 29.2 | 26.8 | 2.4 |
| + $\Phi$, agent data | 30.8 | 28.9 | 28.1 | 30.8∗ | 1.7 |
| + miss penalty $\kappa$ | 34.0 | 29.2 | 25.2 | 20.9- | 2.0 |
| + relabelled $f_{H}$ | 29.9 | 29.1 | 28.4 | 27.5 | 1.6 |
| + low-level adapt., demonstrator data | 28.3 | 27.9 | 29.6 | 25.6 | 2.8 |
| + low-level adapt., agent data | 42.8+∗ | 39.2+∗ | 36.8+∗ | 38.0+∗ | 2.6 |
| + both levels, agent data | 40.0+ | 36.7+ | 37.2+ | 37.5+ | 3.5 |
| LAPA, round 1 | 42.8+ | 39.2+ | 36.8+ | 38.0+ | 2.6 |
| levels refit on $2\times$ round-0 data | 46.1 | 37.1 | 40.3 | 38.7 | 4.6 |
| LAPA, round 2 | 48.0+ | 42.4∗ | 37.9 | 35.1 | 2.1 |

**中文:**

| 目标时距 $G$ | 25 | 50 | 100 | 150 | 最大标准差 |
| --- | --- | --- | --- | --- | --- |
| 平坦 CEM（LeWM） | 39.2 | 33.2 | 22.0 | 18.0 | – |
| + 低层适配，自身数据 | 44.0 | 36.3 | 24.3 | 19.7 | 2.2 |
| HWM 式层次模型 | 32.4 | 28.0 | 28.4 | 27.7 | 1.8 |
| + $\Phi$，示范数据 | 31.2 | 27.5 | 29.2 | 26.8 | 2.4 |
| + $\Phi$，自身数据 | 30.8 | 28.9 | 28.1 | 30.8∗ | 1.7 |
| + 偏差惩罚 $\kappa$ | 34.0 | 29.2 | 25.2 | 20.9- | 2.0 |
| + 重标的 $f_{H}$ | 29.9 | 29.1 | 28.4 | 27.5 | 1.6 |
| + 低层适配，示范数据 | 28.3 | 27.9 | 29.6 | 25.6 | 2.8 |
| + 低层适配，自身数据 | 42.8+∗ | 39.2+∗ | 36.8+∗ | 38.0+∗ | 2.6 |
| + 两层均更新，自身数据 | 40.0+ | 36.7+ | 37.2+ | 37.5+ | 3.5 |
| LAPA 第 1 轮 | 42.8+ | 39.2+ | 36.8+ | 38.0+ | 2.6 |
| 用 $2\times$ 第 0 轮数据重新拟合相应层 | 46.1 | 37.1 | 40.3 | 38.7 | 4.6 |
| LAPA 第 2 轮 | 48.0+ | 42.4∗ | 37.9 | 35.1 | 2.1 |

<a id="lapa-b0440"></a>

**Source:** p.35 · S14.T14

**Original:**

Table 14: OGBench PointMaze, medium maze (held out; non-trivial tasks).

**中文:**

表 14：OGBench PointMaze，中型迷宫（留出域，非平凡任务）。

<a id="lapa-b0441"></a>

**Source:** p.35 · S14.T14

**Original:**

| Goal offset $G$ | 25 | 50 | 100 | 150 | max s.d. |
| --- | --- | --- | --- | --- | --- |
| Flat CEM (LeWM) | 29.6 | 11.2 | 4.8 | 5.6 | – |
| + low-level adapt., agent data | 26.3- | 9.7 | 3.3 | 5.7 | 0.5 |
| HWM-style hierarchy | 31.3 | 15.5 | 7.5 | 9.2 | 0.8 |
| + $\Phi$, demonstrator data | 31.3 | 16.0 | 7.1 | 9.7 | 0.7 |
| + $\Phi$, agent data | 46.7+∗ | 39.3+∗ | 35.3+∗ | 46.5+∗ | 4.4 |
| + miss penalty $\kappa$ | 31.6 | 18.4+ | 8.4 | 10.4 | 1.6 |
| + relabelled $f_{H}$ | 31.6 | 15.7 | 8.3 | 11.2+ | 1.1 |
| + low-level adapt., demonstrator data | 30.5 | 14.5 | 7.2 | 11.2 | 0.8 |
| + low-level adapt., agent data | 26.1- | 13.7 | 6.0 | 9.2 | 0.8 |
| + both levels, agent data | 45.7+ | 39.7+ | 32.1+ | 40.3+ | 4.8 |
| LAPA, round 1 | 46.7+ | 39.3+ | 35.3+ | 46.5+ | 4.4 |
| levels refit on $2\times$ round-0 data | 55.2+ | 49.3+ | 46.5+ | 56.1+ | 2.5 |
| LAPA, round 2 | 57.5+ | 53.5+ | 55.5+∗ | 61.2+∗ | 2.8 |

**中文:**

| 目标时距 $G$ | 25 | 50 | 100 | 150 | 最大标准差 |
| --- | --- | --- | --- | --- | --- |
| 平坦 CEM（LeWM） | 29.6 | 11.2 | 4.8 | 5.6 | – |
| + 低层适配，自身数据 | 26.3- | 9.7 | 3.3 | 5.7 | 0.5 |
| HWM 式层次模型 | 31.3 | 15.5 | 7.5 | 9.2 | 0.8 |
| + $\Phi$，示范数据 | 31.3 | 16.0 | 7.1 | 9.7 | 0.7 |
| + $\Phi$，自身数据 | 46.7+∗ | 39.3+∗ | 35.3+∗ | 46.5+∗ | 4.4 |
| + 偏差惩罚 $\kappa$ | 31.6 | 18.4+ | 8.4 | 10.4 | 1.6 |
| + 重标的 $f_{H}$ | 31.6 | 15.7 | 8.3 | 11.2+ | 1.1 |
| + 低层适配，示范数据 | 30.5 | 14.5 | 7.2 | 11.2 | 0.8 |
| + 低层适配，自身数据 | 26.1- | 13.7 | 6.0 | 9.2 | 0.8 |
| + 两层均更新，自身数据 | 45.7+ | 39.7+ | 32.1+ | 40.3+ | 4.8 |
| LAPA 第 1 轮 | 46.7+ | 39.3+ | 35.3+ | 46.5+ | 4.4 |
| 用 $2\times$ 第 0 轮数据重新拟合相应层 | 55.2+ | 49.3+ | 46.5+ | 56.1+ | 2.5 |
| LAPA 第 2 轮 | 57.5+ | 53.5+ | 55.5+∗ | 61.2+∗ | 2.8 |

<a id="lapa-b0442"></a>

**Source:** S14.SS2

**Original:**

14.2 Main comparisons per high-level seed

**中文:**

14.2 按高层种子拆分主要对照

<a id="lapa-b0443"></a>

**Source:** p.33 · S14.SS2.p1.1

**Original:**

Table 15 gives, for the longest goal offset of every domain, the task-level paired difference with its bootstrap 95% CI, the permutation $p$-value, the Holm-corrected $p$-value over all comparisons and goal offsets of the domain, and the difference for each high-level seed separately.

**中文:**

对每个域的最长目标时距，表 15 给出按任务的配对差及自助法 95% 置信区间、置换 $p$ 值、在域内全部比较及目标时距上做 Holm 校正后的 $p$ 值，以及逐高层种子的差异。

<a id="lapa-b0444"></a>

**Source:** p.36 · S14.T15

**Original:**

Table 15: Main paired comparisons at the longest goal offset, pooled over high-level seeds and per seed (success points).

**中文:**

表 15：最长目标时距的主要配对对照，分别给合并高层种子和逐种子结果（成功率百分点）。

<a id="lapa-b0445"></a>

**Source:** S14.T15

**Original:**

| Domain ($G$) | comparison | diff. [95% CI] | $p$ | $p_{\mathrm{Holm}}$ | seed 0 | seed 1 | seed 2 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Push-T (150) | $\Phi$ (agent) vs. HWM-style | $+12.5$ [+8.1, +16.9] | $<10^{-4}$ | $<0.001$ | +13.6 | +12.4 | +11.6 |
|  | $\Phi$ (agent) vs. $\Phi$ (demonstrator) | $+15.5$ [+11.1, +19.9] | $<10^{-4}$ | $<0.001$ | +13.6 | +14.8 | +18.0 |
|  | low level (agent) vs. HWM-style | $+4.0$ [+0.1, +7.9] | 0.045 | 1.000 | +8.0 | +4.4 | -0.4 |
|  | both levels vs. HWM-style | $+18.7$ [+14.1, +23.3] | $<10^{-4}$ | $<0.001$ | +20.4 | +21.2 | +14.4 |
|  | LAPA round 2 vs. HWM-style | $+25.9$ [+20.9, +30.8] | $<10^{-4}$ | $<0.001$ | +30.0 | +26.0 | +21.6 |
|  | round 2 vs. $2\times$ round-0 data | $+3.9$ [-0.5, +8.3] | 0.093 | 1.000 | +9.6 | +3.6 | -1.6 |
|  | miss penalty $\kappa$ vs. HWM-style | $-9.1$ [-12.5, -5.7] | $<10^{-4}$ | $<0.001$ | -7.2 | -9.2 | -10.8 |
|  | relabelled $f_{H}$ vs. HWM-style | $-1.2$ [-4.7, +2.3] | 0.548 | 1.000 | +0.4 | -6.0 | +2.0 |
| Cube (150) | $\Phi$ (agent) vs. HWM-style | $+0.5$ [-1.9, +2.9] | 0.743 | 1.000 | +1.2 | +1.2 | -0.8 |
|  | $\Phi$ (agent) vs. $\Phi$ (demonstrator) | $-1.3$ [-4.0, +1.2] | 0.365 | 1.000 | -1.2 | -2.4 | -0.4 |
|  | low level (agent) vs. HWM-style | $+4.7$ [+1.2, +8.1] | 0.010 | 1.000 | +4.8 | +7.2 | +2.0 |
|  | both levels vs. HWM-style | $+3.3$ [-0.1, +6.8] | 0.073 | 1.000 | +6.8 | +4.8 | -1.6 |
|  | LAPA round 2 vs. HWM-style | $+6.5$ [+3.1, +10.0] | $<0.001$ | 0.034 | +5.6 | +10.0 | +4.0 |
|  | round 2 vs. $2\times$ round-0 data | $+1.6$ [-1.5, +4.7] | 0.353 | 1.000 | +0.4 | +3.6 | +0.8 |
|  | miss penalty $\kappa$ vs. HWM-style | $-1.2$ [-4.3, +1.9] | 0.496 | 1.000 | -2.0 | +0.4 | -2.0 |
|  | relabelled $f_{H}$ vs. HWM-style | $+0.8$ [-1.5, +3.2] | 0.584 | 1.000 | +0.4 | +0.8 | +1.2 |
| TwoRoom (100) | $\Phi$ (agent) vs. HWM-style | $+7.2$ [+3.6, +10.8] | $<0.001$ | 0.008 | +4.8 | +6.8 | +10.0 |
|  | $\Phi$ (agent) vs. $\Phi$ (demonstrator) | $+13.1$ [+9.5, +16.7] | $<10^{-4}$ | $<0.001$ | +9.2 | +14.4 | +15.6 |
|  | low level (agent) vs. HWM-style | $+5.7$ [+2.7, +8.9] | $<0.001$ | 0.034 | +2.0 | +8.8 | +6.4 |
|  | both levels vs. HWM-style | $+13.1$ [+9.3, +16.9] | $<10^{-4}$ | $<0.001$ | +10.4 | +9.2 | +19.6 |
|  | LAPA round 2 vs. HWM-style | $+16.0$ [+12.4, +19.7] | $<10^{-4}$ | $<0.001$ | +12.0 | +17.2 | +18.8 |
|  | round 2 vs. $2\times$ round-0 data | $+4.8$ [+2.0, +7.6] | 0.001 | 0.054 | +2.8 | +7.2 | +4.4 |
|  | miss penalty $\kappa$ vs. HWM-style | $-49.5$ [-54.4, -44.5] | $<10^{-4}$ | $<0.001$ | -51.6 | -52.0 | -44.8 |
|  | relabelled $f_{H}$ vs. HWM-style | $+7.2$ [+3.7, +10.7] | $<10^{-4}$ | 0.004 | +5.2 | +5.2 | +11.2 |
| Scene (150) | $\Phi$ (agent) vs. HWM-style | $+3.1$ [-0.4, +6.5] | 0.096 | 1.000 | +4.0 | +2.4 | +2.8 |
|  | $\Phi$ (agent) vs. $\Phi$ (demonstrator) | $+4.0$ [+0.3, +7.7] | 0.043 | 1.000 | +3.6 | +6.8 | +1.6 |
|  | low level (agent) vs. HWM-style | $+10.3$ [+6.3, +14.3] | $<10^{-4}$ | $<0.001$ | +10.4 | +10.8 | +9.6 |
|  | both levels vs. HWM-style | $+9.7$ [+5.5, +14.1] | $<10^{-4}$ | 0.002 | +11.6 | +8.0 | +9.6 |
|  | LAPA round 2 vs. HWM-style | $+7.3$ [+3.3, +11.2] | $<0.001$ | 0.022 | +10.0 | +6.0 | +6.0 |
|  | round 2 vs. $2\times$ round-0 data | $-3.6$ [-7.1, -0.1] | 0.053 | 1.000 | -0.8 | -4.4 | -5.6 |
|  | miss penalty $\kappa$ vs. HWM-style | $-6.8$ [-10.4, -3.2] | $<0.001$ | 0.023 | -4.8 | -8.4 | -7.2 |
|  | relabelled $f_{H}$ vs. HWM-style | $-0.3$ [-3.6, +3.1] | 0.938 | 1.000 | +1.6 | -2.8 | +0.4 |
| PointMaze (150) | $\Phi$ (agent) vs. HWM-style | $+37.3$ [+32.7, +42.0] | $<10^{-4}$ | $<0.001$ | +38.0 | +36.4 | +37.6 |
|  | $\Phi$ (agent) vs. $\Phi$ (demonstrator) | $+36.8$ [+32.1, +41.6] | $<10^{-4}$ | $<0.001$ | +38.0 | +34.8 | +37.6 |
|  | low level (agent) vs. HWM-style | $+0.0$ [-2.3, +2.4] | 1.000 | 1.000 | -1.2 | +0.4 | +0.8 |
|  | both levels vs. HWM-style | $+31.1$ [+26.7, +35.6] | $<10^{-4}$ | $<0.001$ | +30.8 | +32.8 | +29.6 |
|  | LAPA round 2 vs. HWM-style | $+52.0$ [+47.1, +56.9] | $<10^{-4}$ | $<0.001$ | +48.4 | +53.6 | +54.0 |
|  | round 2 vs. $2\times$ round-0 data | $+5.1$ [+1.6, +8.5] | 0.006 | 0.205 | +0.8 | +6.8 | +7.6 |
|  | miss penalty $\kappa$ vs. HWM-style | $+1.2$ [-0.4, +2.9] | 0.225 | 1.000 | +2.4 | +1.6 | -0.4 |
|  | relabelled $f_{H}$ vs. HWM-style | $+2.0$ [+0.3, +3.9] | 0.039 | 1.000 | +2.0 | +1.2 | +2.8 |

**中文:**

| 域（$G$） | 比较 | 差值 [95% 置信区间] | $p$ | $p_{\mathrm{Holm}}$ | 种子 0 | 种子 1 | 种子 2 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Push-T（150） | $\Phi$（自身实践）对 HWM 式模型 | $+12.5$ [+8.1, +16.9] | $<10^{-4}$ | $<0.001$ | +13.6 | +12.4 | +11.6 |
|  | $\Phi$（自身实践）对 $\Phi$（示范） | $+15.5$ [+11.1, +19.9] | $<10^{-4}$ | $<0.001$ | +13.6 | +14.8 | +18.0 |
|  | 低层（自身实践）对 HWM 式模型 | $+4.0$ [+0.1, +7.9] | 0.045 | 1.000 | +8.0 | +4.4 | -0.4 |
|  | 两层均更新对 HWM 式模型 | $+18.7$ [+14.1, +23.3] | $<10^{-4}$ | $<0.001$ | +20.4 | +21.2 | +14.4 |
|  | LAPA 第 2 轮对 HWM 式模型 | $+25.9$ [+20.9, +30.8] | $<10^{-4}$ | $<0.001$ | +30.0 | +26.0 | +21.6 |
|  | 第 2 轮对 $2\times$ 第 0 轮数据 | $+3.9$ [-0.5, +8.3] | 0.093 | 1.000 | +9.6 | +3.6 | -1.6 |
|  | 偏差惩罚 $\kappa$ 对 HWM 式模型 | $-9.1$ [-12.5, -5.7] | $<10^{-4}$ | $<0.001$ | -7.2 | -9.2 | -10.8 |
|  | 重标 $f_{H}$ 对 HWM 式模型 | $-1.2$ [-4.7, +2.3] | 0.548 | 1.000 | +0.4 | -6.0 | +2.0 |
| Cube（150） | $\Phi$（自身实践）对 HWM 式模型 | $+0.5$ [-1.9, +2.9] | 0.743 | 1.000 | +1.2 | +1.2 | -0.8 |
|  | $\Phi$（自身实践）对 $\Phi$（示范） | $-1.3$ [-4.0, +1.2] | 0.365 | 1.000 | -1.2 | -2.4 | -0.4 |
|  | 低层（自身实践）对 HWM 式模型 | $+4.7$ [+1.2, +8.1] | 0.010 | 1.000 | +4.8 | +7.2 | +2.0 |
|  | 两层均更新对 HWM 式模型 | $+3.3$ [-0.1, +6.8] | 0.073 | 1.000 | +6.8 | +4.8 | -1.6 |
|  | LAPA 第 2 轮对 HWM 式模型 | $+6.5$ [+3.1, +10.0] | $<0.001$ | 0.034 | +5.6 | +10.0 | +4.0 |
|  | 第 2 轮对 $2\times$ 第 0 轮数据 | $+1.6$ [-1.5, +4.7] | 0.353 | 1.000 | +0.4 | +3.6 | +0.8 |
|  | 偏差惩罚 $\kappa$ 对 HWM 式模型 | $-1.2$ [-4.3, +1.9] | 0.496 | 1.000 | -2.0 | +0.4 | -2.0 |
|  | 重标 $f_{H}$ 对 HWM 式模型 | $+0.8$ [-1.5, +3.2] | 0.584 | 1.000 | +0.4 | +0.8 | +1.2 |
| TwoRoom（100） | $\Phi$（自身实践）对 HWM 式模型 | $+7.2$ [+3.6, +10.8] | $<0.001$ | 0.008 | +4.8 | +6.8 | +10.0 |
|  | $\Phi$（自身实践）对 $\Phi$（示范） | $+13.1$ [+9.5, +16.7] | $<10^{-4}$ | $<0.001$ | +9.2 | +14.4 | +15.6 |
|  | 低层（自身实践）对 HWM 式模型 | $+5.7$ [+2.7, +8.9] | $<0.001$ | 0.034 | +2.0 | +8.8 | +6.4 |
|  | 两层均更新对 HWM 式模型 | $+13.1$ [+9.3, +16.9] | $<10^{-4}$ | $<0.001$ | +10.4 | +9.2 | +19.6 |
|  | LAPA 第 2 轮对 HWM 式模型 | $+16.0$ [+12.4, +19.7] | $<10^{-4}$ | $<0.001$ | +12.0 | +17.2 | +18.8 |
|  | 第 2 轮对 $2\times$ 第 0 轮数据 | $+4.8$ [+2.0, +7.6] | 0.001 | 0.054 | +2.8 | +7.2 | +4.4 |
|  | 偏差惩罚 $\kappa$ 对 HWM 式模型 | $-49.5$ [-54.4, -44.5] | $<10^{-4}$ | $<0.001$ | -51.6 | -52.0 | -44.8 |
|  | 重标 $f_{H}$ 对 HWM 式模型 | $+7.2$ [+3.7, +10.7] | $<10^{-4}$ | 0.004 | +5.2 | +5.2 | +11.2 |
| Scene（150） | $\Phi$（自身实践）对 HWM 式模型 | $+3.1$ [-0.4, +6.5] | 0.096 | 1.000 | +4.0 | +2.4 | +2.8 |
|  | $\Phi$（自身实践）对 $\Phi$（示范） | $+4.0$ [+0.3, +7.7] | 0.043 | 1.000 | +3.6 | +6.8 | +1.6 |
|  | 低层（自身实践）对 HWM 式模型 | $+10.3$ [+6.3, +14.3] | $<10^{-4}$ | $<0.001$ | +10.4 | +10.8 | +9.6 |
|  | 两层均更新对 HWM 式模型 | $+9.7$ [+5.5, +14.1] | $<10^{-4}$ | 0.002 | +11.6 | +8.0 | +9.6 |
|  | LAPA 第 2 轮对 HWM 式模型 | $+7.3$ [+3.3, +11.2] | $<0.001$ | 0.022 | +10.0 | +6.0 | +6.0 |
|  | 第 2 轮对 $2\times$ 第 0 轮数据 | $-3.6$ [-7.1, -0.1] | 0.053 | 1.000 | -0.8 | -4.4 | -5.6 |
|  | 偏差惩罚 $\kappa$ 对 HWM 式模型 | $-6.8$ [-10.4, -3.2] | $<0.001$ | 0.023 | -4.8 | -8.4 | -7.2 |
|  | 重标 $f_{H}$ 对 HWM 式模型 | $-0.3$ [-3.6, +3.1] | 0.938 | 1.000 | +1.6 | -2.8 | +0.4 |
| PointMaze（150） | $\Phi$（自身实践）对 HWM 式模型 | $+37.3$ [+32.7, +42.0] | $<10^{-4}$ | $<0.001$ | +38.0 | +36.4 | +37.6 |
|  | $\Phi$（自身实践）对 $\Phi$（示范） | $+36.8$ [+32.1, +41.6] | $<10^{-4}$ | $<0.001$ | +38.0 | +34.8 | +37.6 |
|  | 低层（自身实践）对 HWM 式模型 | $+0.0$ [-2.3, +2.4] | 1.000 | 1.000 | -1.2 | +0.4 | +0.8 |
|  | 两层均更新对 HWM 式模型 | $+31.1$ [+26.7, +35.6] | $<10^{-4}$ | $<0.001$ | +30.8 | +32.8 | +29.6 |
|  | LAPA 第 2 轮对 HWM 式模型 | $+52.0$ [+47.1, +56.9] | $<10^{-4}$ | $<0.001$ | +48.4 | +53.6 | +54.0 |
|  | 第 2 轮对 $2\times$ 第 0 轮数据 | $+5.1$ [+1.6, +8.5] | 0.006 | 0.205 | +0.8 | +6.8 | +7.6 |
|  | 偏差惩罚 $\kappa$ 对 HWM 式模型 | $+1.2$ [-0.4, +2.9] | 0.225 | 1.000 | +2.4 | +1.6 | -0.4 |
|  | 重标 $f_{H}$ 对 HWM 式模型 | $+2.0$ [+0.3, +3.9] | 0.039 | 1.000 | +2.0 | +1.2 | +2.8 |

<a id="lapa-b0446"></a>

**Source:** S14.SS3

**Original:**

14.3 Ablations, data efficiency and the controller study

**中文:**

14.3 消融、数据效率与控制器强度实验

<a id="lapa-b0447"></a>

**Source:** S14.SS3.SSS0.Px1

**Original:**

What does $\Phi$ model?

**中文:**

$\Phi$ 究竟在建模什么？

<a id="lapa-b0448"></a>

**Source:** S14.SS3.SSS0.Px1.p1.1

**Original:**

$\Phi$ is learned from the agent’s executions, so it models the closed loop of the world and the agent’s controller. To probe how specific it is to the controller, we repeated round 0 on Push-T with a weak low-level CEM (50 samples, 10 iterations, 5 elites; 18$\times$ fewer model rollouts). The weak controller misses more of its subgoals through its own planning: competence failures are 66–69% of its failed segments, against 37–38% for the full controller, and attribution routes its practice to the high level only. Planning through $\Phi$ helps it as much as the full controller ($+7.9$ and $+12.9$ points at $G{=}100$ and 150, against $+8.3$ and $+12.5$; Table 16, bottom). $\Phi$ also transfers across controllers: $\Phi$ learned with the full controller improves the weak one by a similar amount ($+5.6$ and $+15.3$), and $\Phi$ learned with the weak controller improves the full one as much as its own $\Phi$ ($+9.3$ and $+12.9$; difference $-1.1$ and $-0.4$, n.s.). The correction is thus mostly about the agent class, an MPC planner on an imperfect model, rather than one sampling budget; what matters is that it is learned from the agent’s executions and not from the demonstrator’s. In practice, a cheap controller can collect the practice.

**中文:**

$\Phi$ 是从智能体真实执行中学到的，描述环境与其控制器组成的闭环。 为探查它对具体控制器的依赖，我们在 Push-T 用较弱的低层 CEM 重复第 0 轮（50 样本、10 轮、5 精英，模型展开次数少 18$\times$）。 弱控制器因自身计划不足而失手的比例较高，失败中能力型占 66–69%，完整控制器为 37–38%；因此归因只把弱控制器的实践送高层。 按 $\Phi$ 规划对弱控制器的帮助与完整配置相当（在 $G{=}100$ 和 150，提升 $+7.9$、$+12.9$ 个百分点，对比 $+8.3$、$+12.5$；表 16 下半）。 $\Phi$ 还能跨控制器迁移：完整控制器学得的 $\Phi$ 用在弱控制器上，改善幅度相近（$+5.6$、$+15.3$）；弱控制器学得的 $\Phi$ 能像完整控制器自己的 $\Phi$ 一样改善后者（$+9.3$、$+12.9$；差异 $-1.1$、$-0.4$，不显著）。 校正主要针对一类智能体——在不完美模型上运行 MPC 的规划器——而非某个采样预算，关键是用智能体自己的执行而非示范者数据学习。 实际可以采用成本较低的控制器采集练习数据。

<a id="lapa-b0449"></a>

**Source:** S14.T16

**Original:**

Table 16: Push-T. Top: $\Phi$ design choices and practice budget (each row trained on the round-0 practice of the same three high-level seeds). Bottom: the same hierarchy with a weak (50 samples, 10 iterations, 5 elites) or the full low-level CEM, and $\Phi$ learned with either controller. Markers compare with the first row of each block.

**中文:**

表 16：Push-T。 上：$\Phi$ 的设计选择与练习预算，各行用相同三个高层种子的第 0 轮实践训练。 下：相同层次模型采用弱低层 CEM（50 样本、10 轮、5 精英）或完整 CEM，$\Phi$ 则可用任一控制器学习。 各标记以各区块第一行为参照。

<a id="lapa-b0450"></a>

**Source:** p.37 · S14.T16

**Original:**

| Push-T, goal offset $G$ | 50 | 100 | 150 |
| --- | --- | --- | --- |
| HWM-style hierarchy | 69.2 | 37.2 | 24.1 |
| + $\Phi$ (5 members, hindsight pairs, residual; 600 episodes) | 70.0 | 45.5+ | 36.7+ |
| + $\Phi$, one member | – | 41.9 | 32.8 |
| + $\Phi$, no hindsight pairs | – | 40.9- | 35.2 |
| + $\Phi$, direct (non-residual) prediction | – | 30.8- | 23.1- |
| + $\Phi$, 300 practice episodes | – | 46.1 | 34.8 |
| + $\Phi$, 150 practice episodes | – | 42.7 | 32.1 |
| Weak controller (CEM 50/10/5): hierarchy | 59.6 | 33.6 | 19.3 |
| + $\Phi$ learned with the weak controller | 58.5 | 41.5+ | 32.3+ |
| + $\Phi$ learned with the full controller | 58.7 | 39.2+ | 34.7+ |
| Full controller (CEM 300/30/30): hierarchy | 69.2 | 37.2 | 24.1 |
| + $\Phi$ learned with the full controller | 70.0 | 45.5+ | 36.7+ |
| + $\Phi$ learned with the weak controller | 67.2 | 46.5+ | 37.1+ |
| Flat CEM, weak controller | 37.6 | 11.6 | 8.4 |
| Flat CEM, full controller | 43.2 | 15.2 | 9.6 |

**中文:**

| Push-T，目标时距 $G$ | 50 | 100 | 150 |
| --- | --- | --- | --- |
| HWM 式层次模型 | 69.2 | 37.2 | 24.1 |
| + $\Phi$（五成员、事后样本对、残差；600 回合） | 70.0 | 45.5+ | 36.7+ |
| + $\Phi$，单成员 | – | 41.9 | 32.8 |
| + $\Phi$，无事后样本对 | – | 40.9- | 35.2 |
| + $\Phi$，直接预测（非残差） | – | 30.8- | 23.1- |
| + $\Phi$，300 个练习回合 | – | 46.1 | 34.8 |
| + $\Phi$，150 个练习回合 | – | 42.7 | 32.1 |
| 弱控制器（CEM 50/10/5）：层次模型 | 59.6 | 33.6 | 19.3 |
| + 弱控制器学得的 $\Phi$ | 58.5 | 41.5+ | 32.3+ |
| + 完整控制器学得的 $\Phi$ | 58.7 | 39.2+ | 34.7+ |
| 完整控制器（CEM 300/30/30）：层次模型 | 69.2 | 37.2 | 24.1 |
| + 完整控制器学得的 $\Phi$ | 70.0 | 45.5+ | 36.7+ |
| + 弱控制器学得的 $\Phi$ | 67.2 | 46.5+ | 37.1+ |
| 平坦 CEM，弱控制器 | 37.6 | 11.6 | 8.4 |
| 平坦 CEM，完整控制器 | 43.2 | 15.2 | 9.6 |

<a id="lapa-b0451"></a>

**Source:** S14.SS4

**Original:**

14.4 Planner signatures in every domain

**中文:**

14.4 各域中的规划行为特征

<a id="lapa-b0452"></a>

**Source:** p.34 · S14.SS4.p1.1

**Original:**

Table 17 extends Fig. 3 to every domain: for each planner at the longest goal offset, the median squared latent step $\lVert\hat{z}^{\mathrm{sub}}-z_{t}\rVert^{2}$ of the subgoals it commands, the mean reduction of the squared latent distance to the goal per executed segment, and the median miss $m$, pooled over high-level seeds and evaluation seeds. On Push-T the ordering is the one of Proposition 3. On TwoRoom, $\Phi$ and the relabelled high level both command slightly farther subgoals than HWM and both help; the miss penalty halves the subgoal step and collapses. On Cube, where the HWM-style subgoals are far off for an agent whose low-level model is wrong (median miss 279), $\Phi$, $\kappa$ and relabelling all shorten the subgoals, and none of them changes success: the bottleneck is the low level, as attribution reports.

**中文:**

表 17 将图 3 扩至每个域：针对最长目标时距各规划器，合并高层和评估种子，报告其所发子目标隐空间平方步长 $\lVert\hat{z}^{\mathrm{sub}}-z_{t}\rVert^{2}$ 的中位数、每个实际片段使到目标的平方距离平均减少多少，以及偏差 $m$ 的中位数。 Push-T 上的次序与命题 3 一致。 在 TwoRoom，$\Phi$ 与重标高层给的子目标均略远于 HWM、二者均有效；偏差惩罚将子目标步长减半，规划表现崩溃。 在 Cube，低层模型错误使 HWM 式子目标偏得很远（偏差中位数 279）；$\Phi$、$\kappa$ 及重标均缩短子目标，却都没改变成功率；与归因一致，瓶颈在低层。

<a id="lapa-b0453"></a>

**Source:** p.38 · S14.T17

**Original:**

Table 17: Planner signatures at the longest goal offset (squared latent distances; segments of all high-level and evaluation seeds pooled; planners with fewer than 500 logged segments omitted).

**中文:**

表 17：最长目标时距的规划行为特征（潜空间平方距离，合并所有高层与评估种子的片段；少于 500 条日志片段的规划器不列入）。

<a id="lapa-b0454"></a>

**Source:** p.38 · S14.T17

**Original:**

| Domain ($G$) | planner | subgoal step | progress | miss | success |
| --- | --- | --- | --- | --- | --- |
| Push-T (150) | HWM-style hierarchy | 97 | 15.3 | 72 | 24.1 |
|  | + $\Phi$, agent data | 143 | 20.2 | 63 | 36.7 |
|  | + $\Phi$, demonstrator data | 93 | 14.2 | 71 | 21.2 |
|  | + miss penalty $\kappa$ | 74 | 11.4 | 63 | 15.1 |
|  | + relabelled $f_{H}$ | 93 | 14.2 | 72 | 22.9 |
|  | LAPA, round 2 | 152 | 26.9 | 53 | 50.0 |
| Cube (150) | HWM-style hierarchy | 297 | 6.7 | 279 | 18.9 |
|  | + $\Phi$, agent data | 192 | 7.9 | 171 | 19.5 |
|  | + miss penalty $\kappa$ | 204 | 7.5 | 188 | 17.7 |
|  | + relabelled $f_{H}$ | 201 | 8.5 | 174 | 19.7 |
|  | + low-level adaptation | 303 | 10.6 | 257 | 23.6 |
| TwoRoom (100) | HWM-style hierarchy | 305 | 12.1 | 77 | 73.2 |
|  | + $\Phi$, agent data | 329 | 12.3 | 89 | 80.4 |
|  | + $\Phi$, demonstrator data | 289 | 11.1 | 82 | 67.3 |
|  | + miss penalty $\kappa$ | 153 | 7.7 | 131 | 23.7 |
|  | + relabelled $f_{H}$ | 335 | 13.0 | 83 | 80.4 |
|  | + both levels | 330 | 13.8 | 68 | 86.3 |
| Scene (150) | HWM-style hierarchy | 136 | 7.6 | 106 | 27.7 |
|  | + $\Phi$, agent data | 140 | 7.9 | 91 | 30.8 |
|  | + $\Phi$, demonstrator data | 136 | 7.5 | 105 | 26.8 |
|  | + miss penalty $\kappa$ | 139 | 7.5 | 110 | 20.9 |
|  | + relabelled $f_{H}$ | 129 | 8.3 | 93 | 27.5 |
|  | + low-level adaptation | 137 | 10.0 | 98 | 38.0 |
|  | + both levels | 145 | 9.7 | 87 | 37.5 |
|  | LAPA, round 2 | 134 | 10.4 | 96 | 35.1 |
| PointMaze (150) | HWM-style hierarchy | 342 | 3.0 | 304 | 9.2 |
|  | + $\Phi$, agent data | 351 | 6.6 | 203 | 46.5 |
|  | + $\Phi$, demonstrator data | 341 | 3.1 | 303 | 9.7 |
|  | + miss penalty $\kappa$ | 237 | 4.3 | 156 | 10.4 |
|  | + relabelled $f_{H}$ | 343 | 2.9 | 299 | 11.2 |
|  | + low-level adaptation | 326 | 3.8 | 290 | 9.2 |
|  | + both levels | 341 | 6.2 | 176 | 40.3 |
|  | LAPA, round 2 | 357 | 9.6 | 182 | 61.2 |

**中文:**

| 域（$G$） | 规划器 | 子目标步长 | 进展 | 实际偏差 | 成功率 |
| --- | --- | --- | --- | --- | --- |
| Push-T（150） | HWM 式层次模型 | 97 | 15.3 | 72 | 24.1 |
|  | + $\Phi$，自身数据 | 143 | 20.2 | 63 | 36.7 |
|  | + $\Phi$，示范数据 | 93 | 14.2 | 71 | 21.2 |
|  | + 偏差惩罚 $\kappa$ | 74 | 11.4 | 63 | 15.1 |
|  | + 重标的 $f_{H}$ | 93 | 14.2 | 72 | 22.9 |
|  | LAPA 第 2 轮 | 152 | 26.9 | 53 | 50.0 |
| Cube（150） | HWM 式层次模型 | 297 | 6.7 | 279 | 18.9 |
|  | + $\Phi$，自身数据 | 192 | 7.9 | 171 | 19.5 |
|  | + 偏差惩罚 $\kappa$ | 204 | 7.5 | 188 | 17.7 |
|  | + 重标的 $f_{H}$ | 201 | 8.5 | 174 | 19.7 |
|  | + 低层适配 | 303 | 10.6 | 257 | 23.6 |
| TwoRoom（100） | HWM 式层次模型 | 305 | 12.1 | 77 | 73.2 |
|  | + $\Phi$，自身数据 | 329 | 12.3 | 89 | 80.4 |
|  | + $\Phi$，示范数据 | 289 | 11.1 | 82 | 67.3 |
|  | + 偏差惩罚 $\kappa$ | 153 | 7.7 | 131 | 23.7 |
|  | + 重标的 $f_{H}$ | 335 | 13.0 | 83 | 80.4 |
|  | + 两层均更新 | 330 | 13.8 | 68 | 86.3 |
| Scene（150） | HWM 式层次模型 | 136 | 7.6 | 106 | 27.7 |
|  | + $\Phi$，自身数据 | 140 | 7.9 | 91 | 30.8 |
|  | + $\Phi$，示范数据 | 136 | 7.5 | 105 | 26.8 |
|  | + 偏差惩罚 $\kappa$ | 139 | 7.5 | 110 | 20.9 |
|  | + 重标的 $f_{H}$ | 129 | 8.3 | 93 | 27.5 |
|  | + 低层适配 | 137 | 10.0 | 98 | 38.0 |
|  | + 两层均更新 | 145 | 9.7 | 87 | 37.5 |
|  | LAPA 第 2 轮 | 134 | 10.4 | 96 | 35.1 |
| PointMaze（150） | HWM 式层次模型 | 342 | 3.0 | 304 | 9.2 |
|  | + $\Phi$，自身数据 | 351 | 6.6 | 203 | 46.5 |
|  | + $\Phi$，示范数据 | 341 | 3.1 | 303 | 9.7 |
|  | + 偏差惩罚 $\kappa$ | 237 | 4.3 | 156 | 10.4 |
|  | + 重标的 $f_{H}$ | 343 | 2.9 | 299 | 11.2 |
|  | + 低层适配 | 326 | 3.8 | 290 | 9.2 |
|  | + 两层均更新 | 341 | 6.2 | 176 | 40.3 |
|  | LAPA 第 2 轮 | 357 | 9.6 | 182 | 61.2 |

<a id="lapa-b0455"></a>

**Source:** S14.SS5

**Original:**

14.5 Failure attribution per domain and round

**中文:**

14.5 分域、分轮次的失败归因

<a id="lapa-b0456"></a>

**Source:** p.35 · S14.SS5.p1.1

**Original:**

Table 18 lists, for every domain, practice round and high-level seed, the share of competence failures among the failed subgoal segments of that round’s practice ($\tau=75$), the mean share of dynamics failures, and the update LAPA selects with $\rho_{H}=5\%$ and $\rho_{L}=50\%$. Round $k$ is the practice collected with the planner after $k$ updates. At round 0 the decisions are identical for $\tau\in\{50,75,100\}$ in all development domains (competence shares over the three thresholds and seeds: Push-T 27–46%, Cube 0.6–1.0%, TwoRoom 10–13%). On Cube the share grows over the first rounds as low-level adaptation removes dynamics failures, from 0.6–1.0% in round 0 to 4.6–7.6% in round 2; it crosses $\rho_{H}$ for two of the three seeds in round 2 and for the third in round 3, so LAPA also refits $\Phi$ for them. On Scene it stays below $\rho_{H}$ in rounds 0 and 1 (1.8–4.1%), and both updates target the low level only. On PointMaze it is far above $\rho_{H}$ in both rounds (74.7–77.8% and 50.8–51.7%) while dynamics failures stay below $\rho_{L}$, and both updates target the high level only.

**中文:**

表 18 按域、练习轮次和高层种子，列出本轮失败子目标片段（$\tau=75$）中能力型所占比例、动力学型的平均比例，以及 LAPA 在 $\rho_{H}=5\%$、$\rho_{L}=50\%$ 下选定的更新。 第 $k$ 轮表示规划器在完成 $k$ 次更新后所采集的实践。 在第 0 轮，所有开发域对 $\tau\in\{50,75,100\}$ 的决策都相同（三个门限及各个种子上的能力型比例：Push-T 27–46%、Cube 0.6–1.0%、TwoRoom 10–13%）。 Cube 前几轮中，低层适配消除了一部分动力学失败，能力型占比由第 0 轮的 0.6–1.0% 升至第 2 轮的 4.6–7.6%；两个种子在第 2 轮、另一种子在第 3 轮越过 $\rho_{H}$，因此也重拟合 $\Phi$。 Scene 第 0、1 轮该比例始终低于 $\rho_{H}$（1.8–4.1%），两次更新均只改低层。 PointMaze 两轮的能力型比例均远超 $\rho_{H}$（74.7–77.8%、50.8–51.7%），动力学型低于 $\rho_{L}$，两轮均只更新高层。

<a id="lapa-b0457"></a>

**Source:** p.39 · S14.T18

**Original:**

Table 18: Competence failures as a share of failed subgoal segments, per practice round and high-level seed.

**中文:**

表 18：按每轮实践与高层种子统计，能力型占所有子目标失败片段的比例。

<a id="lapa-b0458"></a>

**Source:** p.39 · S14.T18

**Original:**

| Domain | round | seed 0 | seed 1 | seed 2 | dynamics (mean) | update |
| --- | --- | --- | --- | --- | --- | --- |
| Push-T | 0 | 37.7% | 36.6% | 37.2% | 62.8% | both |
|  | 1 | 38.7% | 40.9% | 37.8% | 60.9% | both |
|  | 2 | 44.4% | 45.6% | 42.1% | 56.0% | both |
|  | 3 | 45.4% | 41.1% | 44.8% | 56.2% | both |
| Cube | 0 | 0.6% | 0.8% | 1.0% | 99.2% | low |
|  | 1 | 1.9% | 2.0% | 3.5% | 97.5% | low |
|  | 2 | 4.6% | 7.5% | 7.6% | 93.4% | both/low |
|  | 3 | 9.0% | 4.7% | 2.9% | 94.5% | both/low |
| TwoRoom | 0 | 10.2% | 11.6% | 11.4% | 88.9% | both |
|  | 1 | 10.2% | 16.3% | 8.2% | 88.4% | both |
|  | 2 | 6.7% | 7.4% | 5.8% | 93.4% | both |
| Scene | 0 | 2.1% | 1.8% | 1.9% | 98.1% | low |
|  | 1 | 4.1% | 2.5% | 3.2% | 96.7% | low |
| PointMaze | 0 | 74.7% | 76.5% | 77.8% | 23.7% | high |
|  | 1 | 51.7% | 51.4% | 50.8% | 48.7% | high |

**中文:**

| 环境 | 轮次 | 种子 0 | 种子 1 | 种子 2 | 动力学型（平均） | 更新对象 |
| --- | --- | --- | --- | --- | --- | --- |
| Push-T | 0 | 37.7% | 36.6% | 37.2% | 62.8% | 两层 |
|  | 1 | 38.7% | 40.9% | 37.8% | 60.9% | 两层 |
|  | 2 | 44.4% | 45.6% | 42.1% | 56.0% | 两层 |
|  | 3 | 45.4% | 41.1% | 44.8% | 56.2% | 两层 |
| Cube | 0 | 0.6% | 0.8% | 1.0% | 99.2% | 低层 |
|  | 1 | 1.9% | 2.0% | 3.5% | 97.5% | 低层 |
|  | 2 | 4.6% | 7.5% | 7.6% | 93.4% | 两层 / 低层 |
|  | 3 | 9.0% | 4.7% | 2.9% | 94.5% | 两层 / 低层 |
| TwoRoom | 0 | 10.2% | 11.6% | 11.4% | 88.9% | 两层 |
|  | 1 | 10.2% | 16.3% | 8.2% | 88.4% | 两层 |
|  | 2 | 6.7% | 7.4% | 5.8% | 93.4% | 两层 |
| Scene | 0 | 2.1% | 1.8% | 1.9% | 98.1% | 低层 |
|  | 1 | 4.1% | 2.5% | 3.2% | 96.7% | 低层 |
| PointMaze | 0 | 74.7% | 76.5% | 77.8% | 23.7% | 高层 |
|  | 1 | 51.7% | 51.4% | 50.8% | 48.7% | 高层 |

<a id="lapa-b0459"></a>

**Source:** S14.SS6

**Original:**

14.6 Low-level DAgger matrices

**中文:**

14.6 低层 DAgger 矩阵

<a id="lapa-b0460"></a>

**Source:** p.36 · S14.SS6.p1.1

**Original:**

Table 19 reports, for every domain, the median 25-step latent error of the offline low-level model $M_{0}$, of $M_{1}$ adapted on round-0 practice and of $M_{2}$ adapted on rounds 0–1, on held-out demonstrator segments and on held-out segments of the planners $\pi_{0}$ (offline hierarchy), $\pi_{1}$ (after LAPA’s first update, which plans with $M_{1}$) and $\pi_{2}$ (after the second update, which plans with $M_{2}$). In every domain, each model is accurate on the segments it was trained on and on demonstrator segments, but the planner that uses it drives the system into states where it is less accurate (bold): the diagonal of the matrix is worse than the entry to its left. Refitting on the new planner’s data reduces this error, which is why LAPA re-collects practice with the current planner.

**中文:**

表 19 逐域报告低层模型的 25 步潜空间误差中位数：比较离线模型 $M_{0}$、用第 0 轮实践适配的 $M_{1}$、用第 0–1 轮实践适配的 $M_{2}$；评估数据为留出示范片段，以及规划器 $\pi_{0}$（离线层次）、$\pi_{1}$（LAPA 首次更新后，用 $M_{1}$ 规划）、$\pi_{2}$（第二次更新后，用 $M_{2}$ 规划）各自的留出片段。 各域模型都能较准确预测训练来源片段及示范片段，但一旦规划器使用该模型，就会把系统带往它预测较差的状态（粗体）：矩阵对角线比其左侧一格更差。 用新规划器的数据重拟合可减小此误差，这就是 LAPA 需要让当前规划器重新采集的原因。

<a id="lapa-b0461"></a>

**Source:** p.39 · S14.T19

**Original:**

Table 19: Median 25-step latent error of the low-level models on demonstrator segments and on held-out segments of the planners of LAPA, mean over high-level seeds. Bold: each model on the segments of the planner that uses it.

**中文:**

表 19：低层模型在示范片段及各 LAPA 规划器留出片段上的 25 步潜空间误差中位数，按高层种子取均值。 粗体表示在实际使用该模型的规划器所产生的片段上测试该模型。

<a id="lapa-b0462"></a>

**Source:** S14.T19

**Original:**

| Domain | model | demonstrator | $\pi_{0}$ | $\pi_{1}$ | $\pi_{2}$ |
| --- | --- | --- | --- | --- | --- |
| Push-T | $M_{0}$ (offline) | 5.8 | **27** | 24 | 23 |
|  | $M_{1}$ (+ round 0) | 3.3 | 13 | **19** | 18 |
|  | $M_{2}$ (+ rounds 0–1) | 3.3 | 13 | 16 | **17** |
| Cube | $M_{0}$ (offline) | 3.4 | **257** | 225 | 209 |
|  | $M_{1}$ (+ round 0) | 2.9 | 26 | **199** | 168 |
|  | $M_{2}$ (+ rounds 0–1) | 3.5 | 25 | 93 | **180** |
| TwoRoom | $M_{0}$ (offline) | 18 | **98** | 141 | 153 |
|  | $M_{1}$ (+ round 0) | 3.8 | 32 | **70** | 76 |
|  | $M_{2}$ (+ rounds 0–1) | 4.7 | 30 | 50 | **60** |
| Scene | $M_{0}$ (offline) | 1.3 | **103** | 60 | 62 |
|  | $M_{1}$ (+ round 0) | 2.1 | 15 | **78** | 57 |
|  | $M_{2}$ (+ rounds 0–1) | 2.4 | 12 | 27 | **69** |

**中文:**

| 环境 | 模型 | 示范者 | $\pi_{0}$ | $\pi_{1}$ | $\pi_{2}$ |
| --- | --- | --- | --- | --- | --- |
| Push-T | $M_{0}$（离线） | 5.8 | **27** | 24 | 23 |
|  | $M_{1}$（加入第 0 轮） | 3.3 | 13 | **19** | 18 |
|  | $M_{2}$（加入第 0–1 轮） | 3.3 | 13 | 16 | **17** |
| Cube | $M_{0}$（离线） | 3.4 | **257** | 225 | 209 |
|  | $M_{1}$（加入第 0 轮） | 2.9 | 26 | **199** | 168 |
|  | $M_{2}$（加入第 0–1 轮） | 3.5 | 25 | 93 | **180** |
| TwoRoom | $M_{0}$（离线） | 18 | **98** | 141 | 153 |
|  | $M_{1}$（加入第 0 轮） | 3.8 | 32 | **70** | 76 |
|  | $M_{2}$（加入第 0–1 轮） | 4.7 | 30 | 50 | **60** |
| Scene | $M_{0}$（离线） | 1.3 | **103** | 60 | 62 |
|  | $M_{1}$（加入第 0 轮） | 2.1 | 15 | **78** | 57 |
|  | $M_{2}$（加入第 0–1 轮） | 2.4 | 12 | 27 | **69** |

<a id="lapa-b0463"></a>

**Source:** p.36 · S14.SS6.SSS0.Px1

**Original:**

Re-collection on the held-out domains.

**中文:**

在留出域重新采集。

<a id="lapa-b0464"></a>

**Source:** p.36 · S14.SS6.SSS0.Px1.p1.1

**Original:**

On the development domains, as much data re-collected by the round-1 planner beats refitting on twice the round-0 data (Sec. 5.4). On Scene the two do equally well: pooled over goal offsets, round 2 is $0.3$ points ahead of the control ([$-1.7$, 2.3], $p=0.79$), ahead at $G{=}50$ ($+5.3$, $p=0.01$) and behind at $G{=}100$ and 150 ($-2.4$ and $-3.6$; $p=0.27$ and $0.053$; Table 13). Table 20 adds the control’s model $M_{\mathrm{cx}}$ and planner $\pi_{\mathrm{cx}}$ to the Scene matrix. On Scene, every planner drives the system into states where its own model is the least accurate of the four (each bold entry is the largest in its column): the planner exploits the errors of the model it optimises. Re-collection removes the errors that the previous planner exploited (on $\pi_{1}$’s segments, $M_{2}$ has error 27, against 57 for $M_{\mathrm{cx}}$ and 78 for $M_{1}$), but the new planner finds new ones of about the same size, 69 for $\pi_{2}$ with $M_{2}$, as does the control’s planner with its own model (75). Neither refit makes the model more robust to its own planner, and the success difference between them is small. On PointMaze, where both rounds refit only $\Phi$, re-collected data beats the control by 5.1 points pooled over goal offsets ([3.3, 6.9], $p<10^{-4}$), by 8.9 at $G{=}100$ and by 5.1 at $G{=}150$ (Table 14). Re-collection thus pays off in four of the five domains; we do not claim it for Scene.

**中文:**

在开发域中，第一轮规划器重新采集同量数据，比用双倍第 0 轮数据重拟合更好（§5.4）。 Scene 上二者相当：合并目标时距后，第二轮比对照高 $0.3$ 个百分点（[$-1.7$, 2.3]，$p=0.79$）；在 $G{=}50$ 领先（$+5.3$、$p=0.01$），在 $G{=}100$ 和 150 落后（$-2.4$、$-3.6$；$p=0.27$、$0.053$；表 13）。 表 20 在 Scene 的矩阵中加入重采样对照的模型 $M_{\mathrm{cx}}$ 与规划器 $\pi_{\mathrm{cx}}$。 Scene 上每个规划器都把系统带到其自身模型在四个模型中最不准的位置（每个粗体项都是所在列最大值），说明规划器会利用其优化模型的误差。 重采数据消除了旧规划器利用的误差（在 $\pi_{1}$ 的片段上，$M_{2}$ 的误差 27，对比 $M_{\mathrm{cx}}$ 的 57、$M_{1}$ 的 78），但新规划器又找到了相当大的新误差：$\pi_{2}$ 配 $M_{2}$ 为 69，对照规划器搭配自身模型为 75。 两种重拟合都没让模型对自身规划器更稳健，所以成功率相差不大。 在两轮都仅重拟合 $\Phi$ 的 PointMaze，重采数据相对对照在所有目标时距合并后高 5.1 点（[3.3, 6.9]，$p<10^{-4}$），在 $G{=}100$ 高 8.9 点，在 $G{=}150$ 高 5.1 点（表 14）。 因此五域中有四域受益于重新采样；我们不对 Scene 作此主张。

<a id="lapa-b0465"></a>

**Source:** p.39 · S14.T20

**Original:**

Table 20: Scene: the matrix of Table 19 with the re-collection control, the round-1 low level refit on twice the round-0 data ($M_{\mathrm{cx}}$) and its planner $\pi_{\mathrm{cx}}$. Bold: each model on the segments of the planner that uses it.

**中文:**

表 20：Scene，在表 19 的矩阵中加入重采对照，即用双倍第 0 轮数据重新拟合第一轮低层所得的 $M_{\mathrm{cx}}$ 及其规划器 $\pi_{\mathrm{cx}}$。 粗体表示每个模型在使用它的规划器所采片段上的结果。

<a id="lapa-b0466"></a>

**Source:** S14.T20

**Original:**

| Domain | model | demonstrator | $\pi_{0}$ | $\pi_{1}$ | $\pi_{2}$ | $\pi_{\mathrm{cx}}$ |
| --- | --- | --- | --- | --- | --- | --- |
| Scene | $M_{0}$ (offline) | 1.3 | **103** | 60 | 62 | 57 |
|  | $M_{1}$ (round 0) | 2.1 | 15 | **78** | 57 | 67 |
|  | $M_{2}$ (rounds 0–1) | 2.4 | 12 | 27 | **69** | 29 |
|  | $M_{\mathrm{cx}}$ ($2\times$ round 0) | 2.2 | 11 | 57 | 51 | **75** |

**中文:**

| 环境 | 模型 | 示范者 | $\pi_{0}$ | $\pi_{1}$ | $\pi_{2}$ | $\pi_{\mathrm{cx}}$ |
| --- | --- | --- | --- | --- | --- | --- |
| Scene | $M_{0}$（离线） | 1.3 | **103** | 60 | 62 | 57 |
|  | $M_{1}$（第 0 轮） | 2.1 | 15 | **78** | 57 | 67 |
|  | $M_{2}$（第 0–1 轮） | 2.4 | 12 | 27 | **69** | 29 |
|  | $M_{\mathrm{cx}}$（$2\times$ 第 0 轮） | 2.2 | 11 | 57 | 51 | **75** |

## 15 已发布的 HWM 实现

<a id="lapa-b0467"></a>

**Source:** S15

**Original:**

15 The Released HWM Implementation

**中文:**

15 已发布的 HWM 实现

<a id="lapa-b0468"></a>

**Source:** p.37 · S15.p1.1

**Original:**

We also measured the competence gap and the attribution in an implementation we did not write, the released HWM code and checkpoints (Zhang et al., 2026b) on Diverse Maze (PLDM world model; 25 maps, medium and hard tasks, 40 trials each).

**中文:**

我们还在并非由我们编写的实现上测量能力缺口与归因：采用 HWM 的发布代码和检查点（Zhang 等，2026b），在 Diverse Maze 上运行 PLDM 世界模型（25 张地图，中等和困难任务各 40 次试验）。

<a id="lapa-b0469"></a>

**Source:** S15.SS0.SSS0.Px1

**Original:**

Reproduction.

**中文:**

复现。

<a id="lapa-b0470"></a>

**Source:** p.37 · S15.SS0.SSS0.Px1.p1.1

**Original:**

The released code reproduces HWM’s advantage over flat planning: HWM reaches 90% on medium and 90% on hard tasks, flat PLDM 57.5% and 52.5% (the paper reports 95%/83% for HWM and 84%/44% for flat PLDM).

**中文:**

在发布代码中我们复现了 HWM 相对平坦规划的优势：中等、困难任务上 HWM 成功率均为 90%，平坦 PLDM 分别为 57.5% 和 52.5%（原论文 HWM 为 95%/83%，平坦 PLDM 为 84%/44%）。

<a id="lapa-b0471"></a>

**Source:** S15.SS0.SSS0.Px2

**Original:**

Gap.

**中文:**

缺口。

<a id="lapa-b0472"></a>

**Source:** p.37 · S15.SS0.SSS0.Px2.p1.1

**Original:**

We loaded HWM’s position prober for the level-1 latent (prober error 0.05 cells) and decoded every macro-step’s subgoal, the low level’s predicted terminal latent and the latent actually reached. After one macro-step the agent lands 0.52 cells (RMS) from its subgoal, against 0.35 cells for the high level’s prediction on held-out demonstrator transitions: a factor of 2–3 in squared error, close to TwoRoom ($2.3\times$) and far below Cube, Scene and PointMaze.

**中文:**

我们加载 HWM 从一级隐状态估计位置的探针（误差 0.05 个网格），解码每个宏步的子目标、低层预测终点隐状态与实际达到的隐状态。 一个宏步后，落点离子目标的均方根距离为 0.52 格；高层在留出示范转移上的预测为 0.35 格。平方误差相差 2–3 倍，接近 TwoRoom（$2.3\times$），远低于 Cube、Scene、PointMaze。

<a id="lapa-b0473"></a>

**Source:** S15.SS0.SSS0.Px3

**Original:**

Attribution.

**中文:**

归因。

<a id="lapa-b0474"></a>

**Source:** p.37 · S15.SS0.SSS0.Px3.p1.1

**Original:**

Among failed macro-steps, competence failures make up 82–95% (medium) and 77–95% (hard) for thresholds of 0.5–1 cell: the low level’s model is accurate (median model error 0.05 cells2), but its own plan already stops short of the subgoal. In the released implementation, attribution would therefore route practice data to the high level, the opposite of Cube and the same direction as Push-T.

**中文:**

对于 0.5–1 格的阈值，在失败宏步中，能力型占中等任务的 82–95%、困难任务的 77–95%。低层模型本身准确（模型误差中位数 0.05 平方格），但它选择的计划本就停在子目标之前。 所以在该发布实现中，归因会把实践路由给高层，与 Cube 相反，与 Push-T 方向一致。

## 16 H-JEPA：设置与完整结果

<a id="lapa-b0475"></a>

**Source:** S16

**Original:**

16 H-JEPA: Setup and Full Results

**中文:**

16 H-JEPA：设置与完整结果

<a id="lapa-b0476"></a>

**Source:** p.40 · S16.p1.1

**Original:**

This section details the experiments with the second family of hierarchies (Sec. 5). Every model and planner is the released one; we add only the three components of Sec. 4, with the settings fixed on the development domains of the LeWM family.

**中文:**

本节详述第二类层次模型的实验（§5）。 所有模型和规划器均为发布版本，我们只增加 §4 的三个组件，参数沿用在 LeWM 系列开发域上固定的设置。

<a id="lapa-b0477"></a>

**Source:** p.40 · S16.SS0.SSS0.Px1

**Original:**

Model, planners and checkpoints.

**中文:**

模型、规划器与检查点。

<a id="lapa-b0478"></a>

**Source:** p.40 · S16.SS0.SSS0.Px1.p1.1

**Original:**

H-JEPA (Zhang et al., 2026a) learns one latent space per level end-to-end. On FourRoom (a point agent in four rooms connected by doors, some of which are closed; images as input) we use the three released two-level checkpoints (seeds 42, 43 and 44), each with its released planners and evaluation configuration, unchanged: both levels plan with gradient-based solvers; level 2 has a 4-dimensional latent macro-action and one level-2 step covers two level-1 action blocks of five steps, so the planner replans every 10 environment steps, which is exactly one level-2 step. A segment is therefore one replanning interval, and the subgoal of a segment is level 2’s first predicted latent. The seed-42 checkpoint solves 86% of the 50 official evaluation tasks in our runs of the released code, and 86% of our 100 new tasks of the same distribution (Table 23). The flat baseline is the released single-level LeWM of the same seed under the released configuration.

**中文:**

H-JEPA（Zhang 等，2026a）端到端学习每个层级的独立潜空间。 FourRoom 是点状智能体在四个由门相连的房间中移动的图像任务，部分门关闭。我们使用三个已发布双层检查点（种子 42、43、44），保留各自的规划器和评估配置：两层均用梯度求解器；二层宏动作维度为 4，一个二层步覆盖两个各长五步的一级动作块，因此每 10 个环境步重规划一次，恰相当于一个二层步。 每个片段对应一次重规划间隔，其子目标是二层首个预测隐状态。 我们运行发布代码时，种子 42 检查点在 50 个官方评估任务上完成 86%，在同分布的 100 个新任务上也完成 86%（表 23）。 平坦基线为同一种子、按发布配置运行的单层 LeWM。

<a id="lapa-b0479"></a>

**Source:** S16.SS0.SSS0.Px2

**Original:**

Tasks.

**中文:**

任务。

<a id="lapa-b0480"></a>

**Source:** p.40 · S16.SS0.SSS0.Px2.p1.1

**Original:**

We drew new tasks with the released generator and its deterministic expert, one active distractor and the official data configuration, so that no task was seen when the checkpoints were selected. Evaluation: 100 tasks whose goal is two rooms away (75 expert steps; the official distribution) with the official budget of 210 steps; the same tasks with a budget of 120 steps; 100 tasks whose goal is three rooms away with a door closed (85 expert steps, budget 240); and 100 two-room tasks with 90 expert steps (budget 250). Budgets are $2.8\times$ the expert length, as in the official configuration. Practice tasks come from the same generator with other seeds (two-room tasks of 75 steps and three-room tasks of 100 steps, 100 each per round). All three checkpoints are evaluated on the same tasks, and every method uses the same task files; as in the rest of the paper, a task’s outcome is averaged over checkpoints and paired differences are tested over tasks (App. 13).

**中文:**

使用发布的生成器、确定性专家、一个活跃干扰物和官方数据配置抽取新题，确保检查点选择阶段未见过评估题。 评估包括：目标相隔两房间的 100 题（专家需 75 步，官方分布）按官方 210 步预算运行；同批题以 120 步预算再测；目标相隔三房间且有门关闭的 100 题（专家 85 步，预算 240）；另有专家 90 步的两房间 100 题（预算 250）。 预算为专家轨迹长度的 $2.8\times$，与官方配置一致。 实践任务用同一生成器、不同种子，每轮各取 100 个专家 75 步的两房间任务和专家 100 步的三房间任务。 三个检查点的评估题一致，所有方法共用任务文件；与正文相同，逐题按检查点平均，再按题检验配对差（附录 13）。

<a id="lapa-b0481"></a>

**Source:** S16.SS0.SSS0.Px3

**Original:**

Components.

**中文:**

组件。

<a id="lapa-b0482"></a>

**Source:** S16.SS0.SSS0.Px3.p1.1

**Original:**

$\Phi$ maps the level-2 latent at the start of a segment and the commanded level-2 subgoal to the level-2 latent reached 10 steps later. It uses the architecture and training of the paper’s $\Phi$ (residual correction initialised at zero, ensemble of five bootstrap members, 6k AdamW steps, batch 512, hindsight pairs) and plugs into the level-2 rollout exactly as in Eq. (4): the commanded subgoal stays level 2’s raw prediction, and the cost is evaluated on predicted landings. For attribution, the level-1 plan’s predicted terminal observation is encoded to level 2, so that the planned miss $p$, the model error $e$ and the miss $m$ of Eq. (2) live in the latent in which subgoals are commanded. H-JEPA’s level-2 latent has its own scale, so we transfer $\tau$ by the rule that gave $\tau=75$ in our hierarchy, a quarter of the median commanded subgoal step of round-0 practice, which gives $\tau=4.3$, $7.3$ and $7.8$ for the three checkpoints; $\tau$ is then fixed. Low-level adaptation fine-tunes level 1’s predictor and action embedder (encoders frozen) on executed segments mixed 50/50 with demonstrator windows, with the planner’s own objective (level-1 latent error after rolling out the executed action blocks), as in App. 12. Each practice round has 200 episodes; $\rho_{H}=5\%$ and $\rho_{L}=50\%$ are unchanged. The demonstrator-data controls train $\Phi$ on 100k demonstrator transitions (target: level 2’s prediction for the demonstrator’s own macro-action) and adapt level 1 on demonstrator windows only. The data-collection control refits the round-1 models on twice as much round-0 practice (400 episodes), so that round 2 and the control see as much data.

**中文:**

$\Phi$ 将片段起点的二层隐状态和指令子目标映射到 10 步后实际达到的二层隐状态。 结构和训练方式与正文 $\Phi$ 相同（零初始化残差、五成员 bootstrap 集成、6000 步 AdamW、批大小 512、事后样本对）；同式（4）接入二层展开，下达的子目标仍是二层原始预测，代价则在预测落点上计算。 为做归因，先把一级计划的预测终端观测编码到二层，使式（2）中的计划偏差 $p$、模型误差 $e$、实际偏差 $m$ 与子目标在同一潜空间。 H-JEPA 二层潜空间有自身尺度，故按在我们模型上产生 $\tau=75$ 的同一规则迁移 $\tau$，即第 0 轮实践中所下达子目标步长中位数的四分之一；三个检查点分别得到 $\tau=4.3$、$7.3$、$7.8$，之后固定 $\tau$。 低层适配依照附录 12，在执行片段与示范窗口 50:50 混合的数据上微调一级预测器和动作嵌入器，编码器冻结，使用规划器自身的目标，即展开执行的动作块后的一级隐状态误差。 每轮实践 200 回合，$\rho_{H}=5\%$ 与 $\rho_{L}=50\%$ 不变。 示范数据对照用十万条示范转移训练 $\Phi$（目标为二层对示范者自身宏动作的预测），一级只在示范窗口上适配。 采集对照则在双倍第 0 轮实践（400 个回合）上重拟合第一轮模型，使对照与第二轮看到同量数据。

<a id="lapa-b0483"></a>

**Source:** p.40 · S16.T21

**Original:**

Table 21: Attribution and routing on the released H-JEPA. Failed segments of each practice round (200 episodes, about 4,100 segments per round and checkpoint) split into competence and dynamics failures. Round 0 selects both levels for every checkpoint; round 1 selects only the high level, so round 2 refits $\Phi$ on all practice and keeps the round-1 low level.

**中文:**

表 21：发布的 H-JEPA 上的归因及路由。 将每轮实践的失败段拆为能力型与动力学型；每轮 200 回合，每个检查点每轮约 4100 个片段。 第 0 轮对所有检查点均选两层，第 1 轮只选高层，故第二轮在全部实践上重拟合 $\Phi$，保留第一轮低层。

<a id="lapa-b0484"></a>

**Source:** S16.T21

**Original:**

|  | Round 0 | Round 0 | Round 0 | Round 1 | Round 1 | Round 1 |
| --- | --- | --- | --- | --- | --- | --- |
| Checkpoint | reached | competence | dynamics | reached | competence | dynamics |
| seed 42 | 24.1% | 46.6% | 53.4% | 50.8% | 68.3% | 31.7% |
| seed 43 | 64.2% | 20.3% | 79.7% | 86.0% | 53.7% | 46.3% |
| seed 44 | 66.3% | 19.6% | 80.4% | 88.8% | 50.2% | 49.8% |
| updated | high and low level | high and low level | high and low level | high level only | high level only | high level only |

**中文:**

|  | 第 0 轮 | 第 0 轮 | 第 0 轮 | 第 1 轮 | 第 1 轮 | 第 1 轮 |
| --- | --- | --- | --- | --- | --- | --- |
| 检查点 | 已到达 | 能力型 | 动力学型 | 已到达 | 能力型 | 动力学型 |
| 种子 42 | 24.1% | 46.6% | 53.4% | 50.8% | 68.3% | 31.7% |
| 种子 43 | 64.2% | 20.3% | 79.7% | 86.0% | 53.7% | 46.3% |
| 种子 44 | 66.3% | 19.6% | 80.4% | 88.8% | 50.2% | 49.8% |
| 更新对象 | 高层及低层 | 高层及低层 | 高层及低层 | 仅高层 | 仅高层 | 仅高层 |

<a id="lapa-b0485"></a>

**Source:** S16.SS0.SSS0.Px4

**Original:**

The gap and what $\Phi$ learns.

**中文:**

能力缺口及 $\Phi$ 学到了什么。

<a id="lapa-b0486"></a>

**Source:** p.41 · S16.SS0.SSS0.Px4.p1.1

**Original:**

Table 22 measures, on the official planner’s held-out evaluation segments, how far three assumptions about the landing are from the actual landing. The official planner assumes that the agent reaches its subgoal; its error is $3.1$–$3.7\times$ the high level’s error on 10,000 held-out demonstrator transitions (2.10–2.18). $\Phi$ trained on the agent’s round-0 practice (other tasks) removes 41–47% of this error on two-room tasks and 66–72% on three-room tasks; $\Phi$ trained on 100k demonstrator transitions removes 12–20% and 29–30%. On the same two-room segments, level 1’s 10-step error on the agent’s executed actions is $4.2\times$ its error on held-out demonstrator actions (7.4 vs. 1.7, mean over checkpoints, level-1 latent; Table 1); adapting level 1 on demonstrator data leaves 6.4, adapting it on agent data 3.6. In the level-2 latent, adapting the low level on agent data halves the model error on these segments (median 3.0–3.3 to 1.5–1.6), and round 2 raises the share of segments that reach their subgoal from 41%, 68% and 74% to 59%, 84% and 87%.

**中文:**

表 22 在官方规划器的留出评估片段上，测量三种落点假设距实际落点有多远。 官方规划器假定会到达子目标；其误差是高层在一万条留出示范转移上误差（2.10–2.18）的 $3.1$–$3.7\times$。 $\Phi$ 用智能体第 0 轮实践（其他任务）训练后，在两房间和三房间分别消除 41–47%、66–72% 的误差；$\Phi$ 用十万条示范转移训练只分别消除 12–20%、29–30%。 在相同的两房间片段上，一级对智能体实际动作的 10 步误差是对留出示范动作误差的 $4.2\times$（7.4 对 1.7，按检查点平均，一级潜空间；表 1）；用示范数据适配后为 6.4，用智能体数据则为 3.6。 在二层潜空间，用智能体数据适配低层使这些片段的模型误差减半（中位数从 3.0–3.3 到 1.5–1.6）；第二轮使达到子目标的片段比例从 41%、68%、74% 分别升到 59%、84%、87%。

<a id="lapa-b0487"></a>

**Source:** p.41 · S16.T22

**Original:**

Table 22: Landing error on the official planner’s own segments (mean squared level-2 error; 1,660–2,150 segments per cell). Demonstrator column: the high level’s error on 10,000 held-out demonstrator transitions (its prediction for the demonstrator’s own macro-action against the latent reached).

**中文:**

表 22：官方规划器自身片段上的落点误差（二层均方误差，每格 1660–2150 个片段）。 示范者列：高层在一万条留出示范转移上的误差，比较其对示范者自身宏动作的预测与实际到达的隐状态。

<a id="lapa-b0488"></a>

**Source:** S16.T22

**Original:**

| Tasks | Checkpoint | demonstrator | subgoal (official) | $\Phi$, demonstrator data | $\Phi$, agent practice | no motion |
| --- | --- | --- | --- | --- | --- | --- |
| 2 rooms | seed 42 | 2.13 | 6.92 | 5.58 | 3.68 | 42.4 |
|  | seed 43 | 2.18 | 7.00 | 5.73 | 3.86 | 45.7 |
|  | seed 44 | 2.10 | 6.53 | 5.73 | 3.85 | 44.9 |
| 3 rooms | seed 42 | 2.13 | 7.85 | 5.61 | 2.23 | 18.6 |
|  | seed 43 | 2.18 | 7.66 | 5.41 | 2.15 | 29.2 |
|  | seed 44 | 2.10 | 7.35 | 5.16 | 2.50 | 28.9 |

**中文:**

| 任务 | 检查点 | 示范者 | 子目标（官方） | $\Phi$，示范数据 | $\Phi$，自身实践 | 假设不动 |
| --- | --- | --- | --- | --- | --- | --- |
| 两房间 | 种子 42 | 2.13 | 6.92 | 5.58 | 3.68 | 42.4 |
|  | 种子 43 | 2.18 | 7.00 | 5.73 | 3.86 | 45.7 |
|  | 种子 44 | 2.10 | 6.53 | 5.73 | 3.85 | 44.9 |
| 三房间 | 种子 42 | 2.13 | 7.85 | 5.61 | 2.23 | 18.6 |
|  | 种子 43 | 2.18 | 7.66 | 5.41 | 2.15 | 29.2 |
|  | 种子 44 | 2.10 | 7.35 | 5.16 | 2.50 | 28.9 |

<a id="lapa-b0489"></a>

**Source:** S16.SS0.SSS0.Px5

**Original:**

Success.

**中文:**

成功率。

<a id="lapa-b0490"></a>

**Source:** p.41 · S16.SS0.SSS0.Px5.p1.1

**Original:**

Table 23 gives every checkpoint. Round 2 improves on the official planner for every checkpoint on two-room tasks ($+3$, $+10$, $+5$ points) and three-room tasks ($+39$, $+17$, $+5$), and on both it beats the data-collection control ($+4.7$ [0.7, 8.7], $p=0.038$; $+15.0$ [9.0, 21.0], $p<10^{-4}$) and on three-room tasks it also beats round 1 ($+11.3$ [5.7, 17.0], $p<0.001$). On three-room tasks, $\Phi$ alone helps only the seed-42 checkpoint, whose round-0 failures were 47% competence failures; for the other two (20%), most failures were the low level’s, and the high-level gain appears only after the low level has been adapted and the round-1 practice re-attributed (Table 21). With a budget of 120 steps (one level-2 planning horizon), every update from agent practice helps on every checkpoint ($\Phi$ $+10.3$, low level $+8.7$, both $+11.0$; all $p<0.003$), while $\Phi$ trained on demonstrator data lowers success by 7.0 points ($p=0.035$); round 2 reaches 83.7% ($+14.0$ [8.0, 20.0], $p<10^{-4}$), but here it does not significantly beat the data-collection control ($+3.7$, $p=0.14$). On two-room tasks with 90 expert steps, $\Phi$ adds $+6.0$ [1.7, 10.3] points ($p=0.012$). Planning with level 1 alone solves 35.0% of the official tasks (12.0% with a budget of 120), so the hierarchy itself matters here as well.

**中文:**

表 23 分列各检查点。 第二轮在每个检查点都优于官方规划器，两房间分别提高 $+3$、$+10$、$+5$ 个百分点，三房间提高 $+39$、$+17$、$+5$；两类任务也都优于数据采集对照（$+4.7$ [0.7, 8.7]，$p=0.038$；$+15.0$ [9.0, 21.0]，$p<10^{-4}$），三房间上还胜过第一轮（$+11.3$ [5.7, 17.0]，$p<0.001$）。 三房间任务中，仅种子 42 的检查点单用 $\Phi$ 有益，其第 0 轮失败中 47% 为能力型；另两个检查点约 20%，多数失败属于低层，须先适配低层、再对第一轮实践重作归因，才出现高层收益（表 21）。 预算 120 步（一个二层规划时域）时，自身实践的所有更新均对各检查点有帮助（$\Phi$ $+10.3$、低层 $+8.7$、两层 $+11.0$；均 $p<0.003$）。示范训练的 $\Phi$ 则使成功率下降 7.0 个百分点（$p=0.035$）；第二轮达到 83.7%（$+14.0$ [8.0, 20.0]，$p<10^{-4}$），但未显著胜过采集对照（$+3.7$，$p=0.14$）。 专家 90 步的两房间任务上，$\Phi$ 增加 $+6.0$ [1.7, 10.3] 个百分点（$p=0.012$）。 仅用一级规划在官方任务上成功率 35.0%（120 步预算时为 12.0%），可见层次结构本身也有作用。

<a id="lapa-b0491"></a>

**Source:** p.42 · S16.T23

**Original:**

Table 23: Success (%) per checkpoint on the released H-JEPA (100 tasks per set; budget after the comma). $\Delta$: paired difference to the official planner, averaged over checkpoints per task, bootstrap 95% CI and sign-flip permutation test over tasks. †90 expert steps.

**中文:**

表 23：已发布 H-JEPA 各检查点成功率（%；每集 100 题，逗号后为预算）。 $\Delta$ 为相对官方规划器的配对差；逐题按检查点平均，按任务计算 bootstrap 95% 置信区间并做符号翻转置换检验。† 专家轨迹长 90 步。

<a id="lapa-b0492"></a>

**Source:** S16.T23

**Original:**

| Tasks | Planner | seed 42 | seed 43 | seed 44 | mean | $\Delta$ vs. official [95% CI] |
| --- | --- | --- | --- | --- | --- | --- |
| 2 rooms, 210 | Flat planner (level 1 only) | 33 | 47 | 25 | 35.0 | $-47.0$ [$-55.0$, $-38.7$], $p{<}10^{-4}$ |
|  | Official H-JEPA | 86 | 76 | 84 | 82.0 |  |
|  | + $\Phi$ on demonstrator data | 89 | 77 | 85 | 83.7 | $+1.7$ [$-2.0$, $+5.7$], $p{=}0.500$ |
|  | + level 1 on demonstrator data | 83 | 76 | 87 | 82.0 | $-0.0$ [$-2.3$, $+2.3$], $p{=}1.000$ |
|  | + $\Phi$ (agent practice) | 87 | 83 | 89 | 86.3 | $+4.3$ [$+0.7$, $+8.0$], $p{=}0.028$ |
|  | + level 1 (agent practice) | 87 | 79 | 88 | 84.7 | $+2.7$ [$-0.3$, $+5.7$], $p{=}0.136$ |
|  | LAPA, round 1 (both levels) | 88 | 78 | 88 | 84.7 | $+2.7$ [$-1.0$, $+6.3$], $p{=}0.203$ |
|  | control: $2\times$ round-0 data | 80 | 81 | 89 | 83.3 | $+1.3$ [$-3.0$, $+5.7$], $p{=}0.648$ |
|  | LAPA, round 2 | 89 | 86 | 89 | 88.0 | $+6.0$ [$+2.0$, $+10.0$], $p{=}0.008$ |
| 2 rooms, 120 | Flat planner (level 1 only) | 15 | 11 | 10 | 12.0 | $-57.7$ [$-64.0$, $-51.3$], $p{<}10^{-4}$ |
|  | Official H-JEPA | 68 | 69 | 72 | 69.7 |  |
|  | + $\Phi$ on demonstrator data | 66 | 57 | 65 | 62.7 | $-7.0$ [$-13.0$, $-1.0$], $p{=}0.034$ |
|  | + $\Phi$ (agent practice) | 84 | 76 | 80 | 80.0 | $+10.3$ [$+4.3$, $+16.3$], $p{=}0.002$ |
|  | + level 1 (agent practice) | 82 | 73 | 80 | 78.3 | $+8.7$ [$+4.0$, $+13.7$], $p{=}0.001$ |
|  | LAPA, round 1 (both levels) | 81 | 75 | 86 | 80.7 | $+11.0$ [$+4.7$, $+17.3$], $p{=}0.002$ |
|  | control: $2\times$ round-0 data | 80 | 76 | 84 | 80.0 | $+10.3$ [$+4.7$, $+16.3$], $p{=}0.001$ |
|  | LAPA, round 2 | 84 | 82 | 85 | 83.7 | $+14.0$ [$+8.0$, $+20.0$], $p{<}10^{-4}$ |
| 3 rooms, 240 | Flat planner (level 1 only) | 0 | 0 | 0 | 0.0 | $-24.0$ [$-29.7$, $-18.7$], $p{<}10^{-4}$ |
|  | Official H-JEPA | 23 | 20 | 29 | 24.0 |  |
|  | + $\Phi$ on demonstrator data | 16 | 17 | 26 | 19.7 | $-4.3$ [$-10.0$, $+1.0$], $p{=}0.161$ |
|  | + $\Phi$ (agent practice) | 56 | 20 | 29 | 35.0 | $+11.0$ [$+5.7$, $+16.0$], $p{<}0.001$ |
|  | + level 1 (agent practice) | 21 | 17 | 28 | 22.0 | $-2.0$ [$-6.0$, $+2.0$], $p{=}0.426$ |
|  | LAPA, round 1 (both levels) | 51 | 21 | 27 | 33.0 | $+9.0$ [$+3.3$, $+14.3$], $p{=}0.003$ |
|  | control: $2\times$ round-0 data | 37 | 19 | 32 | 29.3 | $+5.3$ [$-1.0$, $+11.7$], $p{=}0.117$ |
|  | LAPA, round 2 | 62 | 37 | 34 | 44.3 | $+20.3$ [$+14.0$, $+27.0$], $p{<}10^{-4}$ |
| 2 rooms†, 250 | Official H-JEPA | 70 | 51 | 77 | 66.0 |  |
|  | + $\Phi$ (agent practice) | 77 | 55 | 84 | 72.0 | $+6.0$ [$+1.7$, $+10.3$], $p{=}0.012$ |

**中文:**

| 任务 | 规划器 | 种子 42 | 种子 43 | 种子 44 | 均值 | 相对官方的 $\Delta$ [95% 置信区间] |
| --- | --- | --- | --- | --- | --- | --- |
| 两房间，210 | 平坦规划器（仅一级） | 33 | 47 | 25 | 35.0 | $-47.0$ [$-55.0$, $-38.7$], $p{<}10^{-4}$ |
|  | 官方 H-JEPA | 86 | 76 | 84 | 82.0 |  |
|  | + 用示范数据拟合 $\Phi$ | 89 | 77 | 85 | 83.7 | $+1.7$ [$-2.0$, $+5.7$], $p{=}0.500$ |
|  | + 用示范数据适配一级 | 83 | 76 | 87 | 82.0 | $-0.0$ [$-2.3$, $+2.3$], $p{=}1.000$ |
|  | + $\Phi$（自身实践） | 87 | 83 | 89 | 86.3 | $+4.3$ [$+0.7$, $+8.0$], $p{=}0.028$ |
|  | + 一级（自身实践） | 87 | 79 | 88 | 84.7 | $+2.7$ [$-0.3$, $+5.7$], $p{=}0.136$ |
|  | LAPA 第 1 轮（两层） | 88 | 78 | 88 | 84.7 | $+2.7$ [$-1.0$, $+6.3$], $p{=}0.203$ |
|  | 对照：$2\times$ 第 0 轮数据 | 80 | 81 | 89 | 83.3 | $+1.3$ [$-3.0$, $+5.7$], $p{=}0.648$ |
|  | LAPA 第 2 轮 | 89 | 86 | 89 | 88.0 | $+6.0$ [$+2.0$, $+10.0$], $p{=}0.008$ |
| 两房间，120 | 平坦规划器（仅一级） | 15 | 11 | 10 | 12.0 | $-57.7$ [$-64.0$, $-51.3$], $p{<}10^{-4}$ |
|  | 官方 H-JEPA | 68 | 69 | 72 | 69.7 |  |
|  | + 用示范数据拟合 $\Phi$ | 66 | 57 | 65 | 62.7 | $-7.0$ [$-13.0$, $-1.0$], $p{=}0.034$ |
|  | + $\Phi$（自身实践） | 84 | 76 | 80 | 80.0 | $+10.3$ [$+4.3$, $+16.3$], $p{=}0.002$ |
|  | + 一级（自身实践） | 82 | 73 | 80 | 78.3 | $+8.7$ [$+4.0$, $+13.7$], $p{=}0.001$ |
|  | LAPA 第 1 轮（两层） | 81 | 75 | 86 | 80.7 | $+11.0$ [$+4.7$, $+17.3$], $p{=}0.002$ |
|  | 对照：$2\times$ 第 0 轮数据 | 80 | 76 | 84 | 80.0 | $+10.3$ [$+4.7$, $+16.3$], $p{=}0.001$ |
|  | LAPA 第 2 轮 | 84 | 82 | 85 | 83.7 | $+14.0$ [$+8.0$, $+20.0$], $p{<}10^{-4}$ |
| 三房间，240 | 平坦规划器（仅一级） | 0 | 0 | 0 | 0.0 | $-24.0$ [$-29.7$, $-18.7$], $p{<}10^{-4}$ |
|  | 官方 H-JEPA | 23 | 20 | 29 | 24.0 |  |
|  | + 用示范数据拟合 $\Phi$ | 16 | 17 | 26 | 19.7 | $-4.3$ [$-10.0$, $+1.0$], $p{=}0.161$ |
|  | + $\Phi$（自身实践） | 56 | 20 | 29 | 35.0 | $+11.0$ [$+5.7$, $+16.0$], $p{<}0.001$ |
|  | + 一级（自身实践） | 21 | 17 | 28 | 22.0 | $-2.0$ [$-6.0$, $+2.0$], $p{=}0.426$ |
|  | LAPA 第 1 轮（两层） | 51 | 21 | 27 | 33.0 | $+9.0$ [$+3.3$, $+14.3$], $p{=}0.003$ |
|  | 对照：$2\times$ 第 0 轮数据 | 37 | 19 | 32 | 29.3 | $+5.3$ [$-1.0$, $+11.7$], $p{=}0.117$ |
|  | LAPA 第 2 轮 | 62 | 37 | 34 | 44.3 | $+20.3$ [$+14.0$, $+27.0$], $p{<}10^{-4}$ |
| 两房间†，250 | 官方 H-JEPA | 70 | 51 | 77 | 66.0 |  |
|  | + $\Phi$（自身实践） | 77 | 55 | 84 | 72.0 | $+6.0$ [$+1.7$, $+10.3$], $p{=}0.012$ |

<a id="lapa-b0493"></a>

**Source:** S16.SS0.SSS0.Px6

**Original:**

Push-T.

**中文:**

Push-T。

<a id="lapa-b0494"></a>

**Source:** p.42 · S16.SS0.SSS0.Px6.p1.1

**Original:**

We repeated the study with the three released two-level H-JEPA checkpoints for Push-T (seeds 42, 43 and 44), again with the released planners and evaluation configuration unchanged (budget 90 steps; a segment is one level-2 step of 10 environment steps). Our runner reproduces the released result (44% of the 50 official tasks with the seed-42 checkpoint; released: 45.3% over the three seeds). Evaluation uses 100 new tasks from the released generator with another seed, without the 11 that coincide with official tasks; a practice round has 400 episodes (about 2,750 segments per checkpoint), and $\tau$ follows the same rule as on FourRoom. Table 24 gives the round-0 attribution and the success of every update. Competence failures are rare for two checkpoints (3.4% and 3.1% of the failed segments), so LAPA updates only their low level; for the third (14.2%) it updates both levels. The predictions hold checkpoint by checkpoint: $\Phi$ alone costs 9 points on each low-level-only checkpoint, whereas low-level adaptation gains 2 and 13 points there, and both levels together are the best update for the third checkpoint ($+14$).

**中文:**

用 Push-T 上发布的三个两层 H-JEPA 检查点（种子 42、43、44）重复实验，保留规划器和评估配置（预算 90 步，每段一个二层步，即 10 个环境步）。 运行程序复现了发布的结果（种子 42 在官方 50 题成功率为 44%，发布的三种子均值为 45.3%）。 换种子用同一生成器取 100 个新任务评估，排除与官方任务重合的 11 题；每轮 400 个练习回合（每个检查点约 2750 段），$\tau$ 沿用 FourRoom 的规则。 表 24 给出第 0 轮归因和各种更新的成功率。 两个检查点的能力型失败少（占失败段 3.4%、3.1%），只更新低层；第三个占 14.2%，更新两层。 预测逐检查点成立：在仅选低层的两个检查点上，单用 $\Phi$ 都掉 9 点，低层适配则分别提高 2 和 13 点；第三个检查点以两层同更最优（$+14$）。

<a id="lapa-b0495"></a>

**Source:** p.42 · S16.T24

**Original:**

Table 24: Released H-JEPA on Push-T (100 new tasks, budget 90). Competence: share of competence failures among the failed segments of round-0 practice; routed: the levels that LAPA updates (H: $\Phi$, L: low level), i.e. the Round-1 planner. Flat: the released flat LeWM; demo: the same update from 100k demonstrator transitions. $\Delta$: paired difference to the official planner, averaged over checkpoints per task, bootstrap 95% CI and sign-flip permutation test over tasks.

**中文:**

表 24：发布的 H-JEPA 在 Push-T 的结果（100 个新任务，预算 90）。 Competence 为第 0 轮实践中能力型占失败段的比例；routed 为 LAPA 更新的层（H：$\Phi$；L：低层），相应产生第一轮规划器。 Flat 为发布的平坦 LeWM；demo 为用十万条示范转移做相同更新。 $\Delta$ 表示对官方规划器的配对差，逐题跨检查点平均，按任务求 bootstrap 95% 区间和符号翻转置换检验。

<a id="lapa-b0496"></a>

**Source:** S16.T24

**Original:**

| Checkpoint | competence | routed | Flat | Offline | $\Phi$, demo | $\Phi$, agent | Low level, demo | Low level, agent | Both levels | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| seed 42 | 3.4% | L | 40 | 49 | 48 | 40 | 47 | 51 | 43 | 51 | 42 |
| seed 43 | 14.2% | H+L | 43 | 41 | 43 | 42 | 45 | 52 | 55 | 55 | 48 |
| seed 44 | 3.1% | L | 38 | 42 | 37 | 33 | 41 | 55 | 41 | 55 | 49 |
| mean |  |  | 40.3 | 44.0 | 42.7 | 38.3 | 44.3 | 52.7 | 46.3 | 53.7 | 46.3 |
| $\Delta$ |  |  | $-3.7$ [$-11.7$, $+4.3$] | – | $-1.3$ [$-8.3$, $+5.7$] | $-5.7$ [$-12.7$, $+1.3$] | $+0.3$ [$-6.0$, $+6.7$] | $+8.7$ [$+2.0$, $+15.3$] | $+2.3$ [$-4.3$, $+9.0$] | $+9.7$ [$+2.7$, $+16.7$] | $+2.3$ [$-5.0$, $+10.0$] |
|  |  |  | $p=0.420$ |  | $p=0.781$ | $p=0.139$ | $p=1.000$ | $p=0.018$ | $p=0.568$ | $p=0.011$ | $p=0.607$ |

**中文:**

| 检查点 | 能力型 | 路由选择 | 平坦模型 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，示范数据 | 低层，自身实践 | 两层均更新 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 种子 42 | 3.4% | L | 40 | 49 | 48 | 40 | 47 | 51 | 43 | 51 | 42 |
| 种子 43 | 14.2% | H+L | 43 | 41 | 43 | 42 | 45 | 52 | 55 | 55 | 48 |
| 种子 44 | 3.1% | L | 38 | 42 | 37 | 33 | 41 | 55 | 41 | 55 | 49 |
| 均值 |  |  | 40.3 | 44.0 | 42.7 | 38.3 | 44.3 | 52.7 | 46.3 | 53.7 | 46.3 |
| $\Delta$ |  |  | $-3.7$ [$-11.7$, $+4.3$] | – | $-1.3$ [$-8.3$, $+5.7$] | $-5.7$ [$-12.7$, $+1.3$] | $+0.3$ [$-6.0$, $+6.7$] | $+8.7$ [$+2.0$, $+15.3$] | $+2.3$ [$-4.3$, $+9.0$] | $+9.7$ [$+2.7$, $+16.7$] | $+2.3$ [$-5.0$, $+10.0$] |
|  |  |  | $p=0.420$ |  | $p=0.781$ | $p=0.139$ | $p=1.000$ | $p=0.018$ | $p=0.568$ | $p=0.011$ | $p=0.607$ |

<a id="lapa-b0497"></a>

**Source:** S16.SS0.SSS0.Px7

**Original:**

AntMaze.

**中文:**

AntMaze。

<a id="lapa-b0498"></a>

**Source:** p.42 · S16.SS0.SSS0.Px7.p1.1

**Original:**

The same protocol on Visual AntMaze (an ant robot in the medium maze, observed through images) uses the three released two-level H-JEPA checkpoints (seeds 42, 43 and 44) with the released planners and evaluation configuration (budget 350 steps). Evaluation uses 100 new tasks from the released expert-grid generator with another seed (start and goal three cells apart); the offline planner solves 35.3% of them (released: 39.3% of the 50 official tasks). A practice round has 200 episodes, and $\tau$ follows the same rule. Competence failures are 0.6%, 0.3% and 1.3% of the failed round-0 segments, so LAPA updates only the low level of every checkpoint, predicting that this helps and $\Phi$ does not. Both predictions hold (Table 25): the low-level update raises success to 43.0% ($+7.7$ [2.0, 13.3], $p=0.012$), whereas $\Phi$ lowers it by 6.0 points ($p=0.056$) and both levels together by 7.7 ($p=0.014$). $\Phi$ trained on demonstrator data leaves success unchanged (36.7%, $+1.3$, n.s.), so here $\Phi$ from practice is even worse than $\Phi$ from demonstrations ($-7.3$, $p=0.025$); with competence failures this rare, attribution does not select $\Phi$. Adapting the low level on demonstrator windows instead gives 31.3% ($-4.0$, n.s.), so the low-level gain comes from the agent’s data ($+11.7$ over demonstrator data, $p<0.001$); the flat LeWM solves 25.0%. Round-1 practice again shows few competence failures (0.5–2.7%), so round 2 refits only the low level, on all practice so far; it reaches 41.7% ($+6.3$ [1.0, 11.7], $p=0.026$), no further gain over round 1.

**中文:**

Visual AntMaze 是观察图像、中型迷宫内的蚂蚁机器人；采用相同协议和三个已发布两层 H-JEPA 检查点（种子 42、43、44），保留官方规划器及 350 步预算的评估设置。 用发布的专家网格生成器换种子生成 100 个新任务（起点和终点相隔三格）；离线规划器成功率 35.3%（发布结果在官方 50 题上为 39.3%）。 每轮 200 个练习回合，$\tau$ 沿用相同规则。 三个检查点的能力型分别占第 0 轮失败段的 0.6%、0.3%、1.3%，因此均只更新低层；预测低层适配有益，而 $\Phi$ 无效。 两项预测均成立（表 25）：低层更新使成功率升至 43.0%（$+7.7$ [2.0, 13.3]，$p=0.012$），$\Phi$ 使其掉 6.0 点（$p=0.056$），同时改两层则掉 7.7 点（$p=0.014$）。 用示范数据学习的 $\Phi$ 对成功率无显著影响（36.7%，$+1.3$，不显著），所以在这里自身实践的 $\Phi$ 甚至劣于示范训练的 $\Phi$（$-7.3$、$p=0.025$）；能力型如此罕见时，归因不会选择 $\Phi$。 仅在示范窗口上适配低层则为 31.3%（$-4.0$，不显著），所以低层增益来自智能体数据（较示范数据高 $+11.7$，$p<0.001$）；平坦 LeWM 为 25.0%。 第一轮实践中能力型仍少（0.5–2.7%），因此第二轮只用迄今全部实践重拟合低层；成功率 41.7%（$+6.3$ [1.0, 11.7]，$p=0.026$），较第一轮无进一步提升。

<a id="lapa-b0499"></a>

**Source:** p.43 · S16.T25

**Original:**

Table 25: Released H-JEPA on AntMaze (100 new tasks, budget 350). Columns as in Table 24; for every checkpoint, round 1 is the low-level update.

**中文:**

表 25：发布的 H-JEPA 在 AntMaze（100 个新任务，预算 350）。 列定义同表 24；每个检查点的第一轮均为低层更新。

<a id="lapa-b0500"></a>

**Source:** S16.T25

**Original:**

| Checkpoint | competence | routed | Flat | Offline | $\Phi$, demo | $\Phi$, agent | Low level, demo | Low level, agent | Both levels | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| seed 42 | 0.6% | L | 25 | 35 | 39 | 31 | 31 | 41 | 26 | 41 | 42 |
| seed 43 | 0.3% | L | 21 | 35 | 41 | 34 | 36 | 52 | 31 | 52 | 47 |
| seed 44 | 1.3% | L | 29 | 36 | 30 | 23 | 27 | 36 | 26 | 36 | 36 |
| mean |  |  | 25.0 | 35.3 | 36.7 | 29.3 | 31.3 | 43.0 | 27.7 | 43.0 | 41.7 |
| $\Delta$ |  |  | $-10.3$ [$-17.7$, $-3.0$] | – | $+1.3$ [$-3.7$, $+6.3$] | $-6.0$ [$-12.0$, $-0.3$] | $-4.0$ [$-9.7$, $+1.7$] | $+7.7$ [$+2.0$, $+13.3$] | $-7.7$ [$-13.7$, $-2.0$] | $+7.7$ [$+2.0$, $+13.3$] | $+6.3$ [$+1.0$, $+11.7$] |
|  |  |  | $p=0.009$ |  | $p=0.704$ | $p=0.056$ | $p=0.203$ | $p=0.013$ | $p=0.014$ | $p=0.012$ | $p=0.026$ |

**中文:**

| 检查点 | 能力型 | 路由选择 | 平坦模型 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，示范数据 | 低层，自身实践 | 两层均更新 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 种子 42 | 0.6% | L | 25 | 35 | 39 | 31 | 31 | 41 | 26 | 41 | 42 |
| 种子 43 | 0.3% | L | 21 | 35 | 41 | 34 | 36 | 52 | 31 | 52 | 47 |
| 种子 44 | 1.3% | L | 29 | 36 | 30 | 23 | 27 | 36 | 26 | 36 | 36 |
| 均值 |  |  | 25.0 | 35.3 | 36.7 | 29.3 | 31.3 | 43.0 | 27.7 | 43.0 | 41.7 |
| $\Delta$ |  |  | $-10.3$ [$-17.7$, $-3.0$] | – | $+1.3$ [$-3.7$, $+6.3$] | $-6.0$ [$-12.0$, $-0.3$] | $-4.0$ [$-9.7$, $+1.7$] | $+7.7$ [$+2.0$, $+13.3$] | $-7.7$ [$-13.7$, $-2.0$] | $+7.7$ [$+2.0$, $+13.3$] | $+6.3$ [$+1.0$, $+11.7$] |
|  |  |  | $p=0.009$ |  | $p=0.704$ | $p=0.056$ | $p=0.203$ | $p=0.013$ | $p=0.014$ | $p=0.012$ | $p=0.026$ |

<a id="lapa-b0501"></a>

**Source:** S16.SS0.SSS0.Px8

**Original:**

Cube.

**中文:**

Cube。

<a id="lapa-b0502"></a>

**Source:** p.43 · S16.SS0.SSS0.Px8.p1.1

**Original:**

With the released two-level H-JEPA checkpoints on Cube (100 new tasks from the released generator, budget 30 steps, 600 practice episodes per round), the offline planner solves 38.0% (released: 47.3% of the 50 official tasks). Round-0 and round-1 practice have no competence failures, so both rounds update only the low level (Table 26): round 1 gains 3.0 points (n.s.), and round 2, refit on all practice so far, 9.0 ([2.3, 15.3], $p=0.011$). The same updates from demonstrator data change little ($\Phi$ 35.7%, low level 38.3%; n.s.), and the flat LeWM solves 32.3%.

**中文:**

在 Cube 已发布的两层 H-JEPA 检查点上（100 个新生成任务，预算 30 步，每轮实践 600 回合），离线规划器成功率 38.0%（发布结果为官方 50 题的 47.3%）。 第 0、1 轮都没有能力型失败，因此两轮均只改低层（表 26）：第一轮提高 3.0 点（不显著），第二轮用迄今所有实践重拟合，提高 9.0 点（[2.3, 15.3]，$p=0.011$）。 用示范数据做相同更新几乎无效（$\Phi$ 35.7%，低层 38.3%，均不显著），平坦 LeWM 为 32.3%。

<a id="lapa-b0503"></a>

**Source:** p.43 · S16.T26

**Original:**

Table 26: Released H-JEPA on Cube (100 new tasks, budget 30). Columns as in Table 24; for every checkpoint, both rounds update only the low level.

**中文:**

表 26：发布的 H-JEPA 在 Cube（100 个新任务，预算 30）。 列同表 24；对所有检查点，两轮均仅更新低层。

<a id="lapa-b0504"></a>

**Source:** S16.T26

**Original:**

| Checkpoint | competence | routed | Flat | Offline | $\Phi$, demo | $\Phi$, agent | Low level, demo | Low level, agent | Both levels | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| seed 42 | 0.0% | L | 28 | 39 | 35 | 43 | 47 | 51 | 38 | 51 | 47 |
| seed 43 | 0.0% | L | 32 | 41 | 34 | 37 | 40 | 35 | 32 | 35 | 45 |
| seed 44 | 0.0% | L | 37 | 34 | 38 | 35 | 28 | 37 | 39 | 37 | 49 |
| mean |  |  | 32.3 | 38.0 | 35.7 | 38.3 | 38.3 | 41.0 | 36.3 | 41.0 | 47.0 |
| $\Delta$ |  |  | $-5.7$ [$-12.7$, $+1.3$] | – | $-2.3$ [$-8.7$, $+4.0$] | $+0.3$ [$-7.3$, $+8.0$] | $+0.3$ [$-5.7$, $+6.3$] | $+3.0$ [$-3.3$, $+9.3$] | $-1.7$ [$-9.7$, $+6.0$] | $+3.0$ [$-3.3$, $+9.3$] | $+9.0$ [$+2.3$, $+15.3$] |
|  |  |  | $p=0.142$ |  | $p=0.536$ | $p=1.000$ | $p=1.000$ | $p=0.415$ | $p=0.743$ | $p=0.412$ | $p=0.011$ |

**中文:**

| 检查点 | 能力型 | 路由选择 | 平坦模型 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，示范数据 | 低层，自身实践 | 两层均更新 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 种子 42 | 0.0% | L | 28 | 39 | 35 | 43 | 47 | 51 | 38 | 51 | 47 |
| 种子 43 | 0.0% | L | 32 | 41 | 34 | 37 | 40 | 35 | 32 | 35 | 45 |
| 种子 44 | 0.0% | L | 37 | 34 | 38 | 35 | 28 | 37 | 39 | 37 | 49 |
| 均值 |  |  | 32.3 | 38.0 | 35.7 | 38.3 | 38.3 | 41.0 | 36.3 | 41.0 | 47.0 |
| $\Delta$ |  |  | $-5.7$ [$-12.7$, $+1.3$] | – | $-2.3$ [$-8.7$, $+4.0$] | $+0.3$ [$-7.3$, $+8.0$] | $+0.3$ [$-5.7$, $+6.3$] | $+3.0$ [$-3.3$, $+9.3$] | $-1.7$ [$-9.7$, $+6.0$] | $+3.0$ [$-3.3$, $+9.3$] | $+9.0$ [$+2.3$, $+15.3$] |
|  |  |  | $p=0.142$ |  | $p=0.536$ | $p=1.000$ | $p=1.000$ | $p=0.415$ | $p=0.743$ | $p=0.412$ | $p=0.011$ |

<a id="lapa-b0505"></a>

**Source:** S16.SS0.SSS0.Px9

**Original:**

HWM, two levels.

**中文:**

双层 HWM。

<a id="lapa-b0506"></a>

**Source:** p.43 · S16.SS0.SSS0.Px9.p1.1

**Original:**

The released two-level HWM checkpoints (seeds 42, 43 and 44; identity encoders above level 1, i.e. one latent space for both levels, trained end-to-end in the same code base and planned with the released gradient-based planners) ran the same protocol on FourRoom, with the task files of the H-JEPA study, and on Cube (100 new tasks from the released generator, budget 30 steps, 600 practice episodes per round; the offline planner solves 46.3%, released: 46.7% of the 50 official tasks). On Cube, round-0 practice has no competence failures for any checkpoint, so only the low level is updated (Table 27): success rises by 9.7 points ([2.7, 16.7], $p=0.010$), whereas $\Phi$ costs 10.0 points ($p=0.007$). The same updates from demonstrator data gain nothing (low level 45.7%, $\Phi$ 48.0%), so the low-level gain comes from the agent’s data ($+10.3$, $p=0.011$), while $\Phi$ from practice is worse than $\Phi$ from demonstrations ($-11.7$, $p=0.003$). Round 2 (again only the low level) reaches 54.0% ($+7.7$, n.s.), and the flat LeWM solves 32.3%. On FourRoom with one planning horizon (budget 120), round 1 raises success from 57.7% to 70.3% ($+12.7$ [7.7, 17.7], $p<0.001$) and round 2 reaches 77.0% ($+19.3$, $p<0.001$), $+7.3$ points above refitting on as much round-0 data ($p=0.012$); $\Phi$ from practice beats $\Phi$ from demonstrations by 21.0 points ($p<0.001$). On the three-room FourRoom tasks (Table 28), the competence shares are 4.8%, 8.2% and 2.2%, so round 1 updates both levels only for the second checkpoint and gains 4.0 points (n.s.); updating both levels for every checkpoint would have gained 8.0 ($p=0.006$), and the first checkpoint’s share (4.8%) is below $\rho_{H}=5\%$. Round-1 practice shifts the failures to the high level (competence shares 35.5–56.8%), so round 2 adds $\Phi$ for every checkpoint and reaches 20.0% ($+8.7$ [4.0, 13.3], $p<0.001$).

**中文:**

已发布的两层 HWM 检查点（种子 42、43、44；一级以上为恒等编码器，两层共用潜空间；同一代码库端到端训练，使用发布的梯度规划器）在 FourRoom 上使用 H-JEPA 的任务文件，在 Cube 上使用生成器生成的新 100 题，均按同一协议运行。Cube 预算 30 步，每轮练习 600 回合；离线规划器成功率 46.3%，发布结果为官方 50 题的 46.7%。 Cube 第 0 轮所有检查点均无能力型失败，只改低层（表 27）：成功率提高 9.7 点（[2.7, 16.7]，$p=0.010$），而 $\Phi$ 使其下降 10.0 点（$p=0.007$）。 示范数据的相同更新不获益（低层 45.7%，$\Phi$ 为 48.0%），故低层收益来自智能体数据（$+10.3$、$p=0.011$）；实践训练的 $\Phi$ 反而劣于示范训练的 $\Phi$（$-11.7$、$p=0.003$）。 第二轮仍仅改低层，成功率为 54.0%（$+7.7$，不显著），平坦 LeWM 为 32.3%。 FourRoom 的一个规划时域（预算 120）下，第一轮由 57.7% 升至 70.3%（$+12.7$ [7.7, 17.7]，$p<0.001$），第二轮达 77.0%（$+19.3$、$p<0.001$），比等量第 0 轮数据重拟合高 $+7.3$ 点（$p=0.012$）；实践训练的 $\Phi$ 优于示范训练的 $\Phi$ 达 21.0 点（$p<0.001$）。 三房间任务（表 28）的能力型占比分别为 4.8%、8.2%、2.2%，第一轮只有第二个检查点改两层，总体提高 4.0 点（不显著）；若所有检查点都改两层将提高 8.0 点（$p=0.006$），第一个检查点 4.8% 略低于 $\rho_{H}=5\%$。 第一轮实践后失败转向高层（能力型占比 35.5–56.8%），第二轮给所有检查点加入 $\Phi$，达到 20.0%（$+8.7$ [4.0, 13.3]，$p<0.001$）。

<a id="lapa-b0507"></a>

**Source:** p.44 · S16.T27

**Original:**

Table 27: Released HWM on Cube (100 new tasks, budget 30). Columns as in Table 24; for every checkpoint, round 1 is the low-level update.

**中文:**

表 27：发布的 HWM 在 Cube（100 个新任务，预算 30）。 列同表 24；各检查点的第一轮均为低层更新。

<a id="lapa-b0508"></a>

**Source:** S16.T27

**Original:**

| Checkpoint | competence | routed | Flat | Offline | $\Phi$, demo | $\Phi$, agent | Low level, demo | Low level, agent | Both levels | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| seed 42 | 0.0% | L | 28 | 45 | 48 | 30 | 47 | 60 | 49 | 60 | 67 |
| seed 43 | 0.0% | L | 32 | 47 | 50 | 41 | 48 | 52 | 37 | 52 | 51 |
| seed 44 | 0.0% | L | 37 | 47 | 46 | 38 | 42 | 56 | 50 | 56 | 44 |
| mean |  |  | 32.3 | 46.3 | 48.0 | 36.3 | 45.7 | 56.0 | 45.3 | 56.0 | 54.0 |
| $\Delta$ |  |  | $-14.0$ [$-22.0$, $-6.3$] | – | $+1.7$ [$-4.7$, $+8.0$] | $-10.0$ [$-17.0$, $-3.0$] | $-0.7$ [$-7.0$, $+5.3$] | $+9.7$ [$+2.7$, $+16.7$] | $-1.0$ [$-8.3$, $+6.3$] | $+9.7$ [$+2.7$, $+16.7$] | $+7.7$ [$+0.0$, $+15.3$] |
|  |  |  | $p=0.001$ |  | $p=0.690$ | $p=0.007$ | $p=0.917$ | $p=0.010$ | $p=0.860$ | $p=0.010$ | $p=0.068$ |

**中文:**

| 检查点 | 能力型 | 路由选择 | 平坦模型 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，示范数据 | 低层，自身实践 | 两层均更新 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 种子 42 | 0.0% | L | 28 | 45 | 48 | 30 | 47 | 60 | 49 | 60 | 67 |
| 种子 43 | 0.0% | L | 32 | 47 | 50 | 41 | 48 | 52 | 37 | 52 | 51 |
| 种子 44 | 0.0% | L | 37 | 47 | 46 | 38 | 42 | 56 | 50 | 56 | 44 |
| 均值 |  |  | 32.3 | 46.3 | 48.0 | 36.3 | 45.7 | 56.0 | 45.3 | 56.0 | 54.0 |
| $\Delta$ |  |  | $-14.0$ [$-22.0$, $-6.3$] | – | $+1.7$ [$-4.7$, $+8.0$] | $-10.0$ [$-17.0$, $-3.0$] | $-0.7$ [$-7.0$, $+5.3$] | $+9.7$ [$+2.7$, $+16.7$] | $-1.0$ [$-8.3$, $+6.3$] | $+9.7$ [$+2.7$, $+16.7$] | $+7.7$ [$+0.0$, $+15.3$] |
|  |  |  | $p=0.001$ |  | $p=0.690$ | $p=0.007$ | $p=0.917$ | $p=0.010$ | $p=0.860$ | $p=0.010$ | $p=0.068$ |

<a id="lapa-b0509"></a>

**Source:** p.44 · S16.T28

**Original:**

Table 28: Released HWM on the three-room FourRoom tasks (100 tasks, budget 240). Columns as in Table 24.

**中文:**

表 28：发布的 HWM 在 FourRoom 三房间任务上的结果（100 题，预算 240）。 列同表 24。

<a id="lapa-b0510"></a>

**Source:** S16.T28

**Original:**

| Checkpoint | competence | routed | Offline | $\Phi$, demo | $\Phi$, agent | Low level, agent | Both levels | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| seed 42 | 4.8% | L | 10 | 12 | 12 | 9 | 15 | 9 | 12 |
| seed 43 | 8.2% | H+L | 15 | 16 | 26 | 20 | 31 | 31 | 28 |
| seed 44 | 2.2% | L | 9 | 16 | 13 | 6 | 12 | 6 | 20 |
| mean |  |  | 11.3 | 14.7 | 17.0 | 11.7 | 19.3 | 15.3 | 20.0 |
| $\Delta$ |  |  | – | $+3.3$ [$-0.7$, $+7.3$] | $+5.7$ [$+1.0$, $+10.7$] | $+0.3$ [$-3.0$, $+3.7$] | $+8.0$ [$+2.7$, $+13.3$] | $+4.0$ [$+0.0$, $+7.7$] | $+8.7$ [$+4.0$, $+13.3$] |
|  |  |  |  | $p=0.133$ | $p=0.036$ | $p=1.000$ | $p=0.006$ | $p=0.065$ | $p<0.001$ |

**中文:**

| 检查点 | 能力型 | 路由选择 | 离线模型 | $\Phi$，示范 | $\Phi$，自身实践 | 低层，自身实践 | 两层均更新 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 种子 42 | 4.8% | L | 10 | 12 | 12 | 9 | 15 | 9 | 12 |
| 种子 43 | 8.2% | H+L | 15 | 16 | 26 | 20 | 31 | 31 | 28 |
| 种子 44 | 2.2% | L | 9 | 16 | 13 | 6 | 12 | 6 | 20 |
| 均值 |  |  | 11.3 | 14.7 | 17.0 | 11.7 | 19.3 | 15.3 | 20.0 |
| $\Delta$ |  |  | – | $+3.3$ [$-0.7$, $+7.3$] | $+5.7$ [$+1.0$, $+10.7$] | $+0.3$ [$-3.0$, $+3.7$] | $+8.0$ [$+2.7$, $+13.3$] | $+4.0$ [$+0.0$, $+7.7$] | $+8.7$ [$+4.0$, $+13.3$] |
|  |  |  |  | $p=0.133$ | $p=0.036$ | $p=1.000$ | $p=0.006$ | $p=0.065$ | $p<0.001$ |

<a id="lapa-b0511"></a>

**Source:** S16.SS0.SSS0.Px10

**Original:**

Three levels.

**中文:**

三层结构。

<a id="lapa-b0512"></a>

**Source:** p.44 · S16.SS0.SSS0.Px10.p1.1

**Original:**

We also used the released three-level checkpoints for FourRoom (seeds 42, 43 and 44) of H-JEPA and of HWM, and those of H-JEPA for AntMaze, which in the same code base has identity encoders above level 1 (one latent space for all levels) and is also trained end-to-end. Their released planners plan top-down on all three levels and replan every 10 environment steps; one level-3 step covers two level-2 steps (20 environment steps). On the official tasks they already solve 96.0% and 99.3% (released results), so we evaluate them with one planning horizon (budget 120) and on the three-room tasks (budget 240), with the task files of the two-level study. Both interfaces are recorded: a top-level segment pairs the planner calls 20 steps apart, its subgoal is level 3’s first predicted latent, and its planned landing is the level-2 plan projected to level 3. $\Phi$ at the top level maps the level-3 latent and subgoal to the level-3 latent reached 20 steps later (same architecture and training as $\Phi$), and $\tau$ follows the rule above at each interface ($16.3$–$21.8$ at the top, $7.6$–$9.2$ at the middle). Round 0 has 200 practice episodes per checkpoint. The recursive rule (Sec. 4) first classifies the failed top-level segments: competence failures above $\rho_{H}$ would select $\Phi$ at the top level, and dynamics failures above $\rho_{L}$ pass the practice to the two-level hierarchy below, which the level-2/level-1 interface attributes as in the two-level rule. Table 29 gives every checkpoint. In round 0, top-level competence failures are 0–1.8% of the failed segments, so round 1 leaves the top level; the middle interface selects the low level for every checkpoint and also $\Phi$ for three of them. As in the two-level study, round 1 shifts the failures upward: the middle interface’s competence share rises to 6.6–40.8%, so round 2 also refits the middle level’s $\Phi$ for every checkpoint, and for one HWM checkpoint the top-level share reaches 7.2%, so round 2 adds $\Phi$ at its top level. Round 2 reaches 92.7% and 88.7% (H-JEPA) and 91.7% (HWM), but refitting the round-1 levels on as much round-0 data does as well (90.7%, 86.7% and 92.0%; round 2 minus control $+2.0$, $+2.0$ and $-0.3$, n.s.), so at three levels re-collection adds nothing measurable. The third level changes what the offline planner can do: on three-room tasks the offline three-level H-JEPA solves 75.7% (two levels: 24.0%), whereas with one planning horizon it solves fewer tasks than with two levels (51.3% vs. 69.7%) until the routed update raises it to 87.0%, above every two-level planner we evaluated. Adapting only the low level gives 89.7%, 86.0% and 93.3% on the three task sets of Table 29, not significantly different from round 1 ($+2.7$, $+1.3$ and $+1.3$ points; $p\geq 0.26$); for the checkpoints routed to the low level only, the two are the same configuration run twice, and their per-checkpoint differences (0–11 points) are the run-to-run variation of the gradient-based planners, which are not deterministic on GPU. $\Phi$ at the top level, which the rule does not select, stays below the low-level update on every set ($-15.7$, $-20.0$ and $-8.3$ points; $p<0.001$). On AntMaze (100 tasks, budget 350, 200 practice episodes per round), top-level competence failures are 0.8–1.6% and middle-level ones 0.6–0.7% of the failed segments, so round 1 updates only the low level: success rises from 67.3% to 79.3% ($+12.0$ [6.0, 18.0], $p<0.001$) and round 2 reaches 81.0% ($+13.7$, $p<0.001$), whereas $\Phi$ at the top level costs 26.3 points ($p<0.001$).

**中文:**

我们还用了 FourRoom 上 H-JEPA 和 HWM 已发布的三层检查点（种子 42、43、44），及 AntMaze 上的 H-JEPA 检查点；共享潜空间的实现以恒等映射作为一级以上的编码器，也在同一代码库中端到端训练。 公开规划器在三层自顶向下规划，每 10 个环境步重规划；一个三级步含两个二级步（20 个环境步）。 官方任务上它们已有 96.0% 和 99.3% 的成功率（发布结果），故我们在一个规划时域（预算 120）及三房间任务（预算 240）上评估，使用两层实验的任务文件。 两个接口都记录：顶层片段配对相隔 20 步的规划调用，其子目标为三级首个预测隐状态，计划落点为投影到三级的二层计划。 顶层 $\Phi$ 从三级起始隐状态与子目标预测 20 步后的三级隐状态（结构和训练同 $\Phi$），$\tau$ 在各接口均按上述规则确定（顶层 $16.3$–$21.8$，中层 $7.6$–$9.2$）。 第 0 轮每个检查点收集 200 个回合。 递归规则（§4）先对顶层失败段分类：能力型占比超 $\rho_{H}$ 将选择顶层 $\Phi$；动力学型超 $\rho_{L}$ 则把实践传到下方两层，对二级/一级接口按双层规则归因。 表 29 给出所有检查点。 第 0 轮，顶层能力型占失败段的 0–1.8%，所以第一轮保留顶层；中间接口为所有检查点选择低层，还为其中三个选择 $\Phi$。 与两层研究相同，第一轮后失败上移：中间接口的能力型比例升至 6.6–40.8%，故第二轮为所有检查点重拟合中层 $\Phi$；一个 HWM 检查点的顶层比例达 7.2%，故第二轮还在其顶层加入 $\Phi$。 第二轮达到 92.7%、88.7%（H-JEPA）和 91.7%（HWM），但用等量第 0 轮数据重拟合第一轮的选中层也相当（90.7%、86.7%、92.0%；第二轮减去对照为 $+2.0$、$+2.0$、$-0.3$，均不显著）。因此在三层结构中未测到新采集的额外收益。 第三层改变了离线规划器的能力：三房间任务上，离线三层 H-JEPA 达 75.7%（两层为 24.0%）；但只有一个规划时域时它反而落后两层（51.3% 对 69.7%），直到路由更新将其提高至 87.0%，超过我们评估的所有两层规划器。 仅改低层在表 29 的三项设置中为 89.7%、86.0%、93.3%，与第一轮无显著差异（差 $+2.7$、$+1.3$、$+1.3$ 点；$p\geq 0.26$）；对仅路由到低层的检查点，两者是同一配置跑了两次，逐检查点差异（0–11 点）反映 GPU 上梯度规划器的非确定性。 规则未选中的顶层 $\Phi$ 在每项任务集均不如低层更新（$-15.7$、$-20.0$、$-8.3$ 点；$p<0.001$）。 AntMaze（100 题，预算 350，每轮练习 200 回合）上，顶层能力型占失败段的 0.8–1.6%，中层为 0.6–0.7%，故第一轮仅更新低层：成功率从 67.3% 提至 79.3%（$+12.0$ [6.0, 18.0]，$p<0.001$），第二轮达 81.0%（$+13.7$、$p<0.001$）；顶层 $\Phi$ 则让成功率下降 26.3 点（$p<0.001$）。

<a id="lapa-b0513"></a>

**Source:** p.45 · S16.T29

**Original:**

Table 29: Released three-level checkpoints on FourRoom and AntMaze (100 tasks per set). comp.: share of competence failures among the failed segments of round-0 practice at the top (level 3/2) and middle (level 2/1) interface; routed: the levels the recursive rule updates (M: $\Phi$ at the middle level, L: low level), i.e. the Round-1 planner. $\Delta$: paired difference to the official planner, averaged over checkpoints per task, bootstrap 95% CI and sign-flip permutation test over tasks.

**中文:**

表 29：FourRoom 与 AntMaze 上的三层发布检查点（每集 100 题）。comp. 表示第 0 轮实践在顶部（三级/二级）及中部（二级/一级）接口上能力型占失败段的比例；routed 表示递归规则更新的层（M：中层 $\Phi$；L：低层），即第一轮规划器。 $\Delta$ 是相对官方规划器的配对差，逐题按检查点平均；按任务求 bootstrap 95% 区间和符号翻转置换检验。

<a id="lapa-b0514"></a>

**Source:** S16.T29

**Original:**

| Checkpoint | comp. (top) | comp. (middle) | routed | Offline | $\Phi$, top | $\Phi$, middle | Low level | Round 1 | Round 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 | H-JEPA, FourRoom, 2 rooms, budget 120 |
| seed 42 | 1.4% | 0.6% | L | 49 | 72 | 76 | 91 | 80 | 95 |
| seed 43 | 0.3% | 4.7% | L | 47 | 82 | 75 | 90 | 90 | 92 |
| seed 44 | 1.8% | 5.3% | M+L | 58 | 68 | 68 | 88 | 91 | 91 |
| mean |  |  |  | 51.3 | 74.0 | 73.0 | 89.7 | 87.0 | 92.7 |
| $\Delta$ |  |  |  |  | $+22.7$ [$+14.7$, $+30.3$] | $+21.7$ [$+15.0$, $+28.3$] | $+38.3$ [$+32.0$, $+45.0$] | $+35.7$ [$+29.0$, $+42.3$] | $+41.3$ [$+35.0$, $+47.7$] |
|  |  |  |  |  | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |
| H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 | H-JEPA, FourRoom, 3 rooms, budget 240 |
| seed 42 | 1.4% | 0.6% | L | 80 | 66 | 85 | 86 | 86 | 85 |
| seed 43 | 0.3% | 4.7% | L | 73 | 73 | 88 | 85 | 86 | 93 |
| seed 44 | 1.8% | 5.3% | M+L | 74 | 59 | 82 | 87 | 82 | 88 |
| mean |  |  |  | 75.7 | 66.0 | 85.0 | 86.0 | 84.7 | 88.7 |
| $\Delta$ |  |  |  |  | $-9.7$ [$-16.0$, $-3.3$] | $+9.3$ [$+3.7$, $+15.0$] | $+10.3$ [$+6.0$, $+15.0$] | $+9.0$ [$+4.3$, $+14.0$] | $+13.0$ [$+8.0$, $+18.3$] |
|  |  |  |  |  | $p=0.005$ | $p=0.002$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |
| H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 | H-JEPA, AntMaze, budget 350 |
| seed 42 | 0.8% | 0.8% | L | 67 | 37 | 80 | 74 | 81 | 82 |
| seed 43 | 1.0% | 0.6% | L | 69 | 42 | 75 | 67 | 76 | 85 |
| seed 44 | 1.6% | 0.7% | L | 66 | 44 | 69 | 83 | 81 | 76 |
| mean |  |  |  | 67.3 | 41.0 | 74.7 | 74.7 | 79.3 | 81.0 |
| $\Delta$ |  |  |  |  | $-26.3$ [$-35.3$, $-17.3$] | $+7.3$ [$+0.0$, $+14.3$] | $+7.3$ [$+0.7$, $+14.0$] | $+12.0$ [$+6.0$, $+18.0$] | $+13.7$ [$+7.7$, $+19.7$] |
|  |  |  |  |  | $p<0.001$ | $p=0.061$ | $p=0.043$ | $p<0.001$ | $p<0.001$ |
| HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 | HWM, FourRoom, 2 rooms, budget 120 |
| seed 42 | 1.8% | 5.4% | M+L | 65 | 84 | 81 | 92 | 92 | 89 |
| seed 43 | 0.0% | 11.7% | M+L | 68 | 86 | 82 | 94 | 93 | 90 |
| seed 44 | 0.0% | 4.8% | L | 74 | 85 | 86 | 94 | 91 | 96 |
| mean |  |  |  | 69.0 | 85.0 | 83.0 | 93.3 | 92.0 | 91.7 |
| $\Delta$ |  |  |  |  | $+16.0$ [$+9.7$, $+22.7$] | $+14.0$ [$+8.0$, $+20.0$] | $+24.3$ [$+19.0$, $+30.0$] | $+23.0$ [$+17.3$, $+29.0$] | $+22.7$ [$+17.7$, $+28.0$] |
|  |  |  |  |  | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |

**中文:**

| 检查点 | 能力型占比（顶层） | 能力型占比（中层） | 路由选择 | 离线模型 | $\Phi$，顶层 | $\Phi$，中层 | 低层 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 | H-JEPA，FourRoom，两房间，预算 120 |
| 种子 42 | 1.4% | 0.6% | L | 49 | 72 | 76 | 91 | 80 | 95 |
| 种子 43 | 0.3% | 4.7% | L | 47 | 82 | 75 | 90 | 90 | 92 |
| 种子 44 | 1.8% | 5.3% | M+L | 58 | 68 | 68 | 88 | 91 | 91 |
| 均值 |  |  |  | 51.3 | 74.0 | 73.0 | 89.7 | 87.0 | 92.7 |
| $\Delta$ |  |  |  |  | $+22.7$ [$+14.7$, $+30.3$] | $+21.7$ [$+15.0$, $+28.3$] | $+38.3$ [$+32.0$, $+45.0$] | $+35.7$ [$+29.0$, $+42.3$] | $+41.3$ [$+35.0$, $+47.7$] |
|  |  |  |  |  | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |
| H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 | H-JEPA，FourRoom，三房间，预算 240 |
| 种子 42 | 1.4% | 0.6% | L | 80 | 66 | 85 | 86 | 86 | 85 |
| 种子 43 | 0.3% | 4.7% | L | 73 | 73 | 88 | 85 | 86 | 93 |
| 种子 44 | 1.8% | 5.3% | M+L | 74 | 59 | 82 | 87 | 82 | 88 |
| 均值 |  |  |  | 75.7 | 66.0 | 85.0 | 86.0 | 84.7 | 88.7 |
| $\Delta$ |  |  |  |  | $-9.7$ [$-16.0$, $-3.3$] | $+9.3$ [$+3.7$, $+15.0$] | $+10.3$ [$+6.0$, $+15.0$] | $+9.0$ [$+4.3$, $+14.0$] | $+13.0$ [$+8.0$, $+18.3$] |
|  |  |  |  |  | $p=0.005$ | $p=0.002$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |
| H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 | H-JEPA，AntMaze，预算 350 |
| 种子 42 | 0.8% | 0.8% | L | 67 | 37 | 80 | 74 | 81 | 82 |
| 种子 43 | 1.0% | 0.6% | L | 69 | 42 | 75 | 67 | 76 | 85 |
| 种子 44 | 1.6% | 0.7% | L | 66 | 44 | 69 | 83 | 81 | 76 |
| 均值 |  |  |  | 67.3 | 41.0 | 74.7 | 74.7 | 79.3 | 81.0 |
| $\Delta$ |  |  |  |  | $-26.3$ [$-35.3$, $-17.3$] | $+7.3$ [$+0.0$, $+14.3$] | $+7.3$ [$+0.7$, $+14.0$] | $+12.0$ [$+6.0$, $+18.0$] | $+13.7$ [$+7.7$, $+19.7$] |
|  |  |  |  |  | $p<0.001$ | $p=0.061$ | $p=0.043$ | $p<0.001$ | $p<0.001$ |
| HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 | HWM，FourRoom，两房间，预算 120 |
| 种子 42 | 1.8% | 5.4% | M+L | 65 | 84 | 81 | 92 | 92 | 89 |
| 种子 43 | 0.0% | 11.7% | M+L | 68 | 86 | 82 | 94 | 93 | 90 |
| 种子 44 | 0.0% | 4.8% | L | 74 | 85 | 86 | 94 | 91 | 96 |
| 均值 |  |  |  | 69.0 | 85.0 | 83.0 | 93.3 | 92.0 | 91.7 |
| $\Delta$ |  |  |  |  | $+16.0$ [$+9.7$, $+22.7$] | $+14.0$ [$+8.0$, $+20.0$] | $+24.3$ [$+19.0$, $+30.0$] | $+23.0$ [$+17.3$, $+29.0$] | $+22.7$ [$+17.7$, $+28.0$] |
|  |  |  |  |  | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ | $p<0.001$ |

<a id="lapa-b0515"></a>

**Source:** S16.SS0.SSS0.Px11

**Original:**

Compute.

**中文:**

计算资源。

<a id="lapa-b0516"></a>

**Source:** p.45 · S16.SS0.SSS0.Px11.p1.1

**Original:**

The study ran on five RTX 3090 GPUs: about 130 GPU-process hours for the evaluations and the round-1 practice with a batched runner (25 tasks per run), plus about 240 for the round-0 practice and the first evaluations with a per-task runner. Fitting $\Phi$ takes 2.5 minutes on one GPU.

**中文:**

本研究在五张 RTX 3090 上运行：批量运行器（每批 25 题）的评估与第一轮实践约 130 个 GPU 进程小时；逐任务运行器的第 0 轮实践和初始评估另需约 240 个 GPU 进程小时。 拟合 $\Phi$ 在一张 GPU 上需 2.5 分钟。

## 17 独立重建：复现、预测落点与更新路由

<a id="lapa-b0517"></a>

**Source:** S17

**Original:**

17 An Independent Rebuild: Replication, Predicted Landings and Routing

**中文:**

17 独立重建：复现、预测落点与更新路由

<a id="lapa-b0518"></a>

**Source:** p.45 · S17.p1.1

**Original:**

We rebuilt the pipeline of the LeWM family on another server. The data and world models of Scene and PointMaze were regenerated with the recipe of App. 7; the development domains use the released world models and data. In all five domains we retrained the high level (seeds 0–2), collected all practice anew and reran two rounds of LAPA, with every setting and threshold unchanged. All numbers below come from the rebuild and are kept apart from those of the body. Success is pooled over the goal offsets (250 held-out tasks each); differences are paired over tasks, averaged over seeds per task, with bootstrap 95% CIs and sign-flip permutation tests over tasks. The intervals thus reflect variation over tasks.

**中文:**

我们在另一台服务器上重新搭建了 LeWM 系列管线。 Scene、PointMaze 的数据和世界模型按附录 7 重新生成；开发域使用发布的世界模型及数据。 五个域均重训高层（种子 0–2），重新收集所有实践并跑两轮 LAPA，全部设置与门限不变。 以下数字均来自重建，不与正文的结果混用。 成功率按目标时距合并（每个时距 250 个留出任务）；逐题先按种子平均，再对任务作配对比较，以 bootstrap 计算任务层面的 95% 区间，按任务做符号翻转置换检验。 因此区间反映的是任务间波动。

<a id="lapa-b0519"></a>

**Source:** S17.SS1

**Original:**

17.1 LAPA’s gains replicate in all five domains

**中文:**

17.1 LAPA 的提升在五个域均复现

<a id="lapa-b0520"></a>

**Source:** p.45 · S17.SS1.p1.1

**Original:**

Two rounds of LAPA raise success in every domain, by 14.9 points on average ([13.9, 15.9], domains weighted equally), and the gains at the longest goal offset match those of Table 2 (Table 30): Push-T doubles again (25%$\to$50%) and PointMaze rises from 9% to 59%.

**中文:**

两轮 LAPA 在每个域都提高了成功率，各域等权平均增加 14.9 个百分点（[13.9, 15.9]）。最长目标时距的增益与表 2 相符（见表 30）：Push-T 再次翻倍（25%$\to$50%），PointMaze 从 9% 提高到 59%。

<a id="lapa-b0521"></a>

**Source:** p.45 · S17.T30

**Original:**

Table 30: Rebuild: two rounds of LAPA (success in %, three seeds). Left: longest goal offset, offline hierarchy $\to$ round 2, in the body (Table 2) and in the rebuild. Right: rebuild, pooled over goal offsets.

**中文:**

表 30：独立重建的两轮 LAPA（成功率 %，三个种子）。 左：最长目标时距，离线层次模型 $\to$ 第二轮，分别给正文（表 2）和重建结果。 右：重建实验合并各目标时距的结果。

<a id="lapa-b0522"></a>

**Source:** S17.T30

**Original:**

|  | longest $G$ | longest $G$ | rebuild, all $G$ | rebuild, all $G$ | rebuild, all $G$ |
| --- | --- | --- | --- | --- | --- |
|  | body | rebuild | Offline | LAPA | Difference |
| PointMaze | 9.2 $\to$ 61.2 | 8.8 $\to$ 58.9 | 14.5 | 54.6 | $+40.2$ [37.7, 42.6], $p<0.001$ |
| Push-T | 24.1 $\to$ 50.0 | 24.7 $\to$ 50.4 | 53.5 | 65.9 | $+12.4$ [10.2, 14.7], $p<0.001$ |
| TwoRoom | 73.2 $\to$ 89.2 | 74.5 $\to$ 89.7 | 78.6 | 86.8 | $+8.2$ [6.1, 10.3], $p<0.001$ |
| Scene | 27.7 $\to$ 35.1 | 30.7 $\to$ 38.3 | 31.5 | 37.7 | $+6.2$ [4.0, 8.4], $p<0.001$ |
| Cube | 18.9 $\to$ 25.5 | 17.3 $\to$ 26.0 | 33.8 | 41.3 | $+7.5$ [5.3, 9.6], $p<0.001$ |

**中文:**

|  | 最长 $G$ | 最长 $G$ | 独立重建，合并所有 $G$ | 独立重建，合并所有 $G$ | 独立重建，合并所有 $G$ |
| --- | --- | --- | --- | --- | --- |
|  | 正文实验 | 独立重建 | 离线模型 | LAPA | 差值 |
| PointMaze | 9.2 $\to$ 61.2 | 8.8 $\to$ 58.9 | 14.5 | 54.6 | $+40.2$ [37.7, 42.6], $p<0.001$ |
| Push-T | 24.1 $\to$ 50.0 | 24.7 $\to$ 50.4 | 53.5 | 65.9 | $+12.4$ [10.2, 14.7], $p<0.001$ |
| TwoRoom | 73.2 $\to$ 89.2 | 74.5 $\to$ 89.7 | 78.6 | 86.8 | $+8.2$ [6.1, 10.3], $p<0.001$ |
| Scene | 27.7 $\to$ 35.1 | 30.7 $\to$ 38.3 | 31.5 | 37.7 | $+6.2$ [4.0, 8.4], $p<0.001$ |
| Cube | 18.9 $\to$ 25.5 | 17.3 $\to$ 26.0 | 33.8 | 41.3 | $+7.5$ [5.3, 9.6], $p<0.001$ |

<a id="lapa-b0523"></a>

**Source:** S17.SS2

**Original:**

17.2 Attribution and the gain of $\Phi$ replicate

**中文:**

17.2 失败归因与 $\Phi$ 的收益也能复现

<a id="lapa-b0524"></a>

**Source:** p.46 · S17.SS2.p1.1

**Original:**

Attribution makes the same round-0 decision as in the body for every domain and seed, and it selects $\Phi$ on exactly the three domains where $\Phi$ alone raises success (Table 31): PointMaze ($+24.9$), Push-T ($+3.7$) and TwoRoom ($+2.2$). On Scene and Cube, where about 1% of the failures are competence failures, $\Phi$ alone leaves success unchanged.

**中文:**

对每个域的每个种子，归因在第 0 轮作出的决定与正文一致，并恰好在单用 $\Phi$ 有益的三个域选择 $\Phi$（表 31）：PointMaze（$+24.9$）、Push-T（$+3.7$）、TwoRoom（$+2.2$）。 在 Scene 和 Cube，约 1% 的失败属能力型，单用 $\Phi$ 不改变成功率。

<a id="lapa-b0525"></a>

**Source:** S17.T31

**Original:**

Table 31: Rebuild: $\Phi$ helps where attribution selects it (success in %, pooled over goal offsets, three seeds). Competence: share of competence failures among the failed round-0 segments, range over seeds. Selected: whether the rule updates $\Phi$ ($\rho_{H}=5\%$).

**中文:**

表 31：独立重建中，$\Phi$ 在归因选中它的域确实有帮助（成功率 %，合并目标时距，三个种子）。 Competence 为第 0 轮失败片段的能力型占比，展示种子间范围。 Selected 表示规则是否更新 $\Phi$（$\rho_{H}=5\%$）。

<a id="lapa-b0526"></a>

**Source:** S17.T31

**Original:**

|  | Competence | Selected | Offline | $\Phi$ | Difference |
| --- | --- | --- | --- | --- | --- |
| PointMaze | 80.2–84.7% | yes | 14.5 | 39.4 | $+24.9$ [22.7, 27.1], $p<0.001$ |
| Push-T | 36.8–40.0% | yes | 53.5 | 57.1 | $+3.7$ [1.9, 5.4], $p<0.001$ |
| TwoRoom | 9.5–13.3% | yes | 78.6 | 80.8 | $+2.2$ [0.3, 4.0], $p=0.027$ |
| Scene | 0.8–1.0% | no | 31.5 | 31.5 | $-0.1$ [$-2.0$, 1.9], $p=0.98$ |
| Cube | 0.8–1.0% | no | 33.8 | 33.2 | $-0.6$ [$-1.7$, 0.5], $p=0.33$ |

**中文:**

|  | 能力型占比 | 是否选中 | 离线模型 | $\Phi$ | 差值 |
| --- | --- | --- | --- | --- | --- |
| PointMaze | 80.2–84.7% | 是 | 14.5 | 39.4 | $+24.9$ [22.7, 27.1], $p<0.001$ |
| Push-T | 36.8–40.0% | 是 | 53.5 | 57.1 | $+3.7$ [1.9, 5.4], $p<0.001$ |
| TwoRoom | 9.5–13.3% | 是 | 78.6 | 80.8 | $+2.2$ [0.3, 4.0], $p=0.027$ |
| Scene | 0.8–1.0% | 否 | 31.5 | 31.5 | $-0.1$ [$-2.0$, 1.9], $p=0.98$ |
| Cube | 0.8–1.0% | 否 | 33.8 | 33.2 | $-0.6$ [$-1.7$, 0.5], $p=0.33$ |

<a id="lapa-b0527"></a>

**Source:** S17.SS3

**Original:**

17.3 What the low level’s own predictions already reveal

**中文:**

17.3 低层自己的预测已经揭示了什么？

<a id="lapa-b0528"></a>

**Source:** p.46 · S17.SS3.p1.1

**Original:**

Practice provides two things: the states and commands that the agent’s planner actually visits and issues, and the real landings. To separate them, we train $\Phi_{\mathrm{pred}}$ exactly like $\Phi$, on the same practice segments and with the same ensemble, steps, hindsight pairs and planning budgets, but regress the low level’s predicted landing $\hat{z}^{\mathrm{term}}$ instead of $z^{\mathrm{real}}$. Both are scored against real landings on held-out practice segments.

**中文:**

实践带来两类信息：规划器实际访问的状态与发出的命令，以及实际落点。 为区分二者，我们以训练 $\Phi_{\mathrm{pred}}$ 和训练 $\Phi$ 完全相同的方式，使用相同实践片段、集成、步数、事后样本对与规划预算，唯一区别是回归低层预测落点 $\hat{z}^{\mathrm{term}}$，而非 $z^{\mathrm{real}}$。 两者都对照留出实践片段中的真实落点评分。

<a id="lapa-b0529"></a>

**Source:** p.46 · S17.SS3.p2.1

**Original:**

On PointMaze and Push-T, practice states and commands already carry most of the gain, and real landings make the landing model more accurate in all five domains (Table 32). The share of the error reduction that predicted landings recover follows the competence share: 89% on PointMaze, 73% on Push-T, 48% on TwoRoom, and 11% and 5% on Cube and Scene, where the low level’s model error dominates. This is the split between $p$ and $e$ that attribution reads out: what the low level itself predicts recovers most of the error where competence failures are common, and execution is needed for the rest. The analysis is exploratory, and since attribution and $\Phi_{\mathrm{pred}}$ both use $\hat{z}^{\mathrm{term}}$, it checks the mechanism rather than providing independent evidence for it. In success, both models raise PointMaze by more than 23 points over the offline hierarchy; real landings add $3.5$ points on TwoRoom ($p=0.001$), and on the other four domains the two do not differ significantly.

**中文:**

PointMaze 和 Push-T 上，仅实践所提供的状态与命令已贡献大部分收益；使用真实落点，则在五域都使落点模型更准确（表 32）。 用预测落点能恢复的误差降幅比例随能力型失败占比变化：PointMaze 89%、Push-T 73%、TwoRoom 48%，而在低层模型误差主导的 Cube、Scene 仅 11% 和 5%。 这对应归因区分的 $p$ 与 $e$：能力型失败多时，低层自己的预测就能找回大部分可降低的误差，余下部分需要实际执行。 这是一项探索性分析；归因和 $\Phi_{\mathrm{pred}}$ 均使用 $\hat{z}^{\mathrm{term}}$，所以它检验的是机制一致性，不是独立的支持证据。 在成功率上，两种模型均使 PointMaze 相对离线层次模型提高超过 23 点；在 TwoRoom，真实落点额外提高 $3.5$ 点（$p=0.001$），其余四域两者没有显著差异。

<a id="lapa-b0530"></a>

**Source:** p.46 · S17.T32

**Original:**

Table 32: Real against predicted landings as labels. Landing error: mean squared error against real landings on held-out practice segments ($f_{H}$: the HWM assumption). Recovered: share of the error reduction of $\Phi$ that $\Phi_{\mathrm{pred}}$ achieves. Success in %, pooled over goal offsets.

**中文:**

表 32：用真实或预测落点作标签。 Landing error 为相对留出实践片段实际落点的均方误差（$f_{H}$：HWM 假设）。 Recovered 表示 $\Phi_{\mathrm{pred}}$ 取得的误差降幅占 $\Phi$ 所取得降幅的比例。 成功率以百分比计，合并目标时距。

<a id="lapa-b0531"></a>

**Source:** S17.T32

**Original:**

|  | landing error | landing error | landing error |  | success | success | success |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | $f_{H}$ | $\Phi_{\mathrm{pred}}$ | $\Phi$ | recovered | $\Phi_{\mathrm{pred}}$ | $\Phi$ | $\Phi-\Phi_{\mathrm{pred}}$ |
| PointMaze | 292.2 | 126.8 | **105.5** | 89% | 37.7 | 39.4 | $+1.7$ [$-0.2$, 3.6], $p=0.091$ |
| Push-T | 80.2 | 62.1 | **55.5** | 73% | 56.6 | 57.1 | $+0.5$ [$-1.2$, 2.3], $p=0.57$ |
| TwoRoom | 152.1 | 132.9 | **111.8** | 48% | 77.3 | 80.8 | $+3.5$ [1.5, 5.6], $p=0.001$ |
| Cube | 248.3 | 232.5 | **108.2** | 11% | 34.0 | 33.2 | $-0.8$ [$-1.9$, 0.3], $p=0.19$ |
| Scene | 89.7 | 87.4 | **47.1** | 5% | 31.9 | 31.5 | $-0.4$ [$-2.3$, 1.5], $p=0.71$ |

**中文:**

|  | 落点误差 | 落点误差 | 落点误差 |  | 成功率 | 成功率 | 成功率 |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | $f_{H}$ | $\Phi_{\mathrm{pred}}$ | $\Phi$ | 恢复的误差降幅比例 | $\Phi_{\mathrm{pred}}$ | $\Phi$ | $\Phi-\Phi_{\mathrm{pred}}$ |
| PointMaze | 292.2 | 126.8 | **105.5** | 89% | 37.7 | 39.4 | $+1.7$ [$-0.2$, 3.6], $p=0.091$ |
| Push-T | 80.2 | 62.1 | **55.5** | 73% | 56.6 | 57.1 | $+0.5$ [$-1.2$, 2.3], $p=0.57$ |
| TwoRoom | 152.1 | 132.9 | **111.8** | 48% | 77.3 | 80.8 | $+3.5$ [1.5, 5.6], $p=0.001$ |
| Cube | 248.3 | 232.5 | **108.2** | 11% | 34.0 | 33.2 | $-0.8$ [$-1.9$, 0.3], $p=0.19$ |
| Scene | 89.7 | 87.4 | **47.1** | 5% | 31.9 | 31.5 | $-0.4$ [$-2.3$, 1.5], $p=0.71$ |

<a id="lapa-b0532"></a>

**Source:** S17.SS4

**Original:**

17.4 What routing practice to the high level adds

**中文:**

17.4 把实践路由给高层，比只改低层多得到了什么？

<a id="lapa-b0533"></a>

**Source:** p.46 · S17.SS4.p1.1

**Original:**

Adapting the low-level dynamics model on the agent’s own data is the standard way to use practice. To measure what routing adds to it, we run LAPA and low-level adaptation alone on the same two-round practice budget, with the same practice seeds and evaluation tasks; where they make the same decisions they share the same runs.

**中文:**

用智能体自己的数据适配低层动力学，是利用实践的标准方法。 为测量路由额外带来的作用，我们在相同两轮实践预算、实践种子和评估任务下对比 LAPA 和仅低层适配；作出相同决定时，两者共用运行结果。

<a id="lapa-b0534"></a>

**Source:** p.46 · S17.SS4.p2.1

**Original:**

LAPA gains 9.8 points over adapting only the low level, averaged over the five domains ([9.0, 10.5], $p<0.001$), and by the largest margin where competence failures dominate: $+40.0$ on PointMaze, $+5.7$ on Push-T and $+3.1$ on TwoRoom (Table 33). On Scene and Cube, where about 1% of the failures are competence failures, LAPA selects the low level and the two coincide. Routing by dominance ($p>e$) rather than by the planner’s verdict ($p>\tau$) changes one decision, round 1 on Cube, and gains 3.8 points there ([2.4, 5.2], $p<0.001$), in line with App. 10.7.

**中文:**

五个域平均而言，LAPA 比只改低层高 9.8 个百分点（[9.0, 10.5]，$p<0.001$）；能力型失败主导处增益最大：PointMaze $+40.0$，Push-T $+5.7$，TwoRoom $+3.1$（表 33）。 Scene 和 Cube 的能力型仅占约 1%，LAPA 选择低层，与对照相同。 按主导偏离（$p>e$）而非按规划器自己的判断（$p>\tau$）路由，只在 Cube 的第一轮改变一个决定，并在该域多得 3.8 点（[2.4, 5.2]，$p<0.001$），符合附录 10.7。

<a id="lapa-b0535"></a>

**Source:** p.47 · S17.T33

**Original:**

Table 33: Routing against low-level adaptation alone, two rounds (rebuild; success in %, pooled over goal offsets, three seeds). Difference: LAPA minus low level only, paired over tasks.

**中文:**

表 33：独立重建中，两轮路由与只适配低层的对比（成功率 %，合并目标时距，三个种子）。 Difference 是 LAPA 减去只改低层的成功率，按任务配对。

<a id="lapa-b0536"></a>

**Source:** p.47 · S17.T33

**Original:**

|  | Offline | Low level only | LAPA | Difference |
| --- | --- | --- | --- | --- |
| PointMaze | 14.5 | 14.7 | **54.6** | $+40.0$ [37.6, 42.3], $p<0.001$ |
| Push-T | 53.5 | 60.2 | **65.9** | $+5.7$ [3.7, 7.8], $p<0.001$ |
| TwoRoom | 78.6 | 83.7 | **86.8** | $+3.1$ [1.2, 4.9], $p=0.001$ |
| Scene | 31.5 | 37.7 | 37.7 | same update |
| Cube | 33.8 | 41.3 | 41.3 | same update |

**中文:**

|  | 离线模型 | 仅低层 | LAPA | 差值 |
| --- | --- | --- | --- | --- |
| PointMaze | 14.5 | 14.7 | **54.6** | $+40.0$ [37.6, 42.3], $p<0.001$ |
| Push-T | 53.5 | 60.2 | **65.9** | $+5.7$ [3.7, 7.8], $p<0.001$ |
| TwoRoom | 78.6 | 83.7 | **86.8** | $+3.1$ [1.2, 4.9], $p=0.001$ |
| Scene | 31.5 | 37.7 | 37.7 | 相同更新 |
| Cube | 33.8 | 41.3 | 41.3 | 相同更新 |

## 18 计算资源

<a id="lapa-b0537"></a>

**Source:** S18

**Original:**

18 Compute

**中文:**

18 计算资源

<a id="lapa-b0538"></a>

**Source:** S18.p1.1

**Original:**

All experiments except the H-JEPA study (App. 16; five RTX 3090 GPUs) and the rebuild of App. 17 (eight NVIDIA H100 GPUs) ran on one server with eight NVIDIA A100 80GB GPUs shared through CUDA MPS (typically 6–12 planner processes per GPU) and 128 CPU cores. Training the high level takes 3–10 minutes per seed, $\Phi$ about 2 minutes, low-level adaptation about 5 minutes, and a LeWM world model for a held-out domain 2–4 hours on one GPU. Practice and evaluation dominate. The jobs logged by our scheduler (practice, training of the high level, $\Phi$ and the low-level adaptations, evaluation and post-hoc analyses; not the LeWM training runs above or early exploratory runs) took about 4,050 GPU-process hours, i.e. wall-clock hours of processes sharing a GPU: about 2,580 for the three development domains, 660 for Scene, 670 for PointMaze (including 4 for the first rendering, App. 7) and 150 for LIBERO-Goal.

**中文:**

除 H-JEPA 研究（附录 16，五张 RTX 3090）与附录 17 的独立重建（八张 NVIDIA H100）外，所有实验均在配有八张 NVIDIA A100 80GB、128 个 CPU 核的单台服务器上运行；通过 CUDA MPS 共享 GPU，每卡通常并发 6–12 个规划进程。 每个种子的高层训练需 3–10 分钟，$\Phi$ 约 2 分钟，低层适配约 5 分钟；为一个留出域训练 LeWM 世界模型，在单卡上需 2–4 小时。 时间主要花在练习与评估。 调度器记录到的作业（实践、高层训练、$\Phi$ 和低层适配的训练、评估与事后分析；不含上述 LeWM 训练及早期探索）共约 4050 个 GPU 进程小时，即共享 GPU 的各进程壁钟时间之和：三个开发域约 2580，Scene 约 660，PointMaze 约 670（含首次渲染的 4 小时，见附录 7），LIBERO-Goal 约 150。

<a id="lapa-b0539"></a>

**Source:** S18.SS0.SSS0.Px1

**Original:**

Planning cost of $\Phi$.

**中文:**

$\Phi$ 的规划成本。

<a id="lapa-b0540"></a>

**Source:** S18.SS0.SSS0.Px1.p1.1

**Original:**

$\Phi$ is evaluated inside the high-level CEM for every sample and macro-step (1000 samples $\times$ 6 macro-steps $\times$ 20 iterations per replanning step). Under our shared-GPU conditions, one replanning step (high-level CEM, low-level CEM and 25 environment steps) of the HWM-style hierarchy takes 5.2 s on Push-T, and planning through the five-member $\Phi$ ensemble 7.3 s, i.e. about 40% more; a single-member $\Phi$ (App. 14.3) or fewer high-level samples would remove most of this overhead. Wall-clock numbers are indicative only, because the GPUs were shared by many processes.

**中文:**

高层 CEM 每次重规划，对每个样本的每个宏步都要计算 $\Phi$（1000 个样本 $\times$ 6 个宏步 $\times$ 20 次迭代）。 在我们的 GPU 共享条件下，HWM 式结构在 Push-T 的一次重规划（高层 CEM、低层 CEM 以及 25 个环境步）耗时 5.2 秒；通过五成员 $\Phi$ 集成规划为 7.3 秒，约增加 40%；单成员 $\Phi$（附录 14.3）或减少高层样本数可消除大部分额外开销。 由于多个进程共用 GPU，壁钟时间仅供参考。

## 术语表

- competence gap：能力缺口：当前控制器平均落点与子目标之差
- landing kernel：落点核：给定起点和命令的闭环结果分布
- planned miss：计划偏差
- model error：模型误差
- practice episode：使用当前规划器进行的练习回合
- held-out：留出，不用于此处调参或更新
