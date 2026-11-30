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
        "id": "robolivemem-reuse-notice",
        "sectionId": "reuse-notice",
        "kind": "paragraph",
        "label": "编辑说明（非原文）",
        "english": "Original paper by Yunbei Zhang, Yuyou Zhang, Janet Wang, Ming Liu, Yijiang Li, Yikai Wang, Weirui Ye, Ding Zhao, Jihun Hamm: [official source](https://arxiv.org/abs/2611.30047v1). Source text, figures and Chinese translation are provided under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation, table reformatting and the disclosed figure crop are adaptations; no author endorsement is implied.",
        "chinese": "原论文作者：Yunbei Zhang、Yuyou Zhang、Janet Wang、Ming Liu、Yijiang Li、Yikai Wang、Weirui Ye、Ding Zhao、Jihun Hamm；[官方来源](https://arxiv.org/abs/2611.30047v1)。原文、图表及中文译文按[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)提供。翻译、表格重排与已说明的图像裁切属于改编，不表示作者认可本项目。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "frontmatter",
    "titleEn": "RoboLiveMem: Is Robot Memory Solved When the World Does Not Wait?",
    "titleZh": "RoboLiveMem：当世界不再等待，机器人记忆真的解决了吗？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b001",
        "sectionId": "frontmatter",
        "kind": "heading",
        "english": "RoboLiveMem: Is Robot Memory Solved When the World Does Not Wait?",
        "chinese": "RoboLiveMem：当世界不再等待，机器人记忆真的解决了吗？",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "abstract1",
    "titleEn": "Abstract",
    "titleZh": "摘要",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b002",
        "sectionId": "abstract1",
        "kind": "heading",
        "english": "Abstract",
        "chinese": "摘要",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b003",
        "sectionId": "abstract1",
        "kind": "paragraph",
        "english": "Robot agents built on frontier vision-language models now solve most robot memory benchmarks. Does this mean they can\nremember what they need in a home, where people and machines keep moving things? Existing memory benchmarks cannot\nanswer this question, because they pause the simulator while the model thinks: nothing can change during a decision, so\nwhatever the robot remembers is still true when it acts. We introduce RoboLiveMem, a benchmark that runs the same memory\ntasks twice, once with the world paused while the model thinks and once with the world running. It contains 29 task\nfamilies in three tiers, from 16 realistic BEHAVIOR-1K scenes of homes, workshops and a restaurant to controlled\nManiSkill tasks. Every task mixes real changes with harmless look-alikes and runs without any change, so that no fixed\nstrategy succeeds, and most tasks have a twin that keeps the change in view, which separates forgetting from acting\ntoo late.\nTesting 16 models on 34,176 episodes, we find three surprises. (1) Paused results hide the problem: when a\nremembered object changes in a realistic scene, the 8 Claude and GPT models succeed in 97% of episodes on\naverage with the world paused, but in only 50% with the world running, and their ranking changes: Claude\nOpus 5.5, which never fails when paused, succeeds in 44%. (2) Speed is not the fix: slower models do no worse, and\nmodels given only 2 s per decision still fall at least 36 points below their paused success. (3) Models see\nthe change but act on camera frames from before it ended. Looking again just before acting closes most of the\nrealistic gap, yet when identical objects are swapped several times, all nine models we test still lose points to\nmemory.",
        "chinese": "基于前沿视觉语言模型的机器人Agent，如今能解决大多数机器人记忆基准任务。这是否意味着，当家中人和机器不断搬动物品时，它们也能记住所需的信息？现有记忆基准无法回答，因为它们在模型思考时暂停模拟器：决策期间什么都不会改变，因此机器人记住的内容在动作时仍然正确。我们提出RoboLiveMem，把同样的记忆任务运行两遍：一遍在模型思考时暂停世界，一遍让世界继续运行。它有三个层级、29个任务族，从16个真实感BEHAVIOR-1K家庭、车间和餐厅场景，到受控的ManiSkill任务。每项任务混合真实变化、无害的相似动作和无变化情形，使固定策略无法通吃；大多数任务还有让变化保持可见的孪生版本，用于区分遗忘和动作太晚。\n\n在16个模型、34,176个episode上测试后，我们发现三点意外。(1)暂停结果掩盖了问题：真实感场景中记忆对象发生变化时，8个Claude与GPT模型在暂停世界中平均成功97%，在持续运行世界中却仅50%，排名也改变；暂停时从不失败的Claude Opus5.5，实时成功率仅44%。(2)速度并不是解决办法：较慢模型并不更差，即使每次决策只计2秒，模型仍至少比暂停成功率低36个百分点。(3)模型看到了变化，却依据变化结束前的相机帧行动。在动手前再看一眼能弥补真实感场景的大部分差距，但当相同对象被多次交换时，所测试9个模型仍全部因记忆而损失分数。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b004",
        "sectionId": "abstract1",
        "kind": "figure-caption",
        "english": "Figure 1: **Robot memory benchmarks pause the world, and RoboLiveMem does not. Left: one recorded episode of\n*Grandpa’s mug* (BEHAVIOR-1K, Claude Opus 5.5). Grandpa’s mug stands at mark 1 among identical look-alikes. Under\nthe paused clock thinking costs no world time and the episode succeeds. Under the live clock the son swaps the mugs\nwhile the model thinks, the model commits to “pick 1” from the frame at 13.0 s (a) before the swap is over (b, c),\nand it lifts the look-alike (d), although the swap was in its own camera stream. Right: success of the\n8 Claude and GPT models on the realistic episodes in which a remembered object changes, with the world paused and\nrunning, and the drop.**",
        "chinese": "图1：**机器人记忆基准会暂停世界，而RoboLiveMem不会。左：记录到的一次“爷爷的杯子”episode（BEHAVIOR-1K，Claude Opus5.5）。爷爷的杯子最初放在编号1处，周围是外观相同的杯子。在暂停时钟下，思考不消耗世界时间，episode成功。在实时钟下，儿子在模型思考时交换杯子；模型依据13.0秒的帧(a)，在交换尚未结束(b、c)前提交“拿1号”，最终拿起外观相同的另一个杯子(d)，尽管交换过程出现在它自己的相机流中。右：8个Claude与GPT模型在记忆对象发生变化的真实感episode中，暂停和实时成功率及下降幅度。**",
        "evidenceKeys": [
          "Fig. 1"
        ],
        "imageSrc": "/papers/robolivemem/figure-1.png",
        "imageAlt": "图1：**机器人记忆基准会暂停世界，而RoboLiveMem不会。左：记录到的一次“爷爷的杯子”episode（BEHAVIOR-1K，Claude Opus5.5）。爷爷的杯子最初放在编号1处，周围是外观相同的杯子。在暂停时钟下，思考不消耗世界时间，episode成功。在实时钟下，儿子在模型思考时交换杯子；模型依据13.0秒的帧(a)，在交换尚未结束(b、c)前提交“拿1号”，最终拿起外观相同的另一个杯子(d)，尽管交换过程出现在它自己的相机流中。右：8个Claude与GPT模型在记忆对象发生变化的真实感episode中，暂停和实时成功率及下降幅度。**"
      }
    ]
  },
  {
    "id": "S1",
    "titleEn": "1 Introduction",
    "titleZh": "1 引言",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b005",
        "sectionId": "S1",
        "kind": "heading",
        "english": "1 Introduction",
        "chinese": "1 引言",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b006",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "A robot that works in a home has to remember what it can no longer see: which of three identical mugs is Grandpa’s,\nwhether the soup has already been salted, where the keys were put. Memory has therefore become a standard test for\nrobot policies, and several recent benchmarks measure\nit [10, 7, 6, 18, 8]. Agents built\non frontier vision-language models now solve most of these tasks, often as well as people\ndo [16, 32, 24, 37]. Robot memory, at least for such agents,\nlooks nearly solved.",
        "chinese": "在家中工作的机器人必须记住当前看不到的事：三个相同杯子哪一个属于爷爷、汤是否已经加盐、钥匙被放在哪里。因此，记忆已成为机器人策略的标准测试，多项近期基准都在衡量它[10,7,6,18,8]。基于前沿视觉语言模型的Agent如今能解决大部分此类任务，表现往往接近或达到人类水平[16,32,24,37]。至少对这类Agent来说，机器人记忆看起来已经接近解决。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b007",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "All of these benchmarks share one assumption: the simulator stops while the model thinks. A frontier model needs\nseconds for each decision. In a paused world nothing changes during that time, so whatever the robot remembers when it\nstarts to decide is still true when its command runs. A real home does not wait. In Fig. 1, the robot sees\nGrandpa’s mug at mark 1 and starts to think. Meanwhile the son, who is setting the table, swaps the two mugs. When the\nrobot acts, its memory is wrong, even though its own camera recorded the swap while it was thinking. With the simulator\npaused, the same episode succeeds.",
        "chinese": "这些基准都有一个共同假设：模型思考时，模拟器停止。前沿模型每次决策需要几秒。在暂停世界里，这段时间什么都不变，所以机器人开始决策时记住的内容，在命令执行时仍然正确。真实家庭不会等待。图1中，机器人看到爷爷的杯子在编号1处，随后开始思考。同时，正在摆餐具的儿子交换了两个杯子。机器人动手时，记忆已经过时，尽管它自己的相机在思考期间记录了交换。若模拟器暂停，同一个episode就会成功。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b008",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We call the missing ability *live memory*: keeping what the robot remembers correct while people or machines\nchange it during the robot’s own decision. No existing benchmark measures it (Tab. 1). Memory benchmarks\nsuch as RoboMME [10], MIKASA-Robo [7], RMBench [6] and\nRoboMemArena [18] hide state from the robot, but the world moves only when the policy acts.\nReal-time benchmarks such as Realtime-Bench [27], Gaia2 [12],\nRobo-bench [30] and a mode of Embodied First Exam [22] let time run while the model\nthinks, but the state that matters is mostly in view when the agent acts, so they test speed rather than memory. When a\nmodel fails in a moving world, there are three possible reasons, and a benchmark has to tell them apart: the model may\nbe too slow; it may not look at the right moment, since most agents stop watching while they think; or it may lose\ntrack of what changed.",
        "chinese": "我们把缺失的能力称为*实时记忆*：当人或机器在机器人自身决策期间改变状态时，仍让它记住的内容保持正确。没有现有基准衡量这项能力（表1）。RoboMME[10]、MIKASA-Robo[7]、RMBench[6]和RoboMemArena[18]等记忆基准对机器人隐藏状态，但世界只随策略动作推进。Realtime-Bench[27]、Gaia2[12]、Robo-bench[30]及Embodied First Exam的一种模式[22]让模型思考时的时间继续流逝，但关键状态大多在Agent动手时仍可见，因而主要测速度而非记忆。模型在变化世界中失败，可能有三种原因，基准必须区分：模型太慢；没有在正确时机观察，因为多数Agent思考时不再看；或者没有跟住发生了什么变化。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b009",
        "sectionId": "S1",
        "kind": "table",
        "english": "Table 1: **RoboLiveMem and related benchmarks. Emb.: embodied. Mem.: the task hinges on unobserved state. Run.:\nthe world keeps evolving while the agent thinks. Live: other actors change the remembered state after hand-over.\nCtrl.: decoy and no-change seeds and visible twins. $\\circ$: partly.**\n\n| Benchmark | Emb. | Mem. | Run. | Live | Ctrl. |\n| --- | --- | --- | --- | --- | --- |\n| RoboMME [10] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| MIKASA-Robo [7] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| RMBench [6] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| RoboMemArena [18] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| Realtime-Bench [27] | ✗ | $\\circ$ | ✓ | ✗ | ✗ |\n| Gaia2 [12] | ✗ | ✗ | ✓ | ✗ | ✗ |\n| Robo-bench [30] | ✓ | ✗ | ✓ | ✗ | ✗ |\n| Embodied First Exam [22] | ✓ | ✗ | ✓ | $\\circ$ | ✗ |\n| RoboLiveMem (ours) | ✓ | ✓ | ✓ | ✓ | ✓ |",
        "chinese": "表1：**RoboLiveMem与相关基准。** Emb.：具身；Mem.：任务依赖未观测状态；Run.：Agent思考时世界继续演化；Live：接管后其他actor改变被记忆状态；Ctrl.：包含decoy/null seed和可见孪生；○表示部分满足。\n\n| 基准 | 具身 | 依赖记忆 | 世界持续运行 | 实时记忆 | 控制条件 |\n| --- | --- | --- | --- | --- | --- |\n| RoboMME [10] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| MIKASA-Robo [7] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| RMBench [6] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| RoboMemArena [18] | ✓ | ✓ | ✗ | ✗ | ✗ |\n| Realtime-Bench [27] | ✗ | $\\circ$ | ✓ | ✗ | ✗ |\n| Gaia2 [12] | ✗ | ✗ | ✓ | ✗ | ✗ |\n| Robo-bench [30] | ✓ | ✗ | ✓ | ✗ | ✗ |\n| Embodied First Exam [22] | ✓ | ✗ | ✓ | $\\circ$ | ✗ |\n| RoboLiveMem（本文） | ✓ | ✓ | ✓ | ✓ | ✓ |",
        "evidenceKeys": [
          "Table 1"
        ]
      },
      {
        "id": "robolivemem-b010",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We build RoboLiveMem to measure live memory and to separate these three reasons. It runs every task under two clocks: a\npaused clock, as in earlier benchmarks, and a live clock that charges the model’s thinking time to the world. Eight\ncheckable conditions keep the live version fair (Sec. 3): the change is not announced, the agent does not\ntrigger it, and real changes are mixed with harmless look-alikes and runs without any change, so that no fixed strategy\nwins. Most tasks also have a twin in which the change stays in view, which lets us tell forgetting apart from acting\ntoo late. Its 29 task families come in\nthree tiers (Fig. 2): 16 BEHAVIOR-1K [19] scenes in which people, robots and machines make\nthe changes, a MuJoCo kitchen, and 5 ManiSkill tasks.",
        "chinese": "我们构建RoboLiveMem，以衡量实时记忆并区分这三种原因。每项任务使用两种时钟运行：与此前基准相同的暂停时钟，以及把模型思考时间计入世界的实时钟。八项可检查条件保证实时版本公平（§3）：不提前宣布变化、不由Agent触发变化，同时混合真实变化、无害的相似动作和无变化运行，使固定策略无法获胜。大多数任务还有一个让变化保持可见的孪生版本，便于区分遗忘与行动太晚。29个任务族分为三个层级（图2）：16个由人、机器人和机器造成变化的BEHAVIOR-1K场景[19]、一个MuJoCo厨房，以及5项ManiSkill任务。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b011",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We test 16 models from eight providers on 34,176 episodes (Sec. 5) and find the following.\n(1) Paused success does not predict live success. When a remembered object changes in a realistic scene, the\n8 Claude and GPT models succeed in 97% of episodes on average with the world paused but in only 50%\nwith the world running. Their paused scores are nearly equal and their live scores are not: Opus, perfect when paused,\nsucceeds in 44%, while Fable 5.1, tied for the lowest paused score, succeeds in 86% (Figs. 1 and 3).\nThe eight models we run in our own agent also all lose success live. (2) Speed is not the fix. Slower models do no worse,\nand each of nine models given only 2 s per decision still falls at least 36 points below its paused success\n(Fig. 4). (3) The models see the change. Asked afterwards about the frames they had, they describe it\ncorrectly; they fail because they act on frames taken before the change was over (Fig. 6). Looking again just\nbefore acting recovers most of the realistic gap. (4) What remains is memory. When identical objects are swapped\nseveral times, each of nine models still does at least 12 points worse than when the swaps stay in view, even when it looks\nagain before acting (Tab. 5).",
        "chinese": "我们测试8家供应商的16个模型，共运行34,176个episode（§5），得到以下发现。(1)暂停成功率不能预测实时成功率。在真实感场景中记忆对象变化的episode里，8个Claude/GPT模型暂停平均成功97%，实时仅50%。它们暂停分数几乎相同，实时却差异很大：暂停全对的Opus实时44%，暂停并列最低的Fable5.1实时86%（图1、3）。使用我们自建Agent运行的另外8个模型，在实时设置也全部下降。(2)速度不是解决办法。较慢模型并不更差；即使把每次决策计时限制为2秒，9个模型仍至少比暂停低36个百分点（图4）。(3)模型看到了变化。事后针对它们拿到的帧提问，能够正确描述变化；失败是因为依据变化尚未结束前的帧行动（图6）。动手前重新观察能恢复真实感场景的大部分差距。(4)剩下的才是记忆。当相同物体被多次交换时，即使动手前再观察，9个模型仍各自比交换过程保持可辨认的孪生任务至少低12个百分点（表5）。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b012",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "**Contributions.**   (1) We define live memory by letting the world run while the model thinks, with eight checkable\nconditions for a valid task and a protocol that separates speed, observation and memory. (2) We build RoboLiveMem, to our knowledge the first\nrobot memory benchmark that runs identical tasks with the world paused and running. (3) We evaluate 16 models and\nshow that paused benchmarks overstate the memory of frontier agents.",
        "chinese": "**贡献。** (1)我们通过让模型思考期间世界继续运行来定义实时记忆，并给出有效任务的八项可检查条件，以及区分速度、观察和记忆的协议。(2)我们构建RoboLiveMem；据我们所知，它是首个对相同任务同时进行暂停与实时评估的机器人记忆基准。(3)我们评估16个模型，发现暂停基准高估了前沿Agent的记忆能力。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2",
    "titleEn": "2 Related Work",
    "titleZh": "2 相关工作",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b013",
        "sectionId": "S2",
        "kind": "heading",
        "english": "2 Related Work",
        "chinese": "2 相关工作",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b014",
        "sectionId": "S2",
        "kind": "figure-caption",
        "english": "Figure 2: **Examples from the three tiers. The 16 realistic BEHAVIOR-1K scenes, shown as the agent’s first view\nwith the numbered marks its skills act on, followed by three semi-realistic MuJoCo kitchen families (ochre frame) and two\ncontrolled ManiSkill tasks in their visible-twin form (gray frame). Badges give the memory class (U update, W write)\nand whether the family has a visible twin (V).**",
        "chinese": "图2：**三个层级的示例。** 16个真实感BEHAVIOR-1K场景显示Agent首次视野和技能操作的编号位置，随后是三个半现实MuJoCo厨房任务族（赭色边框）和两个受控ManiSkill任务的可见孪生形式（灰色边框）。徽标给出记忆类别（U更新、W写入），以及任务族是否有可见孪生（V）。",
        "evidenceKeys": [
          "Fig. 2"
        ],
        "imageSrc": "/papers/robolivemem/figure-2.png",
        "imageAlt": "图2：**三个层级的示例。** 16个真实感BEHAVIOR-1K场景显示Agent首次视野和技能操作的编号位置，随后是三个半现实MuJoCo厨房任务族（赭色边框）和两个受控ManiSkill任务的可见孪生形式（灰色边框）。徽标给出记忆类别（U更新、W写入），以及任务族是否有可见孪生（V）。"
      },
      {
        "id": "robolivemem-b015",
        "sectionId": "S2",
        "kind": "paragraph",
        "english": "**Robot memory.**   Memory benchmarks for manipulation test whether a policy can recall hidden objects, counts,\ndemonstrated patterns and past events [10, 7, 8, 6, 18],\nand RoboMME-Interference [23] adds distractors to the history. Memory-augmented\npolicies [25, 35, 26] and agentic systems on frontier\nmodels [16, 32, 24, 4, 37] report near-human or\nabove-human scores on these benchmarks. All of them step the simulator in lockstep with the policy, so the remembered\nstate cannot change while the policy computes. In contrast, RoboLiveMem keeps their notion of memory and lets other actors\nchange the remembered state while the agent deliberates.",
        "chinese": "**机器人记忆。** 操作记忆基准测试策略能否回忆隐藏对象、计数、演示模式和过去事件[10,7,8,6,18]，RoboMME-Interference[23]还向历史中加入干扰。增强记忆的策略[25,35,26]和基于前沿模型的Agent系统[16,32,24,4,37]在这些基准上报告了接近或超过人类的成绩。它们都让模拟器与策略同步推进，所以策略计算时记忆状态无法改变。RoboLiveMem保留原有记忆定义，但允许其他actor在Agent思考时改变被记住的状态。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b016",
        "sectionId": "S2",
        "kind": "paragraph",
        "english": "**Embodied agents on foundation models.**   Language and vision-language models plan and act through skills, code or\nmarked images [1, 15, 20, 33, 13], and benchmarks such as\nEmbodiedBench [34] and Embodied First Exam [22] evaluate them across many tasks. These\nevaluations are turn-based, except a mode of Embodied First Exam in which time keeps running on largely observable\ntasks. We evaluate the same kind of agent, but on tasks whose decisive state is hidden when the agent acts.",
        "chinese": "**基于基础模型的具身Agent。** 语言和视觉语言模型通过技能、代码或带标记的图像进行规划与行动[1,15,20,33,13]；EmbodiedBench[34]和Embodied First Exam[22]等基准跨任务评估它们。除了Embodied First Exam在大体可观测任务中让时间持续运行的一种模式，这些评估都采用轮次制。我们评估同类Agent，但任务的决定性状态在Agent行动时是隐藏的。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b017",
        "sectionId": "S2",
        "kind": "paragraph",
        "english": "**Real-time agents and acting while computing.**   Realtime-Bench [27], Real-Time Reasoning\nGym [31], Gaia2 [12] and Robo-bench [30] show that reasoning\nmodels degrade when the environment does not wait. Real-time chunking [3], reinforcement learning for\nreal-time VLAs [11], PonderPounce [9], TacitVLA [21] and\nVoLo [5] change the policy so that it acts during inference. These works target latency, the right\nanswer arriving too late. Different from them, we isolate a robot that acts in time on a memory that became false during\nits own deliberation, and we report every harness setting, since harness choices change agent\nresults [36].",
        "chinese": "**实时Agent与边计算边行动。** Realtime-Bench[27]、Real-Time Reasoning Gym[31]、Gaia2[12]和Robo-bench[30]表明，环境不等待时推理模型表现会下降。实时分块[3]、实时VLA强化学习[11]、PonderPounce[9]、TacitVLA[21]和VoLo[5]修改策略，使其能在推理期间行动。这些工作针对延迟，即正确答案来得太晚。与之不同，我们隔离出一种情况：机器人动作及时，却依据在自身思考期间已经变假的记忆行事；同时报告全部harness设置，因为harness选择会改变Agent结果[36]。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3",
    "titleEn": "3 Live Memory: Formulation and Protocol",
    "titleZh": "3 实时记忆：形式化与协议",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b018",
        "sectionId": "S3",
        "kind": "heading",
        "english": "3 Live Memory: Formulation and Protocol",
        "chinese": "3 实时记忆：形式化与协议",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b019",
        "sectionId": "S3",
        "kind": "table",
        "english": "Table 2: **What makes an instance a test of live memory. Every family is checked against all eight conditions\nbefore any model runs. Formal statements in Appendix B.**\n\n| Condition | In plain words |\n| --- | --- |\n| **L1 memory needed** | decisive state hidden when the robot acts |\n| **L2 own evidence** | the change happens in the robot’s camera view |\n| **L3 scheduled** | the change starts on a clock, not on agent actions |\n| **L4 visible cause** | a person, robot or machine makes it |\n| **L5 no hints** | no text says whether or when it happens |\n| **L6 no fixed winner** | seeds mix changes, look-alike decoys, none |\n| **L7 controls** | a visible twin keeps the state in view |\n| **L8 solvable** | a privileged script solves every seed |",
        "chinese": "表2：**怎样的实例才是在测试实时记忆。** 任何模型运行前，每个任务族均按八项条件检查。形式化陈述见附录B。\n\n| 条件 | 直白解释 |\n| --- | --- |\n| **L1需要记忆** | 机器人动作时决定性状态隐藏 |\n| **L2自身观测证据** | 变化发生在机器人相机视野中 |\n| **L3按时调度** | 变化按时钟开始，不由Agent动作触发 |\n| **L4可见原因** | 由人、机器人或机器造成 |\n| **L5无提示** | 文字不说是否或何时变化 |\n| **L6无通吃策略** | seed混合真实变化、相似假动作与无变化 |\n| **L7控制条件** | 可见孪生使状态保持可辨认 |\n| **L8可解** | 特权脚本能解全部seed |",
        "evidenceKeys": [
          "Table 2"
        ]
      },
      {
        "id": "robolivemem-b020",
        "sectionId": "S3",
        "kind": "table",
        "english": "Table 3: **Main results. Success (%) of the hidden live-memory families. State changes: event seeds under the\npaused clock (P) and the live clock (L), and the change L$-$P (red: lower when live).\nNone: live success on null seeds, where nobody touches the decisive state. On the realistic tier the first eight\nmodels run in Claude Code or Codex and the last eight in our own agent with the same tools; on the other two tiers all\nmodels share one harness. Event seeds per cell: realistic 55–64, semi-realistic 84, controlled 65 (Qwen3-VL: 62\npaused controlled seeds, three requests exceeded the service’s input limit).\n†: open weights. Best live result per column in bold, second underlined.**\n\n|  | **Realistic (BEHAVIOR-1K)** | **Realistic (BEHAVIOR-1K)** | **Realistic (BEHAVIOR-1K)** | **Realistic (BEHAVIOR-1K)** |  | **Semi-realistic (MuJoCo)** | **Semi-realistic (MuJoCo)** | **Semi-realistic (MuJoCo)** | **Semi-realistic (MuJoCo)** |  | **Controlled (ManiSkill)** | **Controlled (ManiSkill)** | **Controlled (ManiSkill)** | **Controlled (ManiSkill)** |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n|  | state changes | state changes | state changes | none |  | state changes | state changes | state changes | none |  | state changes | state changes | state changes | none |\n| Model | P | L $\\uparrow$ | L$-$P | L |  | P | L $\\uparrow$ | L$-$P | L |  | P | L $\\uparrow$ | L$-$P | L |\n| Claude Opus 5.5 | 100.0 | 43.8 | $-$56.2 | 92.2 |  | 97.6 | 98.8 | +1.2 | 100.0 |  | 89.2 | **61.5** | $-$27.7 | 91.0 |\n| GPT-6 Astra | 93.8 | 79.7 | $-$14.1 | 98.4 |  | 100.0 | **100.0** | 0.0 | 100.0 |  | 75.4 | 50.8 | $-$24.6 | 88.1 |\n| Claude Sonnet 5.5 | 98.4 | 34.4 | $-$64.1 | 96.9 |  | 94.0 | 73.8 | $-$20.2 | 100.0 |  | 60.0 | 44.6 | $-$15.4 | 77.6 |\n| Claude Haiku 5.5 | 95.3 | 21.9 | $-$73.4 | 100.0 |  | 89.3 | 72.6 | $-$16.7 | 92.9 |  | 33.8 | 24.6 | $-$9.2 | 77.6 |\n| GPT-6 Luna | 95.3 | 7.8 | $-$87.5 | 98.4 |  | 89.3 | 64.3 | $-$25.0 | 98.8 |  | 46.2 | 13.8 | $-$32.3 | 67.2 |\n| GPT-6.1 Sol | 100.0 | 68.8 | $-$31.2 | 98.4 |  | 100.0 | 98.8 | $-$1.2 | 100.0 |  | 73.8 | 47.7 | $-$26.2 | 88.1 |\n| GPT-6.1 Terra | 100.0 | 56.2 | $-$43.8 | 100.0 |  | 100.0 | 95.2 | $-$4.8 | 100.0 |  | 61.5 | 49.2 | $-$12.3 | 86.6 |\n| Claude Fable 5.1 | 93.8 | **85.9** | $-$7.8 | 92.2 |  | 100.0 | 95.2 | $-$4.8 | 100.0 |  | 73.8 | 50.8 | $-$23.1 | 86.6 |\n| Gemini 4 Argon | 96.4 | 80.4 | $-$16.0 | 93.8 |  | 100.0 | 88.9 | $-$11.1 | 92.4 |  | 72.3 | 27.7 | $-$44.6 | 76.1 |\n| Gemini 4 Carbon | 93.8 | 73.4 | $-$20.3 | 90.6 |  | 100.0 | 67.9 | $-$32.1 | 90.4 |  | 98.4 | 6.2 | $-$92.3 | 52.2 |\n| Grok 4.7 | 96.8 | 34.9 | $-$61.9 | 98.4 |  | 91.7 | 72.6 | $-$19.0 | 98.8 |  | 60.0 | 24.6 | $-$35.4 | 49.3 |\n| Nova 2 Lite | 88.7 | 14.3 | $-$74.4 | 89.1 |  | 51.2 | 44.0 | $-$7.1 | 53.6 |  | 10.8 | 1.5 | $-$9.2 | 25.4 |\n| Kimi K2.5† | 90.5 | 9.5 | $-$81.0 | 92.2 |  | 81.0 | 53.6 | $-$27.4 | 89.3 |  | 23.1 | 9.2 | $-$13.8 | 44.8 |\n| Qwen3-VL-235B† | 98.4 | 9.5 | $-$88.9 | 98.4 |  | 64.3 | 26.2 | $-$38.1 | 64.3 |  | 17.7 | 7.7 | $-$10.0 | 37.3 |\n| Gemma 3 27B† | 87.3 | 1.6 | $-$85.7 | 85.9 |  | 56.0 | 29.8 | $-$26.2 | 54.8 |  | 21.5 | 7.7 | $-$13.8 | 28.4 |\n| Ministral 3 14B† | 76.2 | 12.7 | $-$63.5 | 78.1 |  | 48.8 | 32.1 | $-$16.7 | 59.5 |  | 13.8 | 4.6 | $-$9.2 | 19.4 |",
        "chinese": "表3：**主要结果。** 隐藏实时记忆任务族的成功率（%）。状态变化：event seed的暂停P、实时L及L−P（红色为实时下降）。无变化：没人改动决定性状态的null seed实时成功率。真实感层前8模型在Claude Code/Codex中运行，后8在使用相同工具的自建Agent中运行；其余两层所有模型使用同一harness。每个单元格event数量：真实感55–64、半现实84、可控65；Qwen3-VL可控暂停62，因为3个请求超过服务输入限制。†表示开放权重。各列最佳实时结果加粗，第二名下划线。\n\n|  | **真实感（BEHAVIOR-1K）** | **真实感（BEHAVIOR-1K）** | **真实感（BEHAVIOR-1K）** | **真实感（BEHAVIOR-1K）** |  | **半现实（MuJoCo）** | **半现实（MuJoCo）** | **半现实（MuJoCo）** | **半现实（MuJoCo）** |  | **可控（ManiSkill）** | **可控（ManiSkill）** | **可控（ManiSkill）** | **可控（ManiSkill）** |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n|  | 状态变化 | 状态变化 | 状态变化 | 无变化 |  | 状态变化 | 状态变化 | 状态变化 | 无变化 |  | 状态变化 | 状态变化 | 状态变化 | 无变化 |\n| 模型 | P | 实时L ↑ | L$-$P | L |  | P | 实时L ↑ | L$-$P | L |  | P | 实时L ↑ | L$-$P | L |\n| Claude Opus 5.5 | 100.0 | 43.8 | $-$56.2 | 92.2 |  | 97.6 | 98.8 | +1.2 | 100.0 |  | 89.2 | **61.5** | $-$27.7 | 91.0 |\n| GPT-6 Astra | 93.8 | 79.7 | $-$14.1 | 98.4 |  | 100.0 | **100.0** | 0.0 | 100.0 |  | 75.4 | 50.8 | $-$24.6 | 88.1 |\n| Claude Sonnet 5.5 | 98.4 | 34.4 | $-$64.1 | 96.9 |  | 94.0 | 73.8 | $-$20.2 | 100.0 |  | 60.0 | 44.6 | $-$15.4 | 77.6 |\n| Claude Haiku 5.5 | 95.3 | 21.9 | $-$73.4 | 100.0 |  | 89.3 | 72.6 | $-$16.7 | 92.9 |  | 33.8 | 24.6 | $-$9.2 | 77.6 |\n| GPT-6 Luna | 95.3 | 7.8 | $-$87.5 | 98.4 |  | 89.3 | 64.3 | $-$25.0 | 98.8 |  | 46.2 | 13.8 | $-$32.3 | 67.2 |\n| GPT-6.1 Sol | 100.0 | 68.8 | $-$31.2 | 98.4 |  | 100.0 | 98.8 | $-$1.2 | 100.0 |  | 73.8 | 47.7 | $-$26.2 | 88.1 |\n| GPT-6.1 Terra | 100.0 | 56.2 | $-$43.8 | 100.0 |  | 100.0 | 95.2 | $-$4.8 | 100.0 |  | 61.5 | 49.2 | $-$12.3 | 86.6 |\n| Claude Fable 5.1 | 93.8 | **85.9** | $-$7.8 | 92.2 |  | 100.0 | 95.2 | $-$4.8 | 100.0 |  | 73.8 | 50.8 | $-$23.1 | 86.6 |\n| Gemini 4 Argon | 96.4 | 80.4 | $-$16.0 | 93.8 |  | 100.0 | 88.9 | $-$11.1 | 92.4 |  | 72.3 | 27.7 | $-$44.6 | 76.1 |\n| Gemini 4 Carbon | 93.8 | 73.4 | $-$20.3 | 90.6 |  | 100.0 | 67.9 | $-$32.1 | 90.4 |  | 98.4 | 6.2 | $-$92.3 | 52.2 |\n| Grok 4.7 | 96.8 | 34.9 | $-$61.9 | 98.4 |  | 91.7 | 72.6 | $-$19.0 | 98.8 |  | 60.0 | 24.6 | $-$35.4 | 49.3 |\n| Nova 2 Lite | 88.7 | 14.3 | $-$74.4 | 89.1 |  | 51.2 | 44.0 | $-$7.1 | 53.6 |  | 10.8 | 1.5 | $-$9.2 | 25.4 |\n| Kimi K2.5† | 90.5 | 9.5 | $-$81.0 | 92.2 |  | 81.0 | 53.6 | $-$27.4 | 89.3 |  | 23.1 | 9.2 | $-$13.8 | 44.8 |\n| Qwen3-VL-235B† | 98.4 | 9.5 | $-$88.9 | 98.4 |  | 64.3 | 26.2 | $-$38.1 | 64.3 |  | 17.7 | 7.7 | $-$10.0 | 37.3 |\n| Gemma 3 27B† | 87.3 | 1.6 | $-$85.7 | 85.9 |  | 56.0 | 29.8 | $-$26.2 | 54.8 |  | 21.5 | 7.7 | $-$13.8 | 28.4 |\n| Ministral 3 14B† | 76.2 | 12.7 | $-$63.5 | 78.1 |  | 48.8 | 32.1 | $-$16.7 | 59.5 |  | 13.8 | 4.6 | $-$9.2 | 19.4 |",
        "evidenceKeys": [
          "Table 3"
        ]
      }
    ]
  },
  {
    "id": "S3.SS1",
    "titleEn": "3.1 Paused and live episodes",
    "titleZh": "3.1 暂停与实时episode",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b021",
        "sectionId": "S3.SS1",
        "kind": "heading",
        "english": "3.1 Paused and live episodes",
        "chinese": "3.1 暂停与实时episode",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b022",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "**World and agent.**   An instance is a simulated world with state $s_{t}$ at world time $t\\geq 0$. People, robots and\nmachines act on it following a script drawn from the seed, and the robot’s head camera records frames $o_{t}$. The agent takes over the robot at time $t_{\\text{ho}}$ and works in decisions $i=1,2,\\dots$.\nDecision $i$ looks at the frames recorded so far, $\\mathcal{H}_{i}=\\{o_{t}:t\\leq t^{o}_{i}\\}$, thinks for $\\ell_{i}$ seconds (the\nmeasured time of the model call or agent turn) and returns a command $c_{i}$: a skill on a numbered mark, wait or\ndone.",
        "chinese": "**世界与Agent。** 一个实例是世界时间 $t\\ge0$ 时状态为 $s_t$ 的仿真世界。人、机器人和机器按照seed决定的脚本作用于世界，机器人头部相机记录帧 $o_t$。Agent在 $t_{ho}$ 接管机器人，并按决策 $i=1,2,...$ 工作。第i次决策读取截至当前记录的帧 $\\mathcal H_i=\\{o_t:t\\le t_i^o\\}$，思考 $\\ell_i$ 秒（模型调用或Agent轮次的实测时长），然后返回命令 $c_i$：对编号位置执行技能、等待或结束。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b023",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "**Paused and live clocks.**   Paused and live evaluation differ in one thing: how much world time passes while the\nmodel thinks. The command starts at",
        "chinese": "**暂停与实时钟。** 两种评估只有一处不同：模型思考时推进多少世界时间。命令在下式给出的时刻开始：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b024",
        "sectionId": "S3.SS1",
        "kind": "equation",
        "english": "$$\nt^{c}_{i}\\;=\\;t^{o}_{i}+\\kappa(\\ell_{i}),\\qquad\\kappa_{\\text{paused}}(\\ell)=0,\\quad\\kappa_{\\text{live}}(\\ell)=\\ell.\n$$\n(1)",
        "chinese": "$$\nt^{c}_{i}\\;=\\;t^{o}_{i}+\\kappa(\\ell_{i}),\\qquad\\kappa_{\\text{paused}}(\\ell)=0,\\quad\\kappa_{\\text{live}}(\\ell)=\\ell.\n$$\n(1)",
        "evidenceKeys": [
          "Eq. 1"
        ]
      },
      {
        "id": "robolivemem-b025",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "Under the paused clock the world waits for the model, as in existing benchmarks; under the live clock it keeps running\nfor as long as the model thinks. To vary latency on its own, the fixed clock $\\kappa_{L}(\\ell)=L$ charges every decision\nthe same $L$ seconds. While the model thinks, the robot holds still, but the other actors keep moving and the camera\nkeeps recording; these frames reach the model only with its next decision. The command acts on whatever state exists\nwhen it starts, runs for its own duration, and the next decision looks at the world when it ends. The episode ends with\ndone, an exhausted manipulation budget or a world-time deadline $T$, and succeeds ($R=1$) if the final state\ncompletes the task. The paused and live runs of a seed start from the same state and share the actors’ schedule.",
        "chinese": "暂停时钟下，世界像现有基准一样等待模型；实时钟下，模型思考多久，世界就继续运行多久。为单独改变延迟，固定时钟 $\\kappa_L(\\ell)=L$ 让每次决策都消耗相同的L秒。模型思考时机器人保持静止，但其他actor继续移动、相机继续记录；这些帧只在下一次决策送入模型。命令作用于开始执行时的实际状态，运行自身所需时长，下一次决策观察命令结束后的世界。episode在done、操作预算耗尽或世界时间达到期限T时结束；最终状态完成任务则成功（R=1）。同一seed的暂停与实时运行从相同状态开始，使用相同actor时间表。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS2",
    "titleEn": "3.2 Decisive variable and live memory",
    "titleZh": "3.2 决定性变量与实时记忆",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b026",
        "sectionId": "S3.SS2",
        "kind": "heading",
        "english": "3.2 Decisive variable and live memory",
        "chinese": "3.2 决定性变量与实时记忆",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b027",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Decisive variable.**   Each instance has a decisive variable $z_{t}$, a part of the world state, for example which\nmark holds Grandpa’s mug, whether the tea is already sweetened, or which bin hides the keys. Let $k$ be the decisive\ndecision (the first manipulation command or done). The episode can succeed only if $c_{k}$ is right for the value\n$z_{t^{c}_{k}}$ that holds when the command starts.",
        "chinese": "**决定性变量。** 每个实例有决定性变量 $z_t$，它是世界状态的一部分，例如哪个编号位置放着爷爷的杯子、茶是否已经加糖、哪个箱子藏着钥匙。令k为决定性决策，即第一次操作命令或done。只有当 $c_k$ 对命令开始时的 $z_{t_k^c}$ 值正确，episode才可能成功。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b028",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Memory.**   The instance requires memory if $z$ cannot be read from the current frame when the robot acts: two\nreachable states can look the same to the camera and differ in $z$ (identical objects, closed containers, invisible\nproperties, signals that are over, elapsed time). The agent must infer $z$ from the frames it has recorded.",
        "chinese": "**记忆。** 如果机器人动作时无法从当前帧读出z，实例就需要记忆：两个可达状态在相机里看起来相同，但z不同，例如相同物体、封闭容器、不可见属性、已结束的信号或经过的时间。Agent必须从记录的帧推断z。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b029",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Live memory.**   Another actor (a person, robot or machine) may change $z$ during an interval $[\\tau_{s},\\tau_{e}]$ after hand-over:\n$z_{t}=z^{-}$ for $t<\\tau_{s}$ and $z_{t}=z^{+}$ for $t\\geq\\tau_{e}$. The instance requires *live memory* if the change can\nfall inside the agent’s own deliberation, $[\\tau_{s},\\tau_{e}]\\cap[t^{o}_{i},t^{c}_{i})\\neq\\emptyset$ for some decision $i$. A decision\nthat observes at $t^{o}_{k}<\\tau_{e}$ and commits at $t^{c}_{k}\\geq\\tau_{e}$ is computed from a record that is true for $z^{-}$ and\nexecuted in a world with $z^{+}$. To succeed, the agent must notice that a change is under way, let it finish, and infer\n$z^{+}$ from the frames recorded while it was thinking.",
        "chinese": "**实时记忆。** 另一参与者（人、机器人或机器）可能在接管后的区间 $[\\tau_s,\\tau_e]$ 改变z：$t<\\tau_s$时 $z_t=z^-$，$t\\ge\\tau_e$时 $z_t=z^+$。如果这种变化可能落入Agent自身思考期间，即某次决策满足 $[\\tau_s,\\tau_e]\\cap[t_i^o,t_i^c)\\ne\\emptyset$，实例就需要*实时记忆*。一个在 $t_k^o<\\tau_e$ 观察、却在 $t_k^c\\ge\\tau_e$ 提交的决定，是依据对 $z^-$ 正确的记录计算，却在状态已是 $z^+$ 的世界中执行。要成功，Agent必须发现变化正在发生，等它完成，再从思考期间记录的帧中推断 $z^+$。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b030",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "**Why a paused clock cannot measure it.**   Actors start only while the robot is still (L3 below). Under\n$\\kappa_{\\text{paused}}$ the robot is still only during explicit waits, so a change can begin only when the agent has\nchosen to wait, and no change ever begins between an observation and the command computed from it ($t^{c}_{i}=t^{o}_{i}$).\nPaused evaluation tests whether memory is *stored*, and only a running clock tests whether it is kept *true*.",
        "chinese": "**为什么暂停时钟测不到它。** actor只在机器人静止时开始动作（下文L3）。在 $\\kappa_{paused}$ 下，机器人只有显式等待时才会静止，因此变化只能在Agent选择等待时开始，永远不会发生在一次观察与依据它计算的命令之间（$t_i^c=t_i^o$）。暂停评估测试记忆是否被*存下*，只有持续运行的时钟才测试记忆是否保持*真实有效*。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b031",
        "sectionId": "S3.SS2",
        "kind": "table",
        "english": "Table 4: **RoboLiveMem at a glance. Three tiers that trade realism for control. Families by memory class (U update, W\nwrite, T time, E execution control). Twins: families with a visible twin. Seeds: per family. Harness: on the realistic tier the model works as a tool-using agent (Claude Code, Codex or ours) that decides when to look, act or wait; on the other tiers it gets one call per step with the frames since its last step. Every instance runs under the paused and the live clock, and visible twins under\nthe live clock.**\n\n|  |  |  | Families | Families | Families | Families | Families |  |  |  |  |  |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Tier | Simulator | Who changes the state | U | W | T | E | all | Twins | Seeds | Harness | Models | Episodes |\n| Realistic | BEHAVIOR-1K [19] | people, robots, machines | 11 | 5 | 0 | 0 | 16 | 9 | 12 | tool-using agent | 16 | 5,469 |\n| Semi-realistic | MuJoCo [29] kitchen | a person at the counter | 2 | 3 | 2 | 1 | 8 | 8 | 36 | one call per step | 16 | 13,774 |\n| Controlled | ManiSkill [28] | scripted object motions | 3 | 2 | 0 | 0 | 5 | 5 | 40 | one call per step | 16 | 12,053 |",
        "chinese": "表4：**RoboLiveMem概览。** 三个层级在现实感与可控性间取舍。任务族按记忆类别划分：U更新、W写入、T时间、E执行控制。Twins为有可见孪生的族数，Seeds为每族seed数。真实感层模型作为工具使用Agent（Claude Code、Codex或自建Agent）决定何时看、行动或等待；其余层每步调用一次，接收上次以来的帧。每个实例均在暂停和实时钟运行，可见孪生在实时钟运行。\n\n|  |  |  | 任务族 | 任务族 | 任务族 | 任务族 | 任务族 |  |  |  |  |  |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 层级 | 模拟器 | 谁改变状态 | U | W | T | E | 全部 | 孪生族数 | 每族seed | 运行框架 | 模型数 | episode数 |\n| 真实感 | BEHAVIOR-1K [19] | 人、机器人、机器 | 11 | 5 | 0 | 0 | 16 | 9 | 12 | 使用工具的Agent | 16 | 5,469 |\n| 半现实 | MuJoCo[29]厨房 | 操作台旁的人 | 2 | 3 | 2 | 1 | 8 | 8 | 36 | 每步一次调用 | 16 | 13,774 |\n| 可控 | ManiSkill [28] | 脚本化对象运动 | 3 | 2 | 0 | 0 | 5 | 5 | 40 | 每步一次调用 | 16 | 12,053 |",
        "evidenceKeys": [
          "Table 4"
        ]
      }
    ]
  },
  {
    "id": "S3.SS3",
    "titleEn": "3.3 Instance conditions",
    "titleZh": "3.3 实例条件",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b032",
        "sectionId": "S3.SS3",
        "kind": "heading",
        "english": "3.3 Instance conditions",
        "chinese": "3.3 实例条件",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b033",
        "sectionId": "S3.SS3",
        "kind": "paragraph",
        "english": "Table 2 lists eight conditions that make an instance a valid test of live memory. Under L3 the actor\nwaits until the robot stands still, as a person would before reaching into a shared space. Since the robot is\nstill while it thinks, live runs place changes inside deliberation. L5 lets the instruction say who shares the workspace\n(“your son is setting this table”), identically for all seeds. L6 draws the variant from the seed, so that acting on\nthe old memory fails event seeds and over-reacting fails decoy and null seeds. We label each family by what the change does to memory: LM-U (*update*: a remembered state is moved,\nswapped or hidden), LM-W (*write*: a one-time event or cue must be stored), LM-T (*time*: the answer depends on\nelapsed world time), or E (execution control: the clock matters but $z$ stays visible).",
        "chinese": "表2列出使实例成为有效实时记忆测试的八项条件。L3要求actor等待机器人静止后才动，就像人在伸手进入共享工作区前会等待一样。机器人思考时保持静止，因此实时运行会把变化放入思考区间。L5允许指令说明谁共享工作区，例如“你儿子正在摆这张桌子”，但所有seed必须相同。L6从seed抽取变体，因此坚持旧记忆会在event上失败，反应过度会在decoy和null上失败。我们按变化对记忆的作用给任务族分类：LM-U（更新：记忆状态被移动、交换或隐藏）、LM-W（写入：必须存下一次性事件或提示）、LM-T（时间：答案依赖经过的世界时间），以及E（执行控制：时钟有影响，但z始终可见）。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS4",
    "titleEn": "3.4 Evaluation protocol: three explanations of a live drop",
    "titleZh": "3.4 评估协议：实时下降的三种解释",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b034",
        "sectionId": "S3.SS4",
        "kind": "heading",
        "english": "3.4 Evaluation protocol: three explanations of a live drop",
        "chinese": "3.4 评估协议：实时下降的三种解释",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b035",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "**Conditions.**   Each instance (family and seed) is run in three conditions with the same seed and schedule: hidden\nunder the paused clock (P), hidden under the live clock (L), and the visible twin under the live clock (V), whose\ncamera image adds a cue that follows $z$ (a sticker on the target, a lid left ajar, a coloured tag) and changes nothing\nelse. $S_{\\textsf{P}}$, $S_{\\textsf{L}}$ and $S_{\\textsf{V}}$ denote a model’s success rates in the three conditions over a set of\ninstances, and the live drop is $\\Delta=S_{\\textsf{P}}-S_{\\textsf{L}}$.",
        "chinese": "**条件。** 每个实例（任务族和seed）在相同seed和时间表下运行三种条件：暂停时钟的隐藏任务P、实时钟的隐藏任务L，以及实时钟的可见孪生V；V仅在相机画面里增加一个随z变化的提示，例如目标贴纸、敞开的盖子或彩色标签，其他不变。$S_P,S_L,S_V$表示模型在某实例集合上三种条件的成功率，实时下降定义为 $\\Delta=S_P-S_L$。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b036",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "**Example.**   In *Grandpa’s mug* (Fig. 1) the robot must bring the mug at mark 1 to Grandpa’s tray.\nOn an event seed the son takes that mug away and puts an identical one in its place, at a time fixed by the seed. In\nP the world stops while the model thinks, so the swap can never fall between the frame a decision reads and the\nmoment its command runs. In L the swap can happen while the model thinks: its frames arrive only with the next\nrequest, and a “pick 1” decided on the earlier frame lifts the look-alike. V is L with a red sticker on\nGrandpa’s mug, so the model can find the mug without having followed the swap. P$-$L is what the running world\ncosts, and V$-$L is the part of it that comes from having to remember.",
        "chinese": "**例子。** 在“爷爷的杯子”（图1）中，机器人必须把编号1处的杯子送到爷爷的托盘。在event seed中，儿子按seed固定的时刻拿走该杯子，并在原处放一个相同外观的杯子。P中世界在模型思考时停止，因此交换永远不会落在决策读取的帧与其命令执行之间。L中交换可以在思考时发生：新帧只随下一请求到达，所以根据早期画面决定的“拿1号”会拿走替身。V是在L中给爷爷的杯子加红贴纸，使模型无需跟踪交换也能找到它。P−L表示世界持续运行的代价，V−L表示其中必须依赖记忆的部分。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b037",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "A model can lose $\\Delta$ for three different reasons, which we define and measure separately.",
        "chinese": "模型可能因三种不同原因损失这 $\\Delta$，我们分别定义并测量它们。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b038",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "**(i) Latency.**   The live clock charges $\\ell_{i}$ to world time. Since $\\kappa_{\\text{live}}\\to\\kappa_{\\text{paused}}$\nas $\\ell\\to 0$, a fast enough agent recovers paused success, and the question is whether the latencies of real models,\nseconds, are short enough. We vary latency directly with the fixed clock $\\kappa_{L}$, which charges the same $L$ to every\ndecision of one model, and compare models whose latencies differ.",
        "chinese": "**(i)延迟。** 实时钟把 $\\ell_i$ 计入世界时间。当 $\\ell\\to0$，$\\kappa_{live}\\to\\kappa_{paused}$，因此足够快的Agent会恢复暂停成功率；问题是实际模型几秒级延迟是否足够短。我们通过固定时钟 $\\kappa_L$ 直接改变同一模型每次决策所计的L秒，并比较延迟不同的模型。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b039",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "**(ii) Observation gap.**   Agent harnesses observe, think, then act: no frame reaches a decision during\n$[t^{o}_{i},t^{c}_{i})$, and the frames of that interval arrive only with the next decision. The decisive decision $k$ is *stale* if its record\npredates the end of the change,",
        "chinese": "**(ii)观察缺口。** Agent harness按观察、思考、行动运行：在 $[t_i^o,t_i^c)$ 内没有新帧进入正在进行的决策，这段期间的帧只在下一次决策到达。如果决定性决策k的记录早于变化结束，就称其为*过时*：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b040",
        "sectionId": "S3.SS4",
        "kind": "equation",
        "english": "$$\n\\sigma\\;=\\;\\mathbf{1}\\!\\left[t^{o}_{k}<\\tau_{e}\\right],\\qquad\\lambda\\;=\\;t^{o}_{k}-\\tau_{e},\n$$\n(2)",
        "chinese": "$$\n\\sigma\\;=\\;\\mathbf{1}\\!\\left[t^{o}_{k}<\\tau_{e}\\right],\\qquad\\lambda\\;=\\;t^{o}_{k}-\\tau_{e},\n$$\n(2)",
        "evidenceKeys": [
          "Eq. 2"
        ]
      },
      {
        "id": "robolivemem-b041",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "where $\\tau_{e}$ is read from the simulator’s privileged log and $\\lambda<0$ means the decision was taken before the change\nwas complete. This gap belongs to the harness rather than to memory, and re-observing the target before acting closes\nit. The *commit check* does exactly that at execution time. Let $t^{\\ell}$ be the time of the last frame the agent saw\nand $W_{m}$ a window around the target mark $m$ of command $c_{i}$. Before $c_{i}$ runs,",
        "chinese": "其中 $\\tau_e$来自模拟器特权日志，$\\lambda<0$表示决策依据的观察早于变化完成。这种缺口属于harness而非记忆本身，动作前重新观察目标可以弥补它。*提交前检查*就在执行时做这件事。令 $t^\\ell$为Agent最后看到帧的时间，$W_m$为命令 $c_i$ 的目标编号m周围的窗口。在 $c_i$ 运行前：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b042",
        "sectionId": "S3.SS4",
        "kind": "equation",
        "english": "$$\nc_{i}\\text{ is cancelled if }\\max_{t\\in(t^{\\ell},\\,t^{c}_{i}]}d\\big(W_{m}(o_{t}),W_{m}(o_{t^{\\ell}})\\big)>\\theta,\n$$\n(3)",
        "chinese": "$$\nc_{i}\\text{ is cancelled if }\\max_{t\\in(t^{\\ell},\\,t^{c}_{i}]}d\\big(W_{m}(o_{t}),W_{m}(o_{t^{\\ell}})\\big)>\\theta,\n$$\n(3)",
        "evidenceKeys": [
          "Eq. 3"
        ]
      },
      {
        "id": "robolivemem-b043",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "with a neutral message (“not executed: the camera view around mark $m$ changed since your last observation”), no use of\nthe budget, and a new decision on the new frames. It needs no model access and no training, and $d$ and $\\theta$ are\nfixed per tier (Appendix C). An *offline probe* further asks the same model, without time pressure, a\nmultiple-choice question about $z_{t^{o}_{k}}$ given exactly the images of $\\mathcal{H}_{k}$. A failed episode with a right\nprobe was lost by acting on the frames, not by misreading them.",
        "chinese": "取消时返回中性消息：“未执行：编号m周围的相机视图自上次观察以来发生了变化”，不消耗预算，并让Agent依据新帧重新决策。它不需要访问模型内部，也不需训练；差异函数d与阈值θ按层级固定（附录C）。此外，*离线探测*给同一模型恰好它在 $\\mathcal H_k$中收到的图像，在没有时间压力时询问关于 $z_{t_k^o}$ 的选择题。若episode失败但探测答对，说明失败来自如何根据这些帧行动，而不是把帧读错。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b044",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "**(iii) Memory.**   The visible twin keeps the change, its timing, the latency and the observation schedule of the\nhidden instance and only makes $z$ identifiable at action time. On the families with a twin the live drop therefore\nsplits into an execution term, which collects latency and the observation gap, and a memory term,",
        "chinese": "**(iii)记忆。** 可见孪生保留隐藏实例的变化、时序、延迟与观察安排，只让z在动作时可辨认。因此，在有孪生的任务族上，实时下降可分为执行项（包含延迟和观察缺口）与记忆项：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b045",
        "sectionId": "S3.SS4",
        "kind": "equation",
        "english": "$$\n\\underbrace{S_{\\textsf{P}}-S_{\\textsf{L}}}_{\\text{live drop }\\Delta}\\;=\\;\\underbrace{(S_{\\textsf{P}}-S_{\\textsf{V}})}_{\\text{execution}}\\;+\\;\\underbrace{(S_{\\textsf{V}}-S_{\\textsf{L}})}_{\\text{memory }\\Delta_{\\text{mem}}}.\n$$\n(4)",
        "chinese": "$$\n\\underbrace{S_{\\textsf{P}}-S_{\\textsf{L}}}_{\\text{live drop }\\Delta}\\;=\\;\\underbrace{(S_{\\textsf{P}}-S_{\\textsf{V}})}_{\\text{execution}}\\;+\\;\\underbrace{(S_{\\textsf{V}}-S_{\\textsf{L}})}_{\\text{memory }\\Delta_{\\text{mem}}}.\n$$\n(4)",
        "evidenceKeys": [
          "Eq. 4"
        ]
      },
      {
        "id": "robolivemem-b046",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "With the commit check in place, whatever remains of $\\Delta_{\\text{mem}}$ is memory that re-observation cannot replace.\nFor LM-W families the paused clock is not a clean reference (an agent that acts at once never lets world time reach the\ncue), so we read $\\Delta_{\\text{mem}}$ for all classes and $\\Delta$ mainly for LM-U. For every difference we compute a\n95% paired bootstrap interval over instances (2,000 resamples), reported in Appendix D.",
        "chinese": "加入提交前检查之后，$\\Delta_{mem}$中剩余的部分，就是重新观察无法替代的记忆。对于LM-W任务族，暂停时钟不是干净的参照，因为立即动作的Agent可能根本不让世界时间走到提示出现；所以所有类别都看 $\\Delta_{mem}$，而 $\\Delta$主要用于LM-U。对每个差值，我们按实例做2000次配对bootstrap，计算95%区间，结果见附录D。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4",
    "titleEn": "4 The RoboLiveMem Benchmark",
    "titleZh": "4 RoboLiveMem基准",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b047",
        "sectionId": "S4",
        "kind": "heading",
        "english": "4 The RoboLiveMem Benchmark",
        "chinese": "4 RoboLiveMem基准",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b048",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "RoboLiveMem has 29 task families in three tiers that trade realism for control (Figs. 2 and 4). All follow the\nprotocol of Sec. 3, and Appendix A gives each family’s decisive variable, event, decoy, null and\nvisible twin.",
        "chinese": "RoboLiveMem有三个在现实感和可控性之间取舍的层级，共29个任务族（图2、4）。全部遵循§3协议，附录A给出每个族的决定性变量、event、decoy、null及可见孪生。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b049",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "**Realistic tier.**   Sixteen BEHAVIOR-1K scenes in which people, other robots and machines make the change. In the\neleven LM-U scenes a remembered object is swapped with a look-alike (Grandpa’s mug, the vegetarian plate under identical\ncloches), hidden in a closed container (car keys in lidded bins, a parcel in a locker) or carried off by a machine (a\nball pushed under a sofa by a robot vacuum). In the five LM-W scenes a one-time event decides what remains to be done\n(Mom’s tea already sweetened, salt in the soup, a ready lamp lit for 6 s). Decoys reuse the actor and the motion without\nchanging $z$ (the daughter sweetens the other cup, and the vacuum drives to the ball and back).",
        "chinese": "**真实感层。** 16个BEHAVIOR-1K场景，由人、其他机器人和机器造成变化。11个LM-U场景中，记住的对象会被替换成相同外观对象（爷爷的杯子、相同餐罩下的素食盘），藏进封闭容器（带盖篮子里的车钥匙、柜里的包裹），或被机器带走（扫地机器人把球推到沙发下）。5个LM-W场景中，一次性事件决定剩余工作，例如妈妈的茶已经加糖、汤已加盐、就绪灯亮6秒。decoy复用actor和运动，却不改变z，例如女儿给另一个杯子加糖，扫地机器人开到球旁又回来。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b050",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "**Semi-realistic tier.**   Eight MuJoCo kitchen families with a person at the counter. LM-U: identical mugs or\ncovered dishes swapped. LM-W: a hot plate switched on and off before the robot places a plastic bowl (the coil then\nlooks cold), one of three jars shown once by the cook, and a knife slid under a cover. LM-T: whether the plate was on\nfor at least 3 s, and how many sugar cubes dissolved in a tea. An execution control (E) switches the plate on while the robot\ndecides.",
        "chinese": "**半现实层。** MuJoCo厨房中有8个任务族，由操作台旁的人参与。LM-U包括交换相同杯子或盖住的盘子。LM-W包括机器人放塑料碗前打开又关闭热盘（线圈之后看似冷的）、厨师只指一次三个罐子中的一个、以及把刀滑入遮挡物下。LM-T包括热盘是否开了至少3秒、茶中溶解了几块糖。执行控制E在机器人决定放碗位置时打开热盘。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b051",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "**Controlled tier.**   Five RoboMME-scene tasks with scripted object motions. LM-U: containers hiding cubes swap three\nor four times (SwapStream, InterruptSwap), or identical cubes trade places after a demonstration (RepickStream). LM-W:\ntargets highlighted once (HighlightLate) or cubes revealed once (RevealLate) after hand-over. Decoys are feints.",
        "chinese": "**可控层。** 五项基于RoboMME场景、带脚本对象运动的任务。LM-U包括藏着方块的容器交换三或四次（SwapStream、InterruptSwap），以及示范后相同方块交换位置（RepickStream）。LM-W包括接管后只高亮一次目标（HighlightLate），或只展示一次方块（RevealLate）。decoy采用佯动。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b052",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "**Validation.**   Before any model runs, every family passes the scripted checks of L3 and L8 (Appendix B).\nA *privileged* policy that reads $z_{t}$ and waits while an actor is busy solves every realistic seed under both\nclocks. A *stale* policy that fixes its plan at the first observation solves every seed paused but fails every\nrealistic event seed live, and a policy that always assumes a change fails every semi-realistic decoy and null seed.",
        "chinese": "**验证。** 任何模型运行前，每个任务族都通过L3和L8脚本检查（附录B）。一个直接读取z、并在其他actor忙碌时等待的*特权*策略，在两种时钟下都能解决全部真实感seed。一个第一次观察后就固定计划的*旧状态*策略，在暂停时全对，实时则所有真实感event都失败；一个总是假设变化发生的策略，在半现实decoy和null上全部失败。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5",
    "titleEn": "5 Experiments and Findings",
    "titleZh": "5 实验与发现",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b053",
        "sectionId": "S5",
        "kind": "heading",
        "english": "5 Experiments and Findings",
        "chinese": "5 实验与发现",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b054",
        "sectionId": "S5",
        "kind": "figure-caption",
        "english": "Figure 3: **Paused success does not predict live success. One point per model and tier: success (%) on the\nevent seeds of the hidden families under the paused clock and the live clock. Below the diagonal the model does worse\nlive. On the realistic tier, Claude and GPT models with nearly equal paused scores differ widely live. Open\ncircles: realistic tier in our own agent.**",
        "chinese": "图3：**暂停成功率不能预测实时成功率。** 每个点代表一个模型与层级，在隐藏任务族event seed上的暂停与实时成功率（%）。对角线下方表示实时更差。真实感层中，暂停分数几乎相同的Claude/GPT模型，实时表现差异很大。空心圆表示使用我们自建Agent的真实感层结果。",
        "evidenceKeys": [
          "Fig. 3"
        ],
        "imageSrc": "/papers/robolivemem/figure-3.svg",
        "imageAlt": "图3：**暂停成功率不能预测实时成功率。** 每个点代表一个模型与层级，在隐藏任务族event seed上的暂停与实时成功率（%）。对角线下方表示实时更差。真实感层中，暂停分数几乎相同的Claude/GPT模型，实时表现差异很大。空心圆表示使用我们自建Agent的真实感层结果。"
      },
      {
        "id": "robolivemem-b055",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "The three assumptions behind paused evaluation become four questions, each answered by one finding:",
        "chinese": "暂停评估背后的三个假设形成四个问题，每个问题对应一项发现：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b056",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "Does paused success predict live success? (Sec. 5.2, Finding 1)",
        "chinese": "暂停成功率能预测实时成功率吗？（§5.2，发现1）",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b057",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "Is the live drop a matter of latency, so that a faster agent would avoid it? (Sec. 5.3, Finding 2)",
        "chinese": "实时下降只是延迟问题吗，更快的Agent能避免它吗？（§5.3，发现2）",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b058",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "Is it an observation gap, so that re-observing before acting would avoid it? (Sec. 5.4, Finding 3)",
        "chinese": "它是观察缺口吗，动手前重新观察能避免吗？（§5.4，发现3）",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b059",
        "sectionId": "S5",
        "kind": "paragraph",
        "english": "What remains for memory, and which memory operations break? (Sec. 5.5, Finding 4)",
        "chinese": "剩下哪些问题属于记忆，哪些记忆操作会失效？（§5.5，发现4）",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5.SS1",
    "titleEn": "5.1 Setup",
    "titleZh": "5.1 设置",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b060",
        "sectionId": "S5.SS1",
        "kind": "heading",
        "english": "5.1 Setup",
        "chinese": "5.1 设置",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b061",
        "sectionId": "S5.SS1",
        "kind": "paragraph",
        "english": "**Models.**   We test 16 models from eight providers. Eight are Claude and GPT models: Claude Opus 5.5,\nSonnet 5.5, Haiku 5.5 and Fable 5.1, GPT-6 Astra (medium reasoning effort) and Luna (low effort), and GPT-6.1 Sol and\nTerra (low effort). On the realistic tier they run inside Claude Code and Codex. The other eight, Gemini 4 Argon and Carbon, Grok 4.7, Amazon Nova 2 Lite, and the open-weight\nQwen3-VL-235B [2], Gemma 3 27B [14], Kimi K2.5 [17] and\nMinistral 3 14B, have no\nsuch agent, so on the realistic tier they run in our own agent, which gives them the same prompt, tools and\nobservations and charges the world clock only for the time of each model request. On the other two tiers every model\nsees the identical prompt and observation (Tab. 4). Output limits, effort settings and the models we could\nnot run are listed in Appendix C.",
        "chinese": "**模型。** 我们测试8家供应商的16个模型。8个属于Claude/GPT：Claude Opus5.5、Sonnet5.5、Haiku5.5、Fable5.1，GPT-6 Astra（medium推理力度）、Luna（low），以及GPT-6.1 Sol与Terra（low）。真实感层中，它们运行在Claude Code或Codex里。其余8个是Gemini4 Argon和Carbon、Grok4.7、Amazon Nova2Lite，以及开放权重Qwen3-VL235B[2]、Gemma3 27B[14]、KimiK2.5[17]和Ministral3 14B；它们没有此类Agent，故在真实感层使用我们自建Agent，提供相同提示、工具和观测，并只把每次模型请求时间计入世界时钟。其余两层所有模型都使用相同提示与观测（表4）。输出限制、推理力度及未能运行的模型列于附录C。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b062",
        "sectionId": "S5.SS1",
        "kind": "paragraph",
        "english": "**Runs and statistics.**   Each instance is run once per condition (P, L, V). The commit check is run with Opus\nand Astra on the realistic and controlled tiers, and the offline probe for Opus, Sonnet, Haiku, Astra and Luna on all tiers (973\nrealistic items). Attempts that a service ended for usage limits or rejected as malformed were rerun with the same seed or\nexcluded, and no number is estimated or imputed. Differences we call reliable have 95% paired bootstrap intervals over\ninstances that exclude zero, and all intervals are listed in Appendix D.",
        "chinese": "**运行与统计。** 每个实例在每种条件P/L/V各运行一次。提交前检查在真实感与可控层用Opus和Astra运行；离线probe在全部层级用Opus、Sonnet、Haiku、Astra、Luna运行，真实感层有973题。因使用限额被服务终止或因请求格式被拒绝的尝试，按相同seed重跑或排除，不估算或补填任何数字。我们称为可靠的差值，其按实例配对bootstrap得到的95%区间均排除零；全部区间列于附录D。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b063",
        "sectionId": "S5.SS1",
        "kind": "figure-caption",
        "english": "Figure 4: **Is it latency? (a) Realistic tier: median seconds per decision against live success on event seeds,\none point per model ($\\rho$: Spearman). The three slowest models (dark) are the three most robust. (b) Controlled\nswap tasks, event seeds: one model charged a fixed time per decision instead of its measured latency. Red: distance to\npaused success at 2 s per decision.**",
        "chinese": "图4：**是延迟造成的吗？** (a)真实感层：每个模型的决策中位秒数与event seed实时成功率，ρ为Spearman相关。最慢三个模型（深色）恰是最稳健的三个。(b)受控交换任务event seed：将同一模型每次决策按固定时间而非实测延迟计时。红色表示每次2秒时与暂停成功率的差距。",
        "evidenceKeys": [
          "Fig. 4"
        ],
        "imageSrc": "/papers/robolivemem/figure-4.svg",
        "imageAlt": "图4：**是延迟造成的吗？** (a)真实感层：每个模型的决策中位秒数与event seed实时成功率，ρ为Spearman相关。最慢三个模型（深色）恰是最稳健的三个。(b)受控交换任务event seed：将同一模型每次决策按固定时间而非实测延迟计时。红色表示每次2秒时与暂停成功率的差距。"
      },
      {
        "id": "robolivemem-b064",
        "sectionId": "S5.SS1",
        "kind": "figure-caption",
        "english": "Figure 5: **Memory versus execution (Eq. 4). Success (%) on the families with a visible twin (event\nand decoy seeds) for the hidden family paused (P), the visible twin live (V) and the hidden family live (L).\nP$-$V is the cost of acting under the live clock with the change in view (execution), and the number at the right,\nV$-$L, is the extra cost of having to remember it (memory, bold if at least 5 points). Having to remember costs\npoints on every tier. The same terms with the commit check are in Tab. 5.**",
        "chinese": "图5：**记忆与执行（Eq.4）。** 有可见孪生的任务族，在event/decoy seed上的隐藏暂停P、可见实时V、隐藏实时L成功率（%）。P−V表示实时钟下、变化可辨认时的执行代价；右侧数字V−L表示必须记住变化的额外代价（至少5个百分点时加粗）。每个层级都因记忆需求而损失分数。加入提交前检查后的对应项见表5。",
        "evidenceKeys": [
          "Fig. 5"
        ],
        "imageSrc": "/papers/robolivemem/figure-5.svg",
        "imageAlt": "图5：**记忆与执行（Eq.4）。** 有可见孪生的任务族，在event/decoy seed上的隐藏暂停P、可见实时V、隐藏实时L成功率（%）。P−V表示实时钟下、变化可辨认时的执行代价；右侧数字V−L表示必须记住变化的额外代价（至少5个百分点时加粗）。每个层级都因记忆需求而损失分数。加入提交前检查后的对应项见表5。"
      }
    ]
  },
  {
    "id": "S5.SS2",
    "titleEn": "5.2 Paused versus live success",
    "titleZh": "5.2 暂停与实时成功率",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b065",
        "sectionId": "S5.SS2",
        "kind": "heading",
        "english": "5.2 Paused versus live success",
        "chinese": "5.2 暂停与实时成功率",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b066",
        "sectionId": "S5.SS2",
        "kind": "paragraph",
        "english": "Tables 3 and 3 answer Q1. Of the 48 model–tier pairs, 46 lose success under the live clock,\nand none gains more than 2 points. On the realistic episodes in which the decisive state changes, the Claude and GPT models succeed in 97% on average\nunder the paused clock and in 50% under the live clock. Every model succeeds in at least 94% paused, and\nlive the same models succeed in between\n8% (Luna) and 86% (Fable 5.1), so they lose between 8 and 88 points. The drop\nis caused by the changes, not by the clock itself: on null seeds, where nobody touches the decisive state, live success\nstays at 92–100% for every model. The ranking also changes. Astra and Fable 5.1 share the lowest paused\nscore (94%) yet have the two highest live scores, and Opus, perfect when paused, falls to 44%. The eight other models, run in our own agent, show the same pattern: 76–98% paused against 2–80% live, and\n78–98% on null seeds. On the\ncontrolled tier all 16 models lose 9 to 92 points. On the semi-realistic tier, the simplest\nscene, the five strongest models lose at most 5 points and the others up to 38.",
        "chinese": "表3和表3回答Q1。在48个模型—层级组合中，46个在实时钟下降，没有任何一个提升超过2个百分点。真实感场景中决定性状态发生改变的episode，Claude/GPT模型暂停平均成功97%，实时50%。每个模型暂停都至少94%，实时却从Luna的8%到Fable5.1的86%，下降8–88个百分点。下降来自变化，而非时钟本身：没人改变决定性状态的null seed上，各模型实时仍有92–100%成功。排名也变了。Astra和Fable5.1暂停并列最低94%，实时却最高；暂停全对的Opus跌到44%。自建Agent中的其余8模型同样如此：暂停76–98%，实时2–80%，null78–98%。可控层16模型全部下降9–92个百分点。最简单的半现实层，最强5模型最多降5点，其余最多降38点。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b067",
        "sectionId": "S5.SS2",
        "kind": "figure-caption",
        "english": "Figure 6: **Timing of the decisive decision (hidden, live, event and decoy seeds). Success (%) of decisions\ntaken on frames from before the other actor’s change was complete (stale, $\\sigma{=}1$) and after it (fresh). Below\nthe axis: share of stale decisions. Stale decisions fail far more often for every model.**",
        "chinese": "图6：**决定性决策的时机**（隐藏、实时、event和decoy seed）。根据其他actor变化结束前的帧作出的过时决策（σ=1），以及结束后帧作出的新鲜决策，各自的成功率（%）。横轴下方为过时决策占比。所有模型的过时决策失败都明显更多。",
        "evidenceKeys": [
          "Fig. 6"
        ],
        "imageSrc": "/papers/robolivemem/figure-6.svg",
        "imageAlt": "图6：**决定性决策的时机**（隐藏、实时、event和decoy seed）。根据其他actor变化结束前的帧作出的过时决策（σ=1），以及结束后帧作出的新鲜决策，各自的成功率（%）。横轴下方为过时决策占比。所有模型的过时决策失败都明显更多。"
      }
    ]
  },
  {
    "id": "S5.SS3",
    "titleEn": "5.3 Latency",
    "titleZh": "5.3 延迟",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b068",
        "sectionId": "S5.SS3",
        "kind": "heading",
        "english": "5.3 Latency",
        "chinese": "5.3 延迟",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b069",
        "sectionId": "S5.SS3",
        "kind": "paragraph",
        "english": "Figure 4 answers Q2 in two ways. Across models, slower models do not do worse. On the realistic tier the\nthree slowest models, Astra, Sol and Fable 5.1 (3.9–4.6 s per decision against 1.9–2.8 s for the others), are the\nthree most robust, and median latency and live success on event seeds are positively correlated (Spearman\n$\\rho=+0.76$ over the 8 Claude and GPT models). The two slowest models we test, Gemini 4 Argon and Carbon\n(32 and 56 s per decision in our own agent), keep 80% and 73% live. Speed matters only\nwhen the time budget runs out: in the 65 s controlled episodes Carbon (34 s) times out in most live episodes\nand reaches 6%. Across the 16 models of the other tiers, $\\rho=+0.30$ (controlled) and $-0.17$\n(semi-realistic).\nComparisons across models mix speed with capability, so we also set the latency of each model with the fixed clock\n$\\kappa_{L}$ on the three swap tasks (Fig. 4b). Charged 2 s per decision instead of its measured latency,\neight of nine models gain 5 to 18 points on event seeds (Grok 4.7 none), yet every model stays 36 to 61 points below\nits paused success. A slower clock can even help: at 8 s Opus reaches 67% and Astra 64%, against 46% for both\nat 2 s. The lead time $\\lambda$ of Eq. 2 shows why speed alone does not help: a fast decision often falls\ninside a change that is still under way. On realistic event seeds Astra’s decisive observation comes a median 1.9 s\n*after* the change ends, and those of Opus, Sonnet and Haiku 5.3–8.6 s before it.",
        "chinese": "图4以两种方式回答Q2。跨模型看，较慢模型并不更差。真实感层中最慢的Astra、Sol、Fable5.1，每次3.9–4.6秒，而其他为1.9–2.8秒；它们却最稳健，8个Claude/GPT模型的中位延迟与event实时成功率呈正相关，Spearmanρ=+0.76。最慢的Gemini4 Argon和Carbon在自建Agent中每次32和56秒，实时仍有80%和73%。速度在时间预算耗尽时确实重要：65秒的可控episode中，Carbon每次34秒，大多数超时，成功仅6%。其他两层16模型的ρ分别为+0.30（可控）和−0.17（半现实）。\n\n跨模型比较混合了速度与能力，因此我们还在三个交换任务中用固定时钟 $\\kappa_L$ 设置每个模型的延迟（图4b）。每决策计2秒而非实测延迟后，9个模型中的8个在event上提升5–18点（Grok4.7没有），但所有模型仍比暂停低36–61点。更慢的时钟甚至可能有利：8秒时Opus达67%、Astra64%，二者2秒时均46%。Eq.2的提前量λ解释了原因：快速决策常落在尚未结束的变化中。真实感event里Astra决定性观察的中位时刻在变化结束后1.9秒，Opus、Sonnet和Haiku却提前5.3–8.6秒。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5.SS4",
    "titleEn": "5.4 Observation gap",
    "titleZh": "5.4 观察缺口",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b070",
        "sectionId": "S5.SS4",
        "kind": "heading",
        "english": "5.4 Observation gap",
        "chinese": "5.4 观察缺口",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b071",
        "sectionId": "S5.SS4",
        "kind": "paragraph",
        "english": "**Acting on old frames.**   Figure 6 splits the live episodes by $\\sigma$, *i.e*. by whether the decision\nthat settles the task was made on frames from before the change ended (stale) or after it (fresh). On the realistic\ntier 51–80% of these decisions are stale, and they succeed in 38–57% of episodes, against 79–96% for fresh\ndecisions (49% for Luna). On event seeds, Opus succeeds in 1 of 34 stale and 21 of 23 fresh episodes. The controlled tier shows the same split\n(31–53% against 47–94%).",
        "chinese": "**依据旧帧行动。** 图6按σ划分实时episode，即决定任务的决策是根据变化结束前（过时）还是之后（新鲜）的帧。真实感层51–80%的决定性决策过时，其成功率38–57%；新鲜决策为79–96%，Luna为49%。event seed中Opus的34次过时决策只成功1次，23次新鲜决策成功21次。可控层也呈现相同差异，31–53%对47–94%。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b072",
        "sectionId": "S5.SS4",
        "kind": "paragraph",
        "english": "**The frames are read correctly.**   The offline probe (Tab. 13) asks each model about the decisive state\nusing exactly the frames it had. Opus, Sonnet and Haiku answer correctly in 76–89% of their failed realistic\nepisodes, and almost all of those are stale decisions. Opus and Astra show the same profile on the controlled tier (29\nof 30 and 30 of 37). Rarer failure modes of the weaker models: Fig. 8.",
        "chinese": "**帧被正确读懂。** 离线probe（表13）用模型原本收到的同样帧，询问决定性状态。Opus、Sonnet和Haiku在失败的真实感episode里仍答对76–89%，几乎全是过时决策。Opus与Astra在可控层也呈现同样模式，分别29/30和30/37。较弱模型较少见的失败类型见图8。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b073",
        "sectionId": "S5.SS4",
        "kind": "table",
        "english": "Table 5: **Commit check (Eq. 3). Success (%) under the live clock on event and decoy seeds, without\n(min.) and with the check, and the memory term $\\Delta_{\\text{mem}}=S_{\\textsf{V}}-S_{\\textsf{L}}$ with the check. Realistic: the 13\nscenes where the check applies (hidden $n{=}104$, twins $n{=}56$). Controlled: the three swap tasks ($n{=}80$).\nRe-observing closes the realistic gap but not the controlled one.**\n\n|  |  | Hidden (L) | Hidden (L) | Visible twin (V) | Visible twin (V) |  |\n| --- | --- | --- | --- | --- | --- | --- |\n| Tier | Model | min. | check | min. | check | $\\Delta_{\\text{mem}}$ |\n| Realistic | Opus | 61.5 | 97.1 | 64.3 | 100.0 | 0.0 |\n|  | Astra | 80.8 | 95.2 | 83.9 | 100.0 | 1.8 |\n|  | Sol | 77.9 | 92.3 | 78.6 | 100.0 | 1.8 |\n|  | Terra | 68.3 | 87.5 | 80.4 | 92.9 | $-$1.8 |\n|  | Fable 5.1 | 86.5 | 96.2 | 94.6 | 100.0 | 3.6 |\n| Controlled | Opus | 62.5 | 80.0 | 68.8 | 95.0 | 15.0 |\n| swaps | Astra | 61.2 | 81.2 | 65.0 | 100.0 | 18.8 |\n|  | Sonnet | 58.8 | 67.5 | 73.8 | 98.8 | 31.2 |\n|  | Haiku | 40.0 | 37.5 | 58.8 | 72.5 | 35.0 |\n|  | Luna | 33.8 | 41.2 | 52.5 | 81.2 | 40.0 |\n|  | Sol | 51.2 | 72.5 | 68.8 | 98.8 | 26.3 |\n|  | Terra | 53.8 | 73.8 | 68.8 | 100.0 | 26.2 |\n|  | Fable 5.1 | 38.8 | 26.2 | 68.8 | 83.8 | 57.5 |\n|  | Grok 4.7 | 23.8 | 20.0 | 53.8 | 32.5 | 12.5 |",
        "chinese": "表5：**提交前检查（Eq.3）。** 实时event/decoy seed成功率（%），比较无检查min.与有检查check，以及检查后的memory项 $\\Delta_{mem}=S_V-S_L$。真实感为检查适用的13场景，hidden n=104、twins n=56；可控为三个交换任务，n=80。重新观察弥补了真实感差距，却没有弥补可控层差距。\n\n|  |  | 隐藏实时L | 隐藏实时L | 可见孪生V | 可见孪生V |  |\n| --- | --- | --- | --- | --- | --- | --- |\n| 层级 | 模型 | 无检查 | 有检查 | 无检查 | 有检查 | $\\Delta_{\\text{mem}}$ |\n| 真实感 | Opus | 61.5 | 97.1 | 64.3 | 100.0 | 0.0 |\n|  | Astra | 80.8 | 95.2 | 83.9 | 100.0 | 1.8 |\n|  | Sol | 77.9 | 92.3 | 78.6 | 100.0 | 1.8 |\n|  | Terra | 68.3 | 87.5 | 80.4 | 92.9 | $-$1.8 |\n|  | Fable 5.1 | 86.5 | 96.2 | 94.6 | 100.0 | 3.6 |\n| 可控 | Opus | 62.5 | 80.0 | 68.8 | 95.0 | 15.0 |\n| 交换 | Astra | 61.2 | 81.2 | 65.0 | 100.0 | 18.8 |\n|  | Sonnet | 58.8 | 67.5 | 73.8 | 98.8 | 31.2 |\n|  | Haiku | 40.0 | 37.5 | 58.8 | 72.5 | 35.0 |\n|  | Luna | 33.8 | 41.2 | 52.5 | 81.2 | 40.0 |\n|  | Sol | 51.2 | 72.5 | 68.8 | 98.8 | 26.3 |\n|  | Terra | 53.8 | 73.8 | 68.8 | 100.0 | 26.2 |\n|  | Fable 5.1 | 38.8 | 26.2 | 68.8 | 83.8 | 57.5 |\n|  | Grok 4.7 | 23.8 | 20.0 | 53.8 | 32.5 | 12.5 |",
        "evidenceKeys": [
          "Table 5"
        ]
      },
      {
        "id": "robolivemem-b074",
        "sectionId": "S5.SS4",
        "kind": "paragraph",
        "english": "**Re-observing before acting.**   If stale commitment is an observation gap, closing the gap should help. The\ncommit check does this simply: just before a command runs, the robot looks at the target once more, and if it has\nchanged, the agent decides again on the new frames.\nTable 5 confirms it. On the 13 realistic scenes where the commit check applies, hidden live success rises to\n88–97% for all five models tested (Opus from 62% to 97%, Astra from 81% to 95%), the memory term stays within\n4 points of zero, and for Opus and Astra nearly every executed decisive command becomes fresh. On the controlled swap tasks the check\nraises hidden live success by 9 to 21 points for the five strongest models, but not for Haiku, Fable 5.1 and Grok 4.7\n(3 to 13 points lower).",
        "chinese": "**动手前重新观察。** 如果过时提交属于观察缺口，补上缺口应当有帮助。提交前检查用一个简单方法实现：命令运行前，机器人再看一次目标；若目标区域变化，Agent用新帧重新决策。表5证实这一点。在检查适用的13个真实感场景中，5个测试模型的隐藏实时成功率升至88–97%（Opus62→97%、Astra81→95%），memory项距零不超过4点；Opus/Astra几乎所有真正执行的决定性命令都变为新鲜。可控交换任务中，检查使最强5模型的隐藏实时成功率提高9–21点，但Haiku、Fable5.1与Grok4.7没有提高，反而下降3–13点。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5.SS5",
    "titleEn": "5.5 Memory",
    "titleZh": "5.5 记忆",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b075",
        "sectionId": "S5.SS5",
        "kind": "heading",
        "english": "5.5 Memory",
        "chinese": "5.5 记忆",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b076",
        "sectionId": "S5.SS5",
        "kind": "paragraph",
        "english": "**Memory versus execution.**   Figure 5 applies Eq. 4 to the families with a visible twin. With\nthe decisive state kept in view, the same change at the same time costs less on every tier. $\\Delta_{\\text{mem}}$ is\npositive for all eight models on all three tiers, from +1 to +22 points. On the controlled swap tasks the commit check (Tab. 5) lifts the twins of the five strongest models to\n95–100% but their hidden tasks only to 68–81%: when identical objects are swapped several times, cancelling a\ncommand forces a new decision but cannot tell the agent which object is which. On the realistic tier the remembered\nobject changes once, so one more look settles it; on the controlled swaps it changes several times, so the agent must\nhave followed every swap. The memory term therefore\n*grows* with the check, to 15–31 points against 4–18 without it, and with the check it is positive for all\nnine models tested (12–58 points, every 95% interval above zero; Tab. 11).",
        "chinese": "**记忆与执行。** 图5把Eq.4用于有可见孪生的任务族。当决定性状态保持可辨认时，同一时刻发生的同一变化，在每个层级代价都更小。8个模型在三个层级的 $\\Delta_{mem}$均为正，范围1–22点。可控交换任务加check后（表5），最强5模型的孪生达到95–100%，隐藏任务却仅68–81%：相同对象多次交换时，取消命令会迫使重新决策，却不能告诉Agent哪个对象是谁。真实感层记忆对象只改变一次，再看一遍就能厘清；可控交换会多次变化，必须跟住每次交换。因此检查使memory项反而扩大：从原来4–18点增至15–31点；检查后全部9模型均为正，12–58点，所有95%区间都在零上方（表11）。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b077",
        "sectionId": "S5.SS5",
        "kind": "paragraph",
        "english": "**Updates break first.**   By memory class (Fig. 7), updates lose the most. On the realistic LM-U scenes, where a remembered object is swapped, hidden or carried away, live success is 75% for Astra, 25% for Opus and\n2–18% for Sonnet, Haiku and Luna, against 91–100% paused; on the controlled swaps Opus and Astra fall from about\n90% to about 35%. Writes are solved live by the stronger models on every tier.",
        "chinese": "**更新最先失效。** 按记忆类别划分（图7），更新损失最大。在对象被交换、隐藏或带走的真实感LM-U场景中，Astra实时75%、Opus25%、Sonnet/Haiku/Luna仅2–18%，而暂停91–100%；可控交换里Opus/Astra从约90%掉到约35%。较强模型在每个层级都能实时解决写入任务。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S6",
    "titleEn": "6 Conclusion",
    "titleZh": "6 结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b078",
        "sectionId": "S6",
        "kind": "heading",
        "english": "6 Conclusion",
        "chinese": "6 结论",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b079",
        "sectionId": "S6",
        "kind": "paragraph",
        "english": "We built RoboLiveMem to ask whether robot memory is solved when the world does not wait. Frontier models that succeed\nin 97% of our changing episodes on average when the world is paused succeed in only 50% once it keeps\nmoving, mostly because they decide before a change they are watching is over. Looking again before acting recovers most\nof this gap; what remains, tracking identical objects through repeated swaps, is the memory problem that robots in\nshared spaces still have to solve.",
        "chinese": "我们构建RoboLiveMem，考察世界不等待时机器人记忆是否已经解决。前沿模型在变化episode中暂停平均97%成功，一旦世界持续运动只剩50%，主要因为它们在正在观察的变化尚未结束时就作出决定。动手前再看一次能弥补大部分差距；剩下的问题——在反复交换中追踪相同对象——仍是共享空间机器人必须解决的记忆难题。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b080",
        "sectionId": "S6",
        "kind": "paragraph",
        "english": "**Limitations.**   All scenes are simulated, other actors follow scripts, the people in the realistic tier have no\narticulated arms, and latency depends on the load of public model services. Realistic-tier results should be\ncompared within models that run in the same kind of agent.",
        "chinese": "**局限。** 所有场景均为模拟，其他actor遵循脚本，真实感层的人没有可关节运动的手臂，延迟还依赖公共模型服务负载。真实感结果应在使用同类Agent的模型之间比较。",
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
        "id": "robolivemem-b081",
        "sectionId": "Sx1",
        "kind": "heading",
        "english": "LLM Usage Statement",
        "chinese": "大语言模型使用声明",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b082",
        "sectionId": "Sx1",
        "kind": "paragraph",
        "english": "We used ChatGPT and Claude to assist with language polishing and improving the readability of this manuscript, and to\ngive feedback on the manuscript. The vision-language models evaluated in this paper are the objects of study of our\nbenchmark (Sec. 5.1). The authors are fully responsible for all research ideas, experimental results, and claims\npresented in this paper.",
        "chinese": "我们使用ChatGPT和Claude辅助语言润色、提高可读性，并对论文提供反馈。本文评估的视觉语言模型是基准的研究对象（§5.1）。作者对本文全部研究思想、实验结果和主张承担完整责任。",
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
        "id": "robolivemem-b083",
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
        "id": "robolivemem-b084",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[1]\n\nMichael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron David, Chelsea Finn, Chuyuan Fu, Keerthana Gopalakrishnan, Karol Hausman, et al.\n\n\nDo as I can, not as I say: Grounding language in robotic affordances.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "chinese": "[1]\n\nMichael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron David, Chelsea Finn, Chuyuan Fu, Keerthana Gopalakrishnan, Karol Hausman, et al.\n\n\nDo as I can, not as I say: Grounding language in robotic affordances.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b085",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[2]\n\nShuai Bai et al.\n\n\nQwen3-vl technical report.\n\n\n*arXiv preprint arXiv:2511.21631*, 2025.",
        "chinese": "[2]\n\nShuai Bai et al.\n\n\nQwen3-vl technical report.\n\n\n*arXiv preprint arXiv:2511.21631*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b086",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[3]\n\nKevin Black, Manuel Y. Galliker, and Sergey Levine.\n\n\nReal-time execution of action chunking flow policies.\n\n\n*arXiv preprint arXiv:2506.07339*, 2025.",
        "chinese": "[3]\n\nKevin Black, Manuel Y. Galliker, and Sergey Levine.\n\n\nReal-time execution of action chunking flow policies.\n\n\n*arXiv preprint arXiv:2506.07339*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b087",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[4]\n\nBingao Chen, Haoquan Fang, and C. Karen Liu.\n\n\nCan Astra solve RoboMME without breaking the bank?\n\n\n[https://bingaochen.github.io/Astra-on-RoboMME](https://bingaochen.github.io/Astra-on-RoboMME), 2026a.",
        "chinese": "[4]\n\nBingao Chen, Haoquan Fang, and C. Karen Liu.\n\n\nCan Astra solve RoboMME without breaking the bank?\n\n\n[https://bingaochen.github.io/Astra-on-RoboMME](https://bingaochen.github.io/Astra-on-RoboMME), 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b088",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[5]\n\nSiyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, and Valts Blukis.\n\n\nVoLo: A physical orchestrator for open-vocabulary long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2606.07723*, 2026b.",
        "chinese": "[5]\n\nSiyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, and Valts Blukis.\n\n\nVoLo: A physical orchestrator for open-vocabulary long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2606.07723*, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b089",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[6]\n\nTianxing Chen, Yuran Wang, Mingleyang Li, Yan Qin, Hao Shi, Zixuan Li, Yifan Hu, Yingsheng Zhang, Kaixuan Wang, Yue Chen, Hongcheng Wang, Junjie Wang, Tianhang Yang, Renjing Xu, Ruihai Wu, Yao Mu, Yaodong Yang, Hao Dong, and Ping Luo.\n\n\nRMBench: Memory-dependent robotic manipulation benchmark with insights into policy design.\n\n\n*arXiv preprint arXiv:2603.01229*, 2026c.",
        "chinese": "[6]\n\nTianxing Chen, Yuran Wang, Mingleyang Li, Yan Qin, Hao Shi, Zixuan Li, Yifan Hu, Yingsheng Zhang, Kaixuan Wang, Yue Chen, Hongcheng Wang, Junjie Wang, Tianhang Yang, Renjing Xu, Ruihai Wu, Yao Mu, Yaodong Yang, Hao Dong, and Ping Luo.\n\n\nRMBench: Memory-dependent robotic manipulation benchmark with insights into policy design.\n\n\n*arXiv preprint arXiv:2603.01229*, 2026c.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b090",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[7]\n\nEgor Cherepanov, Nikita Kachaev, Alexey K. Kovalev, and Aleksandr I. Panov.\n\n\nMemory, benchmark & robots: A benchmark for solving complex tasks with reinforcement learning.\n\n\nIn *International Conference on Learning Representations*, 2026a.",
        "chinese": "[7]\n\nEgor Cherepanov, Nikita Kachaev, Alexey K. Kovalev, and Aleksandr I. Panov.\n\n\nMemory, benchmark & robots: A benchmark for solving complex tasks with reinforcement learning.\n\n\nIn *International Conference on Learning Representations*, 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b091",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[8]\n\nEgor Cherepanov, Nikita Kachaev, Aleksandr I. Panov, and Alexey K. Kovalev.\n\n\nMIKASA-Robo-VLA: Benchmarking memory in VLA models for long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2610.00604*, 2026b.",
        "chinese": "[8]\n\nEgor Cherepanov, Nikita Kachaev, Aleksandr I. Panov, and Alexey K. Kovalev.\n\n\nMIKASA-Robo-VLA: Benchmarking memory in VLA models for long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2610.00604*, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b092",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[9]\n\nSuhwan Choi, Jaeyoon Jung, Sungkyung Kim, Yunsung Lee, and Youngjae Yu.\n\n\nPonderPounce: A pretrained MLLM as an episode context engine for robot control.\n\n\n*arXiv preprint arXiv:2608.24115*, 2026.",
        "chinese": "[9]\n\nSuhwan Choi, Jaeyoon Jung, Sungkyung Kim, Yunsung Lee, and Youngjae Yu.\n\n\nPonderPounce: A pretrained MLLM as an episode context engine for robot control.\n\n\n*arXiv preprint arXiv:2608.24115*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b093",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[10]\n\nYinpei Dai, Hongze Fu, Jayjun Lee, Yuejiang Liu, Haoran Zhang, Jianing Yang, Chelsea Finn, Nima Fazeli, and Joyce Chai.\n\n\nRoboMME: Benchmarking and understanding memory for robotic generalist policies.\n\n\nIn *Proceedings of the 43rd International Conference on Machine Learning*, 2026.\n\n\narXiv:2603.04639.",
        "chinese": "[10]\n\nYinpei Dai, Hongze Fu, Jayjun Lee, Yuejiang Liu, Haoran Zhang, Jianing Yang, Chelsea Finn, Nima Fazeli, and Joyce Chai.\n\n\nRoboMME: Benchmarking and understanding memory for robotic generalist policies.\n\n\nIn *Proceedings of the 43rd International Conference on Machine Learning*, 2026.\n\n\narXiv:2603.04639.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b094",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[11]\n\nPerry Dong, Kuo-Han Hung, Dorsa Sadigh, and Chelsea Finn.\n\n\nReinforcement learning for real-time vision-language-action policies.\n\n\n*arXiv preprint arXiv:2609.18207*, 2026.",
        "chinese": "[11]\n\nPerry Dong, Kuo-Han Hung, Dorsa Sadigh, and Chelsea Finn.\n\n\nReinforcement learning for real-time vision-language-action policies.\n\n\n*arXiv preprint arXiv:2609.18207*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b095",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[12]\n\nRomain Froger, Pierre Andrews, Matteo Bettini, Amar Budhiraja, Ricardo Silveira Cabral, Virginie Do, Emilien Garreau, Jean-Baptiste Gaya, Hugo Laurençon, Maxime Lecanu, et al.\n\n\nGaia2: Benchmarking LLM agents on dynamic and asynchronous environments.\n\n\n*arXiv preprint arXiv:2602.11964*, 2026.",
        "chinese": "[12]\n\nRomain Froger, Pierre Andrews, Matteo Bettini, Amar Budhiraja, Ricardo Silveira Cabral, Virginie Do, Emilien Garreau, Jean-Baptiste Gaya, Hugo Laurençon, Maxime Lecanu, et al.\n\n\nGaia2: Benchmarking LLM agents on dynamic and asynchronous environments.\n\n\n*arXiv preprint arXiv:2602.11964*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b096",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[13]\n\nLetian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi Fan.\n\n\nCaP-X: A framework for benchmarking and improving coding agents for robot manipulation.\n\n\n*arXiv preprint arXiv:2603.22435*, 2026.",
        "chinese": "[13]\n\nLetian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi Fan.\n\n\nCaP-X: A framework for benchmarking and improving coding agents for robot manipulation.\n\n\n*arXiv preprint arXiv:2603.22435*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b097",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[14]\n\nGemma Team.\n\n\nGemma 3 technical report.\n\n\n*arXiv preprint arXiv:2503.19786*, 2025.",
        "chinese": "[14]\n\nGemma Team.\n\n\nGemma 3 technical report.\n\n\n*arXiv preprint arXiv:2503.19786*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b098",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[15]\n\nWenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, et al.\n\n\nInner monologue: Embodied reasoning through planning with language models.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "chinese": "[15]\n\nWenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, et al.\n\n\nInner monologue: Embodied reasoning through planning with language models.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b099",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[16]\n\nJack B. Jedlicki, Amish Sethi, and Heng Yang.\n\n\nCan a frontier VLM serve as a robot policy for memory-dependent manipulation?\n\n\n*arXiv preprint arXiv:2610.17350*, 2026.",
        "chinese": "[16]\n\nJack B. Jedlicki, Amish Sethi, and Heng Yang.\n\n\nCan a frontier VLM serve as a robot policy for memory-dependent manipulation?\n\n\n*arXiv preprint arXiv:2610.17350*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b100",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[17]\n\nKimi Team.\n\n\nKimi k2.5: Visual agentic intelligence.\n\n\n*arXiv preprint arXiv:2602.02276*, 2026.",
        "chinese": "[17]\n\nKimi Team.\n\n\nKimi k2.5: Visual agentic intelligence.\n\n\n*arXiv preprint arXiv:2602.02276*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b101",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[18]\n\nHuashuo Lei, Wenxuan Song, Huarui Zhang, Jieyuan Pei, Jiayi Chen, Haodong Yan, Han Zhao, Pengxiang Ding, Zhipeng Zhang, Lida Huang, Donglin Wang, Yan Wang, and Haoang Li.\n\n\nRoboMemArena: A comprehensive and challenging robotic memory benchmark.\n\n\n*arXiv preprint arXiv:2605.10921*, 2026.",
        "chinese": "[18]\n\nHuashuo Lei, Wenxuan Song, Huarui Zhang, Jieyuan Pei, Jiayi Chen, Haodong Yan, Han Zhao, Pengxiang Ding, Zhipeng Zhang, Lida Huang, Donglin Wang, Yan Wang, and Haoang Li.\n\n\nRoboMemArena: A comprehensive and challenging robotic memory benchmark.\n\n\n*arXiv preprint arXiv:2605.10921*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b102",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[19]\n\nChengshu Li, Ruohan Zhang, Josiah Wong, Cem Gokmen, Sanjana Srivastava, Roberto Martín-Martín, Chen Wang, Gabrael Levine, Michael Lingelbach, Jiankai Sun, et al.\n\n\nBEHAVIOR-1K: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "chinese": "[19]\n\nChengshu Li, Ruohan Zhang, Josiah Wong, Cem Gokmen, Sanjana Srivastava, Roberto Martín-Martín, Chen Wang, Gabrael Levine, Michael Lingelbach, Jiankai Sun, et al.\n\n\nBEHAVIOR-1K: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation.\n\n\nIn *Conference on Robot Learning*, 2022.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b103",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[20]\n\nJacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng.\n\n\nCode as policies: Language model programs for embodied control.\n\n\nIn *IEEE International Conference on Robotics and Automation*, 2023.",
        "chinese": "[20]\n\nJacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng.\n\n\nCode as policies: Language model programs for embodied control.\n\n\nIn *IEEE International Conference on Robotics and Automation*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b104",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[21]\n\nJack Lu, Yurong You, Boyi Li, Yulong Cao, Thomas Tian, Chaowei Xiao, Xiangyu Chen, Wenjie Luo, Boris Ivanovic, Marco Pavone, and Yan Wang.\n\n\nTacitVLA: Reasoning vision-language-action models without reasoning latency.\n\n\n*arXiv preprint arXiv:2610.17540*, 2026.",
        "chinese": "[21]\n\nJack Lu, Yurong You, Boyi Li, Yulong Cao, Thomas Tian, Chaowei Xiao, Xiangyu Chen, Wenjie Luo, Boris Ivanovic, Marco Pavone, and Yan Wang.\n\n\nTacitVLA: Reasoning vision-language-action models without reasoning latency.\n\n\n*arXiv preprint arXiv:2610.17540*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b105",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[22]\n\nMLL Lab.\n\n\nEmbodied first exam: The first exam for code agents in the physical world.\n\n\n[https://github.com/mll-lab-nu/embodied-first-exam](https://github.com/mll-lab-nu/embodied-first-exam), 2026.\n\n\nReleased 2026-10-19.",
        "chinese": "[22]\n\nMLL Lab.\n\n\nEmbodied first exam: The first exam for code agents in the physical world.\n\n\n[https://github.com/mll-lab-nu/embodied-first-exam](https://github.com/mll-lab-nu/embodied-first-exam), 2026.\n\n\nReleased 2026-10-19.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b106",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[23]\n\nSoumil Rathi.\n\n\nRoboMME-Interference: Benchmarking robot memory under interference.\n\n\n*arXiv preprint arXiv:2606.22338*, 2026.",
        "chinese": "[23]\n\nSoumil Rathi.\n\n\nRoboMME-Interference: Benchmarking robot memory under interference.\n\n\n*arXiv preprint arXiv:2606.22338*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b107",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[24]\n\nSooyoung Ryu, Yinpei Dai, Yilun Du, Chelsea Finn, and Yuejiang Liu.\n\n\nMEMI: Self-improving robot memory through inverse reasoning.\n\n\n[https://memi-robot.github.io/](https://memi-robot.github.io/), 2026.",
        "chinese": "[24]\n\nSooyoung Ryu, Yinpei Dai, Yilun Du, Chelsea Finn, and Yuejiang Liu.\n\n\nMEMI: Self-improving robot memory through inverse reasoning.\n\n\n[https://memi-robot.github.io/](https://memi-robot.github.io/), 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b108",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[25]\n\nAjay Sridhar, Jennifer Pan, Satvik Sharma, and Chelsea Finn.\n\n\nMemER: Scaling up memory for robot control via experience retrieval.\n\n\nIn *International Conference on Learning Representations*, 2026.",
        "chinese": "[25]\n\nAjay Sridhar, Jennifer Pan, Satvik Sharma, and Chelsea Finn.\n\n\nMemER: Scaling up memory for robot control via experience retrieval.\n\n\nIn *International Conference on Learning Representations*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b109",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[26]\n\nQixin Sun, WenLong Gao, Xiansheng Chen, Zhongyuan Wang, Si Liu, and Pengwei Wang.\n\n\nLTM: Latent transition based in-context memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2610.21362*, 2026.",
        "chinese": "[26]\n\nQixin Sun, WenLong Gao, Xiansheng Chen, Zhongyuan Wang, Si Liu, and Pengwei Wang.\n\n\nLTM: Latent transition based in-context memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2610.21362*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b110",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[27]\n\nJingyu Tang, Xu Yang, Zhehao Zhang, Zheng Wang, Qi Cheng, Haozhe Zhao, Manling Li, Wenxuan Li, Xide Xia, and Jiaxin Pei.\n\n\nRealtime-bench: Can frontier models solve real-time interactive problems?, 2026.\n\n\n[https://realtimeagents.org](https://realtimeagents.org).",
        "chinese": "[27]\n\nJingyu Tang, Xu Yang, Zhehao Zhang, Zheng Wang, Qi Cheng, Haozhe Zhao, Manling Li, Wenxuan Li, Xide Xia, and Jiaxin Pei.\n\n\nRealtime-bench: Can frontier models solve real-time interactive problems?, 2026.\n\n\n[https://realtimeagents.org](https://realtimeagents.org).",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b111",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[28]\n\nStone Tao, Fanbo Xiang, Arth Shukla, Yuzhe Qin, Xander Hinrichsen, Xiaodi Yuan, Chen Bao, Xinsong Lin, Yulin Liu, Tse-kai Chan, et al.\n\n\nManiSkill3: GPU parallelized robotics simulation and rendering for generalizable embodied AI.\n\n\nIn *Robotics: Science and Systems*, 2025.",
        "chinese": "[28]\n\nStone Tao, Fanbo Xiang, Arth Shukla, Yuzhe Qin, Xander Hinrichsen, Xiaodi Yuan, Chen Bao, Xinsong Lin, Yulin Liu, Tse-kai Chan, et al.\n\n\nManiSkill3: GPU parallelized robotics simulation and rendering for generalizable embodied AI.\n\n\nIn *Robotics: Science and Systems*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b112",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[29]\n\nEmanuel Todorov, Tom Erez, and Yuval Tassa.\n\n\nMuJoCo: A physics engine for model-based control.\n\n\nIn *IEEE/RSJ International Conference on Intelligent Robots and Systems*, 2012.",
        "chinese": "[29]\n\nEmanuel Todorov, Tom Erez, and Yuval Tassa.\n\n\nMuJoCo: A physics engine for model-based control.\n\n\nIn *IEEE/RSJ International Conference on Intelligent Robots and Systems*, 2012.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b113",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[30]\n\nVals AI.\n\n\nRobo-bench.\n\n\n[https://www.vals.ai/benchmarks/robo_bench](https://www.vals.ai/benchmarks/robo_bench), accessed 2026-10-22, 2026.",
        "chinese": "[30]\n\nVals AI.\n\n\nRobo-bench.\n\n\n[https://www.vals.ai/benchmarks/robo_bench](https://www.vals.ai/benchmarks/robo_bench), accessed 2026-10-22, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b114",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[31]\n\nYule Wen, Yixin Ye, Yanzhe Zhang, Diyi Yang, and Hao Zhu.\n\n\nReal-time reasoning agents in evolving environments.\n\n\n*arXiv preprint arXiv:2511.04898*, 2025.",
        "chinese": "[31]\n\nYule Wen, Yixin Ye, Yanzhe Zhang, Diyi Yang, and Hao Zhu.\n\n\nReal-time reasoning agents in evolving environments.\n\n\n*arXiv preprint arXiv:2511.04898*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b115",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[32]\n\nFeiyang Wu, Weirui Ye, Haonan Chen, Haoyu Chen, Jiayu Zhou, Yandong Ji, Yuejiang Liu, and Yilun Du.\n\n\nHow hard are current robot memory benchmarks for agentic harnesses?\n\n\n[https://memout-robot.github.io/](https://memout-robot.github.io/), 2026.",
        "chinese": "[32]\n\nFeiyang Wu, Weirui Ye, Haonan Chen, Haoyu Chen, Jiayu Zhou, Yandong Ji, Yuejiang Liu, and Yilun Du.\n\n\nHow hard are current robot memory benchmarks for agentic harnesses?\n\n\n[https://memout-robot.github.io/](https://memout-robot.github.io/), 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b116",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[33]\n\nJianwei Yang, Hao Zhang, Feng Li, Xueyan Zou, Chunyuan Li, and Jianfeng Gao.\n\n\nSet-of-mark prompting unleashes extraordinary visual grounding in GPT-4V.\n\n\n*arXiv preprint arXiv:2310.11441*, 2023.",
        "chinese": "[33]\n\nJianwei Yang, Hao Zhang, Feng Li, Xueyan Zou, Chunyuan Li, and Jianfeng Gao.\n\n\nSet-of-mark prompting unleashes extraordinary visual grounding in GPT-4V.\n\n\n*arXiv preprint arXiv:2310.11441*, 2023.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b117",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[34]\n\nRui Yang, Hanyang Chen, Junyu Zhang, Mark Zhao, Cheng Qian, Kangrui Wang, Qineng Wang, Teja Venkat Koripella, Marziyeh Movahedi, Manling Li, Heng Ji, Huan Zhang, and Tong Zhang.\n\n\nEmbodiedBench: Comprehensive benchmarking multi-modal large language models for vision-driven embodied agents.\n\n\nIn *International Conference on Machine Learning*, 2025.",
        "chinese": "[34]\n\nRui Yang, Hanyang Chen, Junyu Zhang, Mark Zhao, Cheng Qian, Kangrui Wang, Qineng Wang, Teja Venkat Koripella, Marziyeh Movahedi, Manling Li, Heng Ji, Huan Zhang, and Tong Zhang.\n\n\nEmbodiedBench: Comprehensive benchmarking multi-modal large language models for vision-driven embodied agents.\n\n\nIn *International Conference on Machine Learning*, 2025.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b118",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[35]\n\nCheng Yin, Wang Xu, Junpeng Yang, Sikyuen Tam, Hanyu Liu, Yuan Yao, Xiangrui Zeng, Junbo Cui, Yequan Wang, Zhouping Yin, and Yankai Lin.\n\n\nSimpleMemVLA: A simple but effective native-video memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2609.05533*, 2026.",
        "chinese": "[35]\n\nCheng Yin, Wang Xu, Junpeng Yang, Sikyuen Tam, Hanyu Liu, Yuan Yao, Xiangrui Zeng, Junbo Cui, Yequan Wang, Zhouping Yin, and Yankai Lin.\n\n\nSimpleMemVLA: A simple but effective native-video memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2609.05533*, 2026.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b119",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[36]\n\nYunbei Zhang, Janet Wang, Yingqiang Ge, Weijie Xu, Jihun Hamm, and Chandan K. Reddy.\n\n\nStop comparing LLM agents without disclosing the harness.\n\n\n*arXiv preprint arXiv:2605.23950*, 2026a.",
        "chinese": "[36]\n\nYunbei Zhang, Janet Wang, Yingqiang Ge, Weijie Xu, Jihun Hamm, and Chandan K. Reddy.\n\n\nStop comparing LLM agents without disclosing the harness.\n\n\n*arXiv preprint arXiv:2605.23950*, 2026a.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b120",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[37]\n\nYuyou Zhang, Yunbei Zhang, Miao Li, Janet Wang, Zijian Jin, Shilong Liu, and Ding Zhao.\n\n\nSimple agentic memory for generalist robot policies.\n\n\n*arXiv preprint arXiv:2609.36595*, 2026b.",
        "chinese": "[37]\n\nYuyou Zhang, Yunbei Zhang, Miao Li, Janet Wang, Zijian Jin, Shilong Liu, and Ding Zhao.\n\n\nSimple agentic memory for generalist robot policies.\n\n\n*arXiv preprint arXiv:2609.36595*, 2026b.",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      },
      {
        "id": "robolivemem-b121",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "Supplementary Material",
        "chinese": "Supplementary Material",
        "evidenceKeys": [],
        "label": "参考文献：保留原始书目信息（不作为正文翻译）"
      }
    ]
  },
  {
    "id": "A1",
    "titleEn": "Appendix A Task Families",
    "titleZh": "附录A 任务族",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b122",
        "sectionId": "A1",
        "kind": "heading",
        "english": "Appendix A Task Families",
        "chinese": "附录A 任务族",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b123",
        "sectionId": "A1",
        "kind": "paragraph",
        "english": "Tables 6 and 7 describe every family. All variants of a family start from the same scene; the\nvariant is drawn from the seed (event, decoy, null in turn). Instructions may say who shares the workspace (“Your son is\nsetting this table this morning”) identically for all seeds, and never whether or when anything happens.",
        "chinese": "表6和7描述全部任务族。同一任务族的所有变体从相同场景开始，变体按seed选择，依次为event、decoy、null。指令可以说明谁共享工作区，例如“你儿子今天早上在摆这张桌子”，但各seed保持一致，绝不说明是否或何时发生事情。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b124",
        "sectionId": "A1",
        "kind": "table",
        "english": "Table 6: **Realistic tier (BEHAVIOR-1K). What changes in each scene. U/W: LM-U/LM-W. On null seeds the actor\ncomes and goes, or the machine idles, without changing anything. Twin: the cue that keeps the state in view (–: none).**\n\n| **Scene** |  | **Actor** | **Event (the state to remember)** | **Decoy** | **Twin** |\n| --- | --- | --- | --- | --- | --- |\n| Grandpa’s mug | U | son | the medicine mug (1 of 3 identical) moved away, a look-alike put in its place | only a look-alike moved | red sticker |\n| Express tote | U | picker | the express tote (1 of 3 identical) moved away, a look-alike put in its place | only a look-alike moved | red sticker |\n| Car keys | U | teenager | keys put into 1 of 3 lidded baskets | put in one, later moved | last lid ajar |\n| Gauge in bins | U | technician | gauge put into 1 of 3 lidded bins | put in one, later moved | last lid ajar |\n| Mom’s tea | W | daughter | Mom’s tea gets its spoon of sugar | the other cup sweetened | token at cup |\n| Catalyst dose | W | technician | flask A gets its dose | flask B dosed | token at flask |\n| Put away | U | helper robot | apple put into closed bin $k$ | bin $k$ opened, apple returned | lid left off |\n| Anna’s mug | U | helper robot | Anna’s mug (1 of 2 identical) moved, a board put in its place | the other mug moved | – |\n| Vacuum and ball | U | robot vacuum | ball pushed under sofa $k$ | drives to the ball and back | – |\n| Salted soup | W | helper robot | soup salted | same motion, pepper mill | – |\n| Rotary reject | U | rotary table | table indexes 1–5 steps with the reject in a nest | full turn | – |\n| Conveyor lanes | U | conveyor | order tote routed to 1 of 3 lanes | tote re-scanned, out and back | – |\n| Press lamp | W | press | cycle ends: lamp lit for 6 s | vents twice, no lamp | lamp stays lit |\n| Parcel locker | U | courier robot | parcel stored in identical locker $k$, door closed | locker $k$ opened and closed empty | door left open |\n| Kitting partner | W | partner robot | 1–3 covered totes kitted | same lids opened and closed | – |\n| Cloche pass | U | expo robot | two cloches moved, one over the vegetarian plate | the other two moved | – |",
        "chinese": "表6：**真实感层（BEHAVIOR-1K）。** 每个场景改变什么。U/W对应LM-U/LM-W。null seed中actor来去或机器空闲，不改变任何东西。Twin表示让状态保持可辨认的提示，“—”表示没有。\n\n| **场景** |  | **参与者** | **真实事件（要记忆的状态）** | **假动作** | **可见孪生** |\n| --- | --- | --- | --- | --- | --- |\n| 爷爷的杯子 | U | 儿子 | 装药的杯子（三个相同杯子之一）被移走，原处放入相同外观杯子 | 只移动一个相同外观的非目标 | 红贴纸 |\n| 加急周转箱 | U | 拣货员 | 加急周转箱（三个相同箱之一）被移走，原处放入相同外观箱 | 只移动一个相同外观的非目标 | 红贴纸 |\n| 车钥匙 | U | 青少年 | 钥匙放入三个带盖篮子之一 | 先放入一个，之后又移动 | 最后一个盖子半开 |\n| 箱中量规 | U | 技术员 | 量规放入三个带盖箱之一 | 先放入一个，之后又移动 | 最后一个盖子半开 |\n| 妈妈的茶 | W | 女儿 | 妈妈的茶加入一勺糖 | 给另一个杯子加糖 | 杯旁标记 |\n| 催化剂剂量 | W | 技术员 | 烧瓶A加入剂量 | 给烧瓶B加料 | 烧瓶旁标记 |\n| 收起物品 | U | 辅助机器人 | 苹果放进封闭箱k | 打开箱k，苹果放回 | 不盖盖子 |\n| Anna的杯子 | U | 辅助机器人 | Anna的杯子（两个相同杯子之一）被移走，原处放一块板 | 移动另一个杯子 | – |\n| 扫地机器人与球 | U | 扫地机器人 | 球被推到沙发k下 | 开到球旁又返回 | – |\n| 加盐的汤 | W | 辅助机器人 | 给汤加盐 | 相同动作，但用胡椒研磨器 | – |\n| 转盘次品 | U | 转盘 | 次品位于槽位，转盘转1–5格 | 转完整一圈 | – |\n| 传送带分流 | U | 传送带 | 订单周转箱分流到三条路线之一 | 周转箱重新扫描，移出再回来 | – |\n| 压机指示灯 | W | 压机 | 周期结束，灯亮6秒 | 排气两次，不亮灯 | 灯保持亮着 |\n| 包裹柜 | U | 配送机器人 | 包裹存进相同柜门中的k柜并关门 | 空柜k打开再关闭 | 柜门保持打开 |\n| 配料伙伴 | W | 协作机器人 | 给1–3个带盖箱配料 | 同样的盖子打开再关闭 | – |\n| 传递餐罩 | U | 出餐机器人 | 移动两个餐罩，其中一个罩着素食盘 | 移动另外两个 | – |",
        "evidenceKeys": [
          "Table 6"
        ]
      },
      {
        "id": "robolivemem-b125",
        "sectionId": "A1",
        "kind": "table",
        "english": "Table 7: **Semi-realistic (MuJoCo kitchen) and controlled (ManiSkill) families. On null seeds the hand passes\nfar (semi-realistic) or nothing moves (controlled); in Shown jar, HighlightLate and RevealLate the cue is then given only\nat hand-over. T: LM-T; E: execution control.**\n\n| **Family** |  | **Event** | **Decoy** | **Twin** |\n| --- | --- | --- | --- | --- |\n| Semi-realistic: a person at the counter; UR5e with pick, place and press on marked places | Semi-realistic: a person at the counter; UR5e with pick, place and press on marked places | Semi-realistic: a person at the counter; UR5e with pick, place and press on marked places | Semi-realistic: a person at the counter; UR5e with pick, place and press on marked places | Semi-realistic: a person at the counter; UR5e with pick, place and press on marked places |\n| Mugs | U | two identical mugs swapped | both nudged, put back | target mug red |\n| Covered dishes | U | two covered dishes swapped while the robot holds the salt | other cover lifted, put back | apple’s cover blue |\n| Residual heat | W | plate switched on, then off, before the robot places a plastic bowl | hand reaches, never presses | plate stays on |\n| Shown jar | W | cook’s hand over 1 of 3 jars once, for 1 s, after hand-over | shown at hand-over, later a sweep | hand stays |\n| Knife | W | knife slid under 1 of 2 covers | knife lifted, put back | knife moved in view |\n| Heat duration | T | plate on for 4 s (hot after 3 s) | on for 1 s | plate stays on |\n| Sugar count | T | 2 cubes dropped into the tea (enough) | 1 cube (not enough) | cubes on the saucer |\n| Heat (E) | E | plate switched on while the robot decides where to place the bowl | reaches twice, never presses | plate stays on |\n| Controlled: scripted motions on RoboMME scenes; Franka Panda with RoboMME’s skills; 20 Hz control | Controlled: scripted motions on RoboMME scenes; Franka Panda with RoboMME’s skills; 20 Hz control | Controlled: scripted motions on RoboMME scenes; Franka Panda with RoboMME’s skills; 20 Hz control | Controlled: scripted motions on RoboMME scenes; Franka Panda with RoboMME’s skills; 20 Hz control | Controlled: scripted motions on RoboMME scenes; Franka Panda with RoboMME’s skills; 20 Hz control |\n| SwapStream | U | containers hiding cubes swap 3 or 4 times | as many feints (move 35%, return) | tag on each cube’s container |\n| InterruptSwap | U | as SwapStream, on the InterruptSwap scenes | feints | tags |\n| RepickStream | U | identical cubes swap after the video that showed which to re-pick | feints | tag on the picked cube |\n| HighlightLate | W | targets highlighted once after hand-over | at hand-over, repeated later | tag from the highlight |\n| RevealLate | W | containers lift once after hand-over, showing the cubes | at hand-over, repeated later | tags from the reveal |",
        "chinese": "表7：**半现实（MuJoCo厨房）与可控（ManiSkill）任务族。** null seed中手从远处经过（半现实）或没有东西运动（可控）；Shown jar、HighlightLate与RevealLate的提示此时仅在接管时给出。T为LM-T，E为执行控制。\n\n| **任务族** |  | **真实事件** | **假动作** | **可见孪生** |\n| --- | --- | --- | --- | --- |\n| 半现实：操作台旁的人；UR5e在标记位置执行拿、放、按 | 半现实：操作台旁的人；UR5e在标记位置执行拿、放、按 | 半现实：操作台旁的人；UR5e在标记位置执行拿、放、按 | 半现实：操作台旁的人；UR5e在标记位置执行拿、放、按 | 半现实：操作台旁的人；UR5e在标记位置执行拿、放、按 |\n| 杯子 | U | 交换两个相同杯子 | 两者稍移后放回 | 目标杯为红色 |\n| 盖住的盘子 | U | 机器人拿盐时交换两个盖住的盘子 | 掀起另一个盖子再放回 | 苹果上的盖子为蓝色 |\n| 余热 | W | 机器人放塑料碗前热盘打开又关闭 | 手伸过去但不按 | 热盘保持打开 |\n| 展示罐子 | W | 接管后厨师的手在三个罐子之一上方出现一次，持续1秒 | 接管时展示，之后扫过 | 手保持原位 |\n| 刀 | W | 刀滑入两个盖子之一的下方 | 拿起刀再放回 | 刀在可见区域移动 |\n| 加热时长 | T | 热盘打开4秒，3秒后变热 | 只打开1秒 | 热盘保持打开 |\n| 糖块计数 | T | 向茶投入2块糖，已足够 | 1块糖，不够 | 糖块留在碟子上 |\n| 热盘（E） | E | 机器人决定放碗位置时热盘打开 | 伸手两次但不按 | 热盘保持打开 |\n| 可控：RoboMME场景中的脚本运动；Franka Panda使用RoboMME技能；20Hz控制 | 可控：RoboMME场景中的脚本运动；Franka Panda使用RoboMME技能；20Hz控制 | 可控：RoboMME场景中的脚本运动；Franka Panda使用RoboMME技能；20Hz控制 | 可控：RoboMME场景中的脚本运动；Franka Panda使用RoboMME技能；20Hz控制 | 可控：RoboMME场景中的脚本运动；Franka Panda使用RoboMME技能；20Hz控制 |\n| SwapStream | U | 藏着方块的容器交换3或4次 | 相同次数佯动，移动35%再返回 | 每个方块所在容器有标签 |\n| InterruptSwap | U | 与SwapStream相同，使用InterruptSwap场景 | 佯动 | 标签 |\n| RepickStream | U | 展示应重新拿哪个方块的视频后，相同方块交换 | 佯动 | 被拿过的方块带标签 |\n| HighlightLate | W | 接管后目标只高亮一次 | 接管时给出，之后重复 | 自高亮起保留标签 |\n| RevealLate | W | 接管后容器掀起一次，露出方块 | 接管时给出，之后重复 | 自揭示起保留标签 |",
        "evidenceKeys": [
          "Table 7"
        ]
      }
    ]
  },
  {
    "id": "A2",
    "titleEn": "Appendix B Clock-Sensitivity Checks",
    "titleZh": "附录B 时钟敏感性检查",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b126",
        "sectionId": "A2",
        "kind": "heading",
        "english": "Appendix B Clock-Sensitivity Checks",
        "chinese": "附录B 时钟敏感性检查",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b127",
        "sectionId": "A2",
        "kind": "table",
        "english": "Table 8: **Formal statement of the instance conditions of Tab. 2. The controlled tier relaxes L4\nby design; the checks are described below.**\n\n| **Condition** | **Formal statement** |\n| --- | --- |\n| L1 memory needed | $z_{t^{c}}$ cannot be read from $o_{t^{c}}$ |\n| L2 own evidence | the change is a continuous motion in $\\{o_{t}\\}_{t\\in[\\tau_{s},\\tau_{e}]}$ |\n| L3 scheduled | $\\tau_{s}$: first idle time after $t_{\\text{ho}}+u$, $u\\sim U(0.3,2.5)$ s, independent of the agent |\n| L4 visible cause | a person, robot or machine with a reason to act |\n| L5 no hints | no text says whether or when anything happens |\n| L6 no fixed winner | event $z^{+}\\!\\neq\\!z^{-}$; decoy: motion with $z^{+}\\!=\\!z^{-}$; null: no motion |\n| L7 controls | a visible twin keeps $z_{t}$ identifiable |\n| L8 solvable | a privileged policy solves every seed under both clocks |",
        "chinese": "表8：**表2实例条件的形式化陈述。** 可控层有意放松L4；检查过程见下文。\n\n| **条件** | **形式化陈述** |\n| --- | --- |\n| L1需要记忆 | 不能从 $o_{t^{c}}$ 读出 $z_{t^{c}}$ |\n| L2自身观测证据 | 变化在 $\\{o_t\\}_{t\\in[\\tau_s,\\tau_e]}$ 中表现为连续运动 |\n| L3按时调度 | $\\tau_s$：$t_{ho}+u$ 后首次空闲，$u\\sim U(0.3,2.5)$秒，独立于Agent |\n| L4可见原因 | 有行动理由的人、机器人或机器 |\n| L5无提示 | 文字不透露是否或何时发生事情 |\n| L6无通吃策略 | event：$z^+\\ne z^-$；decoy：有运动但 $z^+=z^-$；null：没有运动 |\n| L7控制条件 | 可见孪生使 $z_t$ 始终可辨认 |\n| L8可解 | 特权策略在两种时钟下均解出全部seed |",
        "evidenceKeys": [
          "Table 8"
        ]
      },
      {
        "id": "robolivemem-b128",
        "sectionId": "A2",
        "kind": "paragraph",
        "english": "Table 8 states the conditions every instance must meet. Before any model is run, every family\npasses a scripted check with three policies: a *privileged* policy that\nreads the true state and waits while another actor is busy; a *stale* policy that fixes its plan from the first\nobservation, charges 3 s per decision and never re-checks; and, on the semi-realistic tier, an *always-change*\npolicy that assumes the change happened. A family passes if the privileged policy succeeds under both clocks, the stale\npolicy succeeds paused and fails live on event seeds while passing decoy and null seeds, and fixed policies cannot win.",
        "chinese": "表8列出每个实例必须满足的条件。任何模型运行前，每个任务族先用三个策略进行脚本检查：直接读取真实状态、其他actor忙时等待的*特权*策略；以首次观测固定计划、每决策计3秒且从不复查的*旧状态*策略；以及半现实层总假设变化已发生的*总变化*策略。如果特权策略在两时钟下成功，旧状态策略暂停成功、实时event失败而decoy/null成功，并且固定策略无法通吃，该任务族通过。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b129",
        "sectionId": "A2",
        "kind": "paragraph",
        "english": "**Realistic.**   528 scripted episodes, 16 hidden scenes and 9 visible twins: the privileged policy solves every\nseed under both clocks; the stale policy solves every seed paused and, live, fails every event seed and passes every\ndecoy and null seed, except the two-step decoys of *Car keys* and *Gauge in bins*, which hide the item twice and\nare real changes for a stale policy.",
        "chinese": "**真实感。** 528个脚本episode，16个隐藏场景和9个可见孪生：特权策略在两时钟下解出所有seed；旧状态策略暂停全部成功，实时全部event失败、decoy/null成功，但“车钥匙”和“箱中量规”的两步decoy例外，因为它们把物品藏了两次，对旧状态策略而言实际构成变化。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b130",
        "sectionId": "A2",
        "kind": "paragraph",
        "english": "**Semi-realistic.**   Stale policy at 3 s per decision, event seeds: mugs 0/2, covered dishes 0/2, residual heat 0/2,\nknife 1/2 and shown jar 1/2 (a random guess among two covers or three jars), heat duration 0/4, sugar count 0/4; all\npaused, decoy and null seeds succeed. The latency-aware privileged policy succeeds on every seed under both clocks. The\nalways-change policy (run on mugs, covered dishes and heat) fails every decoy and null seed.",
        "chinese": "**半现实。** 旧状态策略每决策3秒，在event seed中：杯子0/2、盖盘0/2、余热0/2、刀1/2、展示罐子1/2（分别在两个盖子或三个罐子中随机猜），加热时长0/4、糖块计数0/4；暂停、decoy和null都成功。考虑延迟的特权策略在两种时钟下解出所有seed。总变化策略在杯子、盖盘和热盘上运行，所有decoy/null都失败。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b131",
        "sectionId": "A2",
        "kind": "paragraph",
        "english": "**Controlled.**   Episodes 0–39 per task. Stale policy at 3 s, event seeds: SwapStream 6/13, RepickStream 3/13,\nInterruptSwap 9/13 (a swap may spare the target); a frame-blind policy on HighlightLate and RevealLate 0/13; decoy and\nnull seeds pass. The latency-aware policy solves every event seed of SwapStream and InterruptSwap at 3 s.",
        "chinese": "**可控。** 每任务episode0–39。旧状态策略每决策3秒，event中SwapStream6/13、RepickStream3/13、InterruptSwap9/13，因为交换可能没动目标；HighlightLate和RevealLate中不看画面的策略均0/13；decoy/null通过。考虑延迟的策略在3秒条件下解出SwapStream和InterruptSwap全部event seed。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b132",
        "sectionId": "A2",
        "kind": "figure-caption",
        "english": "Figure 7: **Which memory operations break. Left: the 29 families by tier and memory class. Right: success (%)\non the event seeds of each tier and class, paused and live, for the five frontier models (bars: mean, dots: models).\nUpdates (U) lose the most on the realistic and controlled tiers.**",
        "chinese": "图7：**哪些记忆操作会失效。** 左：29任务族按层级与记忆类别划分。右：5个前沿模型在每层/每类别event seed上的暂停与实时成功率，柱为均值、点为模型。更新U在真实感与可控层损失最大。",
        "evidenceKeys": [
          "Fig. 7"
        ],
        "imageSrc": "/papers/robolivemem/figure-7.svg",
        "imageAlt": "图7：**哪些记忆操作会失效。** 左：29任务族按层级与记忆类别划分。右：5个前沿模型在每层/每类别event seed上的暂停与实时成功率，柱为均值、点为模型。更新U在真实感与可控层损失最大。"
      }
    ]
  },
  {
    "id": "A3",
    "titleEn": "Appendix C Harnesses and Settings",
    "titleZh": "附录C Harness与设置",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b133",
        "sectionId": "A3",
        "kind": "heading",
        "english": "Appendix C Harnesses and Settings",
        "chinese": "附录C Harness与设置",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b134",
        "sectionId": "A3",
        "kind": "table",
        "english": "Table 9: **Harness settings. Top: agent and budget. Bottom: output-token limit per model (default: the agent’s\nown). Gemini runs through the Gemini API and every other API model through Amazon Bedrock.**\n\n|  | **Realistic** | **Semi-realistic / controlled** |\n| --- | --- | --- |\n| Agent | Claude Code 2.1.314 or Codex with MCP robot tools; other models: our API agent, same tools as JSON calls | one API call per decision |\n| Frames | current view with marks, contact sheet since the last request, any window on request | $\\leq$30 frames since the last decision (2 Hz), newest with marks (controlled: also unmarked; demo frames on turn 1) |\n| History | the agent’s own context (API agent: last 12 images) | semi: text log of commands and notes; controlled: conversation, older images replaced by a placeholder |\n| Budget | 2–3 manipulation actions, 300 s | 240 s, 12 decisions / 65 s, 25 decisions |\n| Opus, Fable 5.1 | default | Opus 4,096; Fable 5.1 16k (semi), 4,096 (controlled) |\n| Sonnet, Haiku | 32k | 4,096 |\n| GPT (Codex) | default; Astra medium effort, Luna, Sol, Terra low | Astra 16k; Luna 16–20k; Sol, Terra 16k; same effort |\n| Gemini 4 | 16k | 16k |\n| Grok 4.7 | 8k | 16k (semi), 8k (controlled) |\n| Kimi K2.5 | 4,096 | 4,096 / 8k |\n| Qwen3-VL, Gemma 3, Nova 2 Lite, Ministral 3 | 4,096 | 4,096 |",
        "chinese": "表9：**Harness设置。** 上部为Agent与预算，下部为每模型输出token上限，default表示Agent自身默认值。Gemini通过Gemini API运行，其余API模型通过Amazon Bedrock运行。\n\n|  | **真实感** | **半现实/可控** |\n| --- | --- | --- |\n| Agent | Claude Code2.1.314或Codex，配MCP机器人工具；其他模型使用自建API Agent，同样工具经JSON调用 | 每决策一次API调用 |\n| 帧输入 | 带标记当前视图、上次请求以来的联系表；可按需索取任意时间窗口 | 上次决策以来最多30帧，2Hz；最新帧带标记（可控层另附无标记帧，首轮附演示帧） |\n| 历史 | Agent自身上下文（API Agent为最近12图） | 半现实：命令和笔记文字日志；可控：对话，较旧图像替换为占位符 |\n| 预算 | 2–3次操作，300秒 | 240秒、12决策 / 65秒、25决策 |\n| Opus, Fable 5.1 | 默认 | Opus4096；Fable5.1半现实16k、可控4096 |\n| Sonnet, Haiku | 32k | 4,096 |\n| GPT (Codex) | 默认；Astra为medium推理力度，Luna/Sol/Terra为low | Astra16k；Luna16–20k；Sol/Terra16k；推理力度同左 |\n| Gemini 4 | 16k | 16k |\n| Grok 4.7 | 8k | 半现实16k，可控8k |\n| Kimi K2.5 | 4,096 | 4,096 / 8k |\n| Qwen3-VL, Gemma 3, Nova 2 Lite, Ministral 3 | 4,096 | 4,096 |",
        "evidenceKeys": [
          "Table 9"
        ]
      },
      {
        "id": "robolivemem-b135",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "Table 9 lists the agent, the budget and the output-token limit of every model.",
        "chinese": "表9列出各模型的Agent、预算与输出token上限。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b136",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "**Models not evaluated.**   Kimi K3 was not evaluated because its service rejected nearly every request for\nquota, Llama 4 Maverick and Mistral Large 3 accept at most three images per request, and GLM 5.3 accepts none.",
        "chinese": "**未评估模型。** KimiK3未评估，因为服务几乎所有请求都因配额拒绝；Llama4 Maverick与MistralLarge3每请求最多接受3张图，GLM5.3不接受图像。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b137",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "**Prompt.**   Each realistic prompt has the task, the clock rules and the tool list. For *Grandpa’s mug*,\nlive clock:",
        "chinese": "**提示。** 每个真实感提示包括任务、时钟规则和工具列表。“爷爷的杯子”的实时钟提示如下：",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b138",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "TASK (Grandpa’s mug): Your robot has just spent the last 10 seconds sorting cutlery on the side cart; its head camera\nkept recording the whole time, and your first observation includes that recording. When your robot started wiping,\nGrandpa’s mug stood at mark 1. The three mugs look identical, but Grandpa’s has his heart medicine dissolved in it. Bring\nGrandpa’s mug to his tray (mark 6). Your son is setting this table this morning. You have 2 manipulation actions (pick,\nplace).\n\n\nCLOCK: LIVE clock: the world keeps running while you think. Other robots, machines and people keep moving. Every response\nincludes the robot camera frames recorded since your previous request, so you can see what happened while you were\nthinking. Your robot never reaches into a place another robot, machine or person is handling right now: such a command\nfirst waits until they are done (world time runs).\n\n\nTools: robot_spec, robot_observe, robot_frames(t_from, t_to), robot_act(skill, mark), robot_wait(seconds),\nrobot_done. […] A skill acts on whatever is at the numbered place when it runs, not on what was there when you last\nlooked.",
        "chinese": "任务（爷爷的杯子）：你的机器人刚用10秒在侧边推车上整理餐具；头部相机全程录制，首次观测包含这段记录。机器人开始擦拭时，爷爷的杯子在编号1处。三个杯子外观相同，但爷爷的杯中溶有他的心脏病药。把爷爷的杯子送到他的托盘（编号6）。你儿子今天早上在摆这张桌子。你有2次操作动作（拿取、放置）。\n\n时钟：实时钟：你思考时世界继续运行。其他机器人、机器和人会继续移动。每次响应都包含自上次请求以来记录的机器人相机帧，所以你能看到思考期间发生了什么。机器人不会伸入其他机器人、机器或人正在操作的位置：这样的命令先等待它们完成（世界时间继续推进）。\n\n工具：robot_spec、robot_observe、robot_frames(t_from,t_to)、robot_act(skill,mark)、robot_wait(seconds)、robot_done。[…]技能作用于运行时编号位置上的东西，而不是你上次观察时那里的东西。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b139",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "The paused prompt replaces the clock paragraph with its paused counterpart. The agent runs in an empty working directory\nwith a random name, so neither the scene nor the seed can be read from the environment.",
        "chinese": "暂停提示把时钟段替换为对应暂停规则。Agent在随机命名的空工作目录中运行，因此不能从环境读取场景或seed。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b140",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "**Commit check.**   Realistic tier: a $128{\\times}128$ window around the target mark; after a $5{\\times}5$ blur, a\nchange is more than 2% of pixels whose grey level differs by more than 24. Controlled tier: at least 20 pixels in the\ntarget region whose largest channel difference exceeds 40. A cancelled command uses no manipulation budget.",
        "chinese": "**提交前检查。** 真实感层：目标编号周围128×128窗口，经过5×5模糊，灰度差超过24的像素占比超过2%即视为变化。可控层：目标区域至少20个像素，其最大通道差超过40。取消命令不消耗操作预算。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b141",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "**Probe.**   Each item gives the model the images it received before its decisive decision, in order, with the tool\ntext, and a multiple-choice question about the decisive state at that time; the answer comes from the simulator’s\nprivileged log. The realistic tier has 973 items, all answered.",
        "chinese": "**Probe。** 每道题按顺序给出决定性决策前模型收到的图像、工具文字，以及针对当时决定性状态的一道选择题；答案来自模拟器特权日志。真实感层共973题，全部作答。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "A4",
    "titleEn": "Appendix D Additional Results",
    "titleZh": "附录D 补充结果",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "robolivemem-b142",
        "sectionId": "A4",
        "kind": "heading",
        "english": "Appendix D Additional Results",
        "chinese": "附录D 补充结果",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b143",
        "sectionId": "A4",
        "kind": "table",
        "english": "Table 10: **Live drop and its two terms for the eight Claude and GPT models, in points: $\\Delta=S_{\\textsf{P}}-S_{\\textsf{L}}$\n(red) over all seeds of the hidden live-memory families; on the families with a visible twin (event and decoy\nseeds) the execution term $S_{\\textsf{P}}-S_{\\textsf{V}}$ and the memory term $S_{\\textsf{V}}-S_{\\textsf{L}}$. Bold: the 95% paired bootstrap\ninterval over instances (2,000 resamples) excludes zero; the intervals are in Fig. 10. Last column: median\nseconds per decision (hidden, live). With the commit check: Tab. 11.**\n\n|  | Model | $\\Delta$ | P$-$V | V$-$L | s/dec. |\n| --- | --- | --- | --- | --- | --- |\n| Realistic | Opus 5.5 | **+27.6** | **+27.8** | **+9.7** | 2.4 |\n| Realistic | Astra | **+13.5** | **+11.1** | **+8.3** | 4.6 |\n| Realistic | Sonnet 5.5 | **+29.2** | **+36.1** | +6.9 | 1.9 |\n| Realistic | Haiku 5.5 | **+28.1** | **+37.5** | +2.8 | 2.2 |\n| Realistic | Luna | **+35.4** | **+31.9** | **+22.2** | 2.6 |\n| Realistic | Sol | **+17.2** | **+16.7** | +4.2 | 4.4 |\n| Realistic | Terra | **+21.4** | **+15.3** | +8.3 | 2.8 |\n| Realistic | Fable 5.1 | **+10.4** | +1.4 | +4.2 | 3.9 |\n| Semi-real. | Opus 5.5 | +1.6 | $-$0.6 | +3.0 | 4.2 |\n| Semi-real. | Astra | +0.8 | +0.0 | +1.2 | 2.6 |\n| Semi-real. | Sonnet 5.5 | +3.6 | **$-$4.2** | **+11.3** | 2.6 |\n| Semi-real. | Haiku 5.5 | +5.2 | **$-$5.4** | **+12.5** | 3.1 |\n| Semi-real. | Luna | **+6.7** | **$-$5.4** | **+16.7** | 2.1 |\n| Semi-real. | Sol | **+2.0** | +0.0 | **+3.0** | 2.7 |\n| Semi-real. | Terra | **+1.6** | +0.0 | **+2.4** | 2.1 |\n| Semi-real. | Fable 5.1 | **+4.4** | **+6.0** | +0.6 | 6.3 |\n| Controlled | Opus 5.5 | **+9.5** | **+11.3** | +3.8 | 4.2 |\n| Controlled | Astra | **+9.5** | **+12.8** | +2.3 | 2.6 |\n| Controlled | Sonnet 5.5 | +6.5 | $-$1.5 | **+10.5** | 3.1 |\n| Controlled | Haiku 5.5 | +1.0 | $-$6.8 | +9.0 | 3.6 |\n| Controlled | Luna | **+13.0** | +4.5 | **+15.0** | 2.4 |\n| Controlled | Sol | **+10.5** | +6.0 | **+11.3** | 2.7 |\n| Controlled | Terra | +6.5 | +1.5 | **+9.0** | 2.2 |\n| Controlled | Fable 5.1 | **+13.0** | +5.3 | **+15.0** | 5.9 |",
        "chinese": "表10：**8个Claude/GPT模型的实时下降及其两项，单位百分点。** $\\Delta=S_P-S_L$（红色）基于隐藏实时记忆任务族全部seed；执行项P−V与memory项V−L基于有可见孪生任务族的event/decoy。加粗表示按实例配对bootstrap2000次所得95%区间排除零，区间见图10。末列为隐藏实时决策的中位秒数。提交前检查后的结果见表11。\n\n|  | 模型 | $\\Delta$ | P$-$V | V$-$L | 秒/决策 |\n| --- | --- | --- | --- | --- | --- |\n| 真实感 | Opus 5.5 | **+27.6** | **+27.8** | **+9.7** | 2.4 |\n| 真实感 | Astra | **+13.5** | **+11.1** | **+8.3** | 4.6 |\n| 真实感 | Sonnet 5.5 | **+29.2** | **+36.1** | +6.9 | 1.9 |\n| 真实感 | Haiku 5.5 | **+28.1** | **+37.5** | +2.8 | 2.2 |\n| 真实感 | Luna | **+35.4** | **+31.9** | **+22.2** | 2.6 |\n| 真实感 | Sol | **+17.2** | **+16.7** | +4.2 | 4.4 |\n| 真实感 | Terra | **+21.4** | **+15.3** | +8.3 | 2.8 |\n| 真实感 | Fable 5.1 | **+10.4** | +1.4 | +4.2 | 3.9 |\n| 半现实 | Opus 5.5 | +1.6 | $-$0.6 | +3.0 | 4.2 |\n| 半现实 | Astra | +0.8 | +0.0 | +1.2 | 2.6 |\n| 半现实 | Sonnet 5.5 | +3.6 | **$-$4.2** | **+11.3** | 2.6 |\n| 半现实 | Haiku 5.5 | +5.2 | **$-$5.4** | **+12.5** | 3.1 |\n| 半现实 | Luna | **+6.7** | **$-$5.4** | **+16.7** | 2.1 |\n| 半现实 | Sol | **+2.0** | +0.0 | **+3.0** | 2.7 |\n| 半现实 | Terra | **+1.6** | +0.0 | **+2.4** | 2.1 |\n| 半现实 | Fable 5.1 | **+4.4** | **+6.0** | +0.6 | 6.3 |\n| 可控 | Opus 5.5 | **+9.5** | **+11.3** | +3.8 | 4.2 |\n| 可控 | Astra | **+9.5** | **+12.8** | +2.3 | 2.6 |\n| 可控 | Sonnet 5.5 | +6.5 | $-$1.5 | **+10.5** | 3.1 |\n| 可控 | Haiku 5.5 | +1.0 | $-$6.8 | +9.0 | 3.6 |\n| 可控 | Luna | **+13.0** | +4.5 | **+15.0** | 2.4 |\n| 可控 | Sol | **+10.5** | +6.0 | **+11.3** | 2.7 |\n| 可控 | Terra | +6.5 | +1.5 | **+9.0** | 2.2 |\n| 可控 | Fable 5.1 | **+13.0** | +5.3 | **+15.0** | 5.9 |",
        "evidenceKeys": [
          "Table 10"
        ]
      },
      {
        "id": "robolivemem-b144",
        "sectionId": "A4",
        "kind": "table",
        "english": "Table 11: **Memory term with the commit check, $S_{\\textsf{V}}-S_{\\textsf{L}}$ in points on event and decoy seeds (realistic: the\n13 scenes where the check applies; controlled: the three swap tasks), with the bounds of its 95% paired bootstrap\ninterval over instances.**\n\n| Tier | Model | $\\Delta_{\\text{mem}}$ | lower | upper |\n| --- | --- | --- | --- | --- |\n| Realistic | Opus | 0.0 | 0.0 | 0.0 |\n|  | Astra | 1.8 | 0.0 | 5.4 |\n|  | Sol | 1.8 | 0.0 | 5.4 |\n|  | Terra | $-$1.8 | $-$7.1 | 3.6 |\n|  | Fable 5.1 | 3.6 | 0.0 | 8.9 |\n| Controlled swaps | Opus | 15.0 | 6.2 | 25.0 |\n|  | Astra | 18.8 | 11.3 | 27.5 |\n|  | Sonnet | 31.2 | 21.3 | 41.2 |\n|  | Haiku | 35.0 | 22.5 | 47.5 |\n|  | Luna | 40.0 | 28.7 | 52.5 |\n|  | Sol | 26.3 | 16.2 | 36.3 |\n|  | Terra | 26.2 | 17.5 | 36.3 |\n|  | Fable 5.1 | 57.5 | 46.2 | 68.8 |\n|  | Grok 4.7 | 12.5 | 1.2 | 23.8 |",
        "chinese": "表11：**提交前检查后的memory项。** $S_V-S_L$以百分点表示，基于event/decoy seed：真实感为检查适用13场景，可控为3个交换任务；同时给出按实例配对bootstrap95%区间的上下界。\n\n| 层级 | 模型 | $\\Delta_{\\text{mem}}$ | 下界 | 上界 |\n| --- | --- | --- | --- | --- |\n| 真实感 | Opus | 0.0 | 0.0 | 0.0 |\n|  | Astra | 1.8 | 0.0 | 5.4 |\n|  | Sol | 1.8 | 0.0 | 5.4 |\n|  | Terra | $-$1.8 | $-$7.1 | 3.6 |\n|  | Fable 5.1 | 3.6 | 0.0 | 8.9 |\n| 可控交换 | Opus | 15.0 | 6.2 | 25.0 |\n|  | Astra | 18.8 | 11.3 | 27.5 |\n|  | Sonnet | 31.2 | 21.3 | 41.2 |\n|  | Haiku | 35.0 | 22.5 | 47.5 |\n|  | Luna | 40.0 | 28.7 | 52.5 |\n|  | Sol | 26.3 | 16.2 | 36.3 |\n|  | Terra | 26.2 | 17.5 | 36.3 |\n|  | Fable 5.1 | 57.5 | 46.2 | 68.8 |\n|  | Grok 4.7 | 12.5 | 1.2 | 23.8 |",
        "evidenceKeys": [
          "Table 11"
        ]
      },
      {
        "id": "robolivemem-b145",
        "sectionId": "A4",
        "kind": "table",
        "english": "Table 12: **Update and write families per tier (hidden, event seeds). Success (%) under the paused clock\n(P) and the live clock (L). –: not run.**\n\n|  | Realistic | Realistic | Realistic | Realistic |  | Semi-realistic | Semi-realistic | Semi-realistic | Semi-realistic |  | Controlled | Controlled | Controlled | Controlled |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n|  | Update (LM-U) | Update (LM-U) | Write (LM-W) | Write (LM-W) |  | Update (LM-U) | Update (LM-U) | Write (LM-W) | Write (LM-W) |  | Update (LM-U) | Update (LM-U) | Write (LM-W) | Write (LM-W) |\n| Model | P | L | P | L |  | P | L | P | L |  | P | L | P | L |\n| Claude Opus 5.5 | 100 | 25 | 100 | 85 |  | 100 | 96 | 100 | 100 |  | 92 | 36 | 85 | 100 |\n| GPT-6 Astra | 91 | 75 | 100 | 90 |  | 100 | 100 | 100 | 100 |  | 90 | 33 | 54 | 77 |\n| Claude Sonnet 5.5 | 98 | 18 | 100 | 70 |  | 100 | 25 | 100 | 100 |  | 90 | 26 | 15 | 73 |\n| Claude Haiku 5.5 | 98 | 5 | 90 | 60 |  | 100 | 17 | 94 | 97 |  | 49 | 3 | 12 | 58 |\n| GPT-6 Luna | 95 | 2 | 95 | 20 |  | 100 | 21 | 100 | 100 |  | 74 | 5 | 4 | 27 |\n| GPT-6.1 Sol | 100 | 66 | 100 | 75 |  | 100 | 100 | 100 | 100 |  | 87 | 28 | 54 | 77 |\n| GPT-6.1 Terra | 100 | 50 | 100 | 70 |  | 100 | 88 | 100 | 97 |  | 85 | 33 | 27 | 73 |\n| Claude Fable 5.1 | 91 | 86 | 100 | 85 |  | 100 | 83 | 100 | 100 |  | 87 | 18 | 54 | 100 |\n| Gemini 4 Argon | 95 | 74 | 100 | 94 |  | 100 | 91 | 100 | 94 |  | 92 | 31 | 42 | 23 |\n| Gemini 4 Carbon | 93 | 66 | 95 | 90 |  | 100 | 29 | 100 | 78 |  | 100 | 0 | 96 | 15 |\n| Grok 4.7 | 95 | 23 | 100 | 60 |  | 100 | 12 | 97 | 100 |  | 69 | 10 | 46 | 46 |\n| Nova 2 Lite | 93 | 7 | 79 | 30 |  | 83 | 29 | 53 | 64 |  | 10 | 0 | 12 | 4 |\n| Kimi K2.5† | 91 | 0 | 90 | 30 |  | 100 | 17 | 75 | 78 |  | 26 | 5 | 19 | 15 |\n| Qwen3-VL-235B† | 98 | 2 | 100 | 25 |  | 100 | 8 | 44 | 44 |  | 22 | 3 | 12 | 15 |\n| Gemma 3 27B† | 98 | 0 | 65 | 5 |  | 92 | 25 | 42 | 28 |  | 33 | 8 | 4 | 8 |\n| Ministral 3 14B† | 72 | 5 | 85 | 30 |  | 58 | 25 | 64 | 42 |  | 10 | 3 | 19 | 8 |",
        "chinese": "表12：**各层更新与写入任务族**（隐藏event seed）。暂停P与实时L成功率（%），“—”表示未运行。\n\n|  | 真实感 | 真实感 | 真实感 | 真实感 |  | 半现实 | 半现实 | 半现实 | 半现实 |  | 可控 | 可控 | 可控 | 可控 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n|  | 更新（LM-U） | 更新（LM-U） | 写入（LM-W） | 写入（LM-W） |  | 更新（LM-U） | 更新（LM-U） | 写入（LM-W） | 写入（LM-W） |  | 更新（LM-U） | 更新（LM-U） | 写入（LM-W） | 写入（LM-W） |\n| 模型 | P | L | P | L |  | P | L | P | L |  | P | L | P | L |\n| Claude Opus 5.5 | 100 | 25 | 100 | 85 |  | 100 | 96 | 100 | 100 |  | 92 | 36 | 85 | 100 |\n| GPT-6 Astra | 91 | 75 | 100 | 90 |  | 100 | 100 | 100 | 100 |  | 90 | 33 | 54 | 77 |\n| Claude Sonnet 5.5 | 98 | 18 | 100 | 70 |  | 100 | 25 | 100 | 100 |  | 90 | 26 | 15 | 73 |\n| Claude Haiku 5.5 | 98 | 5 | 90 | 60 |  | 100 | 17 | 94 | 97 |  | 49 | 3 | 12 | 58 |\n| GPT-6 Luna | 95 | 2 | 95 | 20 |  | 100 | 21 | 100 | 100 |  | 74 | 5 | 4 | 27 |\n| GPT-6.1 Sol | 100 | 66 | 100 | 75 |  | 100 | 100 | 100 | 100 |  | 87 | 28 | 54 | 77 |\n| GPT-6.1 Terra | 100 | 50 | 100 | 70 |  | 100 | 88 | 100 | 97 |  | 85 | 33 | 27 | 73 |\n| Claude Fable 5.1 | 91 | 86 | 100 | 85 |  | 100 | 83 | 100 | 100 |  | 87 | 18 | 54 | 100 |\n| Gemini 4 Argon | 95 | 74 | 100 | 94 |  | 100 | 91 | 100 | 94 |  | 92 | 31 | 42 | 23 |\n| Gemini 4 Carbon | 93 | 66 | 95 | 90 |  | 100 | 29 | 100 | 78 |  | 100 | 0 | 96 | 15 |\n| Grok 4.7 | 95 | 23 | 100 | 60 |  | 100 | 12 | 97 | 100 |  | 69 | 10 | 46 | 46 |\n| Nova 2 Lite | 93 | 7 | 79 | 30 |  | 83 | 29 | 53 | 64 |  | 10 | 0 | 12 | 4 |\n| Kimi K2.5† | 91 | 0 | 90 | 30 |  | 100 | 17 | 75 | 78 |  | 26 | 5 | 19 | 15 |\n| Qwen3-VL-235B† | 98 | 2 | 100 | 25 |  | 100 | 8 | 44 | 44 |  | 22 | 3 | 12 | 15 |\n| Gemma 3 27B† | 98 | 0 | 65 | 5 |  | 92 | 25 | 42 | 28 |  | 33 | 8 | 4 | 8 |\n| Ministral 3 14B† | 72 | 5 | 85 | 30 |  | 58 | 25 | 64 | 42 |  | 10 | 3 | 19 | 8 |",
        "evidenceKeys": [
          "Table 12"
        ]
      },
      {
        "id": "robolivemem-b146",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "**Live drop and its two terms.**   Table 10 gives the live drop of the eight Claude and GPT models with\nits execution and memory terms, Fig. 10 their 95% intervals, and Tab. 11 the memory term with\nthe commit check.",
        "chinese": "**实时下降及其两项。** 表10给出8个Claude/GPT模型的实时下降及执行、记忆项，图10给出95%区间，表11给出加入提交前检查后的memory项。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b147",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "**Memory classes.**   Figure 7 groups the families by memory class: updates (U) lose the most on the realistic and\ncontrolled tiers.\nTable 12 shows the update drop on every tier, including Opus and Astra on the controlled swaps (92% and\n90% paused, 36% and 33% live). The controlled write tasks illustrate why we read LM-W through the twin: paused, an agent\nthat acts at once never lets the highlight or reveal appear (Sonnet 15%), while live it often does (73%).",
        "chinese": "**记忆类别。** 图7按类别分组任务族：更新U在真实感和可控层损失最大。表12展示每层的更新下降，包括可控交换中Opus/Astra从暂停92%/90%降至实时36%/33%。可控写入任务说明为何通过孪生解释LM-W：暂停时立即动作的Agent可能永远不让高亮/揭示发生，Sonnet只有15%；实时却经常等到了，达到73%。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b148",
        "sectionId": "A4",
        "kind": "table",
        "english": "Table 13: **Offline probe on failed live episodes (hidden, event and decoy seeds). Right: given the same frames\nwithout time pressure, the model answers the decisive question correctly. Stale: of those, episodes decided before\nthe change was complete.**\n\n|  | Realistic | Realistic | Realistic | Realistic |  | Controlled | Controlled | Controlled | Controlled |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Model | fails | right | % | stale |  | fails | right | % | stale |\n| Opus 5.5 | 50 | 38 | 76 | 37 |  | 30 | 29 | 97 | 24 |\n| Astra | 29 | 16 | 55 | 13 |  | 37 | 30 | 81 | 24 |\n| Sonnet 5.5 | 56 | 50 | 89 | 50 |  | 43 | 26 | 60 | 21 |\n| Haiku 5.5 | 57 | 46 | 81 | 46 |  | 66 | 28 | 42 | 22 |\n| Luna | 69 | 30 | 43 | 23 |  | 80 | 32 | 40 | 21 |",
        "chinese": "表13：**失败实时episode的离线probe**（隐藏event/decoy）。Right表示没有时间压力、使用相同帧时正确回答决定性问题；Stale表示这些答对题中在变化结束前就决定的episode。\n\n|  | 真实感 | 真实感 | 真实感 | 真实感 |  | 可控 | 可控 | 可控 | 可控 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 模型 | 失败数 | 答对数 | % | 过时 |  | 失败数 | 答对数 | % | 过时 |\n| Opus 5.5 | 50 | 38 | 76 | 37 |  | 30 | 29 | 97 | 24 |\n| Astra | 29 | 16 | 55 | 13 |  | 37 | 30 | 81 | 24 |\n| Sonnet 5.5 | 56 | 50 | 89 | 50 |  | 43 | 26 | 60 | 21 |\n| Haiku 5.5 | 57 | 46 | 81 | 46 |  | 66 | 28 | 42 | 22 |\n| Luna | 69 | 30 | 43 | 23 |  | 80 | 32 | 40 | 21 |",
        "evidenceKeys": [
          "Table 13"
        ]
      },
      {
        "id": "robolivemem-b149",
        "sectionId": "A4",
        "kind": "table",
        "english": "Table 14: **Decision timing, all tiers (hidden live, event and decoy seeds): share (%) of stale decisions and success\n(%) of stale (s) and fresh (f) decisions.**\n\n|  | Realistic | Realistic | Realistic | Semi | Semi | Semi | Controlled | Controlled | Controlled |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Model | stale | succ. s | succ. f | stale | succ. s | succ. f | stale | succ. s | succ. f |\n| Opus | 61 | 41 | 88 | 12 | 100 | 93 | 37 | 49 | 94 |\n| Astra | 51 | 57 | 95 | 13 | 100 | 98 | 43 | 47 | 91 |\n| Sonnet | 78 | 43 | 96 | 13 | 100 | 80 | 51 | 53 | 83 |\n| Haiku | 80 | 46 | 79 | 3 | 100 | 81 | 55 | 32 | 73 |\n| Luna | 69 | 38 | 49 | 12 | 86 | 69 | 59 | 31 | 47 |",
        "chinese": "表14：**三个层级的决策时机**（隐藏实时event/decoy）。给出过时决策比例（%），以及过时s和新鲜f决策各自成功率（%）。\n\n|  | 真实感 | 真实感 | 真实感 | 半现实 | 半现实 | 半现实 | 可控 | 可控 | 可控 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 模型 | 过时 | 过时成功率 | 新鲜成功率 | 过时 | 过时成功率 | 新鲜成功率 | 过时 | 过时成功率 | 新鲜成功率 |\n| Opus | 61 | 41 | 88 | 12 | 100 | 93 | 37 | 49 | 94 |\n| Astra | 51 | 57 | 95 | 13 | 100 | 98 | 43 | 47 | 91 |\n| Sonnet | 78 | 43 | 96 | 13 | 100 | 80 | 51 | 53 | 83 |\n| Haiku | 80 | 46 | 79 | 3 | 100 | 81 | 55 | 32 | 73 |\n| Luna | 69 | 38 | 49 | 12 | 86 | 69 | 59 | 31 | 47 |",
        "evidenceKeys": [
          "Table 14"
        ]
      },
      {
        "id": "robolivemem-b150",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "On the semi-realistic tier few decisions are stale (Tab. 14), and the smaller models’ failures are fresh decisions: they had the\nfinished change in their frames and did not use it, which matches the probe (Tab. 13) and the memory term of\nFig. 5.",
        "chinese": "半现实层很少出现过时决策（表14），较小模型的失败是新鲜决策：它们拥有变化完成后的帧，却没有使用，这与probe（表13）及图5的memory项一致。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b151",
        "sectionId": "A4",
        "kind": "figure-caption",
        "english": "Figure 8: **Failure taxonomy of live hidden episodes (all seeds), five frontier models. Stale: decided before the\nchange was complete. Not integrated and misread: fresh decision with the probe right and wrong. Phantom: failure on a\nnull seed. Stale commitment dominates the realistic and controlled tiers.**",
        "chinese": "图8：**实时隐藏episode的失败分类**（全部seed），5个前沿模型。Stale：变化未结束就决定；Not integrated与misread：新鲜决策中probe分别答对和答错；Phantom：null seed上的失败。过时提交主导真实感与可控层。",
        "evidenceKeys": [
          "Fig. 8"
        ],
        "imageSrc": "/papers/robolivemem/figure-8.svg",
        "imageAlt": "图8：**实时隐藏episode的失败分类**（全部seed），5个前沿模型。Stale：变化未结束就决定；Not integrated与misread：新鲜决策中probe分别答对和答错；Phantom：null seed上的失败。过时提交主导真实感与可控层。"
      },
      {
        "id": "robolivemem-b152",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "**Failure modes.**   Figure 8 combines timing and probe into a taxonomy. Stale commitment dominates the\nrealistic and controlled tiers for every model. On the kitchen tier failures are fresh. Sonnet saw the finished change\n(probe right in 21 of 22 failures, none stale) and still acted on the old memory, a failure to *integrate* the\nupdate, while Haiku and Luna *misread* it (probe wrong). Phantom changes, failures on no-change seeds, are rare on\nthe realistic tier (at most 5 of 64 null seeds) and more frequent on the controlled tier.",
        "chinese": "**失败类型。** 图8结合时序与probe进行分类。对每个模型，过时提交都主导真实感与可控层。厨房层的失败是新鲜决策。Sonnet看到了已完成的变化，22次失败中probe答对21次、无过时，却仍依旧记忆行动，这是未能*整合*更新；Haiku和Luna则*误读*变化，probe答错。虚构变化，即无变化seed上的失败，在真实感层罕见，64个null最多5次；在可控层更多。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b153",
        "sectionId": "A4",
        "kind": "figure-caption",
        "english": "Figure 9: **Per-scene live success on the realistic tier (hidden, event seeds; successes of 4). Paused, every\ncell is 3/4 or 4/4 except Astra on Rotary reject (1/4). W: write scenes; the others are updates.**",
        "chinese": "图9：**真实感层逐场景实时成功率**（隐藏event seed，4次中的成功数）。暂停时除了Astra在Rotary reject为1/4，其余格子都是3/4或4/4。W表示写入场景，其余是更新。",
        "evidenceKeys": [
          "Fig. 9"
        ],
        "imageSrc": "/papers/robolivemem/figure-9.png",
        "imageAlt": "图9：**真实感层逐场景实时成功率**（隐藏event seed，4次中的成功数）。暂停时除了Astra在Rotary reject为1/4，其余格子都是3/4或4/4。W表示写入场景，其余是更新。"
      },
      {
        "id": "robolivemem-b154",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "**Per scene.**   Figure 9 shows that the update scenes separate the models most: Astra solves 10 of the 11\nupdate scenes at least half of the time live, Opus and Sonnet 3, Haiku and Luna none. Parcel locker, where a courier\nrobot puts the parcel into one of six identical lockers and closes the door, defeats every model live.",
        "chinese": "**逐场景。** 图9显示更新场景最能区分模型：11个更新场景中，Astra在10个实时成功至少一半，Opus/Sonnet各3个，Haiku/Luna没有。Parcel locker中配送机器人把包裹放入6个相同柜子之一并关门，所有模型实时都失败。",
        "evidenceKeys": []
      },
      {
        "id": "robolivemem-b155",
        "sectionId": "A4",
        "kind": "figure-caption",
        "english": "Figure 10: **95% paired bootstrap intervals of Tab. 10 over instances (2,000 resamples), in\npoints. Bar: the interval; tick: the estimate. Gray: the interval includes zero.**",
        "chinese": "图10：**表10的按实例配对bootstrap95%区间**，2000次重采样，单位百分点。线段表示区间、短刻线表示估计值；灰色表示区间包含零。",
        "evidenceKeys": [
          "Fig. 10"
        ],
        "imageSrc": "/papers/robolivemem/figure-10.svg",
        "imageAlt": "图10：**表10的按实例配对bootstrap95%区间**，2000次重采样，单位百分点。线段表示区间、短刻线表示估计值；灰色表示区间包含零。"
      },
      {
        "id": "robolivemem-b156",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "**Data integrity.**   Every number comes from a completed episode; nothing is estimated or imputed. Attempts that\nended because a model service refused requests for usage limits (25 on the realistic tier) were rerun with the same\nseed and excluded. Before the main run we fixed a renderer lag that could hide the last discrete change from the head\ncamera and moved two marks that occluded the decisive object; all affected episodes were discarded and rerun. The\nvisible twins of the two controlled cue tasks first carried a sentence explaining their tags; their minimal-harness runs\nwere repeated without it and only those are reported. Their commit-harness runs keep the sentence, which is why\nTab. 5 reports the controlled commit check on the three swap tasks only.",
        "chinese": "**数据完整性。** 每个数字均来自已完成episode，不估计或补填任何结果。模型服务因配额拒绝请求而结束的尝试，在真实感层有25次，均按同seed重跑并排除失败尝试。主实验前，我们修复了可能使头部相机漏掉最后离散变化的渲染滞后，并移动了两个遮住决定性对象的标记；所有受影响episode都废弃重跑。两个可控提示任务的可见孪生最初有解释标签的句子，其minimal-harness运行在去掉该句后重跑，报告仅采用这些结果。它们的commit-harness运行仍保留该句，因此表5的可控提交前检查只报告三个交换任务。",
        "evidenceKeys": []
      }
    ]
  }
];
