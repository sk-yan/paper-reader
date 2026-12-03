# Zeva：全文中英对照

Fu Chen et al. · [arXiv:2608.30880v2](https://arxiv.org/abs/2608.30880v2) · 11页 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

原文与图表版权归原作者。中文翻译、公式/表格重排、图表裁切为本项目改编，不代表作者认可。正文保持作者表述；主张的评价与不一致之处见导师报告和 translation_notes.md。

## · 标题与来源

<a id="zeva-b001"></a>

**Source:** p.1 · frontmatter · v2

**Original:**

Zeva: In-Context Causal Learning for Generalizable Embodied Manipulation

**中文:**

Zeva：通过上下文因果学习实现可泛化具身操作

## · 摘要

<a id="zeva-b002"></a>

**Source:** p.1 · abstract1 · v2

**Original:**

Abstract

**中文:**

摘要

<a id="zeva-b003"></a>

**Source:** p.1 · abstract1.1 · v2

**Original:**

Generalizable embodied manipulation remains difficult to achieve through pretraining alone, due to unseen physical conditions in the real world. We argue that robots need to learn from their own physical interactions on the fly during real-world deployment and use this knowledge to inform subsequent actions. We present Zeva, the first framework that enables in-context learning from a robot’s own physical interaction experience while keeping the policy model frozen. Zeva employs a Causal Interaction Extractor to encode an executed action and its induced state change into a causal interaction signal, which is stored in a dual-timescale causal memory. For subsequent actions, relevant causal interaction signals are retrieved from memory and injected into the frozen policy model as context. Experiments in simulation and real-world manipulation demonstrate that Zeva achieves the best performance among the compared frontier VLAs and WAMs and, more importantly, enables self-evolution during deployment without gradient updates. Its success rate continues to improve as the robot accumulates interaction experience. Furthermore, the acquired interaction experience can generalize across tasks.

**中文:**

真实世界会出现预训练阶段未见过的物理条件，因此仅靠预训练，仍难以实现可泛化的具身操作。我们认为，机器人需要在真实部署过程中，边交互边从自身的物理经验中学习，并用这些认识指导后续动作。我们提出 Zeva：首个在保持策略模型冻结的同时，让机器人从自身物理交互经验中进行上下文学习的框架。Zeva 用因果交互提取器，将已执行动作及其引发的状态变化编码为因果交互信号，并存入双时间尺度的因果记忆。生成后续动作时，系统从记忆中检索相关信号，将其作为上下文注入冻结的策略模型。仿真与真实操作实验表明，Zeva 在所比较的前沿 VLA 和 WAM 中取得最佳性能；更重要的是，它无需梯度更新就能在部署中自我演化。随着交互经验不断积累，它的成功率继续提高。此外，获得的交互经验还能跨任务泛化。

<a id="zeva-fig1"></a>

**Source:** p.1 · pdf-p1-fig1 · v2

![Zeva Figure 1 / 图1](../../web/public/papers/zeva/assets/fig1.png)

**Original:**

Fig. 1. Zeva enables self-evolving embodied intelligence through In-Context Causal Learning (ICCL). Zeva learns the causal relationships between robot actions and resulting state changes by extracting action-induced causal transitions, maintaining dual-timescale interaction memory, and retrieving causal context for in-context policy adaptation. Without parameter updates, Zeva enables frozen policies to progressively improve through self-evolution and human-guided experience injection, achieving strong real-world performance and cross-task knowledge transfer beyond task-specific demonstrations.

**中文:**

图 1：Zeva 通过上下文因果学习（ICCL）实现自我演化的具身智能。Zeva 提取动作引发的因果转移，维护双时间尺度交互记忆，并检索因果上下文以进行上下文策略适应，从而学习机器人动作与状态变化之间的因果关系。无需参数更新，Zeva 就能让冻结策略通过自主演化和人类经验注入逐步改进，在真实世界取得良好性能，并实现超越任务专用示范的跨任务知识迁移。

<a id="zeva-b004"></a>

**Source:** p.1 · frontmatter · v2

**Original:**

Index Terms:

**中文:**

关键词

<a id="zeva-keywords"></a>

**Source:** p.1 · pdf-p1-keywords · v2

**Original:**

Embodied Foundation Models, Interaction Memory, Test-time Scaling, Causal Representation

**中文:**

具身基础模型、交互记忆、测试时扩展、因果表示

## I 引言

<a id="zeva-b005"></a>

**Source:** p.1 · S1 · v2

**Original:**

I Introduction

**中文:**

I 引言

<a id="zeva-b006"></a>

**Source:** p.1 · S1.p1.1 · v2

**Original:**

Generalizable interaction-intensive manipulation is the central challenge for embodied AI. Embodied foundation models, including VLAs and WAMs, have made rapid progress towards this goal [1, 2, 3, 4, 5, 6, 7, 8, 9], yet deployment in the physical world remains brittle. At deployment, robots inevitably encounter physical conditions that are absent during pretraining, such as novel object geometries, contact dynamics, visual variations, and embodiment-specific execution errors. These conditions interact with continuous, high-dimensional robot states and actions, causing similar actions to produce significant different outcomes. It is therefore difficult for pretraining alone to cover the diversity of physical interactions.

**中文:**

实现可泛化、需要密集交互的操作，是具身人工智能的核心挑战。包括 VLA 和 WAM 在内的具身基础模型，已朝这一目标迅速发展 [1, 2, 3, 4, 5, 6, 7, 8, 9]，但在物理世界中部署时仍容易失效。部署时，机器人不可避免地会遇到预训练中未出现的条件，例如新的物体几何形状、接触动力学、视觉变化，以及特定机器人形态带来的执行误差。这些条件与连续、高维的机器人状态和动作相互作用，使相似动作也可能产生明显不同的结果。因此，仅靠预训练很难覆盖物理交互的多样性。

<a id="zeva-b007"></a>

**Source:** p.1 · S1.p2.1 · v2

**Original:**

To realize generalizable embodied manipulation, we argue that the robot should learn from its own physical interaction experiences on the fly during execution, i.e., learning the causality between its action and the induced state change, and can apply it to subsequent actions. Recent post-pretraining adaptation methods have begun to move in this direction, but still leave gaps. Test-time training methods, such as RoboTTT [10] and WAM-TTT [11], convert deployment histories into adaptive fast weights or memory modules through test-time gradient updates. This leaves the action and state-change structure of each interaction implicit. Recent in-context robot learners, such as GEN-1.5 [12] and Skild S1 [13], instead keep model weights fixed and infer a new task from one or a few demonstrations in context. However, this form of in-context learning primarily targets task generalization rather than on-the-fly interaction learning.

**中文:**

为了实现可泛化的具身操作，我们认为机器人应在执行过程中即时学习自己的物理交互经验，也就是学习动作与其引发的状态变化之间的因果关系，并将其用于后续动作。近期的预训练后适应方法已经开始朝这个方向探索，但仍存在缺口。RoboTTT [10]、WAM-TTT [11] 等测试时训练方法，通过测试时梯度更新，把部署历史写入可适应的快权重或记忆模块。但每次交互中动作与状态变化的结构仍隐含在这些更新之中。GEN-1.5 [12]、Skild S1 [13] 等近期机器人上下文学习方法则保持模型权重不变，根据上下文中的一条或少量示范推断新任务。然而，这类上下文学习主要面向任务泛化，而不是交互过程中的即时学习。

<a id="zeva-b008"></a>

**Source:** p.2 · S1.p3.1 · v2

**Original:**

We present Zeva, the first framework that enables in-context learning from the robot’s own physical interaction experiences, toward generalized embodied manipulation in real deployment. Zeva keeps the policy model frozen at deployment, but extracts the causality between actions and state changes during each action step and retrieves this knowledge as context for subsequent action generation. This enables the same frozen policy to adapt to diverse real-world physical conditions across repeated self-attempts and exhibit self-evolution, i.e., the more it attempts, the higher its success rate becomes.

**中文:**

我们提出 Zeva，首个让机器人从自身物理交互经验中进行上下文学习的框架，以实现真实部署中的可泛化具身操作。Zeva 在部署时冻结策略模型，同时在每个动作步骤提取动作与状态变化之间的因果关系，并检索这些知识作为后续动作生成的上下文。这样，同一个冻结策略就能通过反复自主尝试适应不同的真实物理条件，呈现自我演化：尝试越多，成功率越高。

<a id="zeva-b009"></a>

**Source:** p.2 · S1.p4.1 · v2

**Original:**

Zeva realizes this idea as In-Context Causal Learning (ICCL) through three stages. First, Causal Interaction Extraction uses a Causal Transition Encoder (CTE) to integrate visual latents, action encodings, and observed effects into a Causal Interaction State, which is then projected into a task Phase Token and a Causal Interaction Signal. Second, Dual-timescale Causal Memory organizes these signals for deployment-time adaptation: a Brief Interaction Trace (BIT) captures recent within-attempt dynamics, while a Persistent Interaction Memory (PIM) consolidates useful evidence across attempts within the same episode through similarity-based merging. Third, In-Context Policy Injection retrieves phase-matched interaction evidence and constructs a Causal Prompt for the frozen foundation policy. During deployment, all model parameters remain frozen; only the interaction memories are updated online.

**中文:**

Zeva 将这一思路实现为上下文因果学习（ICCL），包含三个阶段。第一，因果交互提取使用因果转移编码器（CTE），融合视觉潜变量、动作编码和观测到的效果，形成因果交互状态，再将其投影为任务阶段 token 与因果交互信号。第二，双时间尺度因果记忆组织这些信号以支持部署期适应：短时交互轨迹（BIT）捕捉一次尝试内的近期动力学，持久交互记忆（PIM）则通过相似度合并，整合同一任务实例内不同尝试的有用证据。第三，上下文策略注入检索阶段相近的交互证据，为冻结的基础策略构造因果提示。部署期间所有模型参数均保持冻结，在线更新的只有交互记忆。

<a id="zeva-b010"></a>

**Source:** p.2 · S1.p5.1 · v2

**Original:**

We evaluate Zeva on RoboCasa365-Atomic5 and a real-world chemical manipulation benchmark, ChemLab-Evo, using an ARX manipulator. The main results are: (1) Zeva achieves the best success rate among the compared frontier VLA and WAM models on RoboCasa365-Atomic5, reaching 76.8%. (2) Zeva achieves the best success rate on the real-world ChemLab-Evo across all three difficulty levels. (3) Zeva exhibits success-rate scaling from its own interaction experience: on RoboCasa365-Atomic5, the cumulative success rate increases from 26% at the first attempt to 73% within four repeated attempts, and ChemLab-Evo shows the same scaling trend across attempts. (4) Zeva also exhibits in-context learning from human teleoperation demonstrations, further improving performance by up-to 15% beyond learning from its own interactions alone.

**中文:**

我们在 RoboCasa365-Atomic5 和使用 ARX 机械臂的真实化学操作基准 ChemLab-Evo 上评估 Zeva。主要结果如下：（1）在 RoboCasa365-Atomic5 上，Zeva 的成功率达到 76.8%，是所比较的前沿 VLA 和 WAM 中最高的。（2）在真实 ChemLab-Evo 的三个难度等级上，Zeva 均取得最佳成功率。（3）Zeva 能利用自身交互经验提高成功率：在 RoboCasa365-Atomic5 上，累计成功率从首次尝试的 26% 提高到四次重复尝试内的 73%；ChemLab-Evo 也呈现随尝试增加而提升的趋势。（4）Zeva 还能从人类遥操作示范中进行上下文学习，相比仅靠自身交互学习，性能进一步提高最多 15%。

<a id="zeva-b011"></a>

**Source:** p.2 · S1.p6.1 · v2

**Original:**

Our contributions are summarized as follows:

**中文:**

我们的贡献概括如下：

<a id="zeva-b012"></a>

**Source:** p.2 · S1.I1.i1.p1.1 · v2

**Original:**

We formulate embodied action generalization in real-world deployment as In-Context Causal Learning, where a frozen robot policy learns from its own physical interaction experiences without test-time weight updates.

**中文:**

我们将真实部署中具身动作的泛化表述为上下文因果学习：冻结的机器人策略从自身物理交互经验中学习，无需测试时更新权重。

<a id="zeva-b013"></a>

**Source:** p.2 · S1.I1.i2.p1.1 · v2

**Original:**

We propose Zeva, which combines Causal Interaction Extraction, Dual-timescale Causal Memory, and In-Context Policy Injection for gradient-free self-evolution across repeated attempts.

**中文:**

我们提出 Zeva，将因果交互提取、双时间尺度因果记忆和上下文策略注入结合起来，实现重复尝试过程中的无梯度自我演化。

<a id="zeva-b014"></a>

**Source:** p.2 · S1.I1.i3.p1.1 · v2

**Original:**

We validate Zeva in simulation and real-world manipulation, showing improved success across robot attempts and the strongest success rate compared to frontier embodied policy models.

**中文:**

我们在仿真和真实机器人操作中验证 Zeva，展示了随着尝试而提高的成功率，以及相较所比较前沿具身策略模型的最佳成功率。

## II 相关工作

<a id="zeva-b015"></a>

**Source:** p.2 · S2 · v2

**Original:**

II Related Work

**中文:**

II 相关工作

<a id="zeva-b017"></a>

**Source:** p.2 · S2.SS1 · v2

**Original:**

II-A Vision-Language-Action and World-Action Foundation Models

**中文:**

II-A 视觉语言动作与世界动作基础模型

<a id="zeva-b018"></a>

**Source:** p.2 · S2.SS1.p1.1 · v2

**Original:**

VLA models combine a vision-language backbone with an action-generation head, learning an observation-to-action mapping directly from demonstration data; representative work includes OpenVLA [1], $\pi_{0}$ [2], and its successors $\pi_{0.5}$ [14] and $\pi^{*}_{0.6}$ [15]. World-Action Models (WAMs) further unify action generation with future visual prediction, absorbing physical priors through large-scale video pretraining [16, 17], adapting pretrained video diffusion models to jointly denoise future frames and actions [7, 9], or autoregressively interleaving video and action tokens under a causal attention mask [8]. All of these models require large-scale pretraining to obtain generalizable priors, and their weights remain fixed after deployment, so their capability ceiling is set by the pretraining corpus. This work adopts Cosmos3’s [18] rectified-flow action-generation head as the policy backbone, but obtains continual adaptation after deployment through an external self-evolving mechanism rather than through pretraining scale.

**中文:**

VLA 模型将视觉语言骨干与动作生成头结合，直接从示范数据学习观测到动作的映射；代表工作包括 OpenVLA [1]、$\pi_{0}$ [2] 及其后续模型 $\pi_{0.5}$ [14] 和 $\pi^{*}_{0.6}$ [15]。世界—动作模型（WAM）进一步将动作生成与未来视觉预测统一起来：通过大规模视频预训练吸收物理先验 [16, 17]，适配预训练视频扩散模型以联合去噪未来帧与动作 [7, 9]，或在因果注意力掩码下自回归地交错生成视频与动作 token [8]。这些模型都需要大规模预训练才能获得可泛化先验，部署后权重保持不变，因此其能力上限受预训练语料限制。本工作使用 Cosmos3 [18] 的整流流动作生成头作为策略骨干，但通过外部自我演化机制、而非扩大预训练规模，在部署后实现持续适应。

<a id="zeva-b019"></a>

**Source:** p.2 · S2.SS2 · v2

**Original:**

II-B Behavioral and Latent-Action Representation Learning

**中文:**

II-B 行为表示与潜在动作表示学习

<a id="zeva-b020"></a>

**Source:** p.2 · S2.SS2.p1.1 · v2

**Original:**

To mitigate distribution shift caused by high-dimensional observation-to-action mapping, one line of work [19, 20, 21, 22, 23, 24, 25, 26, 27, 28], learns low-dimensional behavioral representations: ALAM [29] and LAPA [30] learn latent-action encodings from unlabeled video via algebraic-consistency constraints and inverse-dynamics reconstruction, respectively; BehaviorVLA [31] encodes a trajectory into a scene-agnostic global prototype and an online-updated local phase; UniVLA [32] derives task-centric latent action representations from action-label-free video across arbitrary embodiments and viewpoints. These methods show that low-dimensional behavioral representations outperform high-dimensional direct mapping, but in every case the representation space is fixed before deployment and cannot accumulate interaction experience from real deployment, making them difficult to keep effective as the distribution keeps changing.

**中文:**

为缓解高维观测到动作映射带来的分布偏移，一类工作 [19, 20, 21, 22, 23, 24, 25, 26, 27, 28] 学习低维行为表示：ALAM [29] 和 LAPA [30] 分别通过代数一致性约束与逆动力学重建，从无标签视频中学习潜在动作编码；BehaviorVLA [31] 将轨迹编码成与场景无关的全局原型及在线更新的局部阶段；UniVLA [32] 则从没有动作标签的视频中，跨机器人形态和视角提取以任务为中心的潜在动作表示。这些方法显示，低维行为表示优于高维直接映射；但它们的表示空间都在部署前固定，无法积累真实部署中的交互经验，因此难以在分布持续变化时保持有效。

<a id="zeva-b021"></a>

**Source:** p.2 · S2.SS3 · v2

**Original:**

II-C Memory-Augmented Robot Policies

**中文:**

II-C 记忆增强的机器人策略

<a id="zeva-b022"></a>

**Source:** p.2 · S2.SS3.p1.1 · v2

**Original:**

Another line of work equips policies with online memory to handle long-horizon dependencies. MemoryVLA [33] maintains a perceptual-cognitive memory bank and handles non-Markovian control through a retrieve-fuse-consolidate mechanism; MEM [34] combines short-term video memory with a long-term language-based event summary to support tasks lasting more than ten minutes; DIM-WAM [35] and MemoryWAM [36] compress visual history through, respectively, a multi-type historical event bank and a sliding-window-plus-anchor-frame mechanism. In each case, the memory content consists of observation- or semantic-level historical fragments. Determining which direction an action shifted the state on a failed attempt, and how it should be adjusted on the next attempt of the same episode, requires explicitly preserving the action–state-change relationship across attempt boundaries, something perception-side history alone does not capture.

**中文:**

另一类工作为策略配备在线记忆，以处理长时程依赖。MemoryVLA [33] 维护感知—认知记忆库，通过检索、融合与整合处理非马尔可夫控制；MEM [34] 把短期视频记忆与长期语言事件摘要结合，支持超过十分钟的任务；DIM-WAM [35] 与 MemoryWAM [36] 则分别用多类型历史事件库、滑动窗口加锚帧机制压缩视觉历史。这些方法保存的都是观测层或语义层的历史片段。要判断失败尝试中的动作将状态推向了什么方向，以及同一任务实例的下一次尝试应如何调整，就必须跨尝试边界明确保留动作—状态变化关系；仅有感知历史并不能捕捉这一关系。

<a id="zeva-b023"></a>

**Source:** p.3 · S2.SS4 · v2

**Original:**

II-D Deployment-Time Adaptation and Experience-Driven Self-Improvement

**中文:**

II-D 部署期适应与经验驱动的自我改进

<a id="zeva-b024"></a>

**Source:** p.3 · S2.SS4.p1.1 · v2

**Original:**

The line of work closest to our motivation enables policies to improve from their own deployment experience. $\pi^{*}_{0.6}$ (RECAP) [15] and VLA-RL [37] update policies through offline or online reinforcement learning on autonomous rollouts. However, their gradient-based optimization cycles are too slow to adapt the policy between consecutive attempts and are vulnerable to capability collapse. RoboTTT [10] and WAM-TTT [11] accelerate adaptation by updating lightweight fast weights or memory modules via test-time gradients. Nevertheless, the adaptation latency remains far beyond the timescale of individual attempts, and WAM-TTT additionally relies on human demonstration videos as the update source, preventing the agent from autonomously exploring and improving through its own interaction experiences.

**中文:**

与我们动机最接近的一类工作，让策略从自身部署经验中改进。$\pi^{*}_{0.6}$（RECAP）[15] 和 VLA-RL [37] 利用自主轨迹，通过离线或在线强化学习更新策略。但它们基于梯度的优化周期过长，难以在相邻两次尝试之间完成适应，也容易发生能力退化。RoboTTT [10] 和 WAM-TTT [11] 通过测试时梯度更新轻量快权重或记忆模块，加快适应。不过，其适应延迟仍远超单次尝试的时间尺度；WAM-TTT 还依赖人类示范视频作为更新来源，使智能体无法单靠自身交互经验进行自主探索和改进。

## III 方法

<a id="zeva-b025"></a>

**Source:** p.3 · S3 · v2

**Original:**

III Method

**中文:**

III 方法

<a id="zeva-b026"></a>

**Source:** p.3 · S3.SS1 · v2

**Original:**

III-A Problem Formulation: In-Context Causal Learning

**中文:**

III-A 问题表述：上下文因果学习

<a id="zeva-b027"></a>

**Source:** p.3 · S3.SS1.p1.1 · v2

**Original:**

We consider an embodied agent [38] executing tasks $\mathcal{T}\sim P(\mathcal{T})$ under varying physical conditions. Our goal is In-Context Causal Learning (ICCL): enabling the agent to learn from how its actions affect the environment and use this experience to guide subsequent behavior, while keeping model parameters fixed during deployment ($\theta=\theta_{0}$).

**中文:**

我们考虑一个具身智能体 [38]：它在变化的物理条件下，执行从 $P(\mathcal{T})$ 中抽取的任务 $\mathcal{T}$。我们的目标是上下文因果学习（ICCL）：让智能体学习自己的动作如何影响环境，并用这些经验指导后续行为，同时在部署期间保持参数固定（$\theta=\theta_{0}$）。

<a id="zeva-b028"></a>

**Source:** p.3 · S3.SS1.p2.1 · v2

**Original:**

Within an episode, the agent may make multiple attempts at the same task instance. At each decision, the policy uses a causal context $\mathcal{M}_{\tau}$ built from completed interactions in the current and earlier attempts. This context acts as a causal prompt: adaptation occurs through accumulated interaction evidence rather than deployment-time weight updates.

**中文:**

在一个任务实例内，智能体可以对同一个任务进行多次尝试。每次决策时，策略使用由当前和先前尝试中已完成交互构成的因果上下文 $\mathcal{M}_{\tau}$。这一上下文充当因果提示：适应来自交互证据的积累，而非部署期的权重更新。

<a id="zeva-b029"></a>

**Source:** p.3 · S3.SS1.p3.1 · v2

**Original:**

Causal Context as Interaction Evidence We represent experience as a sequence of interaction triplets: a visual state $s_{\tau}$, the action chunk $u_{\tau}$ executed from that state, and its observed effect $\Delta s_{\tau}=s_{\tau+1}-s_{\tau}$. Here $\tau$ indexes action-chunk boundaries. Once the effect is observed, the triplet is encoded into a causal interaction unit:

**中文:**

作为交互证据的因果上下文。我们把经验表示为一系列交互三元组：视觉状态 $s_{\tau}$、从该状态实际执行的动作块 $u_{\tau}$，以及观测到的效果 $\Delta s_{\tau}=s_{\tau+1}-s_{\tau}$。这里 $\tau$ 表示动作块的边界索引。观察到效果之后，将三元组编码成因果交互单元：

<a id="zeva-b030"></a>

**Source:** p.3 · S3.E1 · v2

**Original:**

$$
\xi_{\tau+1}=\phi(s_{\tau},u_{\tau},\Delta s_{\tau}),
$$

**中文:**

$$
\xi_{\tau+1}=\phi(s_{\tau},u_{\tau},\Delta s_{\tau}),
$$

<a id="zeva-b031"></a>

**Source:** p.3 · S3.SS1.p3.2 · v2

**Original:**

The causal context $\mathcal{M}$ is organized from these units $\xi$. By conditioning on $\mathcal{M}$, the frozen policy $\pi(a_{\tau}\mid o_{\tau},g,\mathcal{M})$ uses observed interaction outcomes to adapt to task-relevant dynamics and constraints.

**中文:**

因果上下文 $\mathcal{M}$ 由这些单元 $\xi$ 组织而成。以 $\mathcal{M}$ 为条件，冻结策略 $\pi(a_{\tau}\mid o_{\tau},g,\mathcal{M})$ 利用观测到的交互结果，适应与任务相关的动力学和约束。

<a id="zeva-b032"></a>

**Source:** p.3 · S3.SS2 · v2

**Original:**

III-B Overview of Zeva

**中文:**

III-B Zeva 总览

<a id="zeva-b033"></a>

**Source:** p.3 · S3.SS2.p1.1 · v2

**Original:**

To realize the ICCL objective, we propose Zeva, a framework that transforms raw interactions into a dual timescale causal memory. Zeva consists of three parts: (1) Causal Interaction Extraction, which maps actions and effects into a latent space, (2) Dual timescale Memory Management, which structures experiences for retrieval, and (3) In-Context Policy Injection, which provides the causal prompt to the foundation model.

**中文:**

为实现 ICCL，我们提出 Zeva，将原始交互转化为双时间尺度因果记忆。Zeva 包括三部分：（1）因果交互提取，把动作及效果映射到潜在空间；（2）双时间尺度记忆管理，把经验组织为可检索结构；（3）上下文策略注入，向基础模型提供因果提示。

<a id="zeva-b034"></a>

**Source:** p.3 · S3.SS2.p2.1 · v2

**Original:**

Figure 2 shows how these components couple to the two-path foundation policy. The autoregressive path encodes multimodal context, while the diffusion path generates continuous robot actions. For every executed transition, CTE extracts a phase token and a causal interaction signal: the Brief Interaction Trace supplies recent within-attempt evidence, whereas the Persistent Interaction Memory retrieves phase-matched evidence accumulated across attempts. The resulting causal prompt conditions the full-attention blocks of the diffusion path, allowing the policy to change its action strategy through context while keeping all model parameters fixed.

**中文:**

图 2 展示了这些组件如何与双通路基础策略相连接。自回归通路编码多模态上下文，扩散通路生成连续机器人动作。对于每个已执行的转移，CTE 提取阶段 token 和因果交互信号：BIT 提供本次尝试内的近期证据，PIM 则检索跨尝试积累、阶段匹配的证据。由此得到的因果提示为扩散通路的全注意力块提供条件，让策略在所有模型参数固定的情况下，通过上下文改变动作策略。

<a id="zeva-b016"></a>

**Source:** p.3 · S2.F2 · v2

![Zeva Figure 2 / 图2](../../web/public/papers/zeva/assets/fig2.png)

**Original:**

Fig. 2: Detailed architecture of the Zeva framework. Zeva integrates causal interaction intelligence into a frozen foundation policy through three main components: (1) Causal Transition Encoder, which maps action-effect pairs into latent causal signals; (2) Dual-timescale Causal Memory, consisting of a Brief Interaction Trace (BIT) for within-attempt dynamics and a Persistent Interaction Memory (PIM) for cross-attempt experience; and (3) Causal Prompt Injection, where retrieved phase-matched evidence is injected into the Transformer’s self-attention layers as an in-context prompt to guide the Diffusion-based action generation.

**中文:**

图 2：Zeva 框架的详细架构。Zeva 通过三个主要组件把因果交互能力接入冻结的基础策略：（1）因果转移编码器，将动作—效果对映射为潜在因果信号；（2）双时间尺度因果记忆，其中 BIT 保存尝试内的动力学，PIM 保存跨尝试经验；（3）因果提示注入，把检索到的阶段匹配证据作为上下文提示注入 Transformer 自注意力层，引导基于扩散的动作生成。

<a id="zeva-b035"></a>

**Source:** p.4 · S3.SS3 · v2

**Original:**

III-C Part 1: Causal Interaction Extraction

**中文:**

III-C 第一部分：因果交互提取

<a id="zeva-b036"></a>

**Source:** p.4 · S3.SS3.p1.1 · v2

**Original:**

To bridge the gap between raw pixels and causal reasoning, we use a Causal Transition Encoder(CTE) to map interactions into a latent causal space.

**中文:**

为了连接原始像素与因果推理，我们使用因果转移编码器（CTE）将交互映射到潜在因果空间。

<a id="zeva-b037"></a>

**Source:** p.4 · S3.SS3.SSS0.Px1 · v2

**Original:**

Interaction Recurrence

**中文:**

交互递推

<a id="zeva-b038"></a>

**Source:** p.4 · S3.SS3.SSS0.Px1.p1.1 · v2

**Original:**

At each boundary $\tau\geq 1$, we use visual latents $s_{\tau}$, the preceding executed controls $u_{\tau-1}$, and their observed effect $d_{\tau}=\Delta s_{\tau-1}=s_{\tau}-s_{\tau-1}$. Inspired by trajectory-level behavioral representations [31], we integrate these signals into a Causal Interaction State $B_{\tau}$ via a gated recurrence:

**中文:**

在每个边界 $\tau\geq 1$，我们使用视觉潜变量 $s_{\tau}$、此前实际执行的控制量 $u_{\tau-1}$，以及观测到的效果 $d_{\tau}=\Delta s_{\tau-1}=s_{\tau}-s_{\tau-1}$。受轨迹级行为表示 [31] 启发，我们通过门控递推，将这些信号整合为因果交互状态 $B_{\tau}$：

<a id="zeva-b039"></a>

**Source:** p.4 · S3.E2 · v2

**Original:**

$$
B_{\tau}=\operatorname{GRU}(B_{\tau-1},[s_{\tau};u_{\tau-1};d_{\tau}]),
$$

**中文:**

$$
B_{\tau}=\operatorname{GRU}(B_{\tau-1},[s_{\tau};u_{\tau-1};d_{\tau}]),
$$

<a id="zeva-b040"></a>

**Source:** p.4 · S3.SS3.SSS0.Px1.p1.2 · v2

**Original:**

with $B_{0}=F_{\mathrm{init}}(g,s_{0})$; brackets denote concatenated input encodings. The state $B_{\tau}$ is projected into two components: a Phase Token $p_{\tau}$ representing task progress and a Causal Interaction Signal $e_{\tau}$ characterizing the dynamics. Together, they form the causal interaction unit $\xi_{\tau}=(p_{\tau},e_{\tau})$ as defined in Section III-A.

**中文:**

其中 $B_{0}=F_{\mathrm{init}}(g,s_{0})$；方括号表示将输入编码拼接起来。状态 $B_{\tau}$ 被投影为两个分量：表示任务进展的阶段 token $p_{\tau}$，以及刻画动力学的因果交互信号 $e_{\tau}$。两者共同构成 III-A 节定义的因果交互单元 $\xi_{\tau}=(p_{\tau},e_{\tau})$。

<a id="zeva-b041"></a>

**Source:** p.4 · S3.SS3.SSS0.Px2 · v2

**Original:**

Learning Objectives

**中文:**

学习目标

<a id="zeva-b042"></a>

**Source:** p.4 · S3.SS3.SSS0.Px2.p1.1 · v2

**Original:**

CTE learns interaction evidence through three complementary objectives:

**中文:**

CTE 通过三个互补目标学习交互证据：

<a id="zeva-b043"></a>

**Source:** p.4 · S3.I1.i1.p1.1 · v2

**Original:**

Causal Effect Prediction ($\mathcal{L}_{\text{effect}}$): We decode pre/post interaction representations to predict visual changes $\Phi(o_{\tau+1})-\Phi(o_{\tau})$ from a fixed encoder, using mean-squared error $\mathcal{L}_{\mathrm{MSE}}$. A shared prediction head maps an action-conditioned pre-interaction code from $(B_{\tau},u_{\tau})$ and the post-interaction signal $e_{\tau+1}$ to visual-change estimates:

**中文:**

因果效果预测（$\mathcal{L}_{\text{effect}}$）：我们解码交互前后的表示，预测由固定编码器给出的视觉变化 $\Phi(o_{\tau+1})-\Phi(o_{\tau})$，并使用均方误差 $\mathcal{L}_{\mathrm{MSE}}$。一个共享预测头，将由 $(B_{\tau},u_{\tau})$ 得到、以动作为条件的交互前编码，以及交互后信号 $e_{\tau+1}$，分别映射为视觉变化估计：

<a id="zeva-b044"></a>

**Source:** p.4 · S3.E3 · v2

**Original:**

$$
\mathcal{L}_{\mathrm{effect}}=\alpha_{m}\mathcal{L}_{\mathrm{MSE}}+\mathcal{L}_{\mathrm{aux}}.
$$

**中文:**

$$
\mathcal{L}_{\mathrm{effect}}=\alpha_{m}\mathcal{L}_{\mathrm{MSE}}+\mathcal{L}_{\mathrm{aux}}.
$$

<a id="zeva-b045"></a>

**Source:** p.4 · S3.I1.i1.p1.2 · v2

**Original:**

The weighted auxiliary term $\mathcal{L}_{\mathrm{aux}}$ combines action-summary reconstruction, pre/post alignment, and anti-collapse regularization.

**中文:**

加权辅助项 $\mathcal{L}_{\mathrm{aux}}$ 结合动作摘要重建、交互前后对齐和防坍缩正则化。

<a id="zeva-b046"></a>

**Source:** p.4 · S3.I1.i2.p1.1 · v2

**Original:**

Task Identity Clustering ($\mathcal{L}_{\text{task}}$): Let $z_{i}$ be the normalized trajectory mean of unit-normalized task projections of $B_{\tau}$. With same-task positives $\mathcal{P}_{i}$, supervised contrastive learning gives

**中文:**

任务身份聚类（$\mathcal{L}_{\text{task}}$）：先把 $B_{\tau}$ 的任务投影单位归一化，再沿轨迹求均值并归一化，得到 $z_i$。以同任务轨迹集合 $\mathcal{P}_i$ 作为正样本，监督对比学习给出：

<a id="zeva-b047"></a>

**Source:** p.4 · S3.E4 · v2

**Original:**

$$
\mathcal{L}_{\mathrm{task}}=-\mathbb{E}_{i,j\in\mathcal{P}_{i}}\log\frac{\exp(z_{i}^{\top}z_{j}/T_{t})}{\sum_{k\neq i}\exp(z_{i}^{\top}z_{k}/T_{t})}.
$$

**中文:**

$$
\mathcal{L}_{\mathrm{task}}=-\mathbb{E}_{i,j\in\mathcal{P}_{i}}\log\frac{\exp(z_{i}^{\top}z_{j}/T_{t})}{\sum_{k\neq i}\exp(z_{i}^{\top}z_{k}/T_{t})}.
$$

<a id="zeva-b048"></a>

**Source:** p.4 · S3.I1.i2.p1.2 · v2

**Original:**

We average uniformly over anchors with positives, then over their positives, excluding self-pairs. The denominator includes all other trajectories in the minibatch. A separate task projection preserves the distinction between task identity and stored effect signals.

**中文:**

我们先在具有正样本的锚点上均匀平均，再在各锚点的正样本上平均，并排除自身配对。分母包含小批次中的所有其他轨迹。单独设置任务投影，使任务身份与存储的效果信号保持区分。

<a id="zeva-b049"></a>

**Source:** p.4 · S3.I1.i3.p1.1 · v2

**Original:**

Phase Progression ($\mathcal{L}_{\text{phase}}$): Let $\bar{p}_{i,t}$ be a normalized phase token and $v_{i}$ the unit direction from the first to the last token of trajectory $i$. We encourage ordered progress along this direction:

**中文:**

阶段推进（$\mathcal{L}_{\text{phase}}$）：令 $\bar{p}_{i,t}$ 为归一化阶段 token，$v_i$ 为轨迹 $i$ 从首个 token 指向末个 token 的单位方向。我们鼓励阶段沿这一方向有序推进：

<a id="zeva-b050"></a>

**Source:** p.4 · S3.E5 · v2

**Original:**

$$
\mathcal{L}_{\mathrm{phase}}=\mathbb{E}_{i,t}\bigl[m-v_{i}^{\top}(\bar{p}_{i,t+1}-\bar{p}_{i,t})\bigr]_{+},
$$

**中文:**

$$
\mathcal{L}_{\mathrm{phase}}=\mathbb{E}_{i,t}\bigl[m-v_{i}^{\top}(\bar{p}_{i,t+1}-\bar{p}_{i,t})\bigr]_{+},
$$

<a id="zeva-b051"></a>

**Source:** p.4 · S3.I1.i3.p1.2 · v2

**Original:**

where $[x]_{+}=\max(0,x)$ and $m>0$. The average is over valid trajectories, then adjacent token pairs within each trajectory.

**中文:**

其中 $[x]_{+}=\max(0,x)$，且 $m>0$。先对每条轨迹内相邻 token 对平均，再对有效轨迹平均。

<a id="zeva-b052"></a>

**Source:** p.4 · S3.SS3.SSS0.Px2.p1.2 · v2

**Original:**

The combined representation objective is

**中文:**

综合表示学习目标为：

<a id="zeva-b053"></a>

**Source:** p.4 · S3.E6 · v2

**Original:**

$$
\mathcal{L}_{\mathrm{CTE}}=\lambda_{e}\mathcal{L}_{\mathrm{effect}}+\lambda_{t}\mathcal{L}_{\mathrm{task}}+\lambda_{p}\mathcal{L}_{\mathrm{phase}},
$$

**中文:**

$$
\mathcal{L}_{\mathrm{CTE}}=\lambda_{e}\mathcal{L}_{\mathrm{effect}}+\lambda_{t}\mathcal{L}_{\mathrm{task}}+\lambda_{p}\mathcal{L}_{\mathrm{phase}},
$$

<a id="zeva-b054"></a>

**Source:** p.4 · S3.SS3.SSS0.Px2.p1.3 · v2

**Original:**

Weights are nonnegative and $T_{t}>0$. Auxiliary heads are used only for training; deployment retains the recurrent CTE and its phase/signal projections.

**中文:**

各权重非负，且 $T_t>0$。辅助预测头仅用于训练；部署时保留递归 CTE 及其阶段和信号投影。

<a id="zeva-b055"></a>

**Source:** p.4 · alg1 · v2

**Original:**

Algorithm 1 In-Context Causal Inference with Zeva

**Input:** Task instruction $g$, environment $\mathcal{E}$, maximum attempts $R\geq 1$, horizon $T$, retrieval size $K$, brief-memory window $K_{b}$, stop-on-success flag $b$

**Input:** Frozen Causal Transition Encoder (CTE), Memory Context Encoder $F_{\text{mem}}$, and foundation policy $\pi$

**Output:** Task outcome and updated persistent interaction memory $\mathcal{H}^{\mathrm{pim}}$

1. Freeze all neural parameters $\theta$

2. $\mathcal{H}^{\mathrm{pim}}\leftarrow\varnothing$ $\triangleright$ Episode-local; optional demonstration initialization

3. for $r=1,\ldots,R$ do

4. $o_{0}\leftarrow\textsc{Reset}(\mathcal{E})$; encode visual state $s_{0}$

5. $\mathcal{H}^{\mathrm{brief}}\leftarrow\varnothing$ $\triangleright$ Local context reset per attempt

6. $B_{0}\leftarrow F_{\text{init}}(g,s_{0})$ $\triangleright$ Initialize causal interaction state

7. $p_{0}\leftarrow P_{\text{phase}}(B_{0})$, $e_{0}\leftarrow P_{\text{signal}}(B_{0})$

8. for $t=0,\ldots,T-1$ do

9. $\mathcal{R}_{t}\leftarrow\textsc{PhaseRetrieval}(p_{t},\mathcal{H}^{\mathrm{pim}},K)$ $\triangleright$ Retrieve relevant interaction evidence

10. Construct $\mathcal{M}_{t}$ from $g,p_{t},\mathcal{H}^{\mathrm{brief}},\mathcal{R}_{t}$ using the shared history projector and $F_{\mathrm{mem}}$

11. $a_{t}\sim\pi(\cdot\mid o_{t},g,\mathcal{M}_{t})$ $\triangleright$ Implicit causal inference and action generation

12. $(o_{t+1},u_{t},\texttt{terminal})\leftarrow\textsc{Step}(\mathcal{E},a_{t})$

13. Encode $s_{t+1}$; $d_{t+1}\leftarrow s_{t+1}-s_{t}$ $\triangleright$ $u_{t}$: executed controls

14. $B_{t+1}\leftarrow\operatorname{GRU}(B_{t},[s_{t+1};u_{t};d_{t+1}])$

15. $p_{t+1}\leftarrow P_{\text{phase}}(B_{t+1})$, $e_{t+1}\leftarrow P_{\text{signal}}(B_{t+1})$

16. $\mathcal{H}^{\mathrm{brief}}\leftarrow\textsc{UpdateBrief}(\mathcal{H}^{\mathrm{brief}},e_{t+1},K_{b})$ $\triangleright$ Update sliding window

17. $\mathcal{H}^{\mathrm{pim}}\leftarrow\textsc{CausalMerge}(\mathcal{H}^{\mathrm{pim}},p_{t+1},e_{t+1})$

18. if terminal then

19. break

20. end if

21. end for

22. $y_{r}\leftarrow\textsc{Outcome}(\mathcal{E})$ $\triangleright$ Success or failure of this attempt

23. if $b=1$ and $y_{r}=\textsc{Success}$ then

24. return $(y_{r},r,\mathcal{H}^{\mathrm{pim}})$

25. end if

26. end for

27. return $(y_{R},R,\mathcal{H}^{\mathrm{pim}})$



**中文:**

算法 1：Zeva 的上下文因果推理

**输入：** 任务指令 $g$、环境 $\mathcal E$、最大尝试次数 $R\geq1$、时域 $T$、检索条数 $K$、短时窗口 $K_b$、成功即停标志 $b$。

**输入：** 冻结的 CTE、记忆上下文编码器 $F_{\mathrm{mem}}$ 和基础策略 $\pi$。

**输出：** 输出任务结果与更新后的持久交互记忆 $\mathcal H^{\mathrm{pim}}$。

1. 冻结全部神经网络参数 $\theta$。

2. $\mathcal H^{\mathrm{pim}}\leftarrow\varnothing$；记忆只属于当前任务实例，也可用示范初始化。

3. 对于 $r=1,\ldots,R$，执行以下尝试。

4. $o_0\leftarrow\textsc{Reset}(\mathcal E)$，并编码视觉状态 $s_0$。

5. $\mathcal H^{\mathrm{brief}}\leftarrow\varnothing$；每次尝试重置局部上下文。

6. $B_0\leftarrow F_{\mathrm{init}}(g,s_0)$，初始化因果交互状态。

7. $p_0\leftarrow P_{\mathrm{phase}}(B_0)$，$e_0\leftarrow P_{\mathrm{signal}}(B_0)$。

8. 对于 $t=0,\ldots,T-1$，执行以下动作块。

9. $\mathcal R_t\leftarrow\textsc{PhaseRetrieval}(p_t,\mathcal H^{\mathrm{pim}},K)$，检索相关交互证据。

10. 利用共享历史投影器和 $F_{\mathrm{mem}}$，由 $g,p_t,\mathcal H^{\mathrm{brief}},\mathcal R_t$ 构造 $\mathcal M_t$。

11. $a_t\sim\pi(\cdot\mid o_t,g,\mathcal M_t)$，完成隐式因果推理与动作生成。

12. $(o_{t+1},u_t,\texttt{terminal})\leftarrow\textsc{Step}(\mathcal E,a_t)$。

13. 编码 $s_{t+1}$，计算 $d_{t+1}\leftarrow s_{t+1}-s_t$；$u_t$ 为实际执行的控制量。

14. $B_{t+1}\leftarrow\operatorname{GRU}(B_t,[s_{t+1};u_t;d_{t+1}])$。

15. $p_{t+1}\leftarrow P_{\mathrm{phase}}(B_{t+1})$，$e_{t+1}\leftarrow P_{\mathrm{signal}}(B_{t+1})$。

16. $\mathcal H^{\mathrm{brief}}\leftarrow\textsc{UpdateBrief}(\mathcal H^{\mathrm{brief}},e_{t+1},K_b)$，更新滑动窗口。

17. $\mathcal H^{\mathrm{pim}}\leftarrow\textsc{CausalMerge}(\mathcal H^{\mathrm{pim}},p_{t+1},e_{t+1})$。

18. 如果当前执行已终止：

19. 跳出动作块循环。

20. 结束条件分支。

21. 结束动作块循环。

22. $y_r\leftarrow\textsc{Outcome}(\mathcal E)$，取得本次尝试成功或失败的结果。

23. 如果 $b=1$ 且 $y_r=\textsc{Success}$：

24. 返回 $(y_r,r,\mathcal H^{\mathrm{pim}})$。

25. 结束条件分支。

26. 结束尝试循环。

27. 返回 $(y_R,R,\mathcal H^{\mathrm{pim}})$。



<a id="zeva-b056"></a>

**Source:** p.4 · S3.SS4 · v2

**Original:**

III-D Part 2: Dual timescale Causal Memory

**中文:**

III-D 第二部分：双时间尺度因果记忆

<a id="zeva-b057"></a>

**Source:** p.4 · S3.SS4.p1.1 · v2

**Original:**

Zeva organizes the phase–effect units in (1) into two memory streams to support adaptation within and across attempts of the current episode.

**中文:**

Zeva 将式（1）的阶段—效果单元组织成两路记忆，以支持当前任务实例内，一次尝试中的适应和不同尝试之间的适应。

<a id="zeva-b058"></a>

**Source:** p.4 · S3.SS4.SSS0.Px1 · v2

**Original:**

Brief Interaction Trace

**中文:**

短时交互轨迹

<a id="zeva-b059"></a>

**Source:** p.4 · S3.SS4.SSS0.Px1.p1.1 · v2

**Original:**

$\mathcal{H}_{\tau}^{\text{brief}}$ stores at most $K_{b}$ completed interaction signals in temporal order, providing immediate local context:

**中文:**

$\mathcal{H}_{\tau}^{\text{brief}}$ 按时间顺序保存最多 $K_b$ 个已完成交互信号，提供即时的局部上下文：

<a id="zeva-b060"></a>

**Source:** p.4 · S3.E7 · v2

**Original:**

$$
\mathcal{H}_{\tau}^{\text{brief}}=(e_{j})_{j=\max(1,\tau-K_{b}+1)}^{\tau}.
$$

**中文:**

$$
\mathcal{H}_{\tau}^{\text{brief}}=(e_{j})_{j=\max(1,\tau-K_{b}+1)}^{\tau}.
$$

<a id="zeva-b061"></a>

**Source:** p.4 · S3.SS4.SSS0.Px1.p1.2 · v2

**Original:**

The trace starts empty and resets between attempts; the initialization token $e_{0}$ is not a completed interaction.

**中文:**

轨迹记忆初始为空，并在尝试之间重置；初始化 token $e_0$ 不代表一次已完成交互。

<a id="zeva-b062"></a>

**Source:** p.5 · S3.SS4.SSS0.Px2 · v2

**Original:**

Persistent Interaction Memory.

**中文:**

持久交互记忆

<a id="zeva-b063"></a>

**Source:** p.5 · S3.SS4.SSS0.Px2.p1.1 · v2

**Original:**

$\mathcal{H}_{\tau}^{\text{pim}}$ accumulates causal units $\xi=(p,e)$ across attempts of the same episode and is cleared before a new episode begins. To ensure scalability, we employ similarity based merging. For a newly completed unit $\xi_{\tau+1}=(p_{\tau+1},e_{\tau+1})$, we find the most similar entry $\xi^{*}\in\mathcal{H}_{\tau}^{\text{pim}}$ by calculating:

**中文:**

$\mathcal{H}_{\tau}^{\text{pim}}$ 在同一任务实例的不同尝试间积累因果单元 $\xi=(p,e)$，在下一个任务实例开始前清空。为支持规模扩展，我们采用基于相似度的合并。对于新完成的单元 $\xi_{\tau+1}=(p_{\tau+1},e_{\tau+1})$，通过以下分数寻找最相似的条目 $\xi^{*}\in\mathcal{H}_{\tau}^{\text{pim}}$：

<a id="zeva-b064"></a>

**Source:** p.5 · S3.E8 · v2

**Original:**

$$
S_{\text{merge}}(\xi_{\tau+1},\xi_{j})=\beta_{p}\text{sim}(p_{\tau+1},p_{j})+\beta_{e}\text{sim}(e_{\tau+1},e_{j}).
$$

**中文:**

$$
S_{\text{merge}}(\xi_{\tau+1},\xi_{j})=\beta_{p}\text{sim}(p_{\tau+1},p_{j})+\beta_{e}\text{sim}(e_{\tau+1},e_{j}).
$$

<a id="zeva-b065"></a>

**Source:** p.5 · S3.SS4.SSS0.Px2.p1.2 · v2

**Original:**

With best-match score $S^{*}=S_{\text{merge}}(\xi_{\tau+1},\xi^{*})$, the persistent memory is updated as follows:

**中文:**

令最佳匹配分数为 $S^{*}=S_{\text{merge}}(\xi_{\tau+1},\xi^{*})$，持久记忆按如下规则更新：

<a id="zeva-b066"></a>

**Source:** p.5 · S3.E9 · v2

**Original:**

$$
\mathcal{H}_{\tau+1}^{\text{pim}}\leftarrow\begin{cases}\begin{aligned} &(\mathcal{H}_{\tau}^{\text{pim}}\setminus\{\xi^{*}\})\\
&\quad\cup\{\text{Merge}(\xi^{*},\xi_{\tau+1})\}\end{aligned}&\text{if }S^{*}>\tau_{\text{merge}},\\
\mathcal{H}_{\tau}^{\text{pim}}\cup\{\xi_{\tau+1}\},&\text{otherwise}.\end{cases}
$$

**中文:**

$$
\mathcal{H}_{\tau+1}^{\text{pim}}\leftarrow\begin{cases}\begin{aligned} &(\mathcal{H}_{\tau}^{\text{pim}}\setminus\{\xi^{*}\})\\
&\quad\cup\{\text{Merge}(\xi^{*},\xi_{\tau+1})\}\end{aligned}&\text{if }S^{*}>\tau_{\text{merge}},\\
\mathcal{H}_{\tau}^{\text{pim}}\cup\{\xi_{\tau+1}\},&\text{otherwise}.\end{cases}
$$

<a id="zeva-b067"></a>

**Source:** p.5 · S3.SS4.SSS0.Px2.p1.3 · v2

**Original:**

Here sim is cosine similarity, $\beta_{p},\beta_{e}\geq 0$ sum to one, and Merge takes count-weighted means of the phase and effect vectors and normalizes each mean. An empty memory directly stores the new unit. This ensures that a new experience is only merged if it matches both the task progress and the physical dynamics of an existing record.

**中文:**

这里 sim 为余弦相似度，$\beta_p,\beta_e\geq0$ 且两者之和为 1；Merge 分别对阶段向量和效果向量计算按观测次数加权的均值，再归一化各自均值。如果记忆为空，直接存入新单元。这样，新经验只有同时匹配既有记录的任务进展与物理动力学时才会被合并。

<a id="zeva-b068"></a>

**Source:** p.5 · S3.SS5 · v2

**Original:**

III-E Part 3: In-Context Policy Injection

**中文:**

III-E 第三部分：上下文策略注入

<a id="zeva-b069"></a>

**Source:** p.5 · S3.SS5.p1.1 · v2

**Original:**

The final stage transforms stored experiences into a structured causal prompt for the foundation model.

**中文:**

最后一个阶段把已存储的经验转化为基础模型使用的结构化因果提示。

<a id="zeva-b070"></a>

**Source:** p.5 · S3.SS5.SSS0.Px1 · v2

**Original:**

Phase-Conditioned Retrieval

**中文:**

以阶段为条件的检索

<a id="zeva-b071"></a>

**Source:** p.5 · S3.SS5.SSS0.Px1.p1.1 · v2

**Original:**

We use the current phase $p_{\tau}$ to query the persistent memory. The retrieved set $\mathcal{R}_{\tau}$ consists of signals with the most similar stored phase representations; this is a learned retrieval heuristic rather than an explicit alignment of trajectory stages:

**中文:**

我们用当前阶段 $p_{\tau}$ 查询持久记忆。检索集合 $\mathcal{R}_{\tau}$ 包含存储阶段表示最相似的信号；这是一种学习得到的检索启发式，而不是对轨迹阶段的显式对齐：

<a id="zeva-b072"></a>

**Source:** p.5 · S3.E10 · v2

**Original:**

$$
\mathcal{R}_{\tau}=(e_{j})_{j\in\mathcal{I}_{\tau}},\qquad\mathcal{I}_{\tau}=\operatorname{TopK}_{j}\operatorname{sim}(p_{\tau},p_{j}).
$$

**中文:**

$$
\mathcal{R}_{\tau}=(e_{j})_{j\in\mathcal{I}_{\tau}},\qquad\mathcal{I}_{\tau}=\operatorname{TopK}_{j}\operatorname{sim}(p_{\tau},p_{j}).
$$

<a id="zeva-b073"></a>

**Source:** p.5 · S3.SS5.SSS0.Px1.p1.2 · v2

**Original:**

The indices refer to stored records, ordered by similarity. Retrieve all records if fewer than $K$ exist; an empty memory returns an empty sequence.

**中文:**

这些索引指向按相似度排序的已存记录。记录少于 $K$ 条时全部取出；记忆为空时返回空序列。

<a id="zeva-b074"></a>

**Source:** p.5 · S3.SS5.SSS0.Px2 · v2

**Original:**

Causal Prompt Construction

**中文:**

因果提示构造

<a id="zeva-b075"></a>

**Source:** p.5 · S3.SS5.SSS0.Px2.p1.1 · v2

**Original:**

The memory context $\mathcal{M}_{\tau}$ integrates the task token $g$, phase token $p_{\tau}$, and both history streams.

**中文:**

记忆上下文 $\mathcal{M}_{\tau}$ 综合了任务 token $g$、阶段 token $p_{\tau}$ 和两路历史。

<a id="zeva-b076"></a>

**Source:** p.5 · S3.SS5.SSS0.Px2.p2.1 · v2

**Original:**

Write $\widetilde{\mathcal{H}}_{\tau}=P_{\mathrm{proj}}(\mathcal{H}_{\tau}^{\mathrm{brief}})$ and $\widetilde{\mathcal{R}}_{\tau}=P_{\mathrm{proj}}(\mathcal{R}_{\tau})$ for the shared history projections. The Memory Context Encoder fuses them as

**中文:**

令 $\widetilde{\mathcal{H}}_{\tau}=P_{\mathrm{proj}}(\mathcal{H}_{\tau}^{\mathrm{brief}})$、$\widetilde{\mathcal{R}}_{\tau}=P_{\mathrm{proj}}(\mathcal{R}_{\tau})$ 表示共享的历史投影。记忆上下文编码器将其融合为：

<a id="zeva-b077"></a>

**Source:** p.5 · S3.E11 · v2

**Original:**

$$
\mathcal{M}_{\tau}=F_{\mathrm{mem}}\bigl([g;p_{\tau};\widetilde{\mathcal{H}}_{\tau};\widetilde{\mathcal{R}}_{\tau}]\bigr).
$$

**中文:**

$$
\mathcal{M}_{\tau}=F_{\mathrm{mem}}\bigl([g;p_{\tau};\widetilde{\mathcal{H}}_{\tau};\widetilde{\mathcal{R}}_{\tau}]\bigr).
$$

<a id="zeva-b078"></a>

**Source:** p.5 · S3.SS5.SSS0.Px2.p2.2 · v2

**Original:**

Here $g$ denotes the embedded instruction; $g$ and $p_{\tau}$ anchor task and phase, while the history projections provide observed interaction evidence. In Fig. 2, the causal encoder maps $\mathcal{M}_{\tau}$ into prompt tokens for the diffusion path. This Causal Prompt supports implicit reasoning about action outcomes and conditions $\pi(a_{\tau}\mid o_{\tau},g,\mathcal{M}_{\tau})$ without deployment-time parameter updates.

**中文:**

这里 $g$ 表示编码后的指令；$g$ 和 $p_{\tau}$ 分别提供任务与阶段的定位，历史投影则提供已观测的交互证据。在图 2 中，因果编码器将 $\mathcal{M}_{\tau}$ 映射为扩散通路的提示 token。该因果提示支持对动作结果的隐式推理，并为 $\pi(a_{\tau}\mid o_{\tau},g,\mathcal{M}_{\tau})$ 提供条件，无需在部署期间更新参数。

<a id="zeva-b079"></a>

**Source:** p.5 · S3.SS5.SSS0.Px3 · v2

**Original:**

Offline Policy Conditioning

**中文:**

离线策略条件化训练

<a id="zeva-b080"></a>

**Source:** p.5 · S3.SS5.SSS0.Px3.p1.2 · v2

**Original:**

CTE is first optimized with (6) and frozen. The history projector, memory context encoder, prompt mapping, and policy are then optimized with conditional action flow matching. Let $a_{\tau}^{*}$ be a successful or corrected action chunk, $\epsilon\sim\mathcal{N}(0,I)$, and $\sigma\sim\mathcal{U}[0,1]$. With context $\mathcal{C}_{\tau}=(o_{\tau},g,\mathcal{M}_{\tau})$, define

**中文:**

首先使用式（6）优化 CTE，然后将其冻结。接着以条件动作流匹配，优化历史投影器、记忆上下文编码器、提示映射和策略。令 $a_{\tau}^{*}$ 为成功或纠正后的动作块，$\epsilon\sim\mathcal{N}(0,I)$，$\sigma\sim\mathcal{U}[0,1]$。在上下文 $\mathcal{C}_{\tau}=(o_{\tau},g,\mathcal{M}_{\tau})$ 下，定义：

<a id="zeva-b081"></a>

**Source:** p.5 · S3.E12 · v2

**Original:**

$$
\begin{aligned}
x_{\sigma}&=(1-\sigma)\epsilon+\sigma a_{\tau}^{*},\\
\mathcal L_{\mathrm{policy}}&=\mathbb E_{\tau,\sigma,\epsilon}\operatorname{MSE}\left(v_{\vartheta}(x_{\sigma},\sigma;\mathcal C_{\tau}),a_{\tau}^{*}-\epsilon\right).
\end{aligned}
$$

**中文:**

$$
\begin{aligned}
x_{\sigma}&=(1-\sigma)\epsilon+\sigma a_{\tau}^{*},\\
\mathcal L_{\mathrm{policy}}&=\mathbb E_{\tau,\sigma,\epsilon}\operatorname{MSE}\left(v_{\vartheta}(x_{\sigma},\sigma;\mathcal C_{\tau}),a_{\tau}^{*}-\epsilon\right).
\end{aligned}
$$

<a id="zeva-b082"></a>

**Source:** p.5 · S3.SS5.SSS0.Px3.p1.3 · v2

**Original:**

where $v_{\vartheta}$ is the policy’s action velocity field and the error is averaged over valid action coordinates.

**中文:**

其中 $v_{\vartheta}$ 是策略的动作速度场，误差在有效动作坐标上取平均。

<a id="zeva-b083"></a>

**Source:** p.5 · S3.SS6 · v2

**Original:**

III-F Inference

**中文:**

III-F 推理

<a id="zeva-b084"></a>

**Source:** p.5 · S3.SS6.p1.1 · v2

**Original:**

During deployment, the agent reads memory before acting and writes the newly observed effect afterward. Each retry restores the environment’s initial state and resets the recurrent state and BIT, retaining only PIM. Algorithm 1 uses $t$ for the chunk-boundary index $\tau$.

**中文:**

部署时，智能体在行动之前读取记忆，在观察到新效果之后才写入记忆。每次重试都恢复环境初始状态，并重置递归状态与 BIT，只保留 PIM。算法 1 用 $t$ 表示动作块边界索引 $\tau$。

## IV 实验

<a id="zeva-b085"></a>

**Source:** p.5 · S4 · v2

**Original:**

IV Experiments

**中文:**

IV 实验

<a id="zeva-b086"></a>

**Source:** p.5 · S4.p1.1 · v2

**Original:**

We evaluate Zeva on the RoboCasa365-Atomic5 simulation benchmark and the real-world ChemLab-Evo benchmark. Our experiments are designed to answer three key questions: (1) Benchmark Performance: Can Zeva achieve competitive task success and long-horizon progress across simulated and real-world manipulation tasks of increasing complexity? (2) Post-Deployment In-Context Scaling: Can accumulated interaction experience and a one-shot human demonstration improve a frozen policy across repeated attempts without parameter updates? (3) Causal Memory and Cross-Task Generalization: Do CTE, BIT, and PIM encode useful action-induced interaction signals that contribute to performance improvement and support meaningful cross-task retrieval and transfer?

**中文:**

我们在 RoboCasa365-Atomic5 仿真基准和真实 ChemLab-Evo 基准上评估 Zeva。实验旨在回答三个关键问题：（1）基准性能：面对复杂度递增的仿真和真实操作任务，Zeva 能否取得有竞争力的任务成功率和长时程任务进度？（2）部署后上下文扩展：积累的交互经验和一次人类示范，能否在不更新参数的情况下，帮助冻结策略在重复尝试中改进？（3）因果记忆与跨任务泛化：CTE、BIT 和 PIM 能否编码有用的动作效果信号，从而提高性能，并支持有意义的跨任务检索和迁移？

<a id="zeva-b087"></a>

**Source:** p.6 · S4.T1 · v2

![Zeva Table 1 原表](../../web/public/papers/zeva/assets/table1.png)

**Original:**

TABLE I: Real-world evaluation on ChemLab-Evo. The left block reports success rate (SR, %) over 20 randomized episodes, with macro-averages for each difficulty level. The right block reports the average percentage of ordered task stages completed on the two long-horizon tasks. Best process scores are in bold.

| Method | L1: Pick Up Test Tube | L1: Place Beaker | L1: Pour Water | L1 Avg. | L2: Titration | L2: Prepare Salt Solution | L2 Avg. | L3: Balance Weighing | L3: Extraction | L3 Avg. | Score: Balance Weighing | Score: Extraction | Score Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LingBot-VA [8] | 80 | 70 | 65 | 71.7 | 55 | 75 | 65.0 | 5 | 0 | 2.5 | 28.75 | 40.00 | 34.38 |
| Fast-WAM [39] | 85 | 70 | 75 | 76.7 | 45 | 55 | 50.0 | 0 | 0 | 0.0 | 22.50 | 58.57 | 40.54 |
| $\pi_{0.5}$ [14] | 95 | 60 | 65 | 73.3 | 60 | 50 | 55.0 | 0 | 0 | 0.0 | 33.75 | 31.43 | 32.59 |
| Cosmos3-Edge [18] | 80 | 70 | 60 | 70.0 | 45 | 60 | 52.5 | 0 | 0 | 0.0 | 38.75 | 50.71 | 44.73 |
| Zeva | 100 | 70 | 80 | 83.3 | 70 | 70 | 70.0 | 5 | 10 | 7.5 | 47.50 | 67.14 | 57.32 |


**中文:**

表 I：ChemLab-Evo 上的真实机器人评测。左侧报告 20 个随机初始化任务实例上的成功率（SR，%），以及各难度等级的宏平均。右侧报告两个长时程任务中，按顺序完成的任务阶段所占比例的平均值。最佳过程分数以粗体标示。

| 方法 | 一级：拿起试管 | 一级：放置烧杯 | 一级：倒水 | 一级平均 | 二级：滴定 | 二级：配制盐溶液 | 二级平均 | 三级：天平称量 | 三级：萃取 | 三级平均 | 过程分：天平称量 | 过程分：萃取 | 过程分平均 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LingBot-VA [8] | 80 | 70 | 65 | 71.7 | 55 | 75 | 65.0 | 5 | 0 | 2.5 | 28.75 | 40.00 | 34.38 |
| Fast-WAM [39] | 85 | 70 | 75 | 76.7 | 45 | 55 | 50.0 | 0 | 0 | 0.0 | 22.50 | 58.57 | 40.54 |
| $\pi_{0.5}$ [14] | 95 | 60 | 65 | 73.3 | 60 | 50 | 55.0 | 0 | 0 | 0.0 | 33.75 | 31.43 | 32.59 |
| Cosmos3-Edge [18] | 80 | 70 | 60 | 70.0 | 45 | 60 | 52.5 | 0 | 0 | 0.0 | 38.75 | 50.71 | 44.73 |
| Zeva | 100 | 70 | 80 | 83.3 | 70 | 70 | 70.0 | 5 | 10 | 7.5 | 47.50 | 67.14 | 57.32 |


<a id="zeva-b088"></a>

**Source:** p.6 · S4.T2 · v2

![Zeva Table 2 原表](../../web/public/papers/zeva/assets/table2.png)

**Original:**

TABLE II: Results on the RoboCasa365-Atomic5 (Atomic5) benchmark [40]. We report task success rate (SR) over 50 randomized episodes and the macro-average. Best results are in bold.

| Method | TurnOn ElectricKettle | CloseToaster OvenDoor | TurnOn Microwave | CoffeeSetup Mug | OpenStand MixerHead | Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| LingBot-VA [8] | 63 | 60 | 70 | 35 | 48 | 55.2 |
| Xiaomi-Robotics-1 [41] | 17 | 16 | 82 | 6 | 35 | 31.2 |
| $\tau_{0}$-WM [42] | 15 | 32 | 63 | 12 | 23 | 29.0 |
| Fast-WAM [39] | 88 | 66 | 60 | 54 | 94 | 72.4 |
| Cosmos3-Nano [18] | 76 | 74 | 76 | 6 | 92 | 64.8 |
| Zeva | 78 | 86 | 84 | 44 | 92 | 76.8 |


**中文:**

表 II：RoboCasa365-Atomic5（Atomic5）基准 [40] 的结果。报告 50 个随机初始化任务实例上的任务成功率（SR）与宏平均。最佳结果以粗体标示。

| 方法 | 打开电热水壶 | 关闭烤面包机炉门 | 打开微波炉 | 摆放咖啡杯 | 打开厨师机机头 | 平均 |
| --- | --- | --- | --- | --- | --- | --- |
| LingBot-VA [8] | 63 | 60 | 70 | 35 | 48 | 55.2 |
| Xiaomi-Robotics-1 [41] | 17 | 16 | 82 | 6 | 35 | 31.2 |
| $\tau_{0}$-WM [42] | 15 | 32 | 63 | 12 | 23 | 29.0 |
| Fast-WAM [39] | 88 | 66 | 60 | 54 | 94 | 72.4 |
| Cosmos3-Nano [18] | 76 | 74 | 76 | 6 | 92 | 64.8 |
| Zeva | 78 | 86 | 84 | 44 | 92 | 76.8 |


<a id="zeva-b089"></a>

**Source:** p.5 · S4.SS1 · v2

**Original:**

IV-A Experimental Setup

**中文:**

IV-A 实验设置

<a id="zeva-b090"></a>

**Source:** p.5 · S4.SS1.SSS1 · v2

**Original:**

IV-A1 Episode and Attempt Protocol

**中文:**

IV-A1 任务实例与尝试协议

<a id="zeva-b091"></a>

**Source:** p.5 · S4.SS1.SSS1.p1.1 · v2

**Original:**

We use two evaluation units: episode and attempt. An episode corresponds to a single task instance defined by its initialization, including the scene layout, object poses, and the robot’s starting configuration. A randomized episode independently samples this initialization at the beginning of the episode. A fixed episode selects the initialization once and holds it unchanged across repeated attempts. An attempt is one continuous policy execution from the initial observation until termination or success. Before each new attempt in a fixed episode, the environment is restored to the same initial state.

**中文:**

我们使用两种评测单位：episode（任务实例）和 attempt（尝试）。一个任务实例由其初始化条件定义，包括场景布局、物体位姿和机器人初始配置。随机任务实例在开始时独立采样这些初始化条件。固定任务实例只选择一次初始化条件，在后续重复尝试中保持不变。一次尝试是策略从初始观测开始，持续执行到终止或成功的过程。在固定任务实例的每次新尝试之前，环境均恢复到相同初始状态。

<a id="zeva-b092"></a>

**Source:** p.5 · S4.SS1.SSS1.p2.1 · v2

**Original:**

The Brief Interaction Trace (BIT) is cleared at the beginning of every attempt, whereas the Persistent Interaction Memory (PIM) is retained across attempts within the same episode. Both memories are cleared before the next episode. An episode terminates immediately after the first successful attempt, and every compared method receives the same maximum retry budget.

**中文:**

BIT 在每次尝试开始时清空，PIM 则在同一任务实例的不同尝试之间保留。开始下一个任务实例之前，两种记忆都会清空。任务实例在首次成功后立即结束，所有比较方法获得相同的最大重试预算。

<a id="zeva-b093"></a>

**Source:** p.5 · S4.SS1.SSS2 · v2

**Original:**

IV-A2 Simulation Benchmark

**中文:**

IV-A2 仿真基准

<a id="zeva-b094"></a>

**Source:** p.5 · S4.SS1.SSS2.p1.1 · v2

**Original:**

RoboCasa365-Atomic5 (Atomic5) comprises five kitchen tasks: Turn On Electric Kettle, Close Toaster Oven Door, Turn On Microwave, Coffee Setup Mug, and Open Stand Mixer Head. Each task uses 50 randomized episodes evaluated twice; Table II reports the mean SR of the two runs. Zeva uses Cosmos3-Nano [18] in simulation.

**中文:**

RoboCasa365-Atomic5（Atomic5）包含五个厨房任务：打开电热水壶、关闭烤面包机炉门、打开微波炉、摆放咖啡杯，以及打开厨师机机头。每个任务使用 50 个随机初始化实例并评测两遍；表 II 报告这两次运行的平均成功率。仿真中的 Zeva 使用 Cosmos3-Nano [18]。

<a id="zeva-b095"></a>

**Source:** p.6 · S4.SS1.SSS3 · v2

**Original:**

IV-A3 Real-World Chemical Lab (ChemLab-Evo)

**中文:**

IV-A3 真实化学实验室（ChemLab-Evo）

<a id="zeva-b096"></a>

**Source:** p.6 · S4.SS1.SSS3.p1.1 · v2

**Original:**

ChemLab-Evo uses an ARX manipulator, a 14-DoF bimanual platform equipped with both wrist-mounted and first-person cameras (680 × 340 resolution) in an $80\,\mathrm{cm}\times 60\,\mathrm{cm}$ workspace. Its seven tasks span three levels of increasing compositional complexity. Level 1 (Atomic) evaluates Pick Up Test Tube, Place Beaker, and Pour Water. Level 2 (Short-sequence) composes skills through Titration and Prepare Salt Solution. Level 3 (Complex) evaluates long-horizon procedures through Balance Weighing and Extraction. As complexity increases, success shifts from one manipulation primitive to completing all stages in the prescribed order. The main benchmark and each ablation configuration use 20 independently randomized episodes per evaluated task. To enable deployment on edge devices (RTX 4090), Zeva uses Cosmos3-Edge [18] in real experiments.

**中文:**

ChemLab-Evo 使用 ARX 机械臂，这是一个 14 自由度双臂平台，配有腕部相机和第一人称相机，分辨率为 680 × 340，工作区域为 $80\,\mathrm{cm}\times60\,\mathrm{cm}$。七项任务分为三个等级，组合复杂度依次增加。等级 1（原子操作）包括拿起试管、放置烧杯和倒水。等级 2（短序列）通过滴定和配制盐溶液来组合技能。等级 3（复杂任务）以天平称量和萃取评估长时程流程。随着复杂度提高，成功的要求从完成一个操作原语，转变为按规定顺序完成全部阶段。主基准与每种消融配置，在每个被评估任务上均使用 20 个独立随机初始化实例。为支持在 RTX 4090 等边缘设备上部署，真实实验中的 Zeva 使用 Cosmos3-Edge [18]。

<a id="zeva-b097"></a>

**Source:** p.6 · S4.SS1.SSS4 · v2

**Original:**

IV-A4 Comparative Baselines

**中文:**

IV-A4 对比基线

<a id="zeva-b098"></a>

**Source:** p.6 · S4.SS1.SSS4.p1.1 · v2

**Original:**

On Atomic5, we compare Zeva with LingBot-VA [8], Xiaomi-Robotics-1 [41], $\tau_{0}$-WM [42], Fast-WAM [39], and Cosmos3-Nano [18]. For ChemLab-Evo, we additionally include $\pi_{0.5}$ [14]. All baselines are reproduced locally using the same task-specific training datasets, observation and action interfaces, and evaluation protocol as Zeva.

**中文:**

在 Atomic5 上，我们将 Zeva 与 LingBot-VA [8]、Xiaomi-Robotics-1 [41]、$\tau_{0}$-WM [42]、Fast-WAM [39] 和 Cosmos3-Nano [18] 比较。在 ChemLab-Evo 上，我们还纳入 $\pi_{0.5}$ [14]。所有基线均在本地复现，使用与 Zeva 相同的任务专用训练数据、观测与动作接口，以及评测协议。

<a id="zeva-b099"></a>

**Source:** p.6 · S4.SS2 · v2

**Original:**

IV-B Evaluation Metrics

**中文:**

IV-B 评测指标

<a id="zeva-b100"></a>

**Source:** p.6 · S4.SS2.p1.1 · v2

**Original:**

Benchmark Metrics. For both simulation and ChemLab-Evo, we report the task-level Success Rate (SR) and the macro-average SR across the evaluated tasks. Each SR is computed over 50 randomized episodes per simulation task and 20 randomized episodes per real-world task. Because binary success provides limited resolution for long-horizon tasks, we additionally report a normalized process Score. For a task with $M_{t}$ ordered stages, let $L_{i}$ be the length of the longest stage prefix completed in the prescribed order during episode $i$. The task-level Score is

**中文:**

基准指标。对于仿真和 ChemLab-Evo，我们报告各任务的成功率（SR），以及所评估任务之间的宏平均 SR。仿真每任务使用 50 个随机实例计算 SR，真实任务则使用 20 个。由于二元成功指标难以细致刻画长时程任务，我们还报告归一化过程分数 Score。对于包含 $M_t$ 个有序阶段的任务，令 $L_i$ 表示实例 $i$ 中按规定顺序完成的最长阶段前缀长度。任务级 Score 定义为：

<a id="zeva-b101"></a>

**Source:** p.6 · S4.Ex1 · v2

**Original:**

$$
\mathrm{Score}_{t}=\frac{100}{N}\sum_{i=1}^{N}\frac{L_{i}}{M_{t}},
$$

**中文:**

$$
\mathrm{Score}_{t}=\frac{100}{N}\sum_{i=1}^{N}\frac{L_{i}}{M_{t}},
$$

<a id="zeva-b102"></a>

**Source:** p.6 · S4.SS2.p1.2 · v2

**Original:**

where $N=20$ for ChemLab-Evo. An episode receives 100 only if all stages are completed, while a failed episode retains credit for the valid progress made before termination.

**中文:**

ChemLab-Evo 中 $N=20$。只有完成全部阶段的实例才能得到 100 分；失败实例仍可保留终止之前有效推进所获得的分数。

<a id="zeva-b103"></a>

**Source:** p.6 · S4.SS2.p2.1 · v2

**Original:**

Post-Deployment Scaling Metrics. To quantify how capability scales with accumulated interaction experience, let $y_{i,k}\in\{0,1\}$ denote the outcome of fixed episode $i$ at attempt $k$. We report the Cumulative Success Rate (CSR@$K$), the fraction of fixed episodes completed within an attempt budget $K$:

**中文:**

部署后扩展指标。为衡量能力如何随交互经验积累而变化，令 $y_{i,k}\in\{0,1\}$ 表示固定实例 $i$ 在第 $k$ 次尝试的结果。我们报告累计成功率（CSR@$K$），即在 $K$ 次尝试预算内完成的固定实例比例：

<a id="zeva-b104"></a>

**Source:** p.6 · S4.Ex2 · v2

**Original:**

$$
CSR@K=\frac{1}{N}\sum_{i=1}^{N}\mathbb{I}\!\left[\max_{1\leq k\leq K}y_{i,k}=1\right].
$$

**中文:**

$$
CSR@K=\frac{1}{N}\sum_{i=1}^{N}\mathbb{I}\!\left[\max_{1\leq k\leq K}y_{i,k}=1\right].
$$

<a id="zeva-b105"></a>

**Source:** p.6 · S4.SS3 · v2

**Original:**

IV-C Experiment Results

**中文:**

IV-C 实验结果

<a id="zeva-b106"></a>

**Source:** p.6 · S4.SS3.SSS1 · v2

**Original:**

IV-C1 Real-World Evaluation on ChemLab-Evo

**中文:**

IV-C1 ChemLab-Evo 真实评测

<a id="zeva-b107"></a>

**Source:** p.6 · S4.SS3.SSS1.p1.1 · v2

**Original:**

We further evaluate Zeva on the real-world ChemLab-Evo benchmark using an ARX manipulator. The SR block of Table I is organized by task complexity, from atomic manipulation primitives to multi-stage chemical procedures. Zeva achieves the best average success rate at every complexity level. Relative to the strongest baseline in each level, it improves the atomic, short-sequence, and complex averages by 6.6, 5.0, and 5.0 percentage points, respectively. Since terminal success alone obscures partial progress on the two long-horizon tasks, the process-score block on the right further compares their ordered stage completion. Zeva obtains Scores of 47.50 on Balance Weighing and 67.14 on Extraction, exceeding the strongest baseline for each task by 8.75 and 8.57 points, respectively. Its average Score of 57.32 improves over the best baseline average by 12.59 points.

**中文:**

我们还使用 ARX 机械臂，在真实 ChemLab-Evo 基准上评估 Zeva。表 I 的 SR 部分按任务复杂度排列，从原子操作原语到多阶段化学操作流程。Zeva 在每个复杂度等级上都取得最佳平均成功率。相较各等级最强的基线，原子操作、短序列和复杂任务的平均成功率分别提高 6.6、5.0 和 5.0 个百分点。仅看最终成功，会掩盖两个长时程任务中的部分进展，因此右侧的过程分数进一步比较按顺序完成阶段的情况。Zeva 在天平称量和萃取上分别获得 47.50 和 67.14 分，比各任务最强基线分别高 8.75 和 8.57 分。其平均 Score 为 57.32，比最佳基线的平均值高 12.59 分。

<a id="zeva-b108"></a>

**Source:** p.7 · S4.SS3.SSS2 · v2

**Original:**

IV-C2 Simulation Benchmark Results

**中文:**

IV-C2 仿真基准结果

<a id="zeva-b109"></a>

**Source:** p.7 · S4.SS3.SSS2.p1.1 · v2

**Original:**

As shown in Table II, Zeva achieves the highest average success rate of 76.8%, exceeding Fast-WAM by 4.4 percentage points.

**中文:**

如表 II 所示，Zeva 获得最高的平均成功率 76.8%，比 Fast-WAM 高 4.4 个百分点。

<a id="zeva-b110"></a>

**Source:** p.7 · S4.SS4 · v2

**Original:**

IV-D Ablation Studies

**中文:**

IV-D 消融实验

<a id="zeva-b111"></a>

**Source:** p.7 · S4.SS4.p1.1 · v2

**Original:**

We ablate the two interaction-memory timescales on five real-world ChemLab-Evo tasks: all three atomic tasks and both short-sequence tasks. Table III compares the full model with variants that remove the Brief Interaction Trace, the Persistent Interaction Memory, or both. We denote these components as BIT and PIM, respectively, and report the task-level SR over 20 randomized episodes for each configuration.

**中文:**

我们在 ChemLab-Evo 的五项真实任务上消融两种交互记忆时间尺度，任务包括全部三个原子操作和两个短序列操作。表 III 比较完整模型与去掉 BIT、去掉 PIM 或同时去掉两者的变体。这些组件分别记为 BIT 和 PIM；每种配置的任务级 SR 都在 20 个随机实例上计算。

<a id="zeva-b112"></a>

**Source:** p.7 · S4.SS4.p2.1 · v2

**Original:**

The full model performs best on all five tasks. Removing PIM reduces the SR by 10–20 percentage points, while removing BIT causes a larger decrease of 15–30 percentage points, with the largest drops on Pour Water and Titration. These controlled results support the complementary roles of cross-attempt memory and within-attempt context. Disabling both components yields the weakest result on every task.

**中文:**

完整模型在全部五项任务上都表现最好。去掉 PIM 后，SR 下降 10–20 个百分点；去掉 BIT 则下降更多，达到 15–30 个百分点，其中倒水和滴定的降幅最大。这些受控结果支持跨尝试记忆和尝试内上下文的互补作用。同时禁用两个组件时，每个任务都得到最弱结果。

<a id="zeva-b113"></a>

**Source:** p.7 · S4.T3 · v2

![Zeva Table 3 原表](../../web/public/papers/zeva/assets/table3.png)

**Original:**

TABLE III: Real-world ablation of BIT and PIM on five ChemLab-Evo tasks. Checkmarks indicate enabled components. Entries report task-level SR (%) over 20 randomized episodes; best results are in bold.

| BIT | PIM | Pick Up Test Tube | Place Beaker | Pour Water | Titration | Salt Solution |
| --- | --- | --- | --- | --- | --- | --- |
| $\checkmark$ | $\checkmark$ | 100 | 70 | 80 | 70 | 70 |
| — | $\checkmark$ | 80 | 50 | 50 | 40 | 55 |
| $\checkmark$ | — | 85 | 60 | 70 | 60 | 50 |
| — | — | 65 | 40 | 45 | 25 | 35 |


**中文:**

表 III：在 ChemLab-Evo 五项任务上，对 BIT 和 PIM 进行真实机器人消融。勾号表示启用对应组件。表中报告每种配置在 20 个随机实例上的任务成功率（%）；最佳结果以粗体标示。

| BIT | PIM | 拿起试管 | 放置烧杯 | 倒水 | 滴定 | 盐溶液 |
| --- | --- | --- | --- | --- | --- | --- |
| $\checkmark$ | $\checkmark$ | 100 | 70 | 80 | 70 | 70 |
| — | $\checkmark$ | 80 | 50 | 50 | 40 | 55 |
| $\checkmark$ | — | 85 | 60 | 70 | 60 | 50 |
| — | — | 65 | 40 | 45 | 25 | 35 |


<a id="zeva-b114"></a>

**Source:** p.7 · S4.SS5 · v2

**Original:**

IV-E Post-Deployment In-Context Scaling

**中文:**

IV-E 部署后上下文扩展

<a id="zeva-b115"></a>

**Source:** p.7 · S4.SS5.SSS1 · v2

**Original:**

IV-E1 Post-Deployment Capability Scaling

**中文:**

IV-E1 部署后能力扩展

<a id="zeva-b116"></a>

**Source:** p.7 · S4.SS5.SSS1.p1.1 · v2

**Original:**

We next examine whether Zeva improves its probability of task completion as interaction experience accumulates across repeated attempts. This analysis is conducted on fixed episodes selected separately from the randomized episodes used in the main benchmark tables. For Atomic5, the scaling subset contains 20 fixed episodes per task, yielding 100 equally weighted task–configuration pairs; it is distinct from the standard evaluation above, which uses 50 randomized episodes per task across a broader set of initial configurations. Figure 3 reports four milestones along the evolution trajectory, denoted Evolve 1–4. These labels index selected stages of evolution rather than consecutive attempt numbers. The pooled cumulative success rate rises from 26% at Evolve 1 to 45% at Evolve 2, reaches 70% at Evolve 3, and plateaus at 73% by Evolve 4.

**中文:**

接下来，我们检验交互经验随重复尝试积累时，Zeva 完成任务的概率是否提高。这项分析使用单独挑选的固定实例，不同于主基准表格中的随机实例。Atomic5 的扩展分析子集每任务含 20 个固定实例，共 100 个等权的任务—配置对；它与前面的标准评测不同，后者每任务使用覆盖更广初始配置的 50 个随机实例。图 3 报告演化轨迹中的四个里程碑，记为 Evolve 1–4。这些标签表示选定的演化阶段，而非连续尝试的编号。合并后的累计成功率从 Evolve 1 的 26% 升至 Evolve 2 的 45%，在 Evolve 3 达到 70%，并在 Evolve 4 达到 73% 后趋于平稳。

<a id="zeva-b117"></a>

**Source:** p.7 · S4.F3 · v2

![Zeva Figure 3 / 图3](../../web/public/papers/zeva/assets/fig3.png)

**Original:**

Fig. 3: Post-deployment capability scaling on RoboCasa365. Each of the five tasks contributes 20 randomized episodes, yielding 100 equally weighted task–seed pairs. Evolve 1–4 denote selected evolution milestones.

**中文:**

图 3：RoboCasa365 上的部署后能力扩展。五个任务各提供 20 个随机实例，共形成 100 个等权任务—种子对。Evolve 1–4 表示选定的演化里程碑。

<a id="zeva-b118"></a>

**Source:** p.7 · S4.SS5.SSS1.p2.1 · v2

**Original:**

On ChemLab-Evo, Figure 4 likewise uses separately selected fixed episodes and reports four evolution milestones for the three atomic tasks. The plotted fixed episodes are independent of the randomized episodes in Table I. Across these milestones, cumulative success increases monotonically from 65% to 100% for Pick Up Test Tube, from 25% to 70% for Place Beaker, and from 30% to 80% for Pour Water.

**中文:**

在 ChemLab-Evo 上，图 4 同样使用单独挑选的固定实例，报告三个原子任务的四个演化里程碑。图中的固定实例独立于表 I 的随机实例。在这些里程碑上，拿起试管的累计成功率从 65% 单调提高到 100%，放置烧杯从 25% 到 70%，倒水从 30% 到 80%。

<a id="zeva-b119"></a>

**Source:** p.7 · S4.F4 · v2

![Zeva Figure 4 / 图4](../../web/public/papers/zeva/assets/fig4.png)

**Original:**

Fig. 4: Post-deployment capability scaling on three ChemLab-Evo tasks using separately selected fixed episodes. Evolve 1–4 denote selected evolution milestones.

**中文:**

图 4：在单独挑选的固定实例上，评估 ChemLab-Evo 三个任务的部署后能力扩展。Evolve 1–4 表示选定的演化里程碑。

<a id="zeva-b120"></a>

**Source:** p.7 · S4.SS5.SSS2 · v2

**Original:**

IV-E2 One-Shot Warm-Up from a Human Demonstration

**中文:**

IV-E2 一次人类示范预热

<a id="zeva-b121"></a>

**Source:** p.7 · S4.SS5.SSS2.p1.1 · v2

**Original:**

We further present a one-shot memory warm-up case study on the Balance Weighing task. A human physically guides the ARX manipulator once to pick a calibration weight and place it on the balance; CTE encodes the resulting action–state-change trajectory to initialize PIM while the policy remains frozen. We compare the resulting Zeva execution with a baseline that uses the same frozen policy without memory warm-up. As shown in Figure 5, Zeva reproduces the demonstrated approach, grasp, transfer, and placement stages. Its end-effector trajectory reaches both the grasp and placement events, whereas the baseline deviates after approaching the calibration weights and does not complete a valid placement. This case illustrates that a single human experience can warm-start Zeva through its memory interface without gradient updates before autonomous interaction continues.

**中文:**

我们进一步展示天平称量任务中的一次示范记忆预热案例。人类手把手引导 ARX 机械臂拿起校准砝码并放到天平上；CTE 编码这段动作—状态变化轨迹，以初始化 PIM，策略始终冻结。我们将预热后的 Zeva 执行，与使用同一个冻结策略但不做记忆预热的基线比较。如图 5 所示，Zeva 复现了示范中的接近、抓取、搬运和放置阶段。其末端执行器轨迹同时到达抓取和放置事件；基线则在接近砝码后偏离，未完成有效放置。这个案例说明，在继续自主交互之前，一次人类经验就可以通过记忆接口为 Zeva 提供热启动，无需梯度更新。

<a id="zeva-b122"></a>

**Source:** p.8 · S4.F5 · v2

![Zeva Figure 5 / 图5](../../web/public/papers/zeva/assets/fig5.png)

**Original:**

Fig. 5: One-shot human warm-up for Balance Weighing. Rows show (a) the human-guided demonstration used to initialize PIM, (b) Zeva after one-shot memory warm-up, and (c) the baseline without memory warm-up. Frames in each row form a timeline ordered from left to right. The 3D plot compares the corresponding end-effector trajectories; stars and triangles denote grasp and placement events, respectively.

**中文:**

图 5：天平称量任务中的一次人类示范预热。各行分别为：（a）用于初始化 PIM 的人类引导示范；（b）一次记忆预热后的 Zeva；（c）没有记忆预热的基线。每行帧从左到右按时间排列。三维图比较相应的末端执行器轨迹；星号和三角形分别表示抓取与放置事件。

<a id="zeva-b123"></a>

**Source:** p.8 · S4.F6 · v2

![Zeva Figure 6 / 图6](../../web/public/papers/zeva/assets/fig6.png)

**Original:**

Fig. 6: One-shot human-demonstration warm-up on three atomic ChemLab-Evo tasks. Each evaluated fixed episode is paired with one task-matched human demonstration before autonomous self-evolution. Solid lines show self-evolution without warm-up, while dashed lines show human warm-up followed by self-evolution. Each panel uses its own y-axis range to keep within-task changes legible.

**中文:**

图 6：ChemLab-Evo 三个原子任务上的一次人类示范预热。在自主演化开始前，每个被评估的固定实例都配有一条匹配其任务的人类示范。实线表示不预热的自主演化，虚线表示先做人类预热、再自主演化。各子图采用不同的纵轴范围，以便看清任务内部的变化。

<a id="zeva-b124"></a>

**Source:** p.7 · S4.SS5.SSS2.p2.1 · v2

**Original:**

We further quantify this warm-up effect on the three atomic ChemLab-Evo tasks. For every evaluated fixed episode, the warm-up condition provides one task-matched human demonstration before autonomous self-evolution, while the comparison condition self-evolves without this initialization. As shown in Figure 6, human warm-up improves or matches SR at every evolution milestone. The gain reaches 20 percentage points on Place Beaker and 15 points on Pour Water; on Pick Up Test Tube, warm-up improves the early milestones before both conditions converge to 100%.

**中文:**

我们进一步在三个原子 ChemLab-Evo 任务上量化预热效果。对于每个被评估的固定实例，预热组先接收一条匹配任务的人类示范，再自主演化；对照组则不进行这一初始化，直接自主演化。如图 6 所示，人类预热在每个演化里程碑上的 SR 均不低于对照。放置烧杯的增益达到 20 个百分点，倒水达到 15 个百分点；拿起试管则在早期里程碑获益，最终两组都达到 100%。

<a id="zeva-b125"></a>

**Source:** p.8 · S4.SS6 · v2

**Original:**

IV-F Cross-Task Generalization of Causal Interaction Signals

**中文:**

IV-F 因果交互信号的跨任务泛化

<a id="zeva-b126"></a>

**Source:** p.8 · S4.SS6.SSS1 · v2

**Original:**

IV-F1 Cross-Task Transfer

**中文:**

IV-F1 跨任务迁移

<a id="zeva-b127"></a>

**Source:** p.8 · S4.SS6.SSS1.p1.1 · v2

**Original:**

We first test whether task-local causal interaction signals can be replaced by functionally similar signals retrieved from other tasks during policy execution. For each retrieval, we substitute the corresponding task-local interaction signal with its nearest cross-task match while keeping the policy frozen and all remaining inputs unchanged. As shown in Figure 7, SR changes from 100% to 95% on Pick Up Test Tube and remains 80% on Pour Water. In contrast, replacing the task-local signal with a randomly selected cross-task interaction signal reduces SR to 55% and 45%, respectively. Nearest cross-task retrieval therefore exceeds random replacement by 40 and 35 percentage points while preserving most or all of the original task performance in these two settings.

**中文:**

我们首先检验：策略执行时，任务内因果交互信号能否替换为从其他任务检索到、功能相近的信号。每次检索时，我们用最近的跨任务匹配替换相应任务内信号，保持策略冻结，其他输入也完全不变。如图 7 所示，拿起试管的 SR 从 100% 变为 95%，倒水则保持 80%。相比之下，用随机选取的跨任务信号替换，会将 SR 分别降至 55% 和 45%。因此，在这两种设置中，最近邻跨任务检索分别比随机替换高 40 和 35 个百分点，同时保留了原任务的大部分或全部性能。

<a id="zeva-b128"></a>

**Source:** p.8 · S4.F7 · v2

![Zeva Figure 7 / 图7](../../web/public/papers/zeva/assets/fig7.png)

**Original:**

Fig. 7: Quantitative replacement with cross-task causal interaction signals on ChemLab-Evo. Zeva uses the retrieved task-local interaction signal, Cross-task substitutes its nearest counterpart from another task, and Random uses a randomly selected interaction signal from the same cross-task pool. The frozen policy and all other inputs remain unchanged.

**中文:**

图 7：ChemLab-Evo 上跨任务因果交互信号替换的定量实验。Zeva 使用检索到的任务内信号，Cross-task 用其他任务中最近的对应信号替换，Random 则从同一个跨任务池中随机选择信号。冻结策略和所有其他输入均保持不变。

<a id="zeva-b129"></a>

**Source:** p.9 · S4.F8 · v2

![Zeva Figure 8 / 图8](../../web/public/papers/zeva/assets/fig8.png)

**Original:**

Fig. 8: Cross-task retrieval in the latent space of CTE causal interaction signals. Each block shows a left-to-right state transition. Blue outlines denote queries, and teal outlines denote their two nearest cross-task matches. Rows group transitions by physical effect despite changes in objects, viewpoints, and instructions.

**中文:**

图 8：在 CTE 因果交互信号的潜在空间中进行跨任务检索。每个小组从左到右展示一次状态转移。蓝色边框表示查询，青绿色边框表示两个最近的跨任务匹配。尽管物体、视角和指令不同，各行仍按物理效果分组。

<a id="zeva-b130"></a>

**Source:** p.8 · S4.SS6.SSS2 · v2

**Original:**

IV-F2 Cross-Task Retrieval

**中文:**

IV-F2 跨任务检索

<a id="zeva-b131"></a>

**Source:** p.8 · S4.SS6.SSS2.p1.1 · v2

**Original:**

We next probe whether the CTE causal interaction signal $e_{\tau}$ captures action-induced state changes beyond task-specific appearance. For each query transition, we retrieve nearest neighbors by cosine similarity between interaction signals from a diagnostic memory pool that contains only other tasks; this analysis does not alter the task-local memory protocol used for the quantitative evaluation. Figure 8 shows representative matches for three effects.

**中文:**

我们接着检验 CTE 因果交互信号 $e_{\tau}$ 是否能超越任务特有外观，捕捉动作引发的状态变化。对于每个查询转移，我们根据交互信号的余弦相似度，从只包含其他任务的诊断记忆池中检索近邻；这一分析不改变定量评测所使用的任务内记忆协议。图 8 展示三种效果的代表性匹配。

<a id="zeva-b132"></a>

**Source:** p.9 · S4.SS6.SSS2.p2.1 · v2

**Original:**

A pouring transition from Pour Water retrieves container-tilting transitions from Prepare Salt Solution and Extraction. Gripper closure around a test tube retrieves contact-establishment transitions involving different vessels, while lifting retrieves post-grasp upward motions across object categories. Thus, transitions with different objects, viewpoints, and task instructions are aligned by functionally equivalent physical effects, providing a mechanism for future cross-task memory reuse.

**中文:**

来自倒水任务的一次倾倒转移，检索到配制盐溶液和萃取中的容器倾斜转移。围绕试管闭合夹爪的动作，检索到涉及其他容器的接触建立转移；抬升动作则检索到不同物体类别中抓取后的向上运动。因此，物体、视角和任务指令不同的转移，可以按功能等价的物理效果对齐，为未来跨任务复用记忆提供一种机制。

<a id="zeva-b133"></a>

**Source:** p.9 · S4.SS7 · v2

**Original:**

IV-G Qualitative and Representation Analysis

**中文:**

IV-G 质性与表示分析

<a id="zeva-b134"></a>

**Source:** p.9 · S4.SS7.SSS1 · v2

**Original:**

IV-G1 Case-Wise Post-Deployment Evolution

**中文:**

IV-G1 逐案例的部署后演化

<a id="zeva-b135"></a>

**Source:** p.9 · S4.SS7.SSS1.p1.1 · v2

**Original:**

Figure 9 complements the aggregate scaling curves with case-wise evidence of how interaction memory changes later retries and the eventual successful execution. The four frames in each row are arranged chronologically, but they do not represent four distinct attempts.

**中文:**

图 9 用逐案例证据补充总体扩展曲线，展示交互记忆如何改变后续重试，并最终形成成功执行。每行的四帧按时间排列，但并不代表四次不同的尝试。

<a id="zeva-b136"></a>

**Source:** p.9 · S4.F9 · v2

![Zeva Figure 9 / 图9](../../web/public/papers/zeva/assets/fig9.png)

**Original:**

Fig. 9: Chronological post-deployment evolution on three ChemLab-Evo tasks. Red frames are terminal observations from distinct failed attempts. Green frames show the subsequent successful attempt; in (a) and (b), the two green frames are successive stages of the same continuous attempt.

**中文:**

图 9：ChemLab-Evo 三个任务中按时间顺序展示的部署后演化。红色帧来自不同失败尝试的终止观测。绿色帧展示后续成功尝试；在（a）和（b）中，两帧绿色画面是同一次连续尝试的相邻阶段。

<a id="zeva-b137"></a>

**Source:** p.9 · S4.SS7.SSS1.p2.1 · v2

**Original:**

Pick Up Test Tube. In the first two attempts, the gripper reaches the rack but does not establish a stable grasp. In the subsequent successful attempt, the third frame shows the corrected grasp, while the fourth shows the robot retracting with the tube during the same continuous execution. This progression is consistent with the cross-attempt use of the action–effect evidence retained in PIM.

**中文:**

拿起试管。前两次尝试中，夹爪到达试管架，却未形成稳定抓取。在随后成功的尝试里，第三帧展示纠正后的抓取，第四帧展示机器人带着试管撤回，两者属于同一次连续执行。这一过程与跨尝试使用 PIM 中动作—效果证据的解释一致。

<a id="zeva-b138"></a>

**Source:** p.9 · S4.SS7.SSS1.p3.1 · v2

**Original:**

Place Beaker. The first two attempts expose errors in wrist orientation and placement near the target region. The final two frames then show two stages of one successful attempt: Zeva first secures the beaker and subsequently places it at the target. This corrected execution illustrates the type of cross-attempt adaptation supported by the retained interaction evidence.

**中文:**

放置烧杯。前两次尝试暴露了腕部朝向及目标区域附近的放置误差。最后两帧展示同一次成功尝试的两个阶段：Zeva 先抓稳烧杯，再将其放到目标位置。这种纠正后的执行，展示了保留交互证据所支持的跨尝试适应形式。

<a id="zeva-b139"></a>

**Source:** p.9 · S4.SS7.SSS1.p4.1 · v2

**Original:**

Pour Water. This task additionally requires coordinated transport, rim alignment, and controlled rotation. Across the first three failed attempts, the observed behavior reveals remaining relative-pose and tilt errors. In the subsequent successful attempt, Zeva positions the tube over the beaker and executes the required pouring motion. This qualitative sequence is consistent with progressive correction from accumulated interaction evidence.

**中文:**

倒水。这个任务还需要协调搬运、杯口对齐和受控旋转。前三次失败尝试的行为，表明相对位姿和倾斜角度仍有误差。在随后成功的尝试中，Zeva 将试管移到烧杯上方，并执行所需倾倒动作。这一质性序列与根据累积交互证据逐步纠正的解释一致。

<a id="zeva-b140"></a>

**Source:** p.9 · S4.SS7.SSS2 · v2

**Original:**

IV-G2 CTE Representation Analysis

**中文:**

IV-G2 CTE 表示分析

<a id="zeva-b141"></a>

**Source:** p.9 · S4.SS7.SSS2.p1.1 · v2

**Original:**

We further use t-SNE to visualize the interaction embeddings learned by CTE across all seven ChemLab-Evo tasks. Figure 10 compares the full three-stream representation with a variant that removes the effect stream. Full CTE produces compact, task-specific clusters with clear separation, whereas removing the effect stream increases within-task dispersion and inter-task mixing. This comparison is consistent with observed state changes contributing to task-discriminative causal interaction memory.

**中文:**

我们进一步用 t-SNE 可视化 CTE 在 ChemLab-Evo 全部七项任务上学到的交互嵌入。图 10 比较完整三路表示与移除效果输入的变体。完整 CTE 形成紧凑、分离明显的任务簇；移除效果输入后，簇内分散程度和任务间混杂增加。这一比较与如下解释一致：观测到的状态变化有助于形成能够区分任务的因果交互记忆。

<a id="zeva-b142"></a>

**Source:** p.9 · S4.F10 · v2

![Zeva Figure 10 / 图10](../../web/public/papers/zeva/assets/fig10.png)

**Original:**

Fig. 10: t-SNE visualization of CTE interaction embeddings across seven ChemLab-Evo tasks. Full CTE forms compact clusters, whereas removing the effect stream increases dispersion and cross-task overlap.

**中文:**

图 10：CTE 在 ChemLab-Evo 七项任务上的交互嵌入 t-SNE 可视化。完整 CTE 形成紧凑的簇；移除效果输入后，分散程度和跨任务重叠增加。

## V 结论

<a id="zeva-b143"></a>

**Source:** p.10 · S5 · v2

**Original:**

V Conclusion

**中文:**

V 结论

<a id="zeva-b144"></a>

**Source:** p.10 · S5.p1.1 · v2

**Original:**

Zeva is the first framework to enable in-context learning of interaction causality from a robot’s own physical experience for generalizable embodied manipulation, while keeping the policy model frozen. Experiments in simulation and real-world manipulation demonstrate that Zeva achieves the best performance among the frontier VLA and WAM models. Moreover, its success rate consistently improves over repeated attempts as interaction experience accumulates.

**中文:**

Zeva 是首个保持策略模型冻结、从机器人自身物理经验中对交互因果关系进行上下文学习，以实现可泛化具身操作的框架。仿真和真实操作实验表明，Zeva 在所比较的前沿 VLA 与 WAM 中取得最佳性能。此外，随着交互经验积累，它的成功率在重复尝试中持续提高。

<a id="zeva-b145"></a>

**Source:** p.10 · S5.p2.1 · v2

**Original:**

A current limitation is that Zeva learns causality only from attempts generated for task execution, rather than actively collecting interactions for learning. Future work will therefore investigate causality-driven exploration, in which the robot purposefully selects informative rollouts to reduce uncertainty about physical interactions and acquire experience more efficiently.

**中文:**

目前的局限是，Zeva 只从为完成任务而进行的尝试中学习因果关系，并未主动收集有助于学习的交互。因此，后续工作将研究因果驱动的探索，让机器人有目的地选择信息丰富的轨迹，以降低对物理交互的不确定性，并更高效地获得经验。

## · 致谢

<a id="zeva-b146"></a>

**Source:** p.10 · Sx1 · v2

**Original:**

Acknowledgment

**中文:**

致谢

<a id="zeva-b147"></a>

**Source:** p.10 · Sx1.p1.1 · v2

**Original:**

We thank An Pan, Zexu Wang, Yi Tao, Zijian Wang, Shuhao Wu, Wenhui Gu, and Bowen Yang for their contributions on engineering and demos.

**中文:**

感谢 An Pan、Zexu Wang、Yi Tao、Zijian Wang、Shuhao Wu、Wenhui Gu 和 Bowen Yang 对工程实现及演示的贡献。

## · 参考文献

<a id="zeva-b148"></a>

**Source:** p.10 · bib · v2

**Original:**

References

**中文:**

参考文献

<a id="zeva-b149"></a>

**Source:** p.10 · bib.bib4 · v2

**Original:**

[1] M. J. Kim, K. Pertsch, S. Karamcheti, T. Xiao, A. Balakrishna, S. Nair, R. Rafailov, E. Foster, G. Lam, P. Sanketi, Q. Vuong, T. Kollar, B. Burchfiel, R. Tedrake, D. Sadigh, S. Levine, P. Liang, and C. Finn (2024) OpenVLA: an open-source vision-language-action model. In Proc. Conf. Robot Learning (CoRL),

**中文:**

[1] M. J. Kim, K. Pertsch, S. Karamcheti, T. Xiao, A. Balakrishna, S. Nair, R. Rafailov, E. Foster, G. Lam, P. Sanketi, Q. Vuong, T. Kollar, B. Burchfiel, R. Tedrake, D. Sadigh, S. Levine, P. Liang, and C. Finn (2024) OpenVLA: an open-source vision-language-action model. In Proc. Conf. Robot Learning (CoRL),

<a id="zeva-b150"></a>

**Source:** p.10 · bib.bib5 · v2

**Original:**

[2] K. Black, N. Brown, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2024) $\pi_{0}$: A vision-language-action flow model for general robot control. Note: arXiv preprint arXiv:2410.24164 External Links: 2410.24164

