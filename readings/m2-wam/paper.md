# M²-WAM · 全文中英对照

来源：[arXiv 2611.33710v1](https://arxiv.org/abs/2611.33710v1)，Xiaopeng Zhang 等，2026。许可：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。Paper Atlas 制作中文翻译、重排表格/公式，并从 PDF 裁取图 1；图 2–19 来自官方 HTML。作者未参与或背书本解读。参考文献保留原文。

### m2-wam-b001 · None

M2-WAM: Efficient Hierarchical Memory Across Modalities and Timescales for World-Action Models

M²-WAM：面向世界—动作模型的高效跨模态、跨时间尺度分层记忆

### m2-wam-b002 · abstract1

Abstract

摘要

### m2-wam-b003 · abstract1.1

Long-horizon robotic manipulation requires historical context, yet retaining extensive visual histories incurs growing storage and retrieval costs, while aggressive compression risks losing fine-grained information needed for subsequent decisions.
Moreover, executed action histories capture intermediate behaviors that sparse visual observations may miss.
Preserving this complementary context efficiently calls for modality-specific memory mechanisms that balance recent detail with long-term retention.
To this end, we introduce **M2-WAM**, a world-action model equipped with hierarchical visual and interaction memories.
M2-WAM preserves recent visual observations in dense short-term memory while consolidating entries evicted from this window into fixed-size associative long-term memory through gated delta updates.
Within the same short- and long-term hierarchy, interaction memory encodes executed action prefixes into compact temporal representations, complementing visual observations with behavioral context.
These complementary memories are integrated into world-action modeling through layer-wise retrieval, enabling memory-augmented action generation with a bounded online memory footprint independent of episode length.
On the memory-dependent simulation benchmarks MIKASA-Robo and RMBench, M2-WAM achieves +53.2% and +61.2% absolute improvements in average success rates over Fast-WAM, respectively.
These gains extend to real-world manipulation, where M2-WAM achieves a +29.3% absolute improvement over LingBot-VA in average success across three tasks.
These results suggest that M2-WAM offers a promising approach to efficient memory-augmented world-action modeling.

长时程机器人操作需要历史信息，但保留大量视觉历史会不断增加存储和检索开销，过度压缩又可能丢掉后续决策所需的细节。此外，已经执行的动作能够记录稀疏视觉观测可能漏掉的中间行为。要高效保留这些互补信息，就需要针对不同模态设计记忆机制，在近期细节与长期保留之间取得平衡。为此，我们提出 **M²-WAM**，一种配备分层视觉记忆和交互记忆的世界—动作模型。M²-WAM 用稠密短期记忆保留近期视觉观测，并通过带门控的增量更新，将离开短期窗口的条目汇入固定大小的关联式长期记忆。交互记忆采用同样的短期—长期层次，把已经执行的动作前缀编码成紧凑的时间表示，为视觉观测补充行为信息。这些互补记忆通过逐层检索接入世界—动作建模，使动作生成能够利用历史，同时将在线记忆占用限制在与回合长度无关的固定范围内。在依赖记忆的仿真基准 MIKASA-Robo 和 RMBench 上，M²-WAM 的平均成功率分别比 Fast-WAM 提高 53.2 和 61.2 个百分点。这一收益也延伸到真实机器人操作：在三个任务上，M²-WAM 的平均成功率比 LingBot-VA 提高 29.3 个百分点。这些结果说明，M²-WAM 为高效的记忆增强世界—动作建模提供了一条有潜力的路线。

### m2-wam-fig1 · PDF p.1 Figure 1

![原图](../../web/public/papers/m2-wam/assets/fig1.png)

Figure 1. Motivation and overview of M²-WAM. (a) Memoryless WAMs lack historical context. (b) Full-history memory incurs growing storage and retrieval costs. (c) M²-WAM organizes visual and interaction histories into short-term memory (STM) and fixed-size associative long-term memory (LTM), enabling persistent history conditioning with bounded online memory costs.

图 1：M²-WAM 的动机与总览。(a) 无记忆 WAM 缺少历史上下文。(b) 完整历史记忆的存储与检索开销不断增加。(c) M²-WAM 将视觉与交互历史组织为短期记忆和固定大小的关联式长期记忆，以有界在线记忆成本持续利用历史条件。

### m2-wam-b004 · S1

1 Introduction

1 引言

### m2-wam-b005 · S1.p1.1

Long-horizon robotic manipulation often requires reasoning beyond the current observation [52, 38, 22]. For example, in a shell game task, a robot must track a target object as it is occluded and moved beneath visually identical cups, relying on historical observations to identify its location [10, 13]. Such tasks are inherently non-Markovian with respect to instantaneous observations, requiring policies to reason over past observations and interactions [17]. Recent world-action models (WAMs) have demonstrated promising capabilities by jointly modeling visual dynamics and robot actions [42, 19, 44]. However, many WAMs still rely on current observations or limited contexts, making it difficult to exploit information from earlier stages of execution.

长时程机器人操作常常需要利用当前观测之外的信息进行推理 [52, 38, 22]。例如，在猜杯任务中，目标物体被外观相同的杯子遮住并移动后，机器人必须根据先前观测跟踪它，才能判断其位置 [10, 13]。仅看瞬时观测，这类任务并不满足马尔可夫性；策略需要结合过去的观测和交互进行推理 [17]。近期世界—动作模型（WAM）通过联合建模视觉动态与机器人动作，表现出值得期待的能力 [42, 19, 44]。但许多 WAM 仍只依赖当前观测或有限上下文，难以利用执行早期的信息。

### m2-wam-b006 · S1.p2.1

Historical context must support ongoing decisions while preserving
information from earlier task stages. Recent observations provide
spatial detail, whereas earlier observations may
contain cues that remain relevant after they leave view.
As shown in Figure (a,b), a memoryless WAM lacks
access to earlier observations, whereas retaining full visual history
incurs storage and retrieval costs that grow with episode length.
A sliding window preserves recent detail but discards older observations
[37, 39].
Alternatively, compact or recurrent memories reduce storage costs,
but compression can limit access to fine-grained historical information
[40, 49].
We argue for allocating memory capacity across timescales:
retaining recent observations explicitly and consolidating older
entries into a compact, persistent state. This design preserves
recent detail without compressing all observations and
extends historical coverage beyond a fixed window, drawing inspiration
from short- and long-term memory [1] and
complementary learning systems [26].

历史上下文既要支撑当前决策，也要保留任务早期的信息。近期观测提供空间细节，更早的观测则可能包含一些在离开视野后仍然有用的线索。如图 (a,b) 所示，无记忆 WAM 无法访问早期观测，而保留完整视觉历史又会让存储和检索成本随回合长度增长。滑动窗口可以保留近期细节，却会丢弃更早的观测 [37, 39]。另一种做法是用紧凑记忆或循环记忆降低存储成本，但压缩会限制对历史细节的访问 [40, 49]。我们主张跨时间尺度分配记忆容量：近期观测显式保留，较早条目则汇入紧凑且持续保留的状态。这一设计借鉴短期与长期记忆 [1] 以及互补学习系统 [26]，既不必压缩所有观测，又能保留近期细节，并让历史覆盖范围超出固定窗口。

### m2-wam-b007 · S1.p3.1

However, retaining history across timescales is only part of the
challenge: memory must also capture complementary information
from observations and executed actions. Visual observations
describe scene configurations and changes, but may omit behavior
between sampled frames.
Denser sampling increases visual encoding and storage costs
for the same duration.
Executed action prefixes complement these observations by
recording the intervening actions, providing compact, temporally
denser behavioral context
[53, 50, 27].
This motivates modality-aware memory that preserves
both scene observations and executed actions.
We therefore adopt visual and interaction memories that preserve
spatial details and temporal action patterns, respectively,
within a common short- and long-term hierarchy.

然而，跨时间尺度保留历史只是挑战的一部分：记忆还必须包含观测和已执行动作提供的互补信息。视觉观测描述场景构型及其变化，但可能漏掉采样帧之间的行为。在相同持续时间内，更密集地采样会增加视觉编码和存储开销。已经执行的动作前缀能够记录帧间动作，为视觉观测补充紧凑、时间上更密集的行为信息 [53, 50, 27]。因此，记忆需要考虑模态差异，同时保留场景观测与执行动作。我们据此使用视觉记忆和交互记忆，在共同的短期—长期层次下，分别保留空间细节与动作随时间变化的模式。

### m2-wam-b008 · S1.p4.1

Building on these considerations, we propose **M2-WAM**, which augments a mixture-of-transformers (MoT) architecture with complementary visual and interaction memories across timescales, as illustrated in Figure (c). The visual memory preserves an initial observation anchor and recent observations as dense spatial key-value (KV) representations, while consolidating older information into fixed-size, layer-wise associative states through gated delta updates [41, 14]. To accommodate robot image sequences, we apply temporal decay once per observation according to elapsed time, rather than repeatedly across its spatial tokens. We further replace channel-wise erasure with a scalar erase gate per token and head to improve numerical stability. In parallel, the interaction memory encodes executed action prefixes into compact temporal representations and maintains a shared associative state. These memories are integrated into world-action modeling through layer-wise, query-conditioned retrieval. By combining bounded short-term memories with fixed-size associative states, M2-WAM enables persistent history conditioning with online memory storage and retrieval costs independent of episode length.

基于上述考虑，我们提出 **M²-WAM**：在混合 Transformer（MoT）架构中加入跨时间尺度、相互补充的视觉与交互记忆，如图 (c) 所示。视觉记忆将初始观测锚点和近期观测保留为稠密的空间键值（KV）表示，并通过带门控的增量更新，把较早信息汇入固定大小、逐层独立的关联状态 [41, 14]。为了适配机器人图像序列，我们按经过的时间对每次观测施加一次时间衰减，而不是对该观测内的每个空间 token 重复衰减。我们还将逐通道擦除改成每个 token、每个注意力头共享一个标量擦除门，以提高数值稳定性。与此同时，交互记忆把已执行动作前缀编码成紧凑的时间表示，并维护一个共享的关联状态。这些记忆通过逐层、由查询决定的检索接入世界—动作建模。有界短期记忆与固定大小关联状态相结合，使 M²-WAM 能够持续利用历史，并让在线记忆存储与检索成本不随回合长度增长。

### m2-wam-b009 · S1.p5.1

Our main contributions are as follows:
1) We propose M2-WAM, a world-action model equipped with modality-specialized hierarchical memory that jointly preserves visual observations and executed interactions across short and long timescales.
2) We develop modality-specific memory representations and associative consolidation mechanisms, together with complementary retrieval pathways that incorporate historical information into world-action computation with bounded online memory and retrieval costs.
3) We conduct extensive experiments on MIKASA-Robo
[10], RMBench [9],
RoboTwin 2.0 [8], and three real-world tasks,
complemented by ablation studies and qualitative and quantitative
analyses. Results demonstrate improved performance on memory-dependent
tasks with bounded online memory and retrieval costs,
supporting the effectiveness and efficiency of our method.

主要贡献如下：
1）提出 M²-WAM，通过按模态专门设计的分层记忆，在短、长两个时间尺度上共同保留视觉观测和已执行交互。
2）设计模态专属的记忆表示、关联式整合机制及互补检索路径，在有界在线记忆与检索成本下，将历史信息纳入世界—动作计算。
3）在 MIKASA-Robo [10]、RMBench [9]、RoboTwin 2.0 [8] 和三个真实任务上开展广泛实验，并补充消融、定性和定量分析。结果表明，该方法在限制在线记忆与检索开销的同时，提高了记忆依赖任务的表现，支持其有效性与效率。

### m2-wam-b010 · S1.F2

![原图](../../web/public/papers/m2-wam/assets/fig2.png)

Figure 2: **Overview of the M2-WAM architecture.
(a) Video and action diffusion transformers form a mixture-of-transformers backbone; future-video prediction is training-only.
(b) Action features retrieve visual memory within MoT attention and interaction memory (IM) through a reader. Both combine short-term memory (STM) attention with associative long-term memory (LTM) readouts.
(c) Modality-specific writers consolidate evicted visual key-value entries and executed prefixes into fixed-size LTM states using a common gated delta update rule.
Blue and orange indicate visual and interaction memory, respectively.
Some normalization and scaling operations are omitted.**

图 2：**M²-WAM 架构总览。
(a) 视频和动作扩散 Transformer 组成 MoT 主干；未来视频预测只用于训练。
(b) 动作特征在 MoT 注意力中检索视觉记忆，并通过读取器检索交互记忆（IM）。两者都结合短期记忆（STM）注意力与关联式长期记忆（LTM）读出。
(c) 模态专属写入器采用相同的门控增量更新规则，将被移出的视觉键值条目和已执行动作前缀汇入固定大小的长期记忆。
蓝色、橙色分别表示视觉和交互记忆。
图中省略部分归一化与缩放操作。**

### m2-wam-b011 · S2

2 Related Work

2 相关工作

### m2-wam-b012 · S2.SS1

2.1 World-Action Models

2.1 世界—动作模型

### m2-wam-b013 · S2.SS1.p1.1

Recent robot policies learn compact state representations [24], couple visual prediction with policy learning [34, 15, 7], or plan with predicted future states [11, 47, 46, 16]. World-action models connect visual dynamics prediction with action generation through unified generative models or coupled video–action architectures [54, 6, 2, 18]. DreamZero and LingBot-VA demonstrate the potential of video-based world modeling for generalizable robot control [42, 19]. Recent studies further investigate video-action coupling and its role in policy learning and task transfer [25, 35, 5, 32]. Inference efficiency is also a practical concern for robot policies [45]. Fast-WAM retains video co-training but skips future prediction at test time, whereas Faster-WAM preserves future conditioning through selective video-action interactions [44, 48]. Building on Fast-WAM, we investigate how visual and executed-action histories can support action generation under a bounded online memory budget.

近期机器人策略会学习紧凑状态表示 [24]、将视觉预测与策略学习结合 [34, 15, 7]，或利用预测的未来状态进行规划 [11, 47, 46, 16]。世界—动作模型通过统一生成模型或相互耦合的视频—动作架构，把视觉动态预测与动作生成连接起来 [54, 6, 2, 18]。DreamZero 和 LingBot-VA 展示了基于视频的世界建模用于可泛化机器人控制的潜力 [42, 19]。近期工作进一步研究了视频—动作耦合，以及它对策略学习和任务迁移的作用 [25, 35, 5, 32]。推理效率也是机器人策略的实际需求 [45]。Fast-WAM 保留视频联合训练，但在测试时跳过未来预测；Faster-WAM 则通过选择性的视频—动作交互保留未来条件信息 [44, 48]。本文以 Fast-WAM 为基础，研究如何在有界在线记忆预算下，用视觉历史和已执行动作历史支持动作生成。

### m2-wam-b014 · S2.SS2

2.2 Memory-Augmented Robotic Policies

2.2 记忆增强机器人策略

### m2-wam-b015 · S2.SS2.p1.1

Memory-augmented robotic policies address partial observability through explicit memory banks, compressed visual histories, and selective retrieval [43, 37, 12, 5, 21, 36]. MemoryVLA maintains perceptual and cognitive memory streams, retrieving historical context with current tokens and consolidating redundant entries [30]. MemoryVLA++ combines this memory with imagined future latents to condition action generation [29]. BridgeVLA++ pairs temporal memory of historical keyframes with spatial memory of the initial scene geometry, supporting task-progress reasoning and localization under occlusion [20]. MemoryWAM combines recent observations, anchor frames, and historical gist tokens [40], whereas HiMem-WAM stores compact task states at predicted skill boundaries [33]. To retain history without accumulating tokens, recurrent approaches maintain fixed-size associative states using gated delta updates [41, 14]. DRAM jointly incorporates tokens within each observation [49], while MemBodied combines action summaries with their observed visual consequences [27]. The latter also highlights the relevance of behavioral history, explored through joint visual-action representations in AEM and executed-action memory in ActMem-VLA [53, 50]. M2-WAM organizes visual observations and executed action prefixes into separate pathways, each combining explicit short-term storage with associative long-term consolidation. Dense visual KV features and compact temporal action representations are retained and retrieved through modality-specific structures, while entries evicted from each short-term window update its corresponding fixed-size associative state.

记忆增强机器人策略通过显式记忆库、视觉历史压缩和选择性检索，处理部分可观测问题 [43, 37, 12, 5, 21, 36]。MemoryVLA 维护感知和认知两条记忆流，用当前 token 检索历史上下文，并整合冗余条目 [30]。MemoryVLA++ 将这类记忆与想象的未来潜表示结合，用于调节动作生成 [29]。BridgeVLA++ 把历史关键帧的时间记忆与初始场景几何的空间记忆配对，以支持任务进度推理和遮挡下的定位 [20]。MemoryWAM 结合近期观测、锚点帧和历史概要 token [40]；HiMem-WAM 则在预测的技能边界处存储紧凑任务状态 [33]。为避免历史 token 越积越多，循环方法通过带门控的增量更新维护固定大小的关联状态 [41, 14]。DRAM 联合处理每次观测内的 token [49]，MemBodied 则结合动作摘要及其可观测视觉后果 [27]。后者也强调行为历史的重要性；AEM 通过视觉—动作联合表示、ActMem-VLA 通过已执行动作记忆研究了这一点 [53, 50]。M²-WAM 为视觉观测和执行动作前缀设置独立路径，两条路径都结合显式短期存储与关联式长期整合。稠密视觉 KV 特征和紧凑动作时间表示通过模态专属结构保存、检索；条目离开各自的短期窗口时，再更新对应的固定大小关联状态。

### m2-wam-b016 · S3

3 Method

3 方法

### m2-wam-b017 · S3.SS1

3.1 Problem Formulation and Architecture

3.1 问题定义与架构

### m2-wam-b018 · S3.SS1.p1.1

We consider long-horizon robotic manipulation under partial observability,
where action generation may depend on information beyond the current observation.
At each replanning step $t$, the robot receives an observation
$o_{t}=(\mathcal{I}_{t},\mathbf{s}_{t})$, comprising multi-view images and
proprioceptive state, and a task instruction $\ell$. Given a bounded
memory bank $\mathcal{M}_{t}$ representing past observations and executed actions, the
policy predicts an action chunk $\mathbf{A}_{t}\in\mathbb{R}^{H\times d_{a}}$:

我们研究部分可观测条件下的长时程机器人操作，此时动作生成可能依赖当前观测之外的信息。在每个重新规划时刻 $t$，机器人收到观测 $o_t=(\mathcal I_t,\mathbf s_t)$，其中包含多视角图像和本体状态，同时收到任务指令 $\ell$。给定表示过去观测及已执行动作的有界记忆库 $\mathcal M_t$，策略预测动作块 $\mathbf A_t\in\mathbb R^{H\times d_a}$：

### m2-wam-b019 · S3.E1

$$
\pi_{\theta}(\mathbf{A}_{t}\mid o_{t},\ell,\mathcal{M}_{t}).
$$
(1)

$$
\pi_{\theta}(\mathbf{A}_{t}\mid o_{t},\ell,\mathcal{M}_{t}).
$$
(1)

### m2-wam-b020 · S3.SS1.p1.2

Here, $H$ is the prediction horizon and $d_{a}$ is the action dimension.
The online memory satisfies $\operatorname{Size}(\mathcal{M}_{t})\leq B$,
where $B$ is a fixed budget independent of episode length.

其中，$H$ 为预测时域长度，$d_a$ 为动作维度。在线记忆满足 $\operatorname{Size}(\mathcal M_t)\leq B$，$B$ 是与回合长度无关的固定预算。

### m2-wam-b021 · S3.SS1.p2.1

As illustrated in Figure 2,
M2-WAM builds on Fast-WAM’s MoT backbone, comprising
a video Diffusion Transformer (DiT) [28] and an action DiT. During inference, the video DiT encodes the current
observation into layer-wise visual KV representations that condition
iterative action denoising in the action DiT, without generating future video.

如图 2 所示，M²-WAM 基于 Fast-WAM 的 MoT 主干，由一个视频扩散 Transformer（DiT）[28] 和一个动作 DiT 组成。推理时，视频 DiT 把当前观测编码成逐层视觉 KV 表示，为动作 DiT 的迭代去噪提供条件，不生成未来视频。

### m2-wam-b022 · S3.SS1.p3.1

We augment this architecture with complementary visual and interaction
memories, each combining bounded short-term memory (STM) with fixed-size
associative long-term memory (LTM). The action DiT directly retrieves
historical context from both memory streams during denoising.

我们为该架构加入互补的视觉与交互记忆，每种记忆都由有界短期记忆（STM）和固定大小的关联式长期记忆（LTM）组成。动作 DiT 在去噪时直接从两条记忆流检索历史上下文。

### m2-wam-b023 · S3.SS2

3.2 Short-Term Visual and Interaction Memory

3.2 短期视觉与交互记忆

### m2-wam-b024 · S3.SS2.p1.1

Visual and interaction STM preserve recent visual context and executed
action prefixes in separate bounded first-in, first-out (FIFO) queues. Let $\mathcal{W}_{t}$ denote the ordered indices
of retained historical entries before replanning step $t$, with
$|\mathcal{W}_{t}|\leq N$. Each entry pairs a sampled observation with the
action prefix executed after that observation.
The effect of FIFO length is examined in Appendix C.1.

视觉和交互短期记忆分别用有界的先进先出（FIFO）队列，保留近期视觉上下文和已执行动作前缀。用 $\mathcal W_t$ 表示时刻 $t$ 重新规划前所保留历史条目的有序索引，满足 $|\mathcal W_t|\leq N$。每个条目把一帧采样观测与该观测之后实际执行的动作前缀配对。附录 C.1 检验了 FIFO 长度的影响。

### m2-wam-b025 · S3.SS2.p2.1

**Visual memory.** For each observation $i$, we cache the dense spatial KV tensors
$(\mathbf{K}_{i}^{(r)},\mathbf{V}_{i}^{(r)})$ produced at every
layer $r$ of the video DiT. Each observation is encoded without reading historical memory,
and its cached representations retain the spatial token layout
without additional pooling. Visual STM maintains these layer-wise KV
entries in chronological order. In addition, the KV representations of
the episode’s first observation form a permanent visual anchor, retained
outside the FIFO without consuming its $N$ slots.

**视觉记忆。** 对每次观测 $i$，缓存视频 DiT 各层 $r$ 产生的稠密空间 KV 张量 $(\mathbf K_i^{(r)},\mathbf V_i^{(r)})$。编码该观测时不读取历史记忆，缓存表示保留空间 token 布局，不作额外池化。视觉短期记忆按时间顺序维护这些逐层 KV 条目。此外，回合首次观测的 KV 表示形成永久视觉锚点，单独保存在 FIFO 外，不占用其 $N$ 个位置。

### m2-wam-b026 · S3.SS2.p3.1

**Interaction memory.** Interaction STM stores normalized executed action
prefixes $\mathbf{A}_{i}^{\mathrm{exec}}$ in a matching FIFO. For retrieval,
a temporal encoder applies one-dimensional convolutions
and adaptive average pooling, followed by a linear projection and layer
normalization:

**交互记忆。** 交互短期记忆使用与视觉队列对应的 FIFO，保存归一化后的已执行动作前缀 $\mathbf A_i^{\mathrm{exec}}$。检索时，时间编码器先进行一维卷积和自适应平均池化，再作线性投影和层归一化：

### m2-wam-b027 · S3.E2

$$
\mathbf{Z}_{i}=E_{\psi}(\mathbf{A}_{i}^{\mathrm{exec}})\in\mathbb{R}^{P\times d_{m}},
$$
(2)

$$
\mathbf{Z}_{i}=E_{\psi}(\mathbf{A}_{i}^{\mathrm{exec}})\in\mathbb{R}^{P\times d_{m}},
$$
(2)

### m2-wam-b028 · S3.SS2.p3.2

where $P$ is the number of tokens per executed prefix and $d_{m}$ is their
feature dimension. The resulting tokens
summarize successive temporal regions and provide
an explicit representation of recent robot behavior for retrieval.

其中，$P$ 为每个执行前缀编码出的 token 数，$d_m$ 为其特征维度。得到的 token 分别概括连续的时间片段，为检索提供近期机器人行为的显式表示。

### m2-wam-b029 · S3.SS3

3.3 Associative Long-Term Memory

3.3 关联式长期记忆

### m2-wam-b030 · S3.SS3.p1.1

When advancing a full FIFO, we consolidate its oldest entry into a
fixed-size associative state before eviction. Visual LTM maintains
an independent multi-head state at each layer of the video DiT, while interaction
LTM maintains one multi-head state shared across layers of the action DiT.
The writers are independently parameterized and follow a common update
rule. Below, we describe one head, omitting modality and layer indices.
Its state $\mathbf{S}\in\mathbb{R}^{d_{k}\times d_{v}}$, where $d_{k}$ and $d_{v}$
are the per-head key and value dimensions, is initialized to zero at the
start of each episode.

当已满的 FIFO 向前推进时，先把最老条目整合进固定大小的关联状态，再将其移出。视觉长期记忆在视频 DiT 的每一层维护独立多头状态，交互长期记忆则维护一个由动作 DiT 各层共享的多头状态。两种写入器参数独立，但采用相同的更新规则。以下描述单个头，并省略模态与层索引。状态为 $\mathbf S\in\mathbb R^{d_k\times d_v}$，$d_k,d_v$ 分别是每头的键、值维度；每个回合开始时将它置零。

### m2-wam-b031 · S3.SS3.p2.1

