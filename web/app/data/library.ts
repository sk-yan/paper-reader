import type { LibraryPaper } from "../lib/library";

export const publishedPapers: LibraryPaper[] = [
  {
    slug: "embodievo", collection: "world-models",
    trackNotes: {"ysk":"看旧经验如何通过可检验的前置条件接成新技能，以及图结构相对只加笔记带来了什么。"},
    titleEn: "EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents",
    titleZh: "EmbodiEvo：具身智能体如何持续修订经验及其连接",
    authors: "Zhifeng Gu et al.", year: 2026, domains: ["Agent Memory","Robotics","Self-Improving Agents"],
    publication: {kind:"preprint",status:"preprint",venue:"arXiv",year:2026,url:"https://arxiv.org/abs/2612.03276v1"},
    status:"completed",progress:100,stage:"13 章原创导师精读 · 官方原文对读",
    summary:"共享状态如何把旧经验接成新策略？沿一次有向路径读懂联合编辑，并分清只追加、独立编辑和空库调用对照。",updatedAt:"2026-12-03",href:"/papers/embodievo"
  },
  {
    slug: "lapa", collection: "world-models",
    trackNotes: {"ysk":"比较示范和部署控制器自己采到的落点，判断哪类经验能校准上层规划。","ls":"区分子目标本来不可达与执行时偏离：两种误差不应触发同一种修正。"},
    titleEn: "Plan Where You Land: Closed-Loop Adaptation for Hierarchical World Models",
    titleZh: "LAPA：按自己的实际落点规划", authors:"Jinhao Li et al.",year:2026,domains:["World Models","Planning","Closed-Loop Adaptation"],
    publication:{kind:"preprint",status:"preprint",venue:"arXiv",year:2026,url:"https://arxiv.org/abs/2612.04158v1"},
    status:"completed",progress:100,stage:"全文及附录中英对照 · 11 图 33 表 · 13 章导师精读",
    summary:"区分命令、低层预报和实际落点，通过两个留出域检验该更新哪一层。方法、主表与算力口径均配具体解释。",updatedAt:"2026-12-03",href:"/papers/lapa",codeUrl:"https://github.com/SWF-hao/LAPA"
  },
  {
    "slug": "zeva",
    trackNotes: {"ysk":"对照一次尝试内的记录与同一实例的跨尝试记忆，分清经验收益和多次重试。"},
    "collection": "world-models",
    "titleEn": "Zeva: In-Context Causal Learning for Generalizable Embodied Manipulation",
    "titleZh": "Zeva：通过上下文因果学习实现可泛化具身操作",
    "authors": "Fu Chen et al.",
    "year": 2026,
    "domains": ["World Action Models", "Agent Memory", "Cross-Attempt Adaptation"],
    "publication": {"kind": "preprint", "status": "preprint", "venue": "arXiv", "year": 2026, "url": "https://arxiv.org/abs/2608.30880v2"},
    "status": "completed",
    "progress": 100,
    "stage": "11页全文中英对照 · 10图3表 · 417组对应 · 13章导师精读",
    "summary": "以动作—效果记忆引导部署期冻结的策略；重点辨析跨尝试与跨任务、累计成功率与因果归因，以及离线训练成本。",
    "updatedAt": "2026-12-03",
    "codeUrl": "https://github.com/air-embodied-brain/Zeva",
    "href": "/papers/zeva"
  },
  {
    "slug": "openwam",
    trackNotes: {"ysk":"固定同一 WAM 与训练协议，再比较改变布局或增加经验后的行为；适合作操作域底座参考。"},
    "collection": "world-models",
    "titleEn": "OpenWAM: An Open, Modular Exploration Towards Systematic World-Action Model Pretraining",
    "titleZh": "OpenWAM：以开放模块化实验系统研究世界—动作模型预训练",
    "authors": "Yuran Wang et al.",
    "year": 2026,
    "domains": [
      "World Action Models",
      "Robot Pretraining",
      "Controlled Experiments"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2609.07398v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "43页全文校译 · 21张原图 · 20张表 · 13章导师解读",
    "summary": "拆开视频先验、动作容量、信息流和数据配方，通过受控实验形成预训练方案，并检验仿真与真机泛化。",
    "updatedAt": "2026-09-14",
    "href": "/papers/openwam",
    "codeUrl": "https://github.com/OpenWAM-Official/OpenWAM"
  },
  {
    "slug": "zetta",
    trackNotes: {"ysk":"看验证过的检查与修复程序如何从一次失败中留下，供后续回合复用。","ls":"看冻结策略怎样检测抓空或滑落、触发修复，再交还控制权。"},
    "collection": "world-models",
    "titleEn": "Zetta ζ: An Efficient Closed-Loop Embodied Harness for Self-Evolving Physical Intelligence",
    "titleZh": "Zetta ζ：面向物理智能自进化的高效闭环具身执行框架",
    "authors": "Xin Ding et al.",
    "year": 2026,
    "domains": [
      "Embodied AI",
      "Self-Evolving Agents",
      "Runtime Critics"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2608.16590v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "正文与附录逐段校译 · 15 张原图 · 13 章导师解读",
    "summary": "冻结机器人策略，跨回合演化运行时检查器与恢复技能；精读拆解累计曲线、匹配对照、长程弱点及 8 卡 A100 复现边界。",
    "updatedAt": "2026-09-10",
    "href": "/papers/zetta",
    "codeUrl": "https://github.com/air-embodied-brain/Zetta-Embodiment"
  },
  {
    "slug": "worldevolver",
    trackNotes: {"ysk":"看执行反馈如何被写进外部世界模型，改变下一轮规划，而不更新基础语言模型。"},
    "collection": "world-models",
    "titleEn": "Self-Evolving World Models for LLM Agent Planning",
    "titleZh": "面向大语言模型智能体规划的自进化世界模型",
    "authors": "Zhang et al.",
    "year": 2026,
    "domains": [
      "World Models",
      "Agent Planning",
      "Test-Time Adaptation"
    ],
    "publication": {
      "kind": "conference",
      "status": "accepted",
      "venue": "Findings of EMNLP",
      "year": 2026,
      "url": "https://arxiv.org/abs/2606.30639"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "研究世界模型如何在冻结参数的前提下，通过情景记忆、语义记忆与选择性前瞻持续修正部署时预测。",
    "updatedAt": "2026-09-08",
    "href": "/papers/worldevolver"
  },
  {
    "slug": "world-ego-modeling",
    trackNotes: {"ls":"区分持续存在的场景信息与机器人交互引起的局部变化，作为视频变化建模参考，不当作异常检测结果。"},
    "collection": "world-models",
    "titleEn": "World-Ego Modeling for Long-Horizon Evolution in Hybrid Embodied Tasks",
    "titleZh": "面向混合具身任务长时程演化的世界—自我建模",
    "authors": "Lin et al.",
    "year": 2026,
    "domains": [
      "World Models",
      "Embodied AI",
      "Video Diffusion"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2605.19957"
    },
    "status": "completed",
    "progress": 100,
    "stage": "正文与附录逐句校译完成 · 含导师解读",
    "summary": "将长期场景规律与指令驱动的机器人交互拆为 world/ego 状态，并用语义路由的 CP-MoE 生成混合导航—操作长视频。",
    "updatedAt": "2026-09-08",
    "href": "/papers/world-ego-modeling",
    "codeUrl": "https://github.com/ZGCA-HMI-Lab/WEM"
  },
  {
    "slug": "memrl",
    trackNotes: {"ysk":"看同样语义相似的经历怎样被不同回报重新排序；经验级效用不等于单步动作的因果贡献。"},
    "collection": "world-models",
    "titleEn": "MemRL: Self-Evolving Agents via Runtime Reinforcement Learning on Episodic Memory",
    "titleZh": "MemRL：通过情景记忆上的运行时强化学习实现自进化智能体",
    "authors": "Zhang et al.",
    "year": 2026,
    "domains": [
      "Agent Memory",
      "Runtime Learning",
      "Reinforcement Learning"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2601.03192"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "在冻结 LLM 参数的前提下，为情景记忆学习 Q 值，并通过两阶段检索把语义相关性与历史效用结合起来。",
    "updatedAt": "2026-09-08",
    "href": "/papers/memrl",
    "codeUrl": "https://github.com/MemTensor/MemRL"
  },
  {
    "slug": "rise",
    trackNotes: {"ysk":"区分给想象轨迹打分与用这些轨迹更新策略；适合作有训练的自改进对照。"},
    "collection": "world-models",
    "titleEn": "RISE: Self-Improving Robot Policy with Compositional World Models",
    "titleZh": "RISE：通过组合式世界模型实现自我改进机器人策略",
    "authors": "Yang et al.",
    "year": 2026,
    "domains": [
      "Robot Learning",
      "World Models",
      "Reinforcement Learning"
    ],
    "publication": {
      "kind": "conference",
      "status": "published",
      "venue": "RSS",
      "year": 2026,
      "url": "https://www.roboticsproceedings.org/rss22/p012.html"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "把可组合的多视角动力学模型与价值模型用于想象 rollout，在冻结世界模型后持续更新机器人策略。",
    "updatedAt": "2026-09-08",
    "href": "/papers/rise",
    "codeUrl": "https://github.com/OpenDriveLab/RISE"
  },
  {
    "slug": "v-jepa-2",
    trackNotes: {"ls":"看动作条件下的潜在未来预测；可与 Dreamcatcher 对读，区分意外视觉变化与真正异常。"},
    "collection": "world-models",
    "titleEn": "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning",
    "titleZh": "V-JEPA 2：自监督视频模型赋能理解、预测与规划",
    "authors": "Assran et al.",
    "year": 2025,
    "domains": [
      "World Models",
      "Robot Planning",
      "Self-Supervised Learning"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2025,
      "url": "https://arxiv.org/abs/2506.09985"
    },
    "status": "completed",
    "progress": 100,
    "stage": "正文与附录逐句校译完成 · 含导师解读",
    "summary": "先从海量无动作视频学习抽象物理表征，再用少量机器人轨迹训练隐空间动力学模型，并以 CEM 做目标图像规划。",
    "updatedAt": "2026-09-08",
    "href": "/papers/v-jepa-2",
    "codeUrl": "https://github.com/facebookresearch/vjepa2"
  },
  {
    "slug": "robomemory",
    trackNotes: {"ysk":"看情景记忆怎样保留重复尝试中的成败经验，并与当前回合的记忆分开。","ls":"看 Planner–Critic 在部分可观测任务中怎样使用空间与时间线索，及其失败案例。"},
    "collection": "world-models",
    "titleEn": "RoboMemory: A Brain-inspired Multi-memory Agentic Framework for Interactive Environmental Learning in Physical Embodied Systems",
    "titleZh": "RoboMemory：面向物理具身系统交互式环境学习的类脑多记忆智能体框架",
    "authors": "Lei et al.",
    "year": 2025,
    "domains": [
      "Embodied AI",
      "Agent Memory",
      "Lifelong Learning"
    ],
    "publication": {
      "kind": "conference",
      "status": "published",
      "venue": "NeurIPS",
      "year": 2025,
      "url": "https://openreview.net/forum?id=HHGzG1Choi",
      "note": "正式会议版本使用早期题名 Lifelong Learning in Physical Embodied Systems"
    },
    "status": "completed",
    "progress": 100,
    "stage": "正文与附录逐句校译完成 · 含导师解读",
    "summary": "用短期、长期、空间和工作记忆协同保存真实机器人经验，让冻结的上层 VLM 在后续任务中检索经验并修正规划。",
    "updatedAt": "2026-09-08",
    "href": "/papers/robomemory"
  },
  {
    "slug": "himem-wam",
    trackNotes: {"ls":"先读跨技能边界的记忆门控：何时应保留上一段动作的信息，何时该放手。"},
    "collection": "world-models",
    "titleEn": "HiMem-WAM: Hierarchical Memory-Gated World Action Models for Robotic Manipulation",
    "titleZh": "HiMem-WAM：面向机器人操作的层次记忆门控世界动作模型",
    "authors": "Sun et al.",
    "year": 2026,
    "domains": [
      "Robot Learning",
      "World Action Models",
      "Memory"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2606.10363"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "通过低层运动潜变量、高层技能潜变量与技能边界触发的记忆写入，增强长时程机器人操作中的任务相关记忆。",
    "updatedAt": "2026-09-08",
    "href": "/papers/himem-wam",
    "codeUrl": "https://github.com/Agentic-Intelligence-Lab/HiMem-WAM"
  },
  {
    "slug": "robotwin-2",
    trackNotes: {"ysk":"用一致的任务、初态与随机化条件，比较不同经验条件下的双臂操作表现。","ls":"把环境随机化与执行中才出现的失败区别开，作为操作实验场地而非恢复方法。"},
    "collection": "world-models",
    "titleEn": "RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation",
    "titleZh": "RoboTwin 2.0：面向鲁棒双臂机器人操作的强域随机化可扩展数据生成器与基准",
    "authors": "Chen et al.",
    "year": 2025,
    "domains": [
      "Robot Learning",
      "Simulation",
      "Domain Randomization"
    ],
    "publication": {
      "kind": "conference",
      "status": "published",
      "venue": "ICML",
      "year": 2026,
      "url": "https://robotwin-platform.github.io/doc/"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "构建可扩展双臂任务与专家数据生成流水线，并通过五类结构化域随机化提高策略对环境变化和 sim-to-real 的鲁棒性。",
    "updatedAt": "2026-09-08",
    "href": "/papers/robotwin-2",
    "codeUrl": "https://github.com/RoboTwin-Platform/RoboTwin"
  },
  {
    "slug": "teach-and-grow",
    trackNotes: {"ysk":"对照技能归纳和跨尝试经验更新，判断冻结权重时可迁移的知识究竟存在哪里。"},
    "collection": "world-models",
    "titleEn": "Teach and Grow: An Agent-Centered Architecture for General Robot Learning",
    "titleZh": "Teach-and-Grow：面向通用机器人学习的智能体中心架构",
    "authors": "Nie et al.",
    "year": 2026,
    "domains": [
      "Robot Learning",
      "Agent Memory",
      "Skill Library"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2608.17209"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "冻结基础模型权重，把少量成功示范组织成可复用 Skill Blocks，并以技能库和结构化经验记忆支持新任务组合与执行修正。",
    "updatedAt": "2026-09-08",
    "href": "/papers/teach-and-grow"
  },
  {
    "slug": "retrieve-then-steer",
    trackNotes: {"ysk":"从成功历史检索动作先验，重点看直接回放的对照，以及平均提高时哪些任务反而受损。"},
    "collection": "world-models",
    "titleEn": "Retrieve-then-Steer: Online Success Memory for Test-Time Adaptation of Generative VLAs",
    "titleZh": "Retrieve-then-Steer：面向生成式 VLA 测试时适应的在线成功记忆",
    "authors": "Zhao et al.",
    "year": 2026,
    "domains": [
      "Robot Learning",
      "Agent Memory",
      "Test-Time Adaptation"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2605.10094"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "冻结 VLA 参数，积累成功观察—动作片段并检索一致候选，将其作为先验引导 flow-matching 动作采样。",
    "updatedAt": "2026-09-08",
    "href": "/papers/retrieve-then-steer"
  },
  {
    "slug": "memoir",
    trackNotes: {"ysk":"用导航中的跨回合检索与累积曲线作评测参照，注意匹配条件与任务难度。"},
    "collection": "world-models",
    "titleEn": "Dream to Recall: Imagination-Guided Experience Retrieval for Memory-Persistent Vision-and-Language Navigation",
    "titleZh": "Dream to Recall：想象引导的记忆持久视觉语言导航经验检索",
    "authors": "Xu et al.",
    "year": 2026,
    "domains": [
      "Vision-Language Navigation",
      "World Models",
      "Agent Memory"
    ],
    "publication": {
      "kind": "journal",
      "status": "accepted",
      "venue": "IEEE TPAMI",
      "year": 2026,
      "url": "https://arxiv.org/abs/2510.08553"
    },
    "status": "completed",
    "progress": 100,
    "stage": "正文与附录逐句校译完成 · 含导师解读",
    "summary": "Memoir 用世界模型想象未来状态作为检索查询，从环境观察与导航行为两类长期记忆中选择相关经验。",
    "updatedAt": "2026-09-08",
    "href": "/papers/memoir",
    "codeUrl": "https://github.com/xyz9911/Memoir"
  },
  {
    "slug": "robo-cortex",
    trackNotes: {"ysk":"对照各轮实际启用的记忆组件，判断哪些轮次差异不能归因于积累。"},
    "collection": "world-models",
    "titleEn": "Robo-Cortex: A Self-Evolving Embodied Agent via Dual-Grain Cognitive Memory and Autonomous Knowledge Induction",
    "titleZh": "Robo-Cortex：通过双粒度认知记忆与自主知识归纳实现自进化具身智能体",
    "authors": "Chan et al.",
    "year": 2026,
    "domains": [
      "Embodied AI",
      "Agent Memory",
      "Robot Navigation"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2605.18729"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "从多模态导航轨迹中归纳自然语言启发式，并结合短期反思记忆、长期原则记忆和想象—验证规划循环。",
    "updatedAt": "2026-09-08",
    "href": "/papers/robo-cortex"
  },
  {
    "slug": "onevomemory",
    trackNotes: {"ysk":"对照离线初始化与一轮在线更新：基础策略冻结并不意味着记忆模块没有训练。"},
    "collection": "world-models",
    "titleEn": "OnEvoMemory: Evolving Memory through Online Robot Rollouts for Pretrained Robot Policies",
    "titleZh": "OnEvoMemory：通过在线机器人 rollout 演化预训练机器人策略的记忆",
    "authors": "Chen and Zong",
    "year": 2026,
    "domains": [
      "Robot Learning",
      "Agent Memory",
      "Online Adaptation"
    ],
    "publication": {
      "kind": "workshop",
      "status": "accepted",
      "venue": "EMR @ ECCV",
      "year": 2026,
      "url": "https://arxiv.org/abs/2608.08749",
      "note": "Poster"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "用离线示范初始化价值引导记忆，再以在线成功和失败轨迹学习应保留的近期、高价值与关键转折经验。",
    "updatedAt": "2026-09-08",
    "href": "/papers/onevomemory"
  },
  {
    "slug": "shaper",
    trackNotes: {"ysk":"看部署轨迹如何改写外部技能和执行规则，以及这些规则如何在留出回合复用。"},
    "collection": "world-models",
    "titleEn": "Self-Evolving Embodied Agents via Skill-Harness Evolution",
    "titleZh": "SHAPER：通过技能—执行框架演化实现自进化具身智能体",
    "authors": "Wang et al.",
    "year": 2026,
    "domains": [
      "Embodied AI",
      "Skill Library",
      "Test-Time Adaptation"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2608.11350"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "保持模型参数冻结，让同一个模型充当规划器与优化器，通过目标环境 rollout 演化外部技能及上下文—代码执行框架。",
    "updatedAt": "2026-09-08",
    "href": "/papers/shaper"
  },
  {
    "slug": "labevolver",
    trackNotes: {"ysk":"比较同一评测集上的持续表现与记忆库大小；用作非机器人域的累积经验对照。"},
    "collection": "world-models",
    "titleEn": "LabEvolver: Training-Free Experience Evolution for Safe and Grounded Wet-Lab Agents",
    "titleZh": "LabEvolver：面向安全且具环境依据的湿实验室智能体的免训练经验演化",
    "authors": "Wang et al.",
    "year": 2026,
    "domains": [
      "Agent Memory",
      "Scientific Agents",
      "Test-Time Adaptation"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.27690"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "以内层状态落地执行循环和外层经验演化循环，把完成轨迹蒸馏为可复用的技能、策略与安全经验。",
    "updatedAt": "2026-09-08",
    "href": "/papers/labevolver",
    "codeUrl": "https://github.com/AndyGao6186/LabEvolver"
  },
  {
    "slug": "wam-ttt",
    trackNotes: {"ysk":"比较把人类试玩写入快速权重与检索自身成功经验：经验来源和更新成本都不同。"},
    "collection": "world-models",
    "titleEn": "WAM-TTT: Steering World-Action Models by Watching Human Play at Test Time",
    "titleZh": "WAM-TTT：测试时观看人类操作以引导世界动作模型",
    "authors": "Feng et al.",
    "year": 2026,
    "domains": [
      "World Action Models",
      "Test-Time Training",
      "Robot Learning"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.06988"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创导师报告已完成 · 原文请访问官方来源",
    "summary": "先用成对人机数据训练可写入的快速权重接口，部署时只凭无标注人类视频更新视频侧记忆，在冻结主 WAM 的条件下引导机器人动作。",
    "updatedAt": "2026-09-08",
    "href": "/papers/wam-ttt"
  },
  {
    "slug": "gems",
    archived: true,
    "collection": "world-models",
    "titleEn": "GEMS: Generation and Experience Memory for Subgoal-Guided Long-Horizon World Model Planning",
    "titleZh": "GEMS：用生成子目标与真实经验支持长程世界模型规划",
    "authors": "Yangchen Zhao et al.",
    "year": 2026,
    "domains": [
      "world-models",
      "robotics"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.25134v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "GEMS：用生成子目标与真实经验支持长程世界模型规划",
    "updatedAt": "2026-11-29",
    "href": "/papers/gems"
  },
  {
    "slug": "coachsi",
    trackNotes: {"ls":"在同一停滞状态替换下一步提示，区分机器人不知道该做什么与知道但做不到。"},
    "collection": "world-models",
    "titleEn": "CoachSI: Self-Improvement of Robot Policies with a Language Coach",
    "titleZh": "CoachSI：语言教练辅助实践与独立机器人策略改进",
    "authors": "Jiachen Tao et al.",
    "year": 2026,
    "domains": [
      "robotics",
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.25529v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "冻结语言教练在练习时提示下一步，成功轨迹重标注后只训练WAM视频侧，测试撤掉教练；区分状态版59.3%与纯图像56.8%。",
    "updatedAt": "2026-11-29",
    "href": "/papers/coachsi"
  },
  {
    "slug": "skillplumber",
    archived: true,
    "collection": "world-models",
    "titleEn": "Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills",
    "titleZh": "SkillPlumber：按指令覆盖证据修订智能体技能",
    "authors": "Boyin Tan et al.",
    "year": 2026,
    "domains": [
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.25429v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "SkillPlumber：按指令覆盖证据修订智能体技能",
    "updatedAt": "2026-11-29",
    "href": "/papers/skillplumber"
  },
  {
    "slug": "embodied-harness",
    trackNotes: {"ysk":"分别禁用跨回合规则与本次反思，理解无参数更新的经验复用。"},
    "collection": "world-models",
    "titleEn": "Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation",
    "titleZh": "Embodied-Harness：基于执行证据与分层记忆的机器人框架改进",
    "authors": "Zhenxuan Fan et al.",
    "year": 2026,
    "domains": [
      "robotics",
      "agent-memory",
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.27689v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "Embodied-Harness：基于执行证据与分层记忆的机器人框架改进",
    "updatedAt": "2026-11-29",
    "href": "/papers/embodied-harness"
  },
  {
    "slug": "loco-wam",
    trackNotes: {"ls":"看视频 LoRA 怎样在本回合随新观测更新，以及为何换回合要清空。"},
    "collection": "world-models",
    "titleEn": "LoCo-WAM: Test-Time Training as Long Context for World-Action Models",
    "titleZh": "LoCo-WAM：用回合内测试时训练替代更长视觉上下文",
    "authors": "Sheng Cheng et al.",
    "year": 2026,
    "domains": [
      "world-action-models"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.26853v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "LoCo-WAM：用回合内测试时训练替代更长视觉上下文",
    "updatedAt": "2026-11-29",
    "href": "/papers/loco-wam"
  },
  {
    "slug": "mem-x",
    trackNotes: {"ysk":"通过必须引用先前回合的导航任务检验真实记忆依赖，而不仅是终点成功率。"},
    "collection": "world-models",
    "titleEn": "Mem-X: A Memory-Dependent Cross-Episode Benchmark for Vision-and-Language Navigation",
    "titleZh": "Mem-X：必须依赖跨回合记忆的视觉语言导航基准",
    "authors": "Zhikang Shi et al.",
    "year": 2026,
    "domains": [
      "Agent Memory",
      "Robot Navigation",
      "Benchmark"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.27166v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "把历史对象、局部坐标对齐与历史路线遵循分开评测，避免用终点成功率冒充记忆能力。",
    "updatedAt": "2026-11-29",
    "href": "/papers/mem-x",
    "codeUrl": "https://github.com/NJU-R-L-Group-Embodied-Lab/Mem-X"
  },
  {
    "slug": "robolivemem",
    trackNotes: {"ls":"对比相同任务在暂停和实时条件下的结果，区分忘记关键信息与观测已经过时。"},
    "collection": "world-models",
    "titleEn": "RoboLiveMem: Is Robot Memory Solved When the World Does Not Wait?",
    "titleZh": "RoboLiveMem：当世界不再等待，机器人记忆真的解决了吗？",
    "authors": "Yunbei Zhang et al.",
    "year": 2026,
    "domains": [
      "Agent Memory",
      "Robotics",
      "Real-Time Benchmark"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.30047v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "通过暂停与实时世界、可见孪生任务和行动前检查，区分慢、没及时看与真正记错。",
    "updatedAt": "2026-11-29",
    "href": "/papers/robolivemem"
  },
  {
    "slug": "agent-on-guard",
    trackNotes: {"ysk":"看留存下来的接管规则能否在下一轮帮助同一冻结策略。","ls":"把故障发现、接管、修复和交还分开衡量，不能用报警率代替闭环恢复率。"},
    "collection": "world-models",
    "titleEn": "Agent on Guard: Self-Improving Runtime Intervention for Robust Robotic Manipulation",
    "titleZh": "Agent on Guard：在执行中自我改进介入、恢复与交还控制",
    "authors": "Gengming Cui et al.",
    "year": 2026,
    "domains": [
      "Robotics",
      "RSI",
      "Runtime Intervention"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.30101v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "冻结策略与编程模型，跨轮改进运行时监测和恢复，并检查修复是否真正帮助后续策略继续执行。",
    "updatedAt": "2026-11-29",
    "href": "/papers/agent-on-guard"
  },
  {
    "slug": "sana-robot",
    trackNotes: {"ls":"把循环记忆保留的信息与异步执行减少的延迟拆开，作为长回合控制底座参考。"},
    "collection": "world-models",
    "titleEn": "SANA-Robot: Efficient World Action Model with Hybrid Memory",
    "titleZh": "SANA-Robot：带混合记忆的高效世界—动作模型",
    "authors": "Yuyang Zhao et al.",
    "year": 2026,
    "domains": [
      "World Action Models",
      "Robotics"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.28943v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "以GDN全局状态、滑窗注意力和相位对齐异步执行，同时处理分钟级记忆与实时机器人控制。",
    "updatedAt": "2026-11-29",
    "href": "/papers/sana-robot"
  },
  {
    "slug": "reset",
    archived: true,
    "collection": "world-models",
    "titleEn": "RESET: One Demonstration, One Verified World, Self-Improved Skills Across Embodiments",
    "titleZh": "RESET：从单次示范重建验证世界并演化跨形态机器人技能",
    "authors": "Zheng Sun et al.",
    "year": 2026,
    "domains": [
      "robotics",
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.31894v1",
      "note": "依据固定 arXiv 版本核读，尚未确认正式录用。"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "单次示范提供练习世界、成功条件和核验依据，在仿真中演化白盒代码后冻结部署。",
    "updatedAt": "2026-11-29",
    "href": "/papers/reset"
  },
  {
    "slug": "leanwam",
    archived: true,
    "collection": "world-models",
    "titleEn": "LeanWAM: Learning Latent World Action Models from Frozen Video Models",
    "titleZh": "LeanWAM：从冻结视频模型学习轻量潜在世界动作模型",
    "authors": "Shaolong Li et al.",
    "year": 2026,
    "domains": [
      "world-action-models"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.31740v1",
      "note": "依据固定 arXiv 版本核读，尚未确认正式录用。"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "冻结视频教师但训练紧凑未来表示与轻量策略，区分教师冻结、策略训练与部署成本。",
    "updatedAt": "2026-11-29",
    "href": "/papers/leanwam"
  },
  {
    "slug": "dreamcatcher",
    trackNotes: {"ls":"看预测误差怎样决定哪些短暂事件值得保留；问答指标不等同于异常定位指标。"},
    "collection": "world-models",
    "titleEn": "Dreamcatcher: Remembering What Surprises a World Model in Video Streams",
    "titleZh": "Dreamcatcher：记住让世界模型感到意外的视频细节",
    "authors": "Jinxi He et al.",
    "year": 2026,
    "domains": [
      "World Models",
      "Agent Memory",
      "Streaming Video"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.31765v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "冻结V-JEPA2指导原生视觉token写入，提问时筛选相对当前视野新增的历史证据，严格区分存储与问答成本。",
    "updatedAt": "2026-11-29",
    "href": "/papers/dreamcatcher"
  },
  {
    "slug": "seek",
    trackNotes: {"ysk":"以关闭跨尝试继承为对照，区分曾经执行过的证据与现在可复用的程序。"},
    "collection": "world-models",
    "titleEn": "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation",
    "titleZh": "SEEK：通过执行知识实现机器人智能体自演化",
    "authors": "Zeyang Guan et al.",
    "year": 2026,
    "domains": [
      "robotics",
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.33915v1",
      "note": "依据固定 arXiv 版本核读，尚未确认正式录用。"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "固定基础模型，跨尝试保留动作效果证据和可执行程序；正式评测从冻结快照副本开始。",
    "updatedAt": "2026-11-29",
    "href": "/papers/seek",
    "codeUrl": "https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation"
  },
  {
    "slug": "m2-wam",
    trackNotes: {"ls":"拆开视觉与实际执行过的动作前缀；失手后两类历史可能给出不同的阶段线索。"},
    "collection": "world-models",
    "titleEn": "M²-WAM: Efficient Hierarchical Memory Across Modalities and Timescales for World-Action Models",
    "titleZh": "M²-WAM：跨模态、跨时间尺度的高效分层记忆",
    "authors": "Xiaopeng Zhang et al.",
    "year": 2026,
    "domains": [
      "World Action Models",
      "Robot Memory",
      "Hierarchical Memory"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.33710v1"
    },
    "status": "completed",
    "progress": 100,
    "stage": "全文与附录逐句对照 · 原图 · 13章导师解读",
    "summary": "将近期视觉和执行动作分别保存，较早信息汇入固定关联状态；辨析单回合记忆、数值稳定性与真实训练成本。",
    "updatedAt": "2026-11-29",
    "href": "/papers/m2-wam"
  },
  {
    "slug": "sealedloop",
    trackNotes: {"ysk":"独立验收并配对比较新旧版本，检查平均收益背后的退步。","ls":"用未参与优化的判据检查干预是否伤害正常回合。"},
    "collection": "world-models",
    "titleEn": "Keep or Roll Back? Out-of-Loop Judges for Self-Improving VLA and End-to-End Embodied Policies",
    "titleZh": "SealedLoop：用循环外封存评审验收具身策略自改进",
    "authors": "Zilin Huang et al.",
    "year": 2026,
    "domains": [
      "rsi"
    ],
    "publication": {
      "kind": "preprint",
      "status": "preprint",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.33794v1",
      "note": "依据固定 arXiv 版本核读，尚未确认正式录用。"
    },
    "status": "completed",
    "progress": 100,
    "stage": "原创13章导师报告已完成 · 原文请访问官方来源",
    "summary": "将改进过程看不到的封存评审与配对序贯检验结合，区分评审误差和迁移差距。",
    "updatedAt": "2026-11-29",
    "href": "/papers/sealedloop"
  }
];

// Archived reports keep their original URLs, but never enter the active catalogue.
export const libraryPapers = publishedPapers.filter(paper => !paper.archived);