**中文:**

[2] K. Black, N. Brown, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2024) $\pi_{0}$: A vision-language-action flow model for general robot control. Note: arXiv preprint arXiv:2410.24164 External Links: 2410.24164

<a id="zeva-b151"></a>

**Source:** p.10 · bib.bib1 · v2

**Original:**

[3] A. Brohan, N. Brown, J. Carbajal, et al. (2022) RT-1: robotics transformer for real-world control at scale. Note: arXiv preprint arXiv:2212.06817 External Links: 2212.06817

**中文:**

[3] A. Brohan, N. Brown, J. Carbajal, et al. (2022) RT-1: robotics transformer for real-world control at scale. Note: arXiv preprint arXiv:2212.06817 External Links: 2212.06817

<a id="zeva-b152"></a>

**Source:** p.10 · bib.bib7 · v2

**Original:**

[4] A. Brohan, N. Brown, J. Carbajal, Y. Chebotar, X. Chen, K. Choromanski, T. Ding, D. Driess, A. Dubey, C. Finn, P. Florence, C. Fu, M. G. Arenas, K. Gopalakrishnan, K. Han, K. Hausman, A. Herzog, J. Hsu, B. Ichter, A. Irpan, N. Joshi, R. Julian, D. Kalashnikov, Y. Kuang, I. Leal, L. Lee, S. Levine, Y. Lu, H. Michalewski, I. Mordatch, K. Pertsch, K. Rao, K. Reymann, M. Ryoo, G. Salazar, P. Sanketi, P. Sermanet, J. Singh, A. Singh, R. Soricut, H. Tran, V. Vanhoucke, Q. Vuong, A. Wahid, S. Welker, P. Wohlhart, J. Wu, F. Xia, T. Xiao, P. Xu, S. Xu, T. Yu, and B. Zitkovich (2023) RT-2: vision-language-action models transfer web knowledge to robotic control. In Proc. Conf. Robot Learning (CoRL),