**Writing representations.**
For visual writes, we reuse the video DiT’s native keys before rotary
position embeddings (RoPE) [31], together with its native values.
The writer applies per-head $\ell_{2}$ normalization to the keys and predicts
its gates from normalized and projected value features. For interaction
writes, the action content tokens $\mathbf{Z}_{i}$ are normalized and
projected into writer features, augmented with sinusoidal within-chunk
phase encodings, and mapped to memory keys and values.
The keys are also $\ell_{2}$-normalized.
Gate projection in Figure 2(c) predicts erase
and write gates and decay rates.

**写入表示。** 视觉写入复用视频 DiT 在旋转位置编码（RoPE）[31] 之前的原生键以及原生值。写入器按头对键作 $\ell_2$ 归一化，并从归一化、投影后的值特征预测门控。交互写入则将动作内容 token $\mathbf Z_i$ 归一化并投影成写入特征，加入动作块内部的正弦相位编码，再映射为记忆键和值。这些键同样进行 $\ell_2$ 归一化。图 2(c) 的门控投影预测擦除门、写入门和衰减率。

### m2-wam-b032 · S3.SS3.p3.1

**Gated delta update.**
We build on Gated DeltaNet-2 [14], adapting its erase
granularity and temporal decay to WAM memory,
as illustrated in Figure 2(c).
We predict one scalar erase gate per token and head, shared across
key channels, while retaining independent channel-wise writing.
Scalar erasure avoids the numerical instability we observe with channel-wise erasure during training.

**门控增量更新。** 我们以 Gated DeltaNet-2 [14] 为基础，针对 WAM 记忆调整擦除粒度和时间衰减，如图 2(c) 所示。每个 token、每个头预测一个由所有键通道共享的标量擦除门，同时保留独立的逐通道写入。标量擦除避免了训练中观察到的逐通道擦除数值不稳定问题。

### m2-wam-b033 · S3.SS3.p4.1

Spatial tokens from the same observation share a timestamp, so we apply
temporal decay once per evicted entry rather than once per spatial token.
The same entry-level decay applies to interaction memory.
For each evicted entry $e$, we first decay the memory state:

同一观测的空间 token 具有相同时间戳，因此我们对每个移出条目只施加一次时间衰减，而不是每个空间 token 衰减一次。交互记忆也采用这种条目级衰减。对于每个移出条目 $e$，首先衰减记忆状态：

### m2-wam-b034 · S3.E3

$$
\begin{aligned}
\mathbf{D}_{e}=\operatorname{diag}\left(\exp(-\Delta_{e}\boldsymbol{\lambda}_{e})\right), \\
\mathbf{S}_{e,0}=\mathbf{D}_{e}\mathbf{S}_{e-1}.
\end{aligned}
$$
(3)

$$
\begin{aligned}
\mathbf{D}_{e}=\operatorname{diag}\left(\exp(-\Delta_{e}\boldsymbol{\lambda}_{e})\right), \\
\mathbf{S}_{e,0}=\mathbf{D}_{e}\mathbf{S}_{e-1}.
\end{aligned}
$$
(3)

### m2-wam-b035 · S3.SS3.p4.2

Here, $\boldsymbol{\lambda}_{e}\in\mathbb{R}_{>0}^{d_{k}}$ contains
input-dependent decay rates predicted from writer features averaged over
the entry’s tokens. $\Delta_{e}$ is the source-frame interval since the preceding
written entry, normalized by the memory sampling stride and set to one
for the first write. Interaction entries use their paired observations’
source-frame indices, so decay in both streams follows elapsed source time.

其中，$\boldsymbol\lambda_e\in\mathbb R_{>0}^{d_k}$ 是由条目内 token 的平均写入特征预测的、随输入变化的衰减率。$\Delta_e$ 是当前条目与上一个写入条目之间的源帧间隔，按记忆采样步长归一化；首次写入时取 1。交互条目使用配对观测的源帧索引，因此两条记忆流的衰减都依据实际经过的源序列时间。

### m2-wam-b036 · S3.SS3.p5.1

We then process the $J_{e}$ tokens in entry $e$ sequentially in flattened spatial
or temporal order, indexed by $j=1,\ldots,J_{e}$. Let
$\mathbf{k}_{e,j}\in\mathbb{R}^{d_{k}}$ and
$\mathbf{v}_{e,j}\in\mathbb{R}^{d_{v}}$ denote the token’s key and value,
respectively, with $\|\mathbf{k}_{e,j}\|_{2}=1$. The update is

随后按展平后的空间或时间顺序，依次处理条目 $e$ 中的 $J_e$ 个 token，索引为 $j=1,\ldots,J_e$。记该 token 的键和值为 $\mathbf k_{e,j}\in\mathbb R^{d_k}$、$\mathbf v_{e,j}\in\mathbb R^{d_v}$，且 $\|\mathbf k_{e,j}\|_2=1$。更新如下：

### m2-wam-b037 · S3.E4

$$
\begin{aligned}
\mathbf{S}_{e,j}=\left(\mathbf{I}-\beta_{e,j}\mathbf{k}_{e,j}\mathbf{k}_{e,j}^{\top}\right)\mathbf{S}_{e,j-1} \\
+\mathbf{k}_{e,j}\left(\mathbf{w}_{e,j}\odot\mathbf{v}_{e,j}\right)^{\top}.
\end{aligned}
$$
(4)

$$
\begin{aligned}
\mathbf{S}_{e,j}=\left(\mathbf{I}-\beta_{e,j}\mathbf{k}_{e,j}\mathbf{k}_{e,j}^{\top}\right)\mathbf{S}_{e,j-1} \\
+\mathbf{k}_{e,j}\left(\mathbf{w}_{e,j}\odot\mathbf{v}_{e,j}\right)^{\top}.
\end{aligned}
$$
(4)

### m2-wam-b038 · S3.SS3.p5.2

Here, $\mathbf{I}$ is the $d_{k}\times d_{k}$ identity matrix and $\odot$
denotes element-wise multiplication. The memory predicts the value
associated with the incoming key as
$\mathbf{S}_{e,j-1}^{\top}\mathbf{k}_{e,j}$. The update applies a
rank-one correction along $\mathbf{k}_{e,j}$, subtracting this prediction
under the scalar erase gate $\beta_{e,j}\in(0,1)$ and inserting the
incoming value under the independent channel-wise write gate
$\mathbf{w}_{e,j}\in(0,1)^{d_{v}}$.
Both gates are predicted by separate sigmoid projections of the token’s
writer feature. After all $J_{e}$ tokens, the updated state is
$\mathbf{S}_{e}=\mathbf{S}_{e,J_{e}}$.

其中，$\mathbf I$ 为 $d_k\times d_k$ 单位矩阵，$\odot$ 表示逐元素相乘。记忆对输入键所对应值的预测是 $\mathbf S_{e,j-1}^{\top}\mathbf k_{e,j}$。更新沿 $\mathbf k_{e,j}$ 方向作秩一修正：用标量擦除门 $\beta_{e,j}\in(0,1)$ 减去上述预测，再用独立的逐通道写入门 $\mathbf w_{e,j}\in(0,1)^{d_v}$ 写入新值。两个门分别通过 token 写入特征的独立 sigmoid 投影得到。处理完全部 $J_e$ 个 token 后，更新状态为 $\mathbf S_e=\mathbf S_{e,J_e}$。

### m2-wam-b039 · S3.SS3.p6.1

For unit-norm keys, scalar erasure satisfies
$\|\mathbf{I}-\beta\mathbf{k}\mathbf{k}^{\top}\|_{2}\leq 1$.
Together with the contractive entry-level decay, this makes the direct
propagation of the previous state non-expansive for fixed keys and gates.
Further update details are in Appendix A.3.

对单位范数的键，标量擦除满足 $\|\mathbf I-\beta\mathbf k\mathbf k^\top\|_2\leq1$。结合具有收缩性的条目级衰减，在键和门控固定时，旧状态的直接传播不会被放大。更多更新细节见附录 A.3。

### m2-wam-b040 · S3.SS4

3.4 Memory-Augmented Action Generation

3.4 记忆增强的动作生成

### m2-wam-b041 · S3.SS4.p1.1

At each denoising iteration, the action DiT uses its features
to retrieve context from short- and long-term memories,
as shown in Figure 2(b).
For visual memory, queries from action features perform
comparably to those from current-observation features in our
experiments. We choose the former because it avoids recursively encoding
historical observations with memory and reduces training cost.

每次去噪迭代中，动作 DiT 都用自身特征检索短期和长期记忆，如图 2(b) 所示。在视觉记忆方面，实验中使用动作特征作查询与使用当前观测特征作查询的表现相当。我们选择前者，因为这样无需在编码历史观测时递归读取记忆，可以降低训练成本。

### m2-wam-b042 · S3.SS4.p2.1

**Short-term memory retrieval.**
At layer $r$, action queries attend to the KV representations
of the current observation, the permanent visual anchor, the visual
FIFO, and the noisy action sequence through the backbone’s MoT attention.
A shared cross-attention module reads the interaction
content tokens $\mathbf{Z}_{i}$ every five
layers of the action DiT. Relative-age embeddings augment historical visual keys and
interaction content tokens at retrieval time, allowing the readers to
distinguish entries within each FIFO.

**短期记忆检索。** 在第 $r$ 层，动作查询通过主干 MoT 注意力，关注当前观测、永久视觉锚点、视觉 FIFO 及带噪动作序列的 KV 表示。一个共享交叉注意力模块每隔五层动作 DiT 读取交互内容 token $\mathbf Z_i$。检索时，在历史视觉键和交互内容 token 中加入相对年龄嵌入，使读取器能够区分 FIFO 内各条目的新旧位置。

### m2-wam-b043 · S3.SS4.p3.1

**Long-term memory retrieval.**
Let $\mathbf{S}_{\mathrm{v}}^{(r)}$ and $\mathbf{S}_{\mathrm{a}}$ denote
the visual and interaction LTM states in the memory bank $\mathcal{M}_{t}$,
with head indices omitted. For one head of either memory, the readout is

**长期记忆检索。** 记 $\mathbf S_{\mathrm v}^{(r)}$、$\mathbf S_{\mathrm a}$ 分别为记忆库 $\mathcal M_t$ 中的视觉和交互长期状态，省略头索引。对任一记忆的单个头，读出为：

### m2-wam-b044 · S3.E5

$$
\begin{aligned}
\mathbf{q}=\frac{\mathbf{W}_{q}\mathbf{x}}{\sqrt{d_{k}}\,\|\mathbf{W}_{q}\mathbf{x}\|_{2}}, \\
\mathbf{u}=\mathbf{S}^{\top}\mathbf{q}.
\end{aligned}
$$
(5)

$$
\begin{aligned}
\mathbf{q}=\frac{\mathbf{W}_{q}\mathbf{x}}{\sqrt{d_{k}}\,\|\mathbf{W}_{q}\mathbf{x}\|_{2}}, \\
\mathbf{u}=\mathbf{S}^{\top}\mathbf{q}.
\end{aligned}
$$
(5)

### m2-wam-b045 · S3.SS4.p3.2

Here, $\mathbf{x}$ is the action feature supplied to the reader,
$\mathbf{W}_{q}$ is its learned query projection, and $\mathbf{S}$ is
the corresponding per-head state.
Thus, $\mathbf{q}\in\mathbb{R}^{d_{k}}$ and
$\mathbf{u}\in\mathbb{R}^{d_{v}}$. The head outputs are concatenated,
layer-normalized, and projected back to the hidden dimension of the action DiT.

其中，$\mathbf x$ 为输入读取器的动作特征，$\mathbf W_q$ 为可学习查询投影，$\mathbf S$ 为对应的单头状态。因此 $\mathbf q\in\mathbb R^{d_k}$，$\mathbf u\in\mathbb R^{d_v}$。各头输出拼接后，经过层归一化，再投影回动作 DiT 的隐藏维度。

### m2-wam-b046 · S3.SS4.p4.1

The visual LTM reader uses the attention block’s normalized,
timestep-modulated input. Its projected readout is added to the MoT
attention output before the timestep-conditioned residual gate.
The interaction LTM reader uses normalized action features after
interaction STM cross-attention and adds its output as a separate
residual every five layers. Visual readers have
layer-specific projections, while the interaction reader is shared
across insertion layers.

视觉长期记忆读取器使用注意力模块中经过归一化、并按去噪时间步调制的输入。其投影后的读出加到 MoT 注意力输出上，位置在时间步条件残差门之前。交互长期记忆读取器则使用交互短期记忆交叉注意力之后的归一化动作特征，每隔五层通过单独的残差加入输出。视觉读取器的投影按层独立，交互读取器则由所有插入层共享。

### m2-wam-b047 · S3.SS4.p5.1

**Training.**
We follow Fast-WAM’s joint flow-matching formulation
[23, 44].
Let $\mathbf{y}$ denote either a normalized demonstrated action
chunk or future video latents. For each branch, we independently
sample a noise level $\tau\in(0,1)$ and standard Gaussian noise
$\boldsymbol{\epsilon}$ to construct

**训练。** 我们沿用 Fast-WAM 的联合流匹配形式 [23, 44]。用 $\mathbf y$ 表示归一化的示范动作块或未来视频潜变量。对每条分支，独立采样噪声水平 $\tau\in(0,1)$ 和标准高斯噪声 $\boldsymbol\epsilon$，构造：

### m2-wam-b048 · S3.E6

$$
\mathbf{y}_{\tau}=(1-\tau)\mathbf{y}+\tau\boldsymbol{\epsilon}.
$$
(6)

$$
\mathbf{y}_{\tau}=(1-\tau)\mathbf{y}+\tau\boldsymbol{\epsilon}.
$$
(6)

### m2-wam-b049 · S3.SS4.p5.2

The corresponding branch predicts the velocity
$\boldsymbol{\epsilon}-\mathbf{y}$, with objective

对应分支预测速度 $\boldsymbol\epsilon-\mathbf y$，目标函数为：

### m2-wam-b050 · S3.E7

$$
\mathcal{L}_{\mathrm{FM}}(\mathbf{y})=\mathbb{E}\!\left[\left\|f_{\theta}(\mathbf{y}_{\tau},\tau,o_{t},\ell,\mathcal{M}_{t})-(\boldsymbol{\epsilon}-\mathbf{y})\right\|_{2}^{2}\right].
$$
(7)

$$
\mathcal{L}_{\mathrm{FM}}(\mathbf{y})=\mathbb{E}\!\left[\left\|f_{\theta}(\mathbf{y}_{\tau},\tau,o_{t},\ell,\mathcal{M}_{t})-(\boldsymbol{\epsilon}-\mathbf{y})\right\|_{2}^{2}\right].
$$
(7)

### m2-wam-b051 · S3.SS4.p5.3

Here, $f_{\theta}$ denotes the corresponding branch’s velocity predictor.
The current observation $o_{t}$ provides clean conditioning alongside
the instruction $\ell$. In implementation, we apply noise-level weighting
and average squared errors over non-padded elements.
Applying this objective to actions and video latents gives
$\mathcal{L}_{\mathrm{act}}$ and $\mathcal{L}_{\mathrm{vid}}$,
respectively. The combined objective is

其中，$f_\theta$ 是对应分支的速度预测器。当前观测 $o_t$ 与指令 $\ell$ 共同提供不加噪的条件。实现中按噪声水平加权，并仅在非填充元素上计算平均平方误差。将该目标分别用于动作和视频潜变量，得到 $\mathcal L_{\mathrm{act}}$ 和 $\mathcal L_{\mathrm{vid}}$。合并后的目标为：

### m2-wam-b052 · S3.E8

$$
\mathcal{L}_{\mathrm{train}}=\mathcal{L}_{\mathrm{act}}+\lambda_{\mathrm{vid}}\mathcal{L}_{\mathrm{vid}}.
$$
(8)

$$
\mathcal{L}_{\mathrm{train}}=\mathcal{L}_{\mathrm{act}}+\lambda_{\mathrm{vid}}\mathcal{L}_{\mathrm{vid}}.
$$
(8)

### m2-wam-b053 · S3.SS4.p5.4

Here, $\lambda_{\mathrm{vid}}$ balances action learning and video co-training.

其中，$\lambda_{\mathrm{vid}}$ 用于平衡动作学习和视频联合训练。

### m2-wam-b054 · S3.SS4.p6.1

During training, STM contains the preceding history window,
while LTM is reconstructed by replaying earlier sampled history
from the same episode under current parameters.
We detach historical visual KV while keeping memory
writers, readers, and the executed-prefix encoder trainable.
Backpropagating through historical visual encoding increases training
time and GPU memory substantially, with little performance
change in our experiments.

训练时，短期记忆包含此前的历史窗口，长期记忆则在当前参数下，重放同一回合中更早的采样历史来重建。历史视觉 KV 停止梯度传播，但记忆写入器、读取器和已执行前缀编码器仍参与训练。实验发现，让梯度反传经过历史视觉编码会大幅增加训练时间与 GPU 显存占用，却几乎不改变性能。

### m2-wam-b055 · S3.SS4.p7.1

Additionally, to discourage shortcuts from visual context and action
continuity, we randomly mask visual STM entries at retrieval and
add Gaussian noise to selected dimensions of normalized executed
prefixes before encoding.

此外，为减少模型依赖视觉上下文和动作连续性走捷径，我们在检索时随机遮蔽视觉短期记忆条目，并在编码前，向归一化执行前缀的选定维度加入高斯噪声。

### m2-wam-b056 · S3.SS4.p8.1

**Closed-loop inference.**
During inference, the memory bank $\mathcal{M}_{t}$ remains fixed
throughout action denoising. After generation, sampled observations
enter the visual FIFO, while action prefixes enter the interaction
FIFO once executed, with evicted entries consolidated into LTM.
Implementation and training details are in Appendix A.

**闭环推理。** 推理时，记忆库 $\mathcal M_t$ 在整个动作去噪过程中保持固定。生成动作后，采样观测进入视觉 FIFO；动作前缀在真正执行后才进入交互 FIFO，被移出的条目则整合进长期记忆。实现和训练细节见附录 A。

### m2-wam-b057 · S4

4 Experiments

4 实验

### m2-wam-b058 · S4.F3

![原图](../../web/public/papers/m2-wam/assets/fig3.png)

Figure 3: Robot platform used in real-world experiments and representative
tasks from simulation benchmarks and real-world evaluation.

图 3：真实实验使用的机器人平台，以及仿真基准和真实评测中的代表性任务。

### m2-wam-b059 · S4.T1

Table 1: **MIKASA-Robo success rates (%).
RC3/5/9 denote RememberColor with three, five, or nine candidates.
Bold marks column-wise best results in the main comparison.
Parentheses show gains over Fast-WAM in percentage points.**

| Method | ShellGameTouch | InterceptMedium | RC3 | RC5 | RC9 | Avg. $\uparrow$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi_{0}$ [4] | 33 | 42 | 35 | 22 | 15 | 29.4 |
| MemoryVLA [30] | 88 | 24 | 44 | 30 | 20 | 41.2 |
| MemoryVLA++ [29] | 97 | 40 | 50 | 19 | 16 | 44.4 |
| GMP [12] | 98 | 83 | 80 | 61 | 17 | 67.8 |
| SimpleMemVLA [43] | **99** | 83 | 71 | 58 | 59 | 74.0 |
| Fast-WAM [44] | 30 | 38 | 28 | 20 | 12 | 25.6 |
| **M2-WAM (Ours)** | 98 | **91** | **81** | **63** | **61** | **78.8 $(+53.2)$** |
| *Memory variants* |  |  |  |  |  |  |
| w/o-LTM | 99 | 83 | 47 | 43 | 45 | 63.4 |
| w/o-STM | 96 | 68 | 64 | 47 | 49 | 64.8 |
| Full-history memory | 91 | 69 | 49 | 40 | 50 | 59.8 |
| w/o modality separation | 94 | 81 | 55 | 61 | 58 | 69.8 |
| w/o-interaction memory | 84 | 63 | 68 | 58 | 59 | 66.4 |

表 1：**MIKASA-Robo 成功率（%）。RC3/5/9 表示有三个、五个、九个候选的 RememberColor。粗体表示主要比较中各列最好结果。括号为相对 Fast-WAM 提高的百分点。**

| 方法 | ShellGameTouch | InterceptMedium | RC3 | RC5 | RC9 | 平均 $\uparrow$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi_{0}$ [4] | 33 | 42 | 35 | 22 | 15 | 29.4 |
| MemoryVLA [30] | 88 | 24 | 44 | 30 | 20 | 41.2 |
| MemoryVLA++ [29] | 97 | 40 | 50 | 19 | 16 | 44.4 |
| GMP [12] | 98 | 83 | 80 | 61 | 17 | 67.8 |
| SimpleMemVLA [43] | **99** | 83 | 71 | 58 | 59 | 74.0 |
| Fast-WAM [44] | 30 | 38 | 28 | 20 | 12 | 25.6 |
| **M2-WAM （本文）** | 98 | **91** | **81** | **63** | **61** | **78.8 $(+53.2)$** |
| *记忆变体* |  |  |  |  |  |  |
| 无长期记忆 | 99 | 83 | 47 | 43 | 45 | 63.4 |
| 无短期记忆 | 96 | 68 | 64 | 47 | 49 | 64.8 |
| 完整历史记忆 | 91 | 69 | 49 | 40 | 50 | 59.8 |
| 不分离模态 | 94 | 81 | 55 | 61 | 58 | 69.8 |
| 无交互记忆 | 84 | 63 | 68 | 58 | 59 | 66.4 |

### m2-wam-b060 · S4.T2

Table 2: **RMBench success rates (%).
$M(1)$ and $M(n)$ require one and multiple task-relevant past observations,
respectively [9].
Boldface and parentheses follow Table 1.**

| Method | $M(1)$: one past observation |  |  |  |  | $M(n)$: accumulated history |  |  |  | Avg. $\uparrow$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Method | ObsPick | Rearrange | PutBack | SwapBlocks | SwapT | BatteryTry | BlocksRank | CoverBlocks | PressButton | Avg. $\uparrow$ |
| $\pi_{0.5}$ [3] | 9 | 13 | 11 | 24 | 15 | 16 | 6 | 0 | 0 | 10.44 |
| X-VLA [51] | 9 | 13 | 18 | 16 | 3 | 26 | 1 | 2 | 0 | 9.78 |
| Mem-0 [9] | 4 | 89 | 90 | 67 | 14 | 28 | 18 | 68 | 0 | 42.00 |
| HiMem-WAM [33] | **28** | 33 | 32 | 38 | 27 | 28 | 24 | 19 | 8 | 26.33 |
| DRAM [49] | 15 | 95 | 65 | **100** | 45 | **65** | 45 | 70 | **20** | 57.78 |
| Fast-WAM [44] | 1 | 20 | 0 | 4 | 11 | 2 | 3 | 0 | 0 | 4.56 |
| **M2-WAM (Ours)** | 11 | **97** | **100** | **100** | **88** | 28 | **76** | **74** | 18 | **65.78 $(+61.22)$** |
| *Memory variants* |  |  |  |  |  |  |  |  |  |  |
| w/o-LTM | 8 | 87 | 100 | 53 | 63 | 20 | 19 | 0 | 0 | 38.89 |
| w/o-STM | 3 | 56 | 32 | 68 | 19 | 17 | 6 | 0 | 0 | 22.33 |
| Full-history memory | 10 | 0 | 0 | 0 | 20 | 5 | 0 | 0 | 0 | 3.89 |
| w/o modality separation | 10 | 10 | 56 | 98 | 64 | 16 | 8 | 24 | 4 | 32.22 |
| w/o-interaction memory | 8 | 19 | 0 | 19 | 38 | 12 | 33 | 0 | 0 | 14.33 |

表 2：**RMBench 成功率（%）。$M(1)$ 和 $M(n)$ 分别需要一个及多个与任务相关的先前观测 [9]。粗体和括号含义与表 1 相同。**

| 方法 | $M(1)$: 一个先前观测 |  |  |  |  | $M(n)$: 累积历史 |  |  |  | 平均 $\uparrow$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 方法 | ObsPick | Rearrange | PutBack | SwapBlocks | SwapT | BatteryTry | BlocksRank | CoverBlocks | PressButton | 平均 $\uparrow$ |
| $\pi_{0.5}$ [3] | 9 | 13 | 11 | 24 | 15 | 16 | 6 | 0 | 0 | 10.44 |
| X-VLA [51] | 9 | 13 | 18 | 16 | 3 | 26 | 1 | 2 | 0 | 9.78 |
| Mem-0 [9] | 4 | 89 | 90 | 67 | 14 | 28 | 18 | 68 | 0 | 42.00 |
| HiMem-WAM [33] | **28** | 33 | 32 | 38 | 27 | 28 | 24 | 19 | 8 | 26.33 |
| DRAM [49] | 15 | 95 | 65 | **100** | 45 | **65** | 45 | 70 | **20** | 57.78 |
| Fast-WAM [44] | 1 | 20 | 0 | 4 | 11 | 2 | 3 | 0 | 0 | 4.56 |
| **M2-WAM （本文）** | 11 | **97** | **100** | **100** | **88** | 28 | **76** | **74** | 18 | **65.78 $(+61.22)$** |
| *记忆变体* |  |  |  |  |  |  |  |  |  |  |
| 无长期记忆 | 8 | 87 | 100 | 53 | 63 | 20 | 19 | 0 | 0 | 38.89 |
| 无短期记忆 | 3 | 56 | 32 | 68 | 19 | 17 | 6 | 0 | 0 | 22.33 |
| 完整历史记忆 | 10 | 0 | 0 | 0 | 20 | 5 | 0 | 0 | 0 | 3.89 |
| 不分离模态 | 10 | 10 | 56 | 98 | 64 | 16 | 8 | 24 | 4 | 32.22 |
| 无交互记忆 | 8 | 19 | 0 | 19 | 38 | 12 | 33 | 0 | 0 | 14.33 |

