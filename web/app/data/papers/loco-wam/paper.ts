import type { PaperSection } from "../../../lib/content";

export const paperSections: PaperSection[] = [
  {
    "id": "frontmatter",
    "titleEn": "LoCo-WAM: Test-Time Training as Long Context for World-Action Models",
    "titleZh": "LoCo-WAM：将测试时训练用作世界—动作模型的长上下文",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b001",
        "sectionId": "frontmatter",
        "kind": "heading",
        "label": "frontmatter",
        "english": "LoCo-WAM: Test-Time Training as Long Context for World-Action Models",
        "chinese": "LoCo-WAM：将测试时训练用作世界—动作模型的长上下文",
        "evidenceKeys": [
          "loco-wam-b001",
          "frontmatter"
        ]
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
        "id": "loco-wam-b002",
        "sectionId": "abstract1",
        "kind": "heading",
        "label": "abstract1",
        "english": "Abstract",
        "chinese": "摘要",
        "evidenceKeys": [
          "loco-wam-b002",
          "abstract1"
        ]
      },
      {
        "id": "loco-wam-b003",
        "sectionId": "abstract1",
        "kind": "paragraph",
        "label": "abstract1.1",
        "english": "World-action models guide robot actions by predicting what happens next, but typically condition on a short observation history.\nExtending this history increases computation at every decision and can require a separately trained model.\nWe introduce LoCo-WAM, which learns from the outcomes of its actions through test-time training while keeping the same short history length.\nIt uses newly observed frames to update a low-rank adapter in the video expert, whose adapted predictions guide subsequent actions.\nThe updates accumulate within each episode and are reset between episodes, allowing past observations to influence decisions after they leave the input window.\nLoCo-WAM thus learns from a longer stream of experience without expert action labels, additional data or meta-training.\nExperiments on two world-action models show improved task success across four simulation benchmarks.\nOn RoboCasa GR-1, a model with 2.4 s of history matches one trained with 9.6 s, while a model with 4.8 s exceeds it by 4.8 percentage points.\nOur analysis shows that the updates improve prediction of upcoming frames, affect the action mainly through adaptation of the imagined future, and have an increasing effect on actions as the episode unfolds.",
        "chinese": "世界—动作模型通过预测接下来会发生什么来指导机器人动作，但通常只以较短的观察历史为条件。延长历史会增加每次决策的计算量，还可能需要单独训练一个模型。我们提出 LoCo-WAM：它通过测试时训练，从自身动作的实际结果中学习，同时保持原有的短历史长度。它利用新观测到的视频帧更新视频专家中的低秩适配器，适配后的预测再指导后续动作。更新在每个回合内累积，并在回合之间重置，使过去的观察即使离开输入窗口，仍能影响决策。因此，LoCo-WAM 能够从更长的经验流中学习，无需专家动作标签、额外数据或元训练。在两个世界—动作模型上的实验表明，该方法在四个仿真基准上均提高了任务成功率。在 RoboCasa GR-1 上，使用 2.4 秒历史的模型达到使用 9.6 秒历史训练的模型的水平，而使用 4.8 秒历史的模型比后者高 4.8 个百分点。分析表明，更新改善了对后续视频帧的预测，主要通过改变想象未来来影响动作，而且对动作的影响会随回合推进而增强。",
        "evidenceKeys": [
          "loco-wam-b003",
          "abstract1.1"
        ]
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
        "id": "loco-wam-b004",
        "sectionId": "S1",
        "kind": "heading",
        "label": "S1",
        "english": "1 Introduction",
        "chinese": "1 引言",
        "evidenceKeys": [
          "loco-wam-b004",
          "S1",
          "§1",
          "Section 1"
        ]
      },
      {
        "id": "loco-wam-b005",
        "sectionId": "S1",
        "kind": "figure-caption",
        "label": "S1.F1",
        "english": "Figure 1: **Test-time training as long context. Success rate of Long-WAM on RoboCasa GR-1 for each history length, without and with LoCo-WAM. With LoCo-WAM, a model with 2.4 s of history matches the base model with 9.6 s, and a model with 4.8 s of history exceeds it.**",
        "chinese": "图 1：将测试时训练用作长上下文。图中给出 Long-WAM 在 RoboCasa GR-1 上不同历史长度下，使用与不使用 LoCo-WAM 的成功率。使用 LoCo-WAM 后，2.4 秒历史模型达到 9.6 秒历史基础模型的水平，4.8 秒历史模型则超过后者。",
        "evidenceKeys": [
          "loco-wam-b005",
          "S1.F1",
          "Figure 1",
          "图 1"
        ],
        "imageSrc": "/papers/loco-wam/assets/fig1.svg",
        "imageAlt": "LoCo-WAM 原文 S1.F1"
      },
      {
        "id": "loco-wam-b006",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p1.1",
        "english": "Human behavior combines knowledge acquired over time with rapid learning from new experience, as described by complementary learning systems theory [35].\nIn motor control, discrepancies between predicted and observed sensory outcomes can drive adaptation during action [43].\nThese findings motivate learning during robot execution, where the outcomes of actions provide feedback for the predictions that guide subsequent behavior [37].",
        "chinese": "互补学习系统理论指出，人类行为结合了长期积累的知识和从新经验中快速学习的能力 [35]。在运动控制中，预测与实际观察到的感官结果之间的差异，可以驱动行动中的适应 [43]。这些发现启发了机器人执行过程中的学习：动作结果为那些指导后续行为的预测提供反馈 [37]。",
        "evidenceKeys": [
          "loco-wam-b006",
          "S1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b007",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p2.1",
        "english": "World-action models [13, 31, 24, 30, 21] provide a natural setting for such learning.\nThey predict future frames together with actions, drawing on video pretraining to learn how scenes evolve.\nIn the models we study, the imagined future guides action generation.\nAfter the robot acts, the observed frames provide targets for the model’s own video loss.\nAs interactions within a task share objects, surroundings and dynamics, learning from these frames may improve predictions of what happens next.\nThe updated predictions can then guide subsequent actions.",
        "chinese": "世界—动作模型 [13,31,24,30,21] 为这种学习提供了自然场景。它们同时预测未来帧和动作，借助视频预训练学习场景如何演变。在我们研究的模型中，想象未来指导动作生成。机器人行动后，实际观察到的视频帧就成为模型自身视频损失的目标。同一任务中的交互共享物体、周围环境和动力学，因此从这些帧中学习可能改善对后续变化的预测。更新后的预测又能指导接下来的动作。",
        "evidenceKeys": [
          "loco-wam-b007",
          "S1.p2.1"
        ]
      },
      {
        "id": "loco-wam-b008",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p3.1",
        "english": "This learning allows experience to influence behavior beyond a fixed observation window.\nMost world-action models condition on a short history, which limits the past observations available at each decision.\nExtending the history [21, 30] increases computation and can require a separately trained model.\nSelecting or compressing the history requires components that are trained together with the policy [49, 54, 46].\nUpdating the model on the observed frames provides another way to use the past observations.\nThese updates are a form of test-time training, a family of methods that update a model on each test input with a self-supervised loss [40], which has been extended to language and video generation models [50, 17, 42, 41, 12].",
        "chinese": "这种学习使经验能够在固定观察窗口之外继续影响行为。多数世界—动作模型以较短的历史为条件，限制了每次决策能够利用的过去观察。延长历史 [21,30] 会增加计算，并可能需要单独训练模型。选择或压缩历史，则需要与策略共同训练的组件 [49,54,46]。利用实际观察帧更新模型，提供了另一种使用过去观察的方式。这些更新属于测试时训练：这类方法在每个测试输入上通过自监督损失更新模型 [40]，并已被扩展到语言和视频生成模型 [50,17,42,41,12]。",
        "evidenceKeys": [
          "loco-wam-b008",
          "S1.p3.1"
        ]
      },
      {
        "id": "loco-wam-b009",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p4.1",
        "english": "We introduce LoCo-WAM, a test-time training method for world-action models, which trains the video expert during execution with its video loss on the observed frames.\nAt every decision, LoCo-WAM takes one gradient step on a low-rank adapter [18] of the video expert to predict the most recently observed frames from the history that preceded them.\nIt keeps the action expert unchanged and resets the adapter at the start of every episode.\nSince the adapter accumulates these updates over the episode, the video expert is trained on frames that have already left its history.\nThe action expert then generates the next action from the imagined future and the features of the adapted video expert.\nLoCo-WAM thereby requires no labels, rewards, additional data, new layers or meta-training, keeps the history length of the model, and can run its update while the robot executes the current action chunk.",
        "chinese": "我们提出 LoCo-WAM，一种面向世界—动作模型的测试时训练方法，在执行过程中利用已观察帧上的视频损失训练视频专家。每次决策时，LoCo-WAM 都对视频专家的低秩适配器 [18] 做一步梯度更新，学习根据此前历史预测最近观察到的视频帧。它保持动作专家不变，并在每个回合开始时重置适配器。适配器在回合中不断累积更新，因此视频专家能够从已经离开其历史窗口的帧中学习。动作专家随后根据适配后视频专家的想象未来和特征生成下一动作。因此，LoCo-WAM 不需要标签、奖励、额外数据、新增层或元训练，保持原模型的历史长度，并且可以在机器人执行当前动作块时并行完成更新。",
        "evidenceKeys": [
          "loco-wam-b009",
          "S1.p4.1"
        ]
      },
      {
        "id": "loco-wam-b010",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p5.1",
        "english": "We evaluate LoCo-WAM on two world-action models, Long-WAM [21] and LingBot-VA [30], and four simulation benchmarks: RoboCasa GR-1 [4], RoboCasa365 [36], LIBERO-Mem [11] and RoboTwin 2.0 [8].\nLoCo-WAM improves the base model on all four benchmarks.\nOn RoboCasa GR-1, Long-WAM with 2.4 s of history reaches 73.6% with LoCo-WAM, on par with the base model trained with 9.6 s of history, at 0.76 s per decision compared with 0.67 s and without training a separate model.\nWith 4.8 s of history, it reaches 78.3%, 4.8 points above the 9.6 s model (Fig. 1).\nOn LIBERO-Mem, LingBot-VA with an 8-chunk history matches its default 30-chunk history.\nOn both benchmarks, LoCo-WAM also outperforms test-time methods for robot policies, including AdaWorldPolicy [55], which adapts the world model across the episodes of a task, and RoboTTT [23], which meta-trains fast-weight layers.",
        "chinese": "我们在 Long-WAM [21] 与 LingBot-VA [30] 两个世界—动作模型，以及 RoboCasa GR-1 [4]、RoboCasa365 [36]、LIBERO-Mem [11] 和 RoboTwin 2.0 [8] 四个仿真基准上评估 LoCo-WAM。LoCo-WAM 在全部四个基准上都改善了基础模型。在 RoboCasa GR-1 上，2.4 秒历史的 Long-WAM 加入 LoCo-WAM 后达到 73.6%，与使用 9.6 秒历史训练的基础模型相当；每次决策耗时为 0.76 秒，对比后者 0.67 秒，而且不需要另行训练模型。使用 4.8 秒历史时，成功率达到 78.3%，比 9.6 秒模型高 4.8 个百分点（图 1）。在 LIBERO-Mem 上，8 个动作块历史的 LingBot-VA 达到其默认 30 块历史的水平。在这两个基准上，LoCo-WAM 也超过已有机器人策略测试时方法，包括跨同一任务的多个回合适配世界模型的 AdaWorldPolicy [55]，以及对快权重层进行元训练的 RoboTTT [23]。",
        "evidenceKeys": [
          "loco-wam-b010",
          "S1.p5.1"
        ]
      },
      {
        "id": "loco-wam-b011",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p6.1",
        "english": "Our analysis on RoboCasa GR-1 examines what an update of the video expert learns from the observed frames, how it reaches the action, and how its effect develops over the episode.\nThe update improves the prediction of upcoming frames before they are used for training, with larger reductions in video loss for shorter histories.\nUsing the model’s own predictions as targets in place of the observed frames removes the gain in success rate.\nThe update affects the action mainly through the imagined future, since applying it only when the video expert predicts this future recovers most of the gain.\nWe further show that updating only the video expert performs better than also updating the action expert with the action loss.\nOver the episode, the change of the action accumulates, and stopping the updates early removes most of the gain.",
        "chinese": "我们在 RoboCasa GR-1 上分析视频专家的更新从观察帧中学到了什么、如何作用于动作，以及其影响如何在回合中演变。更新改善了尚未用于训练的后续帧的预测，而且较短历史下的视频损失降幅更大。若用模型自己的预测替代真实观察帧作为目标，成功率增益就会消失。更新主要通过想象未来影响动作，因为仅在视频专家预测未来时应用更新，就能恢复大部分增益。我们还表明，只更新视频专家优于同时用动作损失更新动作专家。随着回合推进，动作变化不断累积，而提前停止更新会使大部分增益消失。",
        "evidenceKeys": [
          "loco-wam-b011",
          "S1.p6.1"
        ]
      },
      {
        "id": "loco-wam-b012",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.p7.1",
        "english": "In summary, our contributions are:",
        "chinese": "总之，我们的贡献如下：",
        "evidenceKeys": [
          "loco-wam-b012",
          "S1.p7.1"
        ]
      },
      {
        "id": "loco-wam-b013",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.I1.i1.p1.1",
        "english": "We introduce LoCo-WAM, test-time training as long context for world-action models: the video expert is trained during execution with its video loss on the observed frames, without labels, additional data or meta-training.",
        "chinese": "我们提出 LoCo-WAM，将测试时训练用作世界—动作模型的长上下文：视频专家在执行过程中用实际观察帧上的自身视频损失训练，不需要标签、额外数据或元训练。",
        "evidenceKeys": [
          "loco-wam-b013",
          "S1.I1.i1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b014",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.I1.i2.p1.1",
        "english": "On two world-action models and four simulation benchmarks, LoCo-WAM improves the base model on all four benchmarks, enables a model with a short history to match or exceed the base model with a longer history, and outperforms prior test-time methods for robot policies.",
        "chinese": "在两个世界—动作模型和四个仿真基准上，LoCo-WAM 全部改善了基础模型，使短历史模型能够达到或超过长历史基础模型，并超过已有机器人策略测试时方法。",
        "evidenceKeys": [
          "loco-wam-b014",
          "S1.I1.i2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b015",
        "sectionId": "S1",
        "kind": "paragraph",
        "label": "S1.I1.i3.p1.1",
        "english": "We analyze how the update of the video expert reaches the action: it improves the prediction of upcoming frames from the observed frames, affects the action mainly through the imagined future, and the change of the action it causes accumulates over the episode.",
        "chinese": "我们分析视频专家更新如何作用于动作：它从观察帧中学习以改善后续帧预测，主要通过想象未来影响动作，而且由此产生的动作变化随回合不断累积。",
        "evidenceKeys": [
          "loco-wam-b015",
          "S1.I1.i3.p1.1"
        ]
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
        "id": "loco-wam-b016",
        "sectionId": "S2",
        "kind": "heading",
        "label": "S2",
        "english": "2 Related Work",
        "chinese": "2 相关工作",
        "evidenceKeys": [
          "loco-wam-b016",
          "S2",
          "§2",
          "Section 2"
        ]
      },
      {
        "id": "loco-wam-b017",
        "sectionId": "S2",
        "kind": "heading",
        "label": "S2.SS0.SSS0.Px1",
        "english": "World-action models.",
        "chinese": "世界—动作模型。",
        "evidenceKeys": [
          "loco-wam-b017",
          "S2.SS0.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b018",
        "sectionId": "S2",
        "kind": "paragraph",
        "label": "S2.SS0.SSS0.Px1.p1.1",
        "english": "World-action models predict future frames together with actions, which enables them to benefit from large-scale video pretraining and to use the predicted future to choose actions [13, 27, 26, 37, 9].\nExamples include UniPi [13], GR-1 [52], VPP [19], UVA [31], UWM [62], Cosmos Policy [24], OpenWAM [51], Fast-WAM [56] and LingBot-VA [30], many of which pair a pretrained video model that predicts the future frames with an action model that generates the actions from this prediction.",
        "chinese": "世界—动作模型同时预测未来帧与动作，使其能受益于大规模视频预训练，并利用预测未来来选择动作 [13,27,26,37,9]。代表工作包括 UniPi [13]、GR-1 [52]、VPP [19]、UVA [31]、UWM [62]、Cosmos Policy [24]、OpenWAM [51]、Fast-WAM [56] 和 LingBot-VA [30]；其中许多模型将预测未来帧的预训练视频模型，与根据该预测生成动作的动作模型配对。",
        "evidenceKeys": [
          "loco-wam-b018",
          "S2.SS0.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b019",
        "sectionId": "S2",
        "kind": "paragraph",
        "label": "S2.SS0.SSS0.Px1.p2.1",
        "english": "Many manipulation tasks are long-horizon, and the information needed to act, such as which steps have already been completed, is often no longer visible in the current observation, so a policy has to rely on its history.\nMost world-action models, however, condition on a single frame or a short history.\nSome methods train the model with longer histories, with a separate model for each history length in Long-WAM [21] and with long video-action sequences in LingBot-VA [30].\nOthers select or compress the history, with a downsampled history stream in HiLo-WAM [49], anchor frames and gist tokens in MemoryWAM [54], event memory banks in DiM-WAM [46], and the first observation next to the recent history in ReCAP [53].\nLoCo-WAM keeps the short-history model and trains it at test time on the observed frames, which enables it to reach the performance of a longer history.",
        "chinese": "很多操作任务具有长时程性质，行动所需信息——例如哪些步骤已经完成——常常不再出现在当前观察中，因此策略必须依赖历史。然而，多数世界—动作模型只使用单帧或较短历史作为条件。有些方法用更长历史训练模型，例如 Long-WAM [21] 为不同历史长度分别训练模型，LingBot-VA [30] 则使用长视频—动作序列。另一些方法选择或压缩历史，例如 HiLo-WAM [49] 的降采样历史流、MemoryWAM [54] 的锚点帧与 gist token、DiM-WAM [46] 的事件记忆库，以及 ReCAP [53] 在近期历史旁保留第一帧。LoCo-WAM 保留短历史模型，在测试时用观察帧训练它，使其达到更长历史的性能。",
        "evidenceKeys": [
          "loco-wam-b019",
          "S2.SS0.SSS0.Px1.p2.1"
        ]
      },
      {
        "id": "loco-wam-b020",
        "sectionId": "S2",
        "kind": "heading",
        "label": "S2.SS0.SSS0.Px2",
        "english": "Test-time training.",
        "chinese": "测试时训练。",
        "evidenceKeys": [
          "loco-wam-b020",
          "S2.SS0.SSS0.Px2"
        ]
      },
      {
        "id": "loco-wam-b021",
        "sectionId": "S2",
        "kind": "paragraph",
        "label": "S2.SS0.SSS0.Px2.p1.1",
        "english": "Test-time training updates a model on each test input with a self-supervised loss and was introduced to handle distribution shift [40, 45, 15, 47].\nFor long context, dynamic evaluation [28], Temp-LoRA [50], TTT-E2E [42] and SlowFast-VGen [17] update the weights of the model, or a temporary LoRA, on the context during inference, and TTT layers [41], Titans [2], LaCT [59] and One-Minute Video Generation [12] build such updates into the architecture as fast-weight layers.\nLoCo-WAM belongs to the first group and trains a low-rank adapter of a world-action model with its own video loss.\nIn a world-action model, the self-supervised task, video prediction, shares the video expert with the main task, the prediction of the action.",
        "chinese": "测试时训练使用自监督损失在每个测试输入上更新模型，最初用于应对分布偏移 [40,45,15,47]。在长上下文方面，dynamic evaluation [28]、Temp-LoRA [50]、TTT-E2E [42] 和 SlowFast-VGen [17] 在推理时基于上下文更新模型权重或临时 LoRA；TTT layers [41]、Titans [2]、LaCT [59] 和 One-Minute Video Generation [12] 则把这种更新作为快权重层纳入架构。LoCo-WAM 属于第一类，用世界—动作模型自身的视频损失训练其低秩适配器。在世界—动作模型中，自监督任务即视频预测，与主任务即动作预测共享视频专家。",
        "evidenceKeys": [
          "loco-wam-b021",
          "S2.SS0.SSS0.Px2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b022",
        "sectionId": "S2",
        "kind": "paragraph",
        "label": "S2.SS0.SSS0.Px2.p2.1",
        "english": "In robotics, PAD [16] adapts a visuomotor policy during deployment with a self-supervised loss.\nAdaWorldPolicy [55], WorldAgen [44] and T3VF [38] adapt a world model with its prediction loss, mainly to handle distribution shift, and SALT [29] adapts the action side under visual disruptions.\nRoboTTT [23] and WAM-TTT [14] meta-train fast-weight layers, to extend the context of a policy and to learn from human videos, respectively.\nTest-time reinforcement learning [1, 32] updates a policy with a reward signal.\nLoCo-WAM updates the video expert with its own video loss on the observed frames and resets the adapter after every episode, without meta-training or rewards.",
        "chinese": "在机器人领域，PAD [16] 通过自监督损失在部署时适配视觉运动策略。AdaWorldPolicy [55]、WorldAgen [44] 与 T3VF [38] 用预测损失适配世界模型，主要应对分布偏移；SALT [29] 则在视觉扰动下适配动作侧。RoboTTT [23] 和 WAM-TTT [14] 对快权重层进行元训练，分别用于延长策略上下文及从人类视频学习。测试时强化学习 [1,32] 用奖励信号更新策略。LoCo-WAM 用实际观察帧上的自身视频损失更新视频专家，每回合后重置适配器，不需要元训练或奖励。",
        "evidenceKeys": [
          "loco-wam-b022",
          "S2.SS0.SSS0.Px2.p2.1"
        ]
      }
    ]
  },
  {
    "id": "S3",
    "titleEn": "3 Method",
    "titleZh": "3 方法",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b023",
        "sectionId": "S3",
        "kind": "heading",
        "label": "S3",
        "english": "3 Method",
        "chinese": "3 方法",
        "evidenceKeys": [
          "loco-wam-b023",
          "S3",
          "§3",
          "Section 3"
        ]
      },
      {
        "id": "loco-wam-b024",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.p1.1",
        "english": "This section presents LoCo-WAM.\nWe first describe how a world-action model acts from a fixed history (Sec. 3.1).\nWe then introduce LoCo-WAM, which trains a world-action model at test time on the current episode with its pretraining losses (Sec. 3.2).\nFinally, we describe the setting used in our experiments, which updates only the video expert, and how the update reaches the action (Sec. 3.3).",
        "chinese": "本节介绍 LoCo-WAM。首先介绍世界—动作模型如何依据固定历史行动（§3.1）。随后介绍 LoCo-WAM，它在测试时利用当前回合和预训练损失训练世界—动作模型（§3.2）。最后说明实验采用的仅更新视频专家的设置，以及这种更新如何作用于动作（§3.3）。",
        "evidenceKeys": [
          "loco-wam-b024",
          "S3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b025",
        "sectionId": "S3",
        "kind": "heading",
        "label": "S3.SS1",
        "english": "3.1 World-action models with a fixed history",
        "chinese": "3.1 使用固定历史的世界—动作模型",
        "evidenceKeys": [
          "loco-wam-b025",
          "S3.SS1",
          "§3.1",
          "Section 3.1"
        ]
      },
      {
        "id": "loco-wam-b026",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS1.p1.1",
        "english": "A world-action model consists of a video expert with parameters $\\Phi_{v}$ and an action expert with parameters $\\Phi_{a}$.\nAt decision $t$, it receives the recent observation history $H_{t}$ of a fixed length $P$, together with the language instruction and the proprioceptive state.\nThe video expert first predicts the latents of the upcoming frames from the history, independently of the action tokens of the current chunk, and the action expert then samples the next action chunk conditioned on the history and this prediction:",
        "chinese": "世界—动作模型由参数为 $\\Phi_v$ 的视频专家和参数为 $\\Phi_a$ 的动作专家组成。在决策 $t$ 时，它接收长度固定为 $P$ 的近期观察历史 $H_t$，以及语言指令和本体状态。视频专家先根据历史预测即将到来的视频帧潜变量，这一步独立于当前块的动作 token；动作专家再以历史和该预测为条件，采样下一动作块：",
        "evidenceKeys": [
          "loco-wam-b026",
          "S3.SS1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b027",
        "sectionId": "S3",
        "kind": "equation",
        "label": "S3.EGx1",
        "english": "$$\n\\begin{aligned}\n\\hat z_t&=\\operatorname{Rollout}_{\\Phi_v}(\\epsilon^v\\mid H_t),\\\\\na_t&=\\operatorname{Denoise}_{\\Phi_a}(\\epsilon^a\\mid H_t,\\hat z_t;\\Phi_v).\n\\end{aligned}\n$$\n(1), (2)",
        "chinese": "$$\n\\begin{aligned}\n\\hat z_t&=\\operatorname{Rollout}_{\\Phi_v}(\\epsilon^v\\mid H_t),\\\\\na_t&=\\operatorname{Denoise}_{\\Phi_a}(\\epsilon^a\\mid H_t,\\hat z_t;\\Phi_v).\n\\end{aligned}\n$$\n(1), (2)",
        "evidenceKeys": [
          "loco-wam-b027",
          "S3.EGx1",
          "Eq. 1",
          "公式 1",
          "Eq. 2",
          "公式 2"
        ]
      },
      {
        "id": "loco-wam-b028",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS1.p1.2",
        "english": "where $\\operatorname{Rollout}$ and $\\operatorname{Denoise}$ are multi-step denoising processes, $\\epsilon^{v}$ and $\\epsilon^{a}$ are independent Gaussian noise, and $\\hat{z}_{t}$ denotes the predicted latents of the imagined future.\nIn this predict-then-act structure, the action expert acts as an inverse dynamics model that infers the action from the observation history and the predicted future.\nThe video expert thus not only produces the imagined future in $\\operatorname{Rollout}$ but also computes the features of the history and the imagined future that the action expert reads in $\\operatorname{Denoise}$.\nThe executed action chunk then produces the next observations, which enter the history $H_{t+1}$ of the next decision.",
        "chinese": "其中，$\\operatorname{Rollout}$ 与 $\\operatorname{Denoise}$ 是多步去噪过程，$\\epsilon^v$ 与 $\\epsilon^a$ 是独立高斯噪声，$\\hat z_t$ 表示想象未来的预测潜变量。在这种先预测再行动的结构中，动作专家相当于逆动力学模型，根据观察历史和预测未来推断动作。因此，视频专家不仅在 $\\operatorname{Rollout}$ 中产生想象未来，也在 $\\operatorname{Denoise}$ 中计算历史与想象未来的特征，供动作专家读取。实际执行的动作块随后产生新观察，并进入下一次决策的历史 $H_{t+1}$。",
        "evidenceKeys": [
          "loco-wam-b028",
          "S3.SS1.p1.2"
        ]
      },
      {
        "id": "loco-wam-b029",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS1.p2.1",
        "english": "Both experts are trained with flow matching.\nFor a noise level $\\sigma\\in[0,1]$, distinct from the decision index $t$, a clean target $x$ is mixed with Gaussian noise $\\epsilon$ as $x^{\\sigma}=(1-\\sigma)\\,x+\\sigma\\,\\epsilon$, and the model predicts the velocity $\\epsilon-x$:",
        "chinese": "两个专家都通过流匹配训练。对于噪声强度 $\\sigma\\in[0,1]$——注意它不同于决策索引 $t$——将干净目标 $x$ 与高斯噪声 $\\epsilon$ 混合得到 $x^\\sigma=(1-\\sigma)x+\\sigma\\epsilon$，模型预测速度 $\\epsilon-x$：",
        "evidenceKeys": [
          "loco-wam-b029",
          "S3.SS1.p2.1"
        ]
      },
      {
        "id": "loco-wam-b030",
        "sectionId": "S3",
        "kind": "equation",
        "label": "S3.EGx2",
        "english": "$$\n\\begin{aligned}\n\\mathcal L_{\\mathrm{video}}(\\Phi_v)&=\\mathbb E\\|v_{\\Phi_v}(z^\\sigma,\\sigma\\mid H)-(\\epsilon-z)\\|_2^2,\\\\\n\\mathcal L_{\\mathrm{action}}(\\Phi_a)&=\\mathbb E\\|u_{\\Phi_a}(a^\\sigma,\\sigma\\mid H,\\tilde z;\\Phi_v)-(\\epsilon-a)\\|_2^2.\n\\end{aligned}\n$$\n(3), (4)",
        "chinese": "$$\n\\begin{aligned}\n\\mathcal L_{\\mathrm{video}}(\\Phi_v)&=\\mathbb E\\|v_{\\Phi_v}(z^\\sigma,\\sigma\\mid H)-(\\epsilon-z)\\|_2^2,\\\\\n\\mathcal L_{\\mathrm{action}}(\\Phi_a)&=\\mathbb E\\|u_{\\Phi_a}(a^\\sigma,\\sigma\\mid H,\\tilde z;\\Phi_v)-(\\epsilon-a)\\|_2^2.\n\\end{aligned}\n$$\n(3), (4)",
        "evidenceKeys": [
          "loco-wam-b030",
          "S3.EGx2",
          "Eq. 3",
          "公式 3",
          "Eq. 4",
          "公式 4"
        ]
      },
      {
        "id": "loco-wam-b031",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS1.p2.2",
        "english": "where $H$ is the history of a training window, $z$ the ground-truth latents of the frames that follow it, and $\\tilde{z}$ the corresponding noisy latents.\nThe total objective is $\\mathcal{L}=\\mathcal{L}_{\\text{video}}+\\lambda\\,\\mathcal{L}_{\\text{action}}$.\nBecause the history length $P$ is fixed during training, information older than $P$ frames is not available to the model.\nUsing a longer history requires training a model with a longer context, which also processes more tokens at every decision.",
        "chinese": "其中，$H$ 是训练窗口的历史，$z$ 是其后真实视频帧的潜变量，$\\tilde z$ 是对应的带噪潜变量。总目标为 $\\mathcal L=\\mathcal L_{\\text{video}}+\\lambda\\mathcal L_{\\text{action}}$。由于训练中的历史长度 $P$ 固定，模型无法获取早于这 $P$ 帧的信息。使用更长历史需要训练更长上下文模型，也会在每次决策时处理更多 token。",
        "evidenceKeys": [
          "loco-wam-b031",
          "S3.SS1.p2.2"
        ]
      },
      {
        "id": "loco-wam-b032",
        "sectionId": "S3",
        "kind": "heading",
        "label": "S3.SS2",
        "english": "3.2 Test-time training of world-action models",
        "chinese": "3.2 世界—动作模型的测试时训练",
        "evidenceKeys": [
          "loco-wam-b032",
          "S3.SS2",
          "§3.2",
          "Section 3.2"
        ]
      },
      {
        "id": "loco-wam-b033",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS2.p1.1",
        "english": "LoCo-WAM trains a world-action model at test time on the current episode, without changing its pretrained weights or its history length.\nLoCo-WAM parameterizes the test-time update with a low-rank adapter [18] in each expert, so that each adapted linear layer computes",
        "chinese": "LoCo-WAM 在测试时利用当前回合训练世界—动作模型，不改变其预训练权重或历史长度。LoCo-WAM 用每个专家中的低秩适配器 [18] 参数化测试时更新，因此每个适配后的线性层计算为：",
        "evidenceKeys": [
          "loco-wam-b033",
          "S3.SS2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b034",
        "sectionId": "S3",
        "kind": "equation",
        "label": "S3.E5",
        "english": "$$\nW^{\\prime}=W+\\frac{\\alpha}{r}BA,\n$$\n(5)",
        "chinese": "$$\nW^{\\prime}=W+\\frac{\\alpha}{r}BA,\n$$\n(5)",
        "evidenceKeys": [
          "loco-wam-b034",
          "S3.E5",
          "Eq. 5",
          "公式 5"
        ]
      },
      {
        "id": "loco-wam-b035",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS2.p1.2",
        "english": "where $W$ is the frozen pretrained weight, $A$ and $B$ are matrices of rank $r$, $\\alpha$ is a scaling factor, and $B$ is initialized to zero, so that the adapted model equals the pretrained model at the start of every episode.",
        "chinese": "其中，$W$ 是冻结的预训练权重，$A$ 和 $B$ 是秩为 $r$ 的矩阵，$\\alpha$ 是缩放因子；$B$ 初始化为零，使适配模型在每个回合开始时等同于预训练模型。",
        "evidenceKeys": [
          "loco-wam-b035",
          "S3.SS2.p1.2"
        ]
      },
      {
        "id": "loco-wam-b036",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS2.p2.1",
        "english": "We denote the adapters of the video and action experts by $\\Theta_{v}$ and $\\Theta_{a}$.\nAt every decision $t$, LoCo-WAM forms a training sample from the most recent window of the episode whose future frames have all been observed. Its input is the history $H$ preceding the window, and its targets are the latents $z$ of the frames observed in it and the action chunk $a$ executed at its start.\nEach loss updates the adapter of the expert it supervises:",
        "chinese": "我们将视频与动作专家的适配器分别记为 $\\Theta_v$ 和 $\\Theta_a$。每次决策 $t$，LoCo-WAM 从当前回合中选择最近的、未来帧已经全部观测到的窗口，形成训练样本。输入是窗口之前的历史 $H$，目标是窗口中实际观察帧的潜变量 $z$，以及窗口起点执行的动作块 $a$。每项损失只更新它所监督专家的适配器：",
        "evidenceKeys": [
          "loco-wam-b036",
          "S3.SS2.p2.1"
        ]
      },
      {
        "id": "loco-wam-b037",
        "sectionId": "S3",
        "kind": "equation",
        "label": "S3.EGx3",
        "english": "$$\n\\begin{aligned}\n\\Theta_v&\\leftarrow\\Theta_v-\\eta_v\\operatorname{clip}(\\nabla_{\\Theta_v}\\mathcal L_{\\mathrm{video}}(\\Phi_v+\\Theta_v)),\\\\\n\\Theta_a&\\leftarrow\\Theta_a-\\eta_a\\operatorname{clip}(\\nabla_{\\Theta_a}\\mathcal L_{\\mathrm{action}}(\\Phi_a+\\Theta_a)).\n\\end{aligned}\n$$\n(6), (7)",
        "chinese": "$$\n\\begin{aligned}\n\\Theta_v&\\leftarrow\\Theta_v-\\eta_v\\operatorname{clip}(\\nabla_{\\Theta_v}\\mathcal L_{\\mathrm{video}}(\\Phi_v+\\Theta_v)),\\\\\n\\Theta_a&\\leftarrow\\Theta_a-\\eta_a\\operatorname{clip}(\\nabla_{\\Theta_a}\\mathcal L_{\\mathrm{action}}(\\Phi_a+\\Theta_a)).\n\\end{aligned}\n$$\n(6), (7)",
        "evidenceKeys": [
          "loco-wam-b037",
          "S3.EGx3",
          "Eq. 6",
          "公式 6",
          "Eq. 7",
          "公式 7"
        ]
      },
      {
        "id": "loco-wam-b038",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS2.p2.2",
        "english": "where $\\operatorname{clip}$ denotes gradient clipping, and at every decision Eq. 6 and Eq. 7 are applied for $S_{v}$ and $S_{a}$ steps, with learning rates and step counts chosen independently for the two experts.\nThe adapters persist across the decisions of an episode and are reset at the beginning of each episode.\nLoCo-WAM therefore requires no labels, no additional data and no meta-training, since its targets are the observations and actions of the episode and its losses are those of pretraining.",
        "chinese": "其中 $\\operatorname{clip}$ 表示梯度裁剪；每次决策分别执行 $S_v$ 步 Eq.6 和 $S_a$ 步 Eq.7，两个专家的学习率和步数独立选择。适配器在同一回合的多次决策之间持续保留，在新回合开始时重置。因此，LoCo-WAM 不需要标签、额外数据或元训练，因为目标就是本回合的观察和动作，而损失沿用预训练损失。",
        "evidenceKeys": [
          "loco-wam-b038",
          "S3.SS2.p2.2"
        ]
      },
      {
        "id": "loco-wam-b039",
        "sectionId": "S3",
        "kind": "heading",
        "label": "S3.SS3",
        "english": "3.3 From the video update to the action",
        "chinese": "3.3 从视频更新到动作",
        "evidenceKeys": [
          "loco-wam-b039",
          "S3.SS3",
          "§3.3",
          "Section 3.3"
        ]
      },
      {
        "id": "loco-wam-b040",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS3.p1.1",
        "english": "In our design, LoCo-WAM updates only the video expert with Eq. 6.\nThe targets of the video loss are frames produced by the environment, which the model could not observe when it made its prediction, and updating the video expert thus corrects its prediction with information from the episode.\nAlgorithm 1 summarizes the procedure.",
        "chinese": "在我们的设计中，LoCo-WAM 只通过 Eq.6 更新视频专家。视频损失的目标由环境产生，是模型作出预测时尚未见过的帧，因此更新视频专家能用本回合信息纠正预测。算法 1 概括了这一过程。",
        "evidenceKeys": [
          "loco-wam-b040",
          "S3.SS3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b041",
        "sectionId": "S3",
        "kind": "algorithm",
        "label": "alg1",
        "english": "Algorithm 1: LoCo-WAM\n\n```text\nInput: video expert Phi_v; action expert Phi_a; history length P; learning rate eta_v; update steps S_v\n1. Initialize video adapter Theta_v with B = 0 at every episode.\n2. For each decision t = 0, 1, 2, ...:\n3.   H_t <- last P observations\n4.   If a new chunk is fully observed:\n5.     For s = 1, ..., S_v:\n6.       Theta_v <- Theta_v - eta_v * clip(gradient(L_video(Phi_v + Theta_v)))  [Eq. 6]\n7.     End for\n8.   End if\n9.   Theta_t <- Theta_v\n10.  z_hat_t <- Rollout_(Phi_v + Theta_t)(epsilon_v | H_t)  [Eq. 8]\n11.  a_t <- Denoise_(Phi_a)(epsilon_a | H_t, z_hat_t; Phi_v + Theta_t)  [Eq. 9]\n12.  Execute a_t\n13.  Append resulting observations to history\n14. End for\n```",
        "chinese": "算法 1：LoCo-WAM\n\n```text\n输入：视频专家 Phi_v；动作专家 Phi_a；历史长度 P；学习率 eta_v；更新步数 S_v\n1. 每个回合初始化视频适配器 Theta_v，使 B = 0。\n2. 对每次决策 t = 0, 1, 2, ...：\n3.   H_t <- 最近 P 次观察\n4.   若已完整观测到新的动作块：\n5.     对 s = 1, ..., S_v：\n6.       Theta_v <- Theta_v - eta_v * clip(gradient(L_video(Phi_v + Theta_v)))  [公式 6]\n7.     结束更新循环\n8.   结束条件判断\n9.   Theta_t <- Theta_v\n10.  z_hat_t <- Rollout_(Phi_v + Theta_t)(epsilon_v | H_t)  [公式 8]\n11.  a_t <- Denoise_(Phi_a)(epsilon_a | H_t, z_hat_t; Phi_v + Theta_t)  [公式 9]\n12.  执行 a_t\n13.  将所得观察追加到历史\n14. 结束决策循环\n```",
        "evidenceKeys": [
          "loco-wam-b041",
          "alg1",
          "Algorithm 1",
          "算法 1"
        ]
      },
      {
        "id": "loco-wam-b042",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS3.p2.1",
        "english": "At inference, the adapted video expert $\\Phi_{v}+\\Theta_{t}$, with $\\Theta_{t}$ the adapter after the update at decision $t$, replaces $\\Phi_{v}$ in both Eq. 1 and Eq. 2, while the action expert is unchanged:",
        "chinese": "推理时，适配后的视频专家 $\\Phi_v+\\Theta_t$ 在 Eq.1 和 Eq.2 中替代 $\\Phi_v$，其中 $\\Theta_t$ 是决策 $t$ 更新后的适配器；动作专家保持不变：",
        "evidenceKeys": [
          "loco-wam-b042",
          "S3.SS3.p2.1"
        ]
      },
      {
        "id": "loco-wam-b043",
        "sectionId": "S3",
        "kind": "equation",
        "label": "S3.EGx4",
        "english": "$$\n\\begin{aligned}\n\\hat z_t&=\\operatorname{Rollout}_{\\Phi_v+\\Theta_t}(\\epsilon^v\\mid H_t),\\\\\na_t&=\\operatorname{Denoise}_{\\Phi_a}(\\epsilon^a\\mid H_t,\\hat z_t;\\Phi_v+\\Theta_t).\n\\end{aligned}\n$$\n(8), (9)",
        "chinese": "$$\n\\begin{aligned}\n\\hat z_t&=\\operatorname{Rollout}_{\\Phi_v+\\Theta_t}(\\epsilon^v\\mid H_t),\\\\\na_t&=\\operatorname{Denoise}_{\\Phi_a}(\\epsilon^a\\mid H_t,\\hat z_t;\\Phi_v+\\Theta_t).\n\\end{aligned}\n$$\n(8), (9)",
        "evidenceKeys": [
          "loco-wam-b043",
          "S3.EGx4",
          "Eq. 8",
          "公式 8",
          "Eq. 9",
          "公式 9"
        ]
      },
      {
        "id": "loco-wam-b044",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS3.p2.2",
        "english": "Equation 8 describes the effect of the update on the video. Since $\\Theta_{t}$ is trained on the frames observed in the episode, it adapts the imagined future to the dynamics of this episode.\nEquation 9 describes its effect on the action, which arises in two ways, through the imagined future $\\hat{z}_{t}$ and through the features of the history and the imagined future that the adapted video expert computes in $\\operatorname{Denoise}$.\nSection 4.5 analyzes both effects empirically.",
        "chinese": "Eq.8 描述更新对视频的影响。由于 $\\Theta_t$ 在本回合观察到的帧上训练，它让想象未来适应当前回合的动力学。Eq.9 描述它对动作的两种影响途径：一是想象未来 $\\hat z_t$，二是适配后视频专家在 $\\operatorname{Denoise}$ 中计算的历史与想象未来特征。§4.5 对两种影响进行实验分析。",
        "evidenceKeys": [
          "loco-wam-b044",
          "S3.SS3.p2.2"
        ]
      },
      {
        "id": "loco-wam-b045",
        "sectionId": "S3",
        "kind": "paragraph",
        "label": "S3.SS3.p3.1",
        "english": "**Asynchronous update.** In the synchronous form, the $S_{v}$ update steps of each decision, each requiring one forward and one backward pass through the adapted layers of the video expert, add to the latency from observation to action.\nTo reduce this latency, the update can run asynchronously.\nSince the robot executes the current action chunk before the next decision, the update runs concurrently with execution, and $\\Theta_{t}$ in Eqs. 8 and 9 is replaced by $\\Theta_{t-1}$, the adapter obtained after all $S_{v}$ steps of the previous decision.\nThis requires the $S_{v}$ steps to finish within the execution of one action chunk.\nUnless marked as asynchronous, results use the synchronous update.",
        "chinese": "**异步更新。** 同步形式中，每次决策的 $S_v$ 个更新步都会增加观察到动作之间的延迟，每步都需对视频专家的适配层进行一次前向与反向传播。为降低这种延迟，更新可以异步执行。机器人在下一次决策前会执行当前动作块，因此更新可以与执行并行；Eq.8 和 Eq.9 中的 $\\Theta_t$ 则替换为 $\\Theta_{t-1}$，即上一次决策完成全部 $S_v$ 步后得到的适配器。这要求 $S_v$ 步更新在一个动作块的执行时间内完成。除明确标注异步外，所有结果均使用同步更新。",
        "evidenceKeys": [
          "loco-wam-b045",
          "S3.SS3.p3.1"
        ]
      }
    ]
  },
  {
    "id": "S4",
    "titleEn": "4 Experiments",
    "titleZh": "4 实验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b046",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4",
        "english": "4 Experiments",
        "chinese": "4 实验",
        "evidenceKeys": [
          "loco-wam-b046",
          "S4",
          "§4",
          "Section 4"
        ]
      },
      {
        "id": "loco-wam-b047",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS1",
        "english": "4.1 Setup",
        "chinese": "4.1 设置",
        "evidenceKeys": [
          "loco-wam-b047",
          "S4.SS1",
          "§4.1",
          "Section 4.1"
        ]
      },
      {
        "id": "loco-wam-b048",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS1.SSS0.Px1",
        "english": "Evaluation benchmarks.",
        "chinese": "评估基准。",
        "evidenceKeys": [
          "loco-wam-b048",
          "S4.SS1.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b049",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px1.p1.1",
        "english": "We apply LoCo-WAM to Long-WAM [21] and LingBot-VA [30], two world-action models that condition on a fixed history.\nWe evaluate each base model on two closed-loop simulation benchmarks under the official protocols, run each setting three times, and report the mean and standard deviation of the success rate in percent.",
        "chinese": "我们将 LoCo-WAM 应用于 Long-WAM [21] 与 LingBot-VA [30]，两者都使用固定历史作为条件。按官方协议，每个基础模型在两个闭环仿真基准上评估，每个设置运行三次，报告百分比成功率的均值和标准差。",
        "evidenceKeys": [
          "loco-wam-b049",
          "S4.SS1.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b050",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px1.p2.1",
        "english": "**RoboCasa GR-1.**\nRoboCasa GR-1 [4] consists of 24 tabletop tasks for a GR-1 humanoid, 18 pick-and-place and 6 articulated tasks, whose demonstrations last 10 to 18 s on average.\nLong-WAM provides models trained with 0, 2.4, 4.8 and 9.6 s of history, which serve as our short- and long-context models, and each evaluation runs 10 trials per task.",
        "chinese": "**RoboCasa GR-1。** RoboCasa GR-1 [4] 包含面向 GR-1 人形机器人的 24 个桌面任务，其中 18 个取放任务、6 个关节物体任务，示范平均持续 10–18 秒。Long-WAM 提供分别使用 0、2.4、4.8、9.6 秒历史训练的模型，作为短与长上下文模型；每次评估每任务运行 10 次。",
        "evidenceKeys": [
          "loco-wam-b050",
          "S4.SS1.SSS0.Px1.p2.1"
        ]
      },
      {
        "id": "loco-wam-b051",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px1.p3.1",
        "english": "**RoboCasa365.**\nRoboCasa365 [36] contains atomic and composite household tasks in simulated kitchens.\nFollowing Long-WAM, we evaluate its released model with 2.4 s of history on the 50 target tasks with 50 trials per task.",
        "chinese": "**RoboCasa365。** RoboCasa365 [36] 包含仿真厨房中的基本与组合家务任务。遵循 Long-WAM，我们用其发布的 2.4 秒历史模型，在 50 个目标任务上评估，每任务 50 次。",
        "evidenceKeys": [
          "loco-wam-b051",
          "S4.SS1.SSS0.Px1.p3.1"
        ]
      },
      {
        "id": "loco-wam-b052",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px1.p4.1",
        "english": "**LIBERO-Mem.**\nLIBERO-Mem [11] consists of 10 tabletop tasks in which a Franka arm repeatedly manipulates the same objects, so that the progress of the task cannot be inferred from the current observation.\nWe fine-tune LingBot-VA on its demonstrations and evaluate it on 20 held-out initial states per task with an 8-chunk history, using the default 30-chunk history as the long-history reference, and report the success rate and the subgoal completion rate.",
        "chinese": "**LIBERO-Mem。** LIBERO-Mem [11] 包含 10 个桌面任务，Franka 机械臂需要反复操作同一批物体，因此不能仅凭当前观察判断任务进度。我们用其示范微调 LingBot-VA，并在每任务 20 个留出初始状态上，以 8 块历史评估；默认 30 块历史作为长历史参照，同时报告成功率与子目标完成率。",
        "evidenceKeys": [
          "loco-wam-b052",
          "S4.SS1.SSS0.Px1.p4.1"
        ]
      },
      {
        "id": "loco-wam-b053",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px1.p5.1",
        "english": "**RoboTwin 2.0.**\nRoboTwin 2.0 [8] is a bimanual benchmark with 50 tasks, on which LingBot-VA with its default 72-chunk history already reaches 91.5% average success.\nWe therefore select the 8 tasks with the lowest success rate and split them into the 4 tasks on which the 72-chunk history clearly outperforms a 16-chunk history in the full-benchmark evaluation and the remaining 4, with 100 trials per task in scenes without domain randomization.",
        "chinese": "**RoboTwin 2.0。** RoboTwin 2.0 [8] 是包含 50 个任务的双臂基准，LingBot-VA 用默认 72 块历史已经达到 91.5% 平均成功率。因此，我们选择成功率最低的 8 个任务，并按全基准评估中 72 块历史是否明显优于 16 块历史，分成受益的 4 个任务与其余 4 个；每任务在没有域随机化的场景中运行 100 次。",
        "evidenceKeys": [
          "loco-wam-b053",
          "S4.SS1.SSS0.Px1.p5.1"
        ]
      },
      {
        "id": "loco-wam-b054",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T1",
        "english": "Table 1: **RoboCasa GR-1. On 18 pick-and-place tasks and 6 articulated tasks that place an object into a drawer, cabinet or microwave and close it. Latency: time from observation to action per decision on one GPU, including the LoRA update, which the asynchronous variant runs during the execution of the previous action chunk. Memory: peak GPU memory.**\n\n| Method | Pick-and-place | Articulated | All | $\\Delta$ | Latency (s) | Memory (GB) |\n| --- | --- | --- | --- | --- | --- | --- |\n| *Prior methods* | | | | | | |\n| Fast-WAM (reproduced) [25] | 33.8 | 53.7 | 38.8 | | | |\n| GR00T-N1.5 [34] | 41.2 | 44.0 | 41.8 | | | |\n| GR00T-N1.6 [25] | 55.4 | 24.2 | 47.6 | | | |\n| DiT4DiT [25] | 50.9 | 50.3 | 50.8 | | | |\n| Cosmos3-Nano (reproduced) [25] | 48.3 | 64.3 | 52.3 | | | |\n| ABot-M0 [57] | 57.1 | 61.7 | 58.3 | | | |\n| OpenWAM-$\\alpha$ [51] | – | – | 60.5 | | | |\n| MoGAP [25] | 60.8 | 66.7 | 62.3 | | | |\n| JoyAI-RA [57] | 60.3 | 71.7 | 63.2 | | | |\n| Fast-WAM [57] | 73.6 | 67.3 | 72.0 | | | |\n| WALA [57] | 73.4 | 80.3 | 75.2 | | | |\n| CF-WAM (+EgoDex data) [57] | 85.0 | 75.0 | 82.5 | | | |\n| *Long-WAM, 0 s history* | | | | | | |\n| Base model | 68.7 | 49.4 | 63.9$\\pm$2.5 (63.3) | | 0.57 | 13.6 |\n| LoCo-WAM | 69.4 | 56.7 | 66.2$\\pm$1.1 | +2.3 | 0.73 | 14.6 |\n| *Long-WAM, 2.4 s history* | | | | | | |\n| Base model | 70.9 | 58.9 | 67.9$\\pm$0.8 (66.3) | | 0.57 | 13.7 |\n| AdaWorldPolicy [55] | 75.4 | 55.6 | 70.4$\\pm$1.1 | +2.5 | 0.90 | 15.4 |\n| RoboTTT [23] | 76.3 | 57.8 | 71.7$\\pm$2.7 | +3.8 | 1.06 | 14.4 |\n| RoboTTT w/o memory | 75.7 | 60.0 | 71.8$\\pm$3.8 | +3.9 | 0.92 | 14.4 |\n| LoCo-WAM | 78.3 | 59.4 | **73.6$\\pm$**0.5 | +5.7 | 0.76 | 14.6 |\n| LoCo-WAM (async) | 78.3 | 64.4 | 74.9$\\pm$1.7 | +7.0 | 0.62 | 14.6 |\n| *Long-WAM, 4.8 s history* | | | | | | |\n| Base model | 74.8 | 60.0 | 71.1$\\pm$3.5 (71.2) | | 0.60 | 13.8 |\n| LoCo-WAM | 83.3 | 63.4 | **78.3$\\pm$**1.9 | +7.2 | 0.77 | 14.5 |\n| LoCo-WAM (async) | 81.9 | 62.2 | 76.9$\\pm$2.3 | +5.8 | 0.64 | 14.5 |\n| *Long-WAM, 9.6 s history* | | | | | | |\n| Base model | 79.8 | 54.5 | 73.5$\\pm$2.7 (74.5) | | 0.67 | 14.0 |\n| LoCo-WAM | 77.9 | 63.3 | 74.3$\\pm$1.7 | +0.8 | 0.89 | 15.9 |",
        "chinese": "表 1：RoboCasa GR-1。包含 18 个取放任务和 6 个把物体放入抽屉、柜子或微波炉并关闭它们的关节物体任务。延迟：单张 GPU 上每次决策从观察到动作的时间，包括 LoRA 更新；异步版本在执行前一动作块时完成更新。显存：GPU 峰值显存。\n\n| 方法 | 取放任务 | 关节物体任务 | 全部 | $\\Delta$ | 延迟（秒） | 显存（GB） |\n| --- | --- | --- | --- | --- | --- | --- |\n| *已有方法* | | | | | | |\n| Fast-WAM (复现) [25] | 33.8 | 53.7 | 38.8 | | | |\n| GR00T-N1.5 [34] | 41.2 | 44.0 | 41.8 | | | |\n| GR00T-N1.6 [25] | 55.4 | 24.2 | 47.6 | | | |\n| DiT4DiT [25] | 50.9 | 50.3 | 50.8 | | | |\n| Cosmos3-Nano (复现) [25] | 48.3 | 64.3 | 52.3 | | | |\n| ABot-M0 [57] | 57.1 | 61.7 | 58.3 | | | |\n| OpenWAM-$\\alpha$ [51] | – | – | 60.5 | | | |\n| MoGAP [25] | 60.8 | 66.7 | 62.3 | | | |\n| JoyAI-RA [57] | 60.3 | 71.7 | 63.2 | | | |\n| Fast-WAM [57] | 73.6 | 67.3 | 72.0 | | | |\n| WALA [57] | 73.4 | 80.3 | 75.2 | | | |\n| CF-WAM (+EgoDex data) [57] | 85.0 | 75.0 | 82.5 | | | |\n| *Long-WAM, 0 秒 历史* | | | | | | |\n| 基础模型 | 68.7 | 49.4 | 63.9$\\pm$2.5 (63.3) | | 0.57 | 13.6 |\n| LoCo-WAM | 69.4 | 56.7 | 66.2$\\pm$1.1 | +2.3 | 0.73 | 14.6 |\n| *Long-WAM, 2.4 秒 历史* | | | | | | |\n| 基础模型 | 70.9 | 58.9 | 67.9$\\pm$0.8 (66.3) | | 0.57 | 13.7 |\n| AdaWorldPolicy [55] | 75.4 | 55.6 | 70.4$\\pm$1.1 | +2.5 | 0.90 | 15.4 |\n| RoboTTT [23] | 76.3 | 57.8 | 71.7$\\pm$2.7 | +3.8 | 1.06 | 14.4 |\n| RoboTTT（无记忆） | 75.7 | 60.0 | 71.8$\\pm$3.8 | +3.9 | 0.92 | 14.4 |\n| LoCo-WAM | 78.3 | 59.4 | **73.6$\\pm$**0.5 | +5.7 | 0.76 | 14.6 |\n| LoCo-WAM（异步） | 78.3 | 64.4 | 74.9$\\pm$1.7 | +7.0 | 0.62 | 14.6 |\n| *Long-WAM, 4.8 秒 历史* | | | | | | |\n| 基础模型 | 74.8 | 60.0 | 71.1$\\pm$3.5 (71.2) | | 0.60 | 13.8 |\n| LoCo-WAM | 83.3 | 63.4 | **78.3$\\pm$**1.9 | +7.2 | 0.77 | 14.5 |\n| LoCo-WAM（异步） | 81.9 | 62.2 | 76.9$\\pm$2.3 | +5.8 | 0.64 | 14.5 |\n| *Long-WAM, 9.6 秒 历史* | | | | | | |\n| 基础模型 | 79.8 | 54.5 | 73.5$\\pm$2.7 (74.5) | | 0.67 | 14.0 |\n| LoCo-WAM | 77.9 | 63.3 | 74.3$\\pm$1.7 | +0.8 | 0.89 | 15.9 |",
        "evidenceKeys": [
          "loco-wam-b054",
          "S4.T1",
          "Table 1",
          "表 1"
        ]
      },
      {
        "id": "loco-wam-b055",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS1.SSS0.Px2",
        "english": "Baselines.",
        "chinese": "基线。",
        "evidenceKeys": [
          "loco-wam-b055",
          "S4.SS1.SSS0.Px2"
        ]
      },
      {
        "id": "loco-wam-b056",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px2.p1.1",
        "english": "We compare LoCo-WAM with three kinds of baselines, namely prior methods with the results reported in the literature, the base model without test-time updates, and test-time methods that we reimplement on the same base models.\nThe base model is evaluated both with the same history as LoCo-WAM and with a longer history, up to 9.6 s for Long-WAM and 30 and 72 chunks for LingBot-VA on LIBERO-Mem and RoboTwin 2.0.",
        "chinese": "我们比较三类基线：文献报告的已有方法、不做测试时更新的基础模型，以及我们在相同底座上重新实现的测试时方法。基础模型既评估与 LoCo-WAM 相同的历史，也评估更长历史：Long-WAM 最长 9.6 秒；LingBot-VA 在 LIBERO-Mem 和 RoboTwin 2.0 上分别为 30 与 72 块。",
        "evidenceKeys": [
          "loco-wam-b056",
          "S4.SS1.SSS0.Px2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b057",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.I1.i1.p1.1",
        "english": "AdaWorldPolicy [55] updates a LoRA with the prediction loss of the world model and accumulates the adaptation across the episodes of a task.",
        "chinese": "AdaWorldPolicy [55] 用世界模型预测损失更新 LoRA，并在同一任务的多个回合之间累积适配。",
        "evidenceKeys": [
          "loco-wam-b057",
          "S4.I1.i1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b058",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.I1.i2.p1.1",
        "english": "RoboTTT [23] adds fast-weight layers to the action expert, meta-trains them on the benchmark demonstrations and updates them at every decision. We also evaluate it without the memory update.",
        "chinese": "RoboTTT [23] 在动作专家中增加快权重层，用基准示范进行元训练，并在每次决策时更新。我们也评估不做记忆更新的版本。",
        "evidenceKeys": [
          "loco-wam-b058",
          "S4.I1.i2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b059",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.I1.i3.p1.1",
        "english": "Future Consensus [39] samples several candidate futures at every decision and executes the one closest to their mean, which increases the inference cost by the number of candidates.",
        "chinese": "Future Consensus [39] 在每次决策时采样多个候选未来，执行最接近它们平均值的一个，因此推理成本随候选数量增加。",
        "evidenceKeys": [
          "loco-wam-b059",
          "S4.I1.i3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b060",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.I1.i4.p1.1",
        "english": "ReCAP [53] keeps the first observation as an anchor next to the most recent history and thus extends the input of the model.",
        "chinese": "ReCAP [53] 在最近历史旁保留第一帧作为锚点，因而扩展模型输入。",
        "evidenceKeys": [
          "loco-wam-b060",
          "S4.I1.i4.p1.1"
        ]
      },
      {
        "id": "loco-wam-b061",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS1.SSS0.Px3",
        "english": "Experiment setting.",
        "chinese": "实验配置。",
        "evidenceKeys": [
          "loco-wam-b061",
          "S4.SS1.SSS0.Px3"
        ]
      },
      {
        "id": "loco-wam-b062",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS1.SSS0.Px3.p1.1",
        "english": "Unless stated otherwise, LoCo-WAM adds a LoRA of rank 32 to the self-attention and feed-forward layers of the video expert and takes one update step per decision, $S_{v}=1$, with a learning rate that depends on the base model and the benchmark.",
        "chinese": "除特别说明外，LoCo-WAM 在视频专家的自注意力和前馈层中加入 rank 32 的 LoRA，每次决策更新一步，即 $S_v=1$；学习率取决于基础模型与基准。",
        "evidenceKeys": [
          "loco-wam-b062",
          "S4.SS1.SSS0.Px3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b063",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS2",
        "english": "4.2 Main results",
        "chinese": "4.2 主要结果",
        "evidenceKeys": [
          "loco-wam-b063",
          "S4.SS2",
          "§4.2",
          "Section 4.2"
        ]
      },
      {
        "id": "loco-wam-b064",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS2.SSS0.Px1",
        "english": "Long-WAM on RoboCasa GR-1.",
        "chinese": "Long-WAM 在 RoboCasa GR-1 上的结果。",
        "evidenceKeys": [
          "loco-wam-b064",
          "S4.SS2.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b065",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px1.p1.1",
        "english": "Table 1 shows that LoCo-WAM enables Long-WAM with a short history to reach the performance of a longer history.\nIt improves the base model by 2.3, 5.7 and 7.2 points with 0, 2.4 and 4.8 s of history, and by 0.8 points with 9.6 s.\nWith 2.4 s of history, it matches the 9.6 s base model, 73.6% compared with 73.5%, and with 4.8 s of history, it reaches 78.3%, 4.8 points above the 9.6 s base model and the best result among all prior methods trained on the same data.",
        "chinese": "表 1 显示，LoCo-WAM 使短历史 Long-WAM 达到更长历史的性能。对于 0、2.4、4.8 秒历史，分别比基础模型提高 2.3、5.7、7.2 个百分点；9.6 秒历史提高 0.8 个百分点。2.4 秒历史时，73.6% 与 9.6 秒基础模型的 73.5% 相当；4.8 秒历史时达到 78.3%，高出 9.6 秒基础模型 4.8 个百分点，也是使用相同数据训练的已有方法中的最佳结果。",
        "evidenceKeys": [
          "loco-wam-b065",
          "S4.SS2.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b066",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px1.p2.1",
        "english": "With 2.4 s of history, LoCo-WAM also improves the base model more than the other test-time methods, by 5.7 points compared with 2.5 points for AdaWorldPolicy and 3.8 and 3.9 points for RoboTTT with and without memory.",
        "chinese": "2.4 秒历史下，LoCo-WAM 对基础模型的改善也大于其它测试时方法：提高 5.7 个百分点，而 AdaWorldPolicy 为 2.5，带记忆和不带记忆的 RoboTTT 分别为 3.8 和 3.9。",
        "evidenceKeys": [
          "loco-wam-b066",
          "S4.SS2.SSS0.Px1.p2.1"
        ]
      },
      {
        "id": "loco-wam-b067",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px1.p3.1",
        "english": "On the 18 pick-and-place tasks, LoCo-WAM improves the 4.8 s model by 8.5 points to 83.3%, above the 9.6 s base model at 79.8% and all prior methods trained on the same data.\nOn the 6 articulated tasks, a longer history does not help the base model, which drops from 60.0% at 4.8 s to 54.5% at 9.6 s, whereas LoCo-WAM improves it at every history length, by 7.3, 0.5, 3.4 and 8.8 points.",
        "chinese": "在 18 个取放任务上，LoCo-WAM 将 4.8 秒模型提高 8.5 个百分点至 83.3%，超过 9.6 秒基础模型的 79.8%，以及所有使用相同数据训练的已有方法。在 6 个关节物体任务上，更长历史并未帮助基础模型，其成功率从 4.8 秒的 60.0% 降至 9.6 秒的 54.5%；而 LoCo-WAM 在每个历史长度下都带来改善，分别为 7.3、0.5、3.4 和 8.8 个百分点。",
        "evidenceKeys": [
          "loco-wam-b067",
          "S4.SS2.SSS0.Px1.p3.1"
        ]
      },
      {
        "id": "loco-wam-b068",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T2",
        "english": "Table 2: **RoboCasa365. On 18 atomic tasks and 16 composite tasks seen during baseline model training, and 16 composite tasks not seen during baseline training.**\n\n| Method | Atomic | Seen composite | Unseen composite | All | $\\Delta$ |\n| --- | --- | --- | --- | --- | --- |\n| *Prior methods* | | | | | |\n| Diffusion Policy [10] | 15.7 | 0.2 | 1.3 | 6.1 | |\n| $\\pi_{0}$ [5] | 34.6 | 6.1 | 1.1 | 14.8 | |\n| $\\pi_{0.5}$ [22] | 39.6 | 7.1 | 1.2 | 16.9 | |\n| GR00T-N1.6 | 51.1 | 9.4 | 1.7 | 21.9 | |\n| GR00T-N1.5 | 50.7 | 14.8 | 2.7 | 23.9 | |\n| Qwen-RobotManip [21] | 68.6 | 20.1 | 14.9 | 35.9 | |\n| ABot-M0.5 | 75.6 | 37.7 | 3.3 | 40.3 | |\n| PatchWAM [48] | 78.7 | 46.4 | 13.8 | 47.6 | |\n| *Long-WAM, 2.4 s history* | | | | | |\n| Base model | 68.0 | 14.9 | 5.1 | 30.9$\\pm$0.0 (31.4) | |\n| AdaWorldPolicy | 67.8 | 15.2 | 5.2 | 30.9$\\pm$0.1 | +0.0 |\n| LoCo-WAM | 69.2 | 16.2 | 6.7 | **32.2$\\pm$**0.2 | +1.4 |",
        "chinese": "表 2：RoboCasa365。包含基础模型训练中已见的 18 个基本任务和 16 个组合任务，以及基础模型训练中未见的 16 个组合任务。\n\n| 方法 | 基本任务 | 已见组合任务 | 未见组合任务 | 全部 | $\\Delta$ |\n| --- | --- | --- | --- | --- | --- |\n| *已有方法* | | | | | |\n| Diffusion Policy [10] | 15.7 | 0.2 | 1.3 | 6.1 | |\n| $\\pi_{0}$ [5] | 34.6 | 6.1 | 1.1 | 14.8 | |\n| $\\pi_{0.5}$ [22] | 39.6 | 7.1 | 1.2 | 16.9 | |\n| GR00T-N1.6 | 51.1 | 9.4 | 1.7 | 21.9 | |\n| GR00T-N1.5 | 50.7 | 14.8 | 2.7 | 23.9 | |\n| Qwen-RobotManip [21] | 68.6 | 20.1 | 14.9 | 35.9 | |\n| ABot-M0.5 | 75.6 | 37.7 | 3.3 | 40.3 | |\n| PatchWAM [48] | 78.7 | 46.4 | 13.8 | 47.6 | |\n| *Long-WAM, 2.4 秒 历史* | | | | | |\n| 基础模型 | 68.0 | 14.9 | 5.1 | 30.9$\\pm$0.0 (31.4) | |\n| AdaWorldPolicy | 67.8 | 15.2 | 5.2 | 30.9$\\pm$0.1 | +0.0 |\n| LoCo-WAM | 69.2 | 16.2 | 6.7 | **32.2$\\pm$**0.2 | +1.4 |",
        "evidenceKeys": [
          "loco-wam-b068",
          "S4.T2",
          "Table 2",
          "表 2"
        ]
      },
      {
        "id": "loco-wam-b069",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS2.SSS0.Px2",
        "english": "Long-WAM on RoboCasa365.",
        "chinese": "Long-WAM 在 RoboCasa365 上的结果。",
        "evidenceKeys": [
          "loco-wam-b069",
          "S4.SS2.SSS0.Px2"
        ]
      },
      {
        "id": "loco-wam-b070",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px2.p1.1",
        "english": "Table 2 shows that LoCo-WAM also improves Long-WAM on RoboCasa365.\nWith 2.4 s of history, it improves the base model by 1.4 points, with gains on all three task categories, by 1.2 points on atomic tasks, 1.3 points on seen composite tasks and 1.6 points on unseen composite tasks, whereas AdaWorldPolicy leaves the success rate unchanged.",
        "chinese": "表 2 显示，LoCo-WAM 同样改善了 RoboCasa365 上的 Long-WAM。2.4 秒历史下整体提高 1.4 个百分点，三类任务均有增益：基本任务 1.2、已见组合任务 1.3、未见组合任务 1.6 个百分点；AdaWorldPolicy 的成功率则保持不变。",
        "evidenceKeys": [
          "loco-wam-b070",
          "S4.SS2.SSS0.Px2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b071",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T3",
        "english": "Table 3: **LIBERO-Mem. Success: all subgoals completed without overshooting. Subgoal: subgoal completion rate.**\n\n| Method | Success | $\\Delta$ | Subgoal | $\\Delta$ |\n| --- | --- | --- | --- | --- |\n| *Prior methods* | | | | |\n| $\\pi_{0}$ [20] | 12.3 | | 70.8 | |\n| 2AM [20] | 11.8 | | 76.3 | |\n| *LingBot-VA, 30-chunk history* | | | | |\n| Base model | 32.2$\\pm$1.8 | | 85.8$\\pm$2.1 | |\n| *LingBot-VA, 8-chunk history* | | | | |\n| Base model | 27.5$\\pm$2.0 | | 82.7$\\pm$1.2 | |\n| AdaWorldPolicy [55] | 27.7$\\pm$3.3 | +0.2 | 82.9$\\pm$0.8 | +0.2 |\n| ReCAP [53] | 24.7$\\pm$1.5 | $-$2.8 | 84.8$\\pm$0.6 | +2.1 |\n| RoboTTT [23] | 27.8$\\pm$1.0 | +0.3 | 83.1$\\pm$2.3 | +0.4 |\n| RoboTTT w/o memory | 29.2$\\pm$1.0 | +1.7 | 84.5$\\pm$1.2 | +1.7 |\n| Future Consensus [39] | 30.3$\\pm$3.3 | +2.8 | 85.5$\\pm$2.0 | +2.8 |\n| LoCo-WAM | **32.2$\\pm$**0.3 | +4.7 | **85.8$\\pm$**1.0 | +3.1 |",
        "chinese": "表 3：LIBERO-Mem。成功：完成全部子目标，且没有过度执行。子目标：子目标完成率。\n\n| 方法 | 成功率 | $\\Delta$ | 子目标完成率 | $\\Delta$ |\n| --- | --- | --- | --- | --- |\n| *已有方法* | | | | |\n| $\\pi_{0}$ [20] | 12.3 | | 70.8 | |\n| 2AM [20] | 11.8 | | 76.3 | |\n| *LingBot-VA, 30-块 历史* | | | | |\n| 基础模型 | 32.2$\\pm$1.8 | | 85.8$\\pm$2.1 | |\n| *LingBot-VA, 8-块 历史* | | | | |\n| 基础模型 | 27.5$\\pm$2.0 | | 82.7$\\pm$1.2 | |\n| AdaWorldPolicy [55] | 27.7$\\pm$3.3 | +0.2 | 82.9$\\pm$0.8 | +0.2 |\n| ReCAP [53] | 24.7$\\pm$1.5 | $-$2.8 | 84.8$\\pm$0.6 | +2.1 |\n| RoboTTT [23] | 27.8$\\pm$1.0 | +0.3 | 83.1$\\pm$2.3 | +0.4 |\n| RoboTTT（无记忆） | 29.2$\\pm$1.0 | +1.7 | 84.5$\\pm$1.2 | +1.7 |\n| Future Consensus [39] | 30.3$\\pm$3.3 | +2.8 | 85.5$\\pm$2.0 | +2.8 |\n| LoCo-WAM | **32.2$\\pm$**0.3 | +4.7 | **85.8$\\pm$**1.0 | +3.1 |",
        "evidenceKeys": [
          "loco-wam-b071",
          "S4.T3",
          "Table 3",
          "表 3"
        ]
      },
      {
        "id": "loco-wam-b072",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS2.SSS0.Px3",
        "english": "LingBot-VA on LIBERO-Mem.",
        "chinese": "LingBot-VA 在 LIBERO-Mem 上的结果。",
        "evidenceKeys": [
          "loco-wam-b072",
          "S4.SS2.SSS0.Px3"
        ]
      },
      {
        "id": "loco-wam-b073",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px3.p1.1",
        "english": "Table 3 shows that LoCo-WAM closes the gap between a short and a long history for LingBot-VA.\nWith an 8-chunk history, it improves the base model by 4.7 points in success rate and 3.1 points in subgoal completion, matching the default 30-chunk history on both metrics.\nLoCo-WAM also improves the base model more than the other test-time methods, by 4.7 points in success rate compared with at most 2.8 points for Future Consensus.",
        "chinese": "表 3 显示，LoCo-WAM 弥合了 LingBot-VA 短历史与长历史之间的差距。8 块历史下，成功率提高 4.7 个百分点，子目标完成率提高 3.1 个百分点，两项指标都达到默认 30 块历史的水平。LoCo-WAM 的改善也大于其它测试时方法：成功率提高 4.7 个百分点，而其它方法中最高的 Future Consensus 为 2.8 个百分点。",
        "evidenceKeys": [
          "loco-wam-b073",
          "S4.SS2.SSS0.Px3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b074",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T4",
        "english": "Table 4: **RoboTwin 2.0. On the 8 hardest tasks: the 4 tasks on which a 72-chunk history outperforms a 16-chunk history, the other 4 tasks, and all 8.**\n\n| Method | Long-context (4) | Other (4) | All (8) |\n| --- | --- | --- | --- |\n| *Prior methods* | | | |\n| $\\pi_{0}$, from [30] | 25.8 | 59.5 | 42.6 |\n| $\\pi_{0.5}$, from [30] | 50.3 | 69.8 | 60.0 |\n| X-VLA [60], from [3] | 58.5 | 69.3 | 63.9 |\n| Fast-WAM [56] | 67.8 | 80.8 | 74.3 |\n| AHA-WAM [6] | 73.3 | 82.8 | 78.0 |\n| Motus [3] | 77.5 | 81.0 | 79.3 |\n| HiLo-WAM-k8 [49] | 80.5 | 79.0 | 79.8 |\n| GeoMem-VLA [58] | 76.5 | 85.0 | 80.8 |\n| Rolling-WAM [61] | 79.5 | 84.5 | 82.0 |\n| StageWAM [33] | 79.5 | 86.3 | 82.9 |\n| LingBot-VA (reported) [30] | 62.8 | 86.3 | 74.5 |\n| LingBot-VA (re-eval.) [7] | 53.3 | 78.3 | 65.8 |\n| *LingBot-VA, 72-chunk history (default)* | | | |\n| Base model | 54.2 | 77.7 | 66.0$\\pm$0.8 |\n| AdaWorldPolicy | 54.1 | 78.3 | 66.2$\\pm$0.6 |\n| LoCo-WAM | 55.1 | 79.1 | **67.1$\\pm$**3.0 |\n| *LingBot-VA, 16-chunk history* | | | |\n| Base model | 51.8 | 77.3 | 64.5$\\pm$1.2 |\n| LoCo-WAM | 53.3 | 77.3 | **65.3$\\pm$**1.7 |",
        "chinese": "表 4：RoboTwin 2.0。评估最难的 8 个任务：72 块历史优于 16 块历史的 4 个任务、其余 4 个任务，以及全部 8 个任务。\n\n| 方法 | 长历史受益任务（4） | 其它任务（4） | 全部（8） |\n| --- | --- | --- | --- |\n| *已有方法* | | | |\n| $\\pi_{0}$, 引自 [30] | 25.8 | 59.5 | 42.6 |\n| $\\pi_{0.5}$, 引自 [30] | 50.3 | 69.8 | 60.0 |\n| X-VLA [60], 引自 [3] | 58.5 | 69.3 | 63.9 |\n| Fast-WAM [56] | 67.8 | 80.8 | 74.3 |\n| AHA-WAM [6] | 73.3 | 82.8 | 78.0 |\n| Motus [3] | 77.5 | 81.0 | 79.3 |\n| HiLo-WAM-k8 [49] | 80.5 | 79.0 | 79.8 |\n| GeoMem-VLA [58] | 76.5 | 85.0 | 80.8 |\n| Rolling-WAM [61] | 79.5 | 84.5 | 82.0 |\n| StageWAM [33] | 79.5 | 86.3 | 82.9 |\n| LingBot-VA (原报告) [30] | 62.8 | 86.3 | 74.5 |\n| LingBot-VA (重新评估) [7] | 53.3 | 78.3 | 65.8 |\n| *LingBot-VA, 72-块 历史 (默认)* | | | |\n| 基础模型 | 54.2 | 77.7 | 66.0$\\pm$0.8 |\n| AdaWorldPolicy | 54.1 | 78.3 | 66.2$\\pm$0.6 |\n| LoCo-WAM | 55.1 | 79.1 | **67.1$\\pm$**3.0 |\n| *LingBot-VA, 16-块 历史* | | | |\n| 基础模型 | 51.8 | 77.3 | 64.5$\\pm$1.2 |\n| LoCo-WAM | 53.3 | 77.3 | **65.3$\\pm$**1.7 |",
        "evidenceKeys": [
          "loco-wam-b074",
          "S4.T4",
          "Table 4",
          "表 4"
        ]
      },
      {
        "id": "loco-wam-b075",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS2.SSS0.Px4",
        "english": "LingBot-VA on RoboTwin 2.0.",
        "chinese": "LingBot-VA 在 RoboTwin 2.0 上的结果。",
        "evidenceKeys": [
          "loco-wam-b075",
          "S4.SS2.SSS0.Px4"
        ]
      },
      {
        "id": "loco-wam-b076",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS2.SSS0.Px4.p1.1",
        "english": "Table 4 shows that LoCo-WAM also improves LingBot-VA on RoboTwin 2.0.\nOn the 8 tasks with the lowest success rate, it improves LingBot-VA with the default 72-chunk history by 1.1 points, compared with 0.2 points for AdaWorldPolicy.\nWith a 16-chunk history, it improves the base model from 51.8% to 53.3% on the 4 tasks that benefit most from a long history, compared with 54.2% for the 72-chunk history.\nIn contrast, on the other 4 tasks, where the two histories perform alike, it leaves the 16-chunk model unchanged at 77.3%.\nThe gain of LoCo-WAM with a short history is thus concentrated on the tasks that benefit from a long history.",
        "chinese": "表 4 显示，LoCo-WAM 也改善了 RoboTwin 2.0 上的 LingBot-VA。在成功率最低的 8 个任务中，默认 72 块历史的 LingBot-VA 提高 1.1 个百分点，而 AdaWorldPolicy 提高 0.2。16 块历史下，在最受益于长历史的 4 个任务上，基础模型从 51.8% 提高至 53.3%，对比 72 块历史的 54.2%。相反，在两种历史表现相近的另外 4 个任务上，16 块模型仍为 77.3%，没有变化。因此，短历史 LoCo-WAM 的增益集中在那些确实受益于长历史的任务上。",
        "evidenceKeys": [
          "loco-wam-b076",
          "S4.SS2.SSS0.Px4.p1.1"
        ]
      },
      {
        "id": "loco-wam-b077",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS3",
        "english": "4.3 Compute cost",
        "chinese": "4.3 计算成本",
        "evidenceKeys": [
          "loco-wam-b077",
          "S4.SS3",
          "§4.3",
          "Section 4.3"
        ]
      },
      {
        "id": "loco-wam-b078",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS3.p1.1",
        "english": "LoCo-WAM substitutes for a longer history at a moderate cost in latency.\nWith the synchronous update, a decision of LoCo-WAM with 2.4 s of history takes 0.76 s, compared with 0.67 s for the base model with 9.6 s of history, whose success rate it matches, as the latency column of Tab. 1 shows.\nThe asynchronous update of Sec. 3.3 removes the update from the time between observation and action, since it runs while the robot executes the current action chunk.\nWith it, a decision takes 0.62 s with 2.4 s of history and 0.64 s with 4.8 s, less than the 0.67 s of the 9.6 s base model, at success rates of 74.9% and 76.9%, the latter 3.4 points above the 9.6 s base model.\nThe update still runs at every decision, so the compute per decision remains 0.81 s.\nLoCo-WAM increases the peak GPU memory in Tab. 1 from 13.7 to 14.6 GB with 2.4 s of history, for the adapter and its backward pass, compared with 14.0 GB for the base model with 9.6 s and 15.4 GB for AdaWorldPolicy.\nLoCo-WAM also needs no additional offline training, whereas the 9.6 s model is a separately trained model, and RoboTTT requires about 136 GPU-hours of meta-training and takes 1.06 s per decision.",
        "chinese": "LoCo-WAM 以适度的延迟代价替代更长历史。同步更新时，2.4 秒历史的 LoCo-WAM 每次决策耗时 0.76 秒，对比成功率相当的 9.6 秒基础模型的 0.67 秒，见表 1 延迟列。§3.3 的异步更新在机器人执行当前动作块时运行，因此从观察到动作的等待时间中移除了更新部分。使用异步后，2.4 秒与 4.8 秒历史的决策分别耗时 0.62 与 0.64 秒，低于 9.6 秒基础模型的 0.67 秒，成功率分别为 74.9% 和 76.9%；后者比 9.6 秒基础模型高 3.4 个百分点。每次决策仍然执行更新，因此单次决策的计算量仍对应 0.81 秒。表 1 中，2.4 秒历史的峰值 GPU 显存从 13.7 GB 增至 14.6 GB，用于适配器及反向传播；对比 9.6 秒基础模型为 14.0 GB，AdaWorldPolicy 为 15.4 GB。LoCo-WAM 也无需额外离线训练，而 9.6 秒模型需要单独训练，RoboTTT 需要约 136 GPU 小时的元训练，且每次决策耗时 1.06 秒。",
        "evidenceKeys": [
          "loco-wam-b078",
          "S4.SS3.p1.1"
        ]
      },
      {
        "id": "loco-wam-b079",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS4",
        "english": "4.4 Ablations",
        "chinese": "4.4 消融",
        "evidenceKeys": [
          "loco-wam-b079",
          "S4.SS4",
          "§4.4",
          "Section 4.4"
        ]
      },
      {
        "id": "loco-wam-b080",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T5",
        "english": "Table 5: **Ablations on RoboCasa GR-1. Long-WAM with 4.8 s of history.**\n\n| Ablation | Success |\n| --- | --- |\n| LoRA rank $r$ (8 / 16 / 64) | 73.2 / 73.4 / 74.1 |\n| Updates per decision $S_{v}$ (2 / 4) | 73.6 / 73.9 |\n| Learning rate $\\eta_{v}$ ($\\times 1/3$ / $\\times 5/3$) | 72.8 / 77.7 |\n| LoRA placement (SA only / FFN only) | 71.4 / 72.8 |",
        "chinese": "表 5：RoboCasa GR-1 上的消融。使用 4.8 秒历史的 Long-WAM。\n\n| 消融配置 | 成功率 |\n| --- | --- |\n| LoRA 秩 $r$ (8 / 16 / 64) | 73.2 / 73.4 / 74.1 |\n| 每次决策更新步数 $S_{v}$ (2 / 4) | 73.6 / 73.9 |\n| 学习率 $\\eta_{v}$ ($\\times 1/3$ / $\\times 5/3$) | 72.8 / 77.7 |\n| LoRA 插入位置 (仅自注意力 / 仅前馈层) | 71.4 / 72.8 |",
        "evidenceKeys": [
          "loco-wam-b080",
          "S4.T5",
          "Table 5",
          "表 5"
        ]
      },
      {
        "id": "loco-wam-b081",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T6",
        "english": "Table 6: **Which loss to update with, RoboCasa GR-1. Each loss trains a low-rank adapter on the expert it supervises, the video expert for $\\mathcal{L}_{\\text{video}}$ and the action expert for $\\mathcal{L}_{\\text{action}}$. Long-WAM with 2.4 and 4.8 s of history.**\n\n| Loss of the update | 2.4 s | 4.8 s |\n| --- | --- | --- |\n| None, base model | 67.9$\\pm$0.8 | 71.1$\\pm$3.5 |\n| $\\mathcal{L}_{\\text{action}}$, Eq. 4 | 72.2$\\pm$2.1 | 73.3$\\pm$0.4 |\n| $\\mathcal{L}_{\\text{video}}+\\mathcal{L}_{\\text{action}}$, Eq. 3 + Eq. 4 | 72.6$\\pm$1.5 | 73.7$\\pm$2.2 |\n| $\\mathcal{L}_{\\text{video}}$, Eq. 3, LoCo-WAM | **73.6$\\pm$**0.5 | **78.3$\\pm$**1.9 |",
        "chinese": "表 6：RoboCasa GR-1 上使用哪种损失更新。每项损失训练其所监督专家的低秩适配器：$\\mathcal L_{\\mathrm{video}}$ 对应视频专家，$\\mathcal L_{\\mathrm{action}}$ 对应动作专家。使用 2.4 秒和 4.8 秒历史的 Long-WAM。\n\n| 更新损失 | 2.4 秒 | 4.8 秒 |\n| --- | --- | --- |\n| 不更新，基础模型 | 67.9$\\pm$0.8 | 71.1$\\pm$3.5 |\n| $\\mathcal{L}_{\\text{action}}$, 公式 4 | 72.2$\\pm$2.1 | 73.3$\\pm$0.4 |\n| $\\mathcal{L}_{\\text{video}}+\\mathcal{L}_{\\text{action}}$, 公式 3 + 公式 4 | 72.6$\\pm$1.5 | 73.7$\\pm$2.2 |\n| $\\mathcal{L}_{\\text{video}}$, 公式 3, LoCo-WAM | **73.6$\\pm$**0.5 | **78.3$\\pm$**1.9 |",
        "evidenceKeys": [
          "loco-wam-b081",
          "S4.T6",
          "Table 6",
          "表 6"
        ]
      },
      {
        "id": "loco-wam-b082",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS4.p1.1",
        "english": "We ablate LoCo-WAM on Long-WAM on RoboCasa GR-1 in two parts, the configuration of the adapter and its update in Tab. 5, and the loss used for the update in Tab. 6.\nWith 4.8 s of history, the default configuration of Sec. 4.1 reaches 78.3%, and Tab. 5 changes one of its components at a time.\nA sufficiently large learning rate $\\eta_{v}$ is needed, since a three times smaller one lowers the success rate to 72.8%, whereas a larger one keeps it at 77.7%.\nMore update steps on the same training sample do not help, however, as $S_{v}=2$ and $S_{v}=4$ lower the success rate to 73.6% and 73.9%.\nThe adapter needs both the self-attention and the feed-forward layers of the video expert, since either part alone loses most of the gain, with 71.4% and 72.8%.\nThe rank shows no clear trend, and the default $r=32$ performs best.\nAll variants in Tab. 5 remain at or above the base model at 71.1%.",
        "chinese": "我们在 RoboCasa GR-1 的 Long-WAM 上分两部分消融 LoCo-WAM：表 5 研究适配器与更新配置，表 6 研究更新使用的损失。4.8 秒历史下，§4.1 默认配置达到 78.3%；表 5 每次只改变一个组件。足够大的学习率 $\\eta_v$ 是必要的：缩小至三分之一后，成功率降至 72.8%，而更大学习率仍为 77.7%。不过，在同一训练样本上增加更新步数没有帮助：$S_v=2$ 与 $S_v=4$ 分别降至 73.6% 和 73.9%。适配器需要同时作用于视频专家的自注意力和前馈层，只保留其中一类会损失大部分增益，分别为 71.4% 和 72.8%。rank 没有明显单调趋势，默认 $r=32$ 最好。表 5 的全部变体都不低于 71.1% 的基础模型。",
        "evidenceKeys": [
          "loco-wam-b082",
          "S4.SS4.p1.1"
        ]
      },
      {
        "id": "loco-wam-b083",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS4.p2.1",
        "english": "Table 6 updates with the video loss, as in LoCo-WAM, with the action loss, or with both, each training an adapter on the expert it supervises with its own learning rate.\nEvery update improves the base model, but the video loss alone performs best with both history lengths, and adding the action loss to it lowers the success rate from 78.3% to 73.7% with 4.8 s of history.\nThe video update changes the action in two ways in Eq. 9, through the imagined future $\\hat{z}_{t}$ and through the features of the history and the imagined future that the adapted video expert computes, and it thus adapts the action without training the action expert.\nThe action update, in contrast, changes only the action expert, and it affects later decisions only through the executed actions, which change the observed frames in their history.",
        "chinese": "表 6 分别使用 LoCo-WAM 的视频损失、动作损失，以及两者同时更新；每项损失都用自己的学习率训练对应专家的适配器。每种更新都改善了基础模型，但在两种历史长度下，仅视频损失均最好；4.8 秒历史下加入动作损失反而让成功率从 78.3% 降至 73.7%。视频更新通过 Eq.9 中的两条路径改变动作：想象未来 $\\hat z_t$，以及适配后视频专家计算的历史与未来特征；因此它能在不训练动作专家的情况下适配动作。相比之下，动作更新只改变动作专家，对后续决策的影响仅能通过实际动作改变历史中的观察帧来实现。",
        "evidenceKeys": [
          "loco-wam-b083",
          "S4.SS4.p2.1"
        ]
      },
      {
        "id": "loco-wam-b084",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS5",
        "english": "4.5 Analysis of LoCo-WAM",
        "chinese": "4.5 LoCo-WAM 分析",
        "evidenceKeys": [
          "loco-wam-b084",
          "S4.SS5",
          "§4.5",
          "Section 4.5"
        ]
      },
      {
        "id": "loco-wam-b085",
        "sectionId": "S4",
        "kind": "figure-caption",
        "label": "S4.F2",
        "english": "Figure 2: **Prediction and action during an episode. (a) Relative reduction of the video loss on the next chunk. (b) L2 distance between the action chunks with and without the update, and with a random direction of the same norm, averaged over the history lengths. Long-WAM on RoboCasa GR-1.**",
        "chinese": "图 2：回合中的预测与动作。（a）下一动作块上视频损失的相对降低。（b）使用与不使用更新时，动作块之间的 L2 距离，以及同范数随机方向的对应结果，后者在各历史长度上平均。实验使用 RoboCasa GR-1 上的 Long-WAM。",
        "evidenceKeys": [
          "loco-wam-b085",
          "S4.F2",
          "Figure 2",
          "图 2"
        ],
        "imageSrc": "/papers/loco-wam/assets/fig2.svg",
        "imageAlt": "LoCo-WAM 原文 S4.F2"
      },
      {
        "id": "loco-wam-b086",
        "sectionId": "S4",
        "kind": "figure-caption",
        "label": "S4.F3",
        "english": "Figure 3: **Episodes from the same initial state without and with LoCo-WAM. Frames every 2 s. The first decision at which the two runs differ and the frame at which LoCo-WAM completes the task are outlined. Long-WAM with 4.8 s of history on RoboCasa GR-1.**",
        "chinese": "图 3：从相同初始状态出发，不使用与使用 LoCo-WAM 的回合对比。每 2 秒显示一帧。标出两次运行首次产生分歧的决策，以及 LoCo-WAM 完成任务的帧。使用 RoboCasa GR-1 上 4.8 秒历史的 Long-WAM。",
        "evidenceKeys": [
          "loco-wam-b086",
          "S4.F3",
          "Figure 3",
          "图 3"
        ],
        "imageSrc": "/papers/loco-wam/assets/fig3.png",
        "imageAlt": "LoCo-WAM 原文 S4.F3"
      },
      {
        "id": "loco-wam-b087",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS5.p1.1",
        "english": "This section analyzes how test-time training of the video expert improves the action.\nIn a world-action model, the update changes the prediction of the video expert in Eq. 8, and the action expert reads this prediction in Eq. 9.\nWe examine what the update learns from the observed frames, how it affects the action, and how this effect develops over an episode.\nUnless stated otherwise, we use Long-WAM with 4.8 s of history on RoboCasa GR-1, and the appendix reports further analysis.",
        "chinese": "本节分析视频专家的测试时训练如何改善动作。在世界—动作模型中，更新改变 Eq.8 的视频预测，而动作专家在 Eq.9 中读取该预测。我们研究更新从观察帧中学到了什么、怎样影响动作，以及这种影响在回合中如何演变。除特别说明外，使用 RoboCasa GR-1 上 4.8 秒历史的 Long-WAM；附录给出进一步分析。",
        "evidenceKeys": [
          "loco-wam-b087",
          "S4.SS5.p1.1"
        ]
      },
      {
        "id": "loco-wam-b088",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS5.SSS0.Px1",
        "english": "The update improves the prediction of upcoming frames from the observed frames.",
        "chinese": "更新通过观察帧改善了后续帧预测。",
        "evidenceKeys": [
          "loco-wam-b088",
          "S4.SS5.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b089",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS5.SSS0.Px1.p1.1",
        "english": "The update of Eq. 6 trains the video expert on the prediction that $\\operatorname{Rollout}$ performs in Eq. 8, and we first examine whether it improves this prediction on frames that it has not been trained on.\nAt every decision $t$, we measure the relative reduction of the video loss on the next chunk, $1-\\mathcal{L}_{\\text{video}}(\\Phi_{v}+\\Theta_{t})/\\mathcal{L}_{\\text{video}}(\\Phi_{v})$, before this chunk is used for the update.\nIn Fig. 2a, the reduction is close to zero at the start of an episode and increases toward its end, reaching 4.9%, 2.5%, 1.2% and 1.0% in the last tenth for 0, 2.4, 4.8 and 9.6 s of history, which confirms such an improvement.\nWe then determine whether the gain originates from the observed frames or from the update itself, by replacing the targets $z$ of Eq. 3, the latents of these frames, with the prediction of the video expert from the same history $H$.\nWith these targets, the success rate is 70.8%, the level of the base model at 71.1%, which indicates that the gain requires the observed frames.",
        "chinese": "Eq.6 的更新训练了视频专家在 Eq.8 的 $\\operatorname{Rollout}$ 中执行的预测，因此我们首先检验它是否改善尚未用于训练的帧的预测。在每次决策 $t$，下一动作块用于更新之前，我们测量其视频损失相对降低：$1-\\mathcal L_{\\text{video}}(\\Phi_v+\\Theta_t)/\\mathcal L_{\\text{video}}(\\Phi_v)$。图 2a 中，降低幅度在回合开始接近零，随后逐渐增加；在最后十分之一阶段，0、2.4、4.8、9.6 秒历史下分别达到 4.9%、2.5%、1.2%、1.0%，证实了预测改善。接着，为判断增益来自观察帧还是更新本身，我们将 Eq.3 的目标 $z$（这些帧的潜变量）换成视频专家从同一历史 $H$ 得到的预测。使用这类目标时，成功率为 70.8%，与 71.1% 的基础模型相当，说明收益需要真实观察帧。",
        "evidenceKeys": [
          "loco-wam-b089",
          "S4.SS5.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b090",
        "sectionId": "S4",
        "kind": "table",
        "label": "S4.T7",
        "english": "Table 7: **Where the update reaches the action, RoboCasa GR-1. The update $\\Theta_{t}$ is trained as in LoCo-WAM and applied at inference in $\\operatorname{Rollout}$, in $\\operatorname{Denoise}$, or in both; the action expert $\\Phi_{a}$ is unchanged. Long-WAM with 4.8 s of history.**\n\n| Method | Video weights in Rollout (Eq. 8) | Video weights in Denoise (Eq. 9) | Success |\n| --- | --- | --- | --- |\n| Base model | $\\Phi_{v}$ | $\\Phi_{v}$ | 71.1$\\pm$3.5 |\n| Rollout only | $\\Phi_{v}+\\Theta_{t}$ | $\\Phi_{v}$ | 77.6$\\pm$1.7 |\n| Denoise only | $\\Phi_{v}$ | $\\Phi_{v}+\\Theta_{t}$ | 75.4$\\pm$1.9 |\n| LoCo-WAM | $\\Phi_{v}+\\Theta_{t}$ | $\\Phi_{v}+\\Theta_{t}$ | **78.3$\\pm$**1.9 |",
        "chinese": "表 7：RoboCasa GR-1 上，更新从何处作用于动作。$\\Theta_t$ 按 LoCo-WAM 方式训练，推理时用于 $\\operatorname{Rollout}$、$\\operatorname{Denoise}$ 或两者；动作专家 $\\Phi_a$ 不变。使用 4.8 秒历史的 Long-WAM。\n\n| 方法 | Rollout 使用的视频权重 (公式 8) | Denoise 使用的视频权重 (公式 9) | 成功率 |\n| --- | --- | --- | --- |\n| 基础模型 | $\\Phi_{v}$ | $\\Phi_{v}$ | 71.1$\\pm$3.5 |\n| 仅 Rollout | $\\Phi_{v}+\\Theta_{t}$ | $\\Phi_{v}$ | 77.6$\\pm$1.7 |\n| 仅 Denoise | $\\Phi_{v}$ | $\\Phi_{v}+\\Theta_{t}$ | 75.4$\\pm$1.9 |\n| LoCo-WAM | $\\Phi_{v}+\\Theta_{t}$ | $\\Phi_{v}+\\Theta_{t}$ | **78.3$\\pm$**1.9 |",
        "evidenceKeys": [
          "loco-wam-b090",
          "S4.T7",
          "Table 7",
          "表 7"
        ]
      },
      {
        "id": "loco-wam-b091",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS5.SSS0.Px2",
        "english": "The update affects the action through the imagined future and the features.",
        "chinese": "更新通过想象未来与特征影响动作。",
        "evidenceKeys": [
          "loco-wam-b091",
          "S4.SS5.SSS0.Px2"
        ]
      },
      {
        "id": "loco-wam-b092",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS5.SSS0.Px2.p1.1",
        "english": "In Eq. 9, the adapted video expert enters $\\operatorname{Denoise}$ twice, as the source of the imagined future $\\hat{z}_{t}$ and as the network that computes the features of the history and this future, which the action expert reads.\nWe separate the two by applying $\\Theta_{t}$ at inference only in $\\operatorname{Rollout}$ or only in $\\operatorname{Denoise}$, with the update trained as in LoCo-WAM and $\\Phi_{a}$ unchanged.\nTable 7 reports a success rate of 77.6% with $\\Theta_{t}$ in $\\operatorname{Rollout}$ alone and 75.4% with $\\Theta_{t}$ in $\\operatorname{Denoise}$ alone, against 71.1% for the base model and 78.3% with $\\Theta_{t}$ in both.\nBoth therefore contribute to the gain, the imagined future more than the features.",
        "chinese": "在 Eq.9 中，适配后的视频专家以两种方式参与 $\\operatorname{Denoise}$：既是想象未来 $\\hat z_t$ 的来源，也是计算动作专家所读取的历史与未来特征的网络。我们将两者分开，在推理时仅于 $\\operatorname{Rollout}$ 或仅于 $\\operatorname{Denoise}$ 应用 $\\Theta_t$；更新仍按 LoCo-WAM 方式训练，$\\Phi_a$ 不变。表 7 中，仅在 $\\operatorname{Rollout}$ 应用 $\\Theta_t$ 的成功率为 77.6%，仅在 $\\operatorname{Denoise}$ 中应用为 75.4%，对比基础模型 71.1%，两处都应用为 78.3%。因此两条路径都有贡献，想象未来的贡献大于特征。",
        "evidenceKeys": [
          "loco-wam-b092",
          "S4.SS5.SSS0.Px2.p1.1"
        ]
      },
      {
        "id": "loco-wam-b093",
        "sectionId": "S4",
        "kind": "heading",
        "label": "S4.SS5.SSS0.Px3",
        "english": "The gain depends on updating throughout the episode.",
        "chinese": "收益依赖在整个回合中持续更新。",
        "evidenceKeys": [
          "loco-wam-b093",
          "S4.SS5.SSS0.Px3"
        ]
      },
      {
        "id": "loco-wam-b094",
        "sectionId": "S4",
        "kind": "paragraph",
        "label": "S4.SS5.SSS0.Px3.p1.1",
        "english": "The improvement of the prediction in Fig. 2a increases over an episode, and we study whether the change of the action also increases as the updates accumulate.\nAt every decision $t$, we measure this change as the L2 distance between the action chunks $a_{t}$ sampled with $\\Phi_{v}+\\Theta_{t}$ and with $\\Phi_{v}$ for the same history and noise.\nIn Fig. 2b, this distance increases toward the end of the episode for every history length, whereas a random direction with the norm of $\\Theta_{t}$, averaged over the history lengths, keeps it at its initial value, which shows that the change of the action accumulates with the learned updates.\nSince such a random direction leaves the action nearly unchanged, we scale it to match the change of the imagined future under $\\Theta_{t}$ and evaluate whether, at this size, a random change also yields the gain.\nThe scaled random direction reaches 71.1%, the level of the base model, which indicates that the gain requires the change learned by the update.\nFinally, we examine whether an adapter learned early in the episode suffices, by stopping the update after 4, 12 or 24 decisions and keeping $\\Theta_{t}$ fixed afterward.\nThe success rate then decreases to 72.9%, 71.9% and 71.7%, and the gain therefore depends on updating throughout the episode.\nFigure 3 shows two episodes from the same initial state in which the trajectories separate after a few seconds and only LoCo-WAM completes the task.",
        "chinese": "图 2a 的预测改善随回合推进而增加，因此我们研究动作变化是否也随着更新累积而增大。在每次决策 $t$，使用相同历史与噪声，分别由 $\\Phi_v+\\Theta_t$ 和 $\\Phi_v$ 采样动作块 $a_t$，以两者的 L2 距离衡量变化。图 2b 中，各历史长度下的距离均向回合末尾增加；而与 $\\Theta_t$ 同范数的随机方向在历史长度上平均后，仍保持初始水平，说明动作变化随学得更新累积。由于这样的随机方向几乎不改变动作，我们进一步将其缩放，使想象未来的变化幅度与 $\\Theta_t$ 相当，检验这种规模的随机变化是否也有收益。缩放后的随机方向成功率为 71.1%，与基础模型相同，说明收益依赖更新学到的变化。最后，我们测试仅在回合早期学得适配器是否足够：在第 4、12、24 次决策后停止更新，随后固定 $\\Theta_t$。成功率分别降至 72.9%、71.9%、71.7%，说明收益需要贯穿回合的持续更新。图 3 展示从相同初态出发的两组回合，轨迹在几秒后分离，只有 LoCo-WAM 完成任务。",
        "evidenceKeys": [
          "loco-wam-b094",
          "S4.SS5.SSS0.Px3.p1.1"
        ]
      }
    ]
  },
  {
    "id": "S5",
    "titleEn": "5 Conclusion",
    "titleZh": "5 结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b095",
        "sectionId": "S5",
        "kind": "heading",
        "label": "S5",
        "english": "5 Conclusion",
        "chinese": "5 结论",
        "evidenceKeys": [
          "loco-wam-b095",
          "S5",
          "§5",
          "Section 5"
        ]
      },
      {
        "id": "loco-wam-b096",
        "sectionId": "S5",
        "kind": "paragraph",
        "label": "S5.p1.1",
        "english": "We presented LoCo-WAM, which trains the video expert of a world-action model at test time with its own video loss on the observed frames, while keeping the architecture and the history length of the model.\nOn two world-action models and four simulation benchmarks, LoCo-WAM improves the base model on all of them, and on RoboCasa GR-1, a model with 2.4 s of history matches the base model with 9.6 s, and a model with 4.8 s exceeds it by 4.8 points.\nOur analysis shows that the update learns from the observed frames to predict upcoming frames, and that it affects the action mainly through the imagined future.\nThis change of the action accumulates over the episode and depends on updating throughout it.\nIn a world-action model, the environment provides the targets of the video loss at every decision, and LoCo-WAM shows that training on these targets at test time enables a short history to reach the performance of a longer one.",
        "chinese": "本文提出 LoCo-WAM：在测试时用实际观察帧上的自身视频损失训练世界—动作模型的视频专家，同时保持模型架构和历史长度。在两个世界—动作模型与四个仿真基准上，LoCo-WAM 均改善基础模型；在 RoboCasa GR-1 中，2.4 秒历史模型达到 9.6 秒基础模型的水平，4.8 秒历史模型超过后者 4.8 个百分点。分析表明，更新从观察帧中学习以预测后续帧，并主要通过想象未来影响动作。这种动作变化随回合累积，且依赖整个回合内的持续更新。在世界—动作模型中，环境在每次决策后提供视频损失的目标；LoCo-WAM 表明，测试时利用这些目标训练，能让短历史达到更长历史的性能。",
        "evidenceKeys": [
          "loco-wam-b096",
          "S5.p1.1"
        ]
      }
    ]
  },
  {
    "id": "bib",
    "titleEn": "References",
    "titleZh": "参考文献（书目信息保留英文原文）",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "loco-wam-b097",
        "sectionId": "bib",
        "kind": "heading",
        "label": "bib",
        "english": "References",
        "chinese": "参考文献（书目信息保留英文原文）",
        "evidenceKeys": [
          "loco-wam-b097",
          "bib"
        ]
      },
      {
        "id": "loco-wam-b098",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib1",
        "english": "[1]\n\nZechen Bai, Chen Gao, and Mike Zheng Shou.\n\n\nEvolve-vla: Test-time training from environment feedback for vision-language-action models.\n\n\n*arXiv preprint arXiv:2512.14666*, 2025.",
        "chinese": "[1]\n\nZechen Bai, Chen Gao, and Mike Zheng Shou.\n\n\nEvolve-vla: Test-time training from environment feedback for vision-language-action models.\n\n\n*arXiv preprint arXiv:2512.14666*, 2025.",
        "evidenceKeys": [
          "loco-wam-b098",
          "bib.bib1"
        ]
      },
      {
        "id": "loco-wam-b099",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib2",
        "english": "[2]\n\nAli Behrouz, Peilin Zhong, and Vahab Mirrokni.\n\n\nTitans: Learning to memorize at test time.\n\n\n*arXiv preprint arXiv:2501.00663*, 2024.",
        "chinese": "[2]\n\nAli Behrouz, Peilin Zhong, and Vahab Mirrokni.\n\n\nTitans: Learning to memorize at test time.\n\n\n*arXiv preprint arXiv:2501.00663*, 2024.",
        "evidenceKeys": [
          "loco-wam-b099",
          "bib.bib2"
        ]
      },
      {
        "id": "loco-wam-b100",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib3",
        "english": "[3]\n\nHongzhe Bi, Hengkai Tan, Shenghao Xie, Zeyuan Wang, Shuhe Huang, Haitian Liu, Ruowen Zhao, Yao Feng, Chendong Xiang, Yinze Rong, et al.\n\n\nMotus: A unified latent action world model.\n\n\n*arXiv preprint arXiv:2512.13030*, 2025.",
        "chinese": "[3]\n\nHongzhe Bi, Hengkai Tan, Shenghao Xie, Zeyuan Wang, Shuhe Huang, Haitian Liu, Ruowen Zhao, Yao Feng, Chendong Xiang, Yinze Rong, et al.\n\n\nMotus: A unified latent action world model.\n\n\n*arXiv preprint arXiv:2512.13030*, 2025.",
        "evidenceKeys": [
          "loco-wam-b100",
          "bib.bib3"
        ]
      },
      {
        "id": "loco-wam-b101",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib4",
        "english": "[4]\n\nJohan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi Fan, Yu Fang, Dieter Fox, Fengyuan Hu, Spencer Huang, et al.\n\n\nGr00t n1: An open foundation model for generalist humanoid robots.\n\n\n*arXiv preprint arXiv:2503.14734*, 2025.",
        "chinese": "[4]\n\nJohan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi Fan, Yu Fang, Dieter Fox, Fengyuan Hu, Spencer Huang, et al.\n\n\nGr00t n1: An open foundation model for generalist humanoid robots.\n\n\n*arXiv preprint arXiv:2503.14734*, 2025.",
        "evidenceKeys": [
          "loco-wam-b101",
          "bib.bib4"
        ]
      },
      {
        "id": "loco-wam-b102",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib5",
        "english": "[5]\n\nKevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, et al.\n\n\n$\\pi_{0}$: A vision-language-action flow model for general robot control.\n\n\n*arXiv preprint arXiv:2410.24164*, 2024.",
        "chinese": "[5]\n\nKevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, et al.\n\n\n$\\pi_{0}$: A vision-language-action flow model for general robot control.\n\n\n*arXiv preprint arXiv:2410.24164*, 2024.",
        "evidenceKeys": [
          "loco-wam-b102",
          "bib.bib5"
        ]
      },
      {
        "id": "loco-wam-b103",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib6",
        "english": "[6]\n\nJisong Cai, Long Ling, Shiwei Chu, Zhongshan Liu, Jiayue Kang, Zhixuan Liang, Wenjie Xu, Yinan Mao, Weinan Zhang, Xiaokang Yang, et al.\n\n\nAha-wam:asynchronous horizon-adaptive world-action modeling with observation-guided context routing.\n\n\n*arXiv preprint arXiv:2606.09811*, 2026.",
        "chinese": "[6]\n\nJisong Cai, Long Ling, Shiwei Chu, Zhongshan Liu, Jiayue Kang, Zhixuan Liang, Wenjie Xu, Yinan Mao, Weinan Zhang, Xiaokang Yang, et al.\n\n\nAha-wam:asynchronous horizon-adaptive world-action modeling with observation-guided context routing.\n\n\n*arXiv preprint arXiv:2606.09811*, 2026.",
        "evidenceKeys": [
          "loco-wam-b103",
          "bib.bib6"
        ]
      },
      {
        "id": "loco-wam-b104",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib7",
        "english": "[7]\n\nJialei Chen, Kai Wang, Kang Chen, Shuaihang Chen, Feng Gao, Wenhao Tang, Zhiyuan Li, Weilin Liu, Zhuyu Yao, Boxun Li, et al.\n\n\nLawam: Latent world action models for efficient dynamics-aware robot policies.\n\n\n*arXiv preprint arXiv:2606.15768*, 2026.",
        "chinese": "[7]\n\nJialei Chen, Kai Wang, Kang Chen, Shuaihang Chen, Feng Gao, Wenhao Tang, Zhiyuan Li, Weilin Liu, Zhuyu Yao, Boxun Li, et al.\n\n\nLawam: Latent world action models for efficient dynamics-aware robot policies.\n\n\n*arXiv preprint arXiv:2606.15768*, 2026.",
        "evidenceKeys": [
          "loco-wam-b104",
          "bib.bib7"
        ]
      },
      {
        "id": "loco-wam-b105",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib8",
        "english": "[8]\n\nTianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al.\n\n\nRobotwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.\n\n\n*arXiv preprint arXiv:2506.18088*, 2025.",
        "chinese": "[8]\n\nTianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al.\n\n\nRobotwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation.\n\n\n*arXiv preprint arXiv:2506.18088*, 2025.",
        "evidenceKeys": [
          "loco-wam-b105",
          "bib.bib8"
        ]
      },
      {
        "id": "loco-wam-b106",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib9",
        "english": "[9]\n\nSheng Cheng, Deqian Kong, Jianwen Xie, Kookjin Lee, Ying Nian Wu, and Yezhou Yang.\n\n\nLatent space energy-based neural ODEs.\n\n\n*Transactions on Machine Learning Research*, 2025.",
        "chinese": "[9]\n\nSheng Cheng, Deqian Kong, Jianwen Xie, Kookjin Lee, Ying Nian Wu, and Yezhou Yang.\n\n\nLatent space energy-based neural ODEs.\n\n\n*Transactions on Machine Learning Research*, 2025.",
        "evidenceKeys": [
          "loco-wam-b106",
          "bib.bib9"
        ]
      },
      {
        "id": "loco-wam-b107",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib10",
        "english": "[10]\n\nCheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchfiel, Russ Tedrake, and Shuran Song.\n\n\nDiffusion policy: Visuomotor policy learning via action diffusion.\n\n\n*arXiv preprint arXiv:2303.04137*, 2023.",
        "chinese": "[10]\n\nCheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchfiel, Russ Tedrake, and Shuran Song.\n\n\nDiffusion policy: Visuomotor policy learning via action diffusion.\n\n\n*arXiv preprint arXiv:2303.04137*, 2023.",
        "evidenceKeys": [
          "loco-wam-b107",
          "bib.bib10"
        ]
      },
      {
        "id": "loco-wam-b108",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib11",
        "english": "[11]\n\nNhat Chung, Taisei Hanyu, Toan Nguyen, Huy Le, Frederick Bumgarner, Duy Minh Ho Nguyen, Khoa Vo, Kashu Yamazaki, Chase Rainwater, Tung Kieu, et al.\n\n\nRethinking progression of memory state in robotic manipulation: An object-centric perspective.\n\n\n*arXiv preprint arXiv:2511.11478*, 2025.",
        "chinese": "[11]\n\nNhat Chung, Taisei Hanyu, Toan Nguyen, Huy Le, Frederick Bumgarner, Duy Minh Ho Nguyen, Khoa Vo, Kashu Yamazaki, Chase Rainwater, Tung Kieu, et al.\n\n\nRethinking progression of memory state in robotic manipulation: An object-centric perspective.\n\n\n*arXiv preprint arXiv:2511.11478*, 2025.",
        "evidenceKeys": [
          "loco-wam-b108",
          "bib.bib11"
        ]
      },
      {
        "id": "loco-wam-b109",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib12",
        "english": "[12]\n\nKaran Dalal, Daniel Koceja, Gashon Hussein, Jiarui Xu, Yue Zhao, Youjin Song, Shihao Han, Ka Chun Cheung, Jan Kautz, Carlos Guestrin, et al.\n\n\nOne-minute video generation with test-time training.\n\n\n*arXiv preprint arXiv:2504.05298*, 2025.",
        "chinese": "[12]\n\nKaran Dalal, Daniel Koceja, Gashon Hussein, Jiarui Xu, Yue Zhao, Youjin Song, Shihao Han, Ka Chun Cheung, Jan Kautz, Carlos Guestrin, et al.\n\n\nOne-minute video generation with test-time training.\n\n\n*arXiv preprint arXiv:2504.05298*, 2025.",
        "evidenceKeys": [
          "loco-wam-b109",
          "bib.bib12"
        ]
      },
      {
        "id": "loco-wam-b110",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib13",
        "english": "[13]\n\nYilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Joshua B. Tenenbaum, Dale Schuurmans, and Pieter Abbeel.\n\n\nLearning universal policies via text-guided video generation.\n\n\n*arXiv preprint arXiv:2302.00111*, 2023.",
        "chinese": "[13]\n\nYilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Joshua B. Tenenbaum, Dale Schuurmans, and Pieter Abbeel.\n\n\nLearning universal policies via text-guided video generation.\n\n\n*arXiv preprint arXiv:2302.00111*, 2023.",
        "evidenceKeys": [
          "loco-wam-b110",
          "bib.bib13"
        ]
      },
      {
        "id": "loco-wam-b111",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib14",
        "english": "[14]\n\nYusen Feng, Bingchen Han, Jiangran Lyu, Kai Liu, Yixin Zheng, Yuxuan Wan, Weiheng Liu, Sun Han, Ruiqin Li, Yulong Zhang, et al.\n\n\nWam-ttt: Steering world-action models by watching human play at test time.\n\n\n*arXiv preprint arXiv:2607.06988*, 2026.",
        "chinese": "[14]\n\nYusen Feng, Bingchen Han, Jiangran Lyu, Kai Liu, Yixin Zheng, Yuxuan Wan, Weiheng Liu, Sun Han, Ruiqin Li, Yulong Zhang, et al.\n\n\nWam-ttt: Steering world-action models by watching human play at test time.\n\n\n*arXiv preprint arXiv:2607.06988*, 2026.",
        "evidenceKeys": [
          "loco-wam-b111",
          "bib.bib14"
        ]
      },
      {
        "id": "loco-wam-b112",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib15",
        "english": "[15]\n\nYossi Gandelsman, Yu Sun, Xinlei Chen, and Alexei A. Efros.\n\n\nTest-time training with masked autoencoders.\n\n\n*arXiv preprint arXiv:2209.07522*, 2022.",
        "chinese": "[15]\n\nYossi Gandelsman, Yu Sun, Xinlei Chen, and Alexei A. Efros.\n\n\nTest-time training with masked autoencoders.\n\n\n*arXiv preprint arXiv:2209.07522*, 2022.",
        "evidenceKeys": [
          "loco-wam-b112",
          "bib.bib15"
        ]
      },
      {
        "id": "loco-wam-b113",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib16",
        "english": "[16]\n\nNicklas Hansen, Rishabh Jangir, Yu Sun, Guillem Alenyà, Pieter Abbeel, Alexei A. Efros, Lerrel Pinto, and Xiaolong Wang.\n\n\nSelf-supervised policy adaptation during deployment.\n\n\n*arXiv preprint arXiv:2007.04309*, 2020.",
        "chinese": "[16]\n\nNicklas Hansen, Rishabh Jangir, Yu Sun, Guillem Alenyà, Pieter Abbeel, Alexei A. Efros, Lerrel Pinto, and Xiaolong Wang.\n\n\nSelf-supervised policy adaptation during deployment.\n\n\n*arXiv preprint arXiv:2007.04309*, 2020.",
        "evidenceKeys": [
          "loco-wam-b113",
          "bib.bib16"
        ]
      },
      {
        "id": "loco-wam-b114",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib17",
        "english": "[17]\n\nYining Hong, Beide Liu, Maxine Wu, Yuanhao Zhai, Kai-Wei Chang, Linjie Li, Kevin Lin, Chung-Ching Lin, Jianfeng Wang, Zhengyuan Yang, et al.\n\n\nSlowfast-vgen: Slow-fast learning for action-driven long video generation.\n\n\n*arXiv preprint arXiv:2410.23277*, 2024.",
        "chinese": "[17]\n\nYining Hong, Beide Liu, Maxine Wu, Yuanhao Zhai, Kai-Wei Chang, Linjie Li, Kevin Lin, Chung-Ching Lin, Jianfeng Wang, Zhengyuan Yang, et al.\n\n\nSlowfast-vgen: Slow-fast learning for action-driven long video generation.\n\n\n*arXiv preprint arXiv:2410.23277*, 2024.",
        "evidenceKeys": [
          "loco-wam-b114",
          "bib.bib17"
        ]
      },
      {
        "id": "loco-wam-b115",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib18",
        "english": "[18]\n\nEdward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen.\n\n\nLoRA: Low-rank adaptation of large language models.\n\n\nIn *International Conference on Learning Representations*, 2022.",
        "chinese": "[18]\n\nEdward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen.\n\n\nLoRA: Low-rank adaptation of large language models.\n\n\nIn *International Conference on Learning Representations*, 2022.",
        "evidenceKeys": [
          "loco-wam-b115",
          "bib.bib18"
        ]
      },
      {
        "id": "loco-wam-b116",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib19",
        "english": "[19]\n\nYucheng Hu, Yanjiang Guo, Pengchao Wang, Xiaoyu Chen, Yen-Jen Wang, Jianke Zhang, Koushil Sreenath, Chaochao Lu, and Jianyu Chen.\n\n\nVideo prediction policy: A generalist robot policy with predictive visual representations.\n\n\n*arXiv preprint arXiv:2412.14803*, 2024.",
        "chinese": "[19]\n\nYucheng Hu, Yanjiang Guo, Pengchao Wang, Xiaoyu Chen, Yen-Jen Wang, Jianke Zhang, Koushil Sreenath, Chaochao Lu, and Jianyu Chen.\n\n\nVideo prediction policy: A generalist robot policy with predictive visual representations.\n\n\n*arXiv preprint arXiv:2412.14803*, 2024.",
        "evidenceKeys": [
          "loco-wam-b116",
          "bib.bib19"
        ]
      },
      {
        "id": "loco-wam-b117",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib20",
        "english": "[20]\n\nYutong Hu, Fengjiao Chen, Xuezhi Cao, and Renaud Detry.\n\n\n2am: Grounding agent-side memory as guidance for steerable action models in long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2609.11308*, 2026.",
        "chinese": "[20]\n\nYutong Hu, Fengjiao Chen, Xuezhi Cao, and Renaud Detry.\n\n\n2am: Grounding agent-side memory as guidance for steerable action models in long-horizon manipulation.\n\n\n*arXiv preprint arXiv:2609.11308*, 2026.",
        "evidenceKeys": [
          "loco-wam-b117",
          "bib.bib20"
        ]
      },
      {
        "id": "loco-wam-b118",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib21",
        "english": "[21]\n\nWei Huang, Bohan Zhang, Chenzhi Liu, Isabella Liu, Shuai Yang, Weian Mao, Luozhou Wang, Yicheng Xiao, Weifeng Lin, Qixin Hu, et al.\n\n\nLong-wam: Scaling the context of world-action models.\n\n\n*arXiv preprint arXiv:2610.10528*, 2026.",
        "chinese": "[21]\n\nWei Huang, Bohan Zhang, Chenzhi Liu, Isabella Liu, Shuai Yang, Weian Mao, Luozhou Wang, Yicheng Xiao, Weifeng Lin, Qixin Hu, et al.\n\n\nLong-wam: Scaling the context of world-action models.\n\n\n*arXiv preprint arXiv:2610.10528*, 2026.",
        "evidenceKeys": [
          "loco-wam-b118",
          "bib.bib21"
        ]
      },
      {
        "id": "loco-wam-b119",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib22",
        "english": "[22]\n\nPhysical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, et al.\n\n\n$\\pi_{0.5}$: a vision-language-action model with open-world generalization.\n\n\n*arXiv preprint arXiv:2504.16054*, 2025.",
        "chinese": "[22]\n\nPhysical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, et al.\n\n\n$\\pi_{0.5}$: a vision-language-action model with open-world generalization.\n\n\n*arXiv preprint arXiv:2504.16054*, 2025.",
        "evidenceKeys": [
          "loco-wam-b119",
          "bib.bib22"
        ]
      },
      {
        "id": "loco-wam-b120",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib23",
        "english": "[23]\n\nYunfan Jiang, Yevgen Chebotar, Ruijie Zheng, Fengyuan Hu, Yunhao Ge, Jimmy Wu, Tianyuan Dai, Scott Reed, Li Fei-Fei, Yuke Zhu, et al.\n\n\nRobottt: Context scaling for robot policies.\n\n\n*arXiv preprint arXiv:2607.15275*, 2026.",
        "chinese": "[23]\n\nYunfan Jiang, Yevgen Chebotar, Ruijie Zheng, Fengyuan Hu, Yunhao Ge, Jimmy Wu, Tianyuan Dai, Scott Reed, Li Fei-Fei, Yuke Zhu, et al.\n\n\nRobottt: Context scaling for robot policies.\n\n\n*arXiv preprint arXiv:2607.15275*, 2026.",
        "evidenceKeys": [
          "loco-wam-b120",
          "bib.bib23"
        ]
      },
      {
        "id": "loco-wam-b121",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib24",
        "english": "[24]\n\nMoo Jin Kim, Yihuai Gao, Tsung-Yi Lin, Yen-Chen Lin, Yunhao Ge, Grace Lam, Percy Liang, Shuran Song, Ming-Yu Liu, Chelsea Finn, et al.\n\n\nCosmos policy: Fine-tuning video models for visuomotor control and planning.\n\n\n*arXiv preprint arXiv:2601.16163*, 2026a.",
        "chinese": "[24]\n\nMoo Jin Kim, Yihuai Gao, Tsung-Yi Lin, Yen-Chen Lin, Yunhao Ge, Grace Lam, Percy Liang, Shuran Song, Ming-Yu Liu, Chelsea Finn, et al.\n\n\nCosmos policy: Fine-tuning video models for visuomotor control and planning.\n\n\n*arXiv preprint arXiv:2601.16163*, 2026a.",
        "evidenceKeys": [
          "loco-wam-b121",
          "bib.bib24"
        ]
      },
      {
        "id": "loco-wam-b122",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib25",
        "english": "[25]\n\nTaeyoung Kim, Junyoung Sung, Heeseung Kwon, Minseop Kim, and Jinwoo Shin.\n\n\nAdapting video models for robot control via motion-guided asymmetric prediction.\n\n\n*arXiv preprint arXiv:2610.36624*, 2026b.",
        "chinese": "[25]\n\nTaeyoung Kim, Junyoung Sung, Heeseung Kwon, Minseop Kim, and Jinwoo Shin.\n\n\nAdapting video models for robot control via motion-guided asymmetric prediction.\n\n\n*arXiv preprint arXiv:2610.36624*, 2026b.",
        "evidenceKeys": [
          "loco-wam-b122",
          "bib.bib25"
        ]
      },
      {
        "id": "loco-wam-b123",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib26",
        "english": "[26]\n\nDeqian Kong, Dehong Xu, Minglu Zhao, Bo Pang, Jianwen Xie, Andrew Lizarraga, Yuhao Huang, Sirui Xie, and Ying Nian Wu.\n\n\nLatent plan transformer for trajectory abstraction: Planning as latent space inference.\n\n\n*Advances in Neural Information Processing Systems*, 37:123379–123401, 2024.",
        "chinese": "[26]\n\nDeqian Kong, Dehong Xu, Minglu Zhao, Bo Pang, Jianwen Xie, Andrew Lizarraga, Yuhao Huang, Sirui Xie, and Ying Nian Wu.\n\n\nLatent plan transformer for trajectory abstraction: Planning as latent space inference.\n\n\n*Advances in Neural Information Processing Systems*, 37:123379–123401, 2024.",
        "evidenceKeys": [
          "loco-wam-b123",
          "bib.bib26"
        ]
      },
      {
        "id": "loco-wam-b124",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib27",
        "english": "[27]\n\nDeqian Kong, Guangyan Sun, Sheng Cheng, Sirui Xie, Bo Pang, Jianwen Xie, Tony Geng, Caiwen Ding, and Ying Nian Wu.\n\n\nLearning to plan from random exploration.\n\n\n*arXiv preprint arXiv:2609.38383*, 2026.",
        "chinese": "[27]\n\nDeqian Kong, Guangyan Sun, Sheng Cheng, Sirui Xie, Bo Pang, Jianwen Xie, Tony Geng, Caiwen Ding, and Ying Nian Wu.\n\n\nLearning to plan from random exploration.\n\n\n*arXiv preprint arXiv:2609.38383*, 2026.",
        "evidenceKeys": [
          "loco-wam-b124",
          "bib.bib27"
        ]
      },
      {
        "id": "loco-wam-b125",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib28",
        "english": "[28]\n\nBen Krause, Emmanuel Kahembwe, Iain Murray, and Steve Renals.\n\n\nDynamic evaluation of neural sequence models.\n\n\nIn *Proceedings of the 35th International Conference on Machine Learning*, pages 2766–2775, 2018.",
        "chinese": "[28]\n\nBen Krause, Emmanuel Kahembwe, Iain Murray, and Steve Renals.\n\n\nDynamic evaluation of neural sequence models.\n\n\nIn *Proceedings of the 35th International Conference on Machine Learning*, pages 2766–2775, 2018.",
        "evidenceKeys": [
          "loco-wam-b125",
          "bib.bib28"
        ]
      },
      {
        "id": "loco-wam-b126",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib29",
        "english": "[29]\n\nAhin Lee, Jinwoo Seo, Youngsoo Jang, and Taesik Gong.\n\n\nAdapting vision-language-action models to unknown visual disruptions during execution.\n\n\n*arXiv preprint arXiv:2610.07946*, 2026.",
        "chinese": "[29]\n\nAhin Lee, Jinwoo Seo, Youngsoo Jang, and Taesik Gong.\n\n\nAdapting vision-language-action models to unknown visual disruptions during execution.\n\n\n*arXiv preprint arXiv:2610.07946*, 2026.",
        "evidenceKeys": [
          "loco-wam-b126",
          "bib.bib29"
        ]
      },
      {
        "id": "loco-wam-b127",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib30",
        "english": "[30]\n\nLin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, et al.\n\n\nCausal world modeling for robot control.\n\n\n*arXiv preprint arXiv:2601.21998*, 2026.",
        "chinese": "[30]\n\nLin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, et al.\n\n\nCausal world modeling for robot control.\n\n\n*arXiv preprint arXiv:2601.21998*, 2026.",
        "evidenceKeys": [
          "loco-wam-b127",
          "bib.bib30"
        ]
      },
      {
        "id": "loco-wam-b128",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib31",
        "english": "[31]\n\nShuang Li, Yihuai Gao, Dorsa Sadigh, and Shuran Song.\n\n\nUnified video action model.\n\n\n*arXiv preprint arXiv:2503.00200*, 2025.",
        "chinese": "[31]\n\nShuang Li, Yihuai Gao, Dorsa Sadigh, and Shuran Song.\n\n\nUnified video action model.\n\n\n*arXiv preprint arXiv:2503.00200*, 2025.",
        "evidenceKeys": [
          "loco-wam-b128",
          "bib.bib31"
        ]
      },
      {
        "id": "loco-wam-b129",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib32",
        "english": "[32]\n\nChangyu Liu, Yiyang Liu, Taowen Wang, Qiao Zhuang, James Chenhao Liang, Wenhao Yang, Renjing Xu, Qifan Wang, Dongfang Liu, and Cheng Han.\n\n\nOn-the-fly vla adaptation via test-time reinforcement learning.\n\n\n*arXiv preprint arXiv:2601.06748*, 2026a.",
        "chinese": "[32]\n\nChangyu Liu, Yiyang Liu, Taowen Wang, Qiao Zhuang, James Chenhao Liang, Wenhao Yang, Renjing Xu, Qifan Wang, Dongfang Liu, and Cheng Han.\n\n\nOn-the-fly vla adaptation via test-time reinforcement learning.\n\n\n*arXiv preprint arXiv:2601.06748*, 2026a.",
        "evidenceKeys": [
          "loco-wam-b129",
          "bib.bib32"
        ]
      },
      {
        "id": "loco-wam-b130",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib33",
        "english": "[33]\n\nXiao Liu, Yuguang Yang, Xi Wang, Kai Jiang, Cheng Chi, Yong Xu, Wenchao Ding, Yilun Chen, and Yan Wang.\n\n\nStagewam: Joint-embedding stage prediction for world-action models in robot manipulation.\n\n\n*arXiv preprint arXiv:2608.10780*, 2026b.",
        "chinese": "[33]\n\nXiao Liu, Yuguang Yang, Xi Wang, Kai Jiang, Cheng Chi, Yong Xu, Wenchao Ding, Yilun Chen, and Yan Wang.\n\n\nStagewam: Joint-embedding stage prediction for world-action models in robot manipulation.\n\n\n*arXiv preprint arXiv:2608.10780*, 2026b.",
        "evidenceKeys": [
          "loco-wam-b130",
          "bib.bib33"
        ]
      },
      {
        "id": "loco-wam-b131",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib34",
        "english": "[34]\n\nTeli Ma, Jia Zheng, Zifan Wang, Chunli Jiang, Andy Cui, Junwei Liang, and Shuo Yang.\n\n\nDit4dit: Jointly modeling video dynamics and actions for generalizable robot control.\n\n\n*arXiv preprint arXiv:2603.10448*, 2026.",
        "chinese": "[34]\n\nTeli Ma, Jia Zheng, Zifan Wang, Chunli Jiang, Andy Cui, Junwei Liang, and Shuo Yang.\n\n\nDit4dit: Jointly modeling video dynamics and actions for generalizable robot control.\n\n\n*arXiv preprint arXiv:2603.10448*, 2026.",
        "evidenceKeys": [
          "loco-wam-b131",
          "bib.bib34"
        ]
      },
      {
        "id": "loco-wam-b132",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib35",
        "english": "[35]\n\nJames L. McClelland, Bruce L. McNaughton, and Randall C. O’Reilly.\n\n\nWhy there are complementary learning systems in the hippocampus and neocortex: Insights from the successes and failures of connectionist models of learning and memory.\n\n\n*Psychological Review*, 102(3):419–457, 1995.",
        "chinese": "[35]\n\nJames L. McClelland, Bruce L. McNaughton, and Randall C. O’Reilly.\n\n\nWhy there are complementary learning systems in the hippocampus and neocortex: Insights from the successes and failures of connectionist models of learning and memory.\n\n\n*Psychological Review*, 102(3):419–457, 1995.",
        "evidenceKeys": [
          "loco-wam-b132",
          "bib.bib35"
        ]
      },
      {
        "id": "loco-wam-b133",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib36",
        "english": "[36]\n\nSoroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.\n\n\nRobocasa365: A large-scale simulation framework for training and benchmarking generalist robots.\n\n\n*arXiv preprint arXiv:2603.04356*, 2026.",
        "chinese": "[36]\n\nSoroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.\n\n\nRobocasa365: A large-scale simulation framework for training and benchmarking generalist robots.\n\n\n*arXiv preprint arXiv:2603.04356*, 2026.",
        "evidenceKeys": [
          "loco-wam-b133",
          "bib.bib36"
        ]
      },
      {
        "id": "loco-wam-b134",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib37",
        "english": "[37]\n\nDonghun Noh, Deqian Kong, Minglu Zhao, Andrew Lizarraga, Jianwen Xie, Ying Nian Wu, and Dennis Hong.\n\n\nLatent adaptive planner for dynamic manipulation.\n\n\nIn *Conference on Robot Learning*, pages 2430–2448. PMLR, 2025.",
        "chinese": "[37]\n\nDonghun Noh, Deqian Kong, Minglu Zhao, Andrew Lizarraga, Jianwen Xie, Ying Nian Wu, and Dennis Hong.\n\n\nLatent adaptive planner for dynamic manipulation.\n\n\nIn *Conference on Robot Learning*, pages 2430–2448. PMLR, 2025.",
        "evidenceKeys": [
          "loco-wam-b134",
          "bib.bib37"
        ]
      },
      {
        "id": "loco-wam-b135",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib38",
        "english": "[38]\n\nSangwu Park, Wonjoong Kim, Yeonjun In, Sein Kim, Hongseok Kang, and Chanyoung Park.\n\n\nTest-time training for visual foresight vision-language-action models.\n\n\n*arXiv preprint arXiv:2605.08215*, 2026.",
        "chinese": "[38]\n\nSangwu Park, Wonjoong Kim, Yeonjun In, Sein Kim, Hongseok Kang, and Chanyoung Park.\n\n\nTest-time training for visual foresight vision-language-action models.\n\n\n*arXiv preprint arXiv:2605.08215*, 2026.",
        "evidenceKeys": [
          "loco-wam-b135",
          "bib.bib38"
        ]
      },
      {
        "id": "loco-wam-b136",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib39",
        "english": "[39]\n\nBo-Kai Ruan, Teng-Fang Hsiao, Ling Lo, and Hong-Han Shuai.\n\n\nIs the future compatible? diagnosing dynamic consistency in world action models.\n\n\n*arXiv preprint arXiv:2605.07514*, 2026.",
        "chinese": "[39]\n\nBo-Kai Ruan, Teng-Fang Hsiao, Ling Lo, and Hong-Han Shuai.\n\n\nIs the future compatible? diagnosing dynamic consistency in world action models.\n\n\n*arXiv preprint arXiv:2605.07514*, 2026.",
        "evidenceKeys": [
          "loco-wam-b136",
          "bib.bib39"
        ]
      },
      {
        "id": "loco-wam-b137",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib40",
        "english": "[40]\n\nYu Sun, Xiaolong Wang, Zhuang Liu, John Miller, Alexei A. Efros, and Moritz Hardt.\n\n\nTest-time training with self-supervision for generalization under distribution shifts.\n\n\n*arXiv preprint arXiv:1909.13231*, 2019.",
        "chinese": "[40]\n\nYu Sun, Xiaolong Wang, Zhuang Liu, John Miller, Alexei A. Efros, and Moritz Hardt.\n\n\nTest-time training with self-supervision for generalization under distribution shifts.\n\n\n*arXiv preprint arXiv:1909.13231*, 2019.",
        "evidenceKeys": [
          "loco-wam-b137",
          "bib.bib40"
        ]
      },
      {
        "id": "loco-wam-b138",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib41",
        "english": "[41]\n\nYu Sun, Xinhao Li, Karan Dalal, Jiarui Xu, Arjun Vikram, Genghan Zhang, Yann Dubois, Xinlei Chen, Xiaolong Wang, Sanmi Koyejo, et al.\n\n\nLearning to (learn at test time): Rnns with expressive hidden states.\n\n\n*arXiv preprint arXiv:2407.04620*, 2024.",
        "chinese": "[41]\n\nYu Sun, Xinhao Li, Karan Dalal, Jiarui Xu, Arjun Vikram, Genghan Zhang, Yann Dubois, Xinlei Chen, Xiaolong Wang, Sanmi Koyejo, et al.\n\n\nLearning to (learn at test time): Rnns with expressive hidden states.\n\n\n*arXiv preprint arXiv:2407.04620*, 2024.",
        "evidenceKeys": [
          "loco-wam-b138",
          "bib.bib41"
        ]
      },
      {
        "id": "loco-wam-b139",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib42",
        "english": "[42]\n\nArnuv Tandon, Karan Dalal, Xinhao Li, Daniel Koceja, Marcel Rød, Sam Buchanan, Xiaolong Wang, Jure Leskovec, Sanmi Koyejo, Tatsunori Hashimoto, et al.\n\n\nEnd-to-end test-time training for long context.\n\n\n*arXiv preprint arXiv:2512.23675*, 2025.",
        "chinese": "[42]\n\nArnuv Tandon, Karan Dalal, Xinhao Li, Daniel Koceja, Marcel Rød, Sam Buchanan, Xiaolong Wang, Jure Leskovec, Sanmi Koyejo, Tatsunori Hashimoto, et al.\n\n\nEnd-to-end test-time training for long context.\n\n\n*arXiv preprint arXiv:2512.23675*, 2025.",
        "evidenceKeys": [
          "loco-wam-b139",
          "bib.bib42"
        ]
      },
      {
        "id": "loco-wam-b140",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib43",
        "english": "[43]\n\nYa-weng Tseng, Jörn Diedrichsen, John W. Krakauer, Reza Shadmehr, and Amy J. Bastian.\n\n\nSensory prediction errors drive cerebellum-dependent adaptation of reaching.\n\n\n*Journal of Neurophysiology*, 98(1):54–62, 2007.",
        "chinese": "[43]\n\nYa-weng Tseng, Jörn Diedrichsen, John W. Krakauer, Reza Shadmehr, and Amy J. Bastian.\n\n\nSensory prediction errors drive cerebellum-dependent adaptation of reaching.\n\n\n*Journal of Neurophysiology*, 98(1):54–62, 2007.",
        "evidenceKeys": [
          "loco-wam-b140",
          "bib.bib43"
        ]
      },
      {
        "id": "loco-wam-b141",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib44",
        "english": "[44]\n\nChi Wan, Kangrui Wang, Yuan Si, Pingyue Zhang, and Manling Li.\n\n\nWorldagen: Unified state-action prediction with test-time world model training.\n\n\n*arXiv preprint arXiv:2609.08162*, 2026.",
        "chinese": "[44]\n\nChi Wan, Kangrui Wang, Yuan Si, Pingyue Zhang, and Manling Li.\n\n\nWorldagen: Unified state-action prediction with test-time world model training.\n\n\n*arXiv preprint arXiv:2609.08162*, 2026.",
        "evidenceKeys": [
          "loco-wam-b141",
          "bib.bib44"
        ]
      },
      {
        "id": "loco-wam-b142",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib45",
        "english": "[45]\n\nDequan Wang, Evan Shelhamer, Shaoteng Liu, Bruno Olshausen, and Trevor Darrell.\n\n\nTent: Fully test-time adaptation by entropy minimization.\n\n\n*arXiv preprint arXiv:2006.10726*, 2020.",
        "chinese": "[45]\n\nDequan Wang, Evan Shelhamer, Shaoteng Liu, Bruno Olshausen, and Trevor Darrell.\n\n\nTent: Fully test-time adaptation by entropy minimization.\n\n\n*arXiv preprint arXiv:2006.10726*, 2020.",
        "evidenceKeys": [
          "loco-wam-b142",
          "bib.bib45"
        ]
      },
      {
        "id": "loco-wam-b143",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib46",
        "english": "[46]\n\nKai Wang, Zhaopeng Gu, Yixiang Chen, Yuan Xu, Qisen Ma, Jiabing Yang, Zhaowen Li, Yan Huang, Liang Wang, and Peng Su.\n\n\nDIM-WAM: World-action modeling with diverse historical event memory.\n\n\n*arXiv preprint arXiv:2606.27677*, 2026a.",
        "chinese": "[46]\n\nKai Wang, Zhaopeng Gu, Yixiang Chen, Yuan Xu, Qisen Ma, Jiabing Yang, Zhaowen Li, Yan Huang, Liang Wang, and Peng Su.\n\n\nDIM-WAM: World-action modeling with diverse historical event memory.\n\n\n*arXiv preprint arXiv:2606.27677*, 2026a.",
        "evidenceKeys": [
          "loco-wam-b143",
          "bib.bib46"
        ]
      },
      {
        "id": "loco-wam-b144",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib47",
        "english": "[47]\n\nRenhao Wang, Yu Sun, Arnuv Tandon, Yossi Gandelsman, Xinlei Chen, Alexei A. Efros, and Xiaolong Wang.\n\n\nTest-time training on video streams.\n\n\n*arXiv preprint arXiv:2307.05014*, 2023.",
        "chinese": "[47]\n\nRenhao Wang, Yu Sun, Arnuv Tandon, Yossi Gandelsman, Xinlei Chen, Alexei A. Efros, and Xiaolong Wang.\n\n\nTest-time training on video streams.\n\n\n*arXiv preprint arXiv:2307.05014*, 2023.",
        "evidenceKeys": [
          "loco-wam-b144",
          "bib.bib47"
        ]
      },
      {
        "id": "loco-wam-b145",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib48",
        "english": "[48]\n\nTianheng Wang, Zhou Xie, Heng Jia, Jianhua Xu, Tong Zhang, and Kaicheng Yu.\n\n\nAn action is worth one patch: Unified world-action modeling with patchwam.\n\n\n*arXiv preprint arXiv:2609.25961*, 2026b.",
        "chinese": "[48]\n\nTianheng Wang, Zhou Xie, Heng Jia, Jianhua Xu, Tong Zhang, and Kaicheng Yu.\n\n\nAn action is worth one patch: Unified world-action modeling with patchwam.\n\n\n*arXiv preprint arXiv:2609.25961*, 2026b.",
        "evidenceKeys": [
          "loco-wam-b145",
          "bib.bib48"
        ]
      },
      {
        "id": "loco-wam-b146",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib49",
        "english": "[49]\n\nXingyu Wang, Yanjiang Guo, Zhijing Ding, Jiaxin Fang, Zeyu Lai, Jiayu Dong, Weikang Wan, Jianyu Chen, Yuxiang Gao, and Mengdi Xu.\n\n\nHilo-wam: Decoupling long-horizon task evolution and local dynamics in world action models.\n\n\n*arXiv preprint arXiv:2611.05023*, 2026c.",
        "chinese": "[49]\n\nXingyu Wang, Yanjiang Guo, Zhijing Ding, Jiaxin Fang, Zeyu Lai, Jiayu Dong, Weikang Wan, Jianyu Chen, Yuxiang Gao, and Mengdi Xu.\n\n\nHilo-wam: Decoupling long-horizon task evolution and local dynamics in world action models.\n\n\n*arXiv preprint arXiv:2611.05023*, 2026c.",
        "evidenceKeys": [
          "loco-wam-b146",
          "bib.bib49"
        ]
      },
      {
        "id": "loco-wam-b147",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib50",
        "english": "[50]\n\nY. Wang, D. Ma, and D. Cai.\n\n\nWith greater text comes greater necessity: Inference-time training helps long text generation.\n\n\n*arXiv preprint arXiv:2401.11504*, 2024.",
        "chinese": "[50]\n\nY. Wang, D. Ma, and D. Cai.\n\n\nWith greater text comes greater necessity: Inference-time training helps long text generation.\n\n\n*arXiv preprint arXiv:2401.11504*, 2024.",
        "evidenceKeys": [
          "loco-wam-b147",
          "bib.bib50"
        ]
      },
      {
        "id": "loco-wam-b148",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib51",
        "english": "[51]\n\nYuran Wang, Siqiao Huang, Mingleyang Li, Chenhao Zhang, Jiaqi Liang, Weiyang Jin, Yue Chen, Xuemin Chi, Donghao Zhou, Qize Yu, et al.\n\n\nOpenwam: An open, modular exploration towards systematic world-action model pretraining.\n\n\n*arXiv preprint arXiv:2609.07398*, 2026d.",
        "chinese": "[51]\n\nYuran Wang, Siqiao Huang, Mingleyang Li, Chenhao Zhang, Jiaqi Liang, Weiyang Jin, Yue Chen, Xuemin Chi, Donghao Zhou, Qize Yu, et al.\n\n\nOpenwam: An open, modular exploration towards systematic world-action model pretraining.\n\n\n*arXiv preprint arXiv:2609.07398*, 2026d.",
        "evidenceKeys": [
          "loco-wam-b148",
          "bib.bib51"
        ]
      },
      {
        "id": "loco-wam-b149",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib52",
        "english": "[52]\n\nHongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li, Minghuan Liu, Hang Li, and Tao Kong.\n\n\nUnleashing large-scale video generative pre-training for visual robot manipulation.\n\n\n*arXiv preprint arXiv:2312.13139*, 2023.",
        "chinese": "[52]\n\nHongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li, Minghuan Liu, Hang Li, and Tao Kong.\n\n\nUnleashing large-scale video generative pre-training for visual robot manipulation.\n\n\n*arXiv preprint arXiv:2312.13139*, 2023.",
        "evidenceKeys": [
          "loco-wam-b149",
          "bib.bib52"
        ]
      },
      {
        "id": "loco-wam-b150",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib53",
        "english": "[53]\n\nHao Wu, Tianyu Shao, Shengju Qian, Yizhou Zhao, Fan Zhang, Penghao Zhao, Weiyan Wang, Yufei Huang, Fan Xu, Kun Wang, et al.\n\n\nRemembering what matters for long-horizon robotic world models.\n\n\n*arXiv preprint arXiv:2610.14583*, 2026.",
        "chinese": "[53]\n\nHao Wu, Tianyu Shao, Shengju Qian, Yizhou Zhao, Fan Zhang, Penghao Zhao, Weiyan Wang, Yufei Huang, Fan Xu, Kun Wang, et al.\n\n\nRemembering what matters for long-horizon robotic world models.\n\n\n*arXiv preprint arXiv:2610.14583*, 2026.",
        "evidenceKeys": [
          "loco-wam-b150",
          "bib.bib53"
        ]
      },
      {
        "id": "loco-wam-b151",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib54",
        "english": "[54]\n\nSizhe Yang, Juncheng Mu, Tianming Wei, Chenhao Lu, Xiaofan Li, Linning Xu, Zhengrong Xue, Zhecheng Yuan, Dahua Lin, Jiangmiao Pang, and Huazhe Xu.\n\n\nMemorywam: Efficient world action modeling with persistent memory.\n\n\n*arXiv preprint arXiv:2606.20562*, 2026.",
        "chinese": "[54]\n\nSizhe Yang, Juncheng Mu, Tianming Wei, Chenhao Lu, Xiaofan Li, Linning Xu, Zhengrong Xue, Zhecheng Yuan, Dahua Lin, Jiangmiao Pang, and Huazhe Xu.\n\n\nMemorywam: Efficient world action modeling with persistent memory.\n\n\n*arXiv preprint arXiv:2606.20562*, 2026.",
        "evidenceKeys": [
          "loco-wam-b151",
          "bib.bib54"
        ]
      },
      {
        "id": "loco-wam-b152",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib55",
        "english": "[55]\n\nGe Yuan, Qiyuan Qiao, Jing Zhang, and Dong Xu.\n\n\nAdaworldpolicy: World-model-driven diffusion policy with online adaptive learning for robotic manipulation.\n\n\n*arXiv preprint arXiv:2602.20057*, 2026a.",
        "chinese": "[55]\n\nGe Yuan, Qiyuan Qiao, Jing Zhang, and Dong Xu.\n\n\nAdaworldpolicy: World-model-driven diffusion policy with online adaptive learning for robotic manipulation.\n\n\n*arXiv preprint arXiv:2602.20057*, 2026a.",
        "evidenceKeys": [
          "loco-wam-b152",
          "bib.bib55"
        ]
      },
      {
        "id": "loco-wam-b153",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib56",
        "english": "[56]\n\nTianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao.\n\n\nFast-wam: Do world action models need test-time future imagination?\n\n\n*arXiv preprint arXiv:2603.16666*, 2026b.",
        "chinese": "[56]\n\nTianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao.\n\n\nFast-wam: Do world action models need test-time future imagination?\n\n\n*arXiv preprint arXiv:2603.16666*, 2026b.",
        "evidenceKeys": [
          "loco-wam-b153",
          "bib.bib56"
        ]
      },
      {
        "id": "loco-wam-b154",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib57",
        "english": "[57]\n\nTingyu Yuan, Ziming Ji, Biaoliang Guan, Wen Ye, Wenrui Tian, Zhaopeng Gu, Feihong Zhang, Xu Yang, Yan Huang, Zhaowen Li, et al.\n\n\nFrom world models to world action models: Rethinking next-state prediction.\n\n\n*arXiv preprint arXiv:2609.34414*, 2026c.",
        "chinese": "[57]\n\nTingyu Yuan, Ziming Ji, Biaoliang Guan, Wen Ye, Wenrui Tian, Zhaopeng Gu, Feihong Zhang, Xu Yang, Yan Huang, Zhaowen Li, et al.\n\n\nFrom world models to world action models: Rethinking next-state prediction.\n\n\n*arXiv preprint arXiv:2609.34414*, 2026c.",
        "evidenceKeys": [
          "loco-wam-b154",
          "bib.bib57"
        ]
      },
      {
        "id": "loco-wam-b155",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib58",
        "english": "[58]\n\nQinfan Zhang, Yifan Luo, Haoyuan Shi, Guanlin Liu, Han Dong, Haozhe Shan, Yong Dai, Xiangcong Ren, and Xiaozhu Ju.\n\n\nGeomem-vla: Internalizing 3d scene understanding into temporal memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2610.29866*, 2026.",
        "chinese": "[58]\n\nQinfan Zhang, Yifan Luo, Haoyuan Shi, Guanlin Liu, Han Dong, Haozhe Shan, Yong Dai, Xiangcong Ren, and Xiaozhu Ju.\n\n\nGeomem-vla: Internalizing 3d scene understanding into temporal memory for vision-language-action models.\n\n\n*arXiv preprint arXiv:2610.29866*, 2026.",
        "evidenceKeys": [
          "loco-wam-b155",
          "bib.bib58"
        ]
      },
      {
        "id": "loco-wam-b156",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib59",
        "english": "[59]\n\nTianyuan Zhang, Sai Bi, Yicong Hong, Kai Zhang, Fujun Luan, Songlin Yang, Kalyan Sunkavalli, William T. Freeman, and Hao Tan.\n\n\nTest-time training done right.\n\n\n*arXiv preprint arXiv:2505.23884*, 2025.",
        "chinese": "[59]\n\nTianyuan Zhang, Sai Bi, Yicong Hong, Kai Zhang, Fujun Luan, Songlin Yang, Kalyan Sunkavalli, William T. Freeman, and Hao Tan.\n\n\nTest-time training done right.\n\n\n*arXiv preprint arXiv:2505.23884*, 2025.",
        "evidenceKeys": [
          "loco-wam-b156",
          "bib.bib59"
        ]
      },
      {
        "id": "loco-wam-b157",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib60",
        "english": "[60]\n\nJinliang Zheng, Jianxiong Li, Zhihao Wang, Dongxiu Liu, Xirui Kang, Yuchun Feng, Yinan Zheng, Jiayin Zou, Yilun Chen, Jia Zeng, et al.\n\n\nX-vla: Soft-prompted transformer as scalable cross-embodiment vision-language-action model.\n\n\n*arXiv preprint arXiv:2510.10274*, 2025.",
        "chinese": "[60]\n\nJinliang Zheng, Jianxiong Li, Zhihao Wang, Dongxiu Liu, Xirui Kang, Yuchun Feng, Yinan Zheng, Jiayin Zou, Yilun Chen, Jia Zeng, et al.\n\n\nX-vla: Soft-prompted transformer as scalable cross-embodiment vision-language-action model.\n\n\n*arXiv preprint arXiv:2510.10274*, 2025.",
        "evidenceKeys": [
          "loco-wam-b157",
          "bib.bib60"
        ]
      },
      {
        "id": "loco-wam-b158",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib61",
        "english": "[61]\n\nYinghua Zhou, Junjie Ye, Yiqi Zhao, Hao Dong, Celina Shiyu Wang, Ruohai Ge, Tingyi Yang, Basile Van Hoorick, Gaurav Sukhatme, Vitor Guizilini, et al.\n\n\nRolling-wam: World action models with rolling imagination.\n\n\n*arXiv preprint arXiv:2609.30247*, 2026.",
        "chinese": "[61]\n\nYinghua Zhou, Junjie Ye, Yiqi Zhao, Hao Dong, Celina Shiyu Wang, Ruohai Ge, Tingyi Yang, Basile Van Hoorick, Gaurav Sukhatme, Vitor Guizilini, et al.\n\n\nRolling-wam: World action models with rolling imagination.\n\n\n*arXiv preprint arXiv:2609.30247*, 2026.",
        "evidenceKeys": [
          "loco-wam-b158",
          "bib.bib61"
        ]
      },
      {
        "id": "loco-wam-b159",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "bib.bib62",
        "english": "[62]\n\nChuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta.\n\n\nUnified world models: Coupling video and action diffusion for pretraining on large robotic datasets.\n\n\n*arXiv preprint arXiv:2504.02792*, 2025.",
        "chinese": "[62]\n\nChuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta.\n\n\nUnified world models: Coupling video and action diffusion for pretraining on large robotic datasets.\n\n\n*arXiv preprint arXiv:2504.02792*, 2025.",
        "evidenceKeys": [
          "loco-wam-b159",
          "bib.bib62"
        ]
      },
      {
        "id": "loco-wam-b160",
        "sectionId": "bib",
        "kind": "paragraph",
        "label": "p2.1",
        "english": "**Appendix**",
        "chinese": "**附录**",
        "evidenceKeys": [
          "loco-wam-b160",
          "p2.1"
        ]
      }
    ]
  },
  {
    "id": "A1",
    "titleEn": "Appendix A Additional results",
    "titleZh": "附录 A 补充结果",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b161",
        "sectionId": "A1",
        "kind": "heading",
        "label": "A1",
        "english": "Appendix A Additional results",
        "chinese": "附录 A 补充结果",
        "evidenceKeys": [
          "loco-wam-b161",
          "A1"
        ]
      },
      {
        "id": "loco-wam-b162",
        "sectionId": "A1",
        "kind": "heading",
        "label": "A1.SS0.SSS0.Px1",
        "english": "More visualization results.",
        "chinese": "更多可视化结果。",
        "evidenceKeys": [
          "loco-wam-b162",
          "A1.SS0.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b163",
        "sectionId": "A1",
        "kind": "paragraph",
        "label": "A1.SS0.SSS0.Px1.p1.1",
        "english": "Figures 4 and 5 show six further pairs of episodes from the same initial state without and with LoCo-WAM.",
        "chinese": "图 4 和图 5 给出另外六组从相同初始状态出发、不使用与使用 LoCo-WAM 的回合对比。",
        "evidenceKeys": [
          "loco-wam-b163",
          "A1.SS0.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b164",
        "sectionId": "A1",
        "kind": "figure-caption",
        "label": "A1.F4",
        "english": "Figure 4: **More episodes from the same initial state without and with LoCo-WAM. The first decision at which the two runs differ and the frame at which LoCo-WAM completes the task are outlined, and the frames are spaced evenly up to this frame. Long-WAM with 4.8 s of history on RoboCasa GR-1.**",
        "chinese": "图 4：更多从相同初始状态出发、不使用与使用 LoCo-WAM 的回合。标出两次运行首次出现分歧的决策，以及 LoCo-WAM 完成任务的帧；此前帧均匀取样。使用 RoboCasa GR-1 上 4.8 秒历史的 Long-WAM。",
        "evidenceKeys": [
          "loco-wam-b164",
          "A1.F4",
          "Figure 4",
          "图 4"
        ],
        "imageSrc": "/papers/loco-wam/assets/fig4.png",
        "imageAlt": "LoCo-WAM 原文 A1.F4"
      },
      {
        "id": "loco-wam-b165",
        "sectionId": "A1",
        "kind": "figure-caption",
        "label": "A1.F5",
        "english": "Figure 5: **More episodes from the same initial state without and with LoCo-WAM, continued. Same layout as Fig. 4.**",
        "chinese": "图 5：更多从相同初始状态出发、不使用与使用 LoCo-WAM 的回合，接上图。布局与图 4 相同。",
        "evidenceKeys": [
          "loco-wam-b165",
          "A1.F5",
          "Figure 5",
          "图 5"
        ],
        "imageSrc": "/papers/loco-wam/assets/fig5.png",
        "imageAlt": "LoCo-WAM 原文 A1.F5"
      }
    ]
  },
  {
    "id": "A2",
    "titleEn": "Appendix B Additional analysis",
    "titleZh": "附录 B 补充分析",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "loco-wam-b166",
        "sectionId": "A2",
        "kind": "heading",
        "label": "A2",
        "english": "Appendix B Additional analysis",
        "chinese": "附录 B 补充分析",
        "evidenceKeys": [
          "loco-wam-b166",
          "A2"
        ]
      },
      {
        "id": "loco-wam-b167",
        "sectionId": "A2",
        "kind": "heading",
        "label": "A2.SS0.SSS0.Px1",
        "english": "Resetting the adapter at every episode.",
        "chinese": "在每个回合重置适配器。",
        "evidenceKeys": [
          "loco-wam-b167",
          "A2.SS0.SSS0.Px1"
        ]
      },
      {
        "id": "loco-wam-b168",
        "sectionId": "A2",
        "kind": "paragraph",
        "label": "A2.SS0.SSS0.Px1.p1.1",
        "english": "LoCo-WAM resets the adapter at the start of every episode, so that each episode is adapted only to its own observed frames.\nA natural alternative keeps the adapter across the episodes of a task, as AdaWorldPolicy does with its world model.\nOn LingBot-VA with LIBERO-Mem, this alternative lowers the success rate by 3.7 points and the subgoal completion rate by 4.0 points relative to the base model in the same runs, and all three runs fall below the base model.\nThe adaptation to one episode therefore does not carry over to later episodes, which is why LoCo-WAM resets the adapter.",
        "chinese": "LoCo-WAM 在每个回合开始时重置适配器，因此每个回合只适应自己的观察帧。一种自然替代方案是像 AdaWorldPolicy 对世界模型所做的那样，在同一任务的多个回合之间保留适配器。在 LingBot-VA 的 LIBERO-Mem 实验中，相对于相同运行中的基础模型，这种替代使成功率降低 3.7 个百分点，子目标完成率降低 4.0 个百分点，而且三次运行都低于基础模型。因此，针对一个回合的适应不会直接迁移到之后的回合，这也是 LoCo-WAM 重置适配器的原因。",
        "evidenceKeys": [
          "loco-wam-b168",
          "A2.SS0.SSS0.Px1.p1.1"
        ]
      },
      {
        "id": "loco-wam-b169",
        "sectionId": "A2",
        "kind": "heading",
        "label": "A2.SS0.SSS0.Px2",
        "english": "A larger step does not help the action update.",
        "chinese": "更大步长不能改善动作更新。",
        "evidenceKeys": [
          "loco-wam-b169",
          "A2.SS0.SSS0.Px2"
        ]
      },
      {
        "id": "loco-wam-b170",
        "sectionId": "A2",
        "kind": "paragraph",
        "label": "A2.SS0.SSS0.Px2.p1.1",
        "english": "In Tab. 6, updating the action expert alone improves the base model less than updating the video expert, and it also takes much smaller steps, changing the adapter by 0.002 in norm per update compared with 0.059 and 0.035 for the video update with 2.4 and 4.8 s of history.\nWhen we scale its learning rate to match these steps, the action update reaches 63.2% and 69.3% on RoboCasa GR-1, against 71.0% and 69.6% for the base model in the same runs, and thus no longer improves the base model.\nThe smaller step therefore does not account for the lower success rate of the action update, which supports updating the video expert in LoCo-WAM.",
        "chinese": "表 6 中，仅更新动作专家比更新视频专家带来的改善更少，同时更新步长也小得多：每次适配器变化范数为 0.002，而 2.4 秒与 4.8 秒历史的视频更新分别为 0.059 和 0.035。当我们提高动作学习率以匹配这些步长时，RoboCasa GR-1 上动作更新的成功率为 63.2% 与 69.3%，对比相同运行中基础模型的 71.0% 与 69.6%，不再带来改善。因此，较小步长并不能解释动作更新较低的成功率，这支持 LoCo-WAM 选择更新视频专家。",
        "evidenceKeys": [
          "loco-wam-b170",
          "A2.SS0.SSS0.Px2.p1.1"
        ]
      }
    ]
  }
];