**中文:**

[4] A. Brohan, N. Brown, J. Carbajal, Y. Chebotar, X. Chen, K. Choromanski, T. Ding, D. Driess, A. Dubey, C. Finn, P. Florence, C. Fu, M. G. Arenas, K. Gopalakrishnan, K. Han, K. Hausman, A. Herzog, J. Hsu, B. Ichter, A. Irpan, N. Joshi, R. Julian, D. Kalashnikov, Y. Kuang, I. Leal, L. Lee, S. Levine, Y. Lu, H. Michalewski, I. Mordatch, K. Pertsch, K. Rao, K. Reymann, M. Ryoo, G. Salazar, P. Sanketi, P. Sermanet, J. Singh, A. Singh, R. Soricut, H. Tran, V. Vanhoucke, Q. Vuong, A. Wahid, S. Welker, P. Wohlhart, J. Wu, F. Xia, T. Xiao, P. Xu, S. Xu, T. Yu, and B. Zitkovich (2023) RT-2: vision-language-action models transfer web knowledge to robotic control. In Proc. Conf. Robot Learning (CoRL),

<a id="zeva-b153"></a>

**Source:** p.10 · bib.bib2 · v2

**Original:**

[5] Octo Model Team, D. Ghosh, H. Walke, K. Pertsch, K. Black, O. Mees, S. Dasari, J. Hejna, C. Finn, and S. Levine (2024) Octo: an open-source generalist robot policy. In Proc. Robotics: Science and Systems (RSS), External Links: 2405.12213