### m2-wam-b061 · S4.SS1

4.1 Experimental Setup

4.1 实验设置

### m2-wam-b062 · S4.SS1.p1.1

We evaluate M2-WAM on three simulation benchmarks and
three real-world tasks to assess its use of historical context and
general manipulation performance. Figure 3
shows the robot platform and representative tasks.

我们在三个仿真基准和三个真实任务上评估 M²-WAM，检验它利用历史上下文的能力及一般操作性能。图 3 展示了机器人平台和代表性任务。

### m2-wam-b063 · S4.SS1.p2.1

**Simulation benchmarks.**
**MIKASA-Robo** [10] tests abilities such as remembering
occluded object locations, recalling previously observed colors, and
inferring object motion from observation sequences. We select
ShellGameTouch, InterceptMedium, and RememberColor3/5/9 to assess these
abilities over relatively short task horizons.
**RMBench** [9] comprises nine memory-dependent tasks requiring
recall of earlier observations or accumulation of past interaction
outcomes. We use it to evaluate whether memory supports longer,
multi-stage manipulation, including repeated attempts and tracking
task progress.
**RoboTwin 2.0** [8] provides diverse bimanual manipulation
tasks with variations in scene appearance and clutter. Its Clean and
Randomized settings allow us to assess whether memory augmentation
preserves the backbone’s performance on general manipulation tasks
with less dependence on historical context.

**仿真基准。** **MIKASA-Robo** [10] 测试记住被遮挡物体位置、回忆此前看到的颜色，以及根据连续观测推断物体运动等能力。我们选择 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9，在相对较短的任务时域中评估这些能力。**RMBench** [9] 包含九个依赖记忆的任务，需要回忆早期观测或累积先前交互结果。我们用它检验记忆是否有助于更长、多阶段的操作，包括反复尝试和跟踪任务进展。**RoboTwin 2.0** [8] 提供多种双臂操作任务，场景外观和杂乱程度各异。其 Clean 与 Randomized 设置用来检验：在对历史上下文依赖较低的一般操作任务上，记忆增强是否保留主干原有性能。

### m2-wam-b064 · S4.SS1.p3.1

**Real-world setup.**
We further evaluate on three memory-dependent real-world tasks:
Put Back Block, Shell Game, and Press Button.
We use a 7-DoF Franka Research 3 arm with a main-view
RealSense D435i camera and a wrist-mounted RealSense D405 camera. The action space consists of end-effector pose increments
and a binary gripper open/close command.
We run inference on one NVIDIA RTX 3090 GPU and send
control commands at 15 Hz.
For each task, we collected 50 demonstration trajectories
using an Omega.7 teleoperation device and trained a separate policy
for up to 20,000 optimization steps.

**真实实验设置。** 我们还评估三个依赖记忆的真实任务：Put Back Block、Shell Game 和 Press Button。使用一台七自由度 Franka Research 3 机械臂，配备主视角 RealSense D435i 和腕部 RealSense D405 相机。动作空间包含末端执行器位姿增量以及二值夹爪开合命令。推理运行于单张 NVIDIA RTX 3090，控制命令发送频率为 15 Hz。每个任务用 Omega.7 遥操作设备采集 50 条示范，并单独训练一个策略，最多进行 20,000 次优化。

### m2-wam-b065 · S4.SS1.p4.1

**Evaluation protocol.**
For our main simulation experiments, we follow the official evaluation
protocols with 100 episodes per task. We evaluate each real-world policy
over 50 consecutive trials per task. We report task success rates and their
unweighted average across tasks, with the two RoboTwin 2.0 settings
reported separately.

**评估协议。** 主仿真实验遵循官方协议，每个任务评估 100 个回合。每个真实任务的策略连续评估 50 次。报告任务成功率及各任务成功率的不加权平均值，RoboTwin 2.0 的两种设置分别报告。

### m2-wam-b066 · S4.SS2

4.2 Main Results

4.2 主要结果

### m2-wam-b067 · S4.SS2.p1.1

We first report simulation results for memory-dependent and general
manipulation tasks. We build M2-WAM on Fast-WAM
[44] and compare the two models to evaluate the benefits
of our memory mechanism.

我们先报告依赖记忆的任务和一般操作任务的仿真结果。M²-WAM 建立在 Fast-WAM [44] 之上，通过比较两者来评估记忆机制带来的收益。

### m2-wam-b068 · S4.SS2.p2.1

**MIKASA-Robo.**
M2-WAM improves performance on short-horizon tasks
requiring visual recall and motion inference.
In Table 1, it achieves the highest average success
among the compared methods at 78.8%, exceeding Fast-WAM
and SimpleMemVLA by 53.2 and 4.8 percentage points, respectively.
Relative to SimpleMemVLA, the largest gains occur on RememberColor3
and InterceptMedium, while improvements also extend to RememberColor5/9.
This pattern suggests benefits for both recalling earlier visual
attributes and using observation sequences to infer motion.

**MIKASA-Robo。** M²-WAM 改善了需要视觉回忆和运动推断的短时域任务表现。表 1 中，其平均成功率为 78.8%，在比较方法中最高，分别超过 Fast-WAM 和 SimpleMemVLA 53.2、4.8 个百分点。相对 SimpleMemVLA，提升最大的是 RememberColor3 和 InterceptMedium，RememberColor5/9 也有所改善。这一结果表明，该方法既有助于回忆早期视觉属性，也有助于利用观测序列推断运动。

### m2-wam-b069 · S4.SS2.p3.1

**RMBench.**
Memory augmentation also yields substantial gains on longer,
multi-stage manipulation tasks.
M2-WAM achieves 65.78% average success, the highest
among the methods compared in Table 2. This exceeds DRAM
by 8.00 percentage points and Fast-WAM by 61.22 percentage points.
The largest gains over DRAM occur on SwapT, PutBack and BlocksRank. The improvement thus
spans both recall of an earlier scene and decisions requiring
accumulated history.
Success remains low on ObsPick and PressButton. Our failure-case
analysis suggests that limitations in the Fast-WAM backbone’s generalization
and character recognition may contribute to these errors.

**RMBench。** 对更长、多阶段的操作任务，记忆增强同样带来较大提升。M²-WAM 的平均成功率达到 65.78%，在表 2 的比较方法中最高。这一结果比 DRAM 高 8.00 个百分点，比 Fast-WAM 高 61.22 个百分点。相对 DRAM，最大提升出现在 SwapT、PutBack 和 BlocksRank。因此，收益同时覆盖早期场景回忆，以及需要累积历史信息的决策。ObsPick 和 PressButton 的成功率仍较低。失败案例分析表明，这些错误可能与 Fast-WAM 主干的泛化和字符识别能力有限有关。

### m2-wam-b070 · S4.T3

Table 3: **RoboTwin 2.0 success rates (%).
Avg. is the mean of the two settings.**

| Method | Clean | Randomized | Avg. $\uparrow$ |
| --- | --- | --- | --- |
| $\pi_{0}$ [4] | 65.92 | 58.40 | 62.16 |
| X-VLA [51] | 72.88 | 72.84 | 72.86 |
| $\pi_{0.5}$ [3] | 82.74 | 76.76 | 79.75 |
| Motus [2] | 88.66 | 87.02 | 87.84 |
| LingBot-VA [19] | **92.90** | **91.50** | **92.20** |
| Fast-WAM [44] | 91.62 | 91.24 | 91.43 |
| **M2-WAM (Ours)** | 91.78 | 90.70 | 91.24 |

表 3：**RoboTwin 2.0 成功率（%）。平均值为两种设置的均值。**

| 方法 | Clean | Randomized | 平均 $\uparrow$ |
| --- | --- | --- | --- |
| $\pi_{0}$ [4] | 65.92 | 58.40 | 62.16 |
| X-VLA [51] | 72.88 | 72.84 | 72.86 |
| $\pi_{0.5}$ [3] | 82.74 | 76.76 | 79.75 |
| Motus [2] | 88.66 | 87.02 | 87.84 |
| LingBot-VA [19] | **92.90** | **91.50** | **92.20** |
| Fast-WAM [44] | 91.62 | 91.24 | 91.43 |
| **M2-WAM （本文）** | 91.78 | 90.70 | 91.24 |

### m2-wam-b071 · S4.SS2.p4.1

**RoboTwin 2.0.**
The results in Table 3 show that memory augmentation
largely preserves Fast-WAM’s performance on general manipulation tasks.
M2-WAM achieves 91.78%
and 90.70% success in the Clean and Randomized settings, respectively.
Together with the gains on memory-dependent benchmarks, these results
suggest that memory augmentation improves history-dependent decisions
without substantially compromising general manipulation performance.

**RoboTwin 2.0。** 表 3 显示，记忆增强基本保留了 Fast-WAM 在一般操作任务上的性能。M²-WAM 在 Clean、Randomized 设置中的成功率分别为 91.78% 和 90.70%。结合记忆依赖基准上的提升，这些结果说明记忆增强改善了依赖历史的决策，同时没有明显损害一般操作性能。

### m2-wam-b072 · S4.SS2.p5.1

**Real-world experiments.**
Figure 4 shows that the gains on
memory-dependent tasks extend to the physical robot.
M2-WAM achieves
88.7% average success, exceeding LingBot-VA, the strongest baseline,
by 29.3 percentage points. The improvement holds across all three
tasks.
Relative to Fast-WAM, the average gain is 84.0 percentage points,
supporting the benefit of augmenting the backbone with historical
context for these tasks.

**真实实验。** 图 4 表明，记忆依赖任务上的收益可以延伸到实体机器人。M²-WAM 的平均成功率为 88.7%，超过最强基线 LingBot-VA 29.3 个百分点。三个任务上均有提升。相对 Fast-WAM，平均提高 84.0 个百分点，支持在这些任务中为主干补充历史上下文的价值。

### m2-wam-b073 · S4.F4

![原图](../../web/public/papers/m2-wam/assets/fig4.svg)

Figure 4: **Results on real-world tasks.
M2-WAM achieves the highest success on all three tasks,
with the largest margin over LingBot-VA on Put Back Block.**

图 4：**真实任务结果。M²-WAM 在三个任务上都取得最高成功率，相对 LingBot-VA 的最大优势出现在 Put Back Block。**

### m2-wam-b074 · S4.F5

![原图](../../web/public/papers/m2-wam/assets/fig5.svg)

Figure 5: **Inference efficiency as trajectories grow.
Inference latency (left) and peak GPU memory usage (right).
Both costs stabilize for M2-WAM as history accumulates.**

图 5：**轨迹增长时的推理效率。左：推理延迟；右：GPU 显存峰值。随着历史累积，M²-WAM 的两项开销都会趋于稳定。**

### m2-wam-b075 · S4.SS3

4.3 Memory Design Ablations

4.3 记忆设计消融

### m2-wam-b076 · S4.SS3.p1.1

We compare five memory variants on MIKASA-Robo and RMBench
in Table 1 and Table 2 to assess memory
timescales, modality-specific processing, and history consolidation.
All variants share the full model’s training data and optimization budget.

表 1、表 2 在 MIKASA-Robo 和 RMBench 上比较五种记忆变体，检验记忆时间尺度、模态专属处理及历史整合的作用。所有变体与完整模型使用相同训练数据和优化预算。

### m2-wam-b077 · S4.SS3.p2.1

**Memory hierarchy.**
The full hierarchy outperforms either memory timescale alone
on average across benchmarks.
*w/o-LTM* retains the STMs and visual anchor, whereas
*w/o-STM* stores history only in associative states.
Their RMBench averages fall from 65.78% to 38.89% and 22.33%,
respectively, supporting the combination of explicit recent context
and compressed longer-term history.
Without LTM, success on the four $M(n)$ tasks drops from 49.0%
to 9.75%, highlighting the importance of retention beyond the
recent window.
On MIKASA-Robo, removing LTM lowers the
RememberColor3/5/9 average from 68.3% to 45.0%, although
ShellGameTouch remains competitive.

**记忆层次。** 跨基准取平均，完整层次优于只保留任一时间尺度。*w/o-LTM* 保留短期记忆及视觉锚点，*w/o-STM* 则只用关联状态保存历史。两者在 RMBench 上的平均成功率由 65.78% 分别降至 38.89% 和 22.33%，支持同时使用显式近期上下文与压缩长期历史。去掉长期记忆后，四个 $M(n)$ 任务的成功率由 49.0% 降至 9.75%，突出了保留近期窗口之外信息的重要性。在 MIKASA-Robo 上，去掉长期记忆使 RememberColor3/5/9 平均成功率从 68.3% 降至 45.0%，尽管 ShellGameTouch 仍有竞争力。

### m2-wam-b078 · S4.SS3.p3.1

**Modality-specific memory.**
Interaction history complements visual memory, and modality separation
also matters.
Removing interaction memory reduces RMBench success to 14.33%.
*w/o modality separation* retains both visual and interaction
histories but projects executed-prefix tokens into visual KV space
for shared storage and retrieval. Success recovers to 32.22%,
but remains well below the full model.
Both variants also underperform on MIKASA-Robo, with smaller losses.
These comparisons favor retaining behavioral history through a
dedicated interaction-memory pathway alongside visual memory.

**模态专属记忆。** 交互历史可以补充视觉记忆，模态分离同样重要。去掉交互记忆后，RMBench 成功率降至 14.33%。*w/o modality separation* 保留视觉和交互历史，但将执行前缀 token 投影进视觉 KV 空间，共享存储与检索。成功率恢复到 32.22%，但仍明显低于完整模型。两种变体在 MIKASA-Robo 上也较差，不过下降较小。这些比较支持在视觉记忆之外，通过独立交互记忆路径保留行为历史。

### m2-wam-b079 · S4.SS3.p4.1

**Uncompressed history.**
Retaining more history alone does not ensure better decisions.
*Full-history memory* stores all sampled visual KV entries
and executed prefixes without eviction or associative consolidation.
It achieves 59.8% on MIKASA-Robo and only 3.89% on RMBench,
well below the full model on both benchmarks.
The RMBench result is also slightly below Fast-WAM (4.56%).
Accumulated historical tokens may dilute attention to current
observations and make task-relevant
context harder to retrieve.

**不压缩的历史。** 仅仅保留更多历史，并不保证决策更好。*Full-history memory* 保存全部采样视觉 KV 和执行前缀，不移出条目，也不进行关联式整合。它在 MIKASA-Robo 上为 59.8%，在 RMBench 上仅为 3.89%，两个基准都明显低于完整模型。RMBench 结果甚至略低于 Fast-WAM 的 4.56%。累积历史 token 可能分散对当前观测的注意力，使任务相关上下文更难被检索。

### m2-wam-b080 · S4.SS4

4.4 In-depth Analysis

4.4 深入分析

### m2-wam-b081 · S4.SS4.SSS1

4.4.1 Inference Efficiency and Scalability

4.4.1 推理效率与可扩展性

### m2-wam-b082 · S4.SS4.SSS1.p1.1

Figure 5 shows that M2-WAM
adds bounded inference overhead to Fast-WAM.
After an initial increase, latency and GPU memory usage stabilize
as trajectories grow: bounded FIFOs and fixed-size associative states
incorporate new history without expanding storage or retrieval context.
For real-world inference, both models use precomputed text embeddings
without loading the text encoder. For GPU memory measurements, we
replace LingBot-VA’s default KV cache preallocation with on-demand
allocation.

图 5 表明，M²-WAM 相对 Fast-WAM 增加的是有界推理开销。延迟和 GPU 显存占用在初期增长后，会随着轨迹继续延长而稳定下来：有界 FIFO 和固定大小关联状态不断接纳新历史，却不扩大存储或检索上下文。真实推理中，两个模型都使用预先计算的文本嵌入，不加载文本编码器。测量 GPU 显存时，我们把 LingBot-VA 默认预分配的 KV 缓存改成按需分配。

### m2-wam-b083 · S4.SS4.SSS2

4.4.2 Effect of Memory Retrieval on Decision-Making

4.4.2 记忆检索对决策的影响

### m2-wam-b084 · S4.SS4.SSS2.p1.1

For each task, we compare full retrieval with STM retrieval,
LTM retrieval, or both disabled, using a fixed checkpoint and
30 matched-seed rollouts per condition.
All interventions affect visual and interaction memory while
retaining the initial visual anchor.
In Figure 6, full retrieval
performs best on all five MIKASA-Robo tasks.
Disabling both particularly degrades RememberColor performance,
while retaining either level recovers much of the lost performance.
Disabling LTM consistently causes larger drops than disabling STM,
highlighting the contribution of consolidated history.
Across the RememberColor tasks, combining both memory levels
provides increasing gains over LTM retrieval alone as the number
of candidate colors grows, suggesting complementary contributions.

对每个任务，固定检查点，每种条件运行 30 个使用匹配种子的回合，比较完整检索、关闭短期检索、关闭长期检索以及同时关闭两者。所有干预同时作用于视觉和交互记忆，但保留初始视觉锚点。图 6 中，完整检索在全部五个 MIKASA-Robo 任务上最好。同时关闭两种检索尤其损害 RememberColor，而保留任一层次都能恢复相当一部分性能。关闭长期记忆带来的下降始终大于关闭短期记忆，表明整合后的历史有重要贡献。在 RememberColor 任务中，候选颜色越多，两个记忆层次联合使用相对只读取长期记忆的收益越大，说明二者存在互补贡献。

### m2-wam-b085 · S4.F6

![原图](../../web/public/papers/m2-wam/assets/fig6.svg)

Figure 6: **Effect of memory retrieval on task success.
Full retrieval performs best on all five MIKASA-Robo tasks,
while disabling both memory levels causes the largest decline.**

图 6：**记忆检索对任务成功率的影响。完整检索在全部五个 MIKASA-Robo 任务上最好，同时关闭两个记忆层次的检索导致最大下降。**

### m2-wam-b086 · S4.SS4.SSS3

4.4.3 Qualitative Analysis

4.4.3 定性分析

### m2-wam-b087 · S4.SS4.SSS3.p1.1

Figure 7 compares the policies on real-world
Put Back Block. Both grasp the block, but Fast-WAM selects an incorrect
placement location, whereas M2-WAM reaches the correct target.
This contrast suggests that historical context supports target selection
after grasping.
Additional qualitative examples are in
Appendix D.

图 7 在真实 Put Back Block 任务上比较两个策略。两者都能抓起积木，但 Fast-WAM 选择了错误放置位置，M²-WAM 则到达正确目标。这一对比说明，历史上下文有助于抓取后的目标选择。更多定性案例见附录 D。

### m2-wam-b088 · S4.F7

![原图](../../web/public/papers/m2-wam/assets/fig7.png)

Figure 7: **Qualitative comparison on Put Back Block.
(a) Fast-WAM selects an incorrect placement location.
(b) M2-WAM selects the correct target and succeeds.**

图 7：**Put Back Block 的定性比较。(a) Fast-WAM 选择错误的放置位置。(b) M²-WAM 选对目标并成功完成任务。**

### m2-wam-b089 · S5

5 Conclusion

5 结论

### m2-wam-b090 · S5.p1.1

We present M2-WAM, a world-action model with
hierarchical visual and interaction memories.
The two pathways preserve dense visual context and encode executed
action prefixes into compact temporal representations, respectively.
Recent entries are retained explicitly, while older ones are consolidated
into fixed-size associative states through adapted gated delta updates.
Layer-wise retrieval brings both memory levels into action generation
with bounded online storage and retrieval costs.
Simulation and real-world experiments show improved memory-dependent
manipulation while largely preserving general manipulation performance.
These findings support modality-specific memory organization and
retrieval across timescales as a promising direction for memory-augmented
world-action modeling.

本文提出具有分层视觉与交互记忆的世界—动作模型 M²-WAM。两条路径分别保留稠密视觉上下文，以及由已执行动作前缀编码得到的紧凑时间表示。近期条目显式保留，更早条目通过调整后的门控增量更新汇入固定大小关联状态。逐层检索将两级记忆纳入动作生成，同时保持有界在线存储和检索成本。仿真与真实实验显示，该模型改善了依赖记忆的操作，并基本保留一般操作性能。这些发现支持将按模态组织记忆和跨时间尺度检索，作为记忆增强世界—动作建模的一个有潜力方向。

### m2-wam-b091 · bib

References

参考文献（书目信息保留原文，以便检索核对）

### m2-wam-b092 · bib.bib33

[1]
R. C. Atkinson and R. M. Shiffrin (1968)

Human memory: a proposed system and its control processes.

In Psychology of Learning and Motivation,

pp. 89–195.

