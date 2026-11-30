import type { PaperSection } from "../../../lib/content";
export const paperSections: PaperSection[] = [
  {
    "id": "reuse-notice",
    "number": "·",
    "titleEn": "Attribution and translation notice",
    "titleZh": "署名与翻译说明",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-reuse-notice",
        "sectionId": "reuse-notice",
        "kind": "paragraph",
        "label": "编辑说明（非原文）",
        "english": "Original paper by Gengming Cui, Mingfei Han, Jiawei Zhang, Mozheng Liao, Yunkai Guo, Minghao Jin, Tingwen Du, Salman Khan, Xiaojun Chang, Zhihui Li: [official source](https://arxiv.org/abs/2611.30101v1). Source text, figures and Chinese translation are provided under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation, table reformatting and the disclosed figure crop are adaptations; no author endorsement is implied.",
        "chinese": "原论文作者：Gengming Cui、Mingfei Han、Jiawei Zhang、Mozheng Liao、Yunkai Guo、Minghao Jin、Tingwen Du、Salman Khan、Xiaojun Chang、Zhihui Li；[官方来源](https://arxiv.org/abs/2611.30101v1)。原文、图表及中文译文按[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)提供。翻译、表格重排与已说明的图像裁切属于改编，不表示作者认可本项目。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "frontmatter",
    "titleEn": "Front matter",
    "titleZh": "题名与作者",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b001",
        "sectionId": "frontmatter",
        "kind": "paragraph",
        "english": "**LeapWing AI**",
        "chinese": "**LeapWing AI**",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b002",
        "sectionId": "frontmatter",
        "kind": "paragraph",
        "english": "**Agent on Guard: Self-Improving Runtime Intervention for Robust Robotic Manipulation**",
        "chinese": "**Agent on Guard：面向鲁棒机器人操作的自我改进运行时介入机制**",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b003",
        "sectionId": "frontmatter",
        "kind": "paragraph",
        "english": "Gengming Cui1* Mingfei Han1,2,3*† Jiawei Zhang1 Mozheng Liao1\n\n\nYunkai Guo4 Minghao Jin1 Tingwen Du1 Salman Khan3 Xiaojun Chang1,2,3 Zhihui Li1",
        "chinese": "Gengming Cui¹* · Mingfei Han¹²³*† · Jiawei Zhang¹ · Mozheng Liao¹\n\nYunkai Guo⁴ · Minghao Jin¹ · Tingwen Du¹ · Salman Khan³ · Xiaojun Chang¹²³ · Zhihui Li¹",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b004",
        "sectionId": "frontmatter",
        "kind": "paragraph",
        "english": "1Future Media Computing Lab, University of Science and Technology of China \n2LeapWing AI \n3MBZUAI \n4IA, CAS",
        "chinese": "¹中国科学技术大学未来媒体计算实验室 · ²LeapWing AI · ³穆罕默德·本·扎耶德人工智能大学 · ⁴中国科学院自动化研究所",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b005",
        "sectionId": "frontmatter",
        "kind": "paragraph",
        "english": "*Equal contribution †Project lead",
        "chinese": "* 同等贡献。† 项目负责人。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S1",
    "titleEn": "1  Introduction",
    "titleZh": "1 引言",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b006",
        "sectionId": "S1",
        "kind": "heading",
        "english": "**1  Introduction**",
        "chinese": "1 引言",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b007",
        "sectionId": "S1",
        "kind": "figure-caption",
        "english": "Figure 1: **Overview of AoG.**\n(a) A planner coordinates agent reasoning with ongoing\nobservation and frozen-policy execution under physical\ntime constraints. Three coupled inner loops refine\nintervention timing, recovery programs, and policy resumption.\nAcross RSI rounds, the agent revises planner guidance and\ninner-loop rules and programs from complete trajectories;\nsubsequent executions use the updated harness.\n(b) Online execution efficiency on RoboDojo-Sim, comparing\nAoG with agentic baselines in terms of token consumption\nand end-to-end latency per episode. Both metrics measure\ndeployment costs, excluding RSI training costs.\n(c) Success rate and score across five task categories on\nRoboDojo-Sim, comparing AoG with policy-only and\nagentic baselines.",
        "chinese": "图1：**AoG概览。** (a)在物理时间约束下，规划器协调Agent推理、持续观察与冻结策略的执行。三个相互耦合的内层循环改进介入时机、恢复程序和策略恢复执行。跨RSI轮次，Agent依据完整轨迹修改规划指导，以及内层循环的规则和程序；后续执行使用更新后的harness。(b)RoboDojo-Sim上的在线执行效率，以每episode的token消耗和端到端时延比较AoG与Agent类基线。两项均衡量部署成本，不含RSI训练成本。(c)RoboDojo-Sim五类任务的成功率和得分，对比AoG、纯策略和Agent类基线。",
        "evidenceKeys": [
          "Fig. 1"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-1.png",
        "imageAlt": "图1：**AoG概览。** (a)在物理时间约束下，规划器协调Agent推理、持续观察与冻结策略的执行。三个相互耦合的内层循环改进介入时机、恢复程序和策略恢复执行。跨RSI轮次，Agent依据完整轨迹修改规划指导，以及内层循环的规则和程序；后续执行使用更新后的harness。(b)RoboDojo-Sim上的在线执行效率，以每episode的token消耗和端到端时延比较AoG与Agent类基线。两项均衡量部署成本，不含RSI训练成本。(c)RoboDojo-Sim五类任务的成功率和得分，对比AoG、纯策略和Agent类基线。"
      },
      {
        "id": "agent-on-guard-b008",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Vision-language-action models (VLAs) and world action models (WAMs) learn reusable manipulation skills from large-scale data [17, 34, 48]. Adapting these skills to new task constraints, changing scenes, and execution errors remains challenging [3, 38]. Programming agents interpret goals, compose control programs, and revise them through execution feedback [20, 13, 8], while reliable grasping and fine contact control remain bottlenecks [19, 9]. Physical recursive self-improvement (RSI) retains and revises programs, skills, and decision rules from physical experience [44, 42]. These complementary strengths raise the question of how agent reasoning and program adaptation can extend the policy’s capabilities while preserving its reliable execution.",
        "chinese": "视觉—语言—动作模型（VLA）和世界—动作模型（WAM）从大规模数据中学习可复用的操作技能[17,34,48]。让这些技能适应新任务约束、变化的场景和执行错误，仍然具有挑战[3,38]。编程Agent能解释目标、组合控制程序，并利用执行反馈修改程序[20,13,8]，但可靠抓取与精细接触控制仍是瓶颈[19,9]。物理递归自我改进（RSI）从物理经验中保留并修订程序、技能和决策规则[44,42]。这些互补优势引出了一个问题：怎样在保留策略可靠执行能力的同时，用Agent推理与程序适应来扩展策略的能力？",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b009",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Existing physical RSI systems remain constrained in when they can revise execution plans and control decisions as physical conditions change. Physical RSI 1.0 [29] selects a skill composition at the start of each episode and keeps it bound throughout execution. EmbodiedEvo [19] and ASPIRE [25] organize observation, execution, and verification into discrete interaction rounds, with decision updates tied to round boundaries. A correction derived from an earlier observation may no longer suit the state in which it takes effect, while a locally successful repair may consume the time needed for subsequent execution. Control allocation must therefore evolve with recovery capabilities, accounting for when a recovery remains feasible and whether it leaves sufficient time for subsequent execution.",
        "chinese": "现有物理RSI系统在物理条件变化时，能够修改执行计划和控制决策的时机仍受限制。Physical RSI 1.0[29]在每个episode开始时选择技能组合，并在整个执行期间保持绑定。EmbodiedEvo[19]和ASPIRE[25]将观察、执行和验证组织为离散交互轮次，决策更新与轮次边界绑定。根据较早观测得出的修正，在真正生效时可能已不适合当前状态；局部修复即使成功，也可能耗掉后续执行所需时间。因此，控制权分配必须随恢复能力共同演化，考虑恢复在什么时候仍然可行，以及能否给后续执行留下足够时间。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b010",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We introduce **AoG**, a self-improving harness that enables a programming agent to monitor and assist a frozen robot policy throughout execution (Fig. 1a). An evolving planner allocates control according to the physical state and the time available for recovery and task completion. Coupled inner RSI loops refine when to intervene, how to recover, and when the policy can resume. The agent learns from what happens after recovery, using complete trajectories to refine both the planner and the inner loops. Recovery capabilities and control allocation thus evolve together: improved recovery changes the planner’s choices, while the resulting execution provides new experience for refining both.\nOn RoboDojo-Sim [3], AoG achieves a success rate of 50.57% and a task score of 57.26, outperforming the strongest evaluated baseline, WorldScape-R2SI [28], by 11.22 percentage points and 10.68 points, respectively. Figure 1c presents the comparison\nacross five task categories. It also achieves the lowest end-to-end episode latency and online token consumption among the evaluated methods (Fig. 1b), reducing them by 80.4% and 85.1% relative to the GPT-6 Astra agent [51].\nOur contributions are threefold:",
        "chinese": "我们提出**AoG**，一种自我改进的harness，使编程Agent能够在整个执行过程中监测并协助冻结的机器人策略（图1a）。不断演化的规划器根据物理状态，以及恢复和完成任务可用的时间来分配控制权。耦合的内层RSI循环分别改进何时介入、怎样恢复和何时让策略继续。Agent从恢复之后的结果中学习，利用完整轨迹改进规划器和内层循环。因此，恢复能力与控制权分配共同演化：更好的恢复改变规划器的选择，而由此产生的执行又为两者的进一步改进提供新经验。\n\n在RoboDojo-Sim[3]上，AoG达到50.57%的成功率和57.26的任务得分，比所评估的最强基线WorldScape-R2SI[28]分别高11.22个百分点和10.68分。图1c给出五类任务的对比。它在所评估方法中还具有最低的episode端到端时延和在线token消耗（图1b），相较GPT-6 Astra Agent[51]分别降低80.4%和85.1%。\n\n我们的贡献有三点：",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b011",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We introduce **AoG**, a physical RSI framework that learns when to intervene, how to recover, and when to return control to a frozen policy under physical time constraints.",
        "chinese": "我们提出**AoG**，一个物理RSI框架，在物理时间约束下学习何时介入、怎样恢复，以及何时将控制权交还给冻结策略。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b012",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We develop a mechanism that jointly evolves control allocation and recovery programs from complete trajectories, learning how the agent can complement a frozen policy and restore conditions for continued task execution.",
        "chinese": "我们提出利用完整轨迹联合演化控制权分配与恢复程序的机制，学习Agent怎样补充冻结策略的能力，并恢复让任务继续执行所需的条件。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b013",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "AoG improves success rate and task score over the strongest evaluated baseline by 11.22 percentage points and 10.68 points, while reducing end-to-end episode latency by 80.4% and online token consumption by 85.1% relative to the GPT-6 Astra agent.",
        "chinese": "AoG相较所评估的最强基线，将成功率和任务得分分别提高11.22个百分点和10.68分；相较GPT-6 Astra Agent，将episode端到端时延和在线token消耗分别降低80.4%和85.1%。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2",
    "titleEn": "2  Related Work",
    "titleZh": "2 相关工作",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b014",
        "sectionId": "S2",
        "kind": "heading",
        "english": "**2  Related Work**",
        "chinese": "2 相关工作",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS1",
    "titleEn": "2.1  Robot Foundation Policies and Programmatic Control",
    "titleZh": "2.1 机器人基础策略与程序化控制",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b015",
        "sectionId": "S2.SS1",
        "kind": "heading",
        "english": "**2.1  Robot Foundation Policies and Programmatic Control**",
        "chinese": "2.1 机器人基础策略与程序化控制",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b016",
        "sectionId": "S2.SS1",
        "kind": "paragraph",
        "english": "Robot foundation policies learn reusable visuomotor behavior through large-scale pretraining [10], drawing on vision–language representations in VLA models [54, 17, 33, 35] and video prediction priors in world action models [12, 18].\nSpatial action representations and language or multimodal conditioning support manipulation [50, 40, 16], while diffusion policies [4] and action chunking [53] model continuous action sequences for coordinated execution.\nProgrammatic approaches express behavior through executable logic: Code as Policies [20] composes perception and control APIs, while ProgPrompt [41] grounds generated programs in available actions and objects.\nVoxPoser [14] and ReKep [15] further connect language reasoning to motion generation through 3D value maps and relational keypoint constraints, respectively.\nOur focus is how programmatic recovery can complement a frozen policy and restore conditions for its continued execution.",
        "chinese": "机器人基础策略通过大规模预训练学习可复用的视觉运动行为[10]；VLA使用视觉语言表示[54,17,33,35]，世界—动作模型使用视频预测先验[12,18]。空间动作表示、语言或多模态条件为操作提供支持[50,40,16]，而扩散策略[4]和动作分块[53]建模连续动作序列，以实现协调执行。程序化方法通过可执行逻辑表达行为：Code as Policies[20]组合感知与控制API，ProgPrompt[41]则把生成程序落实到可用动作和对象上。VoxPoser[14]和ReKep[15]进一步分别通过三维价值图与关系关键点约束，把语言推理连接到运动生成。我们关注的是程序化恢复如何补充冻结策略，并恢复让策略继续执行所需的条件。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS2",
    "titleEn": "2.2  Runtime Orchestration of Robot Policies",
    "titleZh": "2.2 机器人策略的运行时协调",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b017",
        "sectionId": "S2.SS2",
        "kind": "heading",
        "english": "**2.2  Runtime Orchestration of Robot Policies**",
        "chinese": "2.2 机器人策略的运行时协调",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b018",
        "sectionId": "S2.SS2",
        "kind": "paragraph",
        "english": "SayCan [1] grounds skill selection in learned affordances, while Inner Monologue [13] incorporates execution feedback into replanning.\nRelated agent architectures interleave reasoning with action [47] or invoke deliberative planning alongside fast learned behavior [22].\nIn robotics, uncertainty-aware help requests [36], experience-based failure diagnosis [23], and language corrections [37] guide execution revision; corrective interactions can also improve subsequent decisions [38, 21].\nHarness VLA [52] combines frozen policies for contact-rich behavior with analytic primitives for non-contact motion.\nHarnessWAM [11] couples frequent progress estimation with event-triggered task management, while DynaHarness [5] uses execution contracts to govern heterogeneous capabilities.\nFor execution timing, slow-fast visual–tactile policies [46] separate trajectory generation from rapid contact feedback, while real-time chunking (RTC) [2] overlaps action generation with execution to accommodate inference latency.\nAction-chunk continuity alone does not establish whether a recovery remains feasible when an agent decision takes effect. We study policy–agent control transfers under these physical time constraints.",
        "chinese": "SayCan[1]用学习到的可供性约束技能选择，Inner Monologue[13]则将执行反馈纳入重新规划。相关Agent架构将推理与行动交替进行[47]，或在快速学习型行为之外调用审慎规划[22]。在机器人领域，考虑不确定性的求助[36]、基于经验的失败诊断[23]和语言修正[37]指导执行修改；纠正性交互也能改进后续决策[38,21]。Harness VLA[52]将处理接触丰富行为的冻结策略，与处理非接触运动的解析primitive结合。HarnessWAM[11]把高频进度估计与事件触发的任务管理结合，DynaHarness[5]则用执行契约管理异构能力。对于执行时序，慢—快视觉触觉策略[46]将轨迹生成与快速接触反馈分开，实时分块（RTC）[2]让动作生成与执行重叠，以容纳推理延迟。仅保证动作块连续，并不能判断Agent决策生效时恢复是否仍可行。我们研究这些物理时间约束下的策略—Agent控制权交接。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS3",
    "titleEn": "2.3  Physical Recursive Self-Improvement",
    "titleZh": "2.3 物理递归自我改进",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b019",
        "sectionId": "S2.SS3",
        "kind": "heading",
        "english": "**2.3  Physical Recursive Self-Improvement**",
        "chinese": "2.3 物理递归自我改进",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b020",
        "sectionId": "S2.SS3",
        "kind": "paragraph",
        "english": "Agent self-improvement uses reflective memory [39] and iterative self-feedback [27], executable skill accumulation [43], or reward-program optimization from training feedback [26].\nIn physical environments, Physical RSI 1.0 [29], ASPIRE [25], and EmbodiedEvo [19] accumulate skills and execution knowledge for subsequent tasks.\nWorldScape-R2SI [28] improves skills and reactive-model weights through an outer recursion agent.\nBeyond skill acquisition, Zetta [6] evolves runtime critics and recovery programs while retaining fixed high-level arbitration.\nSERA [7] improves history-dependent planning by revising its task-context harness from rollouts, although planning updates remain tied to execution-round boundaries.\nRoboDoctor [49] links action diagnosis and physical correction through reusable experience, while retaining the HYBRID/DIRECT mode selected after warmup.\nWe study the joint improvement of scheduling and recovery for continuous physical execution, using subsequent policy execution to assess their collaboration.",
        "chinese": "Agent自我改进使用反思记忆[39]与迭代自反馈[27]、可执行技能积累[43]，或依据训练反馈优化奖励程序[26]。在物理环境中，Physical RSI 1.0[29]、ASPIRE[25]和EmbodiedEvo[19]积累供后续任务使用的技能与执行知识。WorldScape-R2SI[28]通过外层递归Agent改进技能与反应式模型权重。除技能获取以外，Zetta[6]演化运行时critic与恢复程序，但保持固定的高层仲裁。SERA[7]依据rollout修改任务上下文harness，改善依赖历史的规划，不过规划更新仍与执行轮次边界绑定。RoboDoctor[49]通过可复用经验连接动作诊断与物理纠正，但保持热身后选定的HYBRID/DIRECT模式。我们研究连续物理执行中调度与恢复的共同改进，并用后续策略执行来评价二者的协作。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3",
    "titleEn": "3  Method",
    "titleZh": "3 方法",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b021",
        "sectionId": "S3",
        "kind": "heading",
        "english": "**3  Method**",
        "chinese": "3 方法",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b022",
        "sectionId": "S3",
        "kind": "figure-caption",
        "english": "Figure 2: \nThe planner coordinates agent observation and reasoning with\nongoing frozen-policy execution on a shared physical clock.\nTemporal observations identify unmet object-level expectations\nand guide intervention at $t_{0}$.\nRecovery programs check grasp retention and object support,\nwhile handover at $t_{1}$ requires the physical prerequisites\nfor the next policy subgoal.\nSubsequent policy execution reveals whether the recovered\nstate supports continued task progress.\nAcross RSI rounds, the agent uses this evidence within complete\ntrajectories to jointly revise planner guidance, intervention\nrules, recovery programs, and handover conditions.",
        "chinese": "图2：规划器在共享物理时钟上协调Agent观察、推理与持续进行的冻结策略执行。时序观测发现尚未实现的对象级预期，并指导在 $t_0$ 介入。恢复程序检查抓取是否保持、对象是否获得支撑，而在 $t_1$ 交还控制要求下一策略子目标的物理前提成立。随后的策略执行揭示恢复后的状态能否支持任务继续推进。跨RSI轮次，Agent将这些证据放回完整轨迹中，联合修改规划指导、介入规则、恢复程序和交还条件。",
        "evidenceKeys": [
          "Fig. 2"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-2.png",
        "imageAlt": "图2：规划器在共享物理时钟上协调Agent观察、推理与持续进行的冻结策略执行。时序观测发现尚未实现的对象级预期，并指导在 $t_0$ 介入。恢复程序检查抓取是否保持、对象是否获得支撑，而在 $t_1$ 交还控制要求下一策略子目标的物理前提成立。随后的策略执行揭示恢复后的状态能否支持任务继续推进。跨RSI轮次，Agent将这些证据放回完整轨迹中，联合修改规划指导、介入规则、恢复程序和交还条件。"
      },
      {
        "id": "agent-on-guard-b023",
        "sectionId": "S3",
        "kind": "paragraph",
        "english": "AoG organizes policy–agent collaboration into an outer planning loop and three inner loops for intervention, recovery, and resumption (Fig. 2). The outer planner allocates control under physical time constraints; the inner loops refine when to intervene, how to recover, and when the policy can resume. Across rounds, the programming agent uses execution feedback to revise the guidance, decision rules, and recovery programs underlying both levels.",
        "chinese": "AoG把策略—Agent协作组织为一个外层规划循环，以及负责介入、恢复和继续执行的三个内层循环（图2）。外层规划器在物理时间约束下分配控制权；内层循环改进何时介入、怎样恢复和何时让策略继续。跨轮次，编程Agent利用执行反馈修订这两个层级所依赖的指导、决策规则和恢复程序。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS1",
    "titleEn": "3.1  Control Allocation under Runtime Constraints",
    "titleZh": "3.1 运行时约束下的控制权分配",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b024",
        "sectionId": "S3.SS1",
        "kind": "heading",
        "english": "**3.1  Control Allocation under Runtime Constraints**",
        "chinese": "3.1 运行时约束下的控制权分配",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b025",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "Policy execution continues while the agent observes and reasons. Acting as the planner, the agent uses RGB observations, public robot state, action history, and previous handover feedback to choose continued policy execution, inspection, or recovery, without privileged simulator state. Its plan records subgoals, completion conditions, controller assignments, and estimated action requirements. The planner accounts for actions consumed during reasoning and the budget needed for recovery and subsequent policy execution. Loss of grasp or support can make a planned recovery infeasible even with budget remaining.",
        "chinese": "Agent观察和推理时，策略执行仍在继续。Agent作为规划器，使用RGB观测、公开机器人状态、动作历史和先前的交还反馈，选择继续策略执行、检查或恢复，而不使用特权仿真状态。计划记录子目标、完成条件、控制器分配及估计所需动作。规划器考虑推理期间消耗的动作，以及恢复和后续策略执行需要的预算。即使还有剩余预算，失去抓取或支撑也可能让计划中的恢复无法实现。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b026",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "The host checks planner-specified monitors using public robot state and image-region or shape-matching signals after each confirmed policy action, allowing agent review before an action block finishes. At takeover, it clears queued policy actions; after handover, the policy generates fresh actions from updated observations.\nFor a recovery followed by handover in RSI round $k$, let $t_{o}$, $t_{0}$, and $t_{1}$ denote observation, takeover, and handover times. The physical state $s_{t}$ evolves as",
        "chinese": "host在每个已确认的策略动作之后，利用公开机器人状态、图像区域或形状匹配信号，检查规划器指定的监测条件，因此可以在动作块结束前触发Agent复核。接管时清空排队的策略动作；交还后策略根据更新观测生成新动作。\n\n对于第 $k$ 轮RSI中一次随后交还控制的恢复过程，令 $t_o$、$t_0$和 $t_1$分别表示观察、接管与交还时间。物理状态 $s_t$ 按下式演化：",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b027",
        "sectionId": "S3.SS1",
        "kind": "equation",
        "english": "$$\ns_{t_0}=\\Phi_\\pi(s_{t_o},t_0-t_o),\\qquad s_{t_1}=\\Phi_{r_k}(s_{t_0},t_1-t_0)\\in\\mathcal C_{\\pi,k}.\n$$\n(1)",
        "chinese": "$$\ns_{t_0}=\\Phi_\\pi(s_{t_o},t_0-t_o),\\qquad s_{t_1}=\\Phi_{r_k}(s_{t_0},t_1-t_0)\\in\\mathcal C_{\\pi,k}.\n$$\n(1)",
        "evidenceKeys": [
          "Eq. 1"
        ]
      },
      {
        "id": "agent-on-guard-b028",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "Here, $\\Phi_{c}(s,\\Delta t)$ denotes state evolution during execution by controller $c$ over elapsed time $\\Delta t$, $\\pi$ is the frozen policy, and $r_{k}$ is the recovery program. The set $\\mathcal{C}_{\\pi,k}$ contains states accepted by the current handover conditions for the policy’s next subgoal.",
        "chinese": "这里，$\\Phi_c(s,\\Delta t)$表示控制器 $c$ 执行历时 $\\Delta t$ 期间的状态演化，$\\pi$为冻结策略，$r_k$为恢复程序。集合 $\\mathcal C_{\\pi,k}$包含当前交还条件所接受、适合策略下一子目标的状态。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS2",
    "titleEn": "3.2  Recovery for Policy Resumption",
    "titleZh": "3.2 为策略继续执行而恢复",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b029",
        "sectionId": "S3.SS2",
        "kind": "heading",
        "english": "**3.2  Recovery for Policy Resumption**",
        "chinese": "3.2 为策略继续执行而恢复",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b030",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Intervention.**\nAt each review, the agent compares expected object changes with current observations to choose continued execution, inspection, or repair. The decision accounts for evidence of progress, observable risk, and applicable failure experience. When the policy continues, the agent specifies the expected next effect, updates the monitoring conditions, and schedules the next review accordingly. Uncertain evidence can motivate further inspection, while previously learned failure conditions can support proactive takeover when matched by current observations.",
        "chinese": "**介入。** 每次复核时，Agent把预期对象变化与当前观测比较，以选择继续执行、检查或修复。决策考虑进展证据、可观察风险及适用的失败经验。当策略继续时，Agent指定预期的下一个效果，更新监测条件，并据此安排下一次复核。证据不确定时可进一步检查；当当前观测符合先前学到的失败条件时，则可以主动接管。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b031",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Recovery.**\nRecovery addresses one physical bottleneck at a time, targeting the conditions required for the policy to continue its next subgoal. The agent works in a persistent Python session, selects applicable programs and experience, and adapts\nthe recovery code to the current scene. Before execution, the agent specifies the expected object changes. It executes short action sequences and checks their effects against these expectations, revising the program when execution does not produce the expected change. Recovery preserves completed subgoals and physical conditions needed for subsequent execution. The agent may complete the current subgoal or retain control through task completion when the policy cannot yet continue effectively, subject to the remaining budget.",
        "chinese": "**恢复。** 恢复一次处理一个物理瓶颈，目标是满足策略继续下一子目标所需的条件。Agent在持久Python会话中工作，选择适用程序与经验，并让恢复代码适应当前场景。执行前，Agent明确预期对象变化。它执行短动作序列并按预期检查效果；若没有产生预期变化，就修改程序。恢复保留已完成子目标及后续执行需要的物理条件。如果策略暂时还不能有效继续，Agent可以完成当前子目标，或者在剩余预算允许时一直保持控制直到任务结束。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b032",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Resumption.**\nThe agent checks whether the observed object and robot states satisfy the prerequisites of the next policy subgoal and specifies the expected policy progress. After handover, the agent checks whether the repair remains effective, whether the policy advances the subgoal, and whether the original failure recurs. These observations determine whether policy execution continues or further inspection or recovery is needed.",
        "chinese": "**继续执行。** Agent检查观测到的对象与机器人状态，是否满足下一策略子目标的前提，并明确期望策略取得的进展。交还后，Agent检查修复是否仍然有效、策略是否推进子目标，以及原始故障是否复发。这些观测决定继续策略执行，还是进一步检查或恢复。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS3",
    "titleEn": "3.3  Evolving Policy–Agent Coordination",
    "titleZh": "3.3 演化策略与Agent的协作",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b033",
        "sectionId": "S3.SS3",
        "kind": "heading",
        "english": "**3.3  Evolving Policy–Agent Coordination**",
        "chinese": "3.3 演化策略与Agent的协作",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b034",
        "sectionId": "S3.SS3",
        "kind": "paragraph",
        "english": "The programming agent jointly revises planner guidance, intervention rules and monitors, recovery programs, and handover conditions. It develops reusable procedures during physical execution, then consolidates them at episode termination using the complete trajectory and final outcome. This review connects each intervention to subsequent policy progress, failure recurrence, and action consumption, informing both program revisions and future control allocation.",
        "chinese": "编程Agent联合修订规划指导、介入规则与监测器、恢复程序以及交还条件。它在物理执行过程中形成可复用程序，并在episode结束时利用完整轨迹和最终结果加以整理。复盘把每次介入与后续策略进展、故障复发和动作消耗联系起来，同时为程序修订和今后的控制权分配提供依据。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b035",
        "sectionId": "S3.SS3",
        "kind": "paragraph",
        "english": "The agent uses local recovery effects and subsequent policy execution to guide revisions. A program that fails to produce the expected object change requires changes to its procedure or applicability conditions. When the correction holds but the policy cannot advance, the agent instead reexamines the recovery endpoint, handover prerequisites, and whether to retain control longer. When intervention begins after necessary physical conditions have been lost, the agent revises monitoring conditions and review timing. Action consumption informs recovery limits and the budget reserved for policy continuation. The agent retains useful procedures with their applicable conditions and counterexamples from failed attempts.",
        "chinese": "Agent同时利用局部恢复效果和后续策略执行来指导修订。程序若未能产生预期对象变化，就需要修改步骤或适用条件。如果纠正效果仍在但策略无法推进，Agent则重新检查恢复终点、交还前提，以及是否应更久地保留控制权。如果介入开始时必要的物理条件已经丢失，Agent就修改监测条件与复核时机。动作消耗用于决定恢复上限及为后续策略保留的预算。Agent保存有用程序，同时保存其适用条件与失败尝试提供的反例。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b036",
        "sectionId": "S3.SS3",
        "kind": "paragraph",
        "english": "Revised recovery programs $r_{k}$ change the time and physical conditions required to restore policy execution, while updated handover conditions $\\mathcal{C}_{\\pi,k}$ change which states are accepted for policy resumption. These changes guide the planner’s controller assignments and intervention timing. The resulting control decisions expose recovery programs to different starting states, and their outcomes inform further revisions to both levels. Each round inherits the revised guidance and programs. Both models retain fixed weights throughout RSI. During evaluation, shared guidance and experience remain frozen; scene-specific code adaptation and feedback stay within the current episode.",
        "chinese": "修订后的恢复程序 $r_k$ 改变了恢复策略执行所需的时间和物理条件，更新后的交还条件 $\\mathcal C_{\\pi,k}$ 则改变了哪些状态可被接受为策略重新开始的状态。这些变化指导规划器分配控制器和安排介入时机。由此产生的控制决策让恢复程序面对不同起始状态，其结果又推动两个层级继续修订。每轮都继承修订后的指导和程序。两个模型在整个RSI过程中都保持权重固定。评估时，共享指导与经验冻结；针对当前场景的代码适应与反馈仅保留在当前episode内。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4",
    "titleEn": "4  Experiments",
    "titleZh": "4 实验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b037",
        "sectionId": "S4",
        "kind": "heading",
        "english": "**4  Experiments**",
        "chinese": "4 实验",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b038",
        "sectionId": "S4",
        "kind": "table",
        "english": "Table 1: **Main results on RoboDojo-Sim.**\nWe report Score and success rate (SR, %) across five capability\ndimensions and their macro-average (Overall).\nHigher is better for both metrics.\nGeneralization combines the standard and randomized settings.\n\n| **Method** | **Type** | **Overall** | **Overall** | **Generalization** | **Generalization** | **Precision** | **Precision** | **Long-Horizon** | **Long-Horizon** | **Memory** | **Memory** | **Open** | **Open** |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| **Method** | **Type** | Score | SR (%) | Score | SR (%) | Score | SR (%) | Score | SR (%) | Score | SR (%) | Score | SR (%) |\n| $\\pi_{0.5}$ [34] | VLA | 11.44 | 6.93 | 13.38 | 8.17 | 12.40 | 5.50 | 23.54 | 14.67 | 5.89 | 4.67 | 1.98 | 1.67 |\n| Xiaomi-Robotics-1 [45] | VLA | 20.07 | 13.93 | 23.54 | 17.00 | 26.69 | 18.83 | 38.39 | 23.67 | 7.81 | 6.56 | 3.94 | 3.58 |\n| GR00T-N1.7 [24] | VLA | 2.85 | 1.31 | 2.16 | 1.22 | 2.54 | 0.67 | 8.30 | 3.58 | 1.06 | 0.89 | 0.18 | 0.17 |\n| VPP2 [12] | WAM | 39.26 | 32.26 | 36.38 | 29.50 | 43.03 | 35.17 | 56.28 | 37.00 | 56.01 | 55.56 | 4.61 | 4.08 |\n| GPT-6 Astra [51] | Agent | 28.97 | 22.48 | 33.36 | 30.50 | 12.65 | 4.00 | 21.45 | 8.25 | 43.04 | 38.67 | 34.36 | 31.00 |\n| PhysicalRSI 1.0 [29] | Agent + VLA | 36.27 | 31.38 | 21.30 | 15.62 | 38.05 | 32.50 | 46.37 | 37.33 | 46.74 | 46.56 | 28.88 | 24.92 |\n| EmbodiedEvo [19] | Agent | 45.08 | 38.95 | 35.22 | 30.83 | 25.15 | 16.25 | 33.83 | 21.75 | 79.40 | 76.67 | 51.81 | 49.25 |\n| WorldScape-R2SI [28] | Agent + WAM | 46.58 | 39.35 | 42.95 | 35.83 | 23.51 | 15.50 | 51.48 | 34.25 | 65.78 | 63.67 | 49.16 | 47.50 |\n| **AoG (Ours)** | **Agent + WAM** | **57.26** | **50.57** | **51.60** | **43.83** | **44.08** | **36.25** | **57.65** | **44.50** | **79.93** | **78.00** | **53.04** | **50.25** |",
        "chinese": "表1：**RoboDojo-Sim主要结果。** 我们报告五个能力维度的Score与成功率SR（%），及其宏平均Overall。两项指标均越高越好。泛化合并标准与随机化设置。\n\n| **方法** | **类型** | **总体** | **总体** | **泛化** | **泛化** | **精度** | **精度** | **长时程** | **长时程** | **记忆** | **记忆** | **开放** | **开放** |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| **方法** | **类型** | 得分 | 成功率（%） | 得分 | 成功率（%） | 得分 | 成功率（%） | 得分 | 成功率（%） | 得分 | 成功率（%） | 得分 | 成功率（%） |\n| $\\pi_{0.5}$ [34] | VLA | 11.44 | 6.93 | 13.38 | 8.17 | 12.40 | 5.50 | 23.54 | 14.67 | 5.89 | 4.67 | 1.98 | 1.67 |\n| Xiaomi-Robotics-1 [45] | VLA | 20.07 | 13.93 | 23.54 | 17.00 | 26.69 | 18.83 | 38.39 | 23.67 | 7.81 | 6.56 | 3.94 | 3.58 |\n| GR00T-N1.7 [24] | VLA | 2.85 | 1.31 | 2.16 | 1.22 | 2.54 | 0.67 | 8.30 | 3.58 | 1.06 | 0.89 | 0.18 | 0.17 |\n| VPP2 [12] | WAM | 39.26 | 32.26 | 36.38 | 29.50 | 43.03 | 35.17 | 56.28 | 37.00 | 56.01 | 55.56 | 4.61 | 4.08 |\n| GPT-6 Astra [51] | Agent | 28.97 | 22.48 | 33.36 | 30.50 | 12.65 | 4.00 | 21.45 | 8.25 | 43.04 | 38.67 | 34.36 | 31.00 |\n| PhysicalRSI 1.0 [29] | Agent + VLA | 36.27 | 31.38 | 21.30 | 15.62 | 38.05 | 32.50 | 46.37 | 37.33 | 46.74 | 46.56 | 28.88 | 24.92 |\n| EmbodiedEvo [19] | Agent | 45.08 | 38.95 | 35.22 | 30.83 | 25.15 | 16.25 | 33.83 | 21.75 | 79.40 | 76.67 | 51.81 | 49.25 |\n| WorldScape-R2SI [28] | Agent + WAM | 46.58 | 39.35 | 42.95 | 35.83 | 23.51 | 15.50 | 51.48 | 34.25 | 65.78 | 63.67 | 49.16 | 47.50 |\n| **AoG（本文）** | **Agent + WAM** | **57.26** | **50.57** | **51.60** | **43.83** | **44.08** | **36.25** | **57.65** | **44.50** | **79.93** | **78.00** | **53.04** | **50.25** |",
        "evidenceKeys": [
          "Table 1"
        ]
      }
    ]
  },
  {
    "id": "S4.SS1",
    "titleEn": "4.1  Experimental Setup",
    "titleZh": "4.1 实验设置",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b039",
        "sectionId": "S4.SS1",
        "kind": "heading",
        "english": "**4.1  Experimental Setup**",
        "chinese": "4.1 实验设置",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b040",
        "sectionId": "S4.SS1",
        "kind": "paragraph",
        "english": "**Benchmark and tasks.**\nWe evaluate AoG on RoboDojo-Sim [3],\na simulation benchmark for bimanual manipulation with the ARX X5\nrobot. The benchmark comprises 42 tasks across five capability\ndimensions: Generalization (12 tasks), Precision (8 tasks),\nLong-Horizon (8 tasks), Memory (6 tasks), and Open (8 tasks).\nThese dimensions assess robustness to scene variations, precise\nphysical interaction, multi-step execution, history-dependent\ndecision-making, and open-vocabulary instruction following,\nrespectively.\nWe additionally evaluate AoG on the 50-task\nmulti-task benchmark of RoboCasa365 [30],\ncomprising 18 Atomic-Seen, 16 Composite-Seen, and\n16 Composite-Unseen tasks.",
        "chinese": "**基准与任务。** 我们在RoboDojo-Sim[3]上评估AoG，这是使用ARX X5机器人的双臂操作仿真基准。基准包含五个能力维度的42项任务：泛化12项、精度8项、长时程8项、记忆6项及开放能力8项。这五个维度分别衡量对场景变化的鲁棒性、精确物理交互、多步执行、依赖历史的决策以及开放词汇指令遵循。我们还在RoboCasa365[30]的50任务多任务基准上评估AoG，其中包含18项已见原子任务、16项已见组合任务和16项未见组合任务。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b041",
        "sectionId": "S4.SS1",
        "kind": "paragraph",
        "english": "**Baselines and configurations.**\nWe compare AoG with representative VLA, WAM, and agent-based\nmethods. VLA baselines include\n$\\pi_{0.5}$ [34],\nXiaomi-Robotics-1 [45], and\nGR00T-N1.7 [24].\nWe include VPP2 [12] as a WAM baseline.\nAgent-based baselines comprise\nGPT-6 Astra [51] and\nEmbodiedEvo [19].\nWe additionally compare with\nPhysicalRSI 1.0 [29] and WorldScape-R2SI [28],\nwhich combine an agent with a VLA and a WAM policy, respectively.\nOn RoboDojo-Sim, AoG pairs VPP2 with\nGPT-6 Astra [32] (xhigh).\nOn RoboCasa365, it pairs Xiaomi-Robotics-1 with either\nGPT-6 Astra (xhigh) or GPT-6.1 Sol [31] (xhigh).\nWe evolve the harness separately for each benchmark and policy–agent configuration over five cumulative RSI rounds.",
        "chinese": "**基线与配置。** 我们将AoG与代表性VLA、WAM和Agent方法比较。VLA基线包括π0.5[34]、Xiaomi-Robotics-1[45]与GR00T-N1.7[24]。WAM基线采用VPP2[12]。Agent基线包括GPT-6 Astra[51]与EmbodiedEvo[19]。此外还比较PhysicalRSI 1.0[29]和WorldScape-R2SI[28]，二者分别将Agent与VLA、WAM策略结合。在RoboDojo-Sim中，AoG将VPP2与GPT-6 Astra[32]（xhigh）配对。在RoboCasa365中，则将Xiaomi-Robotics-1与GPT-6 Astra（xhigh）或GPT-6.1 Sol[31]（xhigh）配对。每个基准及策略—Agent配置分别经过五轮累计RSI来演化harness。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b042",
        "sectionId": "S4.SS1",
        "kind": "paragraph",
        "english": "**Evaluation protocol and metrics.**\nWe evaluate AoG on all 42 RoboDojo-Sim tasks\nwith 50 episodes per task, including 25 standard and\n25 randomized episodes for each Generalization task.\nWe retain the benchmark’s action budgets and success\ncriteria.\nTo limit evaluation cost, we use a development evaluation set for ablations and analyses, covering all 42 tasks with five scenes per task (210 episodes per configuration). Each Generalization task includes three standard and two randomized scenes.\nThe evolved harness and accumulated experience remain\nfrozen during evaluation, with no experience updates\nacross test episodes or environment resets within an episode.\nWe report Score (0–100), which measures task completion\nincluding partial progress, and success rate (SR, %),\nthe percentage of episodes achieving full task success.\nOverall is the unweighted mean of the five\ncapability-level scores and success rates.\nFor RoboCasa365, we evaluate 50 episodes per task and\nreport success rates for each split and the overall\nmean across all 50 tasks.",
        "chinese": "**评估协议与指标。** 我们在全部42项RoboDojo-Sim任务上评估AoG，每项50个episode，其中每项泛化任务包含25个标准和25个随机化episode。我们保留基准原有的动作预算和成功标准。为限制评估成本，消融与分析使用覆盖全部42任务、每任务5场景的开发评估集，每个配置共210个episode。每项泛化任务包括3个标准和2个随机化场景。评估期间，演化后的harness和累计经验保持冻结，测试episode之间不更新经验，单个episode内也不重置环境。我们报告Score（0–100）以衡量包括部分进展在内的任务完成程度，并报告成功率SR（%），即完整完成任务的episode比例。Overall是五个能力维度得分和成功率的非加权平均。RoboCasa365同样每任务评估50个episode，报告各划分的成功率以及全部50任务的总体均值。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS2",
    "titleEn": "4.2  Main Results",
    "titleZh": "4.2 主要结果",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b043",
        "sectionId": "S4.SS2",
        "kind": "heading",
        "english": "**4.2  Main Results**",
        "chinese": "4.2 主要结果",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b044",
        "sectionId": "S4.SS2",
        "kind": "paragraph",
        "english": "**Overall performance.**\nAoG achieves 50.57% SR and 57.26 Score on RoboDojo-Sim, exceeding the strongest evaluated baseline by 11.22 percentage points and 10.68 points, respectively (Table 1). VPP2 performs better than EmbodiedEvo on Precision and Long-Horizon, while EmbodiedEvo is stronger on Open and Memory. AoG outperforms both across these categories, suggesting that the policy’s standalone performance understates the reach of its learned manipulation skills. Agent-guided planning and recovery help make these skills effective in situations the policy struggles to handle independently.\nOn RoboCasa365, AoG improves Xiaomi-Robotics-1 across all three splits with both GPT-6 Astra and GPT-6.1 Sol (Table 2). Both configurations yield larger gains on composite tasks, particularly Composite-Unseen. These tasks require individual manipulation skills to remain effective across successive stages, where an earlier execution error can prevent later actions from succeeding. The concentration of gains on these tasks suggests that agent-guided planning and recovery help the policy carry its existing skills through longer and unfamiliar task compositions.",
        "chinese": "**总体表现。** AoG在RoboDojo-Sim上取得50.57%的SR和57.26的Score，比所评估最强基线分别高11.22个百分点和10.68分（表1）。VPP2在精度和长时程上优于EmbodiedEvo，而EmbodiedEvo在开放能力和记忆上更强。AoG在这些类别上都优于二者，说明策略独立运行时的表现低估了其已学操作技能所能发挥的范围。Agent引导的规划与恢复，帮助这些技能在策略独自难以处理的情形中发挥作用。\n\n在RoboCasa365中，无论搭配GPT-6 Astra还是GPT-6.1 Sol，AoG都在三个划分上改善Xiaomi-Robotics-1（表2）。两种配置在组合任务、特别是未见组合任务上获得更大提升。这些任务要求单项操作技能在连续阶段中一直有效，而早期执行错误可能使后续动作无法成功。收益集中在这些任务上，说明Agent引导的规划和恢复有助于策略在更长、陌生的任务组合中持续发挥现有技能。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b045",
        "sectionId": "S4.SS2",
        "kind": "table",
        "english": "Table 2: \nSuccess rates (%) on RoboCasa365 with Xiaomi-Robotics-1\nas the frozen base policy and two programming agents.\nOverall is the mean success rate across all 50 tasks.\n\n\n| Method | Atomic Seen | Composite Seen | Composite Unseen | Overall |\n| --- | --- | --- | --- | --- |\n| Xiaomi-Robotics-1 [45] | 80.2 | 57.1 | 32.1 | 57.4 |\n| Ours (GPT-6 Astra) | **88.1** | **68.8** | **49.6** | **69.6** |\n| Ours (GPT-6.1 Sol) | 84.0 | 63.9 | 40.8 | 63.7 |",
        "chinese": "表2：以Xiaomi-Robotics-1为冻结基础策略、搭配两个编程Agent时，RoboCasa365成功率（%）。Overall为全部50项任务的平均成功率。\n\n| 方法 | 已见原子任务 | 已见组合任务 | 未见组合任务 | 总体 |\n| --- | --- | --- | --- | --- |\n| Xiaomi-Robotics-1 [45] | 80.2 | 57.1 | 32.1 | 57.4 |\n| 本文（GPT-6 Astra） | **88.1** | **68.8** | **49.6** | **69.6** |\n| 本文（GPT-6.1 Sol） | 84.0 | 63.9 | 40.8 | 63.7 |",
        "evidenceKeys": [
          "Table 2"
        ]
      },
      {
        "id": "agent-on-guard-b046",
        "sectionId": "S4.SS2",
        "kind": "figure-caption",
        "english": "Figure 3: \n**Qualitative comparison on bimanual key insertion.**\nSequences progress from left to right.\nTop: the standalone agent retries a failed transfer and\nbrings the key toward the lock, but loses stable grasp\nduring reorientation.\nMiddle: the standalone policy drops the key during transfer\nyet continues toward the lock with an empty gripper.\nBottom: AoG corrects the receiving grasp after a\nfailed transfer, retains the key through reorientation\nand approach, and completes insertion.\nInsets and wrist views show key retention and contact details.",
        "chinese": "图3：**双臂钥匙插入的定性对比。** 序列从左向右推进。上：独立Agent重试失败的交接并把钥匙移向锁，却在重新调整朝向时失去稳定抓取。中：独立策略在交接中掉落钥匙，仍用空夹爪向锁移动。下：AoG在交接失败后修正接收端抓取，在调整朝向和接近过程中保留钥匙，并完成插入。局部放大图与腕部视角显示钥匙保持和接触细节。",
        "evidenceKeys": [
          "Fig. 3"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-3.png",
        "imageAlt": "图3：**双臂钥匙插入的定性对比。** 序列从左向右推进。上：独立Agent重试失败的交接并把钥匙移向锁，却在重新调整朝向时失去稳定抓取。中：独立策略在交接中掉落钥匙，仍用空夹爪向锁移动。下：AoG在交接失败后修正接收端抓取，在调整朝向和接近过程中保留钥匙，并完成插入。局部放大图与腕部视角显示钥匙保持和接触细节。"
      },
      {
        "id": "agent-on-guard-b047",
        "sectionId": "S4.SS2",
        "kind": "figure-caption",
        "english": "Figure 4: Success rates (SR, %) on RoboDojo-Sim\nOpen (a,b) and Generalization (c,d) tasks.\n(a) Solve Equation requires selecting and placing\nthe correct missing number or operator.\n(b) Language Classification requires sorting unseen\nobjects into baskets according to language-specified\ncategory assignments.\n(c) Stack Bowls requires stacking three bowls upright.\n(d) Stack Blocks requires stably stacking three\ndifferently textured blocks.\nLines in (c,d) connect results under standard and\nrandomized settings.",
        "chinese": "图4：RoboDojo-Sim开放能力（a、b）与泛化（c、d）任务的成功率（SR，%）。(a)解方程要求选择并放置缺失的正确数字或运算符。(b)语言分类要求按照语言指定的类别分配，把未见对象放入相应篮子。(c)叠碗要求将三个碗正放叠起。(d)叠积木要求稳定叠起三个纹理不同的积木。(c、d)中的线连接标准与随机化设置的结果。",
        "evidenceKeys": [
          "Fig. 4"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-4.svg",
        "imageAlt": "图4：RoboDojo-Sim开放能力（a、b）与泛化（c、d）任务的成功率（SR，%）。(a)解方程要求选择并放置缺失的正确数字或运算符。(b)语言分类要求按照语言指定的类别分配，把未见对象放入相应篮子。(c)叠碗要求将三个碗正放叠起。(d)叠积木要求稳定叠起三个纹理不同的积木。(c、d)中的线连接标准与随机化设置的结果。"
      },
      {
        "id": "agent-on-guard-b048",
        "sectionId": "S4.SS2",
        "kind": "paragraph",
        "english": "**Complementary strengths of policies and agents.**\nAgents outperform standalone policies on the evaluated Open tasks, which require interpreting new goals and composing actions under semantic and language constraints (Fig. 4 a, b). On Generalization tasks, the standard-to-randomized comparisons reveal a separate limitation: policy competence on familiar scenes does not consistently transfer to changed visual and spatial conditions, even when the task goal remains unchanged (Fig. 4 c, d). Conversely, policies outperform agents on the selected tasks requiring precise contact, sustained object support, and coordinated execution (Fig. 5). Across these settings, AoG improves on the stronger standalone controller, combining gains on Open tasks and randomized scenes with improvements in fine-control tasks.\nFigure 3 reveals two distinct requirements for collaboration. The policy continues after losing a prerequisite for insertion, whereas the agent restores key possession without securing a grasp that survives reorientation. Intervention must detect when task prerequisites are lost, and recovery must restore them in a form that supports subsequent motion. AoG retains the key through reorientation and insertion, illustrating how downstream execution tests whether the transfer was effectively repaired.",
        "chinese": "**策略与Agent的互补优势。** 在所评估开放任务中，Agent优于独立策略；这些任务需要解释新目标，并在语义和语言约束下组合动作（图4a、b）。泛化任务的标准—随机化对比揭示另一限制：即使目标不变，策略在熟悉场景的能力也不一定能迁移到变化的视觉和空间条件（图4c、d）。相反，在所选需要精确接触、持续对象支撑及协调执行的任务中，策略优于Agent（图5）。在这些设置中，AoG进一步优于较强的独立控制器，既提升开放任务和随机化场景表现，也提升精细控制任务。\n\n图3揭示协作的两个不同要求。策略在失去插入前提后仍继续执行，而Agent重新拿到了钥匙，却没有获得能经受朝向调整的稳定抓取。介入必须检测任务前提何时丢失，恢复则必须以支持后续运动的方式重新建立这些前提。AoG在朝向调整与插入期间保持钥匙，说明下游执行可以检验交接是否真正被修好。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b049",
        "sectionId": "S4.SS2",
        "kind": "paragraph",
        "english": "**Execution efficiency.**\nAoG achieves the highest SR and Score with the lowest online token consumption and end-to-end latency on matched scenes (Table 3). Efficient recovery also requires recognizing when further agent reasoning is unnecessary: once the policy can resume, continued agent control adds computation to steps the policy can already perform. Learned handover conditions limit this overhead, while reusable programs reduce repeated recovery development. Overlapping reasoning with policy execution further reduces waiting time.",
        "chinese": "**执行效率。** 在匹配场景中，AoG以最低在线token消耗和端到端时延取得最高SR与Score（表3）。高效恢复还要求识别何时无需继续Agent推理：一旦策略可以继续，Agent若仍保持控制，就会给策略本来能做的步骤增加计算。学到的交还条件限制这种开销，可复用程序则减少重复开发恢复方案。让推理与策略执行重叠，还能进一步减少等待。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b050",
        "sectionId": "S4.SS2",
        "kind": "table",
        "english": "Table 3: \nExecution efficiency on the RoboDojo-Sim development evaluation set.\nTokens and end-to-end latency are averaged per episode,\nexcluding RSI training costs.\n\n\n| **Method** | **SR (%)** | **Score** | **Tokens (M)** | **Time (min)** |\n| --- | --- | --- | --- | --- |\n| GPT-6 Astra [51] | 22.50 | 29.03 | 8.096 | 103.0 |\n| EmbodiedEvo [19] | 37.83 | 44.52 | 3.224 | 83.9 |\n| PhysicalRSI 1.0 [29] | 31.50 | 36.37 | 2.188 | 60.1 |\n| **AoG** | **54.17** | **58.92** | **1.204** | **20.2** |",
        "chinese": "表3：RoboDojo-Sim开发评估集上的执行效率。Token数和端到端时延按episode平均，不含RSI训练成本。\n\n| **方法** | **成功率（%）** | **得分** | **Token（百万）** | **时间（分钟）** |\n| --- | --- | --- | --- | --- |\n| GPT-6 Astra [51] | 22.50 | 29.03 | 8.096 | 103.0 |\n| EmbodiedEvo [19] | 37.83 | 44.52 | 3.224 | 83.9 |\n| PhysicalRSI 1.0 [29] | 31.50 | 36.37 | 2.188 | 60.1 |\n| **AoG** | **54.17** | **58.92** | **1.204** | **20.2** |",
        "evidenceKeys": [
          "Table 3"
        ]
      },
      {
        "id": "agent-on-guard-b051",
        "sectionId": "S4.SS2",
        "kind": "figure-caption",
        "english": "Figure 5: Success rates (SR, %) on RoboDojo-Sim tasks\nrequiring fine control.\n(a) Build Tower requires precisely positioning wooden\nblocks and boards to keep successive layers centered\nand stable.\n(b) Fill Pen Holder requires one arm to hold the holder\nupright while the other sequentially inserts four pens.",
        "chinese": "图5：RoboDojo-Sim中需要精细控制任务的成功率（SR，%）。(a)搭塔要求精确放置木块和木板，使连续各层保持居中与稳定。(b)装笔筒要求一条机械臂扶稳笔筒，另一条依次插入四支笔。",
        "evidenceKeys": [
          "Fig. 5"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-5.svg",
        "imageAlt": "图5：RoboDojo-Sim中需要精细控制任务的成功率（SR，%）。(a)搭塔要求精确放置木块和木板，使连续各层保持居中与稳定。(b)装笔筒要求一条机械臂扶稳笔筒，另一条依次插入四支笔。"
      }
    ]
  },
  {
    "id": "S4.SS3",
    "titleEn": "4.3  Ablation Study",
    "titleZh": "4.3 消融研究",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b052",
        "sectionId": "S4.SS3",
        "kind": "heading",
        "english": "**4.3  Ablation Study**",
        "chinese": "4.3 消融研究",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b053",
        "sectionId": "S4.SS3",
        "kind": "paragraph",
        "english": "**Evolution across RSI rounds.**\nAoG improves SR from 24.50% to 54.17% over five RSI rounds (Fig. 6). Execution feedback aligns recovery behaviors with the conditions needed for subsequent policy progress, while planner updates adapt control allocation to these evolving capabilities. The initial harness underperforms the standalone policy because of unnecessary interventions, ineffective recovery actions, and poorly timed handovers. These results show that effective collaboration requires learning both how to assist the policy when it struggles and how to preserve useful execution that intervention can disrupt.",
        "chinese": "**跨RSI轮次的演化。** AoG经过五轮RSI，将SR从24.50%提高到54.17%（图6）。执行反馈使恢复行为与后续策略推进所需条件对齐，规划器更新则让控制分配适应这些不断变化的能力。初始harness弱于独立策略，原因是不必要的介入、无效恢复动作以及时机不当的交还。这表明有效协作既要学会在策略困难时提供帮助，也要学会保留那些可能被介入打断的有用执行。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b054",
        "sectionId": "S4.SS3",
        "kind": "figure-caption",
        "english": "Figure 6: \nSuccess rate across cumulative RSI rounds on the RoboDojo-Sim development evaluation set, with the base policy frozen.\nRound 0 denotes the initial harness.",
        "chinese": "图6：RoboDojo-Sim开发评估集上，基础策略冻结时随累计RSI轮次变化的成功率。第0轮表示初始harness。",
        "evidenceKeys": [
          "Fig. 6"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-6.svg",
        "imageAlt": "图6：RoboDojo-Sim开发评估集上，基础策略冻结时随累计RSI轮次变化的成功率。第0轮表示初始harness。"
      },
      {
        "id": "agent-on-guard-b055",
        "sectionId": "S4.SS3",
        "kind": "paragraph",
        "english": "**Evolved harnesses transfer across tasks.**\nHarnesses from other tasks improve performance on the same target evaluations (Fig. 7).\nRelated-task and unrelated-task harnesses increase SR over the initial harness by 20.98 and 19.35 percentage\npoints, respectively. The substantial gains from unrelated tasks suggest that RSI captures reusable collaboration knowledge beyond task-specific solutions, while the modest advantage of related tasks indicates some benefit from matching execution requirements. Target-task harnesses achieve the largest gain,\nhighlighting the additional value of adapting intervention, recovery, and handover to the task’s specific constraints.\nAppendix C describes how related and unrelated source tasks are selected and lists the source–target task pairs.",
        "chinese": "**演化后的harness可跨任务迁移。** 来自其他任务的harness在相同目标评估上改善表现（图7）。相关任务和不相关任务的harness相较初始harness，分别提高20.98和19.35个百分点。不相关任务仍有显著收益，说明RSI捕捉了超越任务特定解法的可复用协作知识；相关任务的轻微优势则表明执行需求匹配有所帮助。目标任务自身的harness收益最大，体现了让介入、恢复和交还适应该任务特定约束的额外价值。附录C说明相关/不相关源任务的选择方式，并列出源—目标任务配对。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b056",
        "sectionId": "S4.SS3",
        "kind": "table",
        "english": "Table 4: \nAblations of RSI scope and execution feedback on the RoboDojo-Sim development evaluation set.\nRSI scope determines which components can improve;\nall others retain their initial implementations.\nLocal feedback excludes post-handover outcomes from updates.\nFull AoG jointly evolves the planner and three\ninner loops using complete trajectories.\n\n\n| **Ablation** | **Configuration** | **SR (%)** | **Score** |\n| --- | --- | --- | --- |\n| RSI scope | No RSI | 24.50 | 29.77 |\n|  | Recovery only | 31.83 | 36.39 |\n|  | Inner loops | 46.83 | 52.53 |\n|  | w/o intervention | 38.17 | 45.52 |\n|  | w/o resumption | 36.00 | 42.38 |\n| Feedback | Local only | 49.00 | 54.23 |\n| **Full AoG** | **Full AoG** | **54.17** | **58.92** |",
        "chinese": "表4：RoboDojo-Sim开发评估集上RSI范围与执行反馈的消融。RSI范围规定哪些组件可以改进，其余组件保持初始实现。局部反馈不将交还后的结果纳入更新。完整AoG用完整轨迹共同演化规划器和三个内层循环。\n\n| **消融项** | **配置** | **成功率（%）** | **得分** |\n| --- | --- | --- | --- |\n| RSI范围 | 无RSI | 24.50 | 29.77 |\n|  | 仅恢复 | 31.83 | 36.39 |\n|  | 内层循环 | 46.83 | 52.53 |\n|  | 不演化介入 | 38.17 | 45.52 |\n|  | 不演化继续执行 | 36.00 | 42.38 |\n| 反馈 | 仅局部 | 49.00 | 54.23 |\n| **完整AoG** | **完整AoG** | **54.17** | **58.92** |",
        "evidenceKeys": [
          "Table 4"
        ]
      },
      {
        "id": "agent-on-guard-b057",
        "sectionId": "S4.SS3",
        "kind": "figure-caption",
        "english": "Figure 7: \nCross-task transfer of evolved harnesses.\nThe same target tasks are evaluated using frozen harnesses\nfrom the target task, a related task, or an unrelated task.\n$\\Delta$SR measures improvement over the initial harness\nin percentage points.",
        "chinese": "图7：演化后harness的跨任务迁移。相同目标任务分别使用来自目标任务、相关任务或不相关任务的冻结harness评估。$\\Delta$SR以百分点衡量相较初始harness的提升。",
        "evidenceKeys": [
          "Fig. 7"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-7.svg",
        "imageAlt": "图7：演化后harness的跨任务迁移。相同目标任务分别使用来自目标任务、相关任务或不相关任务的冻结harness评估。$\\Delta$SR以百分点衡量相较初始harness的提升。"
      },
      {
        "id": "agent-on-guard-b058",
        "sectionId": "S4.SS3",
        "kind": "paragraph",
        "english": "**Evolving recovery and control allocation.**\nRecovery programs and control allocation benefit from joint evolution (Table 4). Updating intervention and resumption conditions substantially improves on recovery-only evolution, while freezing either update reduces the performance of inner-loop RSI. The larger drop from freezing resumption indicates that recovery improvements are harder to exploit when handover conditions remain fixed. The additional gain from planner evolution supports revising task-level control assignments as the agent’s recovery capabilities and the policy’s opportunities to resume change.",
        "chinese": "**联合演化恢复与控制分配。** 恢复程序和控制权分配都受益于联合演化（表4）。更新介入与继续执行条件，比仅演化恢复程序明显更好；冻结其中任一更新都会降低内层循环RSI表现。冻结继续执行条件带来的下降更大，说明交还条件固定时，更难发挥恢复改进的价值。规划器演化带来的额外收益，支持随着Agent恢复能力与策略重新开始机会变化而修订任务级控制分配。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b059",
        "sectionId": "S4.SS3",
        "kind": "paragraph",
        "english": "**Learning from post-handover execution.**\nFeedback after handover is necessary to distinguish local repair from useful recovery. Full-trajectory feedback improves both SR and Score over local feedback alone (Table 4). Local correction establishes whether the agent achieved its immediate objective, while subsequent policy execution reveals whether that correction enables further task progress. Learning from this distinction helps revise recovery targets and handover conditions that appear adequate locally but fail during continuation.",
        "chinese": "**从交还后的执行中学习。** 交还后的反馈对于区分局部修复与有用恢复是必要的。完整轨迹反馈相较仅局部反馈，同时改善SR和Score（表4）。局部纠正说明Agent是否实现眼前目标，后续策略执行则说明纠正是否促进任务继续。学习这种区别，有助于修订那些局部看似足够、但继续执行时失效的恢复目标和交还条件。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS4",
    "titleEn": "4.4  Real-World Experiments",
    "titleZh": "4.4 真实机器人实验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b060",
        "sectionId": "S4.SS4",
        "kind": "heading",
        "english": "**4.4  Real-World Experiments**",
        "chinese": "4.4 真实机器人实验",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b061",
        "sectionId": "S4.SS4",
        "kind": "figure-caption",
        "english": "Figure 8: Real-world evaluation. (a) Selected execution stages for pen-holder filling, gear insertion, and clothes folding. (b) Task success rates over 20 trials per method, comparing AoG with agent-only GPT-6 Astra and fine-tuned $\\pi_{0.5}$.",
        "chinese": "图8：真实机器人评估。(a)装笔筒、齿轮插入和折衣的部分执行阶段。(b)每种方法20次试验的任务成功率，对比AoG、纯Agent GPT-6 Astra与微调后的π0.5。",
        "evidenceKeys": [
          "Fig. 8"
        ],
        "imageSrc": "/papers/agent-on-guard/figure-8.png",
        "imageAlt": "图8：真实机器人评估。(a)装笔筒、齿轮插入和折衣的部分执行阶段。(b)每种方法20次试验的任务成功率，对比AoG、纯Agent GPT-6 Astra与微调后的π0.5。"
      },
      {
        "id": "agent-on-guard-b062",
        "sectionId": "S4.SS4",
        "kind": "paragraph",
        "english": "**Real-world evaluation.**\nWe use a dual-arm AgileX PiPER with three RGB-D cameras, one global and two wrist-mounted. For each task, we fine-tune $\\pi_{0.5}$ on 20 real-robot demonstrations and freeze its weights. After four RSI rounds, we freeze the evolved harness and accumulated collaboration experience for testing. We compare AoG, agent-only GPT-6 Astra, and fine-tuned $\\pi_{0.5}$ on 20 independent test trials per task and method (Fig. 8). All methods use the same observation interface, robot controller, and action budgets, and are evaluated under matched initial scene conditions. Success requires full task completion without human intervention.",
        "chinese": "**真实机器人评估。** 我们使用双臂AgileX PiPER及三个RGB-D相机，一个全局、两个腕部安装。每项任务用20条真机示范微调π0.5后冻结权重。经过四轮RSI后，我们冻结演化后的harness和累计协作经验用于测试。AoG、纯Agent GPT-6 Astra与微调π0.5在每项任务、每种方法上分别运行20次独立测试（图8）。全部方法使用相同观测接口、机器人控制器和动作预算，并在匹配的初始场景条件下评估。成功要求无人介入地完整完成任务。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b063",
        "sectionId": "S4.SS4",
        "kind": "paragraph",
        "english": "**Pen-holder filling.**\nOne arm holds the pen holder upright while the other grasps, aligns, and inserts the pens. With the policy weights unchanged, AoG increases success from 10% to 65%. Insertion stalled despite continued arm motion, prompting the agent to correct the pen’s position and orientation. The supporting grasp remained intact throughout the correction, keeping the holder stable. After handover, the policy resumed insertion from the corrected alignment without disrupting the support provided by the other arm.",
        "chinese": "**装笔筒。** 一条机械臂扶直笔筒，另一条抓取、对齐并插入笔。保持策略权重不变时，AoG将成功率从10%提高到65%。虽然手臂还在移动，插入却停滞了，这促使Agent修正笔的位置与朝向。纠正全程保留支撑抓取，使笔筒保持稳定。交还之后，策略从修正后的对齐状态继续插入，而不会破坏另一条手臂提供的支撑。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b064",
        "sectionId": "S4.SS4",
        "kind": "paragraph",
        "english": "**Gear insertion.**\nAoG reaches 60% success in gear assembly. The right arm centers the base while the left inserts the loose gear onto its post to mesh with the mounted gear. Repeated positioning attempts failed to seat the gear: centering it over the post was insufficient without the orientation needed to engage the neighboring gear. The agent corrected the alignment while the other arm maintained the base position. After handover, the policy seated the gear and completed engagement without displacing the base.",
        "chinese": "**齿轮插入。** AoG在齿轮装配上达到60%成功率。右臂把底座保持在中心，左臂将松散齿轮套入轴柱并与已安装齿轮啮合。重复定位仍未能让齿轮就位：只有对准轴柱中心还不够，还需要能与邻近齿轮咬合的朝向。Agent修正对齐时，另一条手臂维持底座位置。交还后，策略让齿轮就位并完成啮合，没有移动底座。",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b065",
        "sectionId": "S4.SS4",
        "kind": "paragraph",
        "english": "**Clothes folding.**\nAoG achieves 85% success on clothes folding, where both standalone controllers already complete many trials. The robot folds the cloth through successive bimanual grasps, reorientations, and placements, each of which changes the grasp points available for the next step. When the cloth configuration prevented the next planned grasp, the agent restored access to the grasp point while preserving completed folds. The policy then continued the remaining sequence. Unlike rigid-object alignment, this correction depended on the folds already formed and had to preserve the cloth arrangement needed for subsequent steps.",
        "chinese": "**折衣。** AoG在折衣上达到85%成功率，两种独立控制器本来也能完成不少试验。机器人通过连续双臂抓取、重新定向和放置来折叠布料，每一步都会改变下一步可用的抓取点。当布料构型阻碍下一次计划抓取时，Agent在保留已完成折叠的同时，重新建立对抓取点的接近条件。之后策略继续剩余序列。与刚体对齐不同，这种修正依赖已经形成的折叠，必须保留后续步骤所需的布料布局。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5",
    "titleEn": "5  Conclusion",
    "titleZh": "5 结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b066",
        "sectionId": "S5",
        "kind": "heading",
        "english": "**5  Conclusion**",
        "chinese": "5 结论",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b067",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "We presented AoG, a hierarchical RSI framework that improves collaboration between a frozen robot policy and a programming agent. Its evolving planner allocates control as physical execution continues, accounting for reasoning delays and finite recovery windows. Coupled inner loops refine intervention timing, recovery programs, and handover conditions through feedback from subsequent execution. On RoboDojo-Sim, AoG improves task performance while reducing online token consumption and end-to-end latency. The framework learns how to recover together with when to intervene and return control, aligning collaboration with the physical clock.",
        "chinese": "我们提出AoG，一个改善冻结机器人策略与编程Agent协作的分层RSI框架。其演化规划器在物理执行持续进行时分配控制权，考虑推理延迟和有限恢复窗口。耦合内层循环通过后续执行反馈，改进介入时机、恢复程序与交还条件。在RoboDojo-Sim上，AoG提高任务表现，同时降低在线token消耗和端到端时延。框架把如何恢复与何时介入、何时交还一同学习，使协作与物理时钟对齐。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "Sx1",
    "titleEn": "LLM Usage Statement",
    "titleZh": "大语言模型使用声明",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "agent-on-guard-b068",
        "sectionId": "Sx1",
        "kind": "heading",
        "english": "LLM Usage Statement",
        "chinese": "大语言模型使用声明",
        "evidenceKeys": []
      },
      {
        "id": "agent-on-guard-b069",
        "sectionId": "Sx1",
        "kind": "paragraph",
        "english": "OpenAI ChatGPT was used solely for language editing of the manuscript. Large language models were also used as programming agents in the experiments, as described in the methodology and experimental setup. The authors take full responsibility for the final content and all AI-assisted materials.",
        "chinese": "OpenAI ChatGPT仅用于论文的语言编辑。实验中还使用大语言模型作为编程Agent，具体见方法与实验设置。作者对最终内容和全部AI辅助材料承担完整责任。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "bib",
    "titleEn": "References",
    "titleZh": "参考文献（以下保留原始书目信息）",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "agent-on-guard-b070",
        "sectionId": "bib",
        "kind": "heading",
        "english": "References",
        "chinese": "参考文献（以下保留原始书目信息）",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "references",
    "titleEn": "References",
    "titleZh": "参考文献",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "agent-on-guard-b071",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[1]\n\nMichael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron David, Chelsea Finn, Chuyuan Fu, Keerthana Gopalakrishnan, Karol Hausman, Alex Herzog, Daniel Ho, Jasmine Hsu, Julian Ibarz, Brian Ichter, Alex Irpan, Eric Jang, Rosario Jauregui Ruano, Kyle Jeffrey, Sally Jesmonth, Nikhil J Joshi, Ryan Julian, Dmitry Kalashnikov, Yuheng Kuang, Kuang-Huei Lee, Sergey Levine, Yao Lu, Linda Luu, Carolina Parada, Peter Pastor, Jornell Quiambao, Kanishka Rao, Jarek Rettinghouse, Diego Reyes, Pierre Sermanet, Nicolas Sievers, Clayton Tan, Alexander Toshev, Vincent Vanhoucke, Fei Xia, Ted Xiao, Peng Xu, Sichun Xu, Mengyuan Yan, and Andy Zeng.\n\n\nDo as i can, not as i say: Grounding language in robotic affordances.\n\n\n*arXiv preprint arXiv:2204.01691*, 2022.",
        "chinese": "[1]\n\nMichael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron David, Chelsea Finn, Chuyuan Fu, Keerthana Gopalakrishnan, Karol Hausman, Alex Herzog, Daniel Ho, Jasmine Hsu, Julian Ibarz, Brian Ichter, Alex Irpan, Eric Jang, Rosario Jauregui Ruano, Kyle Jeffrey, Sally Jesmonth, Nikhil J Joshi, Ryan Julian, Dmitry Kalashnikov, Yuheng Kuang, Kuang-Huei Lee, Sergey Levine, Yao Lu, Linda Luu, Carolina Parada, Peter Pastor, Jornell Quiambao, Kanishka Rao, Jarek Rettinghouse, Diego Reyes, Pierre Sermanet, Nicolas Sievers, Clayton Tan, Alexander Toshev, Vincent Vanhoucke, Fei Xia, Ted Xiao, Peng Xu, Sichun Xu, Mengyuan Yan, and Andy Zeng.\n\n\nDo as i can, not as i say: Grounding language in robotic affordances.\n\n\n*arXiv preprint arXiv:2204.01691*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b072",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[2]\n\nKevin Black, Manuel Y. Galliker, and Sergey Levine.\n\n\nReal-time execution of action chunking flow policies, 2025.",
        "chinese": "[2]\n\nKevin Black, Manuel Y. Galliker, and Sergey Levine.\n\n\nReal-time execution of action chunking flow policies, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b073",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[3]\n\nTianxing Chen, Yue Chen, Zixuan Li, Junyuan Tang, Kailun Su, Haoran Lu, Weijie Wan, Baijun Chen, Songling Liu, Haowen Yan, Honghao Su, Zhiyang Dou, Kaixuan Wang, Dandan Zhang, Yunze Liu, Yan Qin, Qiwei Liang, Qiwei Wu, Zijian Lin, Wenwei Lin, Yuran Wang, Minghua He, Tianshu Wu, Ruihai Wu, Jingquan Zhou, Kai-Chong Lei, Haibao Yu, Yuanfeng Ji, Weiyang Jin, Guanyu Lin, Xiaofan Li, Qi Xiong, Renjing Xu, Zhongyu Li, Wenhao Chai, Enze Xie, Ziwei Wang, Yao Mu, Hao Dong, Wojciech Matusik, Mingyu Ding, Wenbo Ding, Ping Luo, and Masayoshi Tomizuka.\n\n\nRoboDojo: A unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies, 2026.",
        "chinese": "[3]\n\nTianxing Chen, Yue Chen, Zixuan Li, Junyuan Tang, Kailun Su, Haoran Lu, Weijie Wan, Baijun Chen, Songling Liu, Haowen Yan, Honghao Su, Zhiyang Dou, Kaixuan Wang, Dandan Zhang, Yunze Liu, Yan Qin, Qiwei Liang, Qiwei Wu, Zijian Lin, Wenwei Lin, Yuran Wang, Minghua He, Tianshu Wu, Ruihai Wu, Jingquan Zhou, Kai-Chong Lei, Haibao Yu, Yuanfeng Ji, Weiyang Jin, Guanyu Lin, Xiaofan Li, Qi Xiong, Renjing Xu, Zhongyu Li, Wenhao Chai, Enze Xie, Ziwei Wang, Yao Mu, Hao Dong, Wojciech Matusik, Mingyu Ding, Wenbo Ding, Ping Luo, and Masayoshi Tomizuka.\n\n\nRoboDojo: A unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b074",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[4]\n\nCheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin Burchfiel, and Shuran Song.\n\n\nDiffusion Policy: Visuomotor Policy Learning via Action Diffusion.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2023.",
        "chinese": "[4]\n\nCheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin Burchfiel, and Shuran Song.\n\n\nDiffusion Policy: Visuomotor Policy Learning via Action Diffusion.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b075",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[5]\n\nHaoyuan Deng, Jiebin Liu, Tengxiao Zhang, Langning Yan, Hongye Cao, and Ziwei Wang.\n\n\nDynaHarness: A dynamic physical harness for self-evolving robot agents.\n\n\n*arXiv preprint arXiv:2609.40306*, 2026.",
        "chinese": "[5]\n\nHaoyuan Deng, Jiebin Liu, Tengxiao Zhang, Langning Yan, Hongye Cao, and Ziwei Wang.\n\n\nDynaHarness: A dynamic physical harness for self-evolving robot agents.\n\n\n*arXiv preprint arXiv:2609.40306*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b076",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[6]\n\nXin Ding, Liang Mi, Mingzhe Huang, Zixuan Wang, Chao Zhang, Zixu Hao, Fu Chen, Xiangyu Li, Yikai Zheng, Yaoyu Guo, Weijun Wang, Kun Li, Hao Wu, Yunxin Liu, and Ting Cao.\n\n\nZetta $\\zeta$: An efficient closed-loop embodied harness for self-evolving physical intelligence.\n\n\n*arXiv preprint arXiv:2608.16590*, 2026.",
        "chinese": "[6]\n\nXin Ding, Liang Mi, Mingzhe Huang, Zixuan Wang, Chao Zhang, Zixu Hao, Fu Chen, Xiangyu Li, Yikai Zheng, Yaoyu Guo, Weijun Wang, Kun Li, Hao Wu, Yunxin Liu, and Ting Cao.\n\n\nZetta $\\zeta$: An efficient closed-loop embodied harness for self-evolving physical intelligence.\n\n\n*arXiv preprint arXiv:2608.16590*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b077",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[7]\n\nTingwen Du, Haoyu Guo, Hanxue Zhang, Xuanxu Wang, Junting Dong, Chao Gao, Mingfei Han, Tao Lu, Mulin Yu, Chunhua Shen, Xiaojun Chang, and Zhihui Li.\n\n\nFrom VLM planners to robotic agents: Self-evolving harnesses for history-dependent manipulation, 2026.",
        "chinese": "[7]\n\nTingwen Du, Haoyu Guo, Hanxue Zhang, Xuanxu Wang, Junting Dong, Chao Gao, Mingfei Han, Tao Lu, Mulin Yu, Chunhua Shen, Xiaojun Chang, and Zhihui Li.\n\n\nFrom VLM planners to robotic agents: Self-evolving harnesses for history-dependent manipulation, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b078",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[8]\n\nLetian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi \"Jim\" Fan.\n\n\nCaP-X: A framework for benchmarking and improving coding agents for robot manipulation, 2026.",
        "chinese": "[8]\n\nLetian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi \"Jim\" Fan.\n\n\nCaP-X: A framework for benchmarking and improving coding agents for robot manipulation, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b079",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[9]\n\nHongcheng Gao, Jianshu Zeng, Alex Zhou, Shijia Ge, Xuan Shangguan, Yazhe Wang, Yexing Wan, Zelin Zheng, Jay Zhu, Xiping Li, Di Wu, Yongli Wang, Lingyu He, Zhiqi Jia, Sihang Wu, and Xiao He.\n\n\nHexaShell: A universal harness for robot coding agents in simulation and the real world.\n\n\n*arXiv preprint arXiv:2610.23479*, 2026.",
        "chinese": "[9]\n\nHongcheng Gao, Jianshu Zeng, Alex Zhou, Shijia Ge, Xuan Shangguan, Yazhe Wang, Yexing Wan, Zelin Zheng, Jay Zhu, Xiping Li, Di Wu, Yongli Wang, Lingyu He, Zhiqi Jia, Sihang Wu, and Xiao He.\n\n\nHexaShell: A universal harness for robot coding agents in simulation and the real world.\n\n\n*arXiv preprint arXiv:2610.23479*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b080",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[10]\n\nDibya Ghosh, Homer Rich Walke, Karl Pertsch, Kevin Black, Oier Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo, You Liang Tan, Lawrence Yunliang Chen, Quan Vuong, Ted Xiao, Pannag R. Sanketi, Dorsa Sadigh, Chelsea Finn, and Sergey Levine.\n\n\nOcto: An Open-Source Generalist Robot Policy.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2024.",
        "chinese": "[10]\n\nDibya Ghosh, Homer Rich Walke, Karl Pertsch, Kevin Black, Oier Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo, You Liang Tan, Lawrence Yunliang Chen, Quan Vuong, Ted Xiao, Pannag R. Sanketi, Dorsa Sadigh, Chelsea Finn, and Sergey Levine.\n\n\nOcto: An Open-Source Generalist Robot Policy.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b081",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[11]\n\nZhaopeng Gu, Bingke Zhu, Tianxi Lin, Guibo Zhu, Yingying Chen, Kai Wang, Tingyu Yuan, Fan Yang, Chaoyang Zhao, Zhaowen Li, Peng Su, and Jinqiao Wang.\n\n\nHarnessWAM: Bridging prediction and deliberation in world action models.\n\n\n*arXiv preprint arXiv:2608.09516*, 2026.",
        "chinese": "[11]\n\nZhaopeng Gu, Bingke Zhu, Tianxi Lin, Guibo Zhu, Yingying Chen, Kai Wang, Tingyu Yuan, Fan Yang, Chaoyang Zhao, Zhaowen Li, Peng Su, and Jinqiao Wang.\n\n\nHarnessWAM: Bridging prediction and deliberation in world action models.\n\n\n*arXiv preprint arXiv:2608.09516*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b082",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[12]\n\nYanjiang Guo, Haodong Yan, Zhide Zhong, Zhongru Zhang, Qingyuan Yang, Qingzhou Lu, Xiaoyu Chen, Yen-Jen Wang, Shuying Deng, Chenghan Yang, Puzhen Yuan, Chenxin Liu, Tun Ban, Xiang Zhu, Yichen Liu, Kun Feng, Haoang Li, and Jianyu Chen.\n\n\nVideo prediction policy 2: Predict better, act better.\n\n\n*arXiv preprint arXiv:2610.10270*, 2026.",
        "chinese": "[12]\n\nYanjiang Guo, Haodong Yan, Zhide Zhong, Zhongru Zhang, Qingyuan Yang, Qingzhou Lu, Xiaoyu Chen, Yen-Jen Wang, Shuying Deng, Chenghan Yang, Puzhen Yuan, Chenxin Liu, Tun Ban, Xiang Zhu, Yichen Liu, Kun Feng, Haoang Li, and Jianyu Chen.\n\n\nVideo prediction policy 2: Predict better, act better.\n\n\n*arXiv preprint arXiv:2610.10270*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b083",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[13]\n\nWenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Noah Brown, Tomas Jackson, Linda Luu, Sergey Levine, Karol Hausman, and Brian Ichter.\n\n\nInner monologue: Embodied reasoning through planning with language models.\n\n\n*arXiv preprint arXiv:2207.05608*, 2022.",
        "chinese": "[13]\n\nWenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Noah Brown, Tomas Jackson, Linda Luu, Sergey Levine, Karol Hausman, and Brian Ichter.\n\n\nInner monologue: Embodied reasoning through planning with language models.\n\n\n*arXiv preprint arXiv:2207.05608*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b084",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[14]\n\nWenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei.\n\n\nVoxPoser: Composable 3D value maps for robotic manipulation with language models.\n\n\n*arXiv preprint arXiv:2307.05973*, 2023.",
        "chinese": "[14]\n\nWenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei.\n\n\nVoxPoser: Composable 3D value maps for robotic manipulation with language models.\n\n\n*arXiv preprint arXiv:2307.05973*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b085",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[15]\n\nWenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, and Li Fei-Fei.\n\n\nReKep: Spatio-temporal reasoning of relational keypoint constraints for robotic manipulation.\n\n\n*arXiv preprint arXiv:2409.01652*, 2024.",
        "chinese": "[15]\n\nWenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, and Li Fei-Fei.\n\n\nReKep: Spatio-temporal reasoning of relational keypoint constraints for robotic manipulation.\n\n\n*arXiv preprint arXiv:2409.01652*, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b086",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[16]\n\nYunfan Jiang, Agrim Gupta, Zichen Zhang, Guanzhi Wang, Yongqiang Dou, Yanjun Chen, Li Fei-Fei, Anima Anandkumar, Yuke Zhu, and Linxi Fan.\n\n\nVIMA: Robot manipulation with multimodal prompts.\n\n\nIn *Proceedings of the 40th International Conference on Machine Learning*, pages 14975–15022. PMLR, 2023.",
        "chinese": "[16]\n\nYunfan Jiang, Agrim Gupta, Zichen Zhang, Guanzhi Wang, Yongqiang Dou, Yanjun Chen, Li Fei-Fei, Anima Anandkumar, Yuke Zhu, and Linxi Fan.\n\n\nVIMA: Robot manipulation with multimodal prompts.\n\n\nIn *Proceedings of the 40th International Conference on Machine Learning*, pages 14975–15022. PMLR, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b087",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[17]\n\nMoo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, Grace Lam, Pannag Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy Liang, and Chelsea Finn.\n\n\nOpenVLA: An open-source vision-language-action model.\n\n\n*arXiv preprint arXiv:2406.09246*, 2024.",
        "chinese": "[17]\n\nMoo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, Grace Lam, Pannag Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy Liang, and Chelsea Finn.\n\n\nOpenVLA: An open-source vision-language-action model.\n\n\n*arXiv preprint arXiv:2406.09246*, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b088",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[18]\n\nLin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, Yujun Shen, and Yinghao Xu.\n\n\nCausal world modeling for robot control, 2026a.",
        "chinese": "[18]\n\nLin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, Yujun Shen, and Yinghao Xu.\n\n\nCausal world modeling for robot control, 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b089",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[19]\n\nWenyi Li, Yizhe Chi, Youjie Zheng, Chunyu Liu, Xiaoqiu Wang, Mingju Gao, Zheng Jiang, Deyao Hong, Calvin Xiao, Kaisen Yang, and Qinhuai Na.\n\n\nEmbodiedEvo: Self-evolving coding agent for physical intelligence, 2026b.",
        "chinese": "[19]\n\nWenyi Li, Yizhe Chi, Youjie Zheng, Chunyu Liu, Xiaoqiu Wang, Mingju Gao, Zheng Jiang, Deyao Hong, Calvin Xiao, Kaisen Yang, and Qinhuai Na.\n\n\nEmbodiedEvo: Self-evolving coding agent for physical intelligence, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b090",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[20]\n\nJacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng.\n\n\nCode as policies: Language model programs for embodied control, 2023.",
        "chinese": "[20]\n\nJacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng.\n\n\nCode as policies: Language model programs for embodied control, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b091",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[21]\n\nJacky Liang, Fei Xia, Wenhao Yu, Andy Zeng, Montserrat Gonzalez Arenas, Maria Attarian, Maria Bauza, Matthew Bennice, Alex Bewley, Adil Dostmohamed, Chuyuan Kelly Fu, Nimrod Gileadi, Marissa Giustina, Keerthana Gopalakrishnan, Leonard Hasenclever, Jan Humplik, Jasmine Hsu, Nikhil Joshi, Ben Jyenis, Chase Kew, Sean Kirmani, Tsang-Wei Edward Lee, Kuang-Huei Lee, Assaf Hurwitz Michaely, Joss Moore, Ken Oslund, Dushyant Rao, Allen Ren, Baruch Tabanpour, Quan Vuong, Ayzaan Wahid, Ted Xiao, Ying Xu, Vincent Zhuang, Peng Xu, Erik Frey, Ken Caluwaerts, Tingnan Zhang, Brian Ichter, Jonathan Tompson, Leila Takayama, Vincent Vanhoucke, Izhak Shafran, Maja Mataric, Dorsa Sadigh, Nicolas Heess, Kanishka Rao, Nik Stewart, Jie Tan, and Carolina Parada.\n\n\nLearning to Learn Faster from Human Feedback with Language Model Predictive Control.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2024.",
        "chinese": "[21]\n\nJacky Liang, Fei Xia, Wenhao Yu, Andy Zeng, Montserrat Gonzalez Arenas, Maria Attarian, Maria Bauza, Matthew Bennice, Alex Bewley, Adil Dostmohamed, Chuyuan Kelly Fu, Nimrod Gileadi, Marissa Giustina, Keerthana Gopalakrishnan, Leonard Hasenclever, Jan Humplik, Jasmine Hsu, Nikhil Joshi, Ben Jyenis, Chase Kew, Sean Kirmani, Tsang-Wei Edward Lee, Kuang-Huei Lee, Assaf Hurwitz Michaely, Joss Moore, Ken Oslund, Dushyant Rao, Allen Ren, Baruch Tabanpour, Quan Vuong, Ayzaan Wahid, Ted Xiao, Ying Xu, Vincent Zhuang, Peng Xu, Erik Frey, Ken Caluwaerts, Tingnan Zhang, Brian Ichter, Jonathan Tompson, Leila Takayama, Vincent Vanhoucke, Izhak Shafran, Maja Mataric, Dorsa Sadigh, Nicolas Heess, Kanishka Rao, Nik Stewart, Jie Tan, and Carolina Parada.\n\n\nLearning to Learn Faster from Human Feedback with Language Model Predictive Control.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b092",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[22]\n\nBill Yuchen Lin, Yicheng Fu, Karina Yang, Faeze Brahman, Shiyu Huang, Chandra Bhagavatula, Prithviraj Ammanabrolu, Yejin Choi, and Xiang Ren.\n\n\nSwiftSage: A Generative Agent with Fast and Slow Thinking for Complex Interactive Tasks.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "chinese": "[22]\n\nBill Yuchen Lin, Yicheng Fu, Karina Yang, Faeze Brahman, Shiyu Huang, Chandra Bhagavatula, Prithviraj Ammanabrolu, Yejin Choi, and Xiang Ren.\n\n\nSwiftSage: A Generative Agent with Fast and Slow Thinking for Complex Interactive Tasks.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b093",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[23]\n\nZeyi Liu, Arpit Bahety, and Shuran Song.\n\n\nReflect: Summarizing robot experiences for failure explanation and correction.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 3468–3484. PMLR, 2023.",
        "chinese": "[23]\n\nZeyi Liu, Arpit Bahety, and Shuran Song.\n\n\nReflect: Summarizing robot experiences for failure explanation and correction.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 3468–3484. PMLR, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b094",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[24]\n\nEdith Llontop and Kalyan Vadrevu.\n\n\nNVIDIA Isaac GR00T N1.7: Open reasoning VLA model for humanoid robots.\n\n\nNVIDIA, Hugging Face blog, 2026.",
        "chinese": "[24]\n\nEdith Llontop and Kalyan Vadrevu.\n\n\nNVIDIA Isaac GR00T N1.7: Open reasoning VLA model for humanoid robots.\n\n\nNVIDIA, Hugging Face blog, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b095",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[25]\n\nRunyu Lu, Yubo Wu, Ethan Kou, Haotian Lin, Letian Fu, Wenli Xiao, Ajay Mandlekar, Yinzhen Xu, Guanya Shi, Ken Goldberg, Ang Chen, Mosharaf Chowdhury, Jan Kautz, Yuke Zhu, Linxi \"Jim\" Fan, and Guanzhi Wang.\n\n\nASPIRE: Agentic /Skills discovery for robotics.\n\n\n*arXiv preprint arXiv:2607.00272*, 2026.",
        "chinese": "[25]\n\nRunyu Lu, Yubo Wu, Ethan Kou, Haotian Lin, Letian Fu, Wenli Xiao, Ajay Mandlekar, Yinzhen Xu, Guanya Shi, Ken Goldberg, Ang Chen, Mosharaf Chowdhury, Jan Kautz, Yuke Zhu, Linxi \"Jim\" Fan, and Guanzhi Wang.\n\n\nASPIRE: Agentic /Skills discovery for robotics.\n\n\n*arXiv preprint arXiv:2607.00272*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b096",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[26]\n\nYecheng Jason Ma, William Liang, Guanzhi Wang, De-An Huang, Osbert Bastani, Dinesh Jayaraman, Yuke Zhu, Linxi Fan, and Anima Anandkumar.\n\n\nEureka: Human-level reward design via coding large language models.\n\n\nIn *International Conference on Learning Representations*, 2024.",
        "chinese": "[26]\n\nYecheng Jason Ma, William Liang, Guanzhi Wang, De-An Huang, Osbert Bastani, Dinesh Jayaraman, Yuke Zhu, Linxi Fan, and Anima Anandkumar.\n\n\nEureka: Human-level reward design via coding large language models.\n\n\nIn *International Conference on Learning Representations*, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b097",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[27]\n\nAman Madaan, Niket Tandon, Prakhar Gupta, Skyler Hallinan, Luyu Gao, Sarah Wiegreffe, Uri Alon, Nouha Dziri, Shrimai Prabhumoye, Yiming Yang, Shashank Gupta, Bodhisattwa Prasad Majumder, Katherine Hermann, Sean Welleck, Amir Yazdanbakhsh, and Peter Clark.\n\n\nSelf-Refine: Iterative Refinement with Self-Feedback.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "chinese": "[27]\n\nAman Madaan, Niket Tandon, Prakhar Gupta, Skyler Hallinan, Luyu Gao, Sarah Wiegreffe, Uri Alon, Nouha Dziri, Shrimai Prabhumoye, Yiming Yang, Shashank Gupta, Bodhisattwa Prasad Majumder, Katherine Hermann, Sean Welleck, Amir Yazdanbakhsh, and Peter Clark.\n\n\nSelf-Refine: Iterative Refinement with Self-Feedback.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b098",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[28]\n\nManifold AI Team.\n\n\nR2SI: Recursive robot self-improvement via a bi-level agentic system with agent–model co-evolution.\n\n\nTechnical report, Manifold AI, 2026.",
        "chinese": "[28]\n\nManifold AI Team.\n\n\nR2SI: Recursive robot self-improvement via a bi-level agentic system with agent–model co-evolution.\n\n\nTechnical report, Manifold AI, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b099",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[29]\n\nMMLab & PhysicalRSI contributors.\n\n\nPhysical RSI 1.0: Recursive self-harness for scaling embodied skills.\n\n\nProject website and open-source software, 2026.",
        "chinese": "[29]\n\nMMLab & PhysicalRSI contributors.\n\n\nPhysical RSI 1.0: Recursive self-harness for scaling embodied skills.\n\n\nProject website and open-source software, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b100",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[30]\n\nSoroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.\n\n\nRoboCasa365: A large-scale simulation framework for training and benchmarking generalist robots.\n\n\nIn *International Conference on Learning Representations (ICLR)*, 2026.",
        "chinese": "[30]\n\nSoroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.\n\n\nRoboCasa365: A large-scale simulation framework for training and benchmarking generalist robots.\n\n\nIn *International Conference on Learning Representations (ICLR)*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b101",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[31]\n\nOpenAI.\n\n\nIntroducing GPT-6.1 Sol, 2026a.",
        "chinese": "[31]\n\nOpenAI.\n\n\nIntroducing GPT-6.1 Sol, 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b102",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[32]\n\nOpenAI.\n\n\nGPT-6 Astra: A new generation of intelligence, 2026b.",
        "chinese": "[32]\n\nOpenAI.\n\n\nGPT-6 Astra: A new generation of intelligence, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b103",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[33]\n\nPhysical Intelligence, Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Kevin Black, Ken Conley, Grace Connors, James Darpinian, Karan Dhabalia, Jared DiCarlo, Danny Driess, Michael Equi, Adnan Esmail, Yunhao Fang, Chelsea Finn, Catherine Glossop, Thomas Godden, Ivan Goryachev, Lachy Groom, Hunter Hancock, Karol Hausman, Gashon Hussein, Brian Ichter, Szymon Jakubczak, Rowan Jen, Tim Jones, Ben Katz, Liyiming Ke, Chandra Kuchi, Marinda Lamb, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Yao Lu, Vishnu Mano, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Charvi Sharma, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, Will Stoeckle, Alex Swerdlow, James Tanner, Marcel Torne, Quan Vuong, Anna Walling, Haohuan Wang, Blake Williams, Sukwon Yoo, Lili Yu, Ury Zhilinsky, and Zhiyuan Zhou.\n\n\n$\\pi^{*}_{0.6}$: A VLA that learns from experience, 2025a.",
        "chinese": "[33]\n\nPhysical Intelligence, Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Kevin Black, Ken Conley, Grace Connors, James Darpinian, Karan Dhabalia, Jared DiCarlo, Danny Driess, Michael Equi, Adnan Esmail, Yunhao Fang, Chelsea Finn, Catherine Glossop, Thomas Godden, Ivan Goryachev, Lachy Groom, Hunter Hancock, Karol Hausman, Gashon Hussein, Brian Ichter, Szymon Jakubczak, Rowan Jen, Tim Jones, Ben Katz, Liyiming Ke, Chandra Kuchi, Marinda Lamb, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Yao Lu, Vishnu Mano, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Charvi Sharma, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, Will Stoeckle, Alex Swerdlow, James Tanner, Marcel Torne, Quan Vuong, Anna Walling, Haohuan Wang, Blake Williams, Sukwon Yoo, Lili Yu, Ury Zhilinsky, and Zhiyuan Zhou.\n\n\n$\\pi^{*}_{0.6}$: A VLA that learns from experience, 2025a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b104",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[34]\n\nPhysical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Manuel Y. Galliker, Dibya Ghosh, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, James Tanner, Quan Vuong, Homer Walke, Anna Walling, Haohuan Wang, Lili Yu, and Ury Zhilinsky.\n\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization, 2025b.",
        "chinese": "[34]\n\nPhysical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Manuel Y. Galliker, Dibya Ghosh, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, James Tanner, Quan Vuong, Homer Walke, Anna Walling, Haohuan Wang, Lili Yu, and Ury Zhilinsky.\n\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization, 2025b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b105",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[35]\n\nPhysical Intelligence, Bo Ai, Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Greg Balke, Kevin Black, George Bokinsky, Shihao Cao, Thomas Charbonnier, Vedant Choudhary, Foster Collins, Ken Conley, Grace Connors, James Darpinian, Karan Dhabalia, Maitrayee Dhaka, Jared DiCarlo, Danny Driess, Michael Equi, Adnan Esmail, Yunhao Fang, Chelsea Finn, Catherine Glossop, Thomas Godden, Ivan Goryachev, Lachlan Groom, Haroun Habeeb, Hunter Hancock, Karol Hausman, Gashon Hussein, Victor Hwang, Brian Ichter, Connor Jacobsen, Szymon Jakubczak, Rowan Jen, Tim Jones, Gregg Kammerer, Ben Katz, Liyiming Ke, Mairbek Khadikov, Chandra Kuchi, Marinda Lamb, Devin LeBlanc, Brendon LeCount, Sergey Levine, Xinyu Li, Adrian Li-Bell, Vladislav Lialin, Zhonglin Liang, Wallace Lim, Yao Lu, Enyu Luo, Vishnu Mano, Nandan Marwaha, Aikys Mongush, Liam Murphy, Suraj Nair, Tyler Patterson, Karl Pertsch, Allen Z. Ren, Gavin Schelske, Charvi Sharma, Baifeng Shi, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, Will\nStoeckle, Jiaming Tang, Jimmy Tanner, Shalom Tekeste, Marcel Torne, Kyle Vedder, Quan Vuong, Anna Walling, Haohuan Wang, Jason Wang, XuDong Wang, Chris Whalen, Samuel Whitmore, Blake Williams, Charles Xu, Sukwon Yoo, Lili Yu, Wuming Zhang, Zhuoyang Zhang, and Ury Zhilinsky.\n\n\n$\\pi_{0.7}$: A steerable generalist robotic foundation model with emergent capabilities, 2026.",
        "chinese": "[35]\n\nPhysical Intelligence, Bo Ai, Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Greg Balke, Kevin Black, George Bokinsky, Shihao Cao, Thomas Charbonnier, Vedant Choudhary, Foster Collins, Ken Conley, Grace Connors, James Darpinian, Karan Dhabalia, Maitrayee Dhaka, Jared DiCarlo, Danny Driess, Michael Equi, Adnan Esmail, Yunhao Fang, Chelsea Finn, Catherine Glossop, Thomas Godden, Ivan Goryachev, Lachlan Groom, Haroun Habeeb, Hunter Hancock, Karol Hausman, Gashon Hussein, Victor Hwang, Brian Ichter, Connor Jacobsen, Szymon Jakubczak, Rowan Jen, Tim Jones, Gregg Kammerer, Ben Katz, Liyiming Ke, Mairbek Khadikov, Chandra Kuchi, Marinda Lamb, Devin LeBlanc, Brendon LeCount, Sergey Levine, Xinyu Li, Adrian Li-Bell, Vladislav Lialin, Zhonglin Liang, Wallace Lim, Yao Lu, Enyu Luo, Vishnu Mano, Nandan Marwaha, Aikys Mongush, Liam Murphy, Suraj Nair, Tyler Patterson, Karl Pertsch, Allen Z. Ren, Gavin Schelske, Charvi Sharma, Baifeng Shi, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, Will\nStoeckle, Jiaming Tang, Jimmy Tanner, Shalom Tekeste, Marcel Torne, Kyle Vedder, Quan Vuong, Anna Walling, Haohuan Wang, Jason Wang, XuDong Wang, Chris Whalen, Samuel Whitmore, Blake Williams, Charles Xu, Sukwon Yoo, Lili Yu, Wuming Zhang, Zhuoyang Zhang, and Ury Zhilinsky.\n\n\n$\\pi_{0.7}$: A steerable generalist robotic foundation model with emergent capabilities, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b106",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[36]\n\nAllen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, and Anirudha Majumdar.\n\n\nRobots that ask for help: Uncertainty alignment for large language model planners.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 661–682. PMLR, 2023.",
        "chinese": "[36]\n\nAllen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, and Anirudha Majumdar.\n\n\nRobots that ask for help: Uncertainty alignment for large language model planners.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 661–682. PMLR, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b107",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[37]\n\nPratyusha Sharma, Balakumar Sundaralingam, Valts Blukis, Chris Paxton, Tucker Hermans, Antonio Torralba, Jacob Andreas, and Dieter Fox.\n\n\nCorrecting Robot Plans with Natural Language Feedback.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2022.",
        "chinese": "[37]\n\nPratyusha Sharma, Balakumar Sundaralingam, Valts Blukis, Chris Paxton, Tucker Hermans, Antonio Torralba, Jacob Andreas, and Dieter Fox.\n\n\nCorrecting Robot Plans with Natural Language Feedback.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b108",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[38]\n\nLucy Xiaoyang Shi, Zheyuan Hu, Tony Z. Zhao, Archit Sharma, Karl Pertsch, Jianlan Luo, Sergey Levine, and Chelsea Finn.\n\n\nYell at your robot: Improving on-the-fly from language corrections.\n\n\nIn *Proceedings of Robotics: Science and Systems*, Delft, Netherlands, 2024.",
        "chinese": "[38]\n\nLucy Xiaoyang Shi, Zheyuan Hu, Tony Z. Zhao, Archit Sharma, Karl Pertsch, Jianlan Luo, Sergey Levine, and Chelsea Finn.\n\n\nYell at your robot: Improving on-the-fly from language corrections.\n\n\nIn *Proceedings of Robotics: Science and Systems*, Delft, Netherlands, 2024.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b109",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[39]\n\nNoah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao.\n\n\nReflexion: Language agents with verbal reinforcement learning.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "chinese": "[39]\n\nNoah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao.\n\n\nReflexion: Language agents with verbal reinforcement learning.\n\n\nIn *Advances in Neural Information Processing Systems*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b110",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[40]\n\nMohit Shridhar, Lucas Manuelli, and Dieter Fox.\n\n\nCliport: What and where pathways for robotic manipulation.\n\n\nIn *Proceedings of the 5th Conference on Robot Learning*, pages 894–906. PMLR, 2022.",
        "chinese": "[40]\n\nMohit Shridhar, Lucas Manuelli, and Dieter Fox.\n\n\nCliport: What and where pathways for robotic manipulation.\n\n\nIn *Proceedings of the 5th Conference on Robot Learning*, pages 894–906. PMLR, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b111",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[41]\n\nIshika Singh, Valts Blukis, Arsalan Mousavian, Ankit Goyal, Danfei Xu, Jonathan Tremblay, Dieter Fox, Jesse Thomason, and Animesh Garg.\n\n\nProgPrompt: Generating situated robot task plans using large language models.\n\n\n*arXiv preprint arXiv:2209.11302*, 2022.",
        "chinese": "[41]\n\nIshika Singh, Valts Blukis, Arsalan Mousavian, Ankit Goyal, Danfei Xu, Jonathan Tremblay, Dieter Fox, Jesse Thomason, and Animesh Garg.\n\n\nProgPrompt: Generating situated robot task plans using large language models.\n\n\n*arXiv preprint arXiv:2209.11302*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b112",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[42]\n\nPython Song, Zhixuan Liang, Kelsey Fu, Mengdi Wang, Junfeng Yang, and Shilong Liu.\n\n\nEmbodiedRSI: Active continual robot learning through hypothesis-guided co-evolution.\n\n\n*arXiv preprint arXiv:2610.10498*, 2026.",
        "chinese": "[42]\n\nPython Song, Zhixuan Liang, Kelsey Fu, Mengdi Wang, Junfeng Yang, and Shilong Liu.\n\n\nEmbodiedRSI: Active continual robot learning through hypothesis-guided co-evolution.\n\n\n*arXiv preprint arXiv:2610.10498*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b113",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[43]\n\nGuanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar.\n\n\nVoyager: An open-ended embodied agent with large language models.\n\n\n*arXiv preprint arXiv:2305.16291*, 2023.",
        "chinese": "[43]\n\nGuanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar.\n\n\nVoyager: An open-ended embodied agent with large language models.\n\n\n*arXiv preprint arXiv:2305.16291*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b114",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[44]\n\nWenli Xiao, Jia Xie, Tonghe Zhang, Haotian Lin, Letian \"Max\" Fu, Haoru Xue, Jalen Lu, Yi Yang, Cunxi Dai, Zi Wang, Jimmy Wu, Guanzhi Wang, S. Shankar Sastry, Ken Goldberg, Linxi \"Jim\" Fan, Yuke Zhu, and Guanya Shi.\n\n\nENPIRE: Agentic robot policy self-improvement in the real world, 2026.",
        "chinese": "[44]\n\nWenli Xiao, Jia Xie, Tonghe Zhang, Haotian Lin, Letian \"Max\" Fu, Haoru Xue, Jalen Lu, Yi Yang, Cunxi Dai, Zi Wang, Jimmy Wu, Guanzhi Wang, S. Shankar Sastry, Ken Goldberg, Linxi \"Jim\" Fan, Yuke Zhu, and Guanya Shi.\n\n\nENPIRE: Agentic robot policy self-improvement in the real world, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b115",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[45]\n\nXiaomi Robotics Team, Jun Guo, Piaopiao Jin, Jason Li, Peiyan Li, Yingyan Li, Futeng Liu, Wanli Peng, Optimus Qin, Yifei Su, Nan Sun, Qiao Sun, Runze Suo, Heyun Wang, Yunhong Wang, Rujie Wu, Caoyu Xia, Lina Zhang, Jack Zhao, Guoliang Chen, Wenlong Chen, Xinze He, Bin Li, Qing Li, Zhuorong Li, Heng Qu, Wenxuan Song, Diyun Xiang, Yifan Xie, Peiran Xu, Hangjun Ye, Wen Ye, Han Zhao, and Quanyun Zhou.\n\n\nXiaomi-Robotics-1: Scaling vision-language-action models with over 100K hours of real-world trajectories.\n\n\n*arXiv preprint arXiv:2607.15330*, 2026.",
        "chinese": "[45]\n\nXiaomi Robotics Team, Jun Guo, Piaopiao Jin, Jason Li, Peiyan Li, Yingyan Li, Futeng Liu, Wanli Peng, Optimus Qin, Yifei Su, Nan Sun, Qiao Sun, Runze Suo, Heyun Wang, Yunhong Wang, Rujie Wu, Caoyu Xia, Lina Zhang, Jack Zhao, Guoliang Chen, Wenlong Chen, Xinze He, Bin Li, Qing Li, Zhuorong Li, Heng Qu, Wenxuan Song, Diyun Xiang, Yifan Xie, Peiran Xu, Hangjun Ye, Wen Ye, Han Zhao, and Quanyun Zhou.\n\n\nXiaomi-Robotics-1: Scaling vision-language-action models with over 100K hours of real-world trajectories.\n\n\n*arXiv preprint arXiv:2607.15330*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b116",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[46]\n\nHan Xue, Jieji Ren, Wendi Chen, Gu Zhang, Fang Yuan, Guoying Gu, Huazhe Xu, and Cewu Lu.\n\n\nReactive Diffusion Policy: Slow-Fast Visual-Tactile Policy Learning for Contact-Rich Manipulation.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2025.",
        "chinese": "[46]\n\nHan Xue, Jieji Ren, Wendi Chen, Gu Zhang, Fang Yuan, Guoying Gu, Huazhe Xu, and Cewu Lu.\n\n\nReactive Diffusion Policy: Slow-Fast Visual-Tactile Policy Learning for Contact-Rich Manipulation.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b117",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[47]\n\nShunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao.\n\n\nReAct: Synergizing Reasoning and Acting in Language Models.\n\n\nIn *International Conference on Learning Representations*, 2023.",
        "chinese": "[47]\n\nShunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao.\n\n\nReAct: Synergizing Reasoning and Acting in Language Models.\n\n\nIn *International Conference on Learning Representations*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b118",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[48]\n\nSeonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, Ayaan Malik, Kyungmin Lee, William Liang, Nadun Ranawaka, Jiasheng Gu, Yinzhen Xu, Guanzhi Wang, Fengyuan Hu, Avnish Narayan, Johan Bjorck, Jing Wang, Gwanghyun Kim, Dantong Niu, Ruijie Zheng, Yuqi Xie, Jimmy Wu, Qi Wang, Ryan Julian, Danfei Xu, Yilun Du, Yevgen Chebotar, Scott Reed, Jan Kautz, Yuke Zhu, Linxi \"Jim\" Fan, and Joel Jang.\n\n\nWorld action models are zero-shot policies, 2026.",
        "chinese": "[48]\n\nSeonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, Ayaan Malik, Kyungmin Lee, William Liang, Nadun Ranawaka, Jiasheng Gu, Yinzhen Xu, Guanzhi Wang, Fengyuan Hu, Avnish Narayan, Johan Bjorck, Jing Wang, Gwanghyun Kim, Dantong Niu, Ruijie Zheng, Yuqi Xie, Jimmy Wu, Qi Wang, Ryan Julian, Danfei Xu, Yilun Du, Yevgen Chebotar, Scott Reed, Jan Kautz, Yuke Zhu, Linxi \"Jim\" Fan, and Joel Jang.\n\n\nWorld action models are zero-shot policies, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b119",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[49]\n\nHeyang Yu, Haomin Li, Sihang Li, Jixin Yan, Shiyun Peng, Wanqi Zhong, Tianyu Xin, Yuan Yao, Xiaoyu Tian, and Yiming Li.\n\n\nRoboDoctor: Training-free recursive self-improvement for robot policies, 2026.",
        "chinese": "[49]\n\nHeyang Yu, Haomin Li, Sihang Li, Jixin Yan, Shiyun Peng, Wanqi Zhong, Tianyu Xin, Yuan Yao, Xiaoyu Tian, and Yiming Li.\n\n\nRoboDoctor: Training-free recursive self-improvement for robot policies, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b120",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[50]\n\nAndy Zeng, Pete Florence, Jonathan Tompson, Stefan Welker, Jonathan Chien, Maria Attarian, Travis Armstrong, Ivan Krasin, Dan Duong, Vikas Sindhwani, and Johnny Lee.\n\n\nTransporter networks: Rearranging the visual world for robotic manipulation.\n\n\nIn *Proceedings of the 2020 Conference on Robot Learning*, pages 726–747. PMLR, 2021.",
        "chinese": "[50]\n\nAndy Zeng, Pete Florence, Jonathan Tompson, Stefan Welker, Jonathan Chien, Maria Attarian, Travis Armstrong, Ivan Krasin, Dan Duong, Vikas Sindhwani, and Johnny Lee.\n\n\nTransporter networks: Rearranging the visual world for robotic manipulation.\n\n\nIn *Proceedings of the 2020 Conference on Robot Learning*, pages 726–747. PMLR, 2021.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b121",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[51]\n\nWenbo Zhang, Kaixuan Wang, Yutao Ouyang, Xiaoyu Huang, Liyang Li, Kailun Su, Weiyang Jin, Wenhao Chai, Haotian Liang, Zhiyang Dou, Yue Chen, and Tianxing Chen.\n\n\nAn unexpected robot policy: Early evaluations of GPT-6 Astra on RoboDojo and beyond, 2026a.",
        "chinese": "[51]\n\nWenbo Zhang, Kaixuan Wang, Yutao Ouyang, Xiaoyu Huang, Liyang Li, Kailun Su, Weiyang Jin, Wenhao Chai, Haotian Liang, Zhiyang Dou, Yue Chen, and Tianxing Chen.\n\n\nAn unexpected robot policy: Early evaluations of GPT-6 Astra on RoboDojo and beyond, 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b122",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[52]\n\nYixian Zhang, Huanming Zhang, Feng Gao, Xiao Li, Zhihao Liu, Yi Nie, Chunyang Zhu, Jiaxing Qiu, Yuchen Yan, Jiyuan Liu, Wenhao Tang, Jiaji Rao, Zhengru Fang, Changxu Wei, Yu Wang, Wenbo Ding, and Chao Yu.\n\n\nHarness VLA: Steering frozen VLAs into reliable manipulation primitives via memory-guided agents.\n\n\n*arXiv preprint arXiv:2607.08448*, 2026b.",
        "chinese": "[52]\n\nYixian Zhang, Huanming Zhang, Feng Gao, Xiao Li, Zhihao Liu, Yi Nie, Chunyang Zhu, Jiaxing Qiu, Yuchen Yan, Jiyuan Liu, Wenhao Tang, Jiaji Rao, Zhengru Fang, Changxu Wei, Yu Wang, Wenbo Ding, and Chao Yu.\n\n\nHarness VLA: Steering frozen VLAs into reliable manipulation primitives via memory-guided agents.\n\n\n*arXiv preprint arXiv:2607.08448*, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b123",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[53]\n\nTony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn.\n\n\nLearning Fine-Grained Bimanual Manipulation with Low-Cost Hardware.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2023.",
        "chinese": "[53]\n\nTony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn.\n\n\nLearning Fine-Grained Bimanual Manipulation with Low-Cost Hardware.\n\n\nIn *Proceedings of Robotics: Science and Systems*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "agent-on-guard-b124",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[54]\n\nBrianna Zitkovich, Tianhe Yu, Sichun Xu, Peng Xu, Ted Xiao, Fei Xia, Jialin Wu, Paul Wohlhart, Stefan Welker, Ayzaan Wahid, Quan Vuong, Vincent Vanhoucke, Huong Tran, Radu Soricut, Anikait Singh, Jaspiar Singh, Pierre Sermanet, Pannag R. Sanketi, Grecia Salazar, Michael S. Ryoo, Krista Reymann, Kanishka Rao, Karl Pertsch, Igor Mordatch, Henryk Michalewski, Yao Lu, Sergey Levine, Lisa Lee, Tsang-Wei Edward Lee, Isabel Leal, Yuheng Kuang, Dmitry Kalashnikov, Ryan Julian, Nikhil J. Joshi, Alex Irpan, Brian Ichter, Jasmine Hsu, Alexander Herzog, Karol Hausman, Keerthana Gopalakrishnan, Chuyuan Fu, Pete Florence, Chelsea Finn, Kumar Avinava Dubey, Danny Driess, Tianli Ding, Krzysztof Marcin Choromanski, Xi Chen, Yevgen Chebotar, Justice Carbajal, Noah Brown, Anthony Brohan, Montserrat Gonzalez Arenas, and Kehang Han.\n\n\nRt-2: Vision-language-action models transfer web knowledge to robotic control.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 2165–2183. PMLR, 2023.",
        "chinese": "[54]\n\nBrianna Zitkovich, Tianhe Yu, Sichun Xu, Peng Xu, Ted Xiao, Fei Xia, Jialin Wu, Paul Wohlhart, Stefan Welker, Ayzaan Wahid, Quan Vuong, Vincent Vanhoucke, Huong Tran, Radu Soricut, Anikait Singh, Jaspiar Singh, Pierre Sermanet, Pannag R. Sanketi, Grecia Salazar, Michael S. Ryoo, Krista Reymann, Kanishka Rao, Karl Pertsch, Igor Mordatch, Henryk Michalewski, Yao Lu, Sergey Levine, Lisa Lee, Tsang-Wei Edward Lee, Isabel Leal, Yuheng Kuang, Dmitry Kalashnikov, Ryan Julian, Nikhil J. Joshi, Alex Irpan, Brian Ichter, Jasmine Hsu, Alexander Herzog, Karol Hausman, Keerthana Gopalakrishnan, Chuyuan Fu, Pete Florence, Chelsea Finn, Kumar Avinava Dubey, Danny Driess, Tianli Ding, Krzysztof Marcin Choromanski, Xi Chen, Yevgen Chebotar, Justice Carbajal, Noah Brown, Anthony Brohan, Montserrat Gonzalez Arenas, and Kehang Han.\n\n\nRt-2: Vision-language-action models transfer web knowledge to robotic control.\n\n\nIn *Proceedings of The 7th Conference on Robot Learning*, pages 2165–2183. PMLR, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      }
    ]
  }
];