**中文:**

[5] Octo Model Team, D. Ghosh, H. Walke, K. Pertsch, K. Black, O. Mees, S. Dasari, J. Hejna, C. Finn, and S. Levine (2024) Octo: an open-source generalist robot policy. In Proc. Robotics: Science and Systems (RSS), External Links: 2405.12213

<a id="zeva-b154"></a>

**Source:** p.10 · bib.bib3 · v2

**Original:**

[6] C. Chi, Z. Xu, S. Feng, E. Cousineau, Y. Du, B. Burchfiel, R. Tedrake, and S. Song (2023) Diffusion policy: visuomotor policy learning via action diffusion. In Proc. Robotics: Science and Systems (RSS), External Links: 2303.04137

**中文:**

[6] C. Chi, Z. Xu, S. Feng, E. Cousineau, Y. Du, B. Burchfiel, R. Tedrake, and S. Song (2023) Diffusion policy: visuomotor policy learning via action diffusion. In Proc. Robotics: Science and Systems (RSS), External Links: 2303.04137

<a id="zeva-b155"></a>

**Source:** p.10 · bib.bib11 · v2

**Original:**

[7] M. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026) Cosmos policy: fine-tuning video models for visuomotor control and planning. Note: arXiv preprint arXiv:2601.16163 External Links: 2601.16163