External Links: [Document](https://dx.doi.org/10.1016/s0079-7421%2808%2960422-3),
[Link](http://dx.doi.org/10.1016/S0079-7421(08)60422-3),
ISBN 9780125433020,
ISSN 0079-7421

Cited by: §1.

[1]
R. C. Atkinson and R. M. Shiffrin (1968)

Human memory: a proposed system and its control processes.

In Psychology of Learning and Motivation,

pp. 89–195.

External Links: [Document](https://dx.doi.org/10.1016/s0079-7421%2808%2960422-3),
[Link](http://dx.doi.org/10.1016/S0079-7421(08)60422-3),
ISBN 9780125433020,
ISSN 0079-7421

Cited by: §1.

### m2-wam-b093 · bib.bib8

[2]
H. Bi, H. Tan, S. Xie, Z. Wang, S. Huang, H. Liu, R. Zhao, Y. Feng, C. Xiang, Y. Rong, H. Zhao, H. Liu, Z. Su, L. Ma, H. Su, and J. Zhu (2026)

Motus: a unified latent action world model.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 35101–35113.

Cited by: §2.1,
Table 3.

[2]
H. Bi, H. Tan, S. Xie, Z. Wang, S. Huang, H. Liu, R. Zhao, Y. Feng, C. Xiang, Y. Rong, H. Zhao, H. Liu, Z. Su, L. Ma, H. Su, and J. Zhu (2026)

Motus: a unified latent action world model.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 35101–35113.

Cited by: §2.1,
Table 3.

### m2-wam-b094 · bib.bib27

[3]
K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025)

$\pi_{0.5}$: A vision-language-action model with open-world generalization.

In Conference on Robot Learning,

Proceedings of Machine Learning Research, Vol. 305, pp. 17–40.

External Links: [Link](https://proceedings.mlr.press/v305/black25a.html)

Cited by: Table 2,
Table 3.

[3]
K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025)

$\pi_{0.5}$: A vision-language-action model with open-world generalization.

In Conference on Robot Learning,

Proceedings of Machine Learning Research, Vol. 305, pp. 17–40.

External Links: [Link](https://proceedings.mlr.press/v305/black25a.html)

Cited by: Table 2,
Table 3.

### m2-wam-b095 · bib.bib26

[4]
K. Black, N. Brown, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, L. Smith, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2025)

$\pi_{0}$: A vision-language-action flow model for general robot control.

In Proceedings of Robotics: Science and Systems,

Los Angeles, CA, USA.

External Links: [Document](https://dx.doi.org/10.15607/RSS.2025.XXI.010)

Cited by: Table 1,
Table 3.

[4]
K. Black, N. Brown, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, L. Smith, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2025)

$\pi_{0}$: A vision-language-action flow model for general robot control.

In Proceedings of Robotics: Science and Systems,

Los Angeles, CA, USA.

External Links: [Document](https://dx.doi.org/10.15607/RSS.2025.XXI.010)

Cited by: Table 1,
Table 3.

### m2-wam-b096 · bib.bib38

[5]
J. Cen, Y. Guo, H. Li, L. Li, Y. Lyu, M. Wei, Z. Xiao, S. Yang, Y. Yang, Y. Ye, S. Zhang, and D. Zheng (2026)

WorldBridge: bridging video and action for task generalization in world action models.

arXiv preprint arXiv:2610.40748.

External Links: 2610.40748,
[Link](https://arxiv.org/abs/2610.40748)

Cited by: §2.1,
§2.2.

[5]
J. Cen, Y. Guo, H. Li, L. Li, Y. Lyu, M. Wei, Z. Xiao, S. Yang, Y. Yang, Y. Ye, S. Zhang, and D. Zheng (2026)

WorldBridge: bridging video and action for task generalization in world action models.

arXiv preprint arXiv:2610.40748.

External Links: 2610.40748,
[Link](https://arxiv.org/abs/2610.40748)

Cited by: §2.1,
§2.2.

### m2-wam-b097 · bib.bib7

[6]
J. Cen, C. Yu, H. Yuan, Y. Jiang, S. Huang, J. Guo, X. Li, Y. Song, H. Luo, F. Wang, D. Zhao, and H. Chen (2025)

WorldVLA: towards autoregressive action world model.

arXiv preprint arXiv:2506.21539.

External Links: 2506.21539,
[Link](https://arxiv.org/abs/2506.21539)

Cited by: §2.1.

[6]
J. Cen, C. Yu, H. Yuan, Y. Jiang, S. Huang, J. Guo, X. Li, Y. Song, H. Luo, F. Wang, D. Zhao, and H. Chen (2025)

WorldVLA: towards autoregressive action world model.

arXiv preprint arXiv:2506.21539.

External Links: 2506.21539,
[Link](https://arxiv.org/abs/2506.21539)

Cited by: §2.1.

### m2-wam-b098 · bib.bib5

[7]
C. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024)

GR-2: a generative video-language-action model with web-scale knowledge for robot manipulation.

arXiv preprint arXiv:2410.06158.

External Links: 2410.06158,
[Link](https://arxiv.org/abs/2410.06158)

Cited by: §2.1.

[7]
C. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024)

GR-2: a generative video-language-action model with web-scale knowledge for robot manipulation.

arXiv preprint arXiv:2410.06158.

External Links: 2410.06158,
[Link](https://arxiv.org/abs/2410.06158)

Cited by: §2.1.

### m2-wam-b099 · bib.bib32

[8]
T. Chen, Z. Chen, B. Chen, Z. Cai, Y. Liu, Z. Li, Q. Liang, X. Lin, Y. Ge, Z. Gu, W. Deng, Y. Guo, T. Nian, X. Xie, Q. Chen, K. Su, T. Xu, G. Liu, M. Hu, H. Gao, K. Wang, Z. Liang, Y. Qin, X. Yang, P. Luo, and Y. Mu (2026)

RoboTwin 2.0: a scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.

In International Conference on Machine Learning,

Proceedings of Machine Learning Research, Vol. 306, pp. 13673–13699.

External Links: [Link](https://proceedings.mlr.press/v306/chen26j.html)

Cited by: §1,
§4.1.

[8]
T. Chen, Z. Chen, B. Chen, Z. Cai, Y. Liu, Z. Li, Q. Liang, X. Lin, Y. Ge, Z. Gu, W. Deng, Y. Guo, T. Nian, X. Xie, Q. Chen, K. Su, T. Xu, G. Liu, M. Hu, H. Gao, K. Wang, Z. Liang, Y. Qin, X. Yang, P. Luo, and Y. Mu (2026)

RoboTwin 2.0: a scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.

In International Conference on Machine Learning,

Proceedings of Machine Learning Research, Vol. 306, pp. 13673–13699.

External Links: [Link](https://proceedings.mlr.press/v306/chen26j.html)

Cited by: §1,
§4.1.

### m2-wam-b100 · bib.bib31

[9]
T. Chen, Y. Wang, M. Li, Y. Qin, H. Shi, Z. Li, Y. Hu, Y. Zhang, K. Wang, Y. Chen, H. Wang, J. Wang, T. Yang, R. Xu, R. Wu, Y. Mu, Y. Yang, H. Dong, and P. Luo (2026)

RMBench: memory-dependent robotic manipulation benchmark with insights into policy design.

arXiv preprint arXiv:2603.01229.

Cited by: §B.1,
§1,
§4.1,
Table 2,
Table 2,
Table 2.

[9]
T. Chen, Y. Wang, M. Li, Y. Qin, H. Shi, Z. Li, Y. Hu, Y. Zhang, K. Wang, Y. Chen, H. Wang, J. Wang, T. Yang, R. Xu, R. Wu, Y. Mu, Y. Yang, H. Dong, and P. Luo (2026)

RMBench: memory-dependent robotic manipulation benchmark with insights into policy design.

arXiv preprint arXiv:2603.01229.

Cited by: §B.1,
§1,
§4.1,
Table 2,
Table 2,
Table 2.

### m2-wam-b101 · bib.bib30

[10]
E. Cherepanov, N. Kachaev, A. Kovalev, and A. I. Panov (2026)

Memory, benchmark & robots: a benchmark for solving complex tasks with reinforcement learning.

In International Conference on Learning Representations,

External Links: [Link](https://openreview.net/forum?id=9cLPurIZMj)

Cited by: §1,
§1,
§4.1.

[10]
E. Cherepanov, N. Kachaev, A. Kovalev, and A. I. Panov (2026)

Memory, benchmark & robots: a benchmark for solving complex tasks with reinforcement learning.

In International Conference on Learning Representations,

External Links: [Link](https://openreview.net/forum?id=9cLPurIZMj)

Cited by: §1,
§1,
§4.1.

### m2-wam-b102 · bib.bib4

[11]
Y. Du, S. Yang, B. Dai, H. Dai, O. Nachum, J. Tenenbaum, D. Schuurmans, and P. Abbeel (2023)

Learning universal policies via text-guided video generation.

In Advances in Neural Information Processing Systems,

Vol. 36, pp. 9156–9172.

External Links: [Document](https://dx.doi.org/10.52202/075280-0403),
[Link](https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf)

Cited by: §2.1.

[11]
Y. Du, S. Yang, B. Dai, H. Dai, O. Nachum, J. Tenenbaum, D. Schuurmans, and P. Abbeel (2023)

Learning universal policies via text-guided video generation.

In Advances in Neural Information Processing Systems,

Vol. 36, pp. 9156–9172.

External Links: [Document](https://dx.doi.org/10.52202/075280-0403),
[Link](https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf)

Cited by: §2.1.

### m2-wam-b103 · bib.bib15

[12]
Y. Gao, J. J. Liu, S. Li, and S. Song (2026)

Gated Memory Policy: in-context memorization and adaptation.

arXiv preprint arXiv:2604.18933.

External Links: 2604.18933,
[Link](https://arxiv.org/abs/2604.18933)

Cited by: §2.2,
Table 1.

[12]
Y. Gao, J. J. Liu, S. Li, and S. Song (2026)

Gated Memory Policy: in-context memorization and adaptation.

arXiv preprint arXiv:2604.18933.

External Links: 2604.18933,
[Link](https://arxiv.org/abs/2604.18933)

Cited by: §2.2,
Table 1.

### m2-wam-b104 · bib.bib21

[13]
X. Guo, C. Jiang, H. B. Kim, Y. Han, Y. Sun, Y. Xiao, and J. Yang (2026)

Chameleon: control-indexed prospective memory for visuomotor manipulation.

In Conference on Robot Learning,

Proceedings of Machine Learning Research.

Cited by: §1.

[13]
X. Guo, C. Jiang, H. B. Kim, Y. Han, Y. Sun, Y. Xiao, and J. Yang (2026)

Chameleon: control-indexed prospective memory for visuomotor manipulation.

In Conference on Robot Learning,

Proceedings of Machine Learning Research.

Cited by: §1.

### m2-wam-b105 · bib.bib25

[14]
A. Hatamizadeh, Y. Choi, and J. Kautz (2026)

Gated DeltaNet-2: decoupling erase and write in linear attention.

arXiv preprint arXiv:2605.22791.

Cited by: §A.3,
§1,
§2.2,
§3.3.

[14]
A. Hatamizadeh, Y. Choi, and J. Kautz (2026)

Gated DeltaNet-2: decoupling erase and write in linear attention.

arXiv preprint arXiv:2605.22791.

Cited by: §A.3,
§1,
§2.2,
§3.3.

### m2-wam-b106 · bib.bib48

[15]
Y. Hu, Y. Guo, P. Wang, X. Chen, Y. Wang, J. Zhang, K. Sreenath, C. Lu, and J. Chen (2025)

Video prediction policy: a generalist robot policy with predictive visual representations.

In International Conference on Machine Learning,

Proceedings of Machine Learning Research, Vol. 267, pp. 24328–24346.

External Links: [Link](https://proceedings.mlr.press/v267/hu25g.html)

Cited by: §2.1.

[15]
Y. Hu, Y. Guo, P. Wang, X. Chen, Y. Wang, J. Zhang, K. Sreenath, C. Lu, and J. Chen (2025)

Video prediction policy: a generalist robot policy with predictive visual representations.

In International Conference on Machine Learning,

Proceedings of Machine Learning Research, Vol. 267, pp. 24328–24346.

External Links: [Link](https://proceedings.mlr.press/v267/hu25g.html)

Cited by: §2.1.

### m2-wam-b107 · bib.bib45

[16]
W. Huang, Y. Chao, A. Mousavian, M. Liu, D. Fox, K. Mo, and L. Fei-Fei (2026)

PointWorld: scaling 3D world models for in-the-wild robotic manipulation.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 20765–20779.

Cited by: §2.1.

[16]
W. Huang, Y. Chao, A. Mousavian, M. Liu, D. Fox, K. Mo, and L. Fei-Fei (2026)

PointWorld: scaling 3D world models for in-the-wild robotic manipulation.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 20765–20779.

Cited by: §2.1.

### m2-wam-b108 · bib.bib54

[17]
L. P. Kaelbling, M. L. Littman, and A. R. Cassandra (1998)

Planning and acting in partially observable stochastic domains.

Artificial Intelligence 101 (1-2), pp. 99–134.

External Links: [Document](https://dx.doi.org/10.1016/s0004-3702%2898%2900023-x),
[Link](http://dx.doi.org/10.1016/s0004-3702(98)00023-x),
ISSN 0004-3702

Cited by: §1.

[17]
L. P. Kaelbling, M. L. Littman, and A. R. Cassandra (1998)

Planning and acting in partially observable stochastic domains.

Artificial Intelligence 101 (1-2), pp. 99–134.

External Links: [Document](https://dx.doi.org/10.1016/s0004-3702%2898%2900023-x),
[Link](http://dx.doi.org/10.1016/s0004-3702(98)00023-x),
ISSN 0004-3702

Cited by: §1.

### m2-wam-b109 · bib.bib9

[18]
M. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026)

Cosmos Policy: fine-tuning video models for visuomotor control and planning.

In International Conference on Learning Representations,

Vol. 2026, pp. 71531–71552.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2026/file/748becc400a57c0e31cfe6a2e7951467-Paper-Conference.pdf)

Cited by: §2.1.

[18]
M. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026)

Cosmos Policy: fine-tuning video models for visuomotor control and planning.

In International Conference on Learning Representations,

Vol. 2026, pp. 71531–71552.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2026/file/748becc400a57c0e31cfe6a2e7951467-Paper-Conference.pdf)

Cited by: §2.1.

### m2-wam-b110 · bib.bib2

[19]
L. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026)

Causal world modeling for robot control.

arXiv preprint arXiv:2601.21998.

Cited by: §1,
§2.1,
Table 3.

[19]
L. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026)

Causal world modeling for robot control.

arXiv preprint arXiv:2601.21998.

Cited by: §1,
§2.1,
Table 3.

### m2-wam-b111 · bib.bib16

[20]
P. Li, Y. Zhu, Y. Chen, Q. Ma, Y. Xu, J. Yang, H. Guan, Y. Huang, H. Wu, X. Ma, T. Kong, L. Wang, and T. Tan (2026)

BridgeVLA++: a data-efficient, generalizable, and memory-augmented vision-language-action framework for 3D manipulation.

arXiv preprint arXiv:2608.05042.

External Links: 2608.05042,
[Link](https://arxiv.org/abs/2608.05042)

Cited by: §2.2.

[20]
P. Li, Y. Zhu, Y. Chen, Q. Ma, Y. Xu, J. Yang, H. Guan, Y. Huang, H. Wu, X. Ma, T. Kong, L. Wang, and T. Tan (2026)

BridgeVLA++: a data-efficient, generalizable, and memory-augmented vision-language-action framework for 3D manipulation.

arXiv preprint arXiv:2608.05042.

External Links: 2608.05042,
[Link](https://arxiv.org/abs/2608.05042)

Cited by: §2.2.

### m2-wam-b112 · bib.bib42

[21]
X. Li, Y. Li, Y. Wang, and S. Wang (2026)

TRM-VLA: temporal-aware chain-of-thought reasoning and memorization for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

Cited by: §2.2.

[21]
X. Li, Y. Li, Y. Wang, and S. Wang (2026)

TRM-VLA: temporal-aware chain-of-thought reasoning and memorization for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

Cited by: §2.2.

### m2-wam-b113 · bib.bib41

[22]
M. Lin, P. Ding, S. Wang, Z. Zhuang, Y. Liu, X. Tong, W. Song, S. Lyu, S. Huang, and D. Wang (2026)

HiF-VLA: hindsight, insight and foresight through motion representation for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 20732–20742.

Cited by: §1.

[22]
M. Lin, P. Ding, S. Wang, Z. Zhuang, Y. Liu, X. Tong, W. Song, S. Lyu, S. Huang, and D. Wang (2026)

HiF-VLA: hindsight, insight and foresight through motion representation for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 20732–20742.

Cited by: §1.

### m2-wam-b114 · bib.bib52

[23]
Y. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, and M. Le (2023)

Flow matching for generative modeling.

arXiv preprint arXiv:2210.02747.

External Links: 2210.02747,
[Link](https://arxiv.org/abs/2210.02747)

Cited by: §3.4.

[23]
Y. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, and M. Le (2023)

Flow matching for generative modeling.

arXiv preprint arXiv:2210.02747.

External Links: 2210.02747,
[Link](https://arxiv.org/abs/2210.02747)

Cited by: §3.4.

### m2-wam-b115 · bib.bib44

[24]
M. Liu, J. Shu, H. Chen, Z. Li, C. Zhao, J. Yang, S. Gao, H. Chen, and C. Shen (2026)

StaMo: unsupervised learning of generalizable robot motion from compact state representation.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

Cited by: §2.1.

[24]
M. Liu, J. Shu, H. Chen, Z. Li, C. Zhao, J. Yang, S. Gao, H. Chen, and C. Shen (2026)

StaMo: unsupervised learning of generalizable robot motion from compact state representation.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

Cited by: §2.1.

### m2-wam-b116 · bib.bib11

[25]
T. Ma, J. Zheng, Z. Wang, C. Jiang, A. Cui, J. Liang, and S. Yang (2026)

DiT4DiT: jointly modeling video dynamics and actions for generalizable robot control.

arXiv preprint arXiv:2603.10448.

Cited by: §2.1.

[25]
T. Ma, J. Zheng, Z. Wang, C. Jiang, A. Cui, J. Liang, and S. Yang (2026)

DiT4DiT: jointly modeling video dynamics and actions for generalizable robot control.

arXiv preprint arXiv:2603.10448.

Cited by: §2.1.

### m2-wam-b117 · bib.bib34

[26]
J. L. McClelland, B. L. McNaughton, and R. C. O’Reilly (1995)

Why there are complementary learning systems in the hippocampus and neocortex: insights from the successes and failures of connectionist models of learning and memory..

Psychological Review 102 (3), pp. 419–457.

External Links: [Document](https://dx.doi.org/10.1037/0033-295x.102.3.419),
[Link](http://dx.doi.org/10.1037/0033-295X.102.3.419),
ISSN 0033-295X

Cited by: §1.

[26]
J. L. McClelland, B. L. McNaughton, and R. C. O’Reilly (1995)

Why there are complementary learning systems in the hippocampus and neocortex: insights from the successes and failures of connectionist models of learning and memory..

Psychological Review 102 (3), pp. 419–457.

External Links: [Document](https://dx.doi.org/10.1037/0033-295x.102.3.419),
[Link](http://dx.doi.org/10.1037/0033-295X.102.3.419),
ISSN 0033-295X

Cited by: §1.

### m2-wam-b118 · bib.bib24

[27]
T. D. Pala, N. Majumder, B. Goh, R. Yee, J. Yang, L. Chen, and S. Poria (2026)

MemBodied: recurrent associative memory for vision-language-action models.

arXiv preprint arXiv:2609.28256.

External Links: [Document](https://dx.doi.org/10.48550/arXiv.2609.28256),
2609.28256,
[Link](https://arxiv.org/abs/2609.28256)

Cited by: §1,
§2.2.

[27]
T. D. Pala, N. Majumder, B. Goh, R. Yee, J. Yang, L. Chen, and S. Poria (2026)

MemBodied: recurrent associative memory for vision-language-action models.

arXiv preprint arXiv:2609.28256.

External Links: [Document](https://dx.doi.org/10.48550/arXiv.2609.28256),
2609.28256,
[Link](https://arxiv.org/abs/2609.28256)

Cited by: §1,
§2.2.

### m2-wam-b119 · bib.bib47

[28]
W. Peebles and S. Xie (2023)

Scalable diffusion models with transformers.

In Proceedings of the IEEE/CVF International Conference on Computer Vision,

pp. 4195–4205.

Cited by: §3.1.

[28]
W. Peebles and S. Xie (2023)

Scalable diffusion models with transformers.

In Proceedings of the IEEE/CVF International Conference on Computer Vision,

pp. 4195–4205.

Cited by: §3.1.

### m2-wam-b120 · bib.bib18

[29]
H. Shi, W. Li, B. Xie, Y. Wang, R. Zhou, T. Wang, X. Zhang, P. Luo, and G. Huang (2026)

MemoryVLA++: temporal modeling via memory and imagination in vision-language-action models.

arXiv preprint arXiv:2606.09827.

Cited by: §2.2,
Table 1.

[29]
H. Shi, W. Li, B. Xie, Y. Wang, R. Zhou, T. Wang, X. Zhang, P. Luo, and G. Huang (2026)

MemoryVLA++: temporal modeling via memory and imagination in vision-language-action models.

arXiv preprint arXiv:2606.09827.

Cited by: §2.2,
Table 1.

### m2-wam-b121 · bib.bib17

[30]
H. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2025)

MemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation.

arXiv preprint arXiv:2508.19236.

Cited by: §2.2,
Table 1.

[30]
H. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2025)

MemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation.

arXiv preprint arXiv:2508.19236.

Cited by: §2.2,
Table 1.

### m2-wam-b122 · bib.bib53

[31]
J. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. Liu (2024)

RoFormer: enhanced transformer with rotary position embedding.

Neurocomputing 568, pp. 127063.

External Links: [Document](https://dx.doi.org/10.1016/j.neucom.2023.127063),
[Link](http://dx.doi.org/10.1016/j.neucom.2023.127063),
ISSN 0925-2312

Cited by: §3.3.

[31]
J. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. Liu (2024)

RoFormer: enhanced transformer with rotary position embedding.

Neurocomputing 568, pp. 127063.

External Links: [Document](https://dx.doi.org/10.1016/j.neucom.2023.127063),
[Link](http://dx.doi.org/10.1016/j.neucom.2023.127063),
ISSN 0925-2312

Cited by: §3.3.

### m2-wam-b123 · bib.bib39

[32]
Y. Su, B. Lin, X. Wang, C. Zhang, X. Wu, K. Zhang, W. Jin, J. Yu, Y. Li, C. Lu, L. Yang, and X. Liu (2026)

Can world and action modeling benefit each other under unified causal training?.

arXiv preprint arXiv:2610.21095.

External Links: [Document](https://dx.doi.org/10.48550/arXiv.2610.21095),
2610.21095,
[Link](https://arxiv.org/abs/2610.21095)

Cited by: §2.1.

[32]
Y. Su, B. Lin, X. Wang, C. Zhang, X. Wu, K. Zhang, W. Jin, J. Yu, Y. Li, C. Lu, L. Yang, and X. Liu (2026)

Can world and action modeling benefit each other under unified causal training?.

arXiv preprint arXiv:2610.21095.

External Links: [Document](https://dx.doi.org/10.48550/arXiv.2610.21095),
2610.21095,
[Link](https://arxiv.org/abs/2610.21095)

Cited by: §2.1.

### m2-wam-b124 · bib.bib29

[33]
X. Sun, R. Zhang, C. Cao, Y. Sun, J. Chen, Z. Xu, B. Chen, H. Chen, Z. Yang, J. Zhu, Y. Hong, J. Xu, J. Pang, M. Yuan, and J. Chen (2026)

HiMem-WAM: hierarchical memory-gated world action models for robotic manipulation.

arXiv preprint arXiv:2606.10363.

External Links: 2606.10363,
[Link](https://arxiv.org/abs/2606.10363)

Cited by: §2.2,
Table 2.

[33]
X. Sun, R. Zhang, C. Cao, Y. Sun, J. Chen, Z. Xu, B. Chen, H. Chen, Z. Yang, J. Zhu, Y. Hong, J. Xu, J. Pang, M. Yuan, and J. Chen (2026)

HiMem-WAM: hierarchical memory-gated world action models for robotic manipulation.

arXiv preprint arXiv:2606.10363.

External Links: 2606.10363,
[Link](https://arxiv.org/abs/2606.10363)

Cited by: §2.2,
Table 2.

### m2-wam-b125 · bib.bib50

[34]
Y. Tian, S. Yang, J. Zeng, P. Wang, D. Lin, H. Dong, and J. Pang (2025)

Predictive inverse dynamics models are scalable learners for robotic manipulation.

In International Conference on Learning Representations,

Vol. 2025, pp. 92033–92052.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/e5b5c402bb7bd5e60bede6961d6fe39e-Paper-Conference.pdf)

Cited by: §2.1.

[34]
Y. Tian, S. Yang, J. Zeng, P. Wang, D. Lin, H. Dong, and J. Pang (2025)

Predictive inverse dynamics models are scalable learners for robotic manipulation.

In International Conference on Learning Representations,

Vol. 2025, pp. 92033–92052.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/e5b5c402bb7bd5e60bede6961d6fe39e-Paper-Conference.pdf)

Cited by: §2.1.

### m2-wam-b126 · bib.bib12

[35]
T. Wang, Z. Xie, H. Jia, J. Xu, T. Zhang, and K. Yu (2026)

An action is worth one patch: unified world-action modeling with PatchWAM.

arXiv preprint arXiv:2609.25961.

External Links: 2609.25961,
[Link](https://arxiv.org/abs/2609.25961)

Cited by: §2.1.

[35]
T. Wang, Z. Xie, H. Jia, J. Xu, T. Zhang, and K. Yu (2026)

An action is worth one patch: unified world-action modeling with PatchWAM.

arXiv preprint arXiv:2609.25961.

External Links: 2609.25961,
[Link](https://arxiv.org/abs/2609.25961)

Cited by: §2.1.

### m2-wam-b127 · bib.bib23

[36]
Y. Wang, P. Liu, R. Wang, X. Chen, L. Zhang, and T. Zhang (2026)

Dual-stream memory for vision-language-action policies.

arXiv preprint arXiv:2610.13262.

External Links: 2610.13262,
[Link](https://arxiv.org/abs/2610.13262)

Cited by: §2.2.

[36]
Y. Wang, P. Liu, R. Wang, X. Chen, L. Zhang, and T. Zhang (2026)

Dual-stream memory for vision-language-action policies.

arXiv preprint arXiv:2610.13262.

External Links: 2610.13262,
[Link](https://arxiv.org/abs/2610.13262)

Cited by: §2.2.

### m2-wam-b128 · bib.bib20

[37]
Z. Wang, M. Shi, C. Ni, J. Yang, M. Li, Z. Su, T. Lin, and H. Li (2026)

NativeMEM: native memory compression for long-horizon robotic manipulation.

arXiv preprint arXiv:2607.06678.

Cited by: §1,
§2.2.

[37]
Z. Wang, M. Shi, C. Ni, J. Yang, M. Li, Z. Su, T. Lin, and H. Li (2026)

NativeMEM: native memory compression for long-horizon robotic manipulation.

arXiv preprint arXiv:2607.06678.

Cited by: §1,
§2.2.

### m2-wam-b129 · bib.bib40

[38]
L. Xiao, J. Li, J. Gao, F. Ye, Y. Jin, J. Qian, J. Zhang, Y. Wu, and X. Yu (2026)

AVA-VLA: improving vision-language-action models with active visual attention.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 13453–13463.

Cited by: §1.

[38]
L. Xiao, J. Li, J. Gao, F. Ye, Y. Jin, J. Qian, J. Zhang, Y. Wu, and X. Yu (2026)

AVA-VLA: improving vision-language-action models with active visual attention.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 13453–13463.

Cited by: §1.

### m2-wam-b130 · bib.bib22

[39]
G. Yang, Z. Tu, Y. Yang, S. Mao, J. Dong, T. Chen, J. Peng, J. Xiong, J. Cao, J. Dai, W. Zhou, Y. Mu, and T. Wang (2026)

EventVLA: event-driven visual evidence memory for long-horizon vision-language-action policies.

arXiv preprint arXiv:2606.20092.

Cited by: §1.

[39]
G. Yang, Z. Tu, Y. Yang, S. Mao, J. Dong, T. Chen, J. Peng, J. Xiong, J. Cao, J. Dai, W. Zhou, Y. Mu, and T. Wang (2026)

EventVLA: event-driven visual evidence memory for long-horizon vision-language-action policies.

arXiv preprint arXiv:2606.20092.

Cited by: §1.

### m2-wam-b131 · bib.bib13

[40]
S. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026)

MemoryWAM: efficient world action modeling with persistent memory.

arXiv preprint arXiv:2606.20562.

Cited by: §1,
§2.2.

[40]
S. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026)

MemoryWAM: efficient world action modeling with persistent memory.

arXiv preprint arXiv:2606.20562.

Cited by: §1,
§2.2.

### m2-wam-b132 · bib.bib35

[41]
S. Yang, J. Kautz, and A. Hatamizadeh (2025)

Gated delta networks: improving Mamba2 with delta rule.

In International Conference on Learning Representations,

External Links: [Link](https://openreview.net/forum?id=r8H7xhYPwz)

Cited by: §1,
§2.2.

[41]
S. Yang, J. Kautz, and A. Hatamizadeh (2025)

Gated delta networks: improving Mamba2 with delta rule.

In International Conference on Learning Representations,

External Links: [Link](https://openreview.net/forum?id=r8H7xhYPwz)

Cited by: §1,
§2.2.

### m2-wam-b133 · bib.bib1

[42]
S. Ye, Y. Ge, K. Zheng, S. Gao, S. Yu, G. Kurian, S. Indupuru, Y. L. Tan, C. Zhu, J. Xiang, A. Malik, K. Lee, W. Liang, N. Ranawaka, J. Gu, Y. Xu, G. Wang, F. Hu, A. Narayan, J. Bjorck, J. Wang, G. Kim, D. Niu, R. Zheng, Y. Xie, J. Wu, Q. Wang, R. Julian, D. Xu, Y. Du, Y. Chebotar, S. Reed, J. Kautz, Y. Zhu, L. “. Fan, and J. Jang (2026)

World action models are zero-shot policies.

arXiv preprint arXiv:2602.15922.

External Links: 2602.15922,
[Link](https://arxiv.org/abs/2602.15922)

Cited by: §1,
§2.1.

[42]
S. Ye, Y. Ge, K. Zheng, S. Gao, S. Yu, G. Kurian, S. Indupuru, Y. L. Tan, C. Zhu, J. Xiang, A. Malik, K. Lee, W. Liang, N. Ranawaka, J. Gu, Y. Xu, G. Wang, F. Hu, A. Narayan, J. Bjorck, J. Wang, G. Kim, D. Niu, R. Zheng, Y. Xie, J. Wu, Q. Wang, R. Julian, D. Xu, Y. Du, Y. Chebotar, S. Reed, J. Kautz, Y. Zhu, L. “. Fan, and J. Jang (2026)

World action models are zero-shot policies.

arXiv preprint arXiv:2602.15922.

External Links: 2602.15922,
[Link](https://arxiv.org/abs/2602.15922)

Cited by: §1,
§2.1.

### m2-wam-b134 · bib.bib19

[43]
C. Yin, W. Xu, J. Yang, S. Tam, H. Liu, Y. Yao, X. Zeng, J. Cui, Y. Wang, Z. Yin, and Y. Lin (2026)

SimpleMemVLA: a simple but effective native-video memory for vision-language-action models.

arXiv preprint arXiv:2609.05533.

Cited by: §B.1,
§2.2,
Table 1.

[43]
C. Yin, W. Xu, J. Yang, S. Tam, H. Liu, Y. Yao, X. Zeng, J. Cui, Y. Wang, Z. Yin, and Y. Lin (2026)

SimpleMemVLA: a simple but effective native-video memory for vision-language-action models.

arXiv preprint arXiv:2609.05533.

Cited by: §B.1,
§2.2,
Table 1.

### m2-wam-b135 · bib.bib3

[44]
T. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026)

Fast-WAM: do world action models need test-time future imagination?.

arXiv preprint arXiv:2603.16666.

External Links: [Link](https://arxiv.org/abs/2603.16666)

Cited by: §A.1,
§1,
§2.1,
§3.4,
§4.2,
Table 1,
Table 2,
Table 3.

[44]
T. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026)

Fast-WAM: do world action models need test-time future imagination?.

arXiv preprint arXiv:2603.16666.

External Links: [Link](https://arxiv.org/abs/2603.16666)

Cited by: §A.1,
§1,
§2.1,
§3.4,
§4.2,
Table 1,
Table 2,
Table 3.

### m2-wam-b136 · bib.bib51

[45]
R. Zhang, M. Dong, Y. Zhang, L. Heng, X. Chi, G. Dai, L. Du, Y. Du, and S. Zhang (2025)

MoLe-VLA: dynamic layer-skipping vision language action model via mixture-of-layers for efficient robot manipulation.

arXiv preprint arXiv:2503.20384.

External Links: 2503.20384,
[Link](https://arxiv.org/abs/2503.20384)

Cited by: §2.1.

[45]
R. Zhang, M. Dong, Y. Zhang, L. Heng, X. Chi, G. Dai, L. Du, Y. Du, and S. Zhang (2025)

MoLe-VLA: dynamic layer-skipping vision language action model via mixture-of-layers for efficient robot manipulation.

arXiv preprint arXiv:2503.20384.

External Links: 2503.20384,
[Link](https://arxiv.org/abs/2503.20384)

Cited by: §2.1.

### m2-wam-b137 · bib.bib43

[46]
Z. Zhang, S. Yang, Q. Hu, L. J. Huang, J. Hou, Y. Sun, Y. Lu, and S. Han (2026)

ForeAct: steering your VLA with efficient visual foresight planning.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 37195–37205.

Cited by: §2.1.

[46]
Z. Zhang, S. Yang, Q. Hu, L. J. Huang, J. Hou, Y. Sun, Y. Lu, and S. Han (2026)

ForeAct: steering your VLA with efficient visual foresight planning.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 37195–37205.

Cited by: §2.1.

### m2-wam-b138 · bib.bib46

[47]
Q. Zhao, Y. Lu, M. J. Kim, Z. Fu, Z. Zhang, Y. Wu, Z. Li, Q. Ma, S. Han, C. Finn, A. Handa, T. Lin, G. Wetzstein, M. Liu, and D. Xiang (2025)

CoT-VLA: visual chain-of-thought reasoning for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 1702–1713.

Cited by: §2.1.

[47]
Q. Zhao, Y. Lu, M. J. Kim, Z. Fu, Z. Zhang, Y. Wu, Z. Li, Q. Ma, S. Han, C. Finn, A. Handa, T. Lin, G. Wetzstein, M. Liu, and D. Xiang (2025)

CoT-VLA: visual chain-of-thought reasoning for vision-language-action models.

In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,

pp. 1702–1713.

Cited by: §2.1.

### m2-wam-b139 · bib.bib10

[48]
W. Zhao, H. Jiang, X. Shi, L. Liu, F. Huang, Z. Su, W. Sui, and X. Wang (2026)

Faster-WAM: efficient inference-time future conditioning for robust world action models.

arXiv preprint arXiv:2608.04404.

Cited by: §2.1.

[48]
W. Zhao, H. Jiang, X. Shi, L. Liu, F. Huang, Z. Su, W. Sui, and X. Wang (2026)

Faster-WAM: efficient inference-time future conditioning for robust world action models.

arXiv preprint arXiv:2608.04404.

Cited by: §2.1.

### m2-wam-b140 · bib.bib14

[49]
X. Zhao, Y. Shan, T. Yang, R. Lei, Y. Zhao, J. Fan, Z. Feng, and P. Jia (2026)

DRAM: delta-rule recurrent associative memory for robot manipulation policies.

arXiv preprint arXiv:2609.32453.

External Links: 2609.32453,
[Link](https://arxiv.org/abs/2609.32453)

Cited by: §1,
§2.2,
Table 2.

[49]
X. Zhao, Y. Shan, T. Yang, R. Lei, Y. Zhao, J. Fan, Z. Feng, and P. Jia (2026)

DRAM: delta-rule recurrent associative memory for robot manipulation policies.

arXiv preprint arXiv:2609.32453.

External Links: 2609.32453,
[Link](https://arxiv.org/abs/2609.32453)

Cited by: §1,
§2.2,
Table 2.

### m2-wam-b141 · bib.bib36

[50]
Y. Zhao, D. Huang, C. Wang, C. Yang, and Z. Jiang (2026)

ActMem-VLA: action-history memory with dual-expert denoising for long-horizon vision-language-action policies.

arXiv preprint arXiv:2609.37307.

External Links: 2609.37307,
[Link](https://arxiv.org/abs/2609.37307)

Cited by: §1,
§2.2.

[50]
Y. Zhao, D. Huang, C. Wang, C. Yang, and Z. Jiang (2026)

ActMem-VLA: action-history memory with dual-expert denoising for long-horizon vision-language-action policies.

arXiv preprint arXiv:2609.37307.

External Links: 2609.37307,
[Link](https://arxiv.org/abs/2609.37307)

Cited by: §1,
§2.2.

### m2-wam-b142 · bib.bib28

[51]
J. Zheng, J. Li, Z. Wang, D. Liu, X. Kang, Y. Feng, Y. Zheng, J. Zou, Y. Chen, J. Zeng, Y. Zhang, J. Pang, J. Liu, T. Wang, and X. Zhan (2025)

X-VLA: soft-prompted transformer as scalable cross-embodiment vision-language-action model.

arXiv preprint arXiv:2510.10274.

Cited by: Table 2,
Table 3.

[51]
J. Zheng, J. Li, Z. Wang, D. Liu, X. Kang, Y. Feng, Y. Zheng, J. Zou, Y. Chen, J. Zeng, Y. Zhang, J. Pang, J. Liu, T. Wang, and X. Zhan (2025)

X-VLA: soft-prompted transformer as scalable cross-embodiment vision-language-action model.

arXiv preprint arXiv:2510.10274.

Cited by: Table 2,
Table 3.

### m2-wam-b143 · bib.bib49

[52]
R. Zheng, Y. Liang, S. Huang, J. Gao, H. Daumé III, A. Kolobov, F. Huang, and J. Yang (2025)

TraceVLA: visual trace prompting enhances spatial-temporal awareness for generalist robotic policies.

In International Conference on Learning Representations,

Vol. 2025, pp. 54277–54296.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/8667f264f88c7938a73a53ab01eb1327-Paper-Conference.pdf)

Cited by: §1.

[52]
R. Zheng, Y. Liang, S. Huang, J. Gao, H. Daumé III, A. Kolobov, F. Huang, and J. Yang (2025)

TraceVLA: visual trace prompting enhances spatial-temporal awareness for generalist robotic policies.

In International Conference on Learning Representations,

Vol. 2025, pp. 54277–54296.

External Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/8667f264f88c7938a73a53ab01eb1327-Paper-Conference.pdf)

Cited by: §1.

### m2-wam-b144 · bib.bib37

[53]
Y. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026)

Action-effect memory pretraining for robot manipulation.

arXiv preprint arXiv:2606.12499.

External Links: 2606.12499,
[Link](https://arxiv.org/abs/2606.12499)

Cited by: §1,
§2.2.

[53]
Y. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026)

Action-effect memory pretraining for robot manipulation.

arXiv preprint arXiv:2606.12499.

External Links: 2606.12499,
[Link](https://arxiv.org/abs/2606.12499)

Cited by: §1,
§2.2.

### m2-wam-b145 · bib.bib6

[54]
C. Zhu, R. Yu, S. Feng, B. Burchfiel, P. Shah, and A. Gupta (2025)

Unified world models: coupling video and action diffusion for pretraining on large robotic datasets.

In Proceedings of Robotics: Science and Systems,

Cited by: §2.1.

[54]
C. Zhu, R. Yu, S. Feng, B. Burchfiel, P. Shah, and A. Gupta (2025)

Unified world models: coupling video and action diffusion for pretraining on large robotic datasets.

In Proceedings of Robotics: Science and Systems,

Cited by: §2.1.

### m2-wam-b146 · p3.1

Supplementary Material

Supplementary Material

### m2-wam-b147 · Ax1

Contents

目录

### m2-wam-b148 · A1

Appendix A Implementation and Training Details

附录 A 实现与训练细节

### m2-wam-b149 · A1.p1.1

This section describes the architecture and hyperparameters of
M2-WAM and explains how memory is constructed
during training and online inference. We then detail the gated delta
updates and analyze the storage and retrieval costs of the
memory hierarchy.

本节介绍 M²-WAM 的架构和超参数，并说明训练与在线推理中如何构建记忆。随后详细解释门控增量更新，分析记忆层次的存储与检索成本。

### m2-wam-b150 · A1.SS1

A.1 Architecture and Hyperparameters

A.1 架构与超参数

### m2-wam-b151 · A1.SS1.p1.1

We retain the video and action DiT architectures of Fast-WAM
[44] and add the memory modules described in
Section 3. Table 4
summarizes the shared architecture, optimization, and inference
settings; Table 5 lists
the task-specific settings. The permanent visual anchor is
stored separately and does not occupy any of the $N$ FIFO slots.

我们保留 Fast-WAM [44] 的视频和动作 DiT 架构，并加入第 3 节的记忆模块。表 4 汇总共享架构、优化和推理设置，表 5 列出各任务专属设置。永久视觉锚点单独存储，不占用 $N$ 个 FIFO 位置。

### m2-wam-b152 · A1.SS1.p2.1

We train our policies on PPU-ZW810E accelerators, with training
resources summarized in Table 5.
Simulation inference uses NVIDIA RTX PRO 5000 Blackwell GPUs,
while real-world deployment uses a single NVIDIA RTX 3090.

策略训练使用 PPU-ZW810E 加速器，资源汇总见表 5。仿真推理使用 NVIDIA RTX PRO 5000 Blackwell，真实部署使用单张 NVIDIA RTX 3090。

### m2-wam-b153 · A1.T4

Table 4: **Shared architecture, training, and inference hyperparameters.
Noise parameters apply only when
executed-prefix augmentation is enabled.**

| Parameter | Value |
| --- | --- |
| **Base architecture** |  |
| Layers (video / action) | 30 / 30 |
| Hidden dimension (video / action) | 3,072 / 1,024 |
| FFN dimension (video / action) | 14,336 / 4,096 |
| Attention heads / head dimension | 24 / 128 in both branches |
| Proprioceptive projection | Linear, output dimension 4,096 |
| Text conditioning | Precomputed embeddings |
| VAE parameters | Frozen |
| **Memory modules** |  |
| LTM heads (visual / interaction) | 24 per layer / 4 in one shared state |
| Per-head key/value dimensions $(d_{k},d_{v})$ | $(128,128)$ |
| Writer feature dimension $d_{w}$ | 256 |
| Prefix encoder convolutions | Three Conv1d layers, 256 channels each |
| Kernel sizes / padding | $(1,3,3)$ / $(0,1,1)$ |
| Encoder activation | SiLU after each convolution |
| Encoder output | Adaptive average pooling, Linear, LayerNorm |
| Prefix tokens $P$ / dimension $d_{m}$ | 4 / 1,024 |
| Interaction reader placement | Every 5 action DiT layers; shared parameters |
| Reader output projection initialization | Zero for LTM and interaction STM readers |
| **Optimization** |  |
| Optimizer / moment coefficients | AdamW / $(0.9,0.95)$ |
| Peak learning rate / weight decay | $10^{-4}$ / $0.01$ |
| Learning-rate schedule | 5% linear warmup, then cosine decay |
| Final learning rate | 1% of peak learning rate |
| Gradient clipping | Global norm 1.0 |
| Video loss weight $\lambda_{\mathrm{vid}}$ | 1 |
| Noise-schedule shift (video / action) | 5 / 5 |
| **Memory augmentation (training only)** |  |
| Visual STM dropout probability | 0.25, per observation entry |
| Executed-prefix noise standard deviation | 0.005, in normalized action space |
| Executed-prefix noise probability | 0.5 per training sample |
| **Inference** |  |
| Action denoising steps | 10 |

表 4：**共享架构、训练和推理超参数。只有启用执行前缀增强时才使用所列噪声参数。**

| 参数 | 取值 |
| --- | --- |
| **基础架构** |  |
| 层数（视频 / 动作） | 30 / 30 |
| 隐藏维度（视频 / 动作） | 3,072 / 1,024 |
| 前馈网络维度（视频 / 动作） | 14,336 / 4,096 |
| 注意力头数 / 每头维度 | 24 / 128 两条分支相同 |
| 本体状态投影 | 线性层，输出维度 4,096 |
| 文本条件 | 预先计算的嵌入 |
| VAE 参数 | 冻结 |
| **记忆模块** |  |
| 长期记忆头数（视觉 / 交互） | 每层 24 头 / 单个共享状态 4 头 |
| 每头键/值维度 $(d_{k},d_{v})$ | $(128,128)$ |
| 写入器特征维度 $d_{w}$ | 256 |
| 前缀编码器卷积 | 三层 Conv1d，每层 256 通道 |
| 卷积核大小 / 填充 | $(1,3,3)$ / $(0,1,1)$ |
| 编码器激活 | 每层卷积后使用 SiLU |
| 编码器输出 | 自适应平均池化、线性层、层归一化 |
| 前缀 token 数 $P$ / 维度 $d_{m}$ | 4 / 1,024 |
| 交互读取器位置 | 每 5 层动作 DiT 插入一次；参数共享 |
| 读取器输出投影初始化 | 长期及交互短期读取器均初始化为零 |
| **优化** |  |
| 优化器 / 动量系数 | AdamW / $(0.9,0.95)$ |
| 峰值学习率 / 权重衰减 | $10^{-4}$ / $0.01$ |
| 学习率调度 | 前 5% 线性预热，随后余弦衰减 |
| 最终学习率 | 峰值学习率的 1% |
| 梯度裁剪 | 全局范数 1.0 |
| 视频损失权重 $\lambda_{\mathrm{vid}}$ | 1 |
| 噪声调度偏移（视频 / 动作） | 5 / 5 |
| **记忆增强（仅训练）** |  |
| 视觉短期条目丢弃概率 | 每个观测条目 0.25 |
| 执行前缀噪声标准差 | 归一化动作空间中为 0.005 |
| 执行前缀加噪概率 | 每个训练样本 0.5 |
| **推理** |  |
| 动作去噪步数 | 10 |

### m2-wam-b154 · alg1

**Algorithm 1**  Online memory maintenance

1: Policy $\pi_{\theta}$, instruction $\ell$, settings in Table 5

2: $\mathcal{Q}_{\mathrm{v}},\mathcal{Q}_{\mathrm{a}}\leftarrow[\,],[\,]$; $\mathcal{C}_{\mathrm{anchor}}\leftarrow\varnothing$

3: $\mathbf{S}_{\mathrm{v}}^{(r)}\leftarrow\mathbf{0}$ for all $r$; $\mathbf{S}_{\mathrm{a}}\leftarrow\mathbf{0}$

4: **for** each replanning step $t$ until episode termination **do**

5: Observe $o_{t}$ and compute $\mathcal{C}_{t}=\{(\mathbf{K}_{t}^{(r)},\mathbf{V}_{t}^{(r)})\}_{r}$

6: $\mathcal{M}_{t}\leftarrow(\mathcal{C}_{\mathrm{anchor}},\mathcal{Q}_{\mathrm{v}},\mathcal{Q}_{\mathrm{a}},\{\mathbf{S}_{\mathrm{v}}^{(r)}\}_{r},\mathbf{S}_{\mathrm{a}})$

7: $\mathbf{A}_{t}\sim\pi_{\theta}(\cdot\mid o_{t},\ell,\mathcal{M}_{t})$ $\triangleright$ Fixed $\mathcal{M}_{t}$

8: **if** $o_{t}$ is selected by the memory sampling stride **then**

9: **if** $|\mathcal{Q}_{\mathrm{v}}|=N$ **then**

10: Consolidate($\mathcal{Q}_{\mathrm{v}}.\operatorname{front}(),\mathcal{Q}_{\mathrm{a}}.\operatorname{front}()$)

11: **end** **if**

12: $\mathcal{Q}_{\mathrm{v}}.\operatorname{push}(\mathcal{C}_{t})$

13: $\mathcal{C}_{\mathrm{anchor}}\leftarrow\mathcal{C}_{t}$ if $\mathcal{C}_{\mathrm{anchor}}=\varnothing$

14: **end** **if**

15: Execute prefix $\mathbf{A}_{t}^{\mathrm{exec}}$ of $\mathbf{A}_{t}$

16: **if** $o_{t}$ was selected and the prefix is complete **then**

17: $\mathcal{Q}_{\mathrm{a}}.\operatorname{push}(\mathbf{A}_{t}^{\mathrm{exec}})$

18: **end** **if**

19: **end** **for**

**算法 1** 在线记忆维护

1: 策略 $\pi_\theta$、指令 $\ell$、表 5 的设置

2: $\mathcal Q_{\mathrm v},\mathcal Q_{\mathrm a}\leftarrow[\,],[\,]$；$\mathcal C_{\mathrm{anchor}}\leftarrow\varnothing$

3: 对所有 $r$，$\mathbf S_{\mathrm v}^{(r)}\leftarrow\mathbf0$；$\mathbf S_{\mathrm a}\leftarrow\mathbf0$

4: **对** 每个重新规划时刻 $t$，直到回合结束 **执行**

5: 观测 $o_t$，计算 $\mathcal C_t=\{(\mathbf K_t^{(r)},\mathbf V_t^{(r)})\}_r$

6: $\mathcal M_t\leftarrow(\mathcal C_{\mathrm{anchor}},\mathcal Q_{\mathrm v},\mathcal Q_{\mathrm a},\{\mathbf S_{\mathrm v}^{(r)}\}_r,\mathbf S_{\mathrm a})$

7: $\mathbf A_t\sim\pi_\theta(\cdot\mid o_t,\ell,\mathcal M_t)$；$\triangleright$ 记忆 $\mathcal M_t$ 保持固定

8: **如果** $o_t$ 被记忆采样步长选中，**则**

9: **如果** $|\mathcal Q_{\mathrm v}|=N$，**则**

10: Consolidate($\mathcal Q_{\mathrm v}.\operatorname{front}(),\mathcal Q_{\mathrm a}.\operatorname{front}()$)

11: **结束 if**

12: $\mathcal Q_{\mathrm v}.\operatorname{push}(\mathcal C_t)$

13: 若 $\mathcal C_{\mathrm{anchor}}=\varnothing$，令 $\mathcal C_{\mathrm{anchor}}\leftarrow\mathcal C_t$

14: **结束 if**

15: 执行 $\mathbf A_t$ 的前缀 $\mathbf A_t^{\mathrm{exec}}$

16: **如果** $o_t$ 已被选中且前缀完整执行，**则**

17: $\mathcal Q_{\mathrm a}.\operatorname{push}(\mathbf A_t^{\mathrm{exec}})$

18: **结束 if**

19: **结束 for**

### m2-wam-b155 · A1.SS2

A.2 Training and Online Memory Construction

A.2 训练与在线记忆构建

### m2-wam-b156 · A1.SS2.p1.1

**Training memory construction.**
For each training sample at replanning step $t$, we construct memory
from earlier observations and demonstrated action prefixes in the
same episode. Each sampled observation is paired with the subsequent
action prefix, all of whose commands precede the current prediction.
The most recent $N$ sampled entries populate the visual and
interaction FIFOs, with fewer entries available near the episode start.
Earlier entries are replayed chronologically from zero-initialized
LTM states under the current model parameters. The first observation
also provides the permanent visual anchor. Memory is reconstructed
for each sample from its preceding history, rather than carried
across optimization steps.

**训练记忆构建。** 对每个位于重新规划时刻 $t$ 的训练样本，从同一回合更早的观测和示范动作前缀构建记忆。每帧采样观测配对其后的动作前缀，其中所有命令都发生在当前预测之前。最近 $N$ 个采样条目填入视觉和交互 FIFO；回合开始附近可用条目会更少。更早条目则从零初始化的长期状态开始，在当前模型参数下按时间顺序重放。第一帧观测同时提供永久视觉锚点。每个样本都从自己的先前历史重建记忆，而不是跨优化步骤一直沿用。

### m2-wam-b157 · A1.SS2.p2.1

**Gradient handling.**
Historical observations are encoded independently, and their visual
KV representations are detached before memory construction.
Gradients propagate through the memory writers, readers,
executed-prefix encoder, and replayed LTM updates.
Both DiTs are trained through the current sample’s objectives,
while historical visual encoding is excluded from the backward pass.

**梯度处理。** 各历史观测独立编码，其视觉 KV 在构建记忆之前停止梯度传播。梯度经过记忆写入器、读取器、执行前缀编码器以及重放中的长期记忆更新。两个 DiT 都通过当前样本的目标参与训练，但历史视觉编码不参与反向传播。

### m2-wam-b158 · A1.SS2.p3.1

**Memory augmentation.**
Visual STM dropout masks complete observation entries at retrieval
while retaining the permanent anchor. A common mask is used across
layers and heads. Stored entries and LTM writer inputs are unchanged.
When executed-prefix augmentation is enabled, each training sample
is selected with the probability in
Table 4, and zero-mean
Gaussian noise is added to selected dimensions of its normalized
executed prefixes before encoding.
For joint-space actions in RMBench and RoboTwin 2.0, we perturb
arm joint dimensions while leaving gripper commands and padded
timesteps unchanged. Both augmentations are disabled during evaluation.

**记忆增强。** 视觉短期记忆 dropout 在检索时屏蔽完整观测条目，但保留永久锚点。不同层和头使用相同掩码。存储条目和长期记忆写入器的输入不变。启用执行前缀增强时，按表 4 的概率选取训练样本，在编码前给归一化执行前缀的选定维度加入零均值高斯噪声。对 RMBench 和 RoboTwin 2.0 的关节空间动作，只扰动机械臂关节维度，夹爪命令及填充时间步保持不变。评测时关闭两种增强。

### m2-wam-b159 · A1.T5

Table 5: **Task-specific hyperparameters. The sampling stride counts
source frames; prediction and execution lengths count action steps.
FIFO capacity excludes the permanent visual anchor.**

| Parameter | MIKASA-Robo | RMBench | RoboTwin 2.0 | Real world |
| --- | --- | --- | --- | --- |
| FIFO capacity $N$ | 4 | 16 | 16 | 16 |
| Memory sampling stride (source frames) | 4 | 16 | 16 | 16 |
| Prediction horizon $H$ (action steps) | 8 | 32 | 32 | 32 |
| Executed prefix length (action steps) | 4 | 16 | 16 | 16 |
| Batch size per device | 4 | 2 | 4 | 4 |
| Training PPUs | 32 | 64 | 64 | 16 |
| Global batch size | 128 | 128 | 256 | 64 |
| Approximate training cost (PPU-hours) | 1,660 | 1,890 | 2,760 | — |

表 5：**各任务专属超参数。采样步长按源帧计，预测和执行长度按动作步计。FIFO 容量不包含永久视觉锚点。**

| 参数 | MIKASA-Robo | RMBench | RoboTwin 2.0 | 真实任务 |
| --- | --- | --- | --- | --- |
| FIFO 容量 $N$ | 4 | 16 | 16 | 16 |
| 记忆采样步长（源帧） | 4 | 16 | 16 | 16 |
| 预测时域 $H$ （动作步） | 8 | 32 | 32 | 32 |
| 执行前缀长度 （动作步） | 4 | 16 | 16 | 16 |
| 每设备批量 | 4 | 2 | 4 | 4 |
| 训练 PPU 数 | 32 | 64 | 64 | 16 |
| 全局批量 | 128 | 128 | 256 | 64 |
| 约计训练成本（PPU 小时） | 1,660 | 1,890 | 2,760 | — |

### m2-wam-b160 · A1.SS2.p4.1

**Online memory construction.**
Algorithm 1 summarizes online memory maintenance
for the full model.
The memory bank $\mathcal{M}_{t}$ remains fixed throughout action
denoising, and updates become available at the next replanning step.
Sampled visual entries are committed after action generation,
and their interaction entries after the corresponding prefix has
been executed. The two FIFOs are aligned by source observation
before the next prediction. Only complete executed prefixes are
stored; unexecuted action tails and incomplete terminal prefixes
are omitted.

**在线记忆构建。** 算法 1 汇总完整模型的在线记忆维护流程。记忆库 $\mathcal M_t$ 在整个动作去噪过程中固定，更新到下一次重新规划才生效。采样视觉条目在动作生成后提交，对应交互条目则在动作前缀执行之后提交。下次预测之前，两个 FIFO 按来源观测对齐。只存储完整执行的前缀；未执行的动作尾部以及回合结束时未完整执行的前缀都不保留。

### m2-wam-b161 · A1.SS2.p5.1

In the algorithm, $\mathcal{Q}_{\mathrm{v}}$ and $\mathcal{Q}_{\mathrm{a}}$
denote the visual and interaction FIFOs. The operation
$\operatorname{push}$ appends an entry and evicts the oldest if
capacity $N$ is exceeded; $\operatorname{front}$ returns the oldest
entry without removing it.
$\mathcal{C}_{t}$ denotes the current layer-wise visual KV, and
$\mathcal{C}_{\mathrm{anchor}}$ stores the permanent anchor.
Consolidate updates the visual and interaction LTM states
in place from the oldest paired entries, following
Appendix A.3. Each entry retains its source-frame
metadata, omitted from the pseudocode for readability.
Action prefixes are normalized before storage.

算法中，$\mathcal Q_{\mathrm v}$ 和 $\mathcal Q_{\mathrm a}$ 分别表示视觉与交互 FIFO。$\operatorname{push}$ 追加条目，若超出容量 $N$ 则移出最老条目；$\operatorname{front}$ 返回最老条目但不移除。$\mathcal C_t$ 为当前逐层视觉 KV，$\mathcal C_{\mathrm{anchor}}$ 保存永久锚点。Consolidate 根据最老的一对条目，按照附录 A.3 原地更新视觉与交互长期状态。每个条目都保留源帧元数据，伪代码为简洁而省略。动作前缀在存入前归一化。

### m2-wam-b162 · A1.SS3

A.3 Gated Delta Update Details

A.3 门控增量更新细节

### m2-wam-b163 · A1.SS3.p1.1

This subsection expands the gated delta update in
Section 3.3.
As in the main text, $e$ indexes evicted entries, each containing
$J_{e}$ tokens indexed by $j=1,\ldots,J_{e}$.
Interaction entries contain $J_{e}=P$ tokens.
We describe one head with state
$\mathbf{S}\in\mathbb{R}^{d_{k}\times d_{v}}$, omitting modality,
layer, and head indices.

本节展开解释第 3.3 节的门控增量更新。与正文一致，$e$ 索引被移出条目，每个条目含 $J_e$ 个 token，索引 $j=1,\ldots,J_e$。交互条目包含 $J_e=P$ 个 token。以下描述状态为 $\mathbf S\in\mathbb R^{d_k\times d_v}$ 的单个头，省略模态、层和头索引。

### m2-wam-b164 · A1.SS3.p2.1

**Gate parameterization.**
Let $\mathbf{h}_{e,j}\in\mathbb{R}^{d_{w}}$ denote the writer feature,
where $d_{w}$ is the writer dimension in
Table 4.
Visual writer features are obtained by normalizing and projecting
the video DiT’s values. For an interaction entry $e$ paired with
observation $i$, the writer normalizes and projects $\mathbf{Z}_{i}$,
then adds the sinusoidal within-chunk phase encoding before
predicting keys, values, and gates.
FIFO-relative age embeddings are applied only at retrieval.
Separate bias-free projections predict the erase and write gates:

**门控参数化。** 记写入特征为 $\mathbf h_{e,j}\in\mathbb R^{d_w}$，其中 $d_w$ 是表 4 的写入器维度。视觉写入特征由视频 DiT 的值经过归一化和投影得到。对于与观测 $i$ 配对的交互条目 $e$，写入器先归一化、投影 $\mathbf Z_i$，再加入动作块内部的正弦相位编码，随后预测键、值和门控。FIFO 相对年龄嵌入只在检索时加入。擦除门与写入门分别由无偏置投影预测：

### m2-wam-b165 · A1.E9

$$
\begin{aligned}
\beta_{e,j}=\operatorname{sigmoid}(\mathbf{p}_{\beta}^{\top}\mathbf{h}_{e,j}), \\
\mathbf{w}_{e,j}=\operatorname{sigmoid}(\mathbf{W}_{w}\mathbf{h}_{e,j}).
\end{aligned}
$$
(9)

$$
\begin{aligned}
\beta_{e,j}=\operatorname{sigmoid}(\mathbf{p}_{\beta}^{\top}\mathbf{h}_{e,j}), \\
\mathbf{w}_{e,j}=\operatorname{sigmoid}(\mathbf{W}_{w}\mathbf{h}_{e,j}).
\end{aligned}
$$
(9)

### m2-wam-b166 · A1.SS3.p2.2

Here, $\mathbf{p}_{\beta}\in\mathbb{R}^{d_{w}}$ and
$\mathbf{W}_{w}\in\mathbb{R}^{d_{v}\times d_{w}}$ are learned parameters
for the selected head, producing one erase scalar and $d_{v}$ write
coefficients per token. Decay rates instead use an entry-averaged feature:

其中，$\mathbf p_\beta\in\mathbb R^{d_w}$、$\mathbf W_w\in\mathbb R^{d_v\times d_w}$ 是当前头的可学习参数，为每个 token 产生一个擦除标量和 $d_v$ 个写入系数。衰减率则使用条目内的平均特征：

### m2-wam-b167 · A1.E10

$$
\begin{aligned}
\bar{\mathbf{h}}_{e}=\frac{1}{J_{e}}\sum_{j=1}^{J_{e}}\mathbf{h}_{e,j}, \\
\boldsymbol{\lambda}_{e}=\exp(a)\,\operatorname{softplus}\bigl(F_{\lambda}(\bar{\mathbf{h}}_{e})+\mathbf{b}_{\lambda}\bigr).
\end{aligned}
$$
(10)

$$
\begin{aligned}
\bar{\mathbf{h}}_{e}=\frac{1}{J_{e}}\sum_{j=1}^{J_{e}}\mathbf{h}_{e,j}, \\
\boldsymbol{\lambda}_{e}=\exp(a)\,\operatorname{softplus}\bigl(F_{\lambda}(\bar{\mathbf{h}}_{e})+\mathbf{b}_{\lambda}\bigr).
\end{aligned}
$$
(10)

### m2-wam-b168 · A1.SS3.p2.3

The learned scalar $a$ is shared across key channels within a head,
and $\mathbf{b}_{\lambda}\in\mathbb{R}^{d_{k}}$ is a learned bias.
$F_{\lambda}:\mathbb{R}^{d_{w}}\rightarrow\mathbb{R}^{d_{k}}$ denotes
the head’s output from two consecutive bias-free
linear layers, with no intervening activation.
Gate projection in Figure 2(c) comprises
these erase, write, and decay branches.

可学习标量 $a$ 由一个头内的键通道共享，$\mathbf b_\lambda\in\mathbb R^{d_k}$ 是可学习偏置。$F_\lambda:\mathbb R^{d_w}\rightarrow\mathbb R^{d_k}$ 表示该头经过连续两层无偏置线性层的输出，两层之间没有激活函数。图 2(c) 的门控投影包含擦除、写入和衰减这三个分支。

### m2-wam-b169 · A1.SS3.p3.1

**Decay for image sequences.**
Spatial tokens within an observation share a source timestamp.
Applying temporal decay at every spatial token would compound
decay within one image, making the total decay depend on its token count.
We apply $\mathbf{D}_{e}$ once before processing the entry’s tokens.
The tokenwise implementation uses log-decay vectors
$\mathbf{g}_{e,j}\in\mathbb{R}^{d_{k}}$:

**图像序列的衰减。** 同一观测的空间 token 共享源时间戳。若每个空间 token 都作时间衰减，同一张图像内部就会反复衰减，使总衰减量依赖 token 数。我们在处理条目 token 之前只施加一次 $\mathbf D_e$。逐 token 实现使用对数衰减向量 $\mathbf g_{e,j}\in\mathbb R^{d_k}$：

### m2-wam-b170 · A1.E11

$$
\mathbf{g}_{e,j}=\begin{cases}-\Delta_{e}\boldsymbol{\lambda}_{e},&j=1,\\
\mathbf{0},&j>1.\end{cases}
$$
(11)

$$
\mathbf{g}_{e,j}=\begin{cases}-\Delta_{e}\boldsymbol{\lambda}_{e},&j=1,\\
\mathbf{0},&j>1.\end{cases}
$$
(11)

### m2-wam-b171 · A1.SS3.p3.2

Thus, $\operatorname{diag}(\exp(\mathbf{g}_{e,1}))=\mathbf{D}_{e}$,
and subsequent tokens introduce no additional temporal decay.
The interval $\Delta_{e}$ is the difference between source-frame indices
of consecutive valid written entries, divided by the memory sampling
stride, with $\Delta_{e}=1$ at the first write.
Interaction entries use their paired observations’ indices.
Decay therefore follows elapsed source time, while token updates
remain sequential and order-dependent. Applying decay before the
token updates also avoids temporally decaying information written
earlier within the same entry, as would occur if decay were
distributed across its tokens.
Appendix C.4 compares entry-level and
per-token decay on MIKASA-Robo.

因此 $\operatorname{diag}(\exp(\mathbf g_{e,1}))=\mathbf D_e$，后续 token 不再引入额外时间衰减。间隔 $\Delta_e$ 是相邻有效写入条目源帧索引的差，除以记忆采样步长；首次写入取 $\Delta_e=1$。交互条目使用配对观测的索引。因此衰减随经过的源时间变化，而 token 更新仍按顺序执行，且依赖处理顺序。先衰减、后处理 token，还可以避免将衰减分摊到 token 上时，连同一条目中刚写入的信息也再次衰减。附录 C.4 在 MIKASA-Robo 上比较条目级与逐 token 衰减。

### m2-wam-b172 · A1.SS3.p4.1

**Scalar erasure.**
Gated DeltaNet-2 uses channel-wise erase and write gates
[14]. We retain channel-wise writing but use
one erase scalar per token and head to address the numerical
instability observed with channel-wise erasure in our training runs.
After entry-level decay, each token applies the correction

**标量擦除。** Gated DeltaNet-2 使用逐通道擦除和写入门 [14]。我们保留逐通道写入，但对每个 token、每个头只使用一个擦除标量，以解决训练中观察到的逐通道擦除数值不稳定。条目级衰减之后，每个 token 施加如下修正：

### m2-wam-b173 · A1.E12

$$
\begin{aligned}
\mathbf{r}_{e,j}=\mathbf{w}_{e,j}\odot\mathbf{v}_{e,j}-\beta_{e,j}\mathbf{S}_{e,j-1}^{\top}\mathbf{k}_{e,j}, \\
\mathbf{S}_{e,j}=\mathbf{S}_{e,j-1}+\mathbf{k}_{e,j}\mathbf{r}_{e,j}^{\top},
\end{aligned}
$$
(12)

$$
\begin{aligned}
\mathbf{r}_{e,j}=\mathbf{w}_{e,j}\odot\mathbf{v}_{e,j}-\beta_{e,j}\mathbf{S}_{e,j-1}^{\top}\mathbf{k}_{e,j}, \\
\mathbf{S}_{e,j}=\mathbf{S}_{e,j-1}+\mathbf{k}_{e,j}\mathbf{r}_{e,j}^{\top},
\end{aligned}
$$
(12)

### m2-wam-b174 · A1.SS3.p4.2

where $\mathbf{r}_{e,j}\in\mathbb{R}^{d_{v}}$ is the correction vector
and $\mathbf{S}_{e,0}=\mathbf{D}_{e}\mathbf{S}_{e-1}$.
For a unit-norm key $\mathbf{k}$ and erase gate $\beta\in(0,1)$,
the erase operator
$\mathbf{I}-\beta\mathbf{k}\mathbf{k}^{\top}$ has eigenvalue
$1-\beta$ along $\mathbf{k}$ and eigenvalue $1$ in orthogonal
directions. Its spectral norm is therefore at most one.
The channel-wise counterpart is generally asymmetric and does not
have this spectral-norm guarantee. Together with
$\|\mathbf{D}_{e}\|_{2}\leq 1$, scalar erasure makes direct propagation
of the previous state non-expansive for fixed keys and gates.
This property concerns the propagated state; additive writes
can still increase its norm.
Appendix C.3 provides numerical diagnostics
comparing channel-wise and scalar erasure.

其中，$\mathbf r_{e,j}\in\mathbb R^{d_v}$ 是修正向量，$\mathbf S_{e,0}=\mathbf D_e\mathbf S_{e-1}$。对单位范数键 $\mathbf k$ 和擦除门 $\beta\in(0,1)$，擦除算子 $\mathbf I-\beta\mathbf k\mathbf k^\top$ 在 $\mathbf k$ 方向上的特征值为 $1-\beta$，在正交方向上的特征值为 1。所以其谱范数至多为 1。对应的逐通道算子通常不对称，不具有这一谱范数保证。结合 $\|\mathbf D_e\|_2\leq1$，在键和门控固定时，标量擦除保证旧状态的直接传播不会被放大。这一性质针对传播过来的状态；加性写入仍可能增加状态范数。附录 C.3 提供了逐通道和标量擦除的数值诊断比较。

### m2-wam-b175 · A1.SS3.p5.1

**State handling.**
Padded entries leave both the state and its source timestamp
unchanged. An empty history is represented by a zero state.
Retrieval reads the stored state without updating or decaying it.

**状态处理。** 填充条目既不改变状态，也不改变源时间戳。空历史用零状态表示。检索只读取已存状态，不更新，也不施加衰减。

### m2-wam-b176 · A1.SS4

A.4 Storage and Retrieval Complexity

A.4 存储与检索复杂度

### m2-wam-b177 · A1.F8

![原图](../../web/public/papers/m2-wam/assets/fig8.svg)

Figure 8: **Storage and retrieval scaling across memory designs.
Left: persistent memory-bank tensor storage.
Right: MoT and memory-read latency per denoising iteration.
Dotted lines mark FIFO capacity $N=16$; latency shading shows
the range of medians across five measurement rounds. Full-history storage and read latency
grow with history, while bounded FIFOs and fixed-size states
yield storage plateaus and approximately stable read latency.**

图 8：**不同记忆设计的存储与检索扩展趋势。左：记忆库持久张量存储量。右：每次去噪迭代的 MoT 与记忆读取延迟。虚线标出 FIFO 容量 $N=16$；延迟阴影表示五轮测量中各轮中位数的范围。完整历史的存储和读取延迟随历史增长，而有界 FIFO 与固定大小状态使存储进入平台，读取延迟大致保持稳定。**

### m2-wam-b178 · A1.SS4.p1.1

We analyze persistent memory storage and history-dependent computation
for a single sample. Model parameters and the backbone’s processing
of current observations and actions are excluded from these
complexity expressions. Let $T$ denote
the number of accumulated historical entries, $J_{\mathrm{v}}$ the
number of spatial tokens per visual entry across views, and $R$
the number of action steps per executed prefix. We retain $N$,
$H$, and $P$ for FIFO capacity, prediction horizon, and tokens per
encoded prefix. We hold layer counts, head counts, and feature
dimensions fixed throughout the analysis.

我们分析单个样本的持久记忆存储，以及依赖历史的计算。复杂度表达式不包含模型参数，也不包含主干对当前观测和动作的处理。记 $T$ 为已累积历史条目数，$J_{\mathrm v}$ 为每条视觉条目跨视角的空间 token 数，$R$ 为每个已执行前缀的动作步数。$N,H,P$ 仍分别表示 FIFO 容量、预测时域和每个编码前缀的 token 数。分析中固定层数、头数和特征维度。

### m2-wam-b179 · A1.SS4.p2.1

**Storage and retrieval.**
Let $B_{\mathrm{s}}(n)$ denote the storage for $n$ paired visual
and interaction entries. Visual entries retain layer-wise KV tensors,
whereas interaction entries retain normalized executed prefixes,
giving $B_{\mathrm{s}}(n)=O(n(J_{\mathrm{v}}+R))$ with fixed
feature dimensions omitted. After prefix encoding, the readers attend
to $nJ_{\mathrm{v}}$ visual tokens and $nP$ interaction tokens.
For $H$ action queries, their history-dependent retrieval cost per
denoising iteration is

**存储与检索。** 记 $B_{\mathrm s}(n)$ 为 $n$ 对视觉与交互条目的存储量。视觉条目保留逐层 KV 张量，交互条目保留归一化的执行前缀，因此省略固定特征维度后，有 $B_{\mathrm s}(n)=O(n(J_{\mathrm v}+R))$。前缀编码后，读取器关注 $nJ_{\mathrm v}$ 个视觉 token 和 $nP$ 个交互 token。对 $H$ 个动作查询，每次去噪迭代的历史相关检索成本为：

### m2-wam-b180 · A1.Ex1

$$
C_{\mathrm{s}}(n)=O\!\left(Hn(J_{\mathrm{v}}+P)\right).
$$


$$
C_{\mathrm{s}}(n)=O\!\left(Hn(J_{\mathrm{v}}+P)\right).
$$


### m2-wam-b181 · A1.SS4.p2.2

Each LTM head instead stores $d_{k}d_{v}$ scalars and reads its state
in $O(Hd_{k}d_{v})$ operations. Summing over the fixed numbers of heads
and reader layers gives LTM storage $B_{\mathrm{l}}=O(1)$ and retrieval cost
$C_{\mathrm{l}}=O(H)$, both independent of $T$.
The interaction reader’s computation is counted at each insertion
layer, although its parameters are shared.

相比之下，每个长期记忆头存储 $d_kd_v$ 个标量，读出需要 $O(Hd_kd_v)$ 次运算。对固定数量的头和读取层求和，长期记忆存储为 $B_{\mathrm l}=O(1)$、检索成本为 $C_{\mathrm l}=O(H)$，两者都与 $T$ 无关。虽然交互读取器参数共享，但每个插入层的计算都计入成本。

### m2-wam-b182 · A1.T6

Table 6: **Persistent memory storage and retrieval complexity.
Retrieval costs are per denoising iteration; constant factors
and fixed visual-anchor costs are omitted.
Among these designs, only Full-history memory scales with
accumulated history.**

| Memory design | Storage | Retrieval |
| --- | --- | --- |
| Full-history memory | $B_{\mathrm{s}}(T)$ | $C_{\mathrm{s}}(T)$ |
| w/o-LTM | $B_{\mathrm{s}}(N)$ | $C_{\mathrm{s}}(N)$ |
| w/o-STM | $B_{\mathrm{l}}$ | $C_{\mathrm{l}}$ |
| M2-WAM | $B_{\mathrm{s}}(N)+B_{\mathrm{l}}$ | $C_{\mathrm{s}}(N)+C_{\mathrm{l}}$ |

表 6：**持久记忆存储与检索复杂度。检索成本按每次去噪迭代计，省略常数因子和固定视觉锚点成本。这些设计中，只有完整历史记忆的成本随累积历史增长。**

| 记忆设计 | 存储 | 检索 |
| --- | --- | --- |
| 完整历史记忆 | $B_{\mathrm{s}}(T)$ | $C_{\mathrm{s}}(T)$ |
| 无长期记忆 | $B_{\mathrm{s}}(N)$ | $C_{\mathrm{s}}(N)$ |
| 无短期记忆 | $B_{\mathrm{l}}$ | $C_{\mathrm{l}}$ |
| M2-WAM | $B_{\mathrm{s}}(N)+B_{\mathrm{l}}$ | $C_{\mathrm{s}}(N)+C_{\mathrm{l}}$ |

### m2-wam-b183 · A1.SS4.p3.1

Table 6 compares the four designs once
the FIFO is full; before then, $N$ is replaced by $\min(T,N)$.
The expressions suppress constant factors, including differences
in the KV tensors retained by each implementation.
Full-history memory grows linearly with $T$ in both storage and
retrieval. The other designs have bounded costs for fixed $N$
and per-step input sizes.
Compared with w/o-LTM, M2-WAM adds fixed-size
states to consolidate history beyond the FIFO. Compared with
w/o-STM, it retains recent detail at a bounded additional cost.
The w/o-STM variant writes entries directly into LTM and retains
the visual anchor without maintaining historical FIFOs.

表 6 比较 FIFO 已满时的四种设计；未满时用 $\min(T,N)$ 替代 $N$。表达式省略常数因子，包括不同实现所保留 KV 张量的差异。完整历史记忆的存储和检索都随 $T$ 线性增长。其他设计在 $N$ 及每步输入大小固定时，成本有界。与 w/o-LTM 相比，M²-WAM 增加固定大小状态，用于整合 FIFO 之外的历史。与 w/o-STM 相比，它以有界附加成本保留近期细节。w/o-STM 直接把条目写入长期记忆，保留视觉锚点，但不维护历史 FIFO。

### m2-wam-b184 · A1.SS4.p4.1

**Preparation and updates.**
Interaction prefixes are encoded once per replanning step, before
denoising, with cost $O(n(R+P))$ for fixed encoder dimensions.
Their attention KV projections are recomputed at each reader
invocation. Retrieval costs recur at every denoising iteration.
Consolidation processes the evicted entry’s $J_{\mathrm{v}}$ visual
tokens and $P$ encoded interaction tokens, with each per-head
state update costing $O(d_{k}d_{v})$ per token.
For M2-WAM, these preparation and update costs
are bounded with respect to $T$ because the number of retained
entries and the size of each evicted entry are bounded.
The bound applies to memory operations at each replanning step.
Cumulative computation still grows with the number of steps,
and training-time LTM reconstruction depends on the replay length.

**准备与更新。** 交互前缀在每次重新规划时、去噪开始前编码一次；固定编码器维度时，成本为 $O(n(R+P))$。每次调用读取器时，都重新计算其注意力 KV 投影。每次去噪迭代都要支付检索成本。整合过程处理被移出条目的 $J_{\mathrm v}$ 个视觉 token 和 $P$ 个编码交互 token，每个 token 的单头状态更新成本为 $O(d_kd_v)$。由于保留条目数和每个移出条目的大小有界，M²-WAM 的准备与更新成本相对于 $T$ 也有界。这一上界针对每次重新规划的记忆操作。累计计算量仍随步数增加，训练时重建长期记忆的成本也依赖重放长度。

### m2-wam-b185 · A1.SS4.p5.1

**Empirical scaling.**
We measure the four implementations on a PPU-ZW810E with batch
size one, $N=16$, $H=32$, $R=16$, and $J_{\mathrm{v}}=98$, using
the same pretrained parameters for corresponding modules.
We profile system costs by cyclically replaying eight recorded
observations and executed prefixes with increasing timestamps,
varying $T$ up to 128. Storage is the sum of unique persistent
tensor allocations: shared allocations are counted once, and
model weights and temporary tensors are excluded.
Timing covers MoT attention and memory reads across all action
layers, including the backbone attention computation within MoT.
Instruction cross-attention, FFNs, prefix encoding, and memory
updates fall outside the timed regions.
Each condition uses five rounds of 50 measurements after 20
warmup iterations per round; plotted values are the median of
the round medians.

**实测扩展性。** 我们在 PPU-ZW810E 上测量四种实现，批量为 1，$N=16,H=32,R=16,J_{\mathrm v}=98$，对应模块使用相同预训练参数。通过循环重放八组已记录观测和执行前缀、不断增加时间戳，将 $T$ 增至 128，以测量系统开销。存储量按持久张量的独立内存分配求和：共享分配只计一次，不计模型权重和临时张量。计时覆盖所有动作层的 MoT 注意力及记忆读取，包括 MoT 内的主干注意力计算。指令交叉注意力、FFN、前缀编码及记忆更新不在计时范围。每种条件测量五轮，每轮预热 20 次后测量 50 次；图中数值为各轮中位数的中位数。

### m2-wam-b186 · A1.SS4.p6.1

Figure 8 shows the predicted
scaling trends. Full-history memory exhibits linear storage growth and
increasing read latency, whereas M2-WAM reaches
a storage plateau after the first FIFO eviction and maintains
roughly stable read latency as history grows. Removing either
STM or LTM reduces the measured overhead while omitting
FIFO-based recent context or associative consolidation, respectively.
The full hierarchy retains both at a bounded additional cost.
These instrumented module measurements support the scaling
comparison; end-to-end policy efficiency is evaluated separately
in Section 4.4.1.

图 8 展示了预期扩展趋势。完整历史记忆的存储线性增长、读取延迟不断增加；M²-WAM 则在第一次 FIFO 移出之后进入存储平台，历史继续增长时读取延迟也大致稳定。去掉短期或长期记忆会降低测得开销，但也分别失去 FIFO 提供的近期上下文或关联式历史整合。完整层次以有界的额外成本同时保留两者。这些模块级测量支持扩展性比较；端到端策略效率则在正文图 5 中评估。

### m2-wam-b187 · A2

Appendix B Experimental Details

附录 B 实验细节

### m2-wam-b188 · A2.p1.1

This section details the simulation benchmarks, real-world tasks,
and evaluation protocols, followed by the memory variant
configurations and retrieval interventions.

本节详细介绍仿真基准、真实任务及评估协议，随后说明记忆变体配置与检索干预。

### m2-wam-b189 · A2.SS1

B.1 Simulation Benchmarks

B.1 仿真基准

### m2-wam-b190 · A2.SS1.p1.1

We use benchmark-specific observation and control configurations,
summarized in Table 7. Each policy receives
RGB images, proprioception, and a task instruction. Shared training
settings, FIFO capacities, and action horizons are given in
Appendix A.1.

我们采用各基准专属的观测和控制配置，汇总见表 7。每个策略接收 RGB 图像、本体状态和任务指令。共享训练设置、FIFO 容量及动作时域见附录 A.1。

### m2-wam-b191 · A2.T7

Table 7: **Simulation observation and action configurations.
Image sizes are height $\times$ width in pixels after combining
camera views. qpos denotes joint-position targets;
action dimensions include gripper commands.**

| Setting | MIKASA-Robo | RMBench | RoboTwin 2.0 |
| --- | --- | --- | --- |
| Camera views | Top Wrist | Head, front Left wrist Right wrist | Main Left wrist Right wrist |
| Image size | $224\times 448$ | $448\times 448$ | $384\times 320$ |
| Action space | qpos | qpos | qpos |
| Action mode | Absolute | Absolute | Absolute |
| Action dim. | 8 | 14 | 14 |

表 7：**仿真观测和动作配置。图像尺寸为合并视角后的高 $\times$ 宽，单位像素。qpos 表示关节位置目标；动作维度包含夹爪命令。**

| 设置 | MIKASA-Robo | RMBench | RoboTwin 2.0 |
| --- | --- | --- | --- |
| 相机视角 | 俯视、腕部 | 头部、前方、左腕、右腕 | 主视角、左腕、右腕 |
| 图像尺寸 | $224\times 448$ | $448\times 448$ | $384\times 320$ |
| 动作空间 | qpos | qpos | qpos |
| 动作模式 | 绝对 | 绝对 | 绝对 |
| 动作维度 | 8 | 14 | 14 |

### m2-wam-b192 · A2.SS1.p2.1

**MIKASA-Robo.**
We jointly train on ShellGameTouch, InterceptMedium, and
RememberColor3/5/9 using the SimpleMemVLA demonstration dataset
[43], which provides 500 trajectories per
task, for 2,500 in total. Top-view and wrist-view RGB images
are resized to $224\times 224$ and concatenated horizontally.
The policy predicts eight-dimensional absolute commands comprising
seven arm joint-position targets and one gripper command, using
the corresponding joint-position controller during evaluation.
Actions and the eight-dimensional proprioceptive state use
min–max normalization.

**MIKASA-Robo。** 我们使用 SimpleMemVLA 示范数据集 [43]，在 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9 上联合训练，每个任务 500 条轨迹，共 2,500 条。俯视与腕部 RGB 图像都缩放至 $224\times224$，再水平拼接。策略预测八维绝对命令，包含七个机械臂关节位置目标和一个夹爪命令，评测使用相应的关节位置控制器。动作和八维本体状态都使用 min–max 归一化。

### m2-wam-b193 · A2.SS1.p3.1

**RMBench.**
We use the nine-task suite in Table 2, comprising
five $M(1)$ tasks and four $M(n)$ tasks. Under RMBench’s task
memory-complexity definition, $M(1)$ requires retaining one
task-relevant past observation to disambiguate the current state,
whereas $M(n)$ requires retaining multiple such observations
for optimal decision-making [9].
The demonstration corpus contains 50 trajectories per task.
We jointly train one policy across the nine tasks using
episode-level instructions.
Observations include two static camera views and two wrist-camera
views, each resized to $224\times 224$. The head and front views
form the upper row of a $2\times 2$ image grid, with the left and
right wrist views below. The policy predicts 14-dimensional
absolute joint-position and gripper commands and receives a
14-dimensional proprioceptive state. Actions and proprioception
use z-score normalization. In Table 2, ObsPick and BlocksRank
abbreviate Observe and Pick Up and Blocks Ranking, respectively.

**RMBench。** 使用表 2 的九任务套件，其中五个 $M(1)$ 任务、四个 $M(n)$ 任务。按 RMBench 的任务记忆复杂度定义，$M(1)$ 需要保留一个与任务相关的先前观测来消除当前状态的歧义；$M(n)$ 则需要保留多个此类观测，才能作出最优决策 [9]。示范语料每个任务有 50 条轨迹。使用回合级指令，在九个任务上联合训练一个策略。观测包含两个固定相机和两个腕部相机视角，每个缩放至 $224\times224$。头部和前方视角构成 $2\times2$ 图像网格的上排，左右腕视角构成下排。策略预测十四维绝对关节位置及夹爪命令，接收十四维本体状态。动作与本体状态使用 z-score 归一化。表 2 的 ObsPick 和 BlocksRank 分别为 Observe and Pick Up 与 Blocks Ranking 的缩写。

### m2-wam-b194 · A2.SS1.p4.1

**RoboTwin 2.0.**
We train a multi-task policy across all 50 tasks using a mixture
of 50 Clean and 500 Randomized demonstrations per task, totaling
2,500 and 25,000 trajectories, respectively. The same policy is
evaluated separately in the Clean and Randomized settings.
The main camera image occupies the upper $256\times 320$ region
of the input, while two $128\times 160$ wrist-camera images form
the lower row. The policy predicts 14-dimensional absolute
joint-position and gripper commands and receives a 14-dimensional
proprioceptive state. Both actions and proprioception use
z-score normalization.

**RoboTwin 2.0。** 在全部 50 个任务上训练多任务策略，每任务混合 50 条 Clean 与 500 条 Randomized 示范，两类共 2,500 和 25,000 条轨迹。同一个策略分别在 Clean 和 Randomized 设置中评测。主相机图像占输入上方 $256\times320$ 区域，两个 $128\times160$ 腕部图像拼成下排。策略预测十四维绝对关节位置及夹爪命令，接收十四维本体状态。动作与本体状态均使用 z-score 归一化。

### m2-wam-b195 · A2.SS1.p5.1

**Evaluation.**
The main comparisons use 100 episodes per task, with the two
RoboTwin 2.0 settings evaluated separately. Memory is reset at
each episode boundary. Success is determined by the benchmark’s
task-specific evaluator. For MIKASA-Robo, an episode succeeds
if its success condition is reached at any point during the
rollout. The retrieval interventions use the matched-seed protocol
in Appendix B.4.

**评测。** 主要比较每任务使用 100 个回合，RoboTwin 2.0 的两种设置分开评测。每个回合边界都重置记忆。是否成功由基准中的任务专属评估器判断。对 MIKASA-Robo，只要在执行过程中任一时刻达到成功条件，该回合就算成功。检索干预采用附录 B.4 的匹配种子协议。

### m2-wam-b196 · A2.SS2

B.2 Real-World Tasks and Protocols

B.2 真实任务与协议

### m2-wam-b197 · A2.SS2.p1.1

We evaluate on Put Back Block, Shell Game, and Press Button using
the robot platform shown in Figure 3.
Figure 9 illustrates the task
procedures with representative demonstration frames.

我们使用图 3 的机器人平台，在 Put Back Block、Shell Game 和 Press Button 上评估。图 9 通过代表性示范帧说明任务流程。

### m2-wam-b198 · A2.F9

![原图](../../web/public/papers/m2-wam/assets/fig9.png)

Figure 9: **Real-world task sequences.
Demonstration frames progress from left to right.
(a) Put Back Block: move the block to the center, then return it
to its original location.
(b) Shell Game: use the initial scene to identify and lift
the cup covering the block.
(c) Press Button: press the first two buttons the indicated
number of times, then press the completion button.
Frames show task milestones at nonuniform intervals.**

图 9：**真实任务序列。示范帧从左向右推进。(a) Put Back Block：先将积木移到中央，再放回原位置。(b) Shell Game：根据初始场景识别并提起盖住积木的杯子。(c) Press Button：按标示次数按前两个按钮，再按完成按钮。画面展示任务关键阶段，帧间时间间隔不均匀。**

### m2-wam-b199 · A2.SS2.p2.1

**Platform and policy inputs.**
Our platform consists of a 7-DoF Franka Research 3 arm, a
main-view RealSense D435i camera, and a wrist-mounted RealSense
D405 camera. For M2-WAM, each RGB image is
center-cropped to $640\times 640$, resized to $224\times 224$,
and concatenated horizontally with the other view to form a
$224\times 448$ input. The eight-dimensional proprioceptive state
contains the end-effector position, quaternion orientation,
and gripper width. Actions comprise end-effector translation
increments, relative rotations represented by quaternions,
and a binary gripper command. Press Button uses a fixed closed gripper,
so its policy predicts only the seven pose-increment components.
We apply min–max normalization to actions and proprioception.

**平台与策略输入。** 平台由七自由度 Franka Research 3 机械臂、主视角 RealSense D435i 和腕部 RealSense D405 相机组成。M²-WAM 对每幅 RGB 图像先中心裁剪至 $640\times640$，再缩放至 $224\times224$，两个视角水平拼成 $224\times448$ 输入。八维本体状态包括末端位置、四元数姿态和夹爪宽度。动作包括末端平移增量、以四元数表示的相对旋转，以及二值夹爪命令。Press Button 中夹爪始终闭合，因此策略只预测七维位姿增量。动作和本体状态采用 min–max 归一化。

### m2-wam-b200 · A2.SS2.p3.1

**Demonstrations and training.**
We collected 50 demonstration trajectories per task using an
Omega.7 teleoperation device, shown in
Figure 10, and trained a separate
M2-WAM policy for each task for up to 20,000
optimization steps. Optimization and memory hyperparameters
are listed in Appendix A.1.

**示范与训练。** 每任务用图 10 的 Omega.7 遥操作设备采集 50 条示范，分别训练一个 M²-WAM 策略，最多 20,000 次优化。优化与记忆超参数列于附录 A.1。

### m2-wam-b201 · A2.F10

![原图](../../web/public/papers/m2-wam/assets/fig10.png)

Figure 10: Omega.7 teleoperation device used to collect real-world
demonstrations.

图 10：采集真实示范使用的 Omega.7 遥操作设备。

### m2-wam-b202 · A2.SS2.p4.1

**Put Back Block.**
The robot moves a block to the center of the workspace and then
returns it to its original location. It must remember the initial
placement and track whether the intermediate move is complete.
Success requires completing both stages in order.

**Put Back Block。** 机器人先把积木移到工作区中央，再放回原位置。它必须记住初始放置位置，并跟踪中间移动是否已完成。按顺序完成两个阶段才算成功。

### m2-wam-b203 · A2.SS2.p5.1

**Shell Game.**
Each trial begins with a five-frame observation phase, during
which the robot waits while receiving the initial scene observations.
The program then pauses while a human operator covers the block
with a cup. After the program resumes, the robot combines
its memory of the initial scene with the current observation
to identify and lift the cup covering the block.
A trial succeeds when the robot lifts the correct cup.

**Shell Game。** 每次试验先进行五帧观测，机器人等待并接收初始场景。随后程序暂停，由人工操作员用杯子盖住积木。程序恢复后，机器人结合初始场景记忆和当前观测，识别并提起盖住积木的杯子。提起正确杯子即算成功。

### m2-wam-b204 · A2.SS2.p6.1

**Press Button.**
The scene contains three buttons, with a number displayed in
front of each of the first two. The robot tracks its completed
presses and must match both indicated counts before pressing
the third button to signal completion. A trial succeeds when
both counts are correct and the completion button is pressed last.

**Press Button。** 场景包含三个按钮，前两个按钮前分别显示一个数字。机器人跟踪已完成的按压次数，必须分别满足两个数字要求，再按第三个按钮表示完成。两项计数都正确且最后按下完成按钮，才算成功。

### m2-wam-b205 · A2.SS2.p7.1

**Deployment and evaluation.**
Inference runs on a single NVIDIA RTX 3090 GPU, with control
commands issued at 15 Hz. M2-WAM predicts
action chunks of length $H=32$ and executes the first 16 commands before
replanning from the latest observation. Both M2-WAM
and Fast-WAM use precomputed text embeddings without loading
the text encoder during inference. We reset memory at the start
of each trial and evaluate each policy over 50 consecutive
trials per task. Trials exceeding 1,000 control steps are
counted as failures due to timeout.

**部署与评测。** 推理运行于单张 NVIDIA RTX 3090，控制命令以 15 Hz 发送。M²-WAM 预测长度 $H=32$ 的动作块，执行前 16 个命令后，依据最新观测重新规划。M²-WAM 和 Fast-WAM 都使用预先计算的文本嵌入，推理时不加载文本编码器。每次试验开始时重置记忆，每策略、每任务连续评估 50 次。超过 1,000 个控制步的试验按超时失败计。

### m2-wam-b206 · A2.SS3

B.3 Memory Variant Configurations

B.3 记忆变体配置

### m2-wam-b207 · A2.SS3.p1.1

We train the five variants in Table 1 and
Table 2 separately, using the same training data
and optimization budget as the full model. All retain the
permanent visual anchor, current-observation conditioning, and
benchmark-specific action horizon and memory sampling stride.
Each variant uses its memory configuration during both training
and evaluation.

表 1 和表 2 的五种变体分别训练，训练数据和优化预算与完整模型一致。全部保留永久视觉锚点、当前观测条件，以及基准专属的动作时域与记忆采样步长。每种变体在训练和评估中使用相同的自身记忆配置。

### m2-wam-b208 · A2.SS3.p2.1

**w/o-LTM.**
We remove both associative states and their writers and readers,
while retaining the visual and interaction FIFOs, each with
capacity $N$. MoT attention reads visual history, and interaction
cross-attention reads encoded executed prefixes.
Evicted entries are discarded without consolidation.

**w/o-LTM。** 删除两种关联状态及其写入器、读取器，保留容量均为 $N$ 的视觉和交互 FIFO。MoT 注意力读取视觉历史，交互交叉注意力读取编码后的执行前缀。被移出条目直接丢弃，不整合。

### m2-wam-b209 · A2.SS3.p3.1

**w/o-STM.**
We remove both FIFOs while retaining the visual and interaction
associative states. Each sampled
observation is written directly into visual LTM before action
denoising, while its executed prefix is encoded and written into
interaction LTM after execution. The LTM readers remain,
while interaction STM cross-attention is removed. Apart from the
visual anchor, history is retained only in the associative states.

**w/o-STM。** 删除两个 FIFO，保留视觉与交互关联状态。每个采样观测在动作去噪前直接写入视觉长期记忆，其执行前缀在执行后编码并写入交互长期记忆。保留长期记忆读取器，删除交互短期记忆交叉注意力。除视觉锚点外，历史只保留在关联状态中。

### m2-wam-b210 · A2.SS3.p4.1

**Full-history memory.**
We retain all sampled visual KV entries and executed
prefixes from the episode, without eviction or LTM consolidation.
Action queries read the accumulated visual history through MoT
attention and the encoded prefixes through interaction
cross-attention. Storage and
retrieval costs consequently grow with episode length, as analyzed
in Appendix A.4.

**Full-history memory。** 保留回合内全部采样视觉 KV 和执行前缀，不移出，也不整合进长期记忆。动作查询通过 MoT 注意力读取累积视觉历史，通过交互交叉注意力读取编码前缀。因此，存储和检索成本随回合长度增长，分析见附录 A.4。

### m2-wam-b211 · A2.SS3.p5.1

**w/o modality separation.**
We retain the STM–LTM hierarchy but use a shared memory pathway
for both modalities. The prefix encoder produces $P$ interaction
tokens, which receive learned within-prefix position embeddings
and layer-specific projections into visual KV space. The projected
interaction keys and values are concatenated with their visual
counterparts from the paired observation to form one FIFO entry.
Entries are committed after prefix execution and evicted as a unit.
On eviction, visual tokens followed by interaction tokens update
the same per-layer associative state. Retrieval uses the visual
STM and LTM pathways, without separate interaction readers.
The FIFO retains a capacity of $N$, and
relative-age embeddings are shared by the tokens within each entry.

**w/o modality separation。** 保留短期—长期层次，但两个模态使用共享记忆路径。前缀编码器产生 $P$ 个交互 token，加入可学习的前缀内部位置嵌入，再通过逐层投影映射到视觉 KV 空间。投影后的交互键和值与配对观测的视觉键和值拼接，形成一个 FIFO 条目。条目在前缀执行后提交，并作为整体移出。移出时，先视觉 token、后交互 token，依次更新同一个逐层关联状态。检索采用视觉短期与长期路径，不设独立交互读取器。FIFO 容量仍为 $N$，同一条目内所有 token 共享相对年龄嵌入。

### m2-wam-b212 · A2.SS3.p6.1

**w/o-interaction memory.**
We remove the executed-prefix encoder, interaction FIFO and LTM,
and their readers. The visual anchor, visual FIFO, and visual LTM
remain unchanged.

**w/o-interaction memory。** 删除执行前缀编码器、交互 FIFO、交互长期记忆及其读取器。视觉锚点、视觉 FIFO 和视觉长期记忆不变。

### m2-wam-b213 · A2.SS4

B.4 Memory Retrieval Intervention Protocol

B.4 记忆检索干预协议

### m2-wam-b214 · A2.SS4.p1.1

We assess the effect of memory retrieval using a fixed checkpoint
on ShellGameTouch, InterceptMedium, and RememberColor3/5/9.
For each task, all four retrieval conditions use the same
30 environment seeds, yielding 30 rollouts per condition.
Figure 6 reports their
success rates.

我们固定检查点，在 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9 上评估记忆检索的影响。每个任务的四种检索条件都采用相同的 30 个环境种子，因此每种条件运行 30 个回合。图 6 报告成功率。

### m2-wam-b215 · A2.SS4.p2.1

**Retrieval conditions.**
*Full retrieval* enables both STM and LTM retrieval.
*STM read off* disables retrieval from the visual and
interaction FIFOs while retaining both LTM readers.
*LTM read off* disables both associative-state readouts
while retaining retrieval from the two FIFOs.
*Both reads off* combines these interventions.
All four conditions retain current-observation conditioning
and access to the permanent initial visual anchor.

**检索条件。** *Full retrieval* 同时启用短期和长期检索。*STM read off* 关闭视觉、交互 FIFO 的检索，保留两个长期读取器。*LTM read off* 关闭两个关联状态的读出，保留两个 FIFO 的检索。*Both reads off* 同时实施上述两种干预。四种条件均保留当前观测条件及永久初始视觉锚点。

### m2-wam-b216 · A2.SS4.p3.1

The selected retrieval condition remains active throughout each
episode, across all denoising iterations and relevant layers.
FIFO storage, eviction, and LTM updates proceed normally;
only retrieval is masked.

选定的检索条件贯穿整个回合，作用于所有去噪迭代及相关层。FIFO 存储、移出和长期更新照常进行，只屏蔽检索。

### m2-wam-b217 · A2.SS4.p4.1

**Paired evaluation.**
We reset memory at each episode boundary and use the same task
success criteria as in Appendix B.1.
Matching seeds controls the initial task conditions, while
closed-loop actions and subsequent observations may diverge
across retrieval conditions.

**配对评测。** 每回合边界重置记忆，成功标准与附录 B.1 相同。匹配种子控制初始任务条件，但不同检索条件下的闭环动作和后续观测仍可能分化。

### m2-wam-b218 · A3

Appendix C Additional Memory Design Analyses

附录 C 额外记忆设计分析

### m2-wam-b219 · A3.p1.1

We examine sensitivity to FIFO capacity, memory use without a
permanent visual anchor, and the effects of erase and decay
granularity.

我们检验模型对 FIFO 容量的敏感性、不保留永久视觉锚点时的记忆使用，以及擦除和衰减粒度的影响。

### m2-wam-b220 · A3.SS1

C.1 Sensitivity to FIFO Length

C.1 对 FIFO 长度的敏感性

### m2-wam-b221 · A3.SS1.p1.1

We examine sensitivity to visual FIFO capacity at inference
using a fixed checkpoint trained with $N=4$.
We evaluate $N\in\{0,1,2,8,16\}$ over 100 episodes per task
on the five MIKASA-Robo tasks, retaining visual LTM and the
permanent initial anchor throughout.
Table 8 reports task success rates.

我们固定一个以 $N=4$ 训练的检查点，检验推理时对视觉 FIFO 容量的敏感性。在五个 MIKASA-Robo 任务上，分别以 $N\in\{0,1,2,8,16\}$ 评估，每任务 100 回合，始终保留视觉长期记忆和永久初始锚点。表 8 报告成功率。

### m2-wam-b222 · A3.T8

Table 8: **Success rates (%) across visual FIFO capacities.
Shell and Intercept denote ShellGameTouch and InterceptMedium;
RC3/5/9 follow Table 1.
$\dagger$ denotes an earlier evaluation of the same checkpoint,
included for reference and not rerun in this sweep.**

| $N$ | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 97 | 51 | 70 | 50 | 35 | 60.6 |
| 1 | 94 | 63 | 72 | 51 | 38 | 63.6 |
| 2 | 93 | 80 | 74 | 51 | 39 | 67.4 |
| 4*†* | 98 | 91 | 81 | 63 | 61 | 78.8 |
| 8 | 91 | 73 | 74 | 51 | 39 | 65.6 |
| 16 | 91 | 74 | 74 | 51 | 39 | 65.8 |

表 8：**不同视觉 FIFO 容量下的成功率（%）。Shell、Intercept 分别为 ShellGameTouch、InterceptMedium；RC3/5/9 与表 1 相同。$\dagger$ 表示同一检查点先前评测的结果，仅供参考，本次扫描没有重新运行该设置。**

| $N$ | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 97 | 51 | 70 | 50 | 35 | 60.6 |
| 1 | 94 | 63 | 72 | 51 | 38 | 63.6 |
| 2 | 93 | 80 | 74 | 51 | 39 | 67.4 |
| 4*†* | 98 | 91 | 81 | 63 | 61 | 78.8 |
| 8 | 91 | 73 | 74 | 51 | 39 | 65.6 |
| 16 | 91 | 74 | 74 | 51 | 39 | 65.8 |

### m2-wam-b223 · A3.SS1.p2.1

Sensitivity to FIFO capacity varies across tasks.
InterceptMedium benefits substantially from recent visual context,
with success increasing from 51% at $N=0$ to 80% at $N=2$.
ShellGameTouch remains above 90% across all evaluated capacities,
while RememberColor3/5/9 show smaller changes across the newly
evaluated settings. These differences suggest that tasks vary in
their reliance on the amount of recent history retained for direct
retrieval. FIFO capacity can therefore be selected according to
task requirements and the available memory budget.

不同任务对 FIFO 容量的敏感性不同。InterceptMedium 明显受益于近期视觉上下文：成功率由 $N=0$ 的 51% 升至 $N=2$ 的 80%。ShellGameTouch 在所有评估容量下均高于 90%，而 RememberColor3/5/9 在新评估设置之间变化较小。这些差异说明，各任务对可直接检索的近期历史数量依赖不同。因此可按任务需求和可用记忆预算选择 FIFO 容量。

### m2-wam-b224 · A3.F11

![原图](../../web/public/papers/m2-wam/assets/fig11.svg)

Figure 11: **Memory-bank storage under different FIFO capacities.
Storage is measured in MiB as historical entries accumulate.
Larger capacities yield higher storage plateaus.**

图 11：**不同 FIFO 容量下的记忆库存储。横向累积历史条目，存储以 MiB 计。容量越大，存储平台越高。**

### m2-wam-b225 · A3.SS1.p3.1

Figure 11 shows that larger FIFOs increase
memory-bank storage, while each fixed capacity reaches a plateau
as history accumulates. Once the FIFO is full, evicted entries
are consolidated into fixed-size associative states.
Increasing capacity therefore raises the storage budget for
recent observations while preserving bounded storage over
longer histories.

图 11 表明，更大的 FIFO 增加记忆库存储，但每个固定容量的存储量都会随历史累积最终进入平台。FIFO 满后，被移出条目整合进固定大小关联状态。因此，提高容量会增加近期观测的存储预算，但在更长历史下仍保持存储有界。

### m2-wam-b226 · A3.SS2

C.2 Effect of the Visual Anchor

C.2 视觉锚点的影响

### m2-wam-b227 · A3.SS2.p1.1

The permanent visual anchor gives the policy direct access to the
initial observation. To examine memory use without this permanent access, we train
and evaluate a variant without the anchor on the five MIKASA-Robo
tasks, while retaining the STM–LTM hierarchy.
Table 9 compares this variant with the full
M2-WAM model from Table 1.

永久视觉锚点让策略可以直接访问初始观测。为了检验失去这种永久访问时如何使用记忆，我们在五个 MIKASA-Robo 任务上训练、评估一个无锚点变体，保留短期—长期层次。表 9 将它与表 1 的完整 M²-WAM 比较。

### m2-wam-b228 · A3.T9

Table 9: **Effect of the visual anchor on MIKASA-Robo success rates (%).
The w/o-anchor variant omits the anchor during training and evaluation.
Task abbreviations follow Table 8.**

| Method | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| M2-WAM | **98** | **91** | 81 | **63** | **61** | **78.8** |
| w/o-anchor | 93 | 77 | **83** | 61 | **61** | 75.0 |

表 9：**视觉锚点对 MIKASA-Robo 成功率（%）的影响。无锚点变体在训练和评估时均不使用锚点。任务缩写与表 8 相同。**

| 方法 | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |
| --- | --- | --- | --- | --- | --- | --- |
| M2-WAM | **98** | **91** | 81 | **63** | **61** | **78.8** |
| 无锚点 | 93 | 77 | **83** | 61 | **61** | 75.0 |

### m2-wam-b229 · A3.SS2.p2.1

Removing the anchor reduces average success only modestly, from
78.8% to 75.0%. This 3.8-point drop is substantially smaller
than the 15.4-point drop for w/o-LTM in Table 1,
which achieves 63.4% with the anchor retained.
The policy thus retains most of its performance without a
permanent visual anchor, supporting LTM’s role in
preserving earlier information beyond the STM window.

移除锚点仅使平均成功率从 78.8% 降至 75.0%。这 3.8 个百分点的下降远小于表 1 中 w/o-LTM 的 15.4 个百分点；后者保留锚点，成功率为 63.4%。因此，即使没有永久视觉锚点，策略仍保留大部分性能，支持长期记忆能保留短期窗口之外早期信息的解释。

### m2-wam-b230 · A3.SS3

C.3 Effect of Erase Granularity

C.3 擦除粒度的影响

### m2-wam-b231 · A3.SS3.p1.1

During training, we observe numerical instability when using
channel-wise erasure in visual memory, motivating our use of
one erase scalar per token and head.
In an RMBench training run, the total, video, and action losses
first become non-finite at logged step 2,320 and remain non-finite
through the final record at step 7,640, as shown in
Figure 12(a).

训练中，视觉记忆采用逐通道擦除会出现数值不稳定，因此我们改用每个 token、每个头一个擦除标量。某次 RMBench 训练中，总损失、视频损失和动作损失在记录步 2,320 首次变为非有限值，并一直持续到最后的 7,640 步记录，如图 12(a) 所示。

### m2-wam-b232 · A3.F12

![原图](../../web/public/papers/m2-wam/assets/fig12.svg)

Figure 12: **Training instability and the effect of erase granularity.
(a) RMBench training losses with channel-wise erasure;
shading marks the interval with non-finite losses.
(b) Maximum absolute state entries during cyclic replay
of the same input sequence under the two erase rules.
Channel-wise erasure produces sustained state growth,
whereas scalar erasure suppresses this amplification.**

图 12：**训练不稳定及擦除粒度的影响。(a) 使用逐通道擦除的 RMBench 训练损失，阴影标出损失非有限的区间。(b) 在两种擦除规则下循环重放同一输入序列时，状态元素绝对值的最大值。逐通道擦除引起持续状态增长，标量擦除则抑制这种放大。**

### m2-wam-b233 · A3.SS3.p2.1

To understand the failure mechanism, consider the erase operator
for a normalized key $\mathbf{k}_{e,j}$ and a channel-wise gate
$\boldsymbol{\beta}^{\mathrm{ch}}_{e,j}\in(0,1)^{d_{k}}$:

为理解失败机制，考虑归一化键 $\mathbf k_{e,j}$ 和逐通道门 $\boldsymbol\beta^{\mathrm{ch}}_{e,j}\in(0,1)^{d_k}$ 所对应的擦除算子：

### m2-wam-b234 · A3.E13

$$
\mathbf{E}^{\mathrm{ch}}_{e,j}=\mathbf{I}-\mathbf{k}_{e,j}(\boldsymbol{\beta}^{\mathrm{ch}}_{e,j}\odot\mathbf{k}_{e,j})^{\top}.
$$
(13)

$$
\mathbf{E}^{\mathrm{ch}}_{e,j}=\mathbf{I}-\mathbf{k}_{e,j}(\boldsymbol{\beta}^{\mathrm{ch}}_{e,j}\odot\mathbf{k}_{e,j})^{\top}.
$$
(13)

### m2-wam-b235 · A3.SS3.p2.2

Unlike the scalar erase operator in Appendix A.3,
this matrix is generally asymmetric and can amplify the state.
This distinction matters for image sequences: temporal decay is
applied once per observation, while successive spatial-token
updates can accumulate amplification within that observation.

与附录 A.3 的标量擦除算子不同，这个矩阵通常不对称，可能放大状态。对图像序列，这一区别很重要：时间衰减每次观测只施加一次，而连续空间 token 更新可能在同一观测内部累积放大效应。

### m2-wam-b236 · A3.SS3.p3.1

To diagnose this training instability, Figure 12(b)
compares the two erase rules using a trained memory writer.
The same input sequence is replayed cyclically without resetting
the state.
We replace each channel-wise erase gate with its
per-token, per-head channel mean, keeping keys, values, decay,
and write gates unchanged.
With channel-wise erasure, the maximum absolute state entry grows
steadily to approximately $10^{57}$ after 256 frames.
Scalar erasure instead keeps the state magnitude at a much smaller
scale, with the maximum absolute entry remaining below 56 even
when replay is extended to 1,024 frames.
This comparison shows that scalar erasure suppresses state
amplification in the replay, supporting its use to address the
numerical instability observed during training while retaining
channel-wise writing.

为诊断训练不稳定，图 12(b) 使用训练过的写入器比较两种擦除规则。循环重放相同输入序列，期间不重置状态。将每个逐通道擦除门替换为该 token、该头的通道均值，保持键、值、衰减和写入门不变。逐通道擦除下，最大绝对状态元素持续增长，256 帧后约达 $10^{57}$。标量擦除则使状态维持在小得多的尺度，即使重放延长到 1,024 帧，最大绝对元素仍低于 56。比较表明，标量擦除抑制了重放中的状态放大，支持在保留逐通道写入的同时，用它解决训练中观察到的数值不稳定。

### m2-wam-b237 · A3.SS4

C.4 Effect of Decay Granularity

C.4 衰减粒度的影响

### m2-wam-b238 · A3.SS4.p1.1

We compare applying temporal decay at every spatial token with
our entry-level decay, which applies it once per visual entry.
The per-token variant is evaluated after 30,000 training steps
on the five MIKASA-Robo tasks.
Table 10 compares its success rates
with the entry-level results from Table 1.

我们比较每个空间 token 都施加时间衰减，与每个视觉条目只衰减一次的条目级规则。逐 token 变体训练 30,000 步后，在五个 MIKASA-Robo 任务上评估。表 10 将其成功率与表 1 的条目级结果比较。

### m2-wam-b239 · A3.T10

Table 10: **Effect of decay granularity on MIKASA-Robo success rates (%).
Entry-level decay is used in M2-WAM.
Task abbreviations follow Table 8.**

| Decay | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| Entry-level | **98** | **91** | **81** | **63** | **61** | **78.8** |
| Per-token | 97 | 89 | 62 | 60 | 57 | 73.0 |

表 10：**衰减粒度对 MIKASA-Robo 成功率（%）的影响。M²-WAM 采用条目级衰减。任务缩写与表 8 相同。**

| 衰减 | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |
| --- | --- | --- | --- | --- | --- | --- |
| 条目级 | **98** | **91** | **81** | **63** | **61** | **78.8** |
| 逐 token | 97 | 89 | 62 | 60 | 57 | 73.0 |

### m2-wam-b240 · A3.SS4.p2.1

Entry-level decay achieves higher success on all five tasks,
improving average success from 73.0% to 78.8%.
The largest gain is 19 percentage points on RememberColor3,
compared with one and two points on ShellGameTouch and
InterceptMedium, respectively.
Spatial tokens within one observation share a timestamp, yet
per-token decay repeatedly attenuates the state as these tokens
are processed. Our entry-level rule instead applies decay once
according to the elapsed source time, independently of the number
of spatial tokens, as detailed in Appendix A.3.
These results support separating temporal decay from within-frame
spatial-token updates when adapting gated delta updates to image sequences.

条目级衰减在五个任务上均更好，平均成功率从 73.0% 提高到 78.8%。RememberColor3 的提升最大，为 19 个百分点；ShellGameTouch 和 InterceptMedium 分别为 1、2 个百分点。同一观测的空间 token 共享时间戳，但逐 token 衰减在处理它们时会反复削弱状态。附录 A.3 所述的条目级规则只按经过的源时间衰减一次，不受空间 token 数影响。这些结果支持在将门控增量更新用于图像序列时，将时间衰减与帧内空间 token 更新分开。

### m2-wam-b241 · A3.F13

![原图](../../web/public/papers/m2-wam/assets/fig13.png)

Figure 13: **Qualitative effects of disabling memory retrieval.
Each pair uses the same checkpoint and environment seed.
(a) In RememberColor3, the robot reaches the red target
with full retrieval,
whereas disabling visual memory and anchor reads leads the robot
toward a green distractor.
(b) In Put Back Block, disabling visual and interaction memory
reads, including the anchor, leaves the robot holding the block
without completing the task.**

图 13：**关闭记忆检索的定性影响。每一对使用相同检查点和环境种子。(a) RememberColor3 中，完整检索让机器人到达红色目标；关闭视觉记忆和锚点读取后，机器人朝绿色干扰物移动。(b) Put Back Block 中，关闭包括锚点在内的视觉和交互记忆读取后，机器人一直拿着积木，未能完成任务。**

### m2-wam-b242 · A4

Appendix D Qualitative Analysis and Failure Cases

附录 D 定性分析与失败案例

### m2-wam-b243 · A4.p1.1

This section examines how memory retrieval affects decisions,
compares real-world trajectories with Fast-WAM, and analyzes
simulation and real-world failures.

本节检验记忆检索如何影响决策，比较与 Fast-WAM 的真实执行轨迹，并分析仿真及真实失败。

### m2-wam-b244 · A4.F14

![原图](../../web/public/papers/m2-wam/assets/fig14.png)

Figure 14: **Effect of stored history with current inputs fixed.
In Put Back Block, the two rows use memory snapshots from before
steps 304 and 272, respectively, while sharing the current inputs
and simulation state at step 304. The first column shows the
most recent observation stored in each snapshot. The remaining
columns show the shared starting state and the states after
8 and 16 executed actions. With all readers enabled, changing
the stored history produces different subsequent movements.**

图 14：**固定当前输入时，已存历史的影响。Put Back Block 中，两行分别采用第 304 步前和第 272 步前的记忆快照，但共享第 304 步的当前输入与仿真状态。第一列展示各快照中最新存储的观测。其余列展示共同初始状态，以及执行 8、16 个动作后的状态。在所有读取器启用的情况下，仅改变已存历史就会产生不同的后续运动。**

### m2-wam-b245 · A4.SS1

D.1 Memory Retrieval Intervention Cases

D.1 记忆检索干预案例

### m2-wam-b246 · A4.SS1.p1.1

Figure 13 compares rollouts with memory
retrieval enabled or disabled, using the same checkpoint and
environment seed for each pair. Current observations remain
available, and memory writes proceed normally. The RememberColor3
case uses visual memory, while the Put Back Block case uses both
visual and interaction memories. In both cases, memory is queried
by action features.

图 13 比较启用与关闭记忆检索的执行，每对采用相同检查点和环境种子。当前观测始终可用，记忆写入正常进行。RememberColor3 案例使用视觉记忆，Put Back Block 同时使用视觉与交互记忆。两种案例均由动作特征查询记忆。

### m2-wam-b247 · A4.SS1.p2.1

In RememberColor3, retrieval enables the policy to reach the
initially indicated red target at step 19. Without retrieval,
it approaches the green distractor and does not complete the task
within 25 steps.
In Put Back Block, the policy succeeds at step 341 with retrieval;
without it, the robot grasps the block but holds it above the
workspace until the 500-step limit. These behaviors illustrate
how retrieved history supports target selection and task progression.

RememberColor3 中，检索使策略在第 19 步到达最初指定的红色目标。不检索时，它接近绿色干扰物，在 25 步内未完成任务。Put Back Block 中，启用检索的策略在第 341 步成功；关闭后，机器人虽抓住积木，却一直悬持在工作区上方，直到达到 500 步上限。这些行为说明，检索出的历史如何支持目标选择和任务推进。

### m2-wam-b248 · A4.SS1.p3.1

**Changing history with the current input fixed.**
In Figure 14, we replace the
Put Back Block memory bank at step 304 with a snapshot from before
step 272 of the same episode. Current images, proprioception,
instruction, warm-start actions, and sampling seed remain fixed,
with all readers enabled. Executing both predicted prefixes from
the same reconstructed simulation state yields right end-effector trajectories
that differ by up to 8.10 cm over 16 actions. Thus, stored history
changes decisions even with identical current inputs.

**固定当前输入，改变历史。** 图 14 中，将 Put Back Block 第 304 步的记忆库换成同一回合第 272 步前的快照。当前图像、本体状态、指令、热启动动作和采样种子都固定，所有读取器保持启用。从相同重建仿真状态执行两组预测前缀，16 个动作中右末端轨迹的最大差异达到 8.10 cm。因此，即使当前输入相同，已存历史也会改变决策。

### m2-wam-b249 · A4.F15

![原图](../../web/public/papers/m2-wam/assets/fig15.png)

Figure 15: **Decision and manipulation-precision failures of M2-WAM.
(a) Shell Game: the robot approaches the middle cup
although the initial cue identifies the right cup.
(b) Press Button: the robot makes one downward pressing motion
at the first button and two at the second, reversing the required counts.
(c) Put Back Block: gripper misalignment prevents a
stable grasp. Panels (a,b) use the main view; panel (c) uses
the wrist view to show the contact geometry. Labels identify
recorded steps, initial observations, or trial endpoints.**

图 15：**M²-WAM 的决策及操作精度失败。(a) Shell Game：初始线索指向右杯，机器人却接近中杯。(b) Press Button：机器人在第一个按钮下压一次、第二个下压两次，把要求的次数颠倒。(c) Put Back Block：夹爪未对准，无法稳定抓取。(a,b) 使用主视角，(c) 使用腕部视角展示接触几何。标签标注记录步、初始观测或试验终点。**

### m2-wam-b250 · A4.F16

![原图](../../web/public/papers/m2-wam/assets/fig16.png)

Figure 16: **PressButton failure with memory retrieval enabled.
The policy reaches the required task-button counts $[1,9]$ but
continues to $[1,10]$ before repeatedly pressing the confirmation
button. The task remains unsuccessful. Labels report control
steps, task-button counts, and confirmation counts from the
environment’s event log.**

图 16：**启用记忆检索时的 PressButton 失败。策略达到要求计数 $[1,9]$ 后继续按至 $[1,10]$，随后反复按确认按钮，任务仍未成功。标签给出环境事件日志中的控制步、任务按钮计数和确认计数。**

### m2-wam-b251 · A4.F17

![原图](../../web/public/papers/m2-wam/assets/fig17.png)

Figure 17: **ObserveAndPickup failure with memory retrieval enabled.
The initial reference specifies the matching blue bell on the
tabletop, marked by a dashed blue circle in each frame.
After the reference is occluded, the robot operates
near non-target objects and fails to lift the target within 250 steps.
Frames are captured from a front-right display camera, with
control steps labeled.**

图 17：**启用记忆检索时的 ObserveAndPickup 失败。初始参考指定桌面上匹配的蓝铃，各帧以蓝色虚线圈标出。参考被遮挡后，机器人在非目标物体附近操作，250 步内未提起目标。画面来自前右方展示相机，并标出控制步。**

### m2-wam-b252 · A4.SS2

D.2 Real-World Trajectory Comparisons

D.2 真实执行轨迹比较

### m2-wam-b253 · A4.SS2.p1.1

Figure 19 complements the aggregate
results in Section 4.2 with representative trials.
In Put Back Block, both policies grasp the block and move it to
the center. Fast-WAM then carries it toward the opposite side,
whereas M2-WAM returns it to its initial position.
In Shell Game, M2-WAM lifts the cup covering the
block, while Fast-WAM approaches an incorrect cup. These cases
illustrate how historical context supports destination and target
selection when current observations alone are insufficient.

图 19 用代表性试验补充第 4.2 节的汇总结果。Put Back Block 中，两个策略都抓起积木并移向中央。随后 Fast-WAM 将其带向另一侧，M²-WAM 则将其放回原位置。Shell Game 中，M²-WAM 提起盖住积木的杯子，Fast-WAM 却接近错误杯子。这些案例说明，当仅凭当前观测不足以决策时，历史上下文如何支持目的位置和目标选择。

### m2-wam-b254 · A4.SS2.p2.1

Press Button also requires progression through repeated actions.
M2-WAM presses the first task button, repeats the
motion at the second, and proceeds to the completion button.
Fast-WAM instead remains near the first button without completing
the sequence, illustrating a failure in task progression.

Press Button 还要求在重复动作中推进任务。M²-WAM 先按第一个任务按钮，再在第二个按钮重复动作，最后到达完成按钮。Fast-WAM 则停留在第一个按钮附近，无法完成序列，体现了任务进度上的失败。

### m2-wam-b255 · A4.F18

![原图](../../web/public/papers/m2-wam/assets/fig18.png)

Figure 18: **BatteryTry failure with memory retrieval enabled.
One battery remains beside its slot, while subsequent manipulation
dislodges the other from an initially aligned position.
The robot fails to recover before the 1,000-step limit.
Frames show a close-up display view at the labeled control steps.**

图 18：**启用记忆检索时的 BatteryTry 失败。一块电池留在插槽旁，另一块起初已对齐，随后却被操作碰离原位。机器人在 1,000 步上限前未恢复。画面使用近距离展示视角，并标出控制步。**

### m2-wam-b256 · A4.SS3

D.3 Failure Cases

D.3 失败案例

### m2-wam-b257 · A4.SS3.p1.1

**PressButton.**
With both memories enabled in Figure 16,
the robot reaches the required counts $[1,9]$ at step 502 but
presses the second task button again, reaching $[1,10]$ at step 550.
It then presses the confirmation button 11 times without success
by the 1,500-step limit. This failure to transition at the required
count may reflect limitations in the Fast-WAM backbone’s
generalization and character recognition, as discussed in
Section 4.2.

**PressButton。** 图 16 中两种记忆均启用，机器人第 502 步达到要求的 $[1,9]$，但再次按第二个任务按钮，第 550 步变为 $[1,10]$。随后按确认按钮 11 次，到 1,500 步上限仍未成功。未能在达到要求计数时转入下一阶段，可能反映了第 4.2 节讨论的 Fast-WAM 主干泛化与字符识别能力限制。

### m2-wam-b258 · A4.SS3.p2.1

**ObserveAndPickup.**
In Figure 17, both memories are enabled,
but the robot fails to pick up the blue bell matching the initial
reference. After the reference is occluded, the left arm repeatedly
operates near non-target objects, while the right arm remains
nearly stationary. The target remains unmoved at the 250-step limit.

**ObserveAndPickup。** 图 17 中两种记忆均启用，但机器人未能抓起与初始参考匹配的蓝铃。参考被遮挡后，左臂反复在非目标物体附近操作，右臂几乎静止。达到 250 步上限时，目标仍未移动。

### m2-wam-b259 · A4.SS3.p3.1

Across our experiments, the policy performs well on layouts
resembling the training data but fails more often on unfamiliar
arrangements, even for the same target. This sensitivity highlights
limited generalization, consistent with Section 4.2.
We hypothesize that the policy relies too heavily on the current
scene, associating familiar layouts with trajectories rather than
consistently using the initial reference to select the target.

实验中，策略在接近训练数据的布局上表现较好，但对不熟悉的布局更容易失败，即使目标相同也是如此。这种敏感性表明泛化有限，与第 4.2 节一致。我们推测，策略过分依赖当前场景，把熟悉布局与轨迹关联起来，而没有始终根据初始参考选择目标。

### m2-wam-b260 · A4.SS3.p4.1

**BatteryTry.**
The task requires placing two batteries in their slots with the
correct orientations. With both memories enabled in
Figure 18, one battery remains beside
its slot, while the other is initially aligned but subsequently
knocked off the tabletop. Neither placement is recovered before
the 1,000-step limit. This case highlights difficulties in
preserving intermediate progress and recovering from placement errors.

**BatteryTry。** 任务要求将两块电池以正确方向放入插槽。图 18 中两种记忆均启用，一块电池留在插槽旁，另一块最初对齐，却随后被碰下桌面。到 1,000 步上限，两次放置都未恢复。该案例突出了保留中间进展和从放置错误中恢复的困难。

### m2-wam-b261 · A4.SS3.p5.1

**Real-world decision errors.**
Figure 15(a,b) shows target-selection
and action-sequencing errors with M2-WAM.
In Shell Game, the robot approaches the middle cup despite the
initial cue identifying the right cup. In Press Button, it makes
one downward pressing motion at the first button and two at the
second, reversing the displayed requirements. These errors reflect
incorrect use of initial target cues or numerical instructions.

**真实决策错误。** 图 15(a,b) 展示 M²-WAM 的目标选择与动作排序错误。Shell Game 中，初始线索指向右杯，机器人却接近中杯。Press Button 中，它在第一个按钮下压一次、第二个下压两次，与显示要求相反。这些错误反映了对初始目标线索或数字指令的不正确利用。

### m2-wam-b262 · A4.SS3.p6.1

**Real-world manipulation precision.**
In Figure 15(c), the wrist view reveals
gripper misalignment in Put Back Block. The robot fails to grasp
the block, which remains on its original pad. Such errors may also
reflect limitations in low-level tracking accuracy, highlighting
the need to coordinate high-level action predictions with
low-level control.

**真实操作精度。** 图 15(c) 的腕部视角显示，Put Back Block 中夹爪未对准。机器人未能抓起积木，积木仍留在原垫子上。这类错误也可能反映低层跟踪精度有限，说明高层动作预测需要与低层控制协调。

### m2-wam-b263 · A4.F19

![原图](../../web/public/papers/m2-wam/assets/fig19.png)

Figure 19: **Representative real-world trajectories of Fast-WAM and M2-WAM.
(a) Put Back Block: M2-WAM returns the block
to its initial position, while Fast-WAM moves toward a different location.
(b) Shell Game: M2-WAM reveals the hidden
block, while Fast-WAM approaches an incorrect cup.
(c) Press Button: M2-WAM completes the
button sequence, while Fast-WAM stalls near the first button.
Rows show separate trials. Labels indicate recorded steps,
initial observations, or trial endpoints.**

图 19：**Fast-WAM 与 M²-WAM 的代表性真实轨迹。(a) Put Back Block：M²-WAM 把积木放回原位置，Fast-WAM 移向别处。(b) Shell Game：M²-WAM 找到隐藏积木，Fast-WAM 接近错误杯子。(c) Press Button：M²-WAM 完成按钮序列，Fast-WAM 停在第一个按钮附近。各行为独立试验，标签标注记录步、初始观测或试验终点。**

### m2-wam-b264 · A5

Appendix E Limitations and Future Work

附录 E 局限与未来工作

### m2-wam-b265 · A5.p1.1

**Selective memory writing and retention.**
Apart from the initial anchor, dense visual KV storage is allocated
by recency, although older observations may contain fine-grained details needed
later. The FIFO sensitivity in Appendix C.1 also
motivates selectively retaining older observations or spatial
regions within a fixed budget. Replacing the fixed sampling stride
with writes guided by scene changes, task progress, or anticipated
decision relevance could further reduce redundant updates.

**选择性记忆写入与保留。** 除初始锚点外，稠密视觉 KV 按新近程度分配存储，但较老观测可能含有以后仍需要的细节。附录 C.1 的 FIFO 敏感性也提示，应在固定预算下有选择地保留较老观测或空间区域。用场景变化、任务进展或预期决策相关性来指导写入，取代固定采样步长，可能进一步减少冗余更新。

### m2-wam-b266 · A5.p2.1

**Adaptive memory retrieval.**
Retrieval follows a predefined schedule across layers and
denoising iterations, although the need for history varies with
task stage and current observations. Adaptive readers could choose
when to retrieve and which modalities or memory levels to consult.
Skipping unnecessary reads or reusing context across denoising
iterations could further reduce computation.

**自适应记忆检索。** 检索在层和去噪迭代中遵循预设安排，但对历史的需求会随任务阶段和当前观测变化。自适应读取器可以选择何时检索，以及读取哪种模态、哪个记忆层次。跳过不必要的读取，或跨去噪迭代复用上下文，可能进一步减少计算。

### m2-wam-b267 · A5.p3.1

**Memory use and generalization.**
The failures in Appendix D.3 suggest that memory
use does not generalize consistently to unfamiliar layouts.
Broader layout variation and examples with similar current
observations but different historical cues and required actions
could encourage more reliable use of history. Finer visual or
contact feedback could complement memory conditioning to improve
grasp alignment and manipulation precision.

**记忆使用与泛化。** 附录 D.3 的失败表明，记忆使用不能始终泛化到陌生布局。增加布局变化，并提供“当前观测相似、但历史线索及所需动作不同”的样本，可能促进更可靠的历史利用。更细致的视觉或接触反馈可与记忆条件互补，改善抓取对准和操作精度。
