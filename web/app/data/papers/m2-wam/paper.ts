// Source and translation: CC-BY-4.0. See THIRD_PARTY_NOTICES.md.
import type { PaperSection } from "../../../lib/content";
export const paperSections: PaperSection[] = [
  {
    "id": "frontmatter",
    "number": "·",
    "titleEn": "M2-WAM: Efficient Hierarchical Memory Across Modalities and Timescales for World-Action Models",
    "titleZh": "M²-WAM：面向世界—动作模型的高效跨模态、跨时间尺度分层记忆",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b001",
        "sectionId": "frontmatter",
        "kind": "heading",
        "english": "M2-WAM: Efficient Hierarchical Memory Across Modalities and Timescales for World-Action Models",
        "chinese": "M²-WAM：面向世界—动作模型的高效跨模态、跨时间尺度分层记忆",
        "label": "Title · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b001"
        ]
      }
    ]
  },
  {
    "id": "abstract1",
    "number": "·",
    "titleEn": "Abstract",
    "titleZh": "摘要",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b002",
        "sectionId": "abstract1",
        "kind": "heading",
        "english": "Abstract",
        "chinese": "摘要",
        "label": "abstract1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b002",
          "abstract1"
        ]
      },
      {
        "id": "m2-wam-b003",
        "sectionId": "abstract1",
        "kind": "paragraph",
        "english": "Long-horizon robotic manipulation requires historical context, yet retaining extensive visual histories incurs growing storage and retrieval costs, while aggressive compression risks losing fine-grained information needed for subsequent decisions.\nMoreover, executed action histories capture intermediate behaviors that sparse visual observations may miss.\nPreserving this complementary context efficiently calls for modality-specific memory mechanisms that balance recent detail with long-term retention.\nTo this end, we introduce **M2-WAM**, a world-action model equipped with hierarchical visual and interaction memories.\nM2-WAM preserves recent visual observations in dense short-term memory while consolidating entries evicted from this window into fixed-size associative long-term memory through gated delta updates.\nWithin the same short- and long-term hierarchy, interaction memory encodes executed action prefixes into compact temporal representations, complementing visual observations with behavioral context.\nThese complementary memories are integrated into world-action modeling through layer-wise retrieval, enabling memory-augmented action generation with a bounded online memory footprint independent of episode length.\nOn the memory-dependent simulation benchmarks MIKASA-Robo and RMBench, M2-WAM achieves +53.2% and +61.2% absolute improvements in average success rates over Fast-WAM, respectively.\nThese gains extend to real-world manipulation, where M2-WAM achieves a +29.3% absolute improvement over LingBot-VA in average success across three tasks.\nThese results suggest that M2-WAM offers a promising approach to efficient memory-augmented world-action modeling.",
        "chinese": "长时程机器人操作需要历史信息，但保留大量视觉历史会不断增加存储和检索开销，过度压缩又可能丢掉后续决策所需的细节。此外，已经执行的动作能够记录稀疏视觉观测可能漏掉的中间行为。要高效保留这些互补信息，就需要针对不同模态设计记忆机制，在近期细节与长期保留之间取得平衡。为此，我们提出 **M²-WAM**，一种配备分层视觉记忆和交互记忆的世界—动作模型。M²-WAM 用稠密短期记忆保留近期视觉观测，并通过带门控的增量更新，将离开短期窗口的条目汇入固定大小的关联式长期记忆。交互记忆采用同样的短期—长期层次，把已经执行的动作前缀编码成紧凑的时间表示，为视觉观测补充行为信息。这些互补记忆通过逐层检索接入世界—动作建模，使动作生成能够利用历史，同时将在线记忆占用限制在与回合长度无关的固定范围内。在依赖记忆的仿真基准 MIKASA-Robo 和 RMBench 上，M²-WAM 的平均成功率分别比 Fast-WAM 提高 53.2 和 61.2 个百分点。这一收益也延伸到真实机器人操作：在三个任务上，M²-WAM 的平均成功率比 LingBot-VA 提高 29.3 个百分点。这些结果说明，M²-WAM 为高效的记忆增强世界—动作建模提供了一条有潜力的路线。",
        "label": "abstract1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b003",
          "abstract1.1"
        ]
      },
      {
        "id": "m2-wam-fig1",
        "sectionId": "abstract1",
        "kind": "figure-caption",
        "english": "Figure 1. Motivation and overview of M²-WAM. (a) Memoryless WAMs lack historical context. (b) Full-history memory incurs growing storage and retrieval costs. (c) M²-WAM organizes visual and interaction histories into short-term memory (STM) and fixed-size associative long-term memory (LTM), enabling persistent history conditioning with bounded online memory costs.",
        "chinese": "图 1：M²-WAM 的动机与总览。(a) 无记忆 WAM 缺少历史上下文。(b) 完整历史记忆的存储与检索开销不断增加。(c) M²-WAM 将视觉与交互历史组织为短期记忆和固定大小的关联式长期记忆，以有界在线记忆成本持续利用历史条件。",
        "label": "PDF p.1 Figure 1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-fig1",
          "PDF p.1 Figure 1",
          "Figure 1",
          "图 1"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig1.png",
        "imageAlt": "M²-WAM · Figure 1. Motivation and overview of M²-WAM. (a) Memoryless WAMs lack historical context. (b) Full-history memory incurs growing storage and retrieval costs. (c) M²-WAM organizes visual and interaction histories into short-term memory (STM) and fixed-size associative long-term memory (LTM), enabling persistent history conditioning with bounded online memory costs."
      }
    ]
  },
  {
    "id": "s1",
    "number": "·",
    "titleEn": "1 Introduction",
    "titleZh": "1 引言",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b004",
        "sectionId": "s1",
        "kind": "heading",
        "english": "1 Introduction",
        "chinese": "1 引言",
        "label": "S1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b004",
          "S1"
        ]
      },
      {
        "id": "m2-wam-b005",
        "sectionId": "s1",
        "kind": "paragraph",
        "english": "Long-horizon robotic manipulation often requires reasoning beyond the current observation [52, 38, 22]. For example, in a shell game task, a robot must track a target object as it is occluded and moved beneath visually identical cups, relying on historical observations to identify its location [10, 13]. Such tasks are inherently non-Markovian with respect to instantaneous observations, requiring policies to reason over past observations and interactions [17]. Recent world-action models (WAMs) have demonstrated promising capabilities by jointly modeling visual dynamics and robot actions [42, 19, 44]. However, many WAMs still rely on current observations or limited contexts, making it difficult to exploit information from earlier stages of execution.",
        "chinese": "长时程机器人操作常常需要利用当前观测之外的信息进行推理 [52, 38, 22]。例如，在猜杯任务中，目标物体被外观相同的杯子遮住并移动后，机器人必须根据先前观测跟踪它，才能判断其位置 [10, 13]。仅看瞬时观测，这类任务并不满足马尔可夫性；策略需要结合过去的观测和交互进行推理 [17]。近期世界—动作模型（WAM）通过联合建模视觉动态与机器人动作，表现出值得期待的能力 [42, 19, 44]。但许多 WAM 仍只依赖当前观测或有限上下文，难以利用执行早期的信息。",
        "label": "S1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b005",
          "S1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b006",
        "sectionId": "s1",
        "kind": "paragraph",
        "english": "Historical context must support ongoing decisions while preserving\ninformation from earlier task stages. Recent observations provide\nspatial detail, whereas earlier observations may\ncontain cues that remain relevant after they leave view.\nAs shown in Figure (a,b), a memoryless WAM lacks\naccess to earlier observations, whereas retaining full visual history\nincurs storage and retrieval costs that grow with episode length.\nA sliding window preserves recent detail but discards older observations\n[37, 39].\nAlternatively, compact or recurrent memories reduce storage costs,\nbut compression can limit access to fine-grained historical information\n[40, 49].\nWe argue for allocating memory capacity across timescales:\nretaining recent observations explicitly and consolidating older\nentries into a compact, persistent state. This design preserves\nrecent detail without compressing all observations and\nextends historical coverage beyond a fixed window, drawing inspiration\nfrom short- and long-term memory [1] and\ncomplementary learning systems [26].",
        "chinese": "历史上下文既要支撑当前决策，也要保留任务早期的信息。近期观测提供空间细节，更早的观测则可能包含一些在离开视野后仍然有用的线索。如图 (a,b) 所示，无记忆 WAM 无法访问早期观测，而保留完整视觉历史又会让存储和检索成本随回合长度增长。滑动窗口可以保留近期细节，却会丢弃更早的观测 [37, 39]。另一种做法是用紧凑记忆或循环记忆降低存储成本，但压缩会限制对历史细节的访问 [40, 49]。我们主张跨时间尺度分配记忆容量：近期观测显式保留，较早条目则汇入紧凑且持续保留的状态。这一设计借鉴短期与长期记忆 [1] 以及互补学习系统 [26]，既不必压缩所有观测，又能保留近期细节，并让历史覆盖范围超出固定窗口。",
        "label": "S1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b006",
          "S1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b007",
        "sectionId": "s1",
        "kind": "paragraph",
        "english": "However, retaining history across timescales is only part of the\nchallenge: memory must also capture complementary information\nfrom observations and executed actions. Visual observations\ndescribe scene configurations and changes, but may omit behavior\nbetween sampled frames.\nDenser sampling increases visual encoding and storage costs\nfor the same duration.\nExecuted action prefixes complement these observations by\nrecording the intervening actions, providing compact, temporally\ndenser behavioral context\n[53, 50, 27].\nThis motivates modality-aware memory that preserves\nboth scene observations and executed actions.\nWe therefore adopt visual and interaction memories that preserve\nspatial details and temporal action patterns, respectively,\nwithin a common short- and long-term hierarchy.",
        "chinese": "然而，跨时间尺度保留历史只是挑战的一部分：记忆还必须包含观测和已执行动作提供的互补信息。视觉观测描述场景构型及其变化，但可能漏掉采样帧之间的行为。在相同持续时间内，更密集地采样会增加视觉编码和存储开销。已经执行的动作前缀能够记录帧间动作，为视觉观测补充紧凑、时间上更密集的行为信息 [53, 50, 27]。因此，记忆需要考虑模态差异，同时保留场景观测与执行动作。我们据此使用视觉记忆和交互记忆，在共同的短期—长期层次下，分别保留空间细节与动作随时间变化的模式。",
        "label": "S1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b007",
          "S1.p3.1"
        ]
      },
      {
        "id": "m2-wam-b008",
        "sectionId": "s1",
        "kind": "paragraph",
        "english": "Building on these considerations, we propose **M2-WAM**, which augments a mixture-of-transformers (MoT) architecture with complementary visual and interaction memories across timescales, as illustrated in Figure (c). The visual memory preserves an initial observation anchor and recent observations as dense spatial key-value (KV) representations, while consolidating older information into fixed-size, layer-wise associative states through gated delta updates [41, 14]. To accommodate robot image sequences, we apply temporal decay once per observation according to elapsed time, rather than repeatedly across its spatial tokens. We further replace channel-wise erasure with a scalar erase gate per token and head to improve numerical stability. In parallel, the interaction memory encodes executed action prefixes into compact temporal representations and maintains a shared associative state. These memories are integrated into world-action modeling through layer-wise, query-conditioned retrieval. By combining bounded short-term memories with fixed-size associative states, M2-WAM enables persistent history conditioning with online memory storage and retrieval costs independent of episode length.",
        "chinese": "基于上述考虑，我们提出 **M²-WAM**：在混合 Transformer（MoT）架构中加入跨时间尺度、相互补充的视觉与交互记忆，如图 (c) 所示。视觉记忆将初始观测锚点和近期观测保留为稠密的空间键值（KV）表示，并通过带门控的增量更新，把较早信息汇入固定大小、逐层独立的关联状态 [41, 14]。为了适配机器人图像序列，我们按经过的时间对每次观测施加一次时间衰减，而不是对该观测内的每个空间 token 重复衰减。我们还将逐通道擦除改成每个 token、每个注意力头共享一个标量擦除门，以提高数值稳定性。与此同时，交互记忆把已执行动作前缀编码成紧凑的时间表示，并维护一个共享的关联状态。这些记忆通过逐层、由查询决定的检索接入世界—动作建模。有界短期记忆与固定大小关联状态相结合，使 M²-WAM 能够持续利用历史，并让在线记忆存储与检索成本不随回合长度增长。",
        "label": "S1.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b008",
          "S1.p4.1"
        ]
      },
      {
        "id": "m2-wam-b009",
        "sectionId": "s1",
        "kind": "paragraph",
        "english": "Our main contributions are as follows:\n1) We propose M2-WAM, a world-action model equipped with modality-specialized hierarchical memory that jointly preserves visual observations and executed interactions across short and long timescales.\n2) We develop modality-specific memory representations and associative consolidation mechanisms, together with complementary retrieval pathways that incorporate historical information into world-action computation with bounded online memory and retrieval costs.\n3) We conduct extensive experiments on MIKASA-Robo\n[10], RMBench [9],\nRoboTwin 2.0 [8], and three real-world tasks,\ncomplemented by ablation studies and qualitative and quantitative\nanalyses. Results demonstrate improved performance on memory-dependent\ntasks with bounded online memory and retrieval costs,\nsupporting the effectiveness and efficiency of our method.",
        "chinese": "主要贡献如下：\n1）提出 M²-WAM，通过按模态专门设计的分层记忆，在短、长两个时间尺度上共同保留视觉观测和已执行交互。\n2）设计模态专属的记忆表示、关联式整合机制及互补检索路径，在有界在线记忆与检索成本下，将历史信息纳入世界—动作计算。\n3）在 MIKASA-Robo [10]、RMBench [9]、RoboTwin 2.0 [8] 和三个真实任务上开展广泛实验，并补充消融、定性和定量分析。结果表明，该方法在限制在线记忆与检索开销的同时，提高了记忆依赖任务的表现，支持其有效性与效率。",
        "label": "S1.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b009",
          "S1.p5.1"
        ]
      },
      {
        "id": "m2-wam-b010",
        "sectionId": "s1",
        "kind": "figure-caption",
        "english": "Figure 2: **Overview of the M2-WAM architecture.\n(a) Video and action diffusion transformers form a mixture-of-transformers backbone; future-video prediction is training-only.\n(b) Action features retrieve visual memory within MoT attention and interaction memory (IM) through a reader. Both combine short-term memory (STM) attention with associative long-term memory (LTM) readouts.\n(c) Modality-specific writers consolidate evicted visual key-value entries and executed prefixes into fixed-size LTM states using a common gated delta update rule.\nBlue and orange indicate visual and interaction memory, respectively.\nSome normalization and scaling operations are omitted.**",
        "chinese": "图 2：**M²-WAM 架构总览。\n(a) 视频和动作扩散 Transformer 组成 MoT 主干；未来视频预测只用于训练。\n(b) 动作特征在 MoT 注意力中检索视觉记忆，并通过读取器检索交互记忆（IM）。两者都结合短期记忆（STM）注意力与关联式长期记忆（LTM）读出。\n(c) 模态专属写入器采用相同的门控增量更新规则，将被移出的视觉键值条目和已执行动作前缀汇入固定大小的长期记忆。\n蓝色、橙色分别表示视觉和交互记忆。\n图中省略部分归一化与缩放操作。**",
        "label": "S1.F2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b010",
          "S1.F2",
          "Figure 2",
          "图 2"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig2.png",
        "imageAlt": "M²-WAM · Figure 2"
      }
    ]
  },
  {
    "id": "s2",
    "number": "·",
    "titleEn": "2 Related Work",
    "titleZh": "2 相关工作",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b011",
        "sectionId": "s2",
        "kind": "heading",
        "english": "2 Related Work",
        "chinese": "2 相关工作",
        "label": "S2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b011",
          "S2"
        ]
      }
    ]
  },
  {
    "id": "s2-ss1",
    "number": "·",
    "titleEn": "2.1 World-Action Models",
    "titleZh": "2.1 世界—动作模型",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b012",
        "sectionId": "s2-ss1",
        "kind": "heading",
        "english": "2.1 World-Action Models",
        "chinese": "2.1 世界—动作模型",
        "label": "S2.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b012",
          "S2.SS1"
        ]
      },
      {
        "id": "m2-wam-b013",
        "sectionId": "s2-ss1",
        "kind": "paragraph",
        "english": "Recent robot policies learn compact state representations [24], couple visual prediction with policy learning [34, 15, 7], or plan with predicted future states [11, 47, 46, 16]. World-action models connect visual dynamics prediction with action generation through unified generative models or coupled video–action architectures [54, 6, 2, 18]. DreamZero and LingBot-VA demonstrate the potential of video-based world modeling for generalizable robot control [42, 19]. Recent studies further investigate video-action coupling and its role in policy learning and task transfer [25, 35, 5, 32]. Inference efficiency is also a practical concern for robot policies [45]. Fast-WAM retains video co-training but skips future prediction at test time, whereas Faster-WAM preserves future conditioning through selective video-action interactions [44, 48]. Building on Fast-WAM, we investigate how visual and executed-action histories can support action generation under a bounded online memory budget.",
        "chinese": "近期机器人策略会学习紧凑状态表示 [24]、将视觉预测与策略学习结合 [34, 15, 7]，或利用预测的未来状态进行规划 [11, 47, 46, 16]。世界—动作模型通过统一生成模型或相互耦合的视频—动作架构，把视觉动态预测与动作生成连接起来 [54, 6, 2, 18]。DreamZero 和 LingBot-VA 展示了基于视频的世界建模用于可泛化机器人控制的潜力 [42, 19]。近期工作进一步研究了视频—动作耦合，以及它对策略学习和任务迁移的作用 [25, 35, 5, 32]。推理效率也是机器人策略的实际需求 [45]。Fast-WAM 保留视频联合训练，但在测试时跳过未来预测；Faster-WAM 则通过选择性的视频—动作交互保留未来条件信息 [44, 48]。本文以 Fast-WAM 为基础，研究如何在有界在线记忆预算下，用视觉历史和已执行动作历史支持动作生成。",
        "label": "S2.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b013",
          "S2.SS1.p1.1"
        ]
      }
    ]
  },
  {
    "id": "s2-ss2",
    "number": "·",
    "titleEn": "2.2 Memory-Augmented Robotic Policies",
    "titleZh": "2.2 记忆增强机器人策略",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b014",
        "sectionId": "s2-ss2",
        "kind": "heading",
        "english": "2.2 Memory-Augmented Robotic Policies",
        "chinese": "2.2 记忆增强机器人策略",
        "label": "S2.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b014",
          "S2.SS2"
        ]
      },
      {
        "id": "m2-wam-b015",
        "sectionId": "s2-ss2",
        "kind": "paragraph",
        "english": "Memory-augmented robotic policies address partial observability through explicit memory banks, compressed visual histories, and selective retrieval [43, 37, 12, 5, 21, 36]. MemoryVLA maintains perceptual and cognitive memory streams, retrieving historical context with current tokens and consolidating redundant entries [30]. MemoryVLA++ combines this memory with imagined future latents to condition action generation [29]. BridgeVLA++ pairs temporal memory of historical keyframes with spatial memory of the initial scene geometry, supporting task-progress reasoning and localization under occlusion [20]. MemoryWAM combines recent observations, anchor frames, and historical gist tokens [40], whereas HiMem-WAM stores compact task states at predicted skill boundaries [33]. To retain history without accumulating tokens, recurrent approaches maintain fixed-size associative states using gated delta updates [41, 14]. DRAM jointly incorporates tokens within each observation [49], while MemBodied combines action summaries with their observed visual consequences [27]. The latter also highlights the relevance of behavioral history, explored through joint visual-action representations in AEM and executed-action memory in ActMem-VLA [53, 50]. M2-WAM organizes visual observations and executed action prefixes into separate pathways, each combining explicit short-term storage with associative long-term consolidation. Dense visual KV features and compact temporal action representations are retained and retrieved through modality-specific structures, while entries evicted from each short-term window update its corresponding fixed-size associative state.",
        "chinese": "记忆增强机器人策略通过显式记忆库、视觉历史压缩和选择性检索，处理部分可观测问题 [43, 37, 12, 5, 21, 36]。MemoryVLA 维护感知和认知两条记忆流，用当前 token 检索历史上下文，并整合冗余条目 [30]。MemoryVLA++ 将这类记忆与想象的未来潜表示结合，用于调节动作生成 [29]。BridgeVLA++ 把历史关键帧的时间记忆与初始场景几何的空间记忆配对，以支持任务进度推理和遮挡下的定位 [20]。MemoryWAM 结合近期观测、锚点帧和历史概要 token [40]；HiMem-WAM 则在预测的技能边界处存储紧凑任务状态 [33]。为避免历史 token 越积越多，循环方法通过带门控的增量更新维护固定大小的关联状态 [41, 14]。DRAM 联合处理每次观测内的 token [49]，MemBodied 则结合动作摘要及其可观测视觉后果 [27]。后者也强调行为历史的重要性；AEM 通过视觉—动作联合表示、ActMem-VLA 通过已执行动作记忆研究了这一点 [53, 50]。M²-WAM 为视觉观测和执行动作前缀设置独立路径，两条路径都结合显式短期存储与关联式长期整合。稠密视觉 KV 特征和紧凑动作时间表示通过模态专属结构保存、检索；条目离开各自的短期窗口时，再更新对应的固定大小关联状态。",
        "label": "S2.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b015",
          "S2.SS2.p1.1"
        ]
      }
    ]
  },
  {
    "id": "s3",
    "number": "·",
    "titleEn": "3 Method",
    "titleZh": "3 方法",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b016",
        "sectionId": "s3",
        "kind": "heading",
        "english": "3 Method",
        "chinese": "3 方法",
        "label": "S3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b016",
          "S3"
        ]
      }
    ]
  },
  {
    "id": "s3-ss1",
    "number": "·",
    "titleEn": "3.1 Problem Formulation and Architecture",
    "titleZh": "3.1 问题定义与架构",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b017",
        "sectionId": "s3-ss1",
        "kind": "heading",
        "english": "3.1 Problem Formulation and Architecture",
        "chinese": "3.1 问题定义与架构",
        "label": "S3.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b017",
          "S3.SS1"
        ]
      },
      {
        "id": "m2-wam-b018",
        "sectionId": "s3-ss1",
        "kind": "paragraph",
        "english": "We consider long-horizon robotic manipulation under partial observability,\nwhere action generation may depend on information beyond the current observation.\nAt each replanning step $t$, the robot receives an observation\n$o_{t}=(\\mathcal{I}_{t},\\mathbf{s}_{t})$, comprising multi-view images and\nproprioceptive state, and a task instruction $\\ell$. Given a bounded\nmemory bank $\\mathcal{M}_{t}$ representing past observations and executed actions, the\npolicy predicts an action chunk $\\mathbf{A}_{t}\\in\\mathbb{R}^{H\\times d_{a}}$:",
        "chinese": "我们研究部分可观测条件下的长时程机器人操作，此时动作生成可能依赖当前观测之外的信息。在每个重新规划时刻 $t$，机器人收到观测 $o_t=(\\mathcal I_t,\\mathbf s_t)$，其中包含多视角图像和本体状态，同时收到任务指令 $\\ell$。给定表示过去观测及已执行动作的有界记忆库 $\\mathcal M_t$，策略预测动作块 $\\mathbf A_t\\in\\mathbb R^{H\\times d_a}$：",
        "label": "S3.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b018",
          "S3.SS1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b019",
        "sectionId": "s3-ss1",
        "kind": "equation",
        "english": "$$\n\\pi_{\\theta}(\\mathbf{A}_{t}\\mid o_{t},\\ell,\\mathcal{M}_{t}).\n$$\n(1)",
        "chinese": "$$\n\\pi_{\\theta}(\\mathbf{A}_{t}\\mid o_{t},\\ell,\\mathcal{M}_{t}).\n$$\n(1)",
        "label": "S3.E1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b019",
          "S3.E1",
          "Eq. 1",
          "公式 1"
        ]
      },
      {
        "id": "m2-wam-b020",
        "sectionId": "s3-ss1",
        "kind": "paragraph",
        "english": "Here, $H$ is the prediction horizon and $d_{a}$ is the action dimension.\nThe online memory satisfies $\\operatorname{Size}(\\mathcal{M}_{t})\\leq B$,\nwhere $B$ is a fixed budget independent of episode length.",
        "chinese": "其中，$H$ 为预测时域长度，$d_a$ 为动作维度。在线记忆满足 $\\operatorname{Size}(\\mathcal M_t)\\leq B$，$B$ 是与回合长度无关的固定预算。",
        "label": "S3.SS1.p1.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b020",
          "S3.SS1.p1.2"
        ]
      },
      {
        "id": "m2-wam-b021",
        "sectionId": "s3-ss1",
        "kind": "paragraph",
        "english": "As illustrated in Figure 2,\nM2-WAM builds on Fast-WAM’s MoT backbone, comprising\na video Diffusion Transformer (DiT) [28] and an action DiT. During inference, the video DiT encodes the current\nobservation into layer-wise visual KV representations that condition\niterative action denoising in the action DiT, without generating future video.",
        "chinese": "如图 2 所示，M²-WAM 基于 Fast-WAM 的 MoT 主干，由一个视频扩散 Transformer（DiT）[28] 和一个动作 DiT 组成。推理时，视频 DiT 把当前观测编码成逐层视觉 KV 表示，为动作 DiT 的迭代去噪提供条件，不生成未来视频。",
        "label": "S3.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b021",
          "S3.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b022",
        "sectionId": "s3-ss1",
        "kind": "paragraph",
        "english": "We augment this architecture with complementary visual and interaction\nmemories, each combining bounded short-term memory (STM) with fixed-size\nassociative long-term memory (LTM). The action DiT directly retrieves\nhistorical context from both memory streams during denoising.",
        "chinese": "我们为该架构加入互补的视觉与交互记忆，每种记忆都由有界短期记忆（STM）和固定大小的关联式长期记忆（LTM）组成。动作 DiT 在去噪时直接从两条记忆流检索历史上下文。",
        "label": "S3.SS1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b022",
          "S3.SS1.p3.1"
        ]
      }
    ]
  },
  {
    "id": "s3-ss2",
    "number": "·",
    "titleEn": "3.2 Short-Term Visual and Interaction Memory",
    "titleZh": "3.2 短期视觉与交互记忆",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b023",
        "sectionId": "s3-ss2",
        "kind": "heading",
        "english": "3.2 Short-Term Visual and Interaction Memory",
        "chinese": "3.2 短期视觉与交互记忆",
        "label": "S3.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b023",
          "S3.SS2"
        ]
      },
      {
        "id": "m2-wam-b024",
        "sectionId": "s3-ss2",
        "kind": "paragraph",
        "english": "Visual and interaction STM preserve recent visual context and executed\naction prefixes in separate bounded first-in, first-out (FIFO) queues. Let $\\mathcal{W}_{t}$ denote the ordered indices\nof retained historical entries before replanning step $t$, with\n$|\\mathcal{W}_{t}|\\leq N$. Each entry pairs a sampled observation with the\naction prefix executed after that observation.\nThe effect of FIFO length is examined in Appendix C.1.",
        "chinese": "视觉和交互短期记忆分别用有界的先进先出（FIFO）队列，保留近期视觉上下文和已执行动作前缀。用 $\\mathcal W_t$ 表示时刻 $t$ 重新规划前所保留历史条目的有序索引，满足 $|\\mathcal W_t|\\leq N$。每个条目把一帧采样观测与该观测之后实际执行的动作前缀配对。附录 C.1 检验了 FIFO 长度的影响。",
        "label": "S3.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b024",
          "S3.SS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b025",
        "sectionId": "s3-ss2",
        "kind": "paragraph",
        "english": "**Visual memory.** For each observation $i$, we cache the dense spatial KV tensors\n$(\\mathbf{K}_{i}^{(r)},\\mathbf{V}_{i}^{(r)})$ produced at every\nlayer $r$ of the video DiT. Each observation is encoded without reading historical memory,\nand its cached representations retain the spatial token layout\nwithout additional pooling. Visual STM maintains these layer-wise KV\nentries in chronological order. In addition, the KV representations of\nthe episode’s first observation form a permanent visual anchor, retained\noutside the FIFO without consuming its $N$ slots.",
        "chinese": "**视觉记忆。** 对每次观测 $i$，缓存视频 DiT 各层 $r$ 产生的稠密空间 KV 张量 $(\\mathbf K_i^{(r)},\\mathbf V_i^{(r)})$。编码该观测时不读取历史记忆，缓存表示保留空间 token 布局，不作额外池化。视觉短期记忆按时间顺序维护这些逐层 KV 条目。此外，回合首次观测的 KV 表示形成永久视觉锚点，单独保存在 FIFO 外，不占用其 $N$ 个位置。",
        "label": "S3.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b025",
          "S3.SS2.p2.1"
        ]
      },
      {
        "id": "m2-wam-b026",
        "sectionId": "s3-ss2",
        "kind": "paragraph",
        "english": "**Interaction memory.** Interaction STM stores normalized executed action\nprefixes $\\mathbf{A}_{i}^{\\mathrm{exec}}$ in a matching FIFO. For retrieval,\na temporal encoder applies one-dimensional convolutions\nand adaptive average pooling, followed by a linear projection and layer\nnormalization:",
        "chinese": "**交互记忆。** 交互短期记忆使用与视觉队列对应的 FIFO，保存归一化后的已执行动作前缀 $\\mathbf A_i^{\\mathrm{exec}}$。检索时，时间编码器先进行一维卷积和自适应平均池化，再作线性投影和层归一化：",
        "label": "S3.SS2.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b026",
          "S3.SS2.p3.1"
        ]
      },
      {
        "id": "m2-wam-b027",
        "sectionId": "s3-ss2",
        "kind": "equation",
        "english": "$$\n\\mathbf{Z}_{i}=E_{\\psi}(\\mathbf{A}_{i}^{\\mathrm{exec}})\\in\\mathbb{R}^{P\\times d_{m}},\n$$\n(2)",
        "chinese": "$$\n\\mathbf{Z}_{i}=E_{\\psi}(\\mathbf{A}_{i}^{\\mathrm{exec}})\\in\\mathbb{R}^{P\\times d_{m}},\n$$\n(2)",
        "label": "S3.E2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b027",
          "S3.E2",
          "Eq. 2",
          "公式 2"
        ]
      },
      {
        "id": "m2-wam-b028",
        "sectionId": "s3-ss2",
        "kind": "paragraph",
        "english": "where $P$ is the number of tokens per executed prefix and $d_{m}$ is their\nfeature dimension. The resulting tokens\nsummarize successive temporal regions and provide\nan explicit representation of recent robot behavior for retrieval.",
        "chinese": "其中，$P$ 为每个执行前缀编码出的 token 数，$d_m$ 为其特征维度。得到的 token 分别概括连续的时间片段，为检索提供近期机器人行为的显式表示。",
        "label": "S3.SS2.p3.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b028",
          "S3.SS2.p3.2"
        ]
      }
    ]
  },
  {
    "id": "s3-ss3",
    "number": "·",
    "titleEn": "3.3 Associative Long-Term Memory",
    "titleZh": "3.3 关联式长期记忆",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b029",
        "sectionId": "s3-ss3",
        "kind": "heading",
        "english": "3.3 Associative Long-Term Memory",
        "chinese": "3.3 关联式长期记忆",
        "label": "S3.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b029",
          "S3.SS3"
        ]
      },
      {
        "id": "m2-wam-b030",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "When advancing a full FIFO, we consolidate its oldest entry into a\nfixed-size associative state before eviction. Visual LTM maintains\nan independent multi-head state at each layer of the video DiT, while interaction\nLTM maintains one multi-head state shared across layers of the action DiT.\nThe writers are independently parameterized and follow a common update\nrule. Below, we describe one head, omitting modality and layer indices.\nIts state $\\mathbf{S}\\in\\mathbb{R}^{d_{k}\\times d_{v}}$, where $d_{k}$ and $d_{v}$\nare the per-head key and value dimensions, is initialized to zero at the\nstart of each episode.",
        "chinese": "当已满的 FIFO 向前推进时，先把最老条目整合进固定大小的关联状态，再将其移出。视觉长期记忆在视频 DiT 的每一层维护独立多头状态，交互长期记忆则维护一个由动作 DiT 各层共享的多头状态。两种写入器参数独立，但采用相同的更新规则。以下描述单个头，并省略模态与层索引。状态为 $\\mathbf S\\in\\mathbb R^{d_k\\times d_v}$，$d_k,d_v$ 分别是每头的键、值维度；每个回合开始时将它置零。",
        "label": "S3.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b030",
          "S3.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b031",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "**Writing representations.**\nFor visual writes, we reuse the video DiT’s native keys before rotary\nposition embeddings (RoPE) [31], together with its native values.\nThe writer applies per-head $\\ell_{2}$ normalization to the keys and predicts\nits gates from normalized and projected value features. For interaction\nwrites, the action content tokens $\\mathbf{Z}_{i}$ are normalized and\nprojected into writer features, augmented with sinusoidal within-chunk\nphase encodings, and mapped to memory keys and values.\nThe keys are also $\\ell_{2}$-normalized.\nGate projection in Figure 2(c) predicts erase\nand write gates and decay rates.",
        "chinese": "**写入表示。** 视觉写入复用视频 DiT 在旋转位置编码（RoPE）[31] 之前的原生键以及原生值。写入器按头对键作 $\\ell_2$ 归一化，并从归一化、投影后的值特征预测门控。交互写入则将动作内容 token $\\mathbf Z_i$ 归一化并投影成写入特征，加入动作块内部的正弦相位编码，再映射为记忆键和值。这些键同样进行 $\\ell_2$ 归一化。图 2(c) 的门控投影预测擦除门、写入门和衰减率。",
        "label": "S3.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b031",
          "S3.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b032",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "**Gated delta update.**\nWe build on Gated DeltaNet-2 [14], adapting its erase\ngranularity and temporal decay to WAM memory,\nas illustrated in Figure 2(c).\nWe predict one scalar erase gate per token and head, shared across\nkey channels, while retaining independent channel-wise writing.\nScalar erasure avoids the numerical instability we observe with channel-wise erasure during training.",
        "chinese": "**门控增量更新。** 我们以 Gated DeltaNet-2 [14] 为基础，针对 WAM 记忆调整擦除粒度和时间衰减，如图 2(c) 所示。每个 token、每个头预测一个由所有键通道共享的标量擦除门，同时保留独立的逐通道写入。标量擦除避免了训练中观察到的逐通道擦除数值不稳定问题。",
        "label": "S3.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b032",
          "S3.SS3.p3.1"
        ]
      },
      {
        "id": "m2-wam-b033",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "Spatial tokens from the same observation share a timestamp, so we apply\ntemporal decay once per evicted entry rather than once per spatial token.\nThe same entry-level decay applies to interaction memory.\nFor each evicted entry $e$, we first decay the memory state:",
        "chinese": "同一观测的空间 token 具有相同时间戳，因此我们对每个移出条目只施加一次时间衰减，而不是每个空间 token 衰减一次。交互记忆也采用这种条目级衰减。对于每个移出条目 $e$，首先衰减记忆状态：",
        "label": "S3.SS3.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b033",
          "S3.SS3.p4.1"
        ]
      },
      {
        "id": "m2-wam-b034",
        "sectionId": "s3-ss3",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\mathbf{D}_{e}=\\operatorname{diag}\\left(\\exp(-\\Delta_{e}\\boldsymbol{\\lambda}_{e})\\right), \\\\\n\\mathbf{S}_{e,0}=\\mathbf{D}_{e}\\mathbf{S}_{e-1}.\n\\end{aligned}\n$$\n(3)",
        "chinese": "$$\n\\begin{aligned}\n\\mathbf{D}_{e}=\\operatorname{diag}\\left(\\exp(-\\Delta_{e}\\boldsymbol{\\lambda}_{e})\\right), \\\\\n\\mathbf{S}_{e,0}=\\mathbf{D}_{e}\\mathbf{S}_{e-1}.\n\\end{aligned}\n$$\n(3)",
        "label": "S3.E3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b034",
          "S3.E3",
          "Eq. 3",
          "公式 3"
        ]
      },
      {
        "id": "m2-wam-b035",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "Here, $\\boldsymbol{\\lambda}_{e}\\in\\mathbb{R}_{>0}^{d_{k}}$ contains\ninput-dependent decay rates predicted from writer features averaged over\nthe entry’s tokens. $\\Delta_{e}$ is the source-frame interval since the preceding\nwritten entry, normalized by the memory sampling stride and set to one\nfor the first write. Interaction entries use their paired observations’\nsource-frame indices, so decay in both streams follows elapsed source time.",
        "chinese": "其中，$\\boldsymbol\\lambda_e\\in\\mathbb R_{>0}^{d_k}$ 是由条目内 token 的平均写入特征预测的、随输入变化的衰减率。$\\Delta_e$ 是当前条目与上一个写入条目之间的源帧间隔，按记忆采样步长归一化；首次写入时取 1。交互条目使用配对观测的源帧索引，因此两条记忆流的衰减都依据实际经过的源序列时间。",
        "label": "S3.SS3.p4.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b035",
          "S3.SS3.p4.2"
        ]
      },
      {
        "id": "m2-wam-b036",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "We then process the $J_{e}$ tokens in entry $e$ sequentially in flattened spatial\nor temporal order, indexed by $j=1,\\ldots,J_{e}$. Let\n$\\mathbf{k}_{e,j}\\in\\mathbb{R}^{d_{k}}$ and\n$\\mathbf{v}_{e,j}\\in\\mathbb{R}^{d_{v}}$ denote the token’s key and value,\nrespectively, with $\\|\\mathbf{k}_{e,j}\\|_{2}=1$. The update is",
        "chinese": "随后按展平后的空间或时间顺序，依次处理条目 $e$ 中的 $J_e$ 个 token，索引为 $j=1,\\ldots,J_e$。记该 token 的键和值为 $\\mathbf k_{e,j}\\in\\mathbb R^{d_k}$、$\\mathbf v_{e,j}\\in\\mathbb R^{d_v}$，且 $\\|\\mathbf k_{e,j}\\|_2=1$。更新如下：",
        "label": "S3.SS3.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b036",
          "S3.SS3.p5.1"
        ]
      },
      {
        "id": "m2-wam-b037",
        "sectionId": "s3-ss3",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\mathbf{S}_{e,j}=\\left(\\mathbf{I}-\\beta_{e,j}\\mathbf{k}_{e,j}\\mathbf{k}_{e,j}^{\\top}\\right)\\mathbf{S}_{e,j-1} \\\\\n+\\mathbf{k}_{e,j}\\left(\\mathbf{w}_{e,j}\\odot\\mathbf{v}_{e,j}\\right)^{\\top}.\n\\end{aligned}\n$$\n(4)",
        "chinese": "$$\n\\begin{aligned}\n\\mathbf{S}_{e,j}=\\left(\\mathbf{I}-\\beta_{e,j}\\mathbf{k}_{e,j}\\mathbf{k}_{e,j}^{\\top}\\right)\\mathbf{S}_{e,j-1} \\\\\n+\\mathbf{k}_{e,j}\\left(\\mathbf{w}_{e,j}\\odot\\mathbf{v}_{e,j}\\right)^{\\top}.\n\\end{aligned}\n$$\n(4)",
        "label": "S3.E4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b037",
          "S3.E4",
          "Eq. 4",
          "公式 4"
        ]
      },
      {
        "id": "m2-wam-b038",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "Here, $\\mathbf{I}$ is the $d_{k}\\times d_{k}$ identity matrix and $\\odot$\ndenotes element-wise multiplication. The memory predicts the value\nassociated with the incoming key as\n$\\mathbf{S}_{e,j-1}^{\\top}\\mathbf{k}_{e,j}$. The update applies a\nrank-one correction along $\\mathbf{k}_{e,j}$, subtracting this prediction\nunder the scalar erase gate $\\beta_{e,j}\\in(0,1)$ and inserting the\nincoming value under the independent channel-wise write gate\n$\\mathbf{w}_{e,j}\\in(0,1)^{d_{v}}$.\nBoth gates are predicted by separate sigmoid projections of the token’s\nwriter feature. After all $J_{e}$ tokens, the updated state is\n$\\mathbf{S}_{e}=\\mathbf{S}_{e,J_{e}}$.",
        "chinese": "其中，$\\mathbf I$ 为 $d_k\\times d_k$ 单位矩阵，$\\odot$ 表示逐元素相乘。记忆对输入键所对应值的预测是 $\\mathbf S_{e,j-1}^{\\top}\\mathbf k_{e,j}$。更新沿 $\\mathbf k_{e,j}$ 方向作秩一修正：用标量擦除门 $\\beta_{e,j}\\in(0,1)$ 减去上述预测，再用独立的逐通道写入门 $\\mathbf w_{e,j}\\in(0,1)^{d_v}$ 写入新值。两个门分别通过 token 写入特征的独立 sigmoid 投影得到。处理完全部 $J_e$ 个 token 后，更新状态为 $\\mathbf S_e=\\mathbf S_{e,J_e}$。",
        "label": "S3.SS3.p5.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b038",
          "S3.SS3.p5.2"
        ]
      },
      {
        "id": "m2-wam-b039",
        "sectionId": "s3-ss3",
        "kind": "paragraph",
        "english": "For unit-norm keys, scalar erasure satisfies\n$\\|\\mathbf{I}-\\beta\\mathbf{k}\\mathbf{k}^{\\top}\\|_{2}\\leq 1$.\nTogether with the contractive entry-level decay, this makes the direct\npropagation of the previous state non-expansive for fixed keys and gates.\nFurther update details are in Appendix A.3.",
        "chinese": "对单位范数的键，标量擦除满足 $\\|\\mathbf I-\\beta\\mathbf k\\mathbf k^\\top\\|_2\\leq1$。结合具有收缩性的条目级衰减，在键和门控固定时，旧状态的直接传播不会被放大。更多更新细节见附录 A.3。",
        "label": "S3.SS3.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b039",
          "S3.SS3.p6.1"
        ]
      }
    ]
  },
  {
    "id": "s3-ss4",
    "number": "·",
    "titleEn": "3.4 Memory-Augmented Action Generation",
    "titleZh": "3.4 记忆增强的动作生成",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b040",
        "sectionId": "s3-ss4",
        "kind": "heading",
        "english": "3.4 Memory-Augmented Action Generation",
        "chinese": "3.4 记忆增强的动作生成",
        "label": "S3.SS4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b040",
          "S3.SS4"
        ]
      },
      {
        "id": "m2-wam-b041",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "At each denoising iteration, the action DiT uses its features\nto retrieve context from short- and long-term memories,\nas shown in Figure 2(b).\nFor visual memory, queries from action features perform\ncomparably to those from current-observation features in our\nexperiments. We choose the former because it avoids recursively encoding\nhistorical observations with memory and reduces training cost.",
        "chinese": "每次去噪迭代中，动作 DiT 都用自身特征检索短期和长期记忆，如图 2(b) 所示。在视觉记忆方面，实验中使用动作特征作查询与使用当前观测特征作查询的表现相当。我们选择前者，因为这样无需在编码历史观测时递归读取记忆，可以降低训练成本。",
        "label": "S3.SS4.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b041",
          "S3.SS4.p1.1"
        ]
      },
      {
        "id": "m2-wam-b042",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "**Short-term memory retrieval.**\nAt layer $r$, action queries attend to the KV representations\nof the current observation, the permanent visual anchor, the visual\nFIFO, and the noisy action sequence through the backbone’s MoT attention.\nA shared cross-attention module reads the interaction\ncontent tokens $\\mathbf{Z}_{i}$ every five\nlayers of the action DiT. Relative-age embeddings augment historical visual keys and\ninteraction content tokens at retrieval time, allowing the readers to\ndistinguish entries within each FIFO.",
        "chinese": "**短期记忆检索。** 在第 $r$ 层，动作查询通过主干 MoT 注意力，关注当前观测、永久视觉锚点、视觉 FIFO 及带噪动作序列的 KV 表示。一个共享交叉注意力模块每隔五层动作 DiT 读取交互内容 token $\\mathbf Z_i$。检索时，在历史视觉键和交互内容 token 中加入相对年龄嵌入，使读取器能够区分 FIFO 内各条目的新旧位置。",
        "label": "S3.SS4.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b042",
          "S3.SS4.p2.1"
        ]
      },
      {
        "id": "m2-wam-b043",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "**Long-term memory retrieval.**\nLet $\\mathbf{S}_{\\mathrm{v}}^{(r)}$ and $\\mathbf{S}_{\\mathrm{a}}$ denote\nthe visual and interaction LTM states in the memory bank $\\mathcal{M}_{t}$,\nwith head indices omitted. For one head of either memory, the readout is",
        "chinese": "**长期记忆检索。** 记 $\\mathbf S_{\\mathrm v}^{(r)}$、$\\mathbf S_{\\mathrm a}$ 分别为记忆库 $\\mathcal M_t$ 中的视觉和交互长期状态，省略头索引。对任一记忆的单个头，读出为：",
        "label": "S3.SS4.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b043",
          "S3.SS4.p3.1"
        ]
      },
      {
        "id": "m2-wam-b044",
        "sectionId": "s3-ss4",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\mathbf{q}=\\frac{\\mathbf{W}_{q}\\mathbf{x}}{\\sqrt{d_{k}}\\,\\|\\mathbf{W}_{q}\\mathbf{x}\\|_{2}}, \\\\\n\\mathbf{u}=\\mathbf{S}^{\\top}\\mathbf{q}.\n\\end{aligned}\n$$\n(5)",
        "chinese": "$$\n\\begin{aligned}\n\\mathbf{q}=\\frac{\\mathbf{W}_{q}\\mathbf{x}}{\\sqrt{d_{k}}\\,\\|\\mathbf{W}_{q}\\mathbf{x}\\|_{2}}, \\\\\n\\mathbf{u}=\\mathbf{S}^{\\top}\\mathbf{q}.\n\\end{aligned}\n$$\n(5)",
        "label": "S3.E5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b044",
          "S3.E5",
          "Eq. 5",
          "公式 5"
        ]
      },
      {
        "id": "m2-wam-b045",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "Here, $\\mathbf{x}$ is the action feature supplied to the reader,\n$\\mathbf{W}_{q}$ is its learned query projection, and $\\mathbf{S}$ is\nthe corresponding per-head state.\nThus, $\\mathbf{q}\\in\\mathbb{R}^{d_{k}}$ and\n$\\mathbf{u}\\in\\mathbb{R}^{d_{v}}$. The head outputs are concatenated,\nlayer-normalized, and projected back to the hidden dimension of the action DiT.",
        "chinese": "其中，$\\mathbf x$ 为输入读取器的动作特征，$\\mathbf W_q$ 为可学习查询投影，$\\mathbf S$ 为对应的单头状态。因此 $\\mathbf q\\in\\mathbb R^{d_k}$，$\\mathbf u\\in\\mathbb R^{d_v}$。各头输出拼接后，经过层归一化，再投影回动作 DiT 的隐藏维度。",
        "label": "S3.SS4.p3.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b045",
          "S3.SS4.p3.2"
        ]
      },
      {
        "id": "m2-wam-b046",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "The visual LTM reader uses the attention block’s normalized,\ntimestep-modulated input. Its projected readout is added to the MoT\nattention output before the timestep-conditioned residual gate.\nThe interaction LTM reader uses normalized action features after\ninteraction STM cross-attention and adds its output as a separate\nresidual every five layers. Visual readers have\nlayer-specific projections, while the interaction reader is shared\nacross insertion layers.",
        "chinese": "视觉长期记忆读取器使用注意力模块中经过归一化、并按去噪时间步调制的输入。其投影后的读出加到 MoT 注意力输出上，位置在时间步条件残差门之前。交互长期记忆读取器则使用交互短期记忆交叉注意力之后的归一化动作特征，每隔五层通过单独的残差加入输出。视觉读取器的投影按层独立，交互读取器则由所有插入层共享。",
        "label": "S3.SS4.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b046",
          "S3.SS4.p4.1"
        ]
      },
      {
        "id": "m2-wam-b047",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "**Training.**\nWe follow Fast-WAM’s joint flow-matching formulation\n[23, 44].\nLet $\\mathbf{y}$ denote either a normalized demonstrated action\nchunk or future video latents. For each branch, we independently\nsample a noise level $\\tau\\in(0,1)$ and standard Gaussian noise\n$\\boldsymbol{\\epsilon}$ to construct",
        "chinese": "**训练。** 我们沿用 Fast-WAM 的联合流匹配形式 [23, 44]。用 $\\mathbf y$ 表示归一化的示范动作块或未来视频潜变量。对每条分支，独立采样噪声水平 $\\tau\\in(0,1)$ 和标准高斯噪声 $\\boldsymbol\\epsilon$，构造：",
        "label": "S3.SS4.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b047",
          "S3.SS4.p5.1"
        ]
      },
      {
        "id": "m2-wam-b048",
        "sectionId": "s3-ss4",
        "kind": "equation",
        "english": "$$\n\\mathbf{y}_{\\tau}=(1-\\tau)\\mathbf{y}+\\tau\\boldsymbol{\\epsilon}.\n$$\n(6)",
        "chinese": "$$\n\\mathbf{y}_{\\tau}=(1-\\tau)\\mathbf{y}+\\tau\\boldsymbol{\\epsilon}.\n$$\n(6)",
        "label": "S3.E6 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b048",
          "S3.E6",
          "Eq. 6",
          "公式 6"
        ]
      },
      {
        "id": "m2-wam-b049",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "The corresponding branch predicts the velocity\n$\\boldsymbol{\\epsilon}-\\mathbf{y}$, with objective",
        "chinese": "对应分支预测速度 $\\boldsymbol\\epsilon-\\mathbf y$，目标函数为：",
        "label": "S3.SS4.p5.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b049",
          "S3.SS4.p5.2"
        ]
      },
      {
        "id": "m2-wam-b050",
        "sectionId": "s3-ss4",
        "kind": "equation",
        "english": "$$\n\\mathcal{L}_{\\mathrm{FM}}(\\mathbf{y})=\\mathbb{E}\\!\\left[\\left\\|f_{\\theta}(\\mathbf{y}_{\\tau},\\tau,o_{t},\\ell,\\mathcal{M}_{t})-(\\boldsymbol{\\epsilon}-\\mathbf{y})\\right\\|_{2}^{2}\\right].\n$$\n(7)",
        "chinese": "$$\n\\mathcal{L}_{\\mathrm{FM}}(\\mathbf{y})=\\mathbb{E}\\!\\left[\\left\\|f_{\\theta}(\\mathbf{y}_{\\tau},\\tau,o_{t},\\ell,\\mathcal{M}_{t})-(\\boldsymbol{\\epsilon}-\\mathbf{y})\\right\\|_{2}^{2}\\right].\n$$\n(7)",
        "label": "S3.E7 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b050",
          "S3.E7",
          "Eq. 7",
          "公式 7"
        ]
      },
      {
        "id": "m2-wam-b051",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "Here, $f_{\\theta}$ denotes the corresponding branch’s velocity predictor.\nThe current observation $o_{t}$ provides clean conditioning alongside\nthe instruction $\\ell$. In implementation, we apply noise-level weighting\nand average squared errors over non-padded elements.\nApplying this objective to actions and video latents gives\n$\\mathcal{L}_{\\mathrm{act}}$ and $\\mathcal{L}_{\\mathrm{vid}}$,\nrespectively. The combined objective is",
        "chinese": "其中，$f_\\theta$ 是对应分支的速度预测器。当前观测 $o_t$ 与指令 $\\ell$ 共同提供不加噪的条件。实现中按噪声水平加权，并仅在非填充元素上计算平均平方误差。将该目标分别用于动作和视频潜变量，得到 $\\mathcal L_{\\mathrm{act}}$ 和 $\\mathcal L_{\\mathrm{vid}}$。合并后的目标为：",
        "label": "S3.SS4.p5.3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b051",
          "S3.SS4.p5.3"
        ]
      },
      {
        "id": "m2-wam-b052",
        "sectionId": "s3-ss4",
        "kind": "equation",
        "english": "$$\n\\mathcal{L}_{\\mathrm{train}}=\\mathcal{L}_{\\mathrm{act}}+\\lambda_{\\mathrm{vid}}\\mathcal{L}_{\\mathrm{vid}}.\n$$\n(8)",
        "chinese": "$$\n\\mathcal{L}_{\\mathrm{train}}=\\mathcal{L}_{\\mathrm{act}}+\\lambda_{\\mathrm{vid}}\\mathcal{L}_{\\mathrm{vid}}.\n$$\n(8)",
        "label": "S3.E8 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b052",
          "S3.E8",
          "Eq. 8",
          "公式 8"
        ]
      },
      {
        "id": "m2-wam-b053",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "Here, $\\lambda_{\\mathrm{vid}}$ balances action learning and video co-training.",
        "chinese": "其中，$\\lambda_{\\mathrm{vid}}$ 用于平衡动作学习和视频联合训练。",
        "label": "S3.SS4.p5.4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b053",
          "S3.SS4.p5.4"
        ]
      },
      {
        "id": "m2-wam-b054",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "During training, STM contains the preceding history window,\nwhile LTM is reconstructed by replaying earlier sampled history\nfrom the same episode under current parameters.\nWe detach historical visual KV while keeping memory\nwriters, readers, and the executed-prefix encoder trainable.\nBackpropagating through historical visual encoding increases training\ntime and GPU memory substantially, with little performance\nchange in our experiments.",
        "chinese": "训练时，短期记忆包含此前的历史窗口，长期记忆则在当前参数下，重放同一回合中更早的采样历史来重建。历史视觉 KV 停止梯度传播，但记忆写入器、读取器和已执行前缀编码器仍参与训练。实验发现，让梯度反传经过历史视觉编码会大幅增加训练时间与 GPU 显存占用，却几乎不改变性能。",
        "label": "S3.SS4.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b054",
          "S3.SS4.p6.1"
        ]
      },
      {
        "id": "m2-wam-b055",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "Additionally, to discourage shortcuts from visual context and action\ncontinuity, we randomly mask visual STM entries at retrieval and\nadd Gaussian noise to selected dimensions of normalized executed\nprefixes before encoding.",
        "chinese": "此外，为减少模型依赖视觉上下文和动作连续性走捷径，我们在检索时随机遮蔽视觉短期记忆条目，并在编码前，向归一化执行前缀的选定维度加入高斯噪声。",
        "label": "S3.SS4.p7.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b055",
          "S3.SS4.p7.1"
        ]
      },
      {
        "id": "m2-wam-b056",
        "sectionId": "s3-ss4",
        "kind": "paragraph",
        "english": "**Closed-loop inference.**\nDuring inference, the memory bank $\\mathcal{M}_{t}$ remains fixed\nthroughout action denoising. After generation, sampled observations\nenter the visual FIFO, while action prefixes enter the interaction\nFIFO once executed, with evicted entries consolidated into LTM.\nImplementation and training details are in Appendix A.",
        "chinese": "**闭环推理。** 推理时，记忆库 $\\mathcal M_t$ 在整个动作去噪过程中保持固定。生成动作后，采样观测进入视觉 FIFO；动作前缀在真正执行后才进入交互 FIFO，被移出的条目则整合进长期记忆。实现和训练细节见附录 A。",
        "label": "S3.SS4.p8.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b056",
          "S3.SS4.p8.1"
        ]
      }
    ]
  },
  {
    "id": "s4",
    "number": "·",
    "titleEn": "4 Experiments",
    "titleZh": "4 实验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b057",
        "sectionId": "s4",
        "kind": "heading",
        "english": "4 Experiments",
        "chinese": "4 实验",
        "label": "S4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b057",
          "S4"
        ]
      },
      {
        "id": "m2-wam-b058",
        "sectionId": "s4",
        "kind": "figure-caption",
        "english": "Figure 3: Robot platform used in real-world experiments and representative\ntasks from simulation benchmarks and real-world evaluation.",
        "chinese": "图 3：真实实验使用的机器人平台，以及仿真基准和真实评测中的代表性任务。",
        "label": "S4.F3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b058",
          "S4.F3",
          "Figure 3",
          "图 3"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig3.png",
        "imageAlt": "M²-WAM · Figure 3"
      },
      {
        "id": "m2-wam-b059",
        "sectionId": "s4",
        "kind": "table",
        "english": "Table 1: **MIKASA-Robo success rates (%).\nRC3/5/9 denote RememberColor with three, five, or nine candidates.\nBold marks column-wise best results in the main comparison.\nParentheses show gains over Fast-WAM in percentage points.**\n\n| Method | ShellGameTouch | InterceptMedium | RC3 | RC5 | RC9 | Avg. $\\uparrow$ |\n| --- | --- | --- | --- | --- | --- | --- |\n| $\\pi_{0}$ [4] | 33 | 42 | 35 | 22 | 15 | 29.4 |\n| MemoryVLA [30] | 88 | 24 | 44 | 30 | 20 | 41.2 |\n| MemoryVLA++ [29] | 97 | 40 | 50 | 19 | 16 | 44.4 |\n| GMP [12] | 98 | 83 | 80 | 61 | 17 | 67.8 |\n| SimpleMemVLA [43] | **99** | 83 | 71 | 58 | 59 | 74.0 |\n| Fast-WAM [44] | 30 | 38 | 28 | 20 | 12 | 25.6 |\n| **M2-WAM (Ours)** | 98 | **91** | **81** | **63** | **61** | **78.8 $(+53.2)$** |\n| *Memory variants* |  |  |  |  |  |  |\n| w/o-LTM | 99 | 83 | 47 | 43 | 45 | 63.4 |\n| w/o-STM | 96 | 68 | 64 | 47 | 49 | 64.8 |\n| Full-history memory | 91 | 69 | 49 | 40 | 50 | 59.8 |\n| w/o modality separation | 94 | 81 | 55 | 61 | 58 | 69.8 |\n| w/o-interaction memory | 84 | 63 | 68 | 58 | 59 | 66.4 |",
        "chinese": "表 1：**MIKASA-Robo 成功率（%）。RC3/5/9 表示有三个、五个、九个候选的 RememberColor。粗体表示主要比较中各列最好结果。括号为相对 Fast-WAM 提高的百分点。**\n\n| 方法 | ShellGameTouch | InterceptMedium | RC3 | RC5 | RC9 | 平均 $\\uparrow$ |\n| --- | --- | --- | --- | --- | --- | --- |\n| $\\pi_{0}$ [4] | 33 | 42 | 35 | 22 | 15 | 29.4 |\n| MemoryVLA [30] | 88 | 24 | 44 | 30 | 20 | 41.2 |\n| MemoryVLA++ [29] | 97 | 40 | 50 | 19 | 16 | 44.4 |\n| GMP [12] | 98 | 83 | 80 | 61 | 17 | 67.8 |\n| SimpleMemVLA [43] | **99** | 83 | 71 | 58 | 59 | 74.0 |\n| Fast-WAM [44] | 30 | 38 | 28 | 20 | 12 | 25.6 |\n| **M2-WAM （本文）** | 98 | **91** | **81** | **63** | **61** | **78.8 $(+53.2)$** |\n| *记忆变体* |  |  |  |  |  |  |\n| 无长期记忆 | 99 | 83 | 47 | 43 | 45 | 63.4 |\n| 无短期记忆 | 96 | 68 | 64 | 47 | 49 | 64.8 |\n| 完整历史记忆 | 91 | 69 | 49 | 40 | 50 | 59.8 |\n| 不分离模态 | 94 | 81 | 55 | 61 | 58 | 69.8 |\n| 无交互记忆 | 84 | 63 | 68 | 58 | 59 | 66.4 |",
        "label": "S4.T1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b059",
          "S4.T1",
          "Table 1",
          "表 1"
        ]
      },
      {
        "id": "m2-wam-b060",
        "sectionId": "s4",
        "kind": "table",
        "english": "Table 2: **RMBench success rates (%).\n$M(1)$ and $M(n)$ require one and multiple task-relevant past observations,\nrespectively [9].\nBoldface and parentheses follow Table 1.**\n\n| Method | $M(1)$: one past observation |  |  |  |  | $M(n)$: accumulated history |  |  |  | Avg. $\\uparrow$ |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Method | ObsPick | Rearrange | PutBack | SwapBlocks | SwapT | BatteryTry | BlocksRank | CoverBlocks | PressButton | Avg. $\\uparrow$ |\n| $\\pi_{0.5}$ [3] | 9 | 13 | 11 | 24 | 15 | 16 | 6 | 0 | 0 | 10.44 |\n| X-VLA [51] | 9 | 13 | 18 | 16 | 3 | 26 | 1 | 2 | 0 | 9.78 |\n| Mem-0 [9] | 4 | 89 | 90 | 67 | 14 | 28 | 18 | 68 | 0 | 42.00 |\n| HiMem-WAM [33] | **28** | 33 | 32 | 38 | 27 | 28 | 24 | 19 | 8 | 26.33 |\n| DRAM [49] | 15 | 95 | 65 | **100** | 45 | **65** | 45 | 70 | **20** | 57.78 |\n| Fast-WAM [44] | 1 | 20 | 0 | 4 | 11 | 2 | 3 | 0 | 0 | 4.56 |\n| **M2-WAM (Ours)** | 11 | **97** | **100** | **100** | **88** | 28 | **76** | **74** | 18 | **65.78 $(+61.22)$** |\n| *Memory variants* |  |  |  |  |  |  |  |  |  |  |\n| w/o-LTM | 8 | 87 | 100 | 53 | 63 | 20 | 19 | 0 | 0 | 38.89 |\n| w/o-STM | 3 | 56 | 32 | 68 | 19 | 17 | 6 | 0 | 0 | 22.33 |\n| Full-history memory | 10 | 0 | 0 | 0 | 20 | 5 | 0 | 0 | 0 | 3.89 |\n| w/o modality separation | 10 | 10 | 56 | 98 | 64 | 16 | 8 | 24 | 4 | 32.22 |\n| w/o-interaction memory | 8 | 19 | 0 | 19 | 38 | 12 | 33 | 0 | 0 | 14.33 |",
        "chinese": "表 2：**RMBench 成功率（%）。$M(1)$ 和 $M(n)$ 分别需要一个及多个与任务相关的先前观测 [9]。粗体和括号含义与表 1 相同。**\n\n| 方法 | $M(1)$: 一个先前观测 |  |  |  |  | $M(n)$: 累积历史 |  |  |  | 平均 $\\uparrow$ |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 方法 | ObsPick | Rearrange | PutBack | SwapBlocks | SwapT | BatteryTry | BlocksRank | CoverBlocks | PressButton | 平均 $\\uparrow$ |\n| $\\pi_{0.5}$ [3] | 9 | 13 | 11 | 24 | 15 | 16 | 6 | 0 | 0 | 10.44 |\n| X-VLA [51] | 9 | 13 | 18 | 16 | 3 | 26 | 1 | 2 | 0 | 9.78 |\n| Mem-0 [9] | 4 | 89 | 90 | 67 | 14 | 28 | 18 | 68 | 0 | 42.00 |\n| HiMem-WAM [33] | **28** | 33 | 32 | 38 | 27 | 28 | 24 | 19 | 8 | 26.33 |\n| DRAM [49] | 15 | 95 | 65 | **100** | 45 | **65** | 45 | 70 | **20** | 57.78 |\n| Fast-WAM [44] | 1 | 20 | 0 | 4 | 11 | 2 | 3 | 0 | 0 | 4.56 |\n| **M2-WAM （本文）** | 11 | **97** | **100** | **100** | **88** | 28 | **76** | **74** | 18 | **65.78 $(+61.22)$** |\n| *记忆变体* |  |  |  |  |  |  |  |  |  |  |\n| 无长期记忆 | 8 | 87 | 100 | 53 | 63 | 20 | 19 | 0 | 0 | 38.89 |\n| 无短期记忆 | 3 | 56 | 32 | 68 | 19 | 17 | 6 | 0 | 0 | 22.33 |\n| 完整历史记忆 | 10 | 0 | 0 | 0 | 20 | 5 | 0 | 0 | 0 | 3.89 |\n| 不分离模态 | 10 | 10 | 56 | 98 | 64 | 16 | 8 | 24 | 4 | 32.22 |\n| 无交互记忆 | 8 | 19 | 0 | 19 | 38 | 12 | 33 | 0 | 0 | 14.33 |",
        "label": "S4.T2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b060",
          "S4.T2",
          "Table 2",
          "表 2"
        ]
      }
    ]
  },
  {
    "id": "s4-ss1",
    "number": "·",
    "titleEn": "4.1 Experimental Setup",
    "titleZh": "4.1 实验设置",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b061",
        "sectionId": "s4-ss1",
        "kind": "heading",
        "english": "4.1 Experimental Setup",
        "chinese": "4.1 实验设置",
        "label": "S4.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b061",
          "S4.SS1"
        ]
      },
      {
        "id": "m2-wam-b062",
        "sectionId": "s4-ss1",
        "kind": "paragraph",
        "english": "We evaluate M2-WAM on three simulation benchmarks and\nthree real-world tasks to assess its use of historical context and\ngeneral manipulation performance. Figure 3\nshows the robot platform and representative tasks.",
        "chinese": "我们在三个仿真基准和三个真实任务上评估 M²-WAM，检验它利用历史上下文的能力及一般操作性能。图 3 展示了机器人平台和代表性任务。",
        "label": "S4.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b062",
          "S4.SS1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b063",
        "sectionId": "s4-ss1",
        "kind": "paragraph",
        "english": "**Simulation benchmarks.**\n**MIKASA-Robo** [10] tests abilities such as remembering\noccluded object locations, recalling previously observed colors, and\ninferring object motion from observation sequences. We select\nShellGameTouch, InterceptMedium, and RememberColor3/5/9 to assess these\nabilities over relatively short task horizons.\n**RMBench** [9] comprises nine memory-dependent tasks requiring\nrecall of earlier observations or accumulation of past interaction\noutcomes. We use it to evaluate whether memory supports longer,\nmulti-stage manipulation, including repeated attempts and tracking\ntask progress.\n**RoboTwin 2.0** [8] provides diverse bimanual manipulation\ntasks with variations in scene appearance and clutter. Its Clean and\nRandomized settings allow us to assess whether memory augmentation\npreserves the backbone’s performance on general manipulation tasks\nwith less dependence on historical context.",
        "chinese": "**仿真基准。** **MIKASA-Robo** [10] 测试记住被遮挡物体位置、回忆此前看到的颜色，以及根据连续观测推断物体运动等能力。我们选择 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9，在相对较短的任务时域中评估这些能力。**RMBench** [9] 包含九个依赖记忆的任务，需要回忆早期观测或累积先前交互结果。我们用它检验记忆是否有助于更长、多阶段的操作，包括反复尝试和跟踪任务进展。**RoboTwin 2.0** [8] 提供多种双臂操作任务，场景外观和杂乱程度各异。其 Clean 与 Randomized 设置用来检验：在对历史上下文依赖较低的一般操作任务上，记忆增强是否保留主干原有性能。",
        "label": "S4.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b063",
          "S4.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b064",
        "sectionId": "s4-ss1",
        "kind": "paragraph",
        "english": "**Real-world setup.**\nWe further evaluate on three memory-dependent real-world tasks:\nPut Back Block, Shell Game, and Press Button.\nWe use a 7-DoF Franka Research 3 arm with a main-view\nRealSense D435i camera and a wrist-mounted RealSense D405 camera. The action space consists of end-effector pose increments\nand a binary gripper open/close command.\nWe run inference on one NVIDIA RTX 3090 GPU and send\ncontrol commands at 15 Hz.\nFor each task, we collected 50 demonstration trajectories\nusing an Omega.7 teleoperation device and trained a separate policy\nfor up to 20,000 optimization steps.",
        "chinese": "**真实实验设置。** 我们还评估三个依赖记忆的真实任务：Put Back Block、Shell Game 和 Press Button。使用一台七自由度 Franka Research 3 机械臂，配备主视角 RealSense D435i 和腕部 RealSense D405 相机。动作空间包含末端执行器位姿增量以及二值夹爪开合命令。推理运行于单张 NVIDIA RTX 3090，控制命令发送频率为 15 Hz。每个任务用 Omega.7 遥操作设备采集 50 条示范，并单独训练一个策略，最多进行 20,000 次优化。",
        "label": "S4.SS1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b064",
          "S4.SS1.p3.1"
        ]
      },
      {
        "id": "m2-wam-b065",
        "sectionId": "s4-ss1",
        "kind": "paragraph",
        "english": "**Evaluation protocol.**\nFor our main simulation experiments, we follow the official evaluation\nprotocols with 100 episodes per task. We evaluate each real-world policy\nover 50 consecutive trials per task. We report task success rates and their\nunweighted average across tasks, with the two RoboTwin 2.0 settings\nreported separately.",
        "chinese": "**评估协议。** 主仿真实验遵循官方协议，每个任务评估 100 个回合。每个真实任务的策略连续评估 50 次。报告任务成功率及各任务成功率的不加权平均值，RoboTwin 2.0 的两种设置分别报告。",
        "label": "S4.SS1.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b065",
          "S4.SS1.p4.1"
        ]
      }
    ]
  },
  {
    "id": "s4-ss2",
    "number": "·",
    "titleEn": "4.2 Main Results",
    "titleZh": "4.2 主要结果",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b066",
        "sectionId": "s4-ss2",
        "kind": "heading",
        "english": "4.2 Main Results",
        "chinese": "4.2 主要结果",
        "label": "S4.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b066",
          "S4.SS2"
        ]
      },
      {
        "id": "m2-wam-b067",
        "sectionId": "s4-ss2",
        "kind": "paragraph",
        "english": "We first report simulation results for memory-dependent and general\nmanipulation tasks. We build M2-WAM on Fast-WAM\n[44] and compare the two models to evaluate the benefits\nof our memory mechanism.",
        "chinese": "我们先报告依赖记忆的任务和一般操作任务的仿真结果。M²-WAM 建立在 Fast-WAM [44] 之上，通过比较两者来评估记忆机制带来的收益。",
        "label": "S4.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b067",
          "S4.SS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b068",
        "sectionId": "s4-ss2",
        "kind": "paragraph",
        "english": "**MIKASA-Robo.**\nM2-WAM improves performance on short-horizon tasks\nrequiring visual recall and motion inference.\nIn Table 1, it achieves the highest average success\namong the compared methods at 78.8%, exceeding Fast-WAM\nand SimpleMemVLA by 53.2 and 4.8 percentage points, respectively.\nRelative to SimpleMemVLA, the largest gains occur on RememberColor3\nand InterceptMedium, while improvements also extend to RememberColor5/9.\nThis pattern suggests benefits for both recalling earlier visual\nattributes and using observation sequences to infer motion.",
        "chinese": "**MIKASA-Robo。** M²-WAM 改善了需要视觉回忆和运动推断的短时域任务表现。表 1 中，其平均成功率为 78.8%，在比较方法中最高，分别超过 Fast-WAM 和 SimpleMemVLA 53.2、4.8 个百分点。相对 SimpleMemVLA，提升最大的是 RememberColor3 和 InterceptMedium，RememberColor5/9 也有所改善。这一结果表明，该方法既有助于回忆早期视觉属性，也有助于利用观测序列推断运动。",
        "label": "S4.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b068",
          "S4.SS2.p2.1"
        ]
      },
      {
        "id": "m2-wam-b069",
        "sectionId": "s4-ss2",
        "kind": "paragraph",
        "english": "**RMBench.**\nMemory augmentation also yields substantial gains on longer,\nmulti-stage manipulation tasks.\nM2-WAM achieves 65.78% average success, the highest\namong the methods compared in Table 2. This exceeds DRAM\nby 8.00 percentage points and Fast-WAM by 61.22 percentage points.\nThe largest gains over DRAM occur on SwapT, PutBack and BlocksRank. The improvement thus\nspans both recall of an earlier scene and decisions requiring\naccumulated history.\nSuccess remains low on ObsPick and PressButton. Our failure-case\nanalysis suggests that limitations in the Fast-WAM backbone’s generalization\nand character recognition may contribute to these errors.",
        "chinese": "**RMBench。** 对更长、多阶段的操作任务，记忆增强同样带来较大提升。M²-WAM 的平均成功率达到 65.78%，在表 2 的比较方法中最高。这一结果比 DRAM 高 8.00 个百分点，比 Fast-WAM 高 61.22 个百分点。相对 DRAM，最大提升出现在 SwapT、PutBack 和 BlocksRank。因此，收益同时覆盖早期场景回忆，以及需要累积历史信息的决策。ObsPick 和 PressButton 的成功率仍较低。失败案例分析表明，这些错误可能与 Fast-WAM 主干的泛化和字符识别能力有限有关。",
        "label": "S4.SS2.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b069",
          "S4.SS2.p3.1"
        ]
      },
      {
        "id": "m2-wam-b070",
        "sectionId": "s4-ss2",
        "kind": "table",
        "english": "Table 3: **RoboTwin 2.0 success rates (%).\nAvg. is the mean of the two settings.**\n\n| Method | Clean | Randomized | Avg. $\\uparrow$ |\n| --- | --- | --- | --- |\n| $\\pi_{0}$ [4] | 65.92 | 58.40 | 62.16 |\n| X-VLA [51] | 72.88 | 72.84 | 72.86 |\n| $\\pi_{0.5}$ [3] | 82.74 | 76.76 | 79.75 |\n| Motus [2] | 88.66 | 87.02 | 87.84 |\n| LingBot-VA [19] | **92.90** | **91.50** | **92.20** |\n| Fast-WAM [44] | 91.62 | 91.24 | 91.43 |\n| **M2-WAM (Ours)** | 91.78 | 90.70 | 91.24 |",
        "chinese": "表 3：**RoboTwin 2.0 成功率（%）。平均值为两种设置的均值。**\n\n| 方法 | Clean | Randomized | 平均 $\\uparrow$ |\n| --- | --- | --- | --- |\n| $\\pi_{0}$ [4] | 65.92 | 58.40 | 62.16 |\n| X-VLA [51] | 72.88 | 72.84 | 72.86 |\n| $\\pi_{0.5}$ [3] | 82.74 | 76.76 | 79.75 |\n| Motus [2] | 88.66 | 87.02 | 87.84 |\n| LingBot-VA [19] | **92.90** | **91.50** | **92.20** |\n| Fast-WAM [44] | 91.62 | 91.24 | 91.43 |\n| **M2-WAM （本文）** | 91.78 | 90.70 | 91.24 |",
        "label": "S4.T3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b070",
          "S4.T3",
          "Table 3",
          "表 3"
        ]
      },
      {
        "id": "m2-wam-b071",
        "sectionId": "s4-ss2",
        "kind": "paragraph",
        "english": "**RoboTwin 2.0.**\nThe results in Table 3 show that memory augmentation\nlargely preserves Fast-WAM’s performance on general manipulation tasks.\nM2-WAM achieves 91.78%\nand 90.70% success in the Clean and Randomized settings, respectively.\nTogether with the gains on memory-dependent benchmarks, these results\nsuggest that memory augmentation improves history-dependent decisions\nwithout substantially compromising general manipulation performance.",
        "chinese": "**RoboTwin 2.0。** 表 3 显示，记忆增强基本保留了 Fast-WAM 在一般操作任务上的性能。M²-WAM 在 Clean、Randomized 设置中的成功率分别为 91.78% 和 90.70%。结合记忆依赖基准上的提升，这些结果说明记忆增强改善了依赖历史的决策，同时没有明显损害一般操作性能。",
        "label": "S4.SS2.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b071",
          "S4.SS2.p4.1"
        ]
      },
      {
        "id": "m2-wam-b072",
        "sectionId": "s4-ss2",
        "kind": "paragraph",
        "english": "**Real-world experiments.**\nFigure 4 shows that the gains on\nmemory-dependent tasks extend to the physical robot.\nM2-WAM achieves\n88.7% average success, exceeding LingBot-VA, the strongest baseline,\nby 29.3 percentage points. The improvement holds across all three\ntasks.\nRelative to Fast-WAM, the average gain is 84.0 percentage points,\nsupporting the benefit of augmenting the backbone with historical\ncontext for these tasks.",
        "chinese": "**真实实验。** 图 4 表明，记忆依赖任务上的收益可以延伸到实体机器人。M²-WAM 的平均成功率为 88.7%，超过最强基线 LingBot-VA 29.3 个百分点。三个任务上均有提升。相对 Fast-WAM，平均提高 84.0 个百分点，支持在这些任务中为主干补充历史上下文的价值。",
        "label": "S4.SS2.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b072",
          "S4.SS2.p5.1"
        ]
      },
      {
        "id": "m2-wam-b073",
        "sectionId": "s4-ss2",
        "kind": "figure-caption",
        "english": "Figure 4: **Results on real-world tasks.\nM2-WAM achieves the highest success on all three tasks,\nwith the largest margin over LingBot-VA on Put Back Block.**",
        "chinese": "图 4：**真实任务结果。M²-WAM 在三个任务上都取得最高成功率，相对 LingBot-VA 的最大优势出现在 Put Back Block。**",
        "label": "S4.F4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b073",
          "S4.F4",
          "Figure 4",
          "图 4"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig4.svg",
        "imageAlt": "M²-WAM · Figure 4"
      },
      {
        "id": "m2-wam-b074",
        "sectionId": "s4-ss2",
        "kind": "figure-caption",
        "english": "Figure 5: **Inference efficiency as trajectories grow.\nInference latency (left) and peak GPU memory usage (right).\nBoth costs stabilize for M2-WAM as history accumulates.**",
        "chinese": "图 5：**轨迹增长时的推理效率。左：推理延迟；右：GPU 显存峰值。随着历史累积，M²-WAM 的两项开销都会趋于稳定。**",
        "label": "S4.F5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b074",
          "S4.F5",
          "Figure 5",
          "图 5"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig5.svg",
        "imageAlt": "M²-WAM · Figure 5"
      }
    ]
  },
  {
    "id": "s4-ss3",
    "number": "·",
    "titleEn": "4.3 Memory Design Ablations",
    "titleZh": "4.3 记忆设计消融",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b075",
        "sectionId": "s4-ss3",
        "kind": "heading",
        "english": "4.3 Memory Design Ablations",
        "chinese": "4.3 记忆设计消融",
        "label": "S4.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b075",
          "S4.SS3"
        ]
      },
      {
        "id": "m2-wam-b076",
        "sectionId": "s4-ss3",
        "kind": "paragraph",
        "english": "We compare five memory variants on MIKASA-Robo and RMBench\nin Table 1 and Table 2 to assess memory\ntimescales, modality-specific processing, and history consolidation.\nAll variants share the full model’s training data and optimization budget.",
        "chinese": "表 1、表 2 在 MIKASA-Robo 和 RMBench 上比较五种记忆变体，检验记忆时间尺度、模态专属处理及历史整合的作用。所有变体与完整模型使用相同训练数据和优化预算。",
        "label": "S4.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b076",
          "S4.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b077",
        "sectionId": "s4-ss3",
        "kind": "paragraph",
        "english": "**Memory hierarchy.**\nThe full hierarchy outperforms either memory timescale alone\non average across benchmarks.\n*w/o-LTM* retains the STMs and visual anchor, whereas\n*w/o-STM* stores history only in associative states.\nTheir RMBench averages fall from 65.78% to 38.89% and 22.33%,\nrespectively, supporting the combination of explicit recent context\nand compressed longer-term history.\nWithout LTM, success on the four $M(n)$ tasks drops from 49.0%\nto 9.75%, highlighting the importance of retention beyond the\nrecent window.\nOn MIKASA-Robo, removing LTM lowers the\nRememberColor3/5/9 average from 68.3% to 45.0%, although\nShellGameTouch remains competitive.",
        "chinese": "**记忆层次。** 跨基准取平均，完整层次优于只保留任一时间尺度。*w/o-LTM* 保留短期记忆及视觉锚点，*w/o-STM* 则只用关联状态保存历史。两者在 RMBench 上的平均成功率由 65.78% 分别降至 38.89% 和 22.33%，支持同时使用显式近期上下文与压缩长期历史。去掉长期记忆后，四个 $M(n)$ 任务的成功率由 49.0% 降至 9.75%，突出了保留近期窗口之外信息的重要性。在 MIKASA-Robo 上，去掉长期记忆使 RememberColor3/5/9 平均成功率从 68.3% 降至 45.0%，尽管 ShellGameTouch 仍有竞争力。",
        "label": "S4.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b077",
          "S4.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b078",
        "sectionId": "s4-ss3",
        "kind": "paragraph",
        "english": "**Modality-specific memory.**\nInteraction history complements visual memory, and modality separation\nalso matters.\nRemoving interaction memory reduces RMBench success to 14.33%.\n*w/o modality separation* retains both visual and interaction\nhistories but projects executed-prefix tokens into visual KV space\nfor shared storage and retrieval. Success recovers to 32.22%,\nbut remains well below the full model.\nBoth variants also underperform on MIKASA-Robo, with smaller losses.\nThese comparisons favor retaining behavioral history through a\ndedicated interaction-memory pathway alongside visual memory.",
        "chinese": "**模态专属记忆。** 交互历史可以补充视觉记忆，模态分离同样重要。去掉交互记忆后，RMBench 成功率降至 14.33%。*w/o modality separation* 保留视觉和交互历史，但将执行前缀 token 投影进视觉 KV 空间，共享存储与检索。成功率恢复到 32.22%，但仍明显低于完整模型。两种变体在 MIKASA-Robo 上也较差，不过下降较小。这些比较支持在视觉记忆之外，通过独立交互记忆路径保留行为历史。",
        "label": "S4.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b078",
          "S4.SS3.p3.1"
        ]
      },
      {
        "id": "m2-wam-b079",
        "sectionId": "s4-ss3",
        "kind": "paragraph",
        "english": "**Uncompressed history.**\nRetaining more history alone does not ensure better decisions.\n*Full-history memory* stores all sampled visual KV entries\nand executed prefixes without eviction or associative consolidation.\nIt achieves 59.8% on MIKASA-Robo and only 3.89% on RMBench,\nwell below the full model on both benchmarks.\nThe RMBench result is also slightly below Fast-WAM (4.56%).\nAccumulated historical tokens may dilute attention to current\nobservations and make task-relevant\ncontext harder to retrieve.",
        "chinese": "**不压缩的历史。** 仅仅保留更多历史，并不保证决策更好。*Full-history memory* 保存全部采样视觉 KV 和执行前缀，不移出条目，也不进行关联式整合。它在 MIKASA-Robo 上为 59.8%，在 RMBench 上仅为 3.89%，两个基准都明显低于完整模型。RMBench 结果甚至略低于 Fast-WAM 的 4.56%。累积历史 token 可能分散对当前观测的注意力，使任务相关上下文更难被检索。",
        "label": "S4.SS3.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b079",
          "S4.SS3.p4.1"
        ]
      }
    ]
  },
  {
    "id": "s4-ss4",
    "number": "·",
    "titleEn": "4.4 In-depth Analysis",
    "titleZh": "4.4 深入分析",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b080",
        "sectionId": "s4-ss4",
        "kind": "heading",
        "english": "4.4 In-depth Analysis",
        "chinese": "4.4 深入分析",
        "label": "S4.SS4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b080",
          "S4.SS4"
        ]
      }
    ]
  },
  {
    "id": "s4-ss4-sss1",
    "number": "·",
    "titleEn": "4.4.1 Inference Efficiency and Scalability",
    "titleZh": "4.4.1 推理效率与可扩展性",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b081",
        "sectionId": "s4-ss4-sss1",
        "kind": "heading",
        "english": "4.4.1 Inference Efficiency and Scalability",
        "chinese": "4.4.1 推理效率与可扩展性",
        "label": "S4.SS4.SSS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b081",
          "S4.SS4.SSS1"
        ]
      },
      {
        "id": "m2-wam-b082",
        "sectionId": "s4-ss4-sss1",
        "kind": "paragraph",
        "english": "Figure 5 shows that M2-WAM\nadds bounded inference overhead to Fast-WAM.\nAfter an initial increase, latency and GPU memory usage stabilize\nas trajectories grow: bounded FIFOs and fixed-size associative states\nincorporate new history without expanding storage or retrieval context.\nFor real-world inference, both models use precomputed text embeddings\nwithout loading the text encoder. For GPU memory measurements, we\nreplace LingBot-VA’s default KV cache preallocation with on-demand\nallocation.",
        "chinese": "图 5 表明，M²-WAM 相对 Fast-WAM 增加的是有界推理开销。延迟和 GPU 显存占用在初期增长后，会随着轨迹继续延长而稳定下来：有界 FIFO 和固定大小关联状态不断接纳新历史，却不扩大存储或检索上下文。真实推理中，两个模型都使用预先计算的文本嵌入，不加载文本编码器。测量 GPU 显存时，我们把 LingBot-VA 默认预分配的 KV 缓存改成按需分配。",
        "label": "S4.SS4.SSS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b082",
          "S4.SS4.SSS1.p1.1",
          "Figure 5",
          "图 5"
        ]
      }
    ]
  },
  {
    "id": "s4-ss4-sss2",
    "number": "·",
    "titleEn": "4.4.2 Effect of Memory Retrieval on Decision-Making",
    "titleZh": "4.4.2 记忆检索对决策的影响",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b083",
        "sectionId": "s4-ss4-sss2",
        "kind": "heading",
        "english": "4.4.2 Effect of Memory Retrieval on Decision-Making",
        "chinese": "4.4.2 记忆检索对决策的影响",
        "label": "S4.SS4.SSS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b083",
          "S4.SS4.SSS2"
        ]
      },
      {
        "id": "m2-wam-b084",
        "sectionId": "s4-ss4-sss2",
        "kind": "paragraph",
        "english": "For each task, we compare full retrieval with STM retrieval,\nLTM retrieval, or both disabled, using a fixed checkpoint and\n30 matched-seed rollouts per condition.\nAll interventions affect visual and interaction memory while\nretaining the initial visual anchor.\nIn Figure 6, full retrieval\nperforms best on all five MIKASA-Robo tasks.\nDisabling both particularly degrades RememberColor performance,\nwhile retaining either level recovers much of the lost performance.\nDisabling LTM consistently causes larger drops than disabling STM,\nhighlighting the contribution of consolidated history.\nAcross the RememberColor tasks, combining both memory levels\nprovides increasing gains over LTM retrieval alone as the number\nof candidate colors grows, suggesting complementary contributions.",
        "chinese": "对每个任务，固定检查点，每种条件运行 30 个使用匹配种子的回合，比较完整检索、关闭短期检索、关闭长期检索以及同时关闭两者。所有干预同时作用于视觉和交互记忆，但保留初始视觉锚点。图 6 中，完整检索在全部五个 MIKASA-Robo 任务上最好。同时关闭两种检索尤其损害 RememberColor，而保留任一层次都能恢复相当一部分性能。关闭长期记忆带来的下降始终大于关闭短期记忆，表明整合后的历史有重要贡献。在 RememberColor 任务中，候选颜色越多，两个记忆层次联合使用相对只读取长期记忆的收益越大，说明二者存在互补贡献。",
        "label": "S4.SS4.SSS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b084",
          "S4.SS4.SSS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b085",
        "sectionId": "s4-ss4-sss2",
        "kind": "figure-caption",
        "english": "Figure 6: **Effect of memory retrieval on task success.\nFull retrieval performs best on all five MIKASA-Robo tasks,\nwhile disabling both memory levels causes the largest decline.**",
        "chinese": "图 6：**记忆检索对任务成功率的影响。完整检索在全部五个 MIKASA-Robo 任务上最好，同时关闭两个记忆层次的检索导致最大下降。**",
        "label": "S4.F6 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b085",
          "S4.F6",
          "Figure 6",
          "图 6"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig6.svg",
        "imageAlt": "M²-WAM · Figure 6"
      }
    ]
  },
  {
    "id": "s4-ss4-sss3",
    "number": "·",
    "titleEn": "4.4.3 Qualitative Analysis",
    "titleZh": "4.4.3 定性分析",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b086",
        "sectionId": "s4-ss4-sss3",
        "kind": "heading",
        "english": "4.4.3 Qualitative Analysis",
        "chinese": "4.4.3 定性分析",
        "label": "S4.SS4.SSS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b086",
          "S4.SS4.SSS3"
        ]
      },
      {
        "id": "m2-wam-b087",
        "sectionId": "s4-ss4-sss3",
        "kind": "paragraph",
        "english": "Figure 7 compares the policies on real-world\nPut Back Block. Both grasp the block, but Fast-WAM selects an incorrect\nplacement location, whereas M2-WAM reaches the correct target.\nThis contrast suggests that historical context supports target selection\nafter grasping.\nAdditional qualitative examples are in\nAppendix D.",
        "chinese": "图 7 在真实 Put Back Block 任务上比较两个策略。两者都能抓起积木，但 Fast-WAM 选择了错误放置位置，M²-WAM 则到达正确目标。这一对比说明，历史上下文有助于抓取后的目标选择。更多定性案例见附录 D。",
        "label": "S4.SS4.SSS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b087",
          "S4.SS4.SSS3.p1.1",
          "Figure 7",
          "图 7"
        ]
      },
      {
        "id": "m2-wam-b088",
        "sectionId": "s4-ss4-sss3",
        "kind": "figure-caption",
        "english": "Figure 7: **Qualitative comparison on Put Back Block.\n(a) Fast-WAM selects an incorrect placement location.\n(b) M2-WAM selects the correct target and succeeds.**",
        "chinese": "图 7：**Put Back Block 的定性比较。(a) Fast-WAM 选择错误的放置位置。(b) M²-WAM 选对目标并成功完成任务。**",
        "label": "S4.F7 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b088",
          "S4.F7",
          "Figure 7",
          "图 7"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig7.png",
        "imageAlt": "M²-WAM · Figure 7"
      }
    ]
  },
  {
    "id": "s5",
    "number": "·",
    "titleEn": "5 Conclusion",
    "titleZh": "5 结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "m2-wam-b089",
        "sectionId": "s5",
        "kind": "heading",
        "english": "5 Conclusion",
        "chinese": "5 结论",
        "label": "S5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b089",
          "S5"
        ]
      },
      {
        "id": "m2-wam-b090",
        "sectionId": "s5",
        "kind": "paragraph",
        "english": "We present M2-WAM, a world-action model with\nhierarchical visual and interaction memories.\nThe two pathways preserve dense visual context and encode executed\naction prefixes into compact temporal representations, respectively.\nRecent entries are retained explicitly, while older ones are consolidated\ninto fixed-size associative states through adapted gated delta updates.\nLayer-wise retrieval brings both memory levels into action generation\nwith bounded online storage and retrieval costs.\nSimulation and real-world experiments show improved memory-dependent\nmanipulation while largely preserving general manipulation performance.\nThese findings support modality-specific memory organization and\nretrieval across timescales as a promising direction for memory-augmented\nworld-action modeling.",
        "chinese": "本文提出具有分层视觉与交互记忆的世界—动作模型 M²-WAM。两条路径分别保留稠密视觉上下文，以及由已执行动作前缀编码得到的紧凑时间表示。近期条目显式保留，更早条目通过调整后的门控增量更新汇入固定大小关联状态。逐层检索将两级记忆纳入动作生成，同时保持有界在线存储和检索成本。仿真与真实实验显示，该模型改善了依赖记忆的操作，并基本保留一般操作性能。这些发现支持将按模态组织记忆和跨时间尺度检索，作为记忆增强世界—动作建模的一个有潜力方向。",
        "label": "S5.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b090",
          "S5.p1.1"
        ]
      }
    ]
  },
  {
    "id": "bib",
    "number": "·",
    "titleEn": "References",
    "titleZh": "参考文献（书目信息保留原文，以便检索核对）",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b091",
        "sectionId": "bib",
        "kind": "heading",
        "english": "References",
        "chinese": "参考文献（书目信息保留原文，以便检索核对）",
        "label": "bib · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b091",
          "bib"
        ]
      },
      {
        "id": "m2-wam-b092",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[1]\nR. C. Atkinson and R. M. Shiffrin (1968)\n\nHuman memory: a proposed system and its control processes.\n\nIn Psychology of Learning and Motivation,\n\npp. 89–195.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/s0079-7421%2808%2960422-3),\n[Link](http://dx.doi.org/10.1016/S0079-7421(08)60422-3),\nISBN 9780125433020,\nISSN 0079-7421\n\nCited by: §1.",
        "chinese": "[1]\nR. C. Atkinson and R. M. Shiffrin (1968)\n\nHuman memory: a proposed system and its control processes.\n\nIn Psychology of Learning and Motivation,\n\npp. 89–195.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/s0079-7421%2808%2960422-3),\n[Link](http://dx.doi.org/10.1016/S0079-7421(08)60422-3),\nISBN 9780125433020,\nISSN 0079-7421\n\nCited by: §1.",
        "label": "bib.bib33 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b092",
          "bib.bib33"
        ]
      },
      {
        "id": "m2-wam-b093",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[2]\nH. Bi, H. Tan, S. Xie, Z. Wang, S. Huang, H. Liu, R. Zhao, Y. Feng, C. Xiang, Y. Rong, H. Zhao, H. Liu, Z. Su, L. Ma, H. Su, and J. Zhu (2026)\n\nMotus: a unified latent action world model.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 35101–35113.\n\nCited by: §2.1,\nTable 3.",
        "chinese": "[2]\nH. Bi, H. Tan, S. Xie, Z. Wang, S. Huang, H. Liu, R. Zhao, Y. Feng, C. Xiang, Y. Rong, H. Zhao, H. Liu, Z. Su, L. Ma, H. Su, and J. Zhu (2026)\n\nMotus: a unified latent action world model.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 35101–35113.\n\nCited by: §2.1,\nTable 3.",
        "label": "bib.bib8 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b093",
          "bib.bib8"
        ]
      },
      {
        "id": "m2-wam-b094",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[3]\nK. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025)\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization.\n\nIn Conference on Robot Learning,\n\nProceedings of Machine Learning Research, Vol. 305, pp. 17–40.\n\nExternal Links: [Link](https://proceedings.mlr.press/v305/black25a.html)\n\nCited by: Table 2,\nTable 3.",
        "chinese": "[3]\nK. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, M. Y. Galliker, D. Ghosh, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, D. LeBlanc, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, A. Z. Ren, L. X. Shi, L. Smith, J. T. Springenberg, K. Stachowicz, J. Tanner, Q. Vuong, H. Walke, A. Walling, H. Wang, L. Yu, and U. Zhilinsky (2025)\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization.\n\nIn Conference on Robot Learning,\n\nProceedings of Machine Learning Research, Vol. 305, pp. 17–40.\n\nExternal Links: [Link](https://proceedings.mlr.press/v305/black25a.html)\n\nCited by: Table 2,\nTable 3.",
        "label": "bib.bib27 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b094",
          "bib.bib27"
        ]
      },
      {
        "id": "m2-wam-b095",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[4]\nK. Black, N. Brown, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, L. Smith, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2025)\n\n$\\pi_{0}$: A vision-language-action flow model for general robot control.\n\nIn Proceedings of Robotics: Science and Systems,\n\nLos Angeles, CA, USA.\n\nExternal Links: [Document](https://dx.doi.org/10.15607/RSS.2025.XXI.010)\n\nCited by: Table 1,\nTable 3.",
        "chinese": "[4]\nK. Black, N. Brown, D. Driess, A. Esmail, M. R. Equi, C. Finn, N. Fusai, L. Groom, K. Hausman, B. Ichter, S. Jakubczak, T. Jones, L. Ke, S. Levine, A. Li-Bell, M. Mothukuri, S. Nair, K. Pertsch, L. X. Shi, L. Smith, J. Tanner, Q. Vuong, A. Walling, H. Wang, and U. Zhilinsky (2025)\n\n$\\pi_{0}$: A vision-language-action flow model for general robot control.\n\nIn Proceedings of Robotics: Science and Systems,\n\nLos Angeles, CA, USA.\n\nExternal Links: [Document](https://dx.doi.org/10.15607/RSS.2025.XXI.010)\n\nCited by: Table 1,\nTable 3.",
        "label": "bib.bib26 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b095",
          "bib.bib26"
        ]
      },
      {
        "id": "m2-wam-b096",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[5]\nJ. Cen, Y. Guo, H. Li, L. Li, Y. Lyu, M. Wei, Z. Xiao, S. Yang, Y. Yang, Y. Ye, S. Zhang, and D. Zheng (2026)\n\nWorldBridge: bridging video and action for task generalization in world action models.\n\narXiv preprint arXiv:2610.40748.\n\nExternal Links: 2610.40748,\n[Link](https://arxiv.org/abs/2610.40748)\n\nCited by: §2.1,\n§2.2.",
        "chinese": "[5]\nJ. Cen, Y. Guo, H. Li, L. Li, Y. Lyu, M. Wei, Z. Xiao, S. Yang, Y. Yang, Y. Ye, S. Zhang, and D. Zheng (2026)\n\nWorldBridge: bridging video and action for task generalization in world action models.\n\narXiv preprint arXiv:2610.40748.\n\nExternal Links: 2610.40748,\n[Link](https://arxiv.org/abs/2610.40748)\n\nCited by: §2.1,\n§2.2.",
        "label": "bib.bib38 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b096",
          "bib.bib38"
        ]
      },
      {
        "id": "m2-wam-b097",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[6]\nJ. Cen, C. Yu, H. Yuan, Y. Jiang, S. Huang, J. Guo, X. Li, Y. Song, H. Luo, F. Wang, D. Zhao, and H. Chen (2025)\n\nWorldVLA: towards autoregressive action world model.\n\narXiv preprint arXiv:2506.21539.\n\nExternal Links: 2506.21539,\n[Link](https://arxiv.org/abs/2506.21539)\n\nCited by: §2.1.",
        "chinese": "[6]\nJ. Cen, C. Yu, H. Yuan, Y. Jiang, S. Huang, J. Guo, X. Li, Y. Song, H. Luo, F. Wang, D. Zhao, and H. Chen (2025)\n\nWorldVLA: towards autoregressive action world model.\n\narXiv preprint arXiv:2506.21539.\n\nExternal Links: 2506.21539,\n[Link](https://arxiv.org/abs/2506.21539)\n\nCited by: §2.1.",
        "label": "bib.bib7 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b097",
          "bib.bib7"
        ]
      },
      {
        "id": "m2-wam-b098",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[7]\nC. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024)\n\nGR-2: a generative video-language-action model with web-scale knowledge for robot manipulation.\n\narXiv preprint arXiv:2410.06158.\n\nExternal Links: 2410.06158,\n[Link](https://arxiv.org/abs/2410.06158)\n\nCited by: §2.1.",
        "chinese": "[7]\nC. Cheang, G. Chen, Y. Jing, T. Kong, H. Li, Y. Li, Y. Liu, H. Wu, J. Xu, Y. Yang, H. Zhang, and M. Zhu (2024)\n\nGR-2: a generative video-language-action model with web-scale knowledge for robot manipulation.\n\narXiv preprint arXiv:2410.06158.\n\nExternal Links: 2410.06158,\n[Link](https://arxiv.org/abs/2410.06158)\n\nCited by: §2.1.",
        "label": "bib.bib5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b098",
          "bib.bib5"
        ]
      },
      {
        "id": "m2-wam-b099",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[8]\nT. Chen, Z. Chen, B. Chen, Z. Cai, Y. Liu, Z. Li, Q. Liang, X. Lin, Y. Ge, Z. Gu, W. Deng, Y. Guo, T. Nian, X. Xie, Q. Chen, K. Su, T. Xu, G. Liu, M. Hu, H. Gao, K. Wang, Z. Liang, Y. Qin, X. Yang, P. Luo, and Y. Mu (2026)\n\nRoboTwin 2.0: a scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.\n\nIn International Conference on Machine Learning,\n\nProceedings of Machine Learning Research, Vol. 306, pp. 13673–13699.\n\nExternal Links: [Link](https://proceedings.mlr.press/v306/chen26j.html)\n\nCited by: §1,\n§4.1.",
        "chinese": "[8]\nT. Chen, Z. Chen, B. Chen, Z. Cai, Y. Liu, Z. Li, Q. Liang, X. Lin, Y. Ge, Z. Gu, W. Deng, Y. Guo, T. Nian, X. Xie, Q. Chen, K. Su, T. Xu, G. Liu, M. Hu, H. Gao, K. Wang, Z. Liang, Y. Qin, X. Yang, P. Luo, and Y. Mu (2026)\n\nRoboTwin 2.0: a scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.\n\nIn International Conference on Machine Learning,\n\nProceedings of Machine Learning Research, Vol. 306, pp. 13673–13699.\n\nExternal Links: [Link](https://proceedings.mlr.press/v306/chen26j.html)\n\nCited by: §1,\n§4.1.",
        "label": "bib.bib32 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b099",
          "bib.bib32"
        ]
      },
      {
        "id": "m2-wam-b100",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[9]\nT. Chen, Y. Wang, M. Li, Y. Qin, H. Shi, Z. Li, Y. Hu, Y. Zhang, K. Wang, Y. Chen, H. Wang, J. Wang, T. Yang, R. Xu, R. Wu, Y. Mu, Y. Yang, H. Dong, and P. Luo (2026)\n\nRMBench: memory-dependent robotic manipulation benchmark with insights into policy design.\n\narXiv preprint arXiv:2603.01229.\n\nCited by: §B.1,\n§1,\n§4.1,\nTable 2,\nTable 2,\nTable 2.",
        "chinese": "[9]\nT. Chen, Y. Wang, M. Li, Y. Qin, H. Shi, Z. Li, Y. Hu, Y. Zhang, K. Wang, Y. Chen, H. Wang, J. Wang, T. Yang, R. Xu, R. Wu, Y. Mu, Y. Yang, H. Dong, and P. Luo (2026)\n\nRMBench: memory-dependent robotic manipulation benchmark with insights into policy design.\n\narXiv preprint arXiv:2603.01229.\n\nCited by: §B.1,\n§1,\n§4.1,\nTable 2,\nTable 2,\nTable 2.",
        "label": "bib.bib31 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b100",
          "bib.bib31"
        ]
      },
      {
        "id": "m2-wam-b101",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[10]\nE. Cherepanov, N. Kachaev, A. Kovalev, and A. I. Panov (2026)\n\nMemory, benchmark & robots: a benchmark for solving complex tasks with reinforcement learning.\n\nIn International Conference on Learning Representations,\n\nExternal Links: [Link](https://openreview.net/forum?id=9cLPurIZMj)\n\nCited by: §1,\n§1,\n§4.1.",
        "chinese": "[10]\nE. Cherepanov, N. Kachaev, A. Kovalev, and A. I. Panov (2026)\n\nMemory, benchmark & robots: a benchmark for solving complex tasks with reinforcement learning.\n\nIn International Conference on Learning Representations,\n\nExternal Links: [Link](https://openreview.net/forum?id=9cLPurIZMj)\n\nCited by: §1,\n§1,\n§4.1.",
        "label": "bib.bib30 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b101",
          "bib.bib30"
        ]
      },
      {
        "id": "m2-wam-b102",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[11]\nY. Du, S. Yang, B. Dai, H. Dai, O. Nachum, J. Tenenbaum, D. Schuurmans, and P. Abbeel (2023)\n\nLearning universal policies via text-guided video generation.\n\nIn Advances in Neural Information Processing Systems,\n\nVol. 36, pp. 9156–9172.\n\nExternal Links: [Document](https://dx.doi.org/10.52202/075280-0403),\n[Link](https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "chinese": "[11]\nY. Du, S. Yang, B. Dai, H. Dai, O. Nachum, J. Tenenbaum, D. Schuurmans, and P. Abbeel (2023)\n\nLearning universal policies via text-guided video generation.\n\nIn Advances in Neural Information Processing Systems,\n\nVol. 36, pp. 9156–9172.\n\nExternal Links: [Document](https://dx.doi.org/10.52202/075280-0403),\n[Link](https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "label": "bib.bib4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b102",
          "bib.bib4"
        ]
      },
      {
        "id": "m2-wam-b103",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[12]\nY. Gao, J. J. Liu, S. Li, and S. Song (2026)\n\nGated Memory Policy: in-context memorization and adaptation.\n\narXiv preprint arXiv:2604.18933.\n\nExternal Links: 2604.18933,\n[Link](https://arxiv.org/abs/2604.18933)\n\nCited by: §2.2,\nTable 1.",
        "chinese": "[12]\nY. Gao, J. J. Liu, S. Li, and S. Song (2026)\n\nGated Memory Policy: in-context memorization and adaptation.\n\narXiv preprint arXiv:2604.18933.\n\nExternal Links: 2604.18933,\n[Link](https://arxiv.org/abs/2604.18933)\n\nCited by: §2.2,\nTable 1.",
        "label": "bib.bib15 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b103",
          "bib.bib15"
        ]
      },
      {
        "id": "m2-wam-b104",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[13]\nX. Guo, C. Jiang, H. B. Kim, Y. Han, Y. Sun, Y. Xiao, and J. Yang (2026)\n\nChameleon: control-indexed prospective memory for visuomotor manipulation.\n\nIn Conference on Robot Learning,\n\nProceedings of Machine Learning Research.\n\nCited by: §1.",
        "chinese": "[13]\nX. Guo, C. Jiang, H. B. Kim, Y. Han, Y. Sun, Y. Xiao, and J. Yang (2026)\n\nChameleon: control-indexed prospective memory for visuomotor manipulation.\n\nIn Conference on Robot Learning,\n\nProceedings of Machine Learning Research.\n\nCited by: §1.",
        "label": "bib.bib21 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b104",
          "bib.bib21"
        ]
      },
      {
        "id": "m2-wam-b105",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[14]\nA. Hatamizadeh, Y. Choi, and J. Kautz (2026)\n\nGated DeltaNet-2: decoupling erase and write in linear attention.\n\narXiv preprint arXiv:2605.22791.\n\nCited by: §A.3,\n§1,\n§2.2,\n§3.3.",
        "chinese": "[14]\nA. Hatamizadeh, Y. Choi, and J. Kautz (2026)\n\nGated DeltaNet-2: decoupling erase and write in linear attention.\n\narXiv preprint arXiv:2605.22791.\n\nCited by: §A.3,\n§1,\n§2.2,\n§3.3.",
        "label": "bib.bib25 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b105",
          "bib.bib25"
        ]
      },
      {
        "id": "m2-wam-b106",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[15]\nY. Hu, Y. Guo, P. Wang, X. Chen, Y. Wang, J. Zhang, K. Sreenath, C. Lu, and J. Chen (2025)\n\nVideo prediction policy: a generalist robot policy with predictive visual representations.\n\nIn International Conference on Machine Learning,\n\nProceedings of Machine Learning Research, Vol. 267, pp. 24328–24346.\n\nExternal Links: [Link](https://proceedings.mlr.press/v267/hu25g.html)\n\nCited by: §2.1.",
        "chinese": "[15]\nY. Hu, Y. Guo, P. Wang, X. Chen, Y. Wang, J. Zhang, K. Sreenath, C. Lu, and J. Chen (2025)\n\nVideo prediction policy: a generalist robot policy with predictive visual representations.\n\nIn International Conference on Machine Learning,\n\nProceedings of Machine Learning Research, Vol. 267, pp. 24328–24346.\n\nExternal Links: [Link](https://proceedings.mlr.press/v267/hu25g.html)\n\nCited by: §2.1.",
        "label": "bib.bib48 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b106",
          "bib.bib48"
        ]
      },
      {
        "id": "m2-wam-b107",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[16]\nW. Huang, Y. Chao, A. Mousavian, M. Liu, D. Fox, K. Mo, and L. Fei-Fei (2026)\n\nPointWorld: scaling 3D world models for in-the-wild robotic manipulation.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 20765–20779.\n\nCited by: §2.1.",
        "chinese": "[16]\nW. Huang, Y. Chao, A. Mousavian, M. Liu, D. Fox, K. Mo, and L. Fei-Fei (2026)\n\nPointWorld: scaling 3D world models for in-the-wild robotic manipulation.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 20765–20779.\n\nCited by: §2.1.",
        "label": "bib.bib45 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b107",
          "bib.bib45"
        ]
      },
      {
        "id": "m2-wam-b108",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[17]\nL. P. Kaelbling, M. L. Littman, and A. R. Cassandra (1998)\n\nPlanning and acting in partially observable stochastic domains.\n\nArtificial Intelligence 101 (1-2), pp. 99–134.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/s0004-3702%2898%2900023-x),\n[Link](http://dx.doi.org/10.1016/s0004-3702(98)00023-x),\nISSN 0004-3702\n\nCited by: §1.",
        "chinese": "[17]\nL. P. Kaelbling, M. L. Littman, and A. R. Cassandra (1998)\n\nPlanning and acting in partially observable stochastic domains.\n\nArtificial Intelligence 101 (1-2), pp. 99–134.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/s0004-3702%2898%2900023-x),\n[Link](http://dx.doi.org/10.1016/s0004-3702(98)00023-x),\nISSN 0004-3702\n\nCited by: §1.",
        "label": "bib.bib54 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b108",
          "bib.bib54"
        ]
      },
      {
        "id": "m2-wam-b109",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[18]\nM. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026)\n\nCosmos Policy: fine-tuning video models for visuomotor control and planning.\n\nIn International Conference on Learning Representations,\n\nVol. 2026, pp. 71531–71552.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2026/file/748becc400a57c0e31cfe6a2e7951467-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "chinese": "[18]\nM. J. Kim, Y. Gao, T. Lin, Y. Lin, Y. Ge, G. Lam, P. Liang, S. Song, M. Liu, C. Finn, and J. Gu (2026)\n\nCosmos Policy: fine-tuning video models for visuomotor control and planning.\n\nIn International Conference on Learning Representations,\n\nVol. 2026, pp. 71531–71552.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2026/file/748becc400a57c0e31cfe6a2e7951467-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "label": "bib.bib9 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b109",
          "bib.bib9"
        ]
      },
      {
        "id": "m2-wam-b110",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[19]\nL. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026)\n\nCausal world modeling for robot control.\n\narXiv preprint arXiv:2601.21998.\n\nCited by: §1,\n§2.1,\nTable 3.",
        "chinese": "[19]\nL. Li, Q. Zhang, Y. Luo, S. Yang, R. Wang, F. Han, M. Yu, Z. Gao, N. Xue, X. Zhu, Y. Shen, and Y. Xu (2026)\n\nCausal world modeling for robot control.\n\narXiv preprint arXiv:2601.21998.\n\nCited by: §1,\n§2.1,\nTable 3.",
        "label": "bib.bib2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b110",
          "bib.bib2"
        ]
      },
      {
        "id": "m2-wam-b111",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[20]\nP. Li, Y. Zhu, Y. Chen, Q. Ma, Y. Xu, J. Yang, H. Guan, Y. Huang, H. Wu, X. Ma, T. Kong, L. Wang, and T. Tan (2026)\n\nBridgeVLA++: a data-efficient, generalizable, and memory-augmented vision-language-action framework for 3D manipulation.\n\narXiv preprint arXiv:2608.05042.\n\nExternal Links: 2608.05042,\n[Link](https://arxiv.org/abs/2608.05042)\n\nCited by: §2.2.",
        "chinese": "[20]\nP. Li, Y. Zhu, Y. Chen, Q. Ma, Y. Xu, J. Yang, H. Guan, Y. Huang, H. Wu, X. Ma, T. Kong, L. Wang, and T. Tan (2026)\n\nBridgeVLA++: a data-efficient, generalizable, and memory-augmented vision-language-action framework for 3D manipulation.\n\narXiv preprint arXiv:2608.05042.\n\nExternal Links: 2608.05042,\n[Link](https://arxiv.org/abs/2608.05042)\n\nCited by: §2.2.",
        "label": "bib.bib16 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b111",
          "bib.bib16"
        ]
      },
      {
        "id": "m2-wam-b112",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[21]\nX. Li, Y. Li, Y. Wang, and S. Wang (2026)\n\nTRM-VLA: temporal-aware chain-of-thought reasoning and memorization for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\nCited by: §2.2.",
        "chinese": "[21]\nX. Li, Y. Li, Y. Wang, and S. Wang (2026)\n\nTRM-VLA: temporal-aware chain-of-thought reasoning and memorization for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\nCited by: §2.2.",
        "label": "bib.bib42 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b112",
          "bib.bib42"
        ]
      },
      {
        "id": "m2-wam-b113",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[22]\nM. Lin, P. Ding, S. Wang, Z. Zhuang, Y. Liu, X. Tong, W. Song, S. Lyu, S. Huang, and D. Wang (2026)\n\nHiF-VLA: hindsight, insight and foresight through motion representation for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 20732–20742.\n\nCited by: §1.",
        "chinese": "[22]\nM. Lin, P. Ding, S. Wang, Z. Zhuang, Y. Liu, X. Tong, W. Song, S. Lyu, S. Huang, and D. Wang (2026)\n\nHiF-VLA: hindsight, insight and foresight through motion representation for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 20732–20742.\n\nCited by: §1.",
        "label": "bib.bib41 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b113",
          "bib.bib41"
        ]
      },
      {
        "id": "m2-wam-b114",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[23]\nY. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, and M. Le (2023)\n\nFlow matching for generative modeling.\n\narXiv preprint arXiv:2210.02747.\n\nExternal Links: 2210.02747,\n[Link](https://arxiv.org/abs/2210.02747)\n\nCited by: §3.4.",
        "chinese": "[23]\nY. Lipman, R. T. Q. Chen, H. Ben-Hamu, M. Nickel, and M. Le (2023)\n\nFlow matching for generative modeling.\n\narXiv preprint arXiv:2210.02747.\n\nExternal Links: 2210.02747,\n[Link](https://arxiv.org/abs/2210.02747)\n\nCited by: §3.4.",
        "label": "bib.bib52 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b114",
          "bib.bib52"
        ]
      },
      {
        "id": "m2-wam-b115",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[24]\nM. Liu, J. Shu, H. Chen, Z. Li, C. Zhao, J. Yang, S. Gao, H. Chen, and C. Shen (2026)\n\nStaMo: unsupervised learning of generalizable robot motion from compact state representation.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\nCited by: §2.1.",
        "chinese": "[24]\nM. Liu, J. Shu, H. Chen, Z. Li, C. Zhao, J. Yang, S. Gao, H. Chen, and C. Shen (2026)\n\nStaMo: unsupervised learning of generalizable robot motion from compact state representation.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\nCited by: §2.1.",
        "label": "bib.bib44 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b115",
          "bib.bib44"
        ]
      },
      {
        "id": "m2-wam-b116",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[25]\nT. Ma, J. Zheng, Z. Wang, C. Jiang, A. Cui, J. Liang, and S. Yang (2026)\n\nDiT4DiT: jointly modeling video dynamics and actions for generalizable robot control.\n\narXiv preprint arXiv:2603.10448.\n\nCited by: §2.1.",
        "chinese": "[25]\nT. Ma, J. Zheng, Z. Wang, C. Jiang, A. Cui, J. Liang, and S. Yang (2026)\n\nDiT4DiT: jointly modeling video dynamics and actions for generalizable robot control.\n\narXiv preprint arXiv:2603.10448.\n\nCited by: §2.1.",
        "label": "bib.bib11 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b116",
          "bib.bib11"
        ]
      },
      {
        "id": "m2-wam-b117",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[26]\nJ. L. McClelland, B. L. McNaughton, and R. C. O’Reilly (1995)\n\nWhy there are complementary learning systems in the hippocampus and neocortex: insights from the successes and failures of connectionist models of learning and memory..\n\nPsychological Review 102 (3), pp. 419–457.\n\nExternal Links: [Document](https://dx.doi.org/10.1037/0033-295x.102.3.419),\n[Link](http://dx.doi.org/10.1037/0033-295X.102.3.419),\nISSN 0033-295X\n\nCited by: §1.",
        "chinese": "[26]\nJ. L. McClelland, B. L. McNaughton, and R. C. O’Reilly (1995)\n\nWhy there are complementary learning systems in the hippocampus and neocortex: insights from the successes and failures of connectionist models of learning and memory..\n\nPsychological Review 102 (3), pp. 419–457.\n\nExternal Links: [Document](https://dx.doi.org/10.1037/0033-295x.102.3.419),\n[Link](http://dx.doi.org/10.1037/0033-295X.102.3.419),\nISSN 0033-295X\n\nCited by: §1.",
        "label": "bib.bib34 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b117",
          "bib.bib34"
        ]
      },
      {
        "id": "m2-wam-b118",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[27]\nT. D. Pala, N. Majumder, B. Goh, R. Yee, J. Yang, L. Chen, and S. Poria (2026)\n\nMemBodied: recurrent associative memory for vision-language-action models.\n\narXiv preprint arXiv:2609.28256.\n\nExternal Links: [Document](https://dx.doi.org/10.48550/arXiv.2609.28256),\n2609.28256,\n[Link](https://arxiv.org/abs/2609.28256)\n\nCited by: §1,\n§2.2.",
        "chinese": "[27]\nT. D. Pala, N. Majumder, B. Goh, R. Yee, J. Yang, L. Chen, and S. Poria (2026)\n\nMemBodied: recurrent associative memory for vision-language-action models.\n\narXiv preprint arXiv:2609.28256.\n\nExternal Links: [Document](https://dx.doi.org/10.48550/arXiv.2609.28256),\n2609.28256,\n[Link](https://arxiv.org/abs/2609.28256)\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib24 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b118",
          "bib.bib24"
        ]
      },
      {
        "id": "m2-wam-b119",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[28]\nW. Peebles and S. Xie (2023)\n\nScalable diffusion models with transformers.\n\nIn Proceedings of the IEEE/CVF International Conference on Computer Vision,\n\npp. 4195–4205.\n\nCited by: §3.1.",
        "chinese": "[28]\nW. Peebles and S. Xie (2023)\n\nScalable diffusion models with transformers.\n\nIn Proceedings of the IEEE/CVF International Conference on Computer Vision,\n\npp. 4195–4205.\n\nCited by: §3.1.",
        "label": "bib.bib47 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b119",
          "bib.bib47"
        ]
      },
      {
        "id": "m2-wam-b120",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[29]\nH. Shi, W. Li, B. Xie, Y. Wang, R. Zhou, T. Wang, X. Zhang, P. Luo, and G. Huang (2026)\n\nMemoryVLA++: temporal modeling via memory and imagination in vision-language-action models.\n\narXiv preprint arXiv:2606.09827.\n\nCited by: §2.2,\nTable 1.",
        "chinese": "[29]\nH. Shi, W. Li, B. Xie, Y. Wang, R. Zhou, T. Wang, X. Zhang, P. Luo, and G. Huang (2026)\n\nMemoryVLA++: temporal modeling via memory and imagination in vision-language-action models.\n\narXiv preprint arXiv:2606.09827.\n\nCited by: §2.2,\nTable 1.",
        "label": "bib.bib18 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b120",
          "bib.bib18"
        ]
      },
      {
        "id": "m2-wam-b121",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[30]\nH. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2025)\n\nMemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation.\n\narXiv preprint arXiv:2508.19236.\n\nCited by: §2.2,\nTable 1.",
        "chinese": "[30]\nH. Shi, B. Xie, Y. Liu, L. Sun, F. Liu, T. Wang, E. Zhou, H. Fan, X. Zhang, and G. Huang (2025)\n\nMemoryVLA: perceptual-cognitive memory in vision-language-action models for robotic manipulation.\n\narXiv preprint arXiv:2508.19236.\n\nCited by: §2.2,\nTable 1.",
        "label": "bib.bib17 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b121",
          "bib.bib17"
        ]
      },
      {
        "id": "m2-wam-b122",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[31]\nJ. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. Liu (2024)\n\nRoFormer: enhanced transformer with rotary position embedding.\n\nNeurocomputing 568, pp. 127063.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/j.neucom.2023.127063),\n[Link](http://dx.doi.org/10.1016/j.neucom.2023.127063),\nISSN 0925-2312\n\nCited by: §3.3.",
        "chinese": "[31]\nJ. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. Liu (2024)\n\nRoFormer: enhanced transformer with rotary position embedding.\n\nNeurocomputing 568, pp. 127063.\n\nExternal Links: [Document](https://dx.doi.org/10.1016/j.neucom.2023.127063),\n[Link](http://dx.doi.org/10.1016/j.neucom.2023.127063),\nISSN 0925-2312\n\nCited by: §3.3.",
        "label": "bib.bib53 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b122",
          "bib.bib53"
        ]
      },
      {
        "id": "m2-wam-b123",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[32]\nY. Su, B. Lin, X. Wang, C. Zhang, X. Wu, K. Zhang, W. Jin, J. Yu, Y. Li, C. Lu, L. Yang, and X. Liu (2026)\n\nCan world and action modeling benefit each other under unified causal training?.\n\narXiv preprint arXiv:2610.21095.\n\nExternal Links: [Document](https://dx.doi.org/10.48550/arXiv.2610.21095),\n2610.21095,\n[Link](https://arxiv.org/abs/2610.21095)\n\nCited by: §2.1.",
        "chinese": "[32]\nY. Su, B. Lin, X. Wang, C. Zhang, X. Wu, K. Zhang, W. Jin, J. Yu, Y. Li, C. Lu, L. Yang, and X. Liu (2026)\n\nCan world and action modeling benefit each other under unified causal training?.\n\narXiv preprint arXiv:2610.21095.\n\nExternal Links: [Document](https://dx.doi.org/10.48550/arXiv.2610.21095),\n2610.21095,\n[Link](https://arxiv.org/abs/2610.21095)\n\nCited by: §2.1.",
        "label": "bib.bib39 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b123",
          "bib.bib39"
        ]
      },
      {
        "id": "m2-wam-b124",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[33]\nX. Sun, R. Zhang, C. Cao, Y. Sun, J. Chen, Z. Xu, B. Chen, H. Chen, Z. Yang, J. Zhu, Y. Hong, J. Xu, J. Pang, M. Yuan, and J. Chen (2026)\n\nHiMem-WAM: hierarchical memory-gated world action models for robotic manipulation.\n\narXiv preprint arXiv:2606.10363.\n\nExternal Links: 2606.10363,\n[Link](https://arxiv.org/abs/2606.10363)\n\nCited by: §2.2,\nTable 2.",
        "chinese": "[33]\nX. Sun, R. Zhang, C. Cao, Y. Sun, J. Chen, Z. Xu, B. Chen, H. Chen, Z. Yang, J. Zhu, Y. Hong, J. Xu, J. Pang, M. Yuan, and J. Chen (2026)\n\nHiMem-WAM: hierarchical memory-gated world action models for robotic manipulation.\n\narXiv preprint arXiv:2606.10363.\n\nExternal Links: 2606.10363,\n[Link](https://arxiv.org/abs/2606.10363)\n\nCited by: §2.2,\nTable 2.",
        "label": "bib.bib29 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b124",
          "bib.bib29"
        ]
      },
      {
        "id": "m2-wam-b125",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[34]\nY. Tian, S. Yang, J. Zeng, P. Wang, D. Lin, H. Dong, and J. Pang (2025)\n\nPredictive inverse dynamics models are scalable learners for robotic manipulation.\n\nIn International Conference on Learning Representations,\n\nVol. 2025, pp. 92033–92052.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/e5b5c402bb7bd5e60bede6961d6fe39e-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "chinese": "[34]\nY. Tian, S. Yang, J. Zeng, P. Wang, D. Lin, H. Dong, and J. Pang (2025)\n\nPredictive inverse dynamics models are scalable learners for robotic manipulation.\n\nIn International Conference on Learning Representations,\n\nVol. 2025, pp. 92033–92052.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/e5b5c402bb7bd5e60bede6961d6fe39e-Paper-Conference.pdf)\n\nCited by: §2.1.",
        "label": "bib.bib50 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b125",
          "bib.bib50"
        ]
      },
      {
        "id": "m2-wam-b126",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[35]\nT. Wang, Z. Xie, H. Jia, J. Xu, T. Zhang, and K. Yu (2026)\n\nAn action is worth one patch: unified world-action modeling with PatchWAM.\n\narXiv preprint arXiv:2609.25961.\n\nExternal Links: 2609.25961,\n[Link](https://arxiv.org/abs/2609.25961)\n\nCited by: §2.1.",
        "chinese": "[35]\nT. Wang, Z. Xie, H. Jia, J. Xu, T. Zhang, and K. Yu (2026)\n\nAn action is worth one patch: unified world-action modeling with PatchWAM.\n\narXiv preprint arXiv:2609.25961.\n\nExternal Links: 2609.25961,\n[Link](https://arxiv.org/abs/2609.25961)\n\nCited by: §2.1.",
        "label": "bib.bib12 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b126",
          "bib.bib12"
        ]
      },
      {
        "id": "m2-wam-b127",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[36]\nY. Wang, P. Liu, R. Wang, X. Chen, L. Zhang, and T. Zhang (2026)\n\nDual-stream memory for vision-language-action policies.\n\narXiv preprint arXiv:2610.13262.\n\nExternal Links: 2610.13262,\n[Link](https://arxiv.org/abs/2610.13262)\n\nCited by: §2.2.",
        "chinese": "[36]\nY. Wang, P. Liu, R. Wang, X. Chen, L. Zhang, and T. Zhang (2026)\n\nDual-stream memory for vision-language-action policies.\n\narXiv preprint arXiv:2610.13262.\n\nExternal Links: 2610.13262,\n[Link](https://arxiv.org/abs/2610.13262)\n\nCited by: §2.2.",
        "label": "bib.bib23 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b127",
          "bib.bib23"
        ]
      },
      {
        "id": "m2-wam-b128",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[37]\nZ. Wang, M. Shi, C. Ni, J. Yang, M. Li, Z. Su, T. Lin, and H. Li (2026)\n\nNativeMEM: native memory compression for long-horizon robotic manipulation.\n\narXiv preprint arXiv:2607.06678.\n\nCited by: §1,\n§2.2.",
        "chinese": "[37]\nZ. Wang, M. Shi, C. Ni, J. Yang, M. Li, Z. Su, T. Lin, and H. Li (2026)\n\nNativeMEM: native memory compression for long-horizon robotic manipulation.\n\narXiv preprint arXiv:2607.06678.\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib20 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b128",
          "bib.bib20"
        ]
      },
      {
        "id": "m2-wam-b129",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[38]\nL. Xiao, J. Li, J. Gao, F. Ye, Y. Jin, J. Qian, J. Zhang, Y. Wu, and X. Yu (2026)\n\nAVA-VLA: improving vision-language-action models with active visual attention.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 13453–13463.\n\nCited by: §1.",
        "chinese": "[38]\nL. Xiao, J. Li, J. Gao, F. Ye, Y. Jin, J. Qian, J. Zhang, Y. Wu, and X. Yu (2026)\n\nAVA-VLA: improving vision-language-action models with active visual attention.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 13453–13463.\n\nCited by: §1.",
        "label": "bib.bib40 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b129",
          "bib.bib40"
        ]
      },
      {
        "id": "m2-wam-b130",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[39]\nG. Yang, Z. Tu, Y. Yang, S. Mao, J. Dong, T. Chen, J. Peng, J. Xiong, J. Cao, J. Dai, W. Zhou, Y. Mu, and T. Wang (2026)\n\nEventVLA: event-driven visual evidence memory for long-horizon vision-language-action policies.\n\narXiv preprint arXiv:2606.20092.\n\nCited by: §1.",
        "chinese": "[39]\nG. Yang, Z. Tu, Y. Yang, S. Mao, J. Dong, T. Chen, J. Peng, J. Xiong, J. Cao, J. Dai, W. Zhou, Y. Mu, and T. Wang (2026)\n\nEventVLA: event-driven visual evidence memory for long-horizon vision-language-action policies.\n\narXiv preprint arXiv:2606.20092.\n\nCited by: §1.",
        "label": "bib.bib22 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b130",
          "bib.bib22"
        ]
      },
      {
        "id": "m2-wam-b131",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[40]\nS. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026)\n\nMemoryWAM: efficient world action modeling with persistent memory.\n\narXiv preprint arXiv:2606.20562.\n\nCited by: §1,\n§2.2.",
        "chinese": "[40]\nS. Yang, J. Mu, T. Wei, C. Lu, X. Li, L. Xu, Z. Xue, Z. Yuan, D. Lin, J. Pang, and H. Xu (2026)\n\nMemoryWAM: efficient world action modeling with persistent memory.\n\narXiv preprint arXiv:2606.20562.\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib13 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b131",
          "bib.bib13"
        ]
      },
      {
        "id": "m2-wam-b132",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[41]\nS. Yang, J. Kautz, and A. Hatamizadeh (2025)\n\nGated delta networks: improving Mamba2 with delta rule.\n\nIn International Conference on Learning Representations,\n\nExternal Links: [Link](https://openreview.net/forum?id=r8H7xhYPwz)\n\nCited by: §1,\n§2.2.",
        "chinese": "[41]\nS. Yang, J. Kautz, and A. Hatamizadeh (2025)\n\nGated delta networks: improving Mamba2 with delta rule.\n\nIn International Conference on Learning Representations,\n\nExternal Links: [Link](https://openreview.net/forum?id=r8H7xhYPwz)\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib35 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b132",
          "bib.bib35"
        ]
      },
      {
        "id": "m2-wam-b133",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[42]\nS. Ye, Y. Ge, K. Zheng, S. Gao, S. Yu, G. Kurian, S. Indupuru, Y. L. Tan, C. Zhu, J. Xiang, A. Malik, K. Lee, W. Liang, N. Ranawaka, J. Gu, Y. Xu, G. Wang, F. Hu, A. Narayan, J. Bjorck, J. Wang, G. Kim, D. Niu, R. Zheng, Y. Xie, J. Wu, Q. Wang, R. Julian, D. Xu, Y. Du, Y. Chebotar, S. Reed, J. Kautz, Y. Zhu, L. “. Fan, and J. Jang (2026)\n\nWorld action models are zero-shot policies.\n\narXiv preprint arXiv:2602.15922.\n\nExternal Links: 2602.15922,\n[Link](https://arxiv.org/abs/2602.15922)\n\nCited by: §1,\n§2.1.",
        "chinese": "[42]\nS. Ye, Y. Ge, K. Zheng, S. Gao, S. Yu, G. Kurian, S. Indupuru, Y. L. Tan, C. Zhu, J. Xiang, A. Malik, K. Lee, W. Liang, N. Ranawaka, J. Gu, Y. Xu, G. Wang, F. Hu, A. Narayan, J. Bjorck, J. Wang, G. Kim, D. Niu, R. Zheng, Y. Xie, J. Wu, Q. Wang, R. Julian, D. Xu, Y. Du, Y. Chebotar, S. Reed, J. Kautz, Y. Zhu, L. “. Fan, and J. Jang (2026)\n\nWorld action models are zero-shot policies.\n\narXiv preprint arXiv:2602.15922.\n\nExternal Links: 2602.15922,\n[Link](https://arxiv.org/abs/2602.15922)\n\nCited by: §1,\n§2.1.",
        "label": "bib.bib1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b133",
          "bib.bib1"
        ]
      },
      {
        "id": "m2-wam-b134",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[43]\nC. Yin, W. Xu, J. Yang, S. Tam, H. Liu, Y. Yao, X. Zeng, J. Cui, Y. Wang, Z. Yin, and Y. Lin (2026)\n\nSimpleMemVLA: a simple but effective native-video memory for vision-language-action models.\n\narXiv preprint arXiv:2609.05533.\n\nCited by: §B.1,\n§2.2,\nTable 1.",
        "chinese": "[43]\nC. Yin, W. Xu, J. Yang, S. Tam, H. Liu, Y. Yao, X. Zeng, J. Cui, Y. Wang, Z. Yin, and Y. Lin (2026)\n\nSimpleMemVLA: a simple but effective native-video memory for vision-language-action models.\n\narXiv preprint arXiv:2609.05533.\n\nCited by: §B.1,\n§2.2,\nTable 1.",
        "label": "bib.bib19 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b134",
          "bib.bib19"
        ]
      },
      {
        "id": "m2-wam-b135",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[44]\nT. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026)\n\nFast-WAM: do world action models need test-time future imagination?.\n\narXiv preprint arXiv:2603.16666.\n\nExternal Links: [Link](https://arxiv.org/abs/2603.16666)\n\nCited by: §A.1,\n§1,\n§2.1,\n§3.4,\n§4.2,\nTable 1,\nTable 2,\nTable 3.",
        "chinese": "[44]\nT. Yuan, Z. Dong, Y. Liu, and H. Zhao (2026)\n\nFast-WAM: do world action models need test-time future imagination?.\n\narXiv preprint arXiv:2603.16666.\n\nExternal Links: [Link](https://arxiv.org/abs/2603.16666)\n\nCited by: §A.1,\n§1,\n§2.1,\n§3.4,\n§4.2,\nTable 1,\nTable 2,\nTable 3.",
        "label": "bib.bib3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b135",
          "bib.bib3"
        ]
      },
      {
        "id": "m2-wam-b136",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[45]\nR. Zhang, M. Dong, Y. Zhang, L. Heng, X. Chi, G. Dai, L. Du, Y. Du, and S. Zhang (2025)\n\nMoLe-VLA: dynamic layer-skipping vision language action model via mixture-of-layers for efficient robot manipulation.\n\narXiv preprint arXiv:2503.20384.\n\nExternal Links: 2503.20384,\n[Link](https://arxiv.org/abs/2503.20384)\n\nCited by: §2.1.",
        "chinese": "[45]\nR. Zhang, M. Dong, Y. Zhang, L. Heng, X. Chi, G. Dai, L. Du, Y. Du, and S. Zhang (2025)\n\nMoLe-VLA: dynamic layer-skipping vision language action model via mixture-of-layers for efficient robot manipulation.\n\narXiv preprint arXiv:2503.20384.\n\nExternal Links: 2503.20384,\n[Link](https://arxiv.org/abs/2503.20384)\n\nCited by: §2.1.",
        "label": "bib.bib51 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b136",
          "bib.bib51"
        ]
      },
      {
        "id": "m2-wam-b137",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[46]\nZ. Zhang, S. Yang, Q. Hu, L. J. Huang, J. Hou, Y. Sun, Y. Lu, and S. Han (2026)\n\nForeAct: steering your VLA with efficient visual foresight planning.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 37195–37205.\n\nCited by: §2.1.",
        "chinese": "[46]\nZ. Zhang, S. Yang, Q. Hu, L. J. Huang, J. Hou, Y. Sun, Y. Lu, and S. Han (2026)\n\nForeAct: steering your VLA with efficient visual foresight planning.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 37195–37205.\n\nCited by: §2.1.",
        "label": "bib.bib43 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b137",
          "bib.bib43"
        ]
      },
      {
        "id": "m2-wam-b138",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[47]\nQ. Zhao, Y. Lu, M. J. Kim, Z. Fu, Z. Zhang, Y. Wu, Z. Li, Q. Ma, S. Han, C. Finn, A. Handa, T. Lin, G. Wetzstein, M. Liu, and D. Xiang (2025)\n\nCoT-VLA: visual chain-of-thought reasoning for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 1702–1713.\n\nCited by: §2.1.",
        "chinese": "[47]\nQ. Zhao, Y. Lu, M. J. Kim, Z. Fu, Z. Zhang, Y. Wu, Z. Li, Q. Ma, S. Han, C. Finn, A. Handa, T. Lin, G. Wetzstein, M. Liu, and D. Xiang (2025)\n\nCoT-VLA: visual chain-of-thought reasoning for vision-language-action models.\n\nIn Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition,\n\npp. 1702–1713.\n\nCited by: §2.1.",
        "label": "bib.bib46 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b138",
          "bib.bib46"
        ]
      },
      {
        "id": "m2-wam-b139",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[48]\nW. Zhao, H. Jiang, X. Shi, L. Liu, F. Huang, Z. Su, W. Sui, and X. Wang (2026)\n\nFaster-WAM: efficient inference-time future conditioning for robust world action models.\n\narXiv preprint arXiv:2608.04404.\n\nCited by: §2.1.",
        "chinese": "[48]\nW. Zhao, H. Jiang, X. Shi, L. Liu, F. Huang, Z. Su, W. Sui, and X. Wang (2026)\n\nFaster-WAM: efficient inference-time future conditioning for robust world action models.\n\narXiv preprint arXiv:2608.04404.\n\nCited by: §2.1.",
        "label": "bib.bib10 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b139",
          "bib.bib10"
        ]
      },
      {
        "id": "m2-wam-b140",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[49]\nX. Zhao, Y. Shan, T. Yang, R. Lei, Y. Zhao, J. Fan, Z. Feng, and P. Jia (2026)\n\nDRAM: delta-rule recurrent associative memory for robot manipulation policies.\n\narXiv preprint arXiv:2609.32453.\n\nExternal Links: 2609.32453,\n[Link](https://arxiv.org/abs/2609.32453)\n\nCited by: §1,\n§2.2,\nTable 2.",
        "chinese": "[49]\nX. Zhao, Y. Shan, T. Yang, R. Lei, Y. Zhao, J. Fan, Z. Feng, and P. Jia (2026)\n\nDRAM: delta-rule recurrent associative memory for robot manipulation policies.\n\narXiv preprint arXiv:2609.32453.\n\nExternal Links: 2609.32453,\n[Link](https://arxiv.org/abs/2609.32453)\n\nCited by: §1,\n§2.2,\nTable 2.",
        "label": "bib.bib14 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b140",
          "bib.bib14"
        ]
      },
      {
        "id": "m2-wam-b141",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[50]\nY. Zhao, D. Huang, C. Wang, C. Yang, and Z. Jiang (2026)\n\nActMem-VLA: action-history memory with dual-expert denoising for long-horizon vision-language-action policies.\n\narXiv preprint arXiv:2609.37307.\n\nExternal Links: 2609.37307,\n[Link](https://arxiv.org/abs/2609.37307)\n\nCited by: §1,\n§2.2.",
        "chinese": "[50]\nY. Zhao, D. Huang, C. Wang, C. Yang, and Z. Jiang (2026)\n\nActMem-VLA: action-history memory with dual-expert denoising for long-horizon vision-language-action policies.\n\narXiv preprint arXiv:2609.37307.\n\nExternal Links: 2609.37307,\n[Link](https://arxiv.org/abs/2609.37307)\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib36 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b141",
          "bib.bib36"
        ]
      },
      {
        "id": "m2-wam-b142",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[51]\nJ. Zheng, J. Li, Z. Wang, D. Liu, X. Kang, Y. Feng, Y. Zheng, J. Zou, Y. Chen, J. Zeng, Y. Zhang, J. Pang, J. Liu, T. Wang, and X. Zhan (2025)\n\nX-VLA: soft-prompted transformer as scalable cross-embodiment vision-language-action model.\n\narXiv preprint arXiv:2510.10274.\n\nCited by: Table 2,\nTable 3.",
        "chinese": "[51]\nJ. Zheng, J. Li, Z. Wang, D. Liu, X. Kang, Y. Feng, Y. Zheng, J. Zou, Y. Chen, J. Zeng, Y. Zhang, J. Pang, J. Liu, T. Wang, and X. Zhan (2025)\n\nX-VLA: soft-prompted transformer as scalable cross-embodiment vision-language-action model.\n\narXiv preprint arXiv:2510.10274.\n\nCited by: Table 2,\nTable 3.",
        "label": "bib.bib28 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b142",
          "bib.bib28"
        ]
      },
      {
        "id": "m2-wam-b143",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[52]\nR. Zheng, Y. Liang, S. Huang, J. Gao, H. Daumé III, A. Kolobov, F. Huang, and J. Yang (2025)\n\nTraceVLA: visual trace prompting enhances spatial-temporal awareness for generalist robotic policies.\n\nIn International Conference on Learning Representations,\n\nVol. 2025, pp. 54277–54296.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/8667f264f88c7938a73a53ab01eb1327-Paper-Conference.pdf)\n\nCited by: §1.",
        "chinese": "[52]\nR. Zheng, Y. Liang, S. Huang, J. Gao, H. Daumé III, A. Kolobov, F. Huang, and J. Yang (2025)\n\nTraceVLA: visual trace prompting enhances spatial-temporal awareness for generalist robotic policies.\n\nIn International Conference on Learning Representations,\n\nVol. 2025, pp. 54277–54296.\n\nExternal Links: [Link](https://proceedings.iclr.cc/paper_files/paper/2025/file/8667f264f88c7938a73a53ab01eb1327-Paper-Conference.pdf)\n\nCited by: §1.",
        "label": "bib.bib49 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b143",
          "bib.bib49"
        ]
      },
      {
        "id": "m2-wam-b144",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[53]\nY. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026)\n\nAction-effect memory pretraining for robot manipulation.\n\narXiv preprint arXiv:2606.12499.\n\nExternal Links: 2606.12499,\n[Link](https://arxiv.org/abs/2606.12499)\n\nCited by: §1,\n§2.2.",
        "chinese": "[53]\nY. Zhou, Q. Liang, S. Zhuang, J. Li, X. Wang, B. Cai, Y. Mo, and R. Xu (2026)\n\nAction-effect memory pretraining for robot manipulation.\n\narXiv preprint arXiv:2606.12499.\n\nExternal Links: 2606.12499,\n[Link](https://arxiv.org/abs/2606.12499)\n\nCited by: §1,\n§2.2.",
        "label": "bib.bib37 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b144",
          "bib.bib37"
        ]
      },
      {
        "id": "m2-wam-b145",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "[54]\nC. Zhu, R. Yu, S. Feng, B. Burchfiel, P. Shah, and A. Gupta (2025)\n\nUnified world models: coupling video and action diffusion for pretraining on large robotic datasets.\n\nIn Proceedings of Robotics: Science and Systems,\n\nCited by: §2.1.",
        "chinese": "[54]\nC. Zhu, R. Yu, S. Feng, B. Burchfiel, P. Shah, and A. Gupta (2025)\n\nUnified world models: coupling video and action diffusion for pretraining on large robotic datasets.\n\nIn Proceedings of Robotics: Science and Systems,\n\nCited by: §2.1.",
        "label": "bib.bib6 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b145",
          "bib.bib6"
        ]
      },
      {
        "id": "m2-wam-b146",
        "sectionId": "bib",
        "kind": "paragraph",
        "english": "Supplementary Material",
        "chinese": "Supplementary Material",
        "label": "p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b146",
          "p3.1"
        ]
      }
    ]
  },
  {
    "id": "ax1",
    "number": "·",
    "titleEn": "Contents",
    "titleZh": "目录",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b147",
        "sectionId": "ax1",
        "kind": "heading",
        "english": "Contents",
        "chinese": "目录",
        "label": "Ax1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b147",
          "Ax1"
        ]
      }
    ]
  },
  {
    "id": "a1",
    "number": "·",
    "titleEn": "Appendix A Implementation and Training Details",
    "titleZh": "附录 A 实现与训练细节",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b148",
        "sectionId": "a1",
        "kind": "heading",
        "english": "Appendix A Implementation and Training Details",
        "chinese": "附录 A 实现与训练细节",
        "label": "A1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b148",
          "A1"
        ]
      },
      {
        "id": "m2-wam-b149",
        "sectionId": "a1",
        "kind": "paragraph",
        "english": "This section describes the architecture and hyperparameters of\nM2-WAM and explains how memory is constructed\nduring training and online inference. We then detail the gated delta\nupdates and analyze the storage and retrieval costs of the\nmemory hierarchy.",
        "chinese": "本节介绍 M²-WAM 的架构和超参数，并说明训练与在线推理中如何构建记忆。随后详细解释门控增量更新，分析记忆层次的存储与检索成本。",
        "label": "A1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b149",
          "A1.p1.1"
        ]
      }
    ]
  },
  {
    "id": "a1-ss1",
    "number": "·",
    "titleEn": "A.1 Architecture and Hyperparameters",
    "titleZh": "A.1 架构与超参数",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b150",
        "sectionId": "a1-ss1",
        "kind": "heading",
        "english": "A.1 Architecture and Hyperparameters",
        "chinese": "A.1 架构与超参数",
        "label": "A1.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b150",
          "A1.SS1"
        ]
      },
      {
        "id": "m2-wam-b151",
        "sectionId": "a1-ss1",
        "kind": "paragraph",
        "english": "We retain the video and action DiT architectures of Fast-WAM\n[44] and add the memory modules described in\nSection 3. Table 4\nsummarizes the shared architecture, optimization, and inference\nsettings; Table 5 lists\nthe task-specific settings. The permanent visual anchor is\nstored separately and does not occupy any of the $N$ FIFO slots.",
        "chinese": "我们保留 Fast-WAM [44] 的视频和动作 DiT 架构，并加入第 3 节的记忆模块。表 4 汇总共享架构、优化和推理设置，表 5 列出各任务专属设置。永久视觉锚点单独存储，不占用 $N$ 个 FIFO 位置。",
        "label": "A1.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b151",
          "A1.SS1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b152",
        "sectionId": "a1-ss1",
        "kind": "paragraph",
        "english": "We train our policies on PPU-ZW810E accelerators, with training\nresources summarized in Table 5.\nSimulation inference uses NVIDIA RTX PRO 5000 Blackwell GPUs,\nwhile real-world deployment uses a single NVIDIA RTX 3090.",
        "chinese": "策略训练使用 PPU-ZW810E 加速器，资源汇总见表 5。仿真推理使用 NVIDIA RTX PRO 5000 Blackwell，真实部署使用单张 NVIDIA RTX 3090。",
        "label": "A1.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b152",
          "A1.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b153",
        "sectionId": "a1-ss1",
        "kind": "table",
        "english": "Table 4: **Shared architecture, training, and inference hyperparameters.\nNoise parameters apply only when\nexecuted-prefix augmentation is enabled.**\n\n| Parameter | Value |\n| --- | --- |\n| **Base architecture** |  |\n| Layers (video / action) | 30 / 30 |\n| Hidden dimension (video / action) | 3,072 / 1,024 |\n| FFN dimension (video / action) | 14,336 / 4,096 |\n| Attention heads / head dimension | 24 / 128 in both branches |\n| Proprioceptive projection | Linear, output dimension 4,096 |\n| Text conditioning | Precomputed embeddings |\n| VAE parameters | Frozen |\n| **Memory modules** |  |\n| LTM heads (visual / interaction) | 24 per layer / 4 in one shared state |\n| Per-head key/value dimensions $(d_{k},d_{v})$ | $(128,128)$ |\n| Writer feature dimension $d_{w}$ | 256 |\n| Prefix encoder convolutions | Three Conv1d layers, 256 channels each |\n| Kernel sizes / padding | $(1,3,3)$ / $(0,1,1)$ |\n| Encoder activation | SiLU after each convolution |\n| Encoder output | Adaptive average pooling, Linear, LayerNorm |\n| Prefix tokens $P$ / dimension $d_{m}$ | 4 / 1,024 |\n| Interaction reader placement | Every 5 action DiT layers; shared parameters |\n| Reader output projection initialization | Zero for LTM and interaction STM readers |\n| **Optimization** |  |\n| Optimizer / moment coefficients | AdamW / $(0.9,0.95)$ |\n| Peak learning rate / weight decay | $10^{-4}$ / $0.01$ |\n| Learning-rate schedule | 5% linear warmup, then cosine decay |\n| Final learning rate | 1% of peak learning rate |\n| Gradient clipping | Global norm 1.0 |\n| Video loss weight $\\lambda_{\\mathrm{vid}}$ | 1 |\n| Noise-schedule shift (video / action) | 5 / 5 |\n| **Memory augmentation (training only)** |  |\n| Visual STM dropout probability | 0.25, per observation entry |\n| Executed-prefix noise standard deviation | 0.005, in normalized action space |\n| Executed-prefix noise probability | 0.5 per training sample |\n| **Inference** |  |\n| Action denoising steps | 10 |",
        "chinese": "表 4：**共享架构、训练和推理超参数。只有启用执行前缀增强时才使用所列噪声参数。**\n\n| 参数 | 取值 |\n| --- | --- |\n| **基础架构** |  |\n| 层数（视频 / 动作） | 30 / 30 |\n| 隐藏维度（视频 / 动作） | 3,072 / 1,024 |\n| 前馈网络维度（视频 / 动作） | 14,336 / 4,096 |\n| 注意力头数 / 每头维度 | 24 / 128 两条分支相同 |\n| 本体状态投影 | 线性层，输出维度 4,096 |\n| 文本条件 | 预先计算的嵌入 |\n| VAE 参数 | 冻结 |\n| **记忆模块** |  |\n| 长期记忆头数（视觉 / 交互） | 每层 24 头 / 单个共享状态 4 头 |\n| 每头键/值维度 $(d_{k},d_{v})$ | $(128,128)$ |\n| 写入器特征维度 $d_{w}$ | 256 |\n| 前缀编码器卷积 | 三层 Conv1d，每层 256 通道 |\n| 卷积核大小 / 填充 | $(1,3,3)$ / $(0,1,1)$ |\n| 编码器激活 | 每层卷积后使用 SiLU |\n| 编码器输出 | 自适应平均池化、线性层、层归一化 |\n| 前缀 token 数 $P$ / 维度 $d_{m}$ | 4 / 1,024 |\n| 交互读取器位置 | 每 5 层动作 DiT 插入一次；参数共享 |\n| 读取器输出投影初始化 | 长期及交互短期读取器均初始化为零 |\n| **优化** |  |\n| 优化器 / 动量系数 | AdamW / $(0.9,0.95)$ |\n| 峰值学习率 / 权重衰减 | $10^{-4}$ / $0.01$ |\n| 学习率调度 | 前 5% 线性预热，随后余弦衰减 |\n| 最终学习率 | 峰值学习率的 1% |\n| 梯度裁剪 | 全局范数 1.0 |\n| 视频损失权重 $\\lambda_{\\mathrm{vid}}$ | 1 |\n| 噪声调度偏移（视频 / 动作） | 5 / 5 |\n| **记忆增强（仅训练）** |  |\n| 视觉短期条目丢弃概率 | 每个观测条目 0.25 |\n| 执行前缀噪声标准差 | 归一化动作空间中为 0.005 |\n| 执行前缀加噪概率 | 每个训练样本 0.5 |\n| **推理** |  |\n| 动作去噪步数 | 10 |",
        "label": "A1.T4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b153",
          "A1.T4",
          "Table 4",
          "表 4"
        ]
      },
      {
        "id": "m2-wam-b154",
        "sectionId": "a1-ss1",
        "kind": "algorithm",
        "english": "**Algorithm 1**  Online memory maintenance\n\n1: Policy $\\pi_{\\theta}$, instruction $\\ell$, settings in Table 5\n\n2: $\\mathcal{Q}_{\\mathrm{v}},\\mathcal{Q}_{\\mathrm{a}}\\leftarrow[\\,],[\\,]$; $\\mathcal{C}_{\\mathrm{anchor}}\\leftarrow\\varnothing$\n\n3: $\\mathbf{S}_{\\mathrm{v}}^{(r)}\\leftarrow\\mathbf{0}$ for all $r$; $\\mathbf{S}_{\\mathrm{a}}\\leftarrow\\mathbf{0}$\n\n4: **for** each replanning step $t$ until episode termination **do**\n\n5: Observe $o_{t}$ and compute $\\mathcal{C}_{t}=\\{(\\mathbf{K}_{t}^{(r)},\\mathbf{V}_{t}^{(r)})\\}_{r}$\n\n6: $\\mathcal{M}_{t}\\leftarrow(\\mathcal{C}_{\\mathrm{anchor}},\\mathcal{Q}_{\\mathrm{v}},\\mathcal{Q}_{\\mathrm{a}},\\{\\mathbf{S}_{\\mathrm{v}}^{(r)}\\}_{r},\\mathbf{S}_{\\mathrm{a}})$\n\n7: $\\mathbf{A}_{t}\\sim\\pi_{\\theta}(\\cdot\\mid o_{t},\\ell,\\mathcal{M}_{t})$ $\\triangleright$ Fixed $\\mathcal{M}_{t}$\n\n8: **if** $o_{t}$ is selected by the memory sampling stride **then**\n\n9: **if** $|\\mathcal{Q}_{\\mathrm{v}}|=N$ **then**\n\n10: Consolidate($\\mathcal{Q}_{\\mathrm{v}}.\\operatorname{front}(),\\mathcal{Q}_{\\mathrm{a}}.\\operatorname{front}()$)\n\n11: **end** **if**\n\n12: $\\mathcal{Q}_{\\mathrm{v}}.\\operatorname{push}(\\mathcal{C}_{t})$\n\n13: $\\mathcal{C}_{\\mathrm{anchor}}\\leftarrow\\mathcal{C}_{t}$ if $\\mathcal{C}_{\\mathrm{anchor}}=\\varnothing$\n\n14: **end** **if**\n\n15: Execute prefix $\\mathbf{A}_{t}^{\\mathrm{exec}}$ of $\\mathbf{A}_{t}$\n\n16: **if** $o_{t}$ was selected and the prefix is complete **then**\n\n17: $\\mathcal{Q}_{\\mathrm{a}}.\\operatorname{push}(\\mathbf{A}_{t}^{\\mathrm{exec}})$\n\n18: **end** **if**\n\n19: **end** **for**",
        "chinese": "**算法 1** 在线记忆维护\n\n1: 策略 $\\pi_\\theta$、指令 $\\ell$、表 5 的设置\n\n2: $\\mathcal Q_{\\mathrm v},\\mathcal Q_{\\mathrm a}\\leftarrow[\\,],[\\,]$；$\\mathcal C_{\\mathrm{anchor}}\\leftarrow\\varnothing$\n\n3: 对所有 $r$，$\\mathbf S_{\\mathrm v}^{(r)}\\leftarrow\\mathbf0$；$\\mathbf S_{\\mathrm a}\\leftarrow\\mathbf0$\n\n4: **对** 每个重新规划时刻 $t$，直到回合结束 **执行**\n\n5: 观测 $o_t$，计算 $\\mathcal C_t=\\{(\\mathbf K_t^{(r)},\\mathbf V_t^{(r)})\\}_r$\n\n6: $\\mathcal M_t\\leftarrow(\\mathcal C_{\\mathrm{anchor}},\\mathcal Q_{\\mathrm v},\\mathcal Q_{\\mathrm a},\\{\\mathbf S_{\\mathrm v}^{(r)}\\}_r,\\mathbf S_{\\mathrm a})$\n\n7: $\\mathbf A_t\\sim\\pi_\\theta(\\cdot\\mid o_t,\\ell,\\mathcal M_t)$；$\\triangleright$ 记忆 $\\mathcal M_t$ 保持固定\n\n8: **如果** $o_t$ 被记忆采样步长选中，**则**\n\n9: **如果** $|\\mathcal Q_{\\mathrm v}|=N$，**则**\n\n10: Consolidate($\\mathcal Q_{\\mathrm v}.\\operatorname{front}(),\\mathcal Q_{\\mathrm a}.\\operatorname{front}()$)\n\n11: **结束 if**\n\n12: $\\mathcal Q_{\\mathrm v}.\\operatorname{push}(\\mathcal C_t)$\n\n13: 若 $\\mathcal C_{\\mathrm{anchor}}=\\varnothing$，令 $\\mathcal C_{\\mathrm{anchor}}\\leftarrow\\mathcal C_t$\n\n14: **结束 if**\n\n15: 执行 $\\mathbf A_t$ 的前缀 $\\mathbf A_t^{\\mathrm{exec}}$\n\n16: **如果** $o_t$ 已被选中且前缀完整执行，**则**\n\n17: $\\mathcal Q_{\\mathrm a}.\\operatorname{push}(\\mathbf A_t^{\\mathrm{exec}})$\n\n18: **结束 if**\n\n19: **结束 for**",
        "label": "alg1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b154",
          "alg1"
        ]
      }
    ]
  },
  {
    "id": "a1-ss2",
    "number": "·",
    "titleEn": "A.2 Training and Online Memory Construction",
    "titleZh": "A.2 训练与在线记忆构建",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b155",
        "sectionId": "a1-ss2",
        "kind": "heading",
        "english": "A.2 Training and Online Memory Construction",
        "chinese": "A.2 训练与在线记忆构建",
        "label": "A1.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b155",
          "A1.SS2"
        ]
      },
      {
        "id": "m2-wam-b156",
        "sectionId": "a1-ss2",
        "kind": "paragraph",
        "english": "**Training memory construction.**\nFor each training sample at replanning step $t$, we construct memory\nfrom earlier observations and demonstrated action prefixes in the\nsame episode. Each sampled observation is paired with the subsequent\naction prefix, all of whose commands precede the current prediction.\nThe most recent $N$ sampled entries populate the visual and\ninteraction FIFOs, with fewer entries available near the episode start.\nEarlier entries are replayed chronologically from zero-initialized\nLTM states under the current model parameters. The first observation\nalso provides the permanent visual anchor. Memory is reconstructed\nfor each sample from its preceding history, rather than carried\nacross optimization steps.",
        "chinese": "**训练记忆构建。** 对每个位于重新规划时刻 $t$ 的训练样本，从同一回合更早的观测和示范动作前缀构建记忆。每帧采样观测配对其后的动作前缀，其中所有命令都发生在当前预测之前。最近 $N$ 个采样条目填入视觉和交互 FIFO；回合开始附近可用条目会更少。更早条目则从零初始化的长期状态开始，在当前模型参数下按时间顺序重放。第一帧观测同时提供永久视觉锚点。每个样本都从自己的先前历史重建记忆，而不是跨优化步骤一直沿用。",
        "label": "A1.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b156",
          "A1.SS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b157",
        "sectionId": "a1-ss2",
        "kind": "paragraph",
        "english": "**Gradient handling.**\nHistorical observations are encoded independently, and their visual\nKV representations are detached before memory construction.\nGradients propagate through the memory writers, readers,\nexecuted-prefix encoder, and replayed LTM updates.\nBoth DiTs are trained through the current sample’s objectives,\nwhile historical visual encoding is excluded from the backward pass.",
        "chinese": "**梯度处理。** 各历史观测独立编码，其视觉 KV 在构建记忆之前停止梯度传播。梯度经过记忆写入器、读取器、执行前缀编码器以及重放中的长期记忆更新。两个 DiT 都通过当前样本的目标参与训练，但历史视觉编码不参与反向传播。",
        "label": "A1.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b157",
          "A1.SS2.p2.1"
        ]
      },
      {
        "id": "m2-wam-b158",
        "sectionId": "a1-ss2",
        "kind": "paragraph",
        "english": "**Memory augmentation.**\nVisual STM dropout masks complete observation entries at retrieval\nwhile retaining the permanent anchor. A common mask is used across\nlayers and heads. Stored entries and LTM writer inputs are unchanged.\nWhen executed-prefix augmentation is enabled, each training sample\nis selected with the probability in\nTable 4, and zero-mean\nGaussian noise is added to selected dimensions of its normalized\nexecuted prefixes before encoding.\nFor joint-space actions in RMBench and RoboTwin 2.0, we perturb\narm joint dimensions while leaving gripper commands and padded\ntimesteps unchanged. Both augmentations are disabled during evaluation.",
        "chinese": "**记忆增强。** 视觉短期记忆 dropout 在检索时屏蔽完整观测条目，但保留永久锚点。不同层和头使用相同掩码。存储条目和长期记忆写入器的输入不变。启用执行前缀增强时，按表 4 的概率选取训练样本，在编码前给归一化执行前缀的选定维度加入零均值高斯噪声。对 RMBench 和 RoboTwin 2.0 的关节空间动作，只扰动机械臂关节维度，夹爪命令及填充时间步保持不变。评测时关闭两种增强。",
        "label": "A1.SS2.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b158",
          "A1.SS2.p3.1"
        ]
      },
      {
        "id": "m2-wam-b159",
        "sectionId": "a1-ss2",
        "kind": "table",
        "english": "Table 5: **Task-specific hyperparameters. The sampling stride counts\nsource frames; prediction and execution lengths count action steps.\nFIFO capacity excludes the permanent visual anchor.**\n\n| Parameter | MIKASA-Robo | RMBench | RoboTwin 2.0 | Real world |\n| --- | --- | --- | --- | --- |\n| FIFO capacity $N$ | 4 | 16 | 16 | 16 |\n| Memory sampling stride (source frames) | 4 | 16 | 16 | 16 |\n| Prediction horizon $H$ (action steps) | 8 | 32 | 32 | 32 |\n| Executed prefix length (action steps) | 4 | 16 | 16 | 16 |\n| Batch size per device | 4 | 2 | 4 | 4 |\n| Training PPUs | 32 | 64 | 64 | 16 |\n| Global batch size | 128 | 128 | 256 | 64 |\n| Approximate training cost (PPU-hours) | 1,660 | 1,890 | 2,760 | — |",
        "chinese": "表 5：**各任务专属超参数。采样步长按源帧计，预测和执行长度按动作步计。FIFO 容量不包含永久视觉锚点。**\n\n| 参数 | MIKASA-Robo | RMBench | RoboTwin 2.0 | 真实任务 |\n| --- | --- | --- | --- | --- |\n| FIFO 容量 $N$ | 4 | 16 | 16 | 16 |\n| 记忆采样步长（源帧） | 4 | 16 | 16 | 16 |\n| 预测时域 $H$ （动作步） | 8 | 32 | 32 | 32 |\n| 执行前缀长度 （动作步） | 4 | 16 | 16 | 16 |\n| 每设备批量 | 4 | 2 | 4 | 4 |\n| 训练 PPU 数 | 32 | 64 | 64 | 16 |\n| 全局批量 | 128 | 128 | 256 | 64 |\n| 约计训练成本（PPU 小时） | 1,660 | 1,890 | 2,760 | — |",
        "label": "A1.T5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b159",
          "A1.T5",
          "Table 5",
          "表 5"
        ]
      },
      {
        "id": "m2-wam-b160",
        "sectionId": "a1-ss2",
        "kind": "paragraph",
        "english": "**Online memory construction.**\nAlgorithm 1 summarizes online memory maintenance\nfor the full model.\nThe memory bank $\\mathcal{M}_{t}$ remains fixed throughout action\ndenoising, and updates become available at the next replanning step.\nSampled visual entries are committed after action generation,\nand their interaction entries after the corresponding prefix has\nbeen executed. The two FIFOs are aligned by source observation\nbefore the next prediction. Only complete executed prefixes are\nstored; unexecuted action tails and incomplete terminal prefixes\nare omitted.",
        "chinese": "**在线记忆构建。** 算法 1 汇总完整模型的在线记忆维护流程。记忆库 $\\mathcal M_t$ 在整个动作去噪过程中固定，更新到下一次重新规划才生效。采样视觉条目在动作生成后提交，对应交互条目则在动作前缀执行之后提交。下次预测之前，两个 FIFO 按来源观测对齐。只存储完整执行的前缀；未执行的动作尾部以及回合结束时未完整执行的前缀都不保留。",
        "label": "A1.SS2.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b160",
          "A1.SS2.p4.1"
        ]
      },
      {
        "id": "m2-wam-b161",
        "sectionId": "a1-ss2",
        "kind": "paragraph",
        "english": "In the algorithm, $\\mathcal{Q}_{\\mathrm{v}}$ and $\\mathcal{Q}_{\\mathrm{a}}$\ndenote the visual and interaction FIFOs. The operation\n$\\operatorname{push}$ appends an entry and evicts the oldest if\ncapacity $N$ is exceeded; $\\operatorname{front}$ returns the oldest\nentry without removing it.\n$\\mathcal{C}_{t}$ denotes the current layer-wise visual KV, and\n$\\mathcal{C}_{\\mathrm{anchor}}$ stores the permanent anchor.\nConsolidate updates the visual and interaction LTM states\nin place from the oldest paired entries, following\nAppendix A.3. Each entry retains its source-frame\nmetadata, omitted from the pseudocode for readability.\nAction prefixes are normalized before storage.",
        "chinese": "算法中，$\\mathcal Q_{\\mathrm v}$ 和 $\\mathcal Q_{\\mathrm a}$ 分别表示视觉与交互 FIFO。$\\operatorname{push}$ 追加条目，若超出容量 $N$ 则移出最老条目；$\\operatorname{front}$ 返回最老条目但不移除。$\\mathcal C_t$ 为当前逐层视觉 KV，$\\mathcal C_{\\mathrm{anchor}}$ 保存永久锚点。Consolidate 根据最老的一对条目，按照附录 A.3 原地更新视觉与交互长期状态。每个条目都保留源帧元数据，伪代码为简洁而省略。动作前缀在存入前归一化。",
        "label": "A1.SS2.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b161",
          "A1.SS2.p5.1"
        ]
      }
    ]
  },
  {
    "id": "a1-ss3",
    "number": "·",
    "titleEn": "A.3 Gated Delta Update Details",
    "titleZh": "A.3 门控增量更新细节",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b162",
        "sectionId": "a1-ss3",
        "kind": "heading",
        "english": "A.3 Gated Delta Update Details",
        "chinese": "A.3 门控增量更新细节",
        "label": "A1.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b162",
          "A1.SS3"
        ]
      },
      {
        "id": "m2-wam-b163",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "This subsection expands the gated delta update in\nSection 3.3.\nAs in the main text, $e$ indexes evicted entries, each containing\n$J_{e}$ tokens indexed by $j=1,\\ldots,J_{e}$.\nInteraction entries contain $J_{e}=P$ tokens.\nWe describe one head with state\n$\\mathbf{S}\\in\\mathbb{R}^{d_{k}\\times d_{v}}$, omitting modality,\nlayer, and head indices.",
        "chinese": "本节展开解释第 3.3 节的门控增量更新。与正文一致，$e$ 索引被移出条目，每个条目含 $J_e$ 个 token，索引 $j=1,\\ldots,J_e$。交互条目包含 $J_e=P$ 个 token。以下描述状态为 $\\mathbf S\\in\\mathbb R^{d_k\\times d_v}$ 的单个头，省略模态、层和头索引。",
        "label": "A1.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b163",
          "A1.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b164",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "**Gate parameterization.**\nLet $\\mathbf{h}_{e,j}\\in\\mathbb{R}^{d_{w}}$ denote the writer feature,\nwhere $d_{w}$ is the writer dimension in\nTable 4.\nVisual writer features are obtained by normalizing and projecting\nthe video DiT’s values. For an interaction entry $e$ paired with\nobservation $i$, the writer normalizes and projects $\\mathbf{Z}_{i}$,\nthen adds the sinusoidal within-chunk phase encoding before\npredicting keys, values, and gates.\nFIFO-relative age embeddings are applied only at retrieval.\nSeparate bias-free projections predict the erase and write gates:",
        "chinese": "**门控参数化。** 记写入特征为 $\\mathbf h_{e,j}\\in\\mathbb R^{d_w}$，其中 $d_w$ 是表 4 的写入器维度。视觉写入特征由视频 DiT 的值经过归一化和投影得到。对于与观测 $i$ 配对的交互条目 $e$，写入器先归一化、投影 $\\mathbf Z_i$，再加入动作块内部的正弦相位编码，随后预测键、值和门控。FIFO 相对年龄嵌入只在检索时加入。擦除门与写入门分别由无偏置投影预测：",
        "label": "A1.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b164",
          "A1.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b165",
        "sectionId": "a1-ss3",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\beta_{e,j}=\\operatorname{sigmoid}(\\mathbf{p}_{\\beta}^{\\top}\\mathbf{h}_{e,j}), \\\\\n\\mathbf{w}_{e,j}=\\operatorname{sigmoid}(\\mathbf{W}_{w}\\mathbf{h}_{e,j}).\n\\end{aligned}\n$$\n(9)",
        "chinese": "$$\n\\begin{aligned}\n\\beta_{e,j}=\\operatorname{sigmoid}(\\mathbf{p}_{\\beta}^{\\top}\\mathbf{h}_{e,j}), \\\\\n\\mathbf{w}_{e,j}=\\operatorname{sigmoid}(\\mathbf{W}_{w}\\mathbf{h}_{e,j}).\n\\end{aligned}\n$$\n(9)",
        "label": "A1.E9 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b165",
          "A1.E9",
          "Eq. 9",
          "公式 9"
        ]
      },
      {
        "id": "m2-wam-b166",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "Here, $\\mathbf{p}_{\\beta}\\in\\mathbb{R}^{d_{w}}$ and\n$\\mathbf{W}_{w}\\in\\mathbb{R}^{d_{v}\\times d_{w}}$ are learned parameters\nfor the selected head, producing one erase scalar and $d_{v}$ write\ncoefficients per token. Decay rates instead use an entry-averaged feature:",
        "chinese": "其中，$\\mathbf p_\\beta\\in\\mathbb R^{d_w}$、$\\mathbf W_w\\in\\mathbb R^{d_v\\times d_w}$ 是当前头的可学习参数，为每个 token 产生一个擦除标量和 $d_v$ 个写入系数。衰减率则使用条目内的平均特征：",
        "label": "A1.SS3.p2.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b166",
          "A1.SS3.p2.2"
        ]
      },
      {
        "id": "m2-wam-b167",
        "sectionId": "a1-ss3",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\bar{\\mathbf{h}}_{e}=\\frac{1}{J_{e}}\\sum_{j=1}^{J_{e}}\\mathbf{h}_{e,j}, \\\\\n\\boldsymbol{\\lambda}_{e}=\\exp(a)\\,\\operatorname{softplus}\\bigl(F_{\\lambda}(\\bar{\\mathbf{h}}_{e})+\\mathbf{b}_{\\lambda}\\bigr).\n\\end{aligned}\n$$\n(10)",
        "chinese": "$$\n\\begin{aligned}\n\\bar{\\mathbf{h}}_{e}=\\frac{1}{J_{e}}\\sum_{j=1}^{J_{e}}\\mathbf{h}_{e,j}, \\\\\n\\boldsymbol{\\lambda}_{e}=\\exp(a)\\,\\operatorname{softplus}\\bigl(F_{\\lambda}(\\bar{\\mathbf{h}}_{e})+\\mathbf{b}_{\\lambda}\\bigr).\n\\end{aligned}\n$$\n(10)",
        "label": "A1.E10 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b167",
          "A1.E10",
          "Eq. 10",
          "公式 10"
        ]
      },
      {
        "id": "m2-wam-b168",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "The learned scalar $a$ is shared across key channels within a head,\nand $\\mathbf{b}_{\\lambda}\\in\\mathbb{R}^{d_{k}}$ is a learned bias.\n$F_{\\lambda}:\\mathbb{R}^{d_{w}}\\rightarrow\\mathbb{R}^{d_{k}}$ denotes\nthe head’s output from two consecutive bias-free\nlinear layers, with no intervening activation.\nGate projection in Figure 2(c) comprises\nthese erase, write, and decay branches.",
        "chinese": "可学习标量 $a$ 由一个头内的键通道共享，$\\mathbf b_\\lambda\\in\\mathbb R^{d_k}$ 是可学习偏置。$F_\\lambda:\\mathbb R^{d_w}\\rightarrow\\mathbb R^{d_k}$ 表示该头经过连续两层无偏置线性层的输出，两层之间没有激活函数。图 2(c) 的门控投影包含擦除、写入和衰减这三个分支。",
        "label": "A1.SS3.p2.3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b168",
          "A1.SS3.p2.3"
        ]
      },
      {
        "id": "m2-wam-b169",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "**Decay for image sequences.**\nSpatial tokens within an observation share a source timestamp.\nApplying temporal decay at every spatial token would compound\ndecay within one image, making the total decay depend on its token count.\nWe apply $\\mathbf{D}_{e}$ once before processing the entry’s tokens.\nThe tokenwise implementation uses log-decay vectors\n$\\mathbf{g}_{e,j}\\in\\mathbb{R}^{d_{k}}$:",
        "chinese": "**图像序列的衰减。** 同一观测的空间 token 共享源时间戳。若每个空间 token 都作时间衰减，同一张图像内部就会反复衰减，使总衰减量依赖 token 数。我们在处理条目 token 之前只施加一次 $\\mathbf D_e$。逐 token 实现使用对数衰减向量 $\\mathbf g_{e,j}\\in\\mathbb R^{d_k}$：",
        "label": "A1.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b169",
          "A1.SS3.p3.1"
        ]
      },
      {
        "id": "m2-wam-b170",
        "sectionId": "a1-ss3",
        "kind": "equation",
        "english": "$$\n\\mathbf{g}_{e,j}=\\begin{cases}-\\Delta_{e}\\boldsymbol{\\lambda}_{e},&j=1,\\\\\n\\mathbf{0},&j>1.\\end{cases}\n$$\n(11)",
        "chinese": "$$\n\\mathbf{g}_{e,j}=\\begin{cases}-\\Delta_{e}\\boldsymbol{\\lambda}_{e},&j=1,\\\\\n\\mathbf{0},&j>1.\\end{cases}\n$$\n(11)",
        "label": "A1.E11 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b170",
          "A1.E11",
          "Eq. 11",
          "公式 11"
        ]
      },
      {
        "id": "m2-wam-b171",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "Thus, $\\operatorname{diag}(\\exp(\\mathbf{g}_{e,1}))=\\mathbf{D}_{e}$,\nand subsequent tokens introduce no additional temporal decay.\nThe interval $\\Delta_{e}$ is the difference between source-frame indices\nof consecutive valid written entries, divided by the memory sampling\nstride, with $\\Delta_{e}=1$ at the first write.\nInteraction entries use their paired observations’ indices.\nDecay therefore follows elapsed source time, while token updates\nremain sequential and order-dependent. Applying decay before the\ntoken updates also avoids temporally decaying information written\nearlier within the same entry, as would occur if decay were\ndistributed across its tokens.\nAppendix C.4 compares entry-level and\nper-token decay on MIKASA-Robo.",
        "chinese": "因此 $\\operatorname{diag}(\\exp(\\mathbf g_{e,1}))=\\mathbf D_e$，后续 token 不再引入额外时间衰减。间隔 $\\Delta_e$ 是相邻有效写入条目源帧索引的差，除以记忆采样步长；首次写入取 $\\Delta_e=1$。交互条目使用配对观测的索引。因此衰减随经过的源时间变化，而 token 更新仍按顺序执行，且依赖处理顺序。先衰减、后处理 token，还可以避免将衰减分摊到 token 上时，连同一条目中刚写入的信息也再次衰减。附录 C.4 在 MIKASA-Robo 上比较条目级与逐 token 衰减。",
        "label": "A1.SS3.p3.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b171",
          "A1.SS3.p3.2"
        ]
      },
      {
        "id": "m2-wam-b172",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "**Scalar erasure.**\nGated DeltaNet-2 uses channel-wise erase and write gates\n[14]. We retain channel-wise writing but use\none erase scalar per token and head to address the numerical\ninstability observed with channel-wise erasure in our training runs.\nAfter entry-level decay, each token applies the correction",
        "chinese": "**标量擦除。** Gated DeltaNet-2 使用逐通道擦除和写入门 [14]。我们保留逐通道写入，但对每个 token、每个头只使用一个擦除标量，以解决训练中观察到的逐通道擦除数值不稳定。条目级衰减之后，每个 token 施加如下修正：",
        "label": "A1.SS3.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b172",
          "A1.SS3.p4.1"
        ]
      },
      {
        "id": "m2-wam-b173",
        "sectionId": "a1-ss3",
        "kind": "equation",
        "english": "$$\n\\begin{aligned}\n\\mathbf{r}_{e,j}=\\mathbf{w}_{e,j}\\odot\\mathbf{v}_{e,j}-\\beta_{e,j}\\mathbf{S}_{e,j-1}^{\\top}\\mathbf{k}_{e,j}, \\\\\n\\mathbf{S}_{e,j}=\\mathbf{S}_{e,j-1}+\\mathbf{k}_{e,j}\\mathbf{r}_{e,j}^{\\top},\n\\end{aligned}\n$$\n(12)",
        "chinese": "$$\n\\begin{aligned}\n\\mathbf{r}_{e,j}=\\mathbf{w}_{e,j}\\odot\\mathbf{v}_{e,j}-\\beta_{e,j}\\mathbf{S}_{e,j-1}^{\\top}\\mathbf{k}_{e,j}, \\\\\n\\mathbf{S}_{e,j}=\\mathbf{S}_{e,j-1}+\\mathbf{k}_{e,j}\\mathbf{r}_{e,j}^{\\top},\n\\end{aligned}\n$$\n(12)",
        "label": "A1.E12 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b173",
          "A1.E12",
          "Eq. 12",
          "公式 12"
        ]
      },
      {
        "id": "m2-wam-b174",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "where $\\mathbf{r}_{e,j}\\in\\mathbb{R}^{d_{v}}$ is the correction vector\nand $\\mathbf{S}_{e,0}=\\mathbf{D}_{e}\\mathbf{S}_{e-1}$.\nFor a unit-norm key $\\mathbf{k}$ and erase gate $\\beta\\in(0,1)$,\nthe erase operator\n$\\mathbf{I}-\\beta\\mathbf{k}\\mathbf{k}^{\\top}$ has eigenvalue\n$1-\\beta$ along $\\mathbf{k}$ and eigenvalue $1$ in orthogonal\ndirections. Its spectral norm is therefore at most one.\nThe channel-wise counterpart is generally asymmetric and does not\nhave this spectral-norm guarantee. Together with\n$\\|\\mathbf{D}_{e}\\|_{2}\\leq 1$, scalar erasure makes direct propagation\nof the previous state non-expansive for fixed keys and gates.\nThis property concerns the propagated state; additive writes\ncan still increase its norm.\nAppendix C.3 provides numerical diagnostics\ncomparing channel-wise and scalar erasure.",
        "chinese": "其中，$\\mathbf r_{e,j}\\in\\mathbb R^{d_v}$ 是修正向量，$\\mathbf S_{e,0}=\\mathbf D_e\\mathbf S_{e-1}$。对单位范数键 $\\mathbf k$ 和擦除门 $\\beta\\in(0,1)$，擦除算子 $\\mathbf I-\\beta\\mathbf k\\mathbf k^\\top$ 在 $\\mathbf k$ 方向上的特征值为 $1-\\beta$，在正交方向上的特征值为 1。所以其谱范数至多为 1。对应的逐通道算子通常不对称，不具有这一谱范数保证。结合 $\\|\\mathbf D_e\\|_2\\leq1$，在键和门控固定时，标量擦除保证旧状态的直接传播不会被放大。这一性质针对传播过来的状态；加性写入仍可能增加状态范数。附录 C.3 提供了逐通道和标量擦除的数值诊断比较。",
        "label": "A1.SS3.p4.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b174",
          "A1.SS3.p4.2"
        ]
      },
      {
        "id": "m2-wam-b175",
        "sectionId": "a1-ss3",
        "kind": "paragraph",
        "english": "**State handling.**\nPadded entries leave both the state and its source timestamp\nunchanged. An empty history is represented by a zero state.\nRetrieval reads the stored state without updating or decaying it.",
        "chinese": "**状态处理。** 填充条目既不改变状态，也不改变源时间戳。空历史用零状态表示。检索只读取已存状态，不更新，也不施加衰减。",
        "label": "A1.SS3.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b175",
          "A1.SS3.p5.1"
        ]
      }
    ]
  },
  {
    "id": "a1-ss4",
    "number": "·",
    "titleEn": "A.4 Storage and Retrieval Complexity",
    "titleZh": "A.4 存储与检索复杂度",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b176",
        "sectionId": "a1-ss4",
        "kind": "heading",
        "english": "A.4 Storage and Retrieval Complexity",
        "chinese": "A.4 存储与检索复杂度",
        "label": "A1.SS4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b176",
          "A1.SS4"
        ]
      },
      {
        "id": "m2-wam-b177",
        "sectionId": "a1-ss4",
        "kind": "figure-caption",
        "english": "Figure 8: **Storage and retrieval scaling across memory designs.\nLeft: persistent memory-bank tensor storage.\nRight: MoT and memory-read latency per denoising iteration.\nDotted lines mark FIFO capacity $N=16$; latency shading shows\nthe range of medians across five measurement rounds. Full-history storage and read latency\ngrow with history, while bounded FIFOs and fixed-size states\nyield storage plateaus and approximately stable read latency.**",
        "chinese": "图 8：**不同记忆设计的存储与检索扩展趋势。左：记忆库持久张量存储量。右：每次去噪迭代的 MoT 与记忆读取延迟。虚线标出 FIFO 容量 $N=16$；延迟阴影表示五轮测量中各轮中位数的范围。完整历史的存储和读取延迟随历史增长，而有界 FIFO 与固定大小状态使存储进入平台，读取延迟大致保持稳定。**",
        "label": "A1.F8 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b177",
          "A1.F8",
          "Figure 8",
          "图 8"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig8.svg",
        "imageAlt": "M²-WAM · Figure 8"
      },
      {
        "id": "m2-wam-b178",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "We analyze persistent memory storage and history-dependent computation\nfor a single sample. Model parameters and the backbone’s processing\nof current observations and actions are excluded from these\ncomplexity expressions. Let $T$ denote\nthe number of accumulated historical entries, $J_{\\mathrm{v}}$ the\nnumber of spatial tokens per visual entry across views, and $R$\nthe number of action steps per executed prefix. We retain $N$,\n$H$, and $P$ for FIFO capacity, prediction horizon, and tokens per\nencoded prefix. We hold layer counts, head counts, and feature\ndimensions fixed throughout the analysis.",
        "chinese": "我们分析单个样本的持久记忆存储，以及依赖历史的计算。复杂度表达式不包含模型参数，也不包含主干对当前观测和动作的处理。记 $T$ 为已累积历史条目数，$J_{\\mathrm v}$ 为每条视觉条目跨视角的空间 token 数，$R$ 为每个已执行前缀的动作步数。$N,H,P$ 仍分别表示 FIFO 容量、预测时域和每个编码前缀的 token 数。分析中固定层数、头数和特征维度。",
        "label": "A1.SS4.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b178",
          "A1.SS4.p1.1"
        ]
      },
      {
        "id": "m2-wam-b179",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "**Storage and retrieval.**\nLet $B_{\\mathrm{s}}(n)$ denote the storage for $n$ paired visual\nand interaction entries. Visual entries retain layer-wise KV tensors,\nwhereas interaction entries retain normalized executed prefixes,\ngiving $B_{\\mathrm{s}}(n)=O(n(J_{\\mathrm{v}}+R))$ with fixed\nfeature dimensions omitted. After prefix encoding, the readers attend\nto $nJ_{\\mathrm{v}}$ visual tokens and $nP$ interaction tokens.\nFor $H$ action queries, their history-dependent retrieval cost per\ndenoising iteration is",
        "chinese": "**存储与检索。** 记 $B_{\\mathrm s}(n)$ 为 $n$ 对视觉与交互条目的存储量。视觉条目保留逐层 KV 张量，交互条目保留归一化的执行前缀，因此省略固定特征维度后，有 $B_{\\mathrm s}(n)=O(n(J_{\\mathrm v}+R))$。前缀编码后，读取器关注 $nJ_{\\mathrm v}$ 个视觉 token 和 $nP$ 个交互 token。对 $H$ 个动作查询，每次去噪迭代的历史相关检索成本为：",
        "label": "A1.SS4.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b179",
          "A1.SS4.p2.1"
        ]
      },
      {
        "id": "m2-wam-b180",
        "sectionId": "a1-ss4",
        "kind": "equation",
        "english": "$$\nC_{\\mathrm{s}}(n)=O\\!\\left(Hn(J_{\\mathrm{v}}+P)\\right).\n$$\n",
        "chinese": "$$\nC_{\\mathrm{s}}(n)=O\\!\\left(Hn(J_{\\mathrm{v}}+P)\\right).\n$$\n",
        "label": "A1.Ex1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b180",
          "A1.Ex1"
        ]
      },
      {
        "id": "m2-wam-b181",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "Each LTM head instead stores $d_{k}d_{v}$ scalars and reads its state\nin $O(Hd_{k}d_{v})$ operations. Summing over the fixed numbers of heads\nand reader layers gives LTM storage $B_{\\mathrm{l}}=O(1)$ and retrieval cost\n$C_{\\mathrm{l}}=O(H)$, both independent of $T$.\nThe interaction reader’s computation is counted at each insertion\nlayer, although its parameters are shared.",
        "chinese": "相比之下，每个长期记忆头存储 $d_kd_v$ 个标量，读出需要 $O(Hd_kd_v)$ 次运算。对固定数量的头和读取层求和，长期记忆存储为 $B_{\\mathrm l}=O(1)$、检索成本为 $C_{\\mathrm l}=O(H)$，两者都与 $T$ 无关。虽然交互读取器参数共享，但每个插入层的计算都计入成本。",
        "label": "A1.SS4.p2.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b181",
          "A1.SS4.p2.2"
        ]
      },
      {
        "id": "m2-wam-b182",
        "sectionId": "a1-ss4",
        "kind": "table",
        "english": "Table 6: **Persistent memory storage and retrieval complexity.\nRetrieval costs are per denoising iteration; constant factors\nand fixed visual-anchor costs are omitted.\nAmong these designs, only Full-history memory scales with\naccumulated history.**\n\n| Memory design | Storage | Retrieval |\n| --- | --- | --- |\n| Full-history memory | $B_{\\mathrm{s}}(T)$ | $C_{\\mathrm{s}}(T)$ |\n| w/o-LTM | $B_{\\mathrm{s}}(N)$ | $C_{\\mathrm{s}}(N)$ |\n| w/o-STM | $B_{\\mathrm{l}}$ | $C_{\\mathrm{l}}$ |\n| M2-WAM | $B_{\\mathrm{s}}(N)+B_{\\mathrm{l}}$ | $C_{\\mathrm{s}}(N)+C_{\\mathrm{l}}$ |",
        "chinese": "表 6：**持久记忆存储与检索复杂度。检索成本按每次去噪迭代计，省略常数因子和固定视觉锚点成本。这些设计中，只有完整历史记忆的成本随累积历史增长。**\n\n| 记忆设计 | 存储 | 检索 |\n| --- | --- | --- |\n| 完整历史记忆 | $B_{\\mathrm{s}}(T)$ | $C_{\\mathrm{s}}(T)$ |\n| 无长期记忆 | $B_{\\mathrm{s}}(N)$ | $C_{\\mathrm{s}}(N)$ |\n| 无短期记忆 | $B_{\\mathrm{l}}$ | $C_{\\mathrm{l}}$ |\n| M2-WAM | $B_{\\mathrm{s}}(N)+B_{\\mathrm{l}}$ | $C_{\\mathrm{s}}(N)+C_{\\mathrm{l}}$ |",
        "label": "A1.T6 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b182",
          "A1.T6",
          "Table 6",
          "表 6"
        ]
      },
      {
        "id": "m2-wam-b183",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "Table 6 compares the four designs once\nthe FIFO is full; before then, $N$ is replaced by $\\min(T,N)$.\nThe expressions suppress constant factors, including differences\nin the KV tensors retained by each implementation.\nFull-history memory grows linearly with $T$ in both storage and\nretrieval. The other designs have bounded costs for fixed $N$\nand per-step input sizes.\nCompared with w/o-LTM, M2-WAM adds fixed-size\nstates to consolidate history beyond the FIFO. Compared with\nw/o-STM, it retains recent detail at a bounded additional cost.\nThe w/o-STM variant writes entries directly into LTM and retains\nthe visual anchor without maintaining historical FIFOs.",
        "chinese": "表 6 比较 FIFO 已满时的四种设计；未满时用 $\\min(T,N)$ 替代 $N$。表达式省略常数因子，包括不同实现所保留 KV 张量的差异。完整历史记忆的存储和检索都随 $T$ 线性增长。其他设计在 $N$ 及每步输入大小固定时，成本有界。与 w/o-LTM 相比，M²-WAM 增加固定大小状态，用于整合 FIFO 之外的历史。与 w/o-STM 相比，它以有界附加成本保留近期细节。w/o-STM 直接把条目写入长期记忆，保留视觉锚点，但不维护历史 FIFO。",
        "label": "A1.SS4.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b183",
          "A1.SS4.p3.1",
          "Table 6",
          "表 6"
        ]
      },
      {
        "id": "m2-wam-b184",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "**Preparation and updates.**\nInteraction prefixes are encoded once per replanning step, before\ndenoising, with cost $O(n(R+P))$ for fixed encoder dimensions.\nTheir attention KV projections are recomputed at each reader\ninvocation. Retrieval costs recur at every denoising iteration.\nConsolidation processes the evicted entry’s $J_{\\mathrm{v}}$ visual\ntokens and $P$ encoded interaction tokens, with each per-head\nstate update costing $O(d_{k}d_{v})$ per token.\nFor M2-WAM, these preparation and update costs\nare bounded with respect to $T$ because the number of retained\nentries and the size of each evicted entry are bounded.\nThe bound applies to memory operations at each replanning step.\nCumulative computation still grows with the number of steps,\nand training-time LTM reconstruction depends on the replay length.",
        "chinese": "**准备与更新。** 交互前缀在每次重新规划时、去噪开始前编码一次；固定编码器维度时，成本为 $O(n(R+P))$。每次调用读取器时，都重新计算其注意力 KV 投影。每次去噪迭代都要支付检索成本。整合过程处理被移出条目的 $J_{\\mathrm v}$ 个视觉 token 和 $P$ 个编码交互 token，每个 token 的单头状态更新成本为 $O(d_kd_v)$。由于保留条目数和每个移出条目的大小有界，M²-WAM 的准备与更新成本相对于 $T$ 也有界。这一上界针对每次重新规划的记忆操作。累计计算量仍随步数增加，训练时重建长期记忆的成本也依赖重放长度。",
        "label": "A1.SS4.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b184",
          "A1.SS4.p4.1"
        ]
      },
      {
        "id": "m2-wam-b185",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "**Empirical scaling.**\nWe measure the four implementations on a PPU-ZW810E with batch\nsize one, $N=16$, $H=32$, $R=16$, and $J_{\\mathrm{v}}=98$, using\nthe same pretrained parameters for corresponding modules.\nWe profile system costs by cyclically replaying eight recorded\nobservations and executed prefixes with increasing timestamps,\nvarying $T$ up to 128. Storage is the sum of unique persistent\ntensor allocations: shared allocations are counted once, and\nmodel weights and temporary tensors are excluded.\nTiming covers MoT attention and memory reads across all action\nlayers, including the backbone attention computation within MoT.\nInstruction cross-attention, FFNs, prefix encoding, and memory\nupdates fall outside the timed regions.\nEach condition uses five rounds of 50 measurements after 20\nwarmup iterations per round; plotted values are the median of\nthe round medians.",
        "chinese": "**实测扩展性。** 我们在 PPU-ZW810E 上测量四种实现，批量为 1，$N=16,H=32,R=16,J_{\\mathrm v}=98$，对应模块使用相同预训练参数。通过循环重放八组已记录观测和执行前缀、不断增加时间戳，将 $T$ 增至 128，以测量系统开销。存储量按持久张量的独立内存分配求和：共享分配只计一次，不计模型权重和临时张量。计时覆盖所有动作层的 MoT 注意力及记忆读取，包括 MoT 内的主干注意力计算。指令交叉注意力、FFN、前缀编码及记忆更新不在计时范围。每种条件测量五轮，每轮预热 20 次后测量 50 次；图中数值为各轮中位数的中位数。",
        "label": "A1.SS4.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b185",
          "A1.SS4.p5.1"
        ]
      },
      {
        "id": "m2-wam-b186",
        "sectionId": "a1-ss4",
        "kind": "paragraph",
        "english": "Figure 8 shows the predicted\nscaling trends. Full-history memory exhibits linear storage growth and\nincreasing read latency, whereas M2-WAM reaches\na storage plateau after the first FIFO eviction and maintains\nroughly stable read latency as history grows. Removing either\nSTM or LTM reduces the measured overhead while omitting\nFIFO-based recent context or associative consolidation, respectively.\nThe full hierarchy retains both at a bounded additional cost.\nThese instrumented module measurements support the scaling\ncomparison; end-to-end policy efficiency is evaluated separately\nin Section 4.4.1.",
        "chinese": "图 8 展示了预期扩展趋势。完整历史记忆的存储线性增长、读取延迟不断增加；M²-WAM 则在第一次 FIFO 移出之后进入存储平台，历史继续增长时读取延迟也大致稳定。去掉短期或长期记忆会降低测得开销，但也分别失去 FIFO 提供的近期上下文或关联式历史整合。完整层次以有界的额外成本同时保留两者。这些模块级测量支持扩展性比较；端到端策略效率则在正文图 5 中评估。",
        "label": "A1.SS4.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b186",
          "A1.SS4.p6.1",
          "Figure 8",
          "图 8"
        ]
      }
    ]
  },
  {
    "id": "a2",
    "number": "·",
    "titleEn": "Appendix B Experimental Details",
    "titleZh": "附录 B 实验细节",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b187",
        "sectionId": "a2",
        "kind": "heading",
        "english": "Appendix B Experimental Details",
        "chinese": "附录 B 实验细节",
        "label": "A2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b187",
          "A2"
        ]
      },
      {
        "id": "m2-wam-b188",
        "sectionId": "a2",
        "kind": "paragraph",
        "english": "This section details the simulation benchmarks, real-world tasks,\nand evaluation protocols, followed by the memory variant\nconfigurations and retrieval interventions.",
        "chinese": "本节详细介绍仿真基准、真实任务及评估协议，随后说明记忆变体配置与检索干预。",
        "label": "A2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b188",
          "A2.p1.1"
        ]
      }
    ]
  },
  {
    "id": "a2-ss1",
    "number": "·",
    "titleEn": "B.1 Simulation Benchmarks",
    "titleZh": "B.1 仿真基准",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b189",
        "sectionId": "a2-ss1",
        "kind": "heading",
        "english": "B.1 Simulation Benchmarks",
        "chinese": "B.1 仿真基准",
        "label": "A2.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b189",
          "A2.SS1"
        ]
      },
      {
        "id": "m2-wam-b190",
        "sectionId": "a2-ss1",
        "kind": "paragraph",
        "english": "We use benchmark-specific observation and control configurations,\nsummarized in Table 7. Each policy receives\nRGB images, proprioception, and a task instruction. Shared training\nsettings, FIFO capacities, and action horizons are given in\nAppendix A.1.",
        "chinese": "我们采用各基准专属的观测和控制配置，汇总见表 7。每个策略接收 RGB 图像、本体状态和任务指令。共享训练设置、FIFO 容量及动作时域见附录 A.1。",
        "label": "A2.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b190",
          "A2.SS1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b191",
        "sectionId": "a2-ss1",
        "kind": "table",
        "english": "Table 7: **Simulation observation and action configurations.\nImage sizes are height $\\times$ width in pixels after combining\ncamera views. qpos denotes joint-position targets;\naction dimensions include gripper commands.**\n\n| Setting | MIKASA-Robo | RMBench | RoboTwin 2.0 |\n| --- | --- | --- | --- |\n| Camera views | Top Wrist | Head, front Left wrist Right wrist | Main Left wrist Right wrist |\n| Image size | $224\\times 448$ | $448\\times 448$ | $384\\times 320$ |\n| Action space | qpos | qpos | qpos |\n| Action mode | Absolute | Absolute | Absolute |\n| Action dim. | 8 | 14 | 14 |",
        "chinese": "表 7：**仿真观测和动作配置。图像尺寸为合并视角后的高 $\\times$ 宽，单位像素。qpos 表示关节位置目标；动作维度包含夹爪命令。**\n\n| 设置 | MIKASA-Robo | RMBench | RoboTwin 2.0 |\n| --- | --- | --- | --- |\n| 相机视角 | 俯视、腕部 | 头部、前方、左腕、右腕 | 主视角、左腕、右腕 |\n| 图像尺寸 | $224\\times 448$ | $448\\times 448$ | $384\\times 320$ |\n| 动作空间 | qpos | qpos | qpos |\n| 动作模式 | 绝对 | 绝对 | 绝对 |\n| 动作维度 | 8 | 14 | 14 |",
        "label": "A2.T7 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b191",
          "A2.T7",
          "Table 7",
          "表 7"
        ]
      },
      {
        "id": "m2-wam-b192",
        "sectionId": "a2-ss1",
        "kind": "paragraph",
        "english": "**MIKASA-Robo.**\nWe jointly train on ShellGameTouch, InterceptMedium, and\nRememberColor3/5/9 using the SimpleMemVLA demonstration dataset\n[43], which provides 500 trajectories per\ntask, for 2,500 in total. Top-view and wrist-view RGB images\nare resized to $224\\times 224$ and concatenated horizontally.\nThe policy predicts eight-dimensional absolute commands comprising\nseven arm joint-position targets and one gripper command, using\nthe corresponding joint-position controller during evaluation.\nActions and the eight-dimensional proprioceptive state use\nmin–max normalization.",
        "chinese": "**MIKASA-Robo。** 我们使用 SimpleMemVLA 示范数据集 [43]，在 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9 上联合训练，每个任务 500 条轨迹，共 2,500 条。俯视与腕部 RGB 图像都缩放至 $224\\times224$，再水平拼接。策略预测八维绝对命令，包含七个机械臂关节位置目标和一个夹爪命令，评测使用相应的关节位置控制器。动作和八维本体状态都使用 min–max 归一化。",
        "label": "A2.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b192",
          "A2.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b193",
        "sectionId": "a2-ss1",
        "kind": "paragraph",
        "english": "**RMBench.**\nWe use the nine-task suite in Table 2, comprising\nfive $M(1)$ tasks and four $M(n)$ tasks. Under RMBench’s task\nmemory-complexity definition, $M(1)$ requires retaining one\ntask-relevant past observation to disambiguate the current state,\nwhereas $M(n)$ requires retaining multiple such observations\nfor optimal decision-making [9].\nThe demonstration corpus contains 50 trajectories per task.\nWe jointly train one policy across the nine tasks using\nepisode-level instructions.\nObservations include two static camera views and two wrist-camera\nviews, each resized to $224\\times 224$. The head and front views\nform the upper row of a $2\\times 2$ image grid, with the left and\nright wrist views below. The policy predicts 14-dimensional\nabsolute joint-position and gripper commands and receives a\n14-dimensional proprioceptive state. Actions and proprioception\nuse z-score normalization. In Table 2, ObsPick and BlocksRank\nabbreviate Observe and Pick Up and Blocks Ranking, respectively.",
        "chinese": "**RMBench。** 使用表 2 的九任务套件，其中五个 $M(1)$ 任务、四个 $M(n)$ 任务。按 RMBench 的任务记忆复杂度定义，$M(1)$ 需要保留一个与任务相关的先前观测来消除当前状态的歧义；$M(n)$ 则需要保留多个此类观测，才能作出最优决策 [9]。示范语料每个任务有 50 条轨迹。使用回合级指令，在九个任务上联合训练一个策略。观测包含两个固定相机和两个腕部相机视角，每个缩放至 $224\\times224$。头部和前方视角构成 $2\\times2$ 图像网格的上排，左右腕视角构成下排。策略预测十四维绝对关节位置及夹爪命令，接收十四维本体状态。动作与本体状态使用 z-score 归一化。表 2 的 ObsPick 和 BlocksRank 分别为 Observe and Pick Up 与 Blocks Ranking 的缩写。",
        "label": "A2.SS1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b193",
          "A2.SS1.p3.1"
        ]
      },
      {
        "id": "m2-wam-b194",
        "sectionId": "a2-ss1",
        "kind": "paragraph",
        "english": "**RoboTwin 2.0.**\nWe train a multi-task policy across all 50 tasks using a mixture\nof 50 Clean and 500 Randomized demonstrations per task, totaling\n2,500 and 25,000 trajectories, respectively. The same policy is\nevaluated separately in the Clean and Randomized settings.\nThe main camera image occupies the upper $256\\times 320$ region\nof the input, while two $128\\times 160$ wrist-camera images form\nthe lower row. The policy predicts 14-dimensional absolute\njoint-position and gripper commands and receives a 14-dimensional\nproprioceptive state. Both actions and proprioception use\nz-score normalization.",
        "chinese": "**RoboTwin 2.0。** 在全部 50 个任务上训练多任务策略，每任务混合 50 条 Clean 与 500 条 Randomized 示范，两类共 2,500 和 25,000 条轨迹。同一个策略分别在 Clean 和 Randomized 设置中评测。主相机图像占输入上方 $256\\times320$ 区域，两个 $128\\times160$ 腕部图像拼成下排。策略预测十四维绝对关节位置及夹爪命令，接收十四维本体状态。动作与本体状态均使用 z-score 归一化。",
        "label": "A2.SS1.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b194",
          "A2.SS1.p4.1"
        ]
      },
      {
        "id": "m2-wam-b195",
        "sectionId": "a2-ss1",
        "kind": "paragraph",
        "english": "**Evaluation.**\nThe main comparisons use 100 episodes per task, with the two\nRoboTwin 2.0 settings evaluated separately. Memory is reset at\neach episode boundary. Success is determined by the benchmark’s\ntask-specific evaluator. For MIKASA-Robo, an episode succeeds\nif its success condition is reached at any point during the\nrollout. The retrieval interventions use the matched-seed protocol\nin Appendix B.4.",
        "chinese": "**评测。** 主要比较每任务使用 100 个回合，RoboTwin 2.0 的两种设置分开评测。每个回合边界都重置记忆。是否成功由基准中的任务专属评估器判断。对 MIKASA-Robo，只要在执行过程中任一时刻达到成功条件，该回合就算成功。检索干预采用附录 B.4 的匹配种子协议。",
        "label": "A2.SS1.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b195",
          "A2.SS1.p5.1"
        ]
      }
    ]
  },
  {
    "id": "a2-ss2",
    "number": "·",
    "titleEn": "B.2 Real-World Tasks and Protocols",
    "titleZh": "B.2 真实任务与协议",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b196",
        "sectionId": "a2-ss2",
        "kind": "heading",
        "english": "B.2 Real-World Tasks and Protocols",
        "chinese": "B.2 真实任务与协议",
        "label": "A2.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b196",
          "A2.SS2"
        ]
      },
      {
        "id": "m2-wam-b197",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "We evaluate on Put Back Block, Shell Game, and Press Button using\nthe robot platform shown in Figure 3.\nFigure 9 illustrates the task\nprocedures with representative demonstration frames.",
        "chinese": "我们使用图 3 的机器人平台，在 Put Back Block、Shell Game 和 Press Button 上评估。图 9 通过代表性示范帧说明任务流程。",
        "label": "A2.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b197",
          "A2.SS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b198",
        "sectionId": "a2-ss2",
        "kind": "figure-caption",
        "english": "Figure 9: **Real-world task sequences.\nDemonstration frames progress from left to right.\n(a) Put Back Block: move the block to the center, then return it\nto its original location.\n(b) Shell Game: use the initial scene to identify and lift\nthe cup covering the block.\n(c) Press Button: press the first two buttons the indicated\nnumber of times, then press the completion button.\nFrames show task milestones at nonuniform intervals.**",
        "chinese": "图 9：**真实任务序列。示范帧从左向右推进。(a) Put Back Block：先将积木移到中央，再放回原位置。(b) Shell Game：根据初始场景识别并提起盖住积木的杯子。(c) Press Button：按标示次数按前两个按钮，再按完成按钮。画面展示任务关键阶段，帧间时间间隔不均匀。**",
        "label": "A2.F9 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b198",
          "A2.F9",
          "Figure 9",
          "图 9"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig9.png",
        "imageAlt": "M²-WAM · Figure 9"
      },
      {
        "id": "m2-wam-b199",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Platform and policy inputs.**\nOur platform consists of a 7-DoF Franka Research 3 arm, a\nmain-view RealSense D435i camera, and a wrist-mounted RealSense\nD405 camera. For M2-WAM, each RGB image is\ncenter-cropped to $640\\times 640$, resized to $224\\times 224$,\nand concatenated horizontally with the other view to form a\n$224\\times 448$ input. The eight-dimensional proprioceptive state\ncontains the end-effector position, quaternion orientation,\nand gripper width. Actions comprise end-effector translation\nincrements, relative rotations represented by quaternions,\nand a binary gripper command. Press Button uses a fixed closed gripper,\nso its policy predicts only the seven pose-increment components.\nWe apply min–max normalization to actions and proprioception.",
        "chinese": "**平台与策略输入。** 平台由七自由度 Franka Research 3 机械臂、主视角 RealSense D435i 和腕部 RealSense D405 相机组成。M²-WAM 对每幅 RGB 图像先中心裁剪至 $640\\times640$，再缩放至 $224\\times224$，两个视角水平拼成 $224\\times448$ 输入。八维本体状态包括末端位置、四元数姿态和夹爪宽度。动作包括末端平移增量、以四元数表示的相对旋转，以及二值夹爪命令。Press Button 中夹爪始终闭合，因此策略只预测七维位姿增量。动作和本体状态采用 min–max 归一化。",
        "label": "A2.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b199",
          "A2.SS2.p2.1"
        ]
      },
      {
        "id": "m2-wam-b200",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Demonstrations and training.**\nWe collected 50 demonstration trajectories per task using an\nOmega.7 teleoperation device, shown in\nFigure 10, and trained a separate\nM2-WAM policy for each task for up to 20,000\noptimization steps. Optimization and memory hyperparameters\nare listed in Appendix A.1.",
        "chinese": "**示范与训练。** 每任务用图 10 的 Omega.7 遥操作设备采集 50 条示范，分别训练一个 M²-WAM 策略，最多 20,000 次优化。优化与记忆超参数列于附录 A.1。",
        "label": "A2.SS2.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b200",
          "A2.SS2.p3.1"
        ]
      },
      {
        "id": "m2-wam-b201",
        "sectionId": "a2-ss2",
        "kind": "figure-caption",
        "english": "Figure 10: Omega.7 teleoperation device used to collect real-world\ndemonstrations.",
        "chinese": "图 10：采集真实示范使用的 Omega.7 遥操作设备。",
        "label": "A2.F10 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b201",
          "A2.F10",
          "Figure 10",
          "图 10"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig10.png",
        "imageAlt": "M²-WAM · Figure 10"
      },
      {
        "id": "m2-wam-b202",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Put Back Block.**\nThe robot moves a block to the center of the workspace and then\nreturns it to its original location. It must remember the initial\nplacement and track whether the intermediate move is complete.\nSuccess requires completing both stages in order.",
        "chinese": "**Put Back Block。** 机器人先把积木移到工作区中央，再放回原位置。它必须记住初始放置位置，并跟踪中间移动是否已完成。按顺序完成两个阶段才算成功。",
        "label": "A2.SS2.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b202",
          "A2.SS2.p4.1"
        ]
      },
      {
        "id": "m2-wam-b203",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Shell Game.**\nEach trial begins with a five-frame observation phase, during\nwhich the robot waits while receiving the initial scene observations.\nThe program then pauses while a human operator covers the block\nwith a cup. After the program resumes, the robot combines\nits memory of the initial scene with the current observation\nto identify and lift the cup covering the block.\nA trial succeeds when the robot lifts the correct cup.",
        "chinese": "**Shell Game。** 每次试验先进行五帧观测，机器人等待并接收初始场景。随后程序暂停，由人工操作员用杯子盖住积木。程序恢复后，机器人结合初始场景记忆和当前观测，识别并提起盖住积木的杯子。提起正确杯子即算成功。",
        "label": "A2.SS2.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b203",
          "A2.SS2.p5.1"
        ]
      },
      {
        "id": "m2-wam-b204",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Press Button.**\nThe scene contains three buttons, with a number displayed in\nfront of each of the first two. The robot tracks its completed\npresses and must match both indicated counts before pressing\nthe third button to signal completion. A trial succeeds when\nboth counts are correct and the completion button is pressed last.",
        "chinese": "**Press Button。** 场景包含三个按钮，前两个按钮前分别显示一个数字。机器人跟踪已完成的按压次数，必须分别满足两个数字要求，再按第三个按钮表示完成。两项计数都正确且最后按下完成按钮，才算成功。",
        "label": "A2.SS2.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b204",
          "A2.SS2.p6.1"
        ]
      },
      {
        "id": "m2-wam-b205",
        "sectionId": "a2-ss2",
        "kind": "paragraph",
        "english": "**Deployment and evaluation.**\nInference runs on a single NVIDIA RTX 3090 GPU, with control\ncommands issued at 15 Hz. M2-WAM predicts\naction chunks of length $H=32$ and executes the first 16 commands before\nreplanning from the latest observation. Both M2-WAM\nand Fast-WAM use precomputed text embeddings without loading\nthe text encoder during inference. We reset memory at the start\nof each trial and evaluate each policy over 50 consecutive\ntrials per task. Trials exceeding 1,000 control steps are\ncounted as failures due to timeout.",
        "chinese": "**部署与评测。** 推理运行于单张 NVIDIA RTX 3090，控制命令以 15 Hz 发送。M²-WAM 预测长度 $H=32$ 的动作块，执行前 16 个命令后，依据最新观测重新规划。M²-WAM 和 Fast-WAM 都使用预先计算的文本嵌入，推理时不加载文本编码器。每次试验开始时重置记忆，每策略、每任务连续评估 50 次。超过 1,000 个控制步的试验按超时失败计。",
        "label": "A2.SS2.p7.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b205",
          "A2.SS2.p7.1"
        ]
      }
    ]
  },
  {
    "id": "a2-ss3",
    "number": "·",
    "titleEn": "B.3 Memory Variant Configurations",
    "titleZh": "B.3 记忆变体配置",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b206",
        "sectionId": "a2-ss3",
        "kind": "heading",
        "english": "B.3 Memory Variant Configurations",
        "chinese": "B.3 记忆变体配置",
        "label": "A2.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b206",
          "A2.SS3"
        ]
      },
      {
        "id": "m2-wam-b207",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "We train the five variants in Table 1 and\nTable 2 separately, using the same training data\nand optimization budget as the full model. All retain the\npermanent visual anchor, current-observation conditioning, and\nbenchmark-specific action horizon and memory sampling stride.\nEach variant uses its memory configuration during both training\nand evaluation.",
        "chinese": "表 1 和表 2 的五种变体分别训练，训练数据和优化预算与完整模型一致。全部保留永久视觉锚点、当前观测条件，以及基准专属的动作时域与记忆采样步长。每种变体在训练和评估中使用相同的自身记忆配置。",
        "label": "A2.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b207",
          "A2.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b208",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "**w/o-LTM.**\nWe remove both associative states and their writers and readers,\nwhile retaining the visual and interaction FIFOs, each with\ncapacity $N$. MoT attention reads visual history, and interaction\ncross-attention reads encoded executed prefixes.\nEvicted entries are discarded without consolidation.",
        "chinese": "**w/o-LTM。** 删除两种关联状态及其写入器、读取器，保留容量均为 $N$ 的视觉和交互 FIFO。MoT 注意力读取视觉历史，交互交叉注意力读取编码后的执行前缀。被移出条目直接丢弃，不整合。",
        "label": "A2.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b208",
          "A2.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b209",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "**w/o-STM.**\nWe remove both FIFOs while retaining the visual and interaction\nassociative states. Each sampled\nobservation is written directly into visual LTM before action\ndenoising, while its executed prefix is encoded and written into\ninteraction LTM after execution. The LTM readers remain,\nwhile interaction STM cross-attention is removed. Apart from the\nvisual anchor, history is retained only in the associative states.",
        "chinese": "**w/o-STM。** 删除两个 FIFO，保留视觉与交互关联状态。每个采样观测在动作去噪前直接写入视觉长期记忆，其执行前缀在执行后编码并写入交互长期记忆。保留长期记忆读取器，删除交互短期记忆交叉注意力。除视觉锚点外，历史只保留在关联状态中。",
        "label": "A2.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b209",
          "A2.SS3.p3.1"
        ]
      },
      {
        "id": "m2-wam-b210",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "**Full-history memory.**\nWe retain all sampled visual KV entries and executed\nprefixes from the episode, without eviction or LTM consolidation.\nAction queries read the accumulated visual history through MoT\nattention and the encoded prefixes through interaction\ncross-attention. Storage and\nretrieval costs consequently grow with episode length, as analyzed\nin Appendix A.4.",
        "chinese": "**Full-history memory。** 保留回合内全部采样视觉 KV 和执行前缀，不移出，也不整合进长期记忆。动作查询通过 MoT 注意力读取累积视觉历史，通过交互交叉注意力读取编码前缀。因此，存储和检索成本随回合长度增长，分析见附录 A.4。",
        "label": "A2.SS3.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b210",
          "A2.SS3.p4.1"
        ]
      },
      {
        "id": "m2-wam-b211",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "**w/o modality separation.**\nWe retain the STM–LTM hierarchy but use a shared memory pathway\nfor both modalities. The prefix encoder produces $P$ interaction\ntokens, which receive learned within-prefix position embeddings\nand layer-specific projections into visual KV space. The projected\ninteraction keys and values are concatenated with their visual\ncounterparts from the paired observation to form one FIFO entry.\nEntries are committed after prefix execution and evicted as a unit.\nOn eviction, visual tokens followed by interaction tokens update\nthe same per-layer associative state. Retrieval uses the visual\nSTM and LTM pathways, without separate interaction readers.\nThe FIFO retains a capacity of $N$, and\nrelative-age embeddings are shared by the tokens within each entry.",
        "chinese": "**w/o modality separation。** 保留短期—长期层次，但两个模态使用共享记忆路径。前缀编码器产生 $P$ 个交互 token，加入可学习的前缀内部位置嵌入，再通过逐层投影映射到视觉 KV 空间。投影后的交互键和值与配对观测的视觉键和值拼接，形成一个 FIFO 条目。条目在前缀执行后提交，并作为整体移出。移出时，先视觉 token、后交互 token，依次更新同一个逐层关联状态。检索采用视觉短期与长期路径，不设独立交互读取器。FIFO 容量仍为 $N$，同一条目内所有 token 共享相对年龄嵌入。",
        "label": "A2.SS3.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b211",
          "A2.SS3.p5.1"
        ]
      },
      {
        "id": "m2-wam-b212",
        "sectionId": "a2-ss3",
        "kind": "paragraph",
        "english": "**w/o-interaction memory.**\nWe remove the executed-prefix encoder, interaction FIFO and LTM,\nand their readers. The visual anchor, visual FIFO, and visual LTM\nremain unchanged.",
        "chinese": "**w/o-interaction memory。** 删除执行前缀编码器、交互 FIFO、交互长期记忆及其读取器。视觉锚点、视觉 FIFO 和视觉长期记忆不变。",
        "label": "A2.SS3.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b212",
          "A2.SS3.p6.1"
        ]
      }
    ]
  },
  {
    "id": "a2-ss4",
    "number": "·",
    "titleEn": "B.4 Memory Retrieval Intervention Protocol",
    "titleZh": "B.4 记忆检索干预协议",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b213",
        "sectionId": "a2-ss4",
        "kind": "heading",
        "english": "B.4 Memory Retrieval Intervention Protocol",
        "chinese": "B.4 记忆检索干预协议",
        "label": "A2.SS4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b213",
          "A2.SS4"
        ]
      },
      {
        "id": "m2-wam-b214",
        "sectionId": "a2-ss4",
        "kind": "paragraph",
        "english": "We assess the effect of memory retrieval using a fixed checkpoint\non ShellGameTouch, InterceptMedium, and RememberColor3/5/9.\nFor each task, all four retrieval conditions use the same\n30 environment seeds, yielding 30 rollouts per condition.\nFigure 6 reports their\nsuccess rates.",
        "chinese": "我们固定检查点，在 ShellGameTouch、InterceptMedium 和 RememberColor3/5/9 上评估记忆检索的影响。每个任务的四种检索条件都采用相同的 30 个环境种子，因此每种条件运行 30 个回合。图 6 报告成功率。",
        "label": "A2.SS4.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b214",
          "A2.SS4.p1.1"
        ]
      },
      {
        "id": "m2-wam-b215",
        "sectionId": "a2-ss4",
        "kind": "paragraph",
        "english": "**Retrieval conditions.**\n*Full retrieval* enables both STM and LTM retrieval.\n*STM read off* disables retrieval from the visual and\ninteraction FIFOs while retaining both LTM readers.\n*LTM read off* disables both associative-state readouts\nwhile retaining retrieval from the two FIFOs.\n*Both reads off* combines these interventions.\nAll four conditions retain current-observation conditioning\nand access to the permanent initial visual anchor.",
        "chinese": "**检索条件。** *Full retrieval* 同时启用短期和长期检索。*STM read off* 关闭视觉、交互 FIFO 的检索，保留两个长期读取器。*LTM read off* 关闭两个关联状态的读出，保留两个 FIFO 的检索。*Both reads off* 同时实施上述两种干预。四种条件均保留当前观测条件及永久初始视觉锚点。",
        "label": "A2.SS4.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b215",
          "A2.SS4.p2.1"
        ]
      },
      {
        "id": "m2-wam-b216",
        "sectionId": "a2-ss4",
        "kind": "paragraph",
        "english": "The selected retrieval condition remains active throughout each\nepisode, across all denoising iterations and relevant layers.\nFIFO storage, eviction, and LTM updates proceed normally;\nonly retrieval is masked.",
        "chinese": "选定的检索条件贯穿整个回合，作用于所有去噪迭代及相关层。FIFO 存储、移出和长期更新照常进行，只屏蔽检索。",
        "label": "A2.SS4.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b216",
          "A2.SS4.p3.1"
        ]
      },
      {
        "id": "m2-wam-b217",
        "sectionId": "a2-ss4",
        "kind": "paragraph",
        "english": "**Paired evaluation.**\nWe reset memory at each episode boundary and use the same task\nsuccess criteria as in Appendix B.1.\nMatching seeds controls the initial task conditions, while\nclosed-loop actions and subsequent observations may diverge\nacross retrieval conditions.",
        "chinese": "**配对评测。** 每回合边界重置记忆，成功标准与附录 B.1 相同。匹配种子控制初始任务条件，但不同检索条件下的闭环动作和后续观测仍可能分化。",
        "label": "A2.SS4.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b217",
          "A2.SS4.p4.1"
        ]
      }
    ]
  },
  {
    "id": "a3",
    "number": "·",
    "titleEn": "Appendix C Additional Memory Design Analyses",
    "titleZh": "附录 C 额外记忆设计分析",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b218",
        "sectionId": "a3",
        "kind": "heading",
        "english": "Appendix C Additional Memory Design Analyses",
        "chinese": "附录 C 额外记忆设计分析",
        "label": "A3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b218",
          "A3"
        ]
      },
      {
        "id": "m2-wam-b219",
        "sectionId": "a3",
        "kind": "paragraph",
        "english": "We examine sensitivity to FIFO capacity, memory use without a\npermanent visual anchor, and the effects of erase and decay\ngranularity.",
        "chinese": "我们检验模型对 FIFO 容量的敏感性、不保留永久视觉锚点时的记忆使用，以及擦除和衰减粒度的影响。",
        "label": "A3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b219",
          "A3.p1.1"
        ]
      }
    ]
  },
  {
    "id": "a3-ss1",
    "number": "·",
    "titleEn": "C.1 Sensitivity to FIFO Length",
    "titleZh": "C.1 对 FIFO 长度的敏感性",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b220",
        "sectionId": "a3-ss1",
        "kind": "heading",
        "english": "C.1 Sensitivity to FIFO Length",
        "chinese": "C.1 对 FIFO 长度的敏感性",
        "label": "A3.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b220",
          "A3.SS1"
        ]
      },
      {
        "id": "m2-wam-b221",
        "sectionId": "a3-ss1",
        "kind": "paragraph",
        "english": "We examine sensitivity to visual FIFO capacity at inference\nusing a fixed checkpoint trained with $N=4$.\nWe evaluate $N\\in\\{0,1,2,8,16\\}$ over 100 episodes per task\non the five MIKASA-Robo tasks, retaining visual LTM and the\npermanent initial anchor throughout.\nTable 8 reports task success rates.",
        "chinese": "我们固定一个以 $N=4$ 训练的检查点，检验推理时对视觉 FIFO 容量的敏感性。在五个 MIKASA-Robo 任务上，分别以 $N\\in\\{0,1,2,8,16\\}$ 评估，每任务 100 回合，始终保留视觉长期记忆和永久初始锚点。表 8 报告成功率。",
        "label": "A3.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b221",
          "A3.SS1.p1.1"
        ]
      },
      {
        "id": "m2-wam-b222",
        "sectionId": "a3-ss1",
        "kind": "table",
        "english": "Table 8: **Success rates (%) across visual FIFO capacities.\nShell and Intercept denote ShellGameTouch and InterceptMedium;\nRC3/5/9 follow Table 1.\n$\\dagger$ denotes an earlier evaluation of the same checkpoint,\nincluded for reference and not rerun in this sweep.**\n\n| $N$ | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 97 | 51 | 70 | 50 | 35 | 60.6 |\n| 1 | 94 | 63 | 72 | 51 | 38 | 63.6 |\n| 2 | 93 | 80 | 74 | 51 | 39 | 67.4 |\n| 4*†* | 98 | 91 | 81 | 63 | 61 | 78.8 |\n| 8 | 91 | 73 | 74 | 51 | 39 | 65.6 |\n| 16 | 91 | 74 | 74 | 51 | 39 | 65.8 |",
        "chinese": "表 8：**不同视觉 FIFO 容量下的成功率（%）。Shell、Intercept 分别为 ShellGameTouch、InterceptMedium；RC3/5/9 与表 1 相同。$\\dagger$ 表示同一检查点先前评测的结果，仅供参考，本次扫描没有重新运行该设置。**\n\n| $N$ | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 97 | 51 | 70 | 50 | 35 | 60.6 |\n| 1 | 94 | 63 | 72 | 51 | 38 | 63.6 |\n| 2 | 93 | 80 | 74 | 51 | 39 | 67.4 |\n| 4*†* | 98 | 91 | 81 | 63 | 61 | 78.8 |\n| 8 | 91 | 73 | 74 | 51 | 39 | 65.6 |\n| 16 | 91 | 74 | 74 | 51 | 39 | 65.8 |",
        "label": "A3.T8 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b222",
          "A3.T8",
          "Table 8",
          "表 8"
        ]
      },
      {
        "id": "m2-wam-b223",
        "sectionId": "a3-ss1",
        "kind": "paragraph",
        "english": "Sensitivity to FIFO capacity varies across tasks.\nInterceptMedium benefits substantially from recent visual context,\nwith success increasing from 51% at $N=0$ to 80% at $N=2$.\nShellGameTouch remains above 90% across all evaluated capacities,\nwhile RememberColor3/5/9 show smaller changes across the newly\nevaluated settings. These differences suggest that tasks vary in\ntheir reliance on the amount of recent history retained for direct\nretrieval. FIFO capacity can therefore be selected according to\ntask requirements and the available memory budget.",
        "chinese": "不同任务对 FIFO 容量的敏感性不同。InterceptMedium 明显受益于近期视觉上下文：成功率由 $N=0$ 的 51% 升至 $N=2$ 的 80%。ShellGameTouch 在所有评估容量下均高于 90%，而 RememberColor3/5/9 在新评估设置之间变化较小。这些差异说明，各任务对可直接检索的近期历史数量依赖不同。因此可按任务需求和可用记忆预算选择 FIFO 容量。",
        "label": "A3.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b223",
          "A3.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b224",
        "sectionId": "a3-ss1",
        "kind": "figure-caption",
        "english": "Figure 11: **Memory-bank storage under different FIFO capacities.\nStorage is measured in MiB as historical entries accumulate.\nLarger capacities yield higher storage plateaus.**",
        "chinese": "图 11：**不同 FIFO 容量下的记忆库存储。横向累积历史条目，存储以 MiB 计。容量越大，存储平台越高。**",
        "label": "A3.F11 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b224",
          "A3.F11",
          "Figure 11",
          "图 11"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig11.svg",
        "imageAlt": "M²-WAM · Figure 11"
      },
      {
        "id": "m2-wam-b225",
        "sectionId": "a3-ss1",
        "kind": "paragraph",
        "english": "Figure 11 shows that larger FIFOs increase\nmemory-bank storage, while each fixed capacity reaches a plateau\nas history accumulates. Once the FIFO is full, evicted entries\nare consolidated into fixed-size associative states.\nIncreasing capacity therefore raises the storage budget for\nrecent observations while preserving bounded storage over\nlonger histories.",
        "chinese": "图 11 表明，更大的 FIFO 增加记忆库存储，但每个固定容量的存储量都会随历史累积最终进入平台。FIFO 满后，被移出条目整合进固定大小关联状态。因此，提高容量会增加近期观测的存储预算，但在更长历史下仍保持存储有界。",
        "label": "A3.SS1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b225",
          "A3.SS1.p3.1",
          "Figure 11",
          "图 11"
        ]
      }
    ]
  },
  {
    "id": "a3-ss2",
    "number": "·",
    "titleEn": "C.2 Effect of the Visual Anchor",
    "titleZh": "C.2 视觉锚点的影响",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b226",
        "sectionId": "a3-ss2",
        "kind": "heading",
        "english": "C.2 Effect of the Visual Anchor",
        "chinese": "C.2 视觉锚点的影响",
        "label": "A3.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b226",
          "A3.SS2"
        ]
      },
      {
        "id": "m2-wam-b227",
        "sectionId": "a3-ss2",
        "kind": "paragraph",
        "english": "The permanent visual anchor gives the policy direct access to the\ninitial observation. To examine memory use without this permanent access, we train\nand evaluate a variant without the anchor on the five MIKASA-Robo\ntasks, while retaining the STM–LTM hierarchy.\nTable 9 compares this variant with the full\nM2-WAM model from Table 1.",
        "chinese": "永久视觉锚点让策略可以直接访问初始观测。为了检验失去这种永久访问时如何使用记忆，我们在五个 MIKASA-Robo 任务上训练、评估一个无锚点变体，保留短期—长期层次。表 9 将它与表 1 的完整 M²-WAM 比较。",
        "label": "A3.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b227",
          "A3.SS2.p1.1"
        ]
      },
      {
        "id": "m2-wam-b228",
        "sectionId": "a3-ss2",
        "kind": "table",
        "english": "Table 9: **Effect of the visual anchor on MIKASA-Robo success rates (%).\nThe w/o-anchor variant omits the anchor during training and evaluation.\nTask abbreviations follow Table 8.**\n\n| Method | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |\n| --- | --- | --- | --- | --- | --- | --- |\n| M2-WAM | **98** | **91** | 81 | **63** | **61** | **78.8** |\n| w/o-anchor | 93 | 77 | **83** | 61 | **61** | 75.0 |",
        "chinese": "表 9：**视觉锚点对 MIKASA-Robo 成功率（%）的影响。无锚点变体在训练和评估时均不使用锚点。任务缩写与表 8 相同。**\n\n| 方法 | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |\n| --- | --- | --- | --- | --- | --- | --- |\n| M2-WAM | **98** | **91** | 81 | **63** | **61** | **78.8** |\n| 无锚点 | 93 | 77 | **83** | 61 | **61** | 75.0 |",
        "label": "A3.T9 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b228",
          "A3.T9",
          "Table 9",
          "表 9"
        ]
      },
      {
        "id": "m2-wam-b229",
        "sectionId": "a3-ss2",
        "kind": "paragraph",
        "english": "Removing the anchor reduces average success only modestly, from\n78.8% to 75.0%. This 3.8-point drop is substantially smaller\nthan the 15.4-point drop for w/o-LTM in Table 1,\nwhich achieves 63.4% with the anchor retained.\nThe policy thus retains most of its performance without a\npermanent visual anchor, supporting LTM’s role in\npreserving earlier information beyond the STM window.",
        "chinese": "移除锚点仅使平均成功率从 78.8% 降至 75.0%。这 3.8 个百分点的下降远小于表 1 中 w/o-LTM 的 15.4 个百分点；后者保留锚点，成功率为 63.4%。因此，即使没有永久视觉锚点，策略仍保留大部分性能，支持长期记忆能保留短期窗口之外早期信息的解释。",
        "label": "A3.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b229",
          "A3.SS2.p2.1"
        ]
      }
    ]
  },
  {
    "id": "a3-ss3",
    "number": "·",
    "titleEn": "C.3 Effect of Erase Granularity",
    "titleZh": "C.3 擦除粒度的影响",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b230",
        "sectionId": "a3-ss3",
        "kind": "heading",
        "english": "C.3 Effect of Erase Granularity",
        "chinese": "C.3 擦除粒度的影响",
        "label": "A3.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b230",
          "A3.SS3"
        ]
      },
      {
        "id": "m2-wam-b231",
        "sectionId": "a3-ss3",
        "kind": "paragraph",
        "english": "During training, we observe numerical instability when using\nchannel-wise erasure in visual memory, motivating our use of\none erase scalar per token and head.\nIn an RMBench training run, the total, video, and action losses\nfirst become non-finite at logged step 2,320 and remain non-finite\nthrough the final record at step 7,640, as shown in\nFigure 12(a).",
        "chinese": "训练中，视觉记忆采用逐通道擦除会出现数值不稳定，因此我们改用每个 token、每个头一个擦除标量。某次 RMBench 训练中，总损失、视频损失和动作损失在记录步 2,320 首次变为非有限值，并一直持续到最后的 7,640 步记录，如图 12(a) 所示。",
        "label": "A3.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b231",
          "A3.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b232",
        "sectionId": "a3-ss3",
        "kind": "figure-caption",
        "english": "Figure 12: **Training instability and the effect of erase granularity.\n(a) RMBench training losses with channel-wise erasure;\nshading marks the interval with non-finite losses.\n(b) Maximum absolute state entries during cyclic replay\nof the same input sequence under the two erase rules.\nChannel-wise erasure produces sustained state growth,\nwhereas scalar erasure suppresses this amplification.**",
        "chinese": "图 12：**训练不稳定及擦除粒度的影响。(a) 使用逐通道擦除的 RMBench 训练损失，阴影标出损失非有限的区间。(b) 在两种擦除规则下循环重放同一输入序列时，状态元素绝对值的最大值。逐通道擦除引起持续状态增长，标量擦除则抑制这种放大。**",
        "label": "A3.F12 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b232",
          "A3.F12",
          "Figure 12",
          "图 12"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig12.svg",
        "imageAlt": "M²-WAM · Figure 12"
      },
      {
        "id": "m2-wam-b233",
        "sectionId": "a3-ss3",
        "kind": "paragraph",
        "english": "To understand the failure mechanism, consider the erase operator\nfor a normalized key $\\mathbf{k}_{e,j}$ and a channel-wise gate\n$\\boldsymbol{\\beta}^{\\mathrm{ch}}_{e,j}\\in(0,1)^{d_{k}}$:",
        "chinese": "为理解失败机制，考虑归一化键 $\\mathbf k_{e,j}$ 和逐通道门 $\\boldsymbol\\beta^{\\mathrm{ch}}_{e,j}\\in(0,1)^{d_k}$ 所对应的擦除算子：",
        "label": "A3.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b233",
          "A3.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b234",
        "sectionId": "a3-ss3",
        "kind": "equation",
        "english": "$$\n\\mathbf{E}^{\\mathrm{ch}}_{e,j}=\\mathbf{I}-\\mathbf{k}_{e,j}(\\boldsymbol{\\beta}^{\\mathrm{ch}}_{e,j}\\odot\\mathbf{k}_{e,j})^{\\top}.\n$$\n(13)",
        "chinese": "$$\n\\mathbf{E}^{\\mathrm{ch}}_{e,j}=\\mathbf{I}-\\mathbf{k}_{e,j}(\\boldsymbol{\\beta}^{\\mathrm{ch}}_{e,j}\\odot\\mathbf{k}_{e,j})^{\\top}.\n$$\n(13)",
        "label": "A3.E13 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b234",
          "A3.E13",
          "Eq. 13",
          "公式 13"
        ]
      },
      {
        "id": "m2-wam-b235",
        "sectionId": "a3-ss3",
        "kind": "paragraph",
        "english": "Unlike the scalar erase operator in Appendix A.3,\nthis matrix is generally asymmetric and can amplify the state.\nThis distinction matters for image sequences: temporal decay is\napplied once per observation, while successive spatial-token\nupdates can accumulate amplification within that observation.",
        "chinese": "与附录 A.3 的标量擦除算子不同，这个矩阵通常不对称，可能放大状态。对图像序列，这一区别很重要：时间衰减每次观测只施加一次，而连续空间 token 更新可能在同一观测内部累积放大效应。",
        "label": "A3.SS3.p2.2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b235",
          "A3.SS3.p2.2"
        ]
      },
      {
        "id": "m2-wam-b236",
        "sectionId": "a3-ss3",
        "kind": "paragraph",
        "english": "To diagnose this training instability, Figure 12(b)\ncompares the two erase rules using a trained memory writer.\nThe same input sequence is replayed cyclically without resetting\nthe state.\nWe replace each channel-wise erase gate with its\nper-token, per-head channel mean, keeping keys, values, decay,\nand write gates unchanged.\nWith channel-wise erasure, the maximum absolute state entry grows\nsteadily to approximately $10^{57}$ after 256 frames.\nScalar erasure instead keeps the state magnitude at a much smaller\nscale, with the maximum absolute entry remaining below 56 even\nwhen replay is extended to 1,024 frames.\nThis comparison shows that scalar erasure suppresses state\namplification in the replay, supporting its use to address the\nnumerical instability observed during training while retaining\nchannel-wise writing.",
        "chinese": "为诊断训练不稳定，图 12(b) 使用训练过的写入器比较两种擦除规则。循环重放相同输入序列，期间不重置状态。将每个逐通道擦除门替换为该 token、该头的通道均值，保持键、值、衰减和写入门不变。逐通道擦除下，最大绝对状态元素持续增长，256 帧后约达 $10^{57}$。标量擦除则使状态维持在小得多的尺度，即使重放延长到 1,024 帧，最大绝对元素仍低于 56。比较表明，标量擦除抑制了重放中的状态放大，支持在保留逐通道写入的同时，用它解决训练中观察到的数值不稳定。",
        "label": "A3.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b236",
          "A3.SS3.p3.1"
        ]
      }
    ]
  },
  {
    "id": "a3-ss4",
    "number": "·",
    "titleEn": "C.4 Effect of Decay Granularity",
    "titleZh": "C.4 衰减粒度的影响",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b237",
        "sectionId": "a3-ss4",
        "kind": "heading",
        "english": "C.4 Effect of Decay Granularity",
        "chinese": "C.4 衰减粒度的影响",
        "label": "A3.SS4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b237",
          "A3.SS4"
        ]
      },
      {
        "id": "m2-wam-b238",
        "sectionId": "a3-ss4",
        "kind": "paragraph",
        "english": "We compare applying temporal decay at every spatial token with\nour entry-level decay, which applies it once per visual entry.\nThe per-token variant is evaluated after 30,000 training steps\non the five MIKASA-Robo tasks.\nTable 10 compares its success rates\nwith the entry-level results from Table 1.",
        "chinese": "我们比较每个空间 token 都施加时间衰减，与每个视觉条目只衰减一次的条目级规则。逐 token 变体训练 30,000 步后，在五个 MIKASA-Robo 任务上评估。表 10 将其成功率与表 1 的条目级结果比较。",
        "label": "A3.SS4.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b238",
          "A3.SS4.p1.1"
        ]
      },
      {
        "id": "m2-wam-b239",
        "sectionId": "a3-ss4",
        "kind": "table",
        "english": "Table 10: **Effect of decay granularity on MIKASA-Robo success rates (%).\nEntry-level decay is used in M2-WAM.\nTask abbreviations follow Table 8.**\n\n| Decay | Shell | Intercept | RC3 | RC5 | RC9 | Avg. |\n| --- | --- | --- | --- | --- | --- | --- |\n| Entry-level | **98** | **91** | **81** | **63** | **61** | **78.8** |\n| Per-token | 97 | 89 | 62 | 60 | 57 | 73.0 |",
        "chinese": "表 10：**衰减粒度对 MIKASA-Robo 成功率（%）的影响。M²-WAM 采用条目级衰减。任务缩写与表 8 相同。**\n\n| 衰减 | Shell | Intercept | RC3 | RC5 | RC9 | 平均 |\n| --- | --- | --- | --- | --- | --- | --- |\n| 条目级 | **98** | **91** | **81** | **63** | **61** | **78.8** |\n| 逐 token | 97 | 89 | 62 | 60 | 57 | 73.0 |",
        "label": "A3.T10 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b239",
          "A3.T10",
          "Table 10",
          "表 10"
        ]
      },
      {
        "id": "m2-wam-b240",
        "sectionId": "a3-ss4",
        "kind": "paragraph",
        "english": "Entry-level decay achieves higher success on all five tasks,\nimproving average success from 73.0% to 78.8%.\nThe largest gain is 19 percentage points on RememberColor3,\ncompared with one and two points on ShellGameTouch and\nInterceptMedium, respectively.\nSpatial tokens within one observation share a timestamp, yet\nper-token decay repeatedly attenuates the state as these tokens\nare processed. Our entry-level rule instead applies decay once\naccording to the elapsed source time, independently of the number\nof spatial tokens, as detailed in Appendix A.3.\nThese results support separating temporal decay from within-frame\nspatial-token updates when adapting gated delta updates to image sequences.",
        "chinese": "条目级衰减在五个任务上均更好，平均成功率从 73.0% 提高到 78.8%。RememberColor3 的提升最大，为 19 个百分点；ShellGameTouch 和 InterceptMedium 分别为 1、2 个百分点。同一观测的空间 token 共享时间戳，但逐 token 衰减在处理它们时会反复削弱状态。附录 A.3 所述的条目级规则只按经过的源时间衰减一次，不受空间 token 数影响。这些结果支持在将门控增量更新用于图像序列时，将时间衰减与帧内空间 token 更新分开。",
        "label": "A3.SS4.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b240",
          "A3.SS4.p2.1"
        ]
      },
      {
        "id": "m2-wam-b241",
        "sectionId": "a3-ss4",
        "kind": "figure-caption",
        "english": "Figure 13: **Qualitative effects of disabling memory retrieval.\nEach pair uses the same checkpoint and environment seed.\n(a) In RememberColor3, the robot reaches the red target\nwith full retrieval,\nwhereas disabling visual memory and anchor reads leads the robot\ntoward a green distractor.\n(b) In Put Back Block, disabling visual and interaction memory\nreads, including the anchor, leaves the robot holding the block\nwithout completing the task.**",
        "chinese": "图 13：**关闭记忆检索的定性影响。每一对使用相同检查点和环境种子。(a) RememberColor3 中，完整检索让机器人到达红色目标；关闭视觉记忆和锚点读取后，机器人朝绿色干扰物移动。(b) Put Back Block 中，关闭包括锚点在内的视觉和交互记忆读取后，机器人一直拿着积木，未能完成任务。**",
        "label": "A3.F13 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b241",
          "A3.F13",
          "Figure 13",
          "图 13"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig13.png",
        "imageAlt": "M²-WAM · Figure 13"
      }
    ]
  },
  {
    "id": "a4",
    "number": "·",
    "titleEn": "Appendix D Qualitative Analysis and Failure Cases",
    "titleZh": "附录 D 定性分析与失败案例",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b242",
        "sectionId": "a4",
        "kind": "heading",
        "english": "Appendix D Qualitative Analysis and Failure Cases",
        "chinese": "附录 D 定性分析与失败案例",
        "label": "A4 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b242",
          "A4"
        ]
      },
      {
        "id": "m2-wam-b243",
        "sectionId": "a4",
        "kind": "paragraph",
        "english": "This section examines how memory retrieval affects decisions,\ncompares real-world trajectories with Fast-WAM, and analyzes\nsimulation and real-world failures.",
        "chinese": "本节检验记忆检索如何影响决策，比较与 Fast-WAM 的真实执行轨迹，并分析仿真及真实失败。",
        "label": "A4.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b243",
          "A4.p1.1"
        ]
      },
      {
        "id": "m2-wam-b244",
        "sectionId": "a4",
        "kind": "figure-caption",
        "english": "Figure 14: **Effect of stored history with current inputs fixed.\nIn Put Back Block, the two rows use memory snapshots from before\nsteps 304 and 272, respectively, while sharing the current inputs\nand simulation state at step 304. The first column shows the\nmost recent observation stored in each snapshot. The remaining\ncolumns show the shared starting state and the states after\n8 and 16 executed actions. With all readers enabled, changing\nthe stored history produces different subsequent movements.**",
        "chinese": "图 14：**固定当前输入时，已存历史的影响。Put Back Block 中，两行分别采用第 304 步前和第 272 步前的记忆快照，但共享第 304 步的当前输入与仿真状态。第一列展示各快照中最新存储的观测。其余列展示共同初始状态，以及执行 8、16 个动作后的状态。在所有读取器启用的情况下，仅改变已存历史就会产生不同的后续运动。**",
        "label": "A4.F14 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b244",
          "A4.F14",
          "Figure 14",
          "图 14"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig14.png",
        "imageAlt": "M²-WAM · Figure 14"
      }
    ]
  },
  {
    "id": "a4-ss1",
    "number": "·",
    "titleEn": "D.1 Memory Retrieval Intervention Cases",
    "titleZh": "D.1 记忆检索干预案例",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b245",
        "sectionId": "a4-ss1",
        "kind": "heading",
        "english": "D.1 Memory Retrieval Intervention Cases",
        "chinese": "D.1 记忆检索干预案例",
        "label": "A4.SS1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b245",
          "A4.SS1"
        ]
      },
      {
        "id": "m2-wam-b246",
        "sectionId": "a4-ss1",
        "kind": "paragraph",
        "english": "Figure 13 compares rollouts with memory\nretrieval enabled or disabled, using the same checkpoint and\nenvironment seed for each pair. Current observations remain\navailable, and memory writes proceed normally. The RememberColor3\ncase uses visual memory, while the Put Back Block case uses both\nvisual and interaction memories. In both cases, memory is queried\nby action features.",
        "chinese": "图 13 比较启用与关闭记忆检索的执行，每对采用相同检查点和环境种子。当前观测始终可用，记忆写入正常进行。RememberColor3 案例使用视觉记忆，Put Back Block 同时使用视觉与交互记忆。两种案例均由动作特征查询记忆。",
        "label": "A4.SS1.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b246",
          "A4.SS1.p1.1",
          "Figure 13",
          "图 13"
        ]
      },
      {
        "id": "m2-wam-b247",
        "sectionId": "a4-ss1",
        "kind": "paragraph",
        "english": "In RememberColor3, retrieval enables the policy to reach the\ninitially indicated red target at step 19. Without retrieval,\nit approaches the green distractor and does not complete the task\nwithin 25 steps.\nIn Put Back Block, the policy succeeds at step 341 with retrieval;\nwithout it, the robot grasps the block but holds it above the\nworkspace until the 500-step limit. These behaviors illustrate\nhow retrieved history supports target selection and task progression.",
        "chinese": "RememberColor3 中，检索使策略在第 19 步到达最初指定的红色目标。不检索时，它接近绿色干扰物，在 25 步内未完成任务。Put Back Block 中，启用检索的策略在第 341 步成功；关闭后，机器人虽抓住积木，却一直悬持在工作区上方，直到达到 500 步上限。这些行为说明，检索出的历史如何支持目标选择和任务推进。",
        "label": "A4.SS1.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b247",
          "A4.SS1.p2.1"
        ]
      },
      {
        "id": "m2-wam-b248",
        "sectionId": "a4-ss1",
        "kind": "paragraph",
        "english": "**Changing history with the current input fixed.**\nIn Figure 14, we replace the\nPut Back Block memory bank at step 304 with a snapshot from before\nstep 272 of the same episode. Current images, proprioception,\ninstruction, warm-start actions, and sampling seed remain fixed,\nwith all readers enabled. Executing both predicted prefixes from\nthe same reconstructed simulation state yields right end-effector trajectories\nthat differ by up to 8.10 cm over 16 actions. Thus, stored history\nchanges decisions even with identical current inputs.",
        "chinese": "**固定当前输入，改变历史。** 图 14 中，将 Put Back Block 第 304 步的记忆库换成同一回合第 272 步前的快照。当前图像、本体状态、指令、热启动动作和采样种子都固定，所有读取器保持启用。从相同重建仿真状态执行两组预测前缀，16 个动作中右末端轨迹的最大差异达到 8.10 cm。因此，即使当前输入相同，已存历史也会改变决策。",
        "label": "A4.SS1.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b248",
          "A4.SS1.p3.1"
        ]
      },
      {
        "id": "m2-wam-b249",
        "sectionId": "a4-ss1",
        "kind": "figure-caption",
        "english": "Figure 15: **Decision and manipulation-precision failures of M2-WAM.\n(a) Shell Game: the robot approaches the middle cup\nalthough the initial cue identifies the right cup.\n(b) Press Button: the robot makes one downward pressing motion\nat the first button and two at the second, reversing the required counts.\n(c) Put Back Block: gripper misalignment prevents a\nstable grasp. Panels (a,b) use the main view; panel (c) uses\nthe wrist view to show the contact geometry. Labels identify\nrecorded steps, initial observations, or trial endpoints.**",
        "chinese": "图 15：**M²-WAM 的决策及操作精度失败。(a) Shell Game：初始线索指向右杯，机器人却接近中杯。(b) Press Button：机器人在第一个按钮下压一次、第二个下压两次，把要求的次数颠倒。(c) Put Back Block：夹爪未对准，无法稳定抓取。(a,b) 使用主视角，(c) 使用腕部视角展示接触几何。标签标注记录步、初始观测或试验终点。**",
        "label": "A4.F15 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b249",
          "A4.F15",
          "Figure 15",
          "图 15"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig15.png",
        "imageAlt": "M²-WAM · Figure 15"
      },
      {
        "id": "m2-wam-b250",
        "sectionId": "a4-ss1",
        "kind": "figure-caption",
        "english": "Figure 16: **PressButton failure with memory retrieval enabled.\nThe policy reaches the required task-button counts $[1,9]$ but\ncontinues to $[1,10]$ before repeatedly pressing the confirmation\nbutton. The task remains unsuccessful. Labels report control\nsteps, task-button counts, and confirmation counts from the\nenvironment’s event log.**",
        "chinese": "图 16：**启用记忆检索时的 PressButton 失败。策略达到要求计数 $[1,9]$ 后继续按至 $[1,10]$，随后反复按确认按钮，任务仍未成功。标签给出环境事件日志中的控制步、任务按钮计数和确认计数。**",
        "label": "A4.F16 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b250",
          "A4.F16",
          "Figure 16",
          "图 16"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig16.png",
        "imageAlt": "M²-WAM · Figure 16"
      },
      {
        "id": "m2-wam-b251",
        "sectionId": "a4-ss1",
        "kind": "figure-caption",
        "english": "Figure 17: **ObserveAndPickup failure with memory retrieval enabled.\nThe initial reference specifies the matching blue bell on the\ntabletop, marked by a dashed blue circle in each frame.\nAfter the reference is occluded, the robot operates\nnear non-target objects and fails to lift the target within 250 steps.\nFrames are captured from a front-right display camera, with\ncontrol steps labeled.**",
        "chinese": "图 17：**启用记忆检索时的 ObserveAndPickup 失败。初始参考指定桌面上匹配的蓝铃，各帧以蓝色虚线圈标出。参考被遮挡后，机器人在非目标物体附近操作，250 步内未提起目标。画面来自前右方展示相机，并标出控制步。**",
        "label": "A4.F17 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b251",
          "A4.F17",
          "Figure 17",
          "图 17"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig17.png",
        "imageAlt": "M²-WAM · Figure 17"
      }
    ]
  },
  {
    "id": "a4-ss2",
    "number": "·",
    "titleEn": "D.2 Real-World Trajectory Comparisons",
    "titleZh": "D.2 真实执行轨迹比较",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b252",
        "sectionId": "a4-ss2",
        "kind": "heading",
        "english": "D.2 Real-World Trajectory Comparisons",
        "chinese": "D.2 真实执行轨迹比较",
        "label": "A4.SS2 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b252",
          "A4.SS2"
        ]
      },
      {
        "id": "m2-wam-b253",
        "sectionId": "a4-ss2",
        "kind": "paragraph",
        "english": "Figure 19 complements the aggregate\nresults in Section 4.2 with representative trials.\nIn Put Back Block, both policies grasp the block and move it to\nthe center. Fast-WAM then carries it toward the opposite side,\nwhereas M2-WAM returns it to its initial position.\nIn Shell Game, M2-WAM lifts the cup covering the\nblock, while Fast-WAM approaches an incorrect cup. These cases\nillustrate how historical context supports destination and target\nselection when current observations alone are insufficient.",
        "chinese": "图 19 用代表性试验补充第 4.2 节的汇总结果。Put Back Block 中，两个策略都抓起积木并移向中央。随后 Fast-WAM 将其带向另一侧，M²-WAM 则将其放回原位置。Shell Game 中，M²-WAM 提起盖住积木的杯子，Fast-WAM 却接近错误杯子。这些案例说明，当仅凭当前观测不足以决策时，历史上下文如何支持目的位置和目标选择。",
        "label": "A4.SS2.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b253",
          "A4.SS2.p1.1",
          "Figure 19",
          "图 19"
        ]
      },
      {
        "id": "m2-wam-b254",
        "sectionId": "a4-ss2",
        "kind": "paragraph",
        "english": "Press Button also requires progression through repeated actions.\nM2-WAM presses the first task button, repeats the\nmotion at the second, and proceeds to the completion button.\nFast-WAM instead remains near the first button without completing\nthe sequence, illustrating a failure in task progression.",
        "chinese": "Press Button 还要求在重复动作中推进任务。M²-WAM 先按第一个任务按钮，再在第二个按钮重复动作，最后到达完成按钮。Fast-WAM 则停留在第一个按钮附近，无法完成序列，体现了任务进度上的失败。",
        "label": "A4.SS2.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b254",
          "A4.SS2.p2.1"
        ]
      },
      {
        "id": "m2-wam-b255",
        "sectionId": "a4-ss2",
        "kind": "figure-caption",
        "english": "Figure 18: **BatteryTry failure with memory retrieval enabled.\nOne battery remains beside its slot, while subsequent manipulation\ndislodges the other from an initially aligned position.\nThe robot fails to recover before the 1,000-step limit.\nFrames show a close-up display view at the labeled control steps.**",
        "chinese": "图 18：**启用记忆检索时的 BatteryTry 失败。一块电池留在插槽旁，另一块起初已对齐，随后却被操作碰离原位。机器人在 1,000 步上限前未恢复。画面使用近距离展示视角，并标出控制步。**",
        "label": "A4.F18 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b255",
          "A4.F18",
          "Figure 18",
          "图 18"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig18.png",
        "imageAlt": "M²-WAM · Figure 18"
      }
    ]
  },
  {
    "id": "a4-ss3",
    "number": "·",
    "titleEn": "D.3 Failure Cases",
    "titleZh": "D.3 失败案例",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b256",
        "sectionId": "a4-ss3",
        "kind": "heading",
        "english": "D.3 Failure Cases",
        "chinese": "D.3 失败案例",
        "label": "A4.SS3 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b256",
          "A4.SS3"
        ]
      },
      {
        "id": "m2-wam-b257",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "**PressButton.**\nWith both memories enabled in Figure 16,\nthe robot reaches the required counts $[1,9]$ at step 502 but\npresses the second task button again, reaching $[1,10]$ at step 550.\nIt then presses the confirmation button 11 times without success\nby the 1,500-step limit. This failure to transition at the required\ncount may reflect limitations in the Fast-WAM backbone’s\ngeneralization and character recognition, as discussed in\nSection 4.2.",
        "chinese": "**PressButton。** 图 16 中两种记忆均启用，机器人第 502 步达到要求的 $[1,9]$，但再次按第二个任务按钮，第 550 步变为 $[1,10]$。随后按确认按钮 11 次，到 1,500 步上限仍未成功。未能在达到要求计数时转入下一阶段，可能反映了第 4.2 节讨论的 Fast-WAM 主干泛化与字符识别能力限制。",
        "label": "A4.SS3.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b257",
          "A4.SS3.p1.1"
        ]
      },
      {
        "id": "m2-wam-b258",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "**ObserveAndPickup.**\nIn Figure 17, both memories are enabled,\nbut the robot fails to pick up the blue bell matching the initial\nreference. After the reference is occluded, the left arm repeatedly\noperates near non-target objects, while the right arm remains\nnearly stationary. The target remains unmoved at the 250-step limit.",
        "chinese": "**ObserveAndPickup。** 图 17 中两种记忆均启用，但机器人未能抓起与初始参考匹配的蓝铃。参考被遮挡后，左臂反复在非目标物体附近操作，右臂几乎静止。达到 250 步上限时，目标仍未移动。",
        "label": "A4.SS3.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b258",
          "A4.SS3.p2.1"
        ]
      },
      {
        "id": "m2-wam-b259",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "Across our experiments, the policy performs well on layouts\nresembling the training data but fails more often on unfamiliar\narrangements, even for the same target. This sensitivity highlights\nlimited generalization, consistent with Section 4.2.\nWe hypothesize that the policy relies too heavily on the current\nscene, associating familiar layouts with trajectories rather than\nconsistently using the initial reference to select the target.",
        "chinese": "实验中，策略在接近训练数据的布局上表现较好，但对不熟悉的布局更容易失败，即使目标相同也是如此。这种敏感性表明泛化有限，与第 4.2 节一致。我们推测，策略过分依赖当前场景，把熟悉布局与轨迹关联起来，而没有始终根据初始参考选择目标。",
        "label": "A4.SS3.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b259",
          "A4.SS3.p3.1"
        ]
      },
      {
        "id": "m2-wam-b260",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "**BatteryTry.**\nThe task requires placing two batteries in their slots with the\ncorrect orientations. With both memories enabled in\nFigure 18, one battery remains beside\nits slot, while the other is initially aligned but subsequently\nknocked off the tabletop. Neither placement is recovered before\nthe 1,000-step limit. This case highlights difficulties in\npreserving intermediate progress and recovering from placement errors.",
        "chinese": "**BatteryTry。** 任务要求将两块电池以正确方向放入插槽。图 18 中两种记忆均启用，一块电池留在插槽旁，另一块最初对齐，却随后被碰下桌面。到 1,000 步上限，两次放置都未恢复。该案例突出了保留中间进展和从放置错误中恢复的困难。",
        "label": "A4.SS3.p4.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b260",
          "A4.SS3.p4.1"
        ]
      },
      {
        "id": "m2-wam-b261",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "**Real-world decision errors.**\nFigure 15(a,b) shows target-selection\nand action-sequencing errors with M2-WAM.\nIn Shell Game, the robot approaches the middle cup despite the\ninitial cue identifying the right cup. In Press Button, it makes\none downward pressing motion at the first button and two at the\nsecond, reversing the displayed requirements. These errors reflect\nincorrect use of initial target cues or numerical instructions.",
        "chinese": "**真实决策错误。** 图 15(a,b) 展示 M²-WAM 的目标选择与动作排序错误。Shell Game 中，初始线索指向右杯，机器人却接近中杯。Press Button 中，它在第一个按钮下压一次、第二个下压两次，与显示要求相反。这些错误反映了对初始目标线索或数字指令的不正确利用。",
        "label": "A4.SS3.p5.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b261",
          "A4.SS3.p5.1"
        ]
      },
      {
        "id": "m2-wam-b262",
        "sectionId": "a4-ss3",
        "kind": "paragraph",
        "english": "**Real-world manipulation precision.**\nIn Figure 15(c), the wrist view reveals\ngripper misalignment in Put Back Block. The robot fails to grasp\nthe block, which remains on its original pad. Such errors may also\nreflect limitations in low-level tracking accuracy, highlighting\nthe need to coordinate high-level action predictions with\nlow-level control.",
        "chinese": "**真实操作精度。** 图 15(c) 的腕部视角显示，Put Back Block 中夹爪未对准。机器人未能抓起积木，积木仍留在原垫子上。这类错误也可能反映低层跟踪精度有限，说明高层动作预测需要与低层控制协调。",
        "label": "A4.SS3.p6.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b262",
          "A4.SS3.p6.1"
        ]
      },
      {
        "id": "m2-wam-b263",
        "sectionId": "a4-ss3",
        "kind": "figure-caption",
        "english": "Figure 19: **Representative real-world trajectories of Fast-WAM and M2-WAM.\n(a) Put Back Block: M2-WAM returns the block\nto its initial position, while Fast-WAM moves toward a different location.\n(b) Shell Game: M2-WAM reveals the hidden\nblock, while Fast-WAM approaches an incorrect cup.\n(c) Press Button: M2-WAM completes the\nbutton sequence, while Fast-WAM stalls near the first button.\nRows show separate trials. Labels indicate recorded steps,\ninitial observations, or trial endpoints.**",
        "chinese": "图 19：**Fast-WAM 与 M²-WAM 的代表性真实轨迹。(a) Put Back Block：M²-WAM 把积木放回原位置，Fast-WAM 移向别处。(b) Shell Game：M²-WAM 找到隐藏积木，Fast-WAM 接近错误杯子。(c) Press Button：M²-WAM 完成按钮序列，Fast-WAM 停在第一个按钮附近。各行为独立试验，标签标注记录步、初始观测或试验终点。**",
        "label": "A4.F19 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b263",
          "A4.F19",
          "Figure 19",
          "图 19"
        ],
        "imageSrc": "/papers/m2-wam/assets/fig19.png",
        "imageAlt": "M²-WAM · Figure 19"
      }
    ]
  },
  {
    "id": "a5",
    "number": "·",
    "titleEn": "Appendix E Limitations and Future Work",
    "titleZh": "附录 E 局限与未来工作",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "m2-wam-b264",
        "sectionId": "a5",
        "kind": "heading",
        "english": "Appendix E Limitations and Future Work",
        "chinese": "附录 E 局限与未来工作",
        "label": "A5 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b264",
          "A5"
        ]
      },
      {
        "id": "m2-wam-b265",
        "sectionId": "a5",
        "kind": "paragraph",
        "english": "**Selective memory writing and retention.**\nApart from the initial anchor, dense visual KV storage is allocated\nby recency, although older observations may contain fine-grained details needed\nlater. The FIFO sensitivity in Appendix C.1 also\nmotivates selectively retaining older observations or spatial\nregions within a fixed budget. Replacing the fixed sampling stride\nwith writes guided by scene changes, task progress, or anticipated\ndecision relevance could further reduce redundant updates.",
        "chinese": "**选择性记忆写入与保留。** 除初始锚点外，稠密视觉 KV 按新近程度分配存储，但较老观测可能含有以后仍需要的细节。附录 C.1 的 FIFO 敏感性也提示，应在固定预算下有选择地保留较老观测或空间区域。用场景变化、任务进展或预期决策相关性来指导写入，取代固定采样步长，可能进一步减少冗余更新。",
        "label": "A5.p1.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b265",
          "A5.p1.1"
        ]
      },
      {
        "id": "m2-wam-b266",
        "sectionId": "a5",
        "kind": "paragraph",
        "english": "**Adaptive memory retrieval.**\nRetrieval follows a predefined schedule across layers and\ndenoising iterations, although the need for history varies with\ntask stage and current observations. Adaptive readers could choose\nwhen to retrieve and which modalities or memory levels to consult.\nSkipping unnecessary reads or reusing context across denoising\niterations could further reduce computation.",
        "chinese": "**自适应记忆检索。** 检索在层和去噪迭代中遵循预设安排，但对历史的需求会随任务阶段和当前观测变化。自适应读取器可以选择何时检索，以及读取哪种模态、哪个记忆层次。跳过不必要的读取，或跨去噪迭代复用上下文，可能进一步减少计算。",
        "label": "A5.p2.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b266",
          "A5.p2.1"
        ]
      },
      {
        "id": "m2-wam-b267",
        "sectionId": "a5",
        "kind": "paragraph",
        "english": "**Memory use and generalization.**\nThe failures in Appendix D.3 suggest that memory\nuse does not generalize consistently to unfamiliar layouts.\nBroader layout variation and examples with similar current\nobservations but different historical cues and required actions\ncould encourage more reliable use of history. Finer visual or\ncontact feedback could complement memory conditioning to improve\ngrasp alignment and manipulation precision.",
        "chinese": "**记忆使用与泛化。** 附录 D.3 的失败表明，记忆使用不能始终泛化到陌生布局。增加布局变化，并提供“当前观测相似、但历史线索及所需动作不同”的样本，可能促进更可靠的历史利用。更细致的视觉或接触反馈可与记忆条件互补，改善抓取对准和操作精度。",
        "label": "A5.p3.1 · arXiv v1",
        "evidenceKeys": [
          "m2-wam-b267",
          "A5.p3.1"
        ]
      }
    ]
  }
];