**中文:**

[7] M. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026) Cosmos policy: fine-tuning video models for visuomotor control and planning. Note: arXiv preprint arXiv:2601.16163 External Links: 2601.16163

<a id="zeva-b156"></a>

**Source:** p.10 · bib.bib13 · v2

**Original:**

[8] L. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026) Causal world modeling for robot control. Note: arXiv preprint arXiv:2601.21998 External Links: 2601.21998

**中文:**

[8] L. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026) Causal world modeling for robot control. Note: arXiv preprint arXiv:2601.21998 External Links: 2601.21998

<a id="zeva-b157"></a>

**Source:** p.10 · bib.bib12 · v2

**Original:**

[9] C. Ye, Y. Ge, Y. Ge, Y. Shan, and M. Liu (2026) World action models are zero-shot policies. Note: arXiv preprint arXiv:2602.15922 External Links: 2602.15922

**中文:**

[9] C. Ye, Y. Ge, Y. Ge, Y. Shan, and M. Liu (2026) World action models are zero-shot policies. Note: arXiv preprint arXiv:2602.15922 External Links: 2602.15922

<a id="zeva-b158"></a>

**Source:** p.10 · bib.bib37 · v2

**Original:**

[10] Y. Jiang, Y. Chebotar, R. Zheng, F. Hu, Y. Ge, J. Wu, T. Dai, S. Reed, L. Fei-Fei, Y. Zhu, and L. Fan (2026) RoboTTT: context scaling for robot policies. Note: arXiv preprint arXiv:2607.15275 External Links: 2607.15275

**中文:**

[10] Y. Jiang, Y. Chebotar, R. Zheng, F. Hu, Y. Ge, J. Wu, T. Dai, S. Reed, L. Fei-Fei, Y. Zhu, and L. Fan (2026) RoboTTT: context scaling for robot policies. Note: arXiv preprint arXiv:2607.15275 External Links: 2607.15275

<a id="zeva-b159"></a>

**Source:** p.10 · bib.bib38 · v2

**Original:**

[11] Y. Feng, B. Han, J. Lyu, K. Liu, Y. Zheng, Y. Wan, W. Liu, S. Han, R. Li, Y. Zhang, F. Liu, X. Shi, L. Liu, Y. Wang, Z. Zhang, and H. Wang (2026) WAM-TTT: steering world-action models by watching human play at test time. Note: arXiv preprint arXiv:2607.06988 External Links: 2607.06988

**中文:**

[11] Y. Feng, B. Han, J. Lyu, K. Liu, Y. Zheng, Y. Wan, W. Liu, S. Han, R. Li, Y. Zhang, F. Liu, X. Shi, L. Liu, Y. Wang, Z. Zhang, and H. Wang (2026) WAM-TTT: steering world-action models by watching human play at test time. Note: arXiv preprint arXiv:2607.06988 External Links: 2607.06988

<a id="zeva-b160"></a>

**Source:** p.10 · bib.bib39 · v2

**Original:**

[12] Generalist Team (2026) GEN-1.5: embodied foundation models are one-shot learners. Note: Generalist AI Blog External Links: Link

**中文:**

[12] Generalist Team (2026) GEN-1.5: embodied foundation models are one-shot learners. Note: Generalist AI Blog External Links: Link

<a id="zeva-b161"></a>

**Source:** p.10 · bib.bib40 · v2

**Original:**

[13] Skild AI (2026) Introducing S1: in-context learning for robotics. Note: Skild AI Blog External Links: Link

**中文:**

[13] Skild AI (2026) Introducing S1: in-context learning for robotics. Note: Skild AI Blog External Links: Link

<a id="zeva-b162"></a>

**Source:** p.10 · bib.bib6 · v2

**Original:**

[14] Physical Intelligence, K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025) $\pi_{0.5}$: A vision-language-action model with open-world generalization. Note: arXiv preprint arXiv:2504.16054 External Links: 2504.16054

**中文:**

[14] Physical Intelligence, K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025) $\pi_{0.5}$: A vision-language-action model with open-world generalization. Note: arXiv preprint arXiv:2504.16054 External Links: 2504.16054

<a id="zeva-b163"></a>

**Source:** p.10 · bib.bib35 · v2

**Original:**

[15] Physical Intelligence et al. (2025) $\pi^{*}_{0.6}$: A VLA that learns from experience. Note: arXiv preprint arXiv:2511.14759 External Links: 2511.14759

**中文:**

[15] Physical Intelligence et al. (2025) $\pi^{*}_{0.6}$: A VLA that learns from experience. Note: arXiv preprint arXiv:2511.14759 External Links: 2511.14759

<a id="zeva-b164"></a>

**Source:** p.10 · bib.bib9 · v2

**Original:**

[16] H. Wu, Y. Jing, C. Cheang, G. Chen, J. Xu, X. Li, M. Liu, H. Li, and T. Kong (2024) Unleashing large-scale video generative pre-training for visual robot manipulation. In Proc. Int. Conf. Learning Representations (ICLR),

**中文:**

[16] H. Wu, Y. Jing, C. Cheang, G. Chen, J. Xu, X. Li, M. Liu, H. Li, and T. Kong (2024) Unleashing large-scale video generative pre-training for visual robot manipulation. In Proc. Int. Conf. Learning Representations (ICLR),

<a id="zeva-b165"></a>

**Source:** p.10 · bib.bib10 · v2

**Original:**

[17] C. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024) GR-2: a generative video-language-action model with web-scale knowledge for robot manipulation. Note: arXiv preprint arXiv:2410.06158 External Links: 2410.06158

**中文:**

[17] C. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024) GR-2: a generative video-language-action model with web-scale knowledge for robot manipulation. Note: arXiv preprint arXiv:2410.06158 External Links: 2410.06158

<a id="zeva-b166"></a>

**Source:** p.10 · bib.bib8 · v2

**Original:**

[18] NVIDIA (2026) Cosmos 3: omnimodal world models for physical ai. Note: https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf

**中文:**

[18] NVIDIA (2026) Cosmos 3: omnimodal world models for physical ai. Note: https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf

<a id="zeva-b167"></a>

**Source:** p.10 · bib.bib17 · v2

**Original:**

[19] T. Z. Zhao, V. Kumar, S. Levine, and C. Finn (2023) Learning fine-grained bimanual manipulation with low-cost hardware. In Proc. Robotics: Science and Systems (RSS), External Links: 2304.13705

**中文:**

[19] T. Z. Zhao, V. Kumar, S. Levine, and C. Finn (2023) Learning fine-grained bimanual manipulation with low-cost hardware. In Proc. Robotics: Science and Systems (RSS), External Links: 2304.13705

<a id="zeva-b168"></a>

**Source:** p.10 · bib.bib18 · v2

**Original:**

[20] S. Lee, Y. Wang, H. Etukuru, H. J. Kim, N. M. M. Shafiullah, and L. Pinto (2024) Behavior generation with latent actions. In Proc. Int. Conf. Machine Learning (ICML), External Links: 2403.03181

**中文:**

[20] S. Lee, Y. Wang, H. Etukuru, H. J. Kim, N. M. M. Shafiullah, and L. Pinto (2024) Behavior generation with latent actions. In Proc. Int. Conf. Machine Learning (ICML), External Links: 2403.03181

<a id="zeva-b169"></a>

**Source:** p.10 · bib.bib19 · v2

**Original:**

[21] K. Pertsch, K. Stachowicz, B. Ichter, D. Driess, S. Nair, Q. Vuong, O. Mees, C. Finn, and S. Levine (2025) FAST: efficient action tokenization for vision-language-action models. Note: arXiv preprint arXiv:2501.09747 External Links: 2501.09747

**中文:**

[21] K. Pertsch, K. Stachowicz, B. Ichter, D. Driess, S. Nair, Q. Vuong, O. Mees, C. Finn, and S. Levine (2025) FAST: efficient action tokenization for vision-language-action models. Note: arXiv preprint arXiv:2501.09747 External Links: 2501.09747

<a id="zeva-b170"></a>

**Source:** p.10 · bib.bib20 · v2

**Original:**

[22] S. Belkhale, T. Ding, T. Xiao, P. Sermanet, Q. Vuong, J. Tompson, Y. Chebotar, D. Dwibedi, and D. Sadigh (2024) RT-H: action hierarchies using language. In Proc. Robotics: Science and Systems (RSS), External Links: 2403.01823

**中文:**

[22] S. Belkhale, T. Ding, T. Xiao, P. Sermanet, Q. Vuong, J. Tompson, Y. Chebotar, D. Dwibedi, and D. Sadigh (2024) RT-H: action hierarchies using language. In Proc. Robotics: Science and Systems (RSS), External Links: 2403.01823

<a id="zeva-b171"></a>

**Source:** p.10 · bib.bib21 · v2

**Original:**

[23] R. Bonatti, S. Vemprala, S. Ma, F. Frujeri, S. Chen, and A. Kapoor (2022) PACT: perception-action causal transformer for autoregressive robotics pre-training. Note: arXiv preprint arXiv:2209.11133 External Links: 2209.11133

**中文:**

[23] R. Bonatti, S. Vemprala, S. Ma, F. Frujeri, S. Chen, and A. Kapoor (2022) PACT: perception-action causal transformer for autoregressive robotics pre-training. Note: arXiv preprint arXiv:2209.11133 External Links: 2209.11133

<a id="zeva-b172"></a>

**Source:** p.10 · bib.bib22 · v2

**Original:**

[24] Y. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026) Action-effect memory pretraining for robot manipulation. Note: arXiv preprint arXiv:2606.12499 External Links: 2606.12499

**中文:**

[24] Y. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026) Action-effect memory pretraining for robot manipulation. Note: arXiv preprint arXiv:2606.12499 External Links: 2606.12499

<a id="zeva-b173"></a>

**Source:** p.10 · bib.bib30 · v2

**Original:**

[25] X. Ding, J. Wei, Y. Yang, S. Jiang, Q. Zhang, H. Wu, F. Jia, L. Mi, Y. Yan, W. Wang, et al. (2025) Adanav: adaptive reasoning with uncertainty for vision-language navigation. arXiv preprint arXiv:2509.24387.

**中文:**

[25] X. Ding, J. Wei, Y. Yang, S. Jiang, Q. Zhang, H. Wu, F. Jia, L. Mi, Y. Yan, W. Wang, et al. (2025) Adanav: adaptive reasoning with uncertainty for vision-language navigation. arXiv preprint arXiv:2509.24387.

<a id="zeva-b174"></a>

**Source:** p.10 · bib.bib32 · v2

**Original:**

[26] X. Ding, X. Wang, Y. Yang, H. Wu, S. Jiang, Q. Zhang, L. Mi, H. Zhu, K. Li, Y. Liu, et al. (2026) MemCompiler: compile, don’t inject–state-conditioned memory for embodied agents. arXiv preprint arXiv:2605.07594.

**中文:**

[26] X. Ding, X. Wang, Y. Yang, H. Wu, S. Jiang, Q. Zhang, L. Mi, H. Zhu, K. Li, Y. Liu, et al. (2026) MemCompiler: compile, don’t inject–state-conditioned memory for embodied agents. arXiv preprint arXiv:2605.07594.

<a id="zeva-b175"></a>

**Source:** p.10 · bib.bib33 · v2

**Original:**

[27] X. Li, H. Tang, X. Ding, W. Wang, T. Cao, and Y. Liu (2026) OxyGen: unified kv cache management for vla inference under multi-task parallelism. arXiv preprint arXiv:2603.14371.

**中文:**

[27] X. Li, H. Tang, X. Ding, W. Wang, T. Cao, and Y. Liu (2026) OxyGen: unified kv cache management for vla inference under multi-task parallelism. arXiv preprint arXiv:2603.14371.

<a id="zeva-b176"></a>

**Source:** p.10 · bib.bib31 · v2

**Original:**

[28] R. Ju, X. Wang, X. Ding, Y. Yang, H. Wu, S. Jiang, Q. Zhang, H. Wen, X. Li, W. Wang, et al. (2026) EmbodiSkill: skill-aware reflection for self-evolving embodied agents. arXiv preprint arXiv:2605.10332.

**中文:**

[28] R. Ju, X. Wang, X. Ding, Y. Yang, H. Wu, S. Jiang, Q. Zhang, H. Wen, X. Li, W. Wang, et al. (2026) EmbodiSkill: skill-aware reflection for self-evolving embodied agents. arXiv preprint arXiv:2605.10332.

<a id="zeva-b177"></a>

**Source:** p.10 · bib.bib24 · v2

**Original:**

[29] Z. Tang, H. Liu, X. Chang, C. Wu, D. Huo, Y. Yang, B. Liu, Z. Cai, F. Xiong, M. Xu, J. Luo, D. Ma, Z. Ma, and G. Pan (2026) ALAM: algebraically consistent latent transitions for vision-language-action models. Note: arXiv preprint arXiv:2605.10819 External Links: 2605.10819

**中文:**

[29] Z. Tang, H. Liu, X. Chang, C. Wu, D. Huo, Y. Yang, B. Liu, Z. Cai, F. Xiong, M. Xu, J. Luo, D. Ma, Z. Ma, and G. Pan (2026) ALAM: algebraically consistent latent transitions for vision-language-action models. Note: arXiv preprint arXiv:2605.10819 External Links: 2605.10819

<a id="zeva-b178"></a>

**Source:** p.10 · bib.bib25 · v2

**Original:**

[30] S. Ye, J. Jang, B. Jeon, S. Joo, J. Yang, B. Peng, A. Mandlekar, R. Tan, Y. Chao, B. Y. Lin, L. Liden, K. Lee, J. Gao, L. Zettlemoyer, D. Fox, and M. Seo (2025) Latent action pretraining from videos. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2410.11758

**中文:**

[30] S. Ye, J. Jang, B. Jeon, S. Joo, J. Yang, B. Peng, A. Mandlekar, R. Tan, Y. Chao, B. Y. Lin, L. Liden, K. Lee, J. Gao, L. Zettlemoyer, D. Fox, and M. Seo (2025) Latent action pretraining from videos. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2410.11758

<a id="zeva-b179"></a>

**Source:** p.10 · bib.bib23 · v2

**Original:**

[31] B. Hu, Z. Li, R. Shao, J. Chen, A. H. Liu, W. Zheng, and L. Nie (2026) From abstraction to instantiation: learning behavioral representation for vision-language-action model. In Proc. Int. Conf. Machine Learning (ICML), External Links: 2605.22671

**中文:**

[31] B. Hu, Z. Li, R. Shao, J. Chen, A. H. Liu, W. Zheng, and L. Nie (2026) From abstraction to instantiation: learning behavioral representation for vision-language-action model. In Proc. Int. Conf. Machine Learning (ICML), External Links: 2605.22671

<a id="zeva-b180"></a>

**Source:** p.11 · bib.bib26 · v2

**Original:**

[32] Q. Bu, Y. Yang, J. Cai, S. Gao, G. Ren, M. Yao, P. Luo, and H. Li (2025) UniVLA: learning to act anywhere with task-centric latent actions. Note: arXiv preprint arXiv:2505.06111 External Links: 2505.06111

**中文:**

[32] Q. Bu, Y. Yang, J. Cai, S. Gao, G. Ren, M. Yao, P. Luo, and H. Li (2025) UniVLA: learning to act anywhere with task-centric latent actions. Note: arXiv preprint arXiv:2505.06111 External Links: 2505.06111

<a id="zeva-b181"></a>

**Source:** p.11 · bib.bib27 · v2

**Original:**

[33] H. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2026) MemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2508.19236

**中文:**

[33] H. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2026) MemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2508.19236

<a id="zeva-b182"></a>

**Source:** p.11 · bib.bib28 · v2

**Original:**

[34] M. Torne, K. Pertsch, H. Walke, K. Vedder, S. Nair, B. Ichter, A. Z. Ren, H. Wang, J. Tang, K. Stachowicz, K. Dhabalia, M. Equi, Q. Vuong, J. T. Springenberg, S. Levine, C. Finn, and D. Driess (2026) MEM: multi-scale embodied memory for vision language action models. Note: arXiv preprint arXiv:2603.03596 External Links: 2603.03596

**中文:**

[34] M. Torne, K. Pertsch, H. Walke, K. Vedder, S. Nair, B. Ichter, A. Z. Ren, H. Wang, J. Tang, K. Stachowicz, K. Dhabalia, M. Equi, Q. Vuong, J. T. Springenberg, S. Levine, C. Finn, and D. Driess (2026) MEM: multi-scale embodied memory for vision language action models. Note: arXiv preprint arXiv:2603.03596 External Links: 2603.03596

<a id="zeva-b183"></a>

**Source:** p.11 · bib.bib29 · v2

**Original:**

[35] K. Wang, Z. Gu, Y. Chen, Y. Xu, Q. Ma, J. Yang, Z. Li, Y. Huang, L. Wang, and P. Su (2026) DIM-WAM: world-action modeling with diverse historical event memory. Note: arXiv preprint arXiv:2606.27677 External Links: 2606.27677

**中文:**

[35] K. Wang, Z. Gu, Y. Chen, Y. Xu, Q. Ma, J. Yang, Z. Li, Y. Huang, L. Wang, and P. Su (2026) DIM-WAM: world-action modeling with diverse historical event memory. Note: arXiv preprint arXiv:2606.27677 External Links: 2606.27677

<a id="zeva-b184"></a>

**Source:** p.11 · bib.bib34 · v2

**Original:**

[36] S. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026) MemoryWAM: efficient world action modeling with persistent memory. Note: arXiv preprint arXiv:2606.20562 External Links: 2606.20562

**中文:**

[36] S. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026) MemoryWAM: efficient world action modeling with persistent memory. Note: arXiv preprint arXiv:2606.20562 External Links: 2606.20562

<a id="zeva-b185"></a>

**Source:** p.11 · bib.bib36 · v2

**Original:**

[37] G. Lu, W. Guo, C. Zhang, Y. Zhou, H. Jiang, Z. Gao, Y. Tang, and Z. Wang (2025) VLA-RL: towards masterful and general robotic manipulation with scalable reinforcement learning. Note: arXiv preprint arXiv:2505.18719 External Links: 2505.18719

**中文:**

[37] G. Lu, W. Guo, C. Zhang, Y. Zhou, H. Jiang, Z. Gao, Y. Tang, and Z. Wang (2025) VLA-RL: towards masterful and general robotic manipulation with scalable reinforcement learning. Note: arXiv preprint arXiv:2505.18719 External Links: 2505.18719

<a id="zeva-b186"></a>

**Source:** p.11 · bib.bib42 · v2

**Original:**

[38] X. Ding, L. Mi, M. Huang, Z. Wang, C. Zhang, Z. Hao, F. Chen, X. Li, Y. Zheng, Y. Guo, et al. (2026) Zetta $\zeta$: an efficient closed-loop embodied harness for self-evolving physical intelligence. arXiv preprint arXiv:2608.16590.

**中文:**

[38] X. Ding, L. Mi, M. Huang, Z. Wang, C. Zhang, Z. Hao, F. Chen, X. Li, Y. Zheng, Y. Guo, et al. (2026) Zetta $\zeta$: an efficient closed-loop embodied harness for self-evolving physical intelligence. arXiv preprint arXiv:2608.16590.

<a id="zeva-b187"></a>

**Source:** p.11 · bib.bib14 · v2

**Original:**

[39] T. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026) Fast-WAM: do world action models need test-time future imagination?. Note: arXiv preprint arXiv:2603.16666 External Links: 2603.16666

**中文:**

[39] T. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026) Fast-WAM: do world action models need test-time future imagination?. Note: arXiv preprint arXiv:2603.16666 External Links: 2603.16666

<a id="zeva-b188"></a>

**Source:** p.11 · bib.bib41 · v2

**Original:**

[40] S. Nasiriany, S. Nasiriany, A. Maddukuri, and Y. Zhu (2026) RoboCasa365: a large-scale simulation framework for training and benchmarking generalist robots. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2603.04356

**中文:**

[40] S. Nasiriany, S. Nasiriany, A. Maddukuri, and Y. Zhu (2026) RoboCasa365: a large-scale simulation framework for training and benchmarking generalist robots. In Proc. Int. Conf. Learning Representations (ICLR), External Links: 2603.04356

<a id="zeva-b189"></a>

**Source:** p.11 · bib.bib16 · v2

**Original:**

[41] Xiaomi Robotics Team, J. Guo, P. Jin, J. Li, P. Li, Y. Li, F. Liu, W. Peng, O. Qin, Y. Su, N. Sun, Q. Sun, R. Suo, H. Wang, Y. Wang, R. Wu, C. Xia, L. Zhang, J. Zhao, G. Chen, W. Chen, X. He, B. Li, Q. Li, Z. Li, H. Qu, W. Song, D. Xiang, Y. Xie, P. Xu, H. Ye, W. Ye, H. Zhao, and Q. Zhou (2026) Xiaomi-Robotics-1: scaling vision-language-action models with over 100k hours of real-world trajectories. Note: arXiv preprint arXiv:2607.15330 External Links: 2607.15330

**中文:**

[41] Xiaomi Robotics Team, J. Guo, P. Jin, J. Li, P. Li, Y. Li, F. Liu, W. Peng, O. Qin, Y. Su, N. Sun, Q. Sun, R. Suo, H. Wang, Y. Wang, R. Wu, C. Xia, L. Zhang, J. Zhao, G. Chen, W. Chen, X. He, B. Li, Q. Li, Z. Li, H. Qu, W. Song, D. Xiang, Y. Xie, P. Xu, H. Ye, W. Ye, H. Zhao, and Q. Zhou (2026) Xiaomi-Robotics-1: scaling vision-language-action models with over 100k hours of real-world trajectories. Note: arXiv preprint arXiv:2607.15330 External Links: 2607.15330

<a id="zeva-b190"></a>

**Source:** p.11 · bib.bib15 · v2

**Original:**

[42] P. Zhou, S. Chen, D. Chen, J. Wang, R. Jin, B. Zhu, Y. Pan, S. Gu, K. Wang, S. Nan, X. Qiu, C. Qiu, P. Yang, Y. Cai, J. Gao, Y. Li, Y. Fu, X. Yue, Z. Chen, and J. Luo (2026) $\tau_{0}$-WM: a unified video-action world model for robotic manipulation. Note: arXiv preprint arXiv:2606.01027 External Links: 2606.01027

**中文:**

[42] P. Zhou, S. Chen, D. Chen, J. Wang, R. Jin, B. Zhu, Y. Pan, S. Gu, K. Wang, S. Nan, X. Qiu, C. Qiu, P. Yang, Y. Cai, J. Gao, Y. Li, Y. Fu, X. Yue, Z. Chen, and J. Luo (2026) $\tau_{0}$-WM: a unified video-action world model for robotic manipulation. Note: arXiv preprint arXiv:2606.01027 External Links: 2606.01027

## 术语表

|术语|中文|
|---|---|
|ICCL|上下文因果学习|
|CTE|因果转移编码器|
|BIT|短时交互轨迹|
|PIM|持久交互记忆|
|episode|任务实例|
|attempt|尝试|
