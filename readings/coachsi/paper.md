# CoachSI · 全文中英对照

Jiachen Tao、Gengyu Zhang、Haoxuan Wang、Bing Liu、Yan Yan，2026。[固定版本](https://arxiv.org/abs/2611.25529v1)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。中文逐句重译；公式合并排版、表格翻译；图1从PDF裁切，图2–8来自官方HTML。作者未参与或背书。

### coachsi-b001 · None

CoachSI: Self-Improvement of Robot Policies

with a Language Coach

CoachSI：通过语言教练实现机器人策略自我改进

### coachsi-b002 · abstract1

Abstract

摘要

### coachsi-b003 · abstract1.1

Generalist robot policies execute atomic skills reliably but fail when the same skills are composed into long-horizon tasks. Self-improvement from the policy’s own experience does not close this gap: experience collected by the policy alone stays within its own distribution and reproduces what it can already do. We show that what the policy lacks is not a skill but the next step. We present CoachSI, a self-improvement method in which a frozen, off-the-shelf vision-language model (VLM) coaches the policy in language: it watches the robot and names the next step in the format of the policy’s atomic instructions, and never outputs an action. Successful coached rollouts are relabeled in hindsight with the original task instruction and used to fine-tune the policy. The fine-tuned policy is then deployed on its own. On states where a World Action Model and a Vision-Language-Action model have stalled, naming the next step raises subgoal completion by $4.6\times$ over the unchanged task instruction, and the frozen VLM supplies it from the same camera images the policy sees. After fine-tuning, unassisted success on long-horizon tasks in unseen scenes rises from 47.4% to 59.3%, 9.8 points above fine-tuning on human demonstrations and 7.3 points above fine-tuning on self-collected successes at an equal data budget. With a coach that sees only camera images, it reaches 56.8%, above both baselines. The gain is obtained with the action backbone frozen: language coaching teaches the policy what should happen next, and the skills it already has do the rest.

通用机器人策略能够可靠执行基本技能，但把这些技能组合成长时程任务时却会失败。仅靠策略自身经历进行自我改进，并不能填平这一差距：独立收集的经验仍局限在策略自身分布内，只会重复它已经会做的事。我们表明，策略缺少的不是某个技能，而是对下一步的指引。本文提出 CoachSI：一种自我改进方法，让冻结的现成视觉语言模型（VLM）用语言指导策略——观察机器人，并按照策略已有基本任务指令的格式说出下一步，但从不输出动作。在教练辅助下成功的执行轨迹，事后统一重标注为原始任务指令，再用于微调策略。微调后的策略独立部署。对于一个世界—动作模型和一个视觉—语言—动作模型的停滞状态，相比继续使用不变的完整任务指令，明确下一步使子目标完成率提高到 4.6 倍；冻结 VLM 仅看与策略相同的相机图像，就能提供这一指引。微调后，在未见场景中的长时程任务上，无辅助成功率由 47.4% 升至 59.3%；相同数据预算下，比用人类示范微调高 9.8 个百分点，比用自主收集的成功轨迹微调高 7.3 个百分点。如果收集数据时的教练只看相机图像，成功率为 56.8%，仍超过两个基线。上述提升在动作主干冻结时取得：语言指导教会策略接下来应该发生什么，其余部分由它已有的技能完成。

### coachsi-b004 · S0.F1

![原图](../../web/public/papers/coachsi/assets/fig1.png)

Figure 1: **CoachSI: self-improvement with a language coach. *(1)* Given the task instruction, the pretrained policy picks up the mug and stalls; it does not complete any subgoal in 1,800 steps. *(2)* A frozen VLM coach reads the camera images and names the next step; the same policy, from the same initial state, completes the task. *(3)* Fine-tuned on its coached successes relabeled with the task instruction, the policy completes the task from the task instruction alone, with no coach at test time. *Results:* across 500 stalled states from two policies, the correct next-step instruction raises subgoal completion by $4.6\times$, and a VLM coach recovers 91% of this gain from images alone. CoachSI raises unassisted success from 41.7% to 86.7% on this task and from 47.4% to 59.3% across 18 long-horizon tasks, a gain of 11.9 points where human demonstrations and self-collected successes add 2.0 and 4.5.**

图 1：**CoachSI：语言教练辅助的自我改进。*(1)* 给定完整任务指令，预训练策略拿起杯子后停滞，1,800 步内未完成任何子目标。*(2)* 冻结 VLM 教练读取相机图像并指明下一步，同一策略从相同初始状态出发便能完成任务。*(3)* 用辅助成功轨迹微调，且将其指令重标注为完整任务后，策略仅凭任务指令就能完成任务，测试时无需教练。*结果：*在两种策略的 500 个停滞状态上，正确的下一步指令让子目标完成率达到原来的 4.6 倍；VLM 教练仅看图像便能恢复这一增益的 91%。CoachSI 将该任务的无辅助成功率从 41.7% 提高至 86.7%，在 18 个长时程任务上从 47.4% 提高至 59.3%，提高 11.9 个百分点；相比之下，人类示范和自主成功轨迹分别增加 2.0 和 4.5 个百分点。**

### coachsi-b005 · S1

1 Introduction

1 引言

### coachsi-b006 · S1.p1.1

Humans become skilled in the physical world not by being shown every motion, but by practice: they act, observe the outcome, and adjust. Repeated over many attempts, this loop turns a clumsy first try into a reliable skill, and it continues long after instruction ends. Generalist robot policies now perform a wide range of manipulation tasks [9, 8, 42, 41, 24, 6, 5, 40], yet they rarely improve this way: when a policy fails, making it better typically means collecting new human demonstrations. Enabling a robot to improve from its own experience is the goal of self-improvement in physical AI [35, 7], and it would scale robot learning beyond what human teleoperation can supply.

人在物理世界中熟练掌握技能，并不是因为别人示范了每一个动作，而是通过练习：行动、观察结果，再作调整。反复尝试会把笨拙的初次操作变成熟练可靠的技能，而且这一过程在指导结束后仍会继续。通用机器人策略如今能够完成多种操作任务 [9, 8, 42, 41, 24, 6, 5, 40]，却很少以这种方式进步：策略失败时，通常还得收集新的人类示范才能改进。让机器人从自身经历中进步，是物理 AI 自我改进的目标 [35, 7]，也将使机器人学习突破人类遥操作所能提供的数据规模。

### coachsi-b007 · S1.p2.1

The most direct form of self-improvement changes the policy itself: the robot acts, keeps its successful rollouts, and is fine-tuned on them. This recipe has two limitations. First, a policy acting alone stays within its own distribution, so its successes show it only what it can already do. Second, on the long-horizon tasks where improvement matters most, the policy fails often and has few successes to collect. Experience improves a policy when it contains successes the policy cannot yet produce, and self-collected experience contains few of them.

最直接的自我改进方式，是让机器人行动、保留成功轨迹，再用这些轨迹微调策略本身。这一做法有两个局限。首先，独立行动的策略停留在自身分布内，收集到的成功只展示它已经会做的事。其次，在最需要改进的长时程任务上，策略经常失败，能够收集的成功很少。若经验包含策略目前还不能独立产生的成功，它就有助于改进；但自主收集的经验很少含有这样的成功。

### coachsi-b008 · S1.p3.1

Existing methods obtain such successes with supervision from outside the policy. Interactive imitation learning brings in a human operator who takes over when the robot errs and supplies corrective actions [23, 2]. Every correction costs operator time, so the supervision scales with human effort, the cost that self-improvement is meant to remove. Reinforcement learning replaces the operator with reward and value models that score the robot’s own attempts [45, 10]. These models must themselves be trained before they can supervise the policy. Hierarchical systems place a vision-language model above the policy to decompose the task into steps [1, 47]. The policy itself is left unchanged, and the system depends on the high-level model at every deployment.

现有方法通过策略之外的监督获得这类成功。交互式模仿学习引入人工操作员，在机器人出错时接管并给出纠正动作 [23, 2]。每次纠正都消耗操作员时间，因此监督规模受人力限制，而这恰恰是自我改进希望消除的成本。强化学习用奖励和价值模型替代操作员，对机器人自己的尝试打分 [45, 10]。这些模型在监督策略之前，本身也必须先训练。分层系统则把视觉语言模型置于策略上层，将任务拆成步骤 [1, 47]。策略本身不变，每次部署仍依赖高层模型。

### coachsi-b009 · S1.p4.1

To understand what keeps a policy from producing these successes on its own, we analyze rollouts of generalist policies on long-horizon tasks. We find that the missing successes are closer than they appear. The policies execute atomic skills reliably, yet fail when the same skills are composed into a long-horizon task [37, 29, 16, 48], and the failures take a specific form: partway through the task the policy stalls, and a stalled policy almost never recovers on its own. In a recurring case, the robot is already at the right object and holds the required skill, yet does not act. **What the policy lacks in that moment is not a skill but the next step.** What it needs is therefore far less than corrective actions or rewards: a single instruction.

为了解策略为何不能独立产生这些成功，我们分析通用策略在长时程任务中的执行轨迹。发现这些原本缺少的成功，并没有看起来那么遥远。策略能够可靠完成基本技能，但把相同技能组合成长时程任务就会失败 [37, 29, 16, 48]，且失败有一种特定形式：任务中途策略停滞，一旦停滞，几乎不会自行恢复。一个反复出现的情况是，机器人已经来到正确物体旁，也具备所需技能，却没有行动。**此时策略缺少的不是技能，而是下一步。**所以，它所需的帮助远少于纠正动作或奖励——只需一条指令。

### coachsi-b010 · S1.p5.1

We introduce CoachSI (Fig. 1), a self-improvement method guided by language alone. Its central component is a language coach: a frozen, off-the-shelf vision-language model (VLM) that watches the robot and replaces the task instruction with the next step, phrased in the format of the policy’s atomic instructions. The coach never outputs an action; every motion is produced by the policy’s own skills. Successful coached rollouts are relabeled in hindsight with the original task instruction [3] and used to fine-tune the policy, which is then deployed on its own. On a World Action Model, fine-tuning updates only the video backbone and keeps the action backbone frozen. CoachSI needs no human operator, no reward model, and no VLM at test time.

我们提出只由语言指导的自我改进方法 CoachSI（图 1）。核心是语言教练：一个冻结的现成 VLM，观察机器人，把完整任务指令替换成下一步，并沿用策略已有基本技能指令的表达格式。教练从不输出动作；所有运动均由策略自身技能产生。教练辅助下的成功轨迹被事后重标注为原始任务指令 [3]，用于微调策略，随后策略独立部署。对于世界—动作模型，微调只更新视频主干，动作主干保持冻结。CoachSI 无需人工操作员、奖励模型，测试时也不需要 VLM。

### coachsi-b011 · S1.p6.1

We evaluate CoachSI on RoboCasa365 [39] with a World Action Model (WAM) [49] and a Vision-Language-Action model (VLA) [55]. On states where the two policies have stalled, naming the next step raises subgoal completion by $4.6\times$ over the unchanged task instruction, and a VLM coach that sees only the policy’s camera images delivers 91% of the gain of an oracle that always names the correct step. With the coach, the policy completes more than a quarter of the episodes it fails on its own. After fine-tuning the WAM on coached experience, unassisted success on 18 long-horizon tasks in unseen scenes rises from 47.4% to 59.3%, 9.8 points above fine-tuning on human demonstrations and 7.3 points above fine-tuning on self-collected successes at an equal data budget. With a coach that sees only camera images, it reaches 56.8%, above both baselines. The action backbone is frozen throughout, so the entire gain comes from what the policy predicts will happen next: the skills were already there.

我们在 RoboCasa365 [39] 上，使用一个世界—动作模型（WAM）[49] 和一个视觉—语言—动作模型（VLA）[55] 评估 CoachSI。在两种策略的停滞状态上，明确下一步使子目标完成率达到继续使用完整任务指令时的 4.6 倍；仅看策略相机图像的 VLM 教练，能达到始终选择正确下一步的 oracle 教练增益的 91%。在教练帮助下，策略能完成超过四分之一原本独立执行失败的回合。用辅助经验微调 WAM 后，在未见场景的 18 个长时程任务上，无辅助成功率从 47.4% 升至 59.3%；相同数据预算下，比人类示范微调高 9.8 个百分点，比自主成功轨迹微调高 7.3 个百分点。仅看相机图像的教练对应 56.8%，仍高于两个基线。动作主干始终冻结，因此全部提升来自策略对“接下来会发生什么”的预测变化：技能原本已经存在。

### coachsi-b012 · S1.p7.1

Our contributions are:

贡献如下：

### coachsi-b013 · S1.I1.i1.p1.1

We identify a class of stalls in long-horizon manipulation in which the policy has the skill but lacks the next step, and show that a single next-step instruction resolves them, for both a WAM and a VLA.

我们识别出长时程操作中的一类停滞：策略具备技能，却缺少下一步指引；并在 WAM 和 VLA 上表明，一条下一步指令就能解除此类停滞。

### coachsi-b014 · S1.I1.i2.p1.1

We propose CoachSI, a self-improvement method of language coaching, hindsight relabeling, and fine-tuning, guided only by a frozen VLM’s next-step instruction.

我们提出 CoachSI，将语言指导、事后重标注和微调结合，指导信号仅来自冻结 VLM 给出的下一步指令。

### coachsi-b015 · S1.I1.i3.p1.1

We show that CoachSI turns coached experience into unassisted capability and outperforms both human demonstrations and self-collected experience at an equal data budget.

我们表明，CoachSI 能把辅助经验转化为无辅助能力，在相同数据预算下超过人类示范和自主收集经验。

### coachsi-b016 · S2

2 Related Work

2 相关工作

### coachsi-b017 · S2.SS0.SSS0.Px1

Self-improving robot policies.

自我改进的机器人策略。

### coachsi-b018 · S2.SS0.SSS0.Px1.p1.1

A growing body of work improves robot policies with experience collected after pretraining [35]. Autonomous-improvement systems let the policy practice and train on its own rollouts after hindsight relabeling or success filtering [7, 64]. Reinforcement-learning methods learn reward or value functions and optimize the policy against them [45, 54, 56, 10, 2, 57], with VLMs increasingly serving as the reward model [36, 26]. Interactive imitation learning queries an expert, typically a human teleoperator, for corrective actions on the states the policy visits [44, 23, 31, 34, 2]. Most recently, agents built on LLMs and world models improve the system around the policy: RoboRSI [50] writes and repairs skill code, and RoboCoach [32] selects which subtask demonstrations to collect next. In contrast to these works, CoachSI improves the policy with a single signal, the next-step instruction of a frozen VLM. It trains no reward or value model, requires no action-level expert, and updates the policy itself.

越来越多工作通过预训练之后收集的经历改进机器人策略 [35]。自主改进系统让策略自行练习，对自身轨迹作事后重标注或成功筛选后训练 [7, 64]。强化学习方法学习奖励或价值函数，再据此优化策略 [45, 54, 56, 10, 2, 57]，其中越来越多使用 VLM 作为奖励模型 [36, 26]。交互式模仿学习在策略到达的状态上询问专家——通常是人工遥操作员——以获得纠正动作 [44, 23, 31, 34, 2]。最近，基于 LLM 和世界模型的智能体开始改进策略周围的系统：RoboRSI [50] 编写、修复技能代码，RoboCoach [32] 选择下一步收集哪些子任务示范。相比之下，CoachSI 只用一种信号改进策略，即冻结 VLM 的下一步指令。它不训练奖励或价值模型，不需要动作级专家，更新的是策略本身。

### coachsi-b019 · S2.SS0.SSS0.Px2

Language guidance at deployment.

部署时的语言指导。

### coachsi-b020 · S2.SS0.SSS0.Px2.p1.1

Language is the standard interface between high-level reasoning and low-level control. Hierarchical systems decompose a task into language steps at run time, with a separate LLM or VLM planner [20, 1, 21, 28, 47, 18] or inside the policy [4, 60, 5, 58]. A second line corrects the policy in language during execution, with corrections issued by humans [46, 30] or by VLMs that detect and explain failures [33, 15] or choose among the policy’s candidate action plans [52]. RACER [12] trains both a VLM supervisor and a language-conditioned policy on expert-corrected failure data and keeps the supervisor in the loop at deployment. These systems rely on a human or a high-level model at test time, and several train the policy to follow a new language interface. CoachSI uses the VLM only during data collection: the coach is frozen and off-the-shelf, it reuses the instruction format of the policy’s atomic skills, and the fine-tuned policy executes the task instruction on its own.

语言是高层推理与低层控制之间的标准接口。分层系统在运行时把任务拆成语言步骤，拆解可以由独立 LLM/VLM 规划器完成 [20, 1, 21, 28, 47, 18]，也可以在策略内部完成 [4, 60, 5, 58]。另一条路线在执行时用语言纠正策略，纠正来自人类 [46, 30]，或来自检测并解释失败的 VLM [33, 15]，也可能由 VLM 在策略候选动作计划中选择 [52]。RACER [12] 用专家纠正的失败数据同时训练 VLM 监督器与语言条件策略，并在部署时保留监督器。这些系统测试时依赖人类或高层模型，其中一些还训练策略去适应新的语言接口。CoachSI 只在收集数据时使用 VLM：教练冻结且直接使用现成模型，沿用策略基本技能的指令格式，微调后的策略独立执行完整任务指令。

### coachsi-b021 · S2.SS0.SSS0.Px3

Language as a training signal.

作为训练信号的语言。

### coachsi-b022 · S2.SS0.SSS0.Px3.p1.1

Language also serves as a signal for training. Hindsight relabeling assigns to a trajectory the goal it reached [3], and DIAL [53] and SOAR [64] use VLMs to produce such instruction labels for offline or autonomously collected data. BOSS [61] has an LLM propose which skills to chain during practice and learns the chains as new skills. Scaling Up and Distilling Down [17] and Manipulate-Anything [14] have an LLM or a VLM generate demonstrations and distill them into a policy. In these works, language labels experience after the fact, selects what the policy practices, or drives a separate data generator. In CoachSI, language intervenes at the point of failure: the coach names the next step to a policy that has stalled, in the format of the policy’s own atomic instructions, so every action in the resulting experience is produced by skills the policy already has. This design lets us measure what language alone contributes, on fixed stalled states of a WAM [49] and a VLA [55] in RoboCasa365 [39] and against the policy’s own successes at an equal data budget.

语言也可以作为训练信号。事后重标注把轨迹实际达到的目标赋给该轨迹 [3]；DIAL [53]、SOAR [64] 使用 VLM 为离线数据或自主收集数据生成这类指令标签。BOSS [61] 让 LLM 提议练习时串联哪些技能，再把技能链学成新技能。Scaling Up and Distilling Down [17] 与 Manipulate-Anything [14] 让 LLM/VLM 生成示范并蒸馏进策略。这些工作用语言在事后标注经验、选择练习内容，或驱动独立的数据生成器。在 CoachSI 中，语言在失败发生处介入：教练用策略自身基本指令的格式，向停滞策略指明下一步，因此最终经验里的每个动作都由策略已有技能产生。这一设计使我们能够在 RoboCasa365 [39] 中 WAM [49] 和 VLA [55] 的固定停滞状态上，测量单靠语言带来的贡献，并在相同数据预算下与策略自身成功轨迹比较。

### coachsi-b023 · S2.SS0.SSS0.Px4

World Action Models.

世界—动作模型。

### coachsi-b024 · S2.SS0.SSS0.Px4.p1.1

A growing family of policies predicts future observations together with actions. UniPi [13] casts control as text-conditioned video generation and extracts actions from the generated video. GR-1 [51] pretrains a transformer on video generation and fine-tunes it to output future frames and actions. Video Prediction Policy [19] conditions its action head on the internal representations of a video diffusion model, CoT-VLA [62] predicts a subgoal image before each action chunk, the Unified Video Action model [27] learns a joint video-action latent, and Unified World Models [65] couple video and action diffusion in one model. DreamZero [59] and OpenWAM [49] scale this design into World Action Models (WAMs) built on pretrained video-generation backbones, and Cosmos Policy [25] fine-tunes a pretrained video model directly into a policy. In a WAM, the video backbone predicts what will happen and the action backbone turns the prediction into motor commands. CoachSI exploits this separation: coached experience updates only the video backbone, and the action backbone stays frozen.

越来越多策略会同时预测未来观测和动作。UniPi [13] 把控制表述为文本条件视频生成，再从生成视频提取动作。GR-1 [51] 先用视频生成预训练 Transformer，再微调为输出未来帧和动作。Video Prediction Policy [19] 以视频扩散模型内部表示作为动作头条件；CoT-VLA [62] 在每个动作块前预测子目标图像；Unified Video Action [27] 学习联合视频—动作潜表示；Unified World Models [65] 则在同一模型中耦合视频与动作扩散。DreamZero [59] 和 OpenWAM [49] 将这一设计扩展为基于预训练视频生成主干的 WAM，Cosmos Policy [25] 则把预训练视频模型直接微调为策略。WAM 中，视频主干预测接下来发生什么，动作主干将这一预测转成运动命令。CoachSI 利用这种分工：辅助经验只更新视频主干，动作主干保持冻结。

### coachsi-b025 · S3

3 CoachSI

3 CoachSI

### coachsi-b026 · S3.F2

![原图](../../web/public/papers/coachsi/assets/fig2.png)

Figure 2: **Overview of CoachSI. (a) *Coached collection.* At every action chunk, a frozen VLM coach reads the camera views and selects the policy’s instruction $\ell_{t}$ from the next-step candidates of the task, or keeps the task instruction $g$. The policy weights are fixed and every action is the policy’s own. (b) *Hindsight relabeling and fine-tuning.* Successful rollouts keep their observations and actions, and $\ell_{t}$ is replaced by $g$. Fine-tuning mixes them with human demonstrations and updates only the video backbone. (c) *Deployment.* The fine-tuned policy receives observations and $g$ alone, with no coach. Each square is one action chunk, colored by the instruction the policy receives; ticks mark completed subgoals. The example is one long-horizon task: alone, the pretrained policy completes the first subgoal and stalls; with the coach, it completes the task; after fine-tuning, it completes the task in an unseen scene without the coach.**

图 2：**CoachSI 总览。(a) *辅助收集。*每个动作块边界，冻结 VLM 教练读取相机视角，从任务下一步候选中选择策略指令 $\ell_t$，或保留完整任务指令 $g$。策略权重固定，所有动作均由策略自身产生。(b) *事后重标注与微调。*成功轨迹保留观测和动作，将 $\ell_t$ 替换为 $g$。微调将其与人类示范混合，只更新视频主干。(c) *部署。*微调后的策略只接收观测和 $g$，不使用教练。每个方块对应一个动作块，颜色表示策略收到的指令，勾号表示完成的子目标。示例为一个长时程任务：独立运行的预训练策略完成第一个子目标后停滞；有教练时完成整个任务；微调后，在未见场景中无需教练也能完成任务。**

### coachsi-b027 · S3.SS1

3.1 Preliminaries

3.1 预备定义

### coachsi-b028 · S3.SS1.p1.1

We consider a language-conditioned policy $\pi_{\theta}$ [22, 9] that maps an observation $o_{t}$ and an instruction $\ell_{t}$ to an action chunk [63, 11] of length $h$,

我们考虑语言条件策略 $\pi_\theta$ [22, 9]，将观测 $o_t$ 和指令 $\ell_t$ 映射为长度 $h$ 的动作块 [63, 11]：

### coachsi-b029 · S3.E1

$$
a_{t:t+h-1}\sim\pi_{\theta}(\cdot\mid o_{t},\ell_{t}).
$$
(1)

$$
a_{t:t+h-1}\sim\pi_{\theta}(\cdot\mid o_{t},\ell_{t}).
$$
(1)

### coachsi-b030 · S3.SS1.p1.2

The policy is trained on atomic tasks, each a single skill such as opening a cabinet, and on composite tasks that chain several skills toward one goal. A composite task is specified by a task instruction $g$. In unassisted execution, the policy is conditioned on $\ell_{t}=g$ for the whole episode.

策略既在基本任务上训练——如开柜门这类单一技能——也在将多个技能串联到同一目标的组合任务上训练。组合任务由完整任务指令 $g$ 指定。无辅助执行时，整个回合都使用 $\ell_t=g$ 作为条件。

### coachsi-b031 · S3.SS1.p2.1

A World Action Model (WAM) implements $\pi_{\theta}$ with two coupled components. A video backbone predicts future frames from the observation and the instruction, and an action backbone predicts the action chunk while attending to the features of the video backbone. The two are denoised jointly and trained with $\mathcal{L}=\lambda_{v}\mathcal{L}_{\mathrm{video}}+\lambda_{a}\mathcal{L}_{\mathrm{action}}$. A vision-language-action model (VLA) maps observations and language to actions without a video-prediction branch. We fine-tune the WAM, whose separate backbones let us update what the policy predicts next while every action is still produced by the pretrained weights (Sec. 3.3).

世界—动作模型（WAM）通过两个耦合组件实现 $\pi_\theta$。视频主干根据观测和指令预测未来帧，动作主干在关注视频特征的同时预测动作块。两者联合去噪，并以 $\mathcal L=\lambda_v\mathcal L_{\mathrm{video}}+\lambda_a\mathcal L_{\mathrm{action}}$ 训练。视觉—语言—动作模型（VLA）不包含视频预测分支，直接把观测和语言映射为动作。我们微调 WAM，利用其分离主干，只更新策略对未来的预测，同时让每个动作仍由预训练动作权重产生（§3.3）。

### coachsi-b032 · S3.SS2

3.2 Language Coach

3.2 语言教练

### coachsi-b033 · S3.SS2.p1.1

Each composite task $g$ has a set of next-step instructions $\mathcal{V}(g)=\{v_{1},\ldots,v_{m}\}$, one per step of the task, written in the format of the policy’s atomic instructions. For the task “Pick the croissant and place it on the pan. Then turn on the stove to warm the croissant.”, $\mathcal{V}(g)$ holds “Pick the croissant from the plate and place it in the pan.” and “Turn on the front right burner of the stove.” Each $v_{i}$ asks for a skill the policy already has.

每个组合任务 $g$ 都有下一步指令集合 $\mathcal V(g)=\{v_1,\ldots,v_m\}$，任务每一步对应一条，格式沿用策略的基本技能指令。例如任务“拿起羊角面包放到平底锅里，再打开炉灶加热”，候选包括“从盘子里拿起羊角面包，放到平底锅里”和“打开炉灶前右方的炉头”。每个 $v_i$ 都要求执行策略已经具备的技能。

### coachsi-b034 · S3.SS2.p2.1

The coach $c_{\phi}$ is a frozen, off-the-shelf VLM. At every action-chunk boundary it receives the task instruction, the candidate set, and the camera views the policy sees, denoted $x_{t}$, and selects the first step that is not yet done, or returns KEEP when every step is done:

教练 $c_\phi$ 是冻结的现成 VLM。每个动作块边界，它接收任务指令、候选集，以及与策略所见相同的相机视角 $x_t$，选出第一个尚未完成的步骤；所有步骤完成后返回 KEEP：

### coachsi-b035 · S3.EGx1

$$
\begin{aligned}
 z_{t}=c_{\phi}(g,\mathcal{V}(g),x_{t}), \\
\ell_{t}=\begin{cases}g,&z_{t}=\texttt{KEEP},\\
v_{z_{t}},&\text{otherwise}.\end{cases}
\end{aligned}
$$
(2)(3)

$$
\begin{aligned}
 z_{t}=c_{\phi}(g,\mathcal{V}(g),x_{t}), \\
\ell_{t}=\begin{cases}g,&z_{t}=\texttt{KEEP},\\
v_{z_{t}},&\text{otherwise}.\end{cases}
\end{aligned}
$$
(2)(3)

### coachsi-b036 · S3.SS2.p2.2

The selected instruction conditions the policy for the next action chunk, and the coach is queried again afterwards. The coach never outputs an action: every motion in a coached rollout is produced by $\pi_{\theta}$. We also use a state-based variant of the coach, which reads a text description of object and robot state in place of the images.

选出的指令作为下一个动作块的条件，之后再次询问教练。教练从不输出动作：辅助执行中的所有运动都来自 $\pi_\theta$。我们还使用状态版教练，以物体和机器人状态的文本描述代替图像输入。

### coachsi-b037 · S3.SS3

3.3 Hindsight Relabeling and Fine-Tuning

3.3 事后重标注与微调

### coachsi-b038 · S3.SS3.p1.1

We run the coached policy from the initial state on a set of collection scenes and keep the rollouts that reach task success within the task horizon. For each kept rollout $\tau$, we retain the observations and the executed actions and replace every coaching instruction with the task instruction $g$ [3]:

在一组数据收集场景中，从初始状态运行受教练指导的策略，保留在任务时域内达到成功的轨迹。对每条保留轨迹 $\tau$，观测和执行动作不变，将每条教练指令替换为完整任务指令 $g$ [3]：

### coachsi-b039 · S3.E4

$$
\mathcal{D}_{\mathrm{coach}}=\{(\tau,g):\mathrm{succ}(\tau,g)=1\}.
$$
(4)

$$
\mathcal{D}_{\mathrm{coach}}=\{(\tau,g):\mathrm{succ}(\tau,g)=1\}.
$$
(4)

### coachsi-b040 · S3.SS3.p1.2

The relabeled data shows the task being completed under $g$ alone.

重标注后的数据展示了仅以 $g$ 为条件完成任务的过程。

### coachsi-b041 · S3.SS3.p2.1

We fine-tune the policy on $\mathcal{D}_{\mathrm{coach}}$ mixed with the RoboCasa365 human demonstrations $\mathcal{D}_{\mathrm{human}}$ on which it was trained, with a fraction $\alpha$ of the training samples drawn from $\mathcal{D}_{\mathrm{coach}}$. Because the coach outputs no actions, the actions in $\mathcal{D}_{\mathrm{coach}}$ are the policy’s own and carry no new action knowledge. What is new is the future that unfolds under $g$, which is a target for video prediction. We therefore update only the self-attention layers of the video backbone, with parameters $\theta_{v}$, using the video loss, and keep the action backbone frozen:

微调时，将 $\mathcal D_{\mathrm{coach}}$ 与策略原本训练所用的 RoboCasa365 人类示范 $\mathcal D_{\mathrm{human}}$ 混合，其中比例 $\alpha$ 的训练样本来自 $\mathcal D_{\mathrm{coach}}$。教练不输出动作，所以 $\mathcal D_{\mathrm{coach}}$ 中动作均来自策略自身，没有带入新的动作知识。新增的是在 $g$ 下展开的未来过程，它可以作为视频预测目标。因此，我们只用视频损失更新视频主干的自注意力层参数 $\theta_v$，动作主干冻结：

### coachsi-b042 · S3.E5

$$
\min_{\theta_{v}}\;(1-\alpha)\,\mathbb{E}_{\mathcal{D}_{\mathrm{human}}}\big[\mathcal{L}_{\mathrm{video}}\big]+\alpha\,\mathbb{E}_{\mathcal{D}_{\mathrm{coach}}}\big[\mathcal{L}_{\mathrm{video}}\big].
$$
(5)

$$
\min_{\theta_{v}}\;(1-\alpha)\,\mathbb{E}_{\mathcal{D}_{\mathrm{human}}}\big[\mathcal{L}_{\mathrm{video}}\big]+\alpha\,\mathbb{E}_{\mathcal{D}_{\mathrm{coach}}}\big[\mathcal{L}_{\mathrm{video}}\big].
$$
(5)

### coachsi-b043 · S3.SS3.p3.1

At deployment the fine-tuned policy receives $g$ for the whole episode. No coach, no candidate set, and no instruction switch is used.

部署时，微调策略在整个回合中只接收 $g$。不使用教练、候选集或指令切换。

### coachsi-b044 · S4

4 Experiments

4 实验

### coachsi-b045 · S4.F3

![原图](../../web/public/papers/coachsi/assets/fig3.svg)

Figure 3: **A single next-step instruction resolves the stall, and a frozen VLM supplies it. (a) Share of stalled states in which the policy completes the next subgoal, as a function of steps after the stall, for a WAM and a VLA (500 states, 15 tasks). (b) On the states evaluated with every instruction source (261 states), a VLM coach that sees only camera images matches the oracle. (c) Share of the oracle gain recovered by the VLM coach at 320 steps.**

图 3：**一条下一步指令能够解除停滞，冻结 VLM 能提供这条指令。(a) WAM 和 VLA 在停滞后不同步数内完成下一子目标的比例，涉及 15 个任务、500 个状态。(b) 对所有指令来源均完成评测的 261 个状态，仅看相机图像的 VLM 教练与 oracle 相当。(c) 在 320 步时，VLM 教练恢复的 oracle 增益比例。**

### coachsi-b046 · S4.p1.1

Our experiments follow the argument of the paper. We show that generalist policies possess the skills for long-horizon tasks yet stall and that a single next-step instruction resolves the stall (Sec. 4.2), that a frozen VLM supplies this instruction from camera images (Sec. 4.3), and that fine-tuning on coached experience turns it into the policy’s own capability (Sec. 4.4).

实验按论文论证顺序展开：先说明通用策略具备长时程任务所需技能，却仍会停滞，而一条下一步指令能解除停滞（§4.2）；再说明冻结 VLM 能从相机图像提供这条指令（§4.3）；最后说明在辅助经验上微调，能把它变成策略自身能力（§4.4）。

### coachsi-b047 · S4.SS1

4.1 Experimental Setup

4.1 实验设置

### coachsi-b048 · S4.SS1.p1.1

**Benchmark and policies.** We evaluate on RoboCasa365 [39], which builds on RoboCasa [38]. The benchmark provides atomic tasks, each a single skill, and composite tasks that chain several of them; we use 18 composite tasks as our long-horizon tasks. We study two public checkpoints as released: OpenWAM [49], a WAM, and Xiaomi-Robotics-1 [55], a VLA. Data collection and evaluation use disjoint sets of kitchen scenes.

**基准与策略。** 我们在基于 RoboCasa [38] 的 RoboCasa365 [39] 上评估。该基准提供单一技能的基本任务以及串联多个技能的组合任务；本文使用 18 个组合任务作为长时程任务。使用两个按发布状态直接获取的公开检查点：WAM OpenWAM [49] 和 VLA Xiaomi-Robotics-1 [55]。数据收集和评估使用互不重叠的厨房场景。

### coachsi-b049 · S4.SS1.p2.1

**Stalled states.** A rollout under the task instruction stalls when no subgoal changes status for 320 steps. We collect 500 stalled states from failed rollouts of the two policies on 15 tasks. From each state we restore the simulator and continue the same policy under each instruction source, with six continuations per source and matched random seeds. We report *subgoal completion*, the share of continuations that complete the next subgoal within 320 steps, and *task success* within 640 steps.

**停滞状态。** 使用完整任务指令执行时，若 320 步内没有任何子目标状态发生变化，就定义为停滞。从两种策略在 15 个任务上的失败轨迹收集 500 个停滞状态。从每个状态恢复模拟器，让同一策略分别在不同指令来源下继续运行，每来源六次继续执行，随机种子匹配。报告子目标完成率，即 320 步内完成下一子目标的继续执行比例，以及 640 步内的任务成功率。

### coachsi-b050 · S4.SS1.p3.1

**Coach.** The coach is a frozen Qwen3.8-27B [43]. At every action chunk it receives three camera views and the candidate next-step instructions of the task, and returns one candidate or KEEP (Sec. 3.2). The *oracle* replaces the VLM with a rule that reads subgoal status from the simulator and always selects the first unfinished step; it is the upper bound of a coach. We collect coached data with the image-only coach and with the state-based coach (Sec. 3.2) and report CoachSI for both (Tab. 1); the analyses of Sec. 4.4 use the state-based coach.

**教练。** 教练是冻结的 Qwen3.8-27B [43]。每个动作块，它接收三个相机视角及该任务的下一步候选，返回一个候选或 KEEP（§3.2）。*oracle* 用读取模拟器子目标状态的规则替代 VLM，始终选择首个未完成步骤，作为教练上界。我们分别用纯图像教练和状态教练（§3.2）收集数据，表 1 报告两种 CoachSI；§4.4 的分析使用状态教练。

### coachsi-b051 · S4.SS1.p4.1

**Fine-tuning and evaluation.** All fine-tuned policies start from the OpenWAM checkpoint and share one recipe: 3,000 gradient steps at batch size 16, with only the self-attention layers of the video backbone updated (Sec. 3.3). Of the 48,000 training samples, 80% are RoboCasa365 human demonstrations, identical across policies. The remaining 20% is the only variable: each of the 18 tasks receives the same budget of 530 samples, filled from human demonstrations, from the policy’s own successes under the task instruction, or from coached successes. We evaluate every policy under the task instruction alone, on 20 unseen scenes with three trials per task, for 1,080 episodes. Comparisons are paired by episode, and 95% confidence intervals are bootstrapped over tasks. A second training seed confirms the comparison: pooled over both seeds, CoachSI exceeds human demonstrations by 10.0 points and self-collected successes by 5.5.

**微调与评估。** 所有微调策略都从同一 OpenWAM 检查点开始，训练配方相同：3,000 个梯度步、批量 16，仅更新视频主干自注意力层（§3.3）。48,000 个训练样本中，80% 为 RoboCasa365 人类示范，在各策略间保持一致。剩余 20% 是唯一变化因素：18 个任务每个均分配 530 个样本，来源分别为人类示范、完整任务指令下策略自主成功，或教练辅助成功。所有策略只以完整任务指令评估，在 20 个未见场景中，每任务各试三次，共 1,080 个回合。比较按回合配对，95% 置信区间按任务自助采样计算。第二个训练种子确认了比较结果：合并两个种子，CoachSI 比人类示范高 10.0 个百分点，比自主成功高 5.5 个百分点。

### coachsi-b052 · S4.F4

![原图](../../web/public/papers/coachsi/assets/fig4.svg)

Figure 4: **Instruction-content controls on 228 stalled states of the WAM and the VLA. (a) Share of continuations that complete the next subgoal, by steps after the stall. (b) Task success within 640 steps.**

图 4：**WAM 和 VLA 共 228 个停滞状态上的指令内容对照。(a) 停滞后不同步数内完成下一子目标的继续执行比例。(b) 640 步内的任务成功率。**

### coachsi-b053 · S4.SS2

4.2 One Next-Step Instruction Resolves the Stall

4.2 一条下一步指令解除停滞

### coachsi-b054 · S4.SS2.p1.1

**Policies have the skills, yet stall.** Both policies execute the individual steps reliably: on the atomic tasks of RoboCasa365, the WAM succeeds in 79.2% of episodes and the VLA in 86.2%. Yet once a long-horizon rollout stalls, it stays stalled: under the task instruction, 97% of continuations from a stalled state make no further progress within 320 steps. The failure is therefore not a missing skill. The policy holds a skill it does not invoke.

**策略有技能，却仍停滞。** 两种策略都能可靠执行单个步骤：在 RoboCasa365 基本任务上，WAM 成功率为 79.2%，VLA 为 86.2%。但长时程轨迹一旦停滞，就会继续停滞：保留完整任务指令时，97% 的停滞状态继续执行在 320 步内没有进一步进展。因此，这种失败不是缺少某项技能。策略拥有技能，却没有调用它。

### coachsi-b055 · S4.SS2.p2.1

We replace the task instruction with the oracle’s next-step instruction and change nothing else. Subgoal completion rises by $4.6\times$ (Fig. 3a), a gain of 10.5 points (95% CI [5.3, 17.6]), and the effect holds for both architectures: $4.2\times$ on the WAM and $6.4\times$ on the VLA. The effect is largest where the policy has not started the task, with a $6.3\times$ increase on states stalled before the first subgoal, and it carries through to the end of the task: task success rises by $2.3\times$. The curves keep separating for the full 640 steps.

我们只把完整任务指令替换成 oracle 的下一步指令，其他不变。子目标完成率提高至 4.6 倍（图 3a），增加 10.5 个百分点（95% CI [5.3,17.6]），且两种架构都有效：WAM 为 4.2 倍，VLA 为 6.4 倍。在尚未开始任务的状态上影响最大：第一个子目标前停滞的状态提高至 6.3 倍；收益也延续到整个任务结束，任务成功率提高至 2.3 倍。在完整 640 步时域内，曲线差距持续扩大。

### coachsi-b056 · S4.SS2.p3.1

**The gain comes from the content of the instruction.** Two controls on 228 of the stalled states isolate what the instruction contributes (Fig. 4). A paraphrase of the task instruction leaves subgoal completion unchanged ($+1.3$ points, 95% CI [$-0.2$, 3.0]), and the next-step instruction exceeds it by 9.4 points [3.3, 18.2]. Naming the wrong step lowers task success below that of the unchanged task instruction, and the correct step exceeds it by $4.6\times$. A stall is resolved by telling the policy the right step, not by telling it something new.

**收益来自指令内容。** 在其中 228 个停滞状态上，两项对照隔离指令的贡献（图 4）。改写完整任务指令并未改变子目标完成率（+1.3 个百分点，95% CI [-0.2,3.0]），下一步指令比它高 9.4 个百分点 [3.3,18.2]。给出错误步骤会使任务成功率低于不变的完整任务指令，正确步骤的任务成功率则是错误步骤的 4.6 倍。解除停滞靠的是告诉策略正确步骤，而不是随便换一句新话。

### coachsi-b057 · S4.F5

![原图](../../web/public/papers/coachsi/assets/fig5.svg)

Figure 5: **After CoachSI, the policy advances on its own. Unassisted rollouts on the 18 long-horizon tasks in unseen scenes (1,080 episodes per policy). (a) Share of episodes that have succeeded by each step. (b) Share of episodes that have completed a first subgoal. (c) Among episodes that complete a first subgoal, the share that complete the second, by steps after the first.**

图 5：**CoachSI 之后，策略能自行推进。未见场景中 18 个长时程任务的无辅助执行，每策略 1,080 回合。(a) 截至各步已成功的回合比例。(b) 已完成第一个子目标的回合比例。(c) 在完成第一个子目标的回合中，按其后经过步数统计完成第二个子目标的比例。**

### coachsi-b058 · S4.SS3

4.3 A Frozen VLM Is a Sufficient Coach

4.3 冻结 VLM 足以担任教练

### coachsi-b059 · S4.SS3.p1.1

We replace the oracle with the frozen VLM on the 261 stalled states evaluated with every instruction source (Fig. 3b). With camera images as its only input, the VLM coach follows the oracle curve over the full horizon and recovers 91% of the oracle gain at 320 steps (Fig. 3c); with access to state it recovers all of it. Selecting the next step requires no training, no robot data, and no privileged information: an off-the-shelf VLM already knows it.

在所有指令来源均完成评估的 261 个停滞状态上，我们用冻结 VLM 替代 oracle（图 3b）。仅以相机图像为输入时，VLM 教练在整个时域内跟随 oracle 曲线，320 步时恢复 oracle 增益的 91%（图 3c）；能访问状态时则恢复全部增益。选择下一步不需要额外训练、机器人数据或特权信息，现成 VLM 已经知道如何选择。

### coachsi-b060 · S4.SS4

4.4 Coached Experience Becomes Unassisted Capability

4.4 辅助经验转化为独立能力

### coachsi-b061 · S4.T1

Table 1: **Success on long-horizon tasks in unseen scenes** (18 tasks, 1,080 episodes). The fine-tuned policies receive the task instruction only; they share the training recipe and the per-task data budget and differ only in the source of the task data. The second row keeps the VLM coach in the loop at test time, without fine-tuning. CoachSI is reported for both coaches used in collection. $\Delta$ is the difference to the pretrained policy.

| Policy | VLM at test time | Success (%) | $\Delta$ |
| --- | --- | --- | --- |
| Pretrained | – | 47.4 | – |
| Pretrained + VLM coach in the loop | ✓ | 41.9 | $-5.5$ |
| + Human demonstrations | – | 49.4 | $+2.0$ |
| + Self-collected successes | – | 51.9 | $+4.5$ |
| CoachSI (image-only coach) | – | 56.8 | $+9.4$ |
| CoachSI (state-based coach) | – | **59.3** | $\mathbf{+11.9}$ |

表 1：**未见场景中长时程任务的成功率**（18 个任务、1,080 回合）。微调策略只接收完整任务指令，训练配方和每任务数据预算相同，唯一差别是任务数据来源。第二行不微调，测试时保留 VLM 教练。两种收集教练的 CoachSI 均予报告。$\Delta$ 是相对预训练策略的差值。

| 策略 | 测试时使用 VLM | 成功率（%） | $\Delta$ |
| --- | --- | --- | --- |
| 预训练策略 | – | 47.4 | – |
| 预训练策略 + 在线 VLM 教练 | ✓ | 41.9 | $-5.5$ |
| + 人类示范 | – | 49.4 | $+2.0$ |
| + 自主成功轨迹 | – | 51.9 | $+4.5$ |
| CoachSI（纯图像教练） | – | 56.8 | $+9.4$ |
| CoachSI（状态教练） | – | **59.3** | $\mathbf{+11.9}$ |

### coachsi-b062 · S4.T2

Table 2: **Ablation of CoachSI.** Unassisted success on the 18 long-horizon tasks in unseen scenes (1,080 episodes, task instruction only). Each row removes one component and keeps the training recipe and data budget. $\Delta$ is the difference to CoachSI.

| Variant | Success (%) | $\Delta$ |
| --- | --- | --- |
| CoachSI | **59.3** | – |
| Without hindsight relabeling | 51.7 | $-7.6$ |
| Without the coach (self-collected) | 51.9 | $-7.3$ |

表 2：**CoachSI 消融。**未见场景中 18 个长时程任务的无辅助成功率（1,080 回合，仅任务指令）。每行去掉一个组件，训练配方和数据预算不变。$\Delta$ 为相对 CoachSI 的差值。

| 变体 | 成功率（%） | $\Delta$ |
| --- | --- | --- |
| CoachSI | **59.3** | – |
| 无事后重标注 | 51.7 | $-7.6$ |
| 无教练（自主收集） | 51.9 | $-7.3$ |

### coachsi-b063 · S4.F6

![原图](../../web/public/papers/coachsi/assets/fig6.svg)

Figure 6: **Unassisted success per task before and after CoachSI. Each row is one long-horizon task, evaluated on 20 unseen scenes with three trials each. CoachSI improves on the pretrained policy on 14 of the 18 tasks.**

图 6：**CoachSI 前后各任务无辅助成功率。每行是一个长时程任务，在 20 个未见场景中各试三次。CoachSI 在 18 个任务中的 14 个上优于预训练策略。**

### coachsi-b064 · S4.F7

![原图](../../web/public/papers/coachsi/assets/fig7.svg)

Figure 7: **The gain follows the successes that only coaching produces. Each point is one task. The horizontal axis is the share of the 100 collection scenes that the policy solves with the coach and fails alone; the vertical axis is the gain in unassisted success of CoachSI over the pretrained policy.**

图 7：**提升随只有教练能产生的成功而变化。每个点是一个任务。横轴为 100 个收集场景中“有教练成功、独立失败”的比例；纵轴为 CoachSI 相对预训练策略的无辅助成功率提升。**

### coachsi-b065 · S4.F8

![原图](../../web/public/papers/coachsi/assets/fig8.png)

Figure 8: **CoachSI continues where the pretrained policy stalls. Unassisted rollouts on three long-horizon tasks in unseen scenes. In each task, both policies start from the same initial state and receive only the task instruction. *Left:* both policies complete the first step. *Right:* the pretrained policy then stalls and makes no progress for the rest of the episode; CoachSI proceeds to the next step and completes the task, with no coach at test time. Bars show each episode on a common step axis: the first step (green), the stall (hatched), and the second step (blue).**

图 8：**CoachSI 在预训练策略停滞处继续推进。三个长时程任务在未见场景中的无辅助执行。每个任务，两种策略从相同初始状态开始，只接收完整任务指令。*左：*两者均完成第一步。*右：*预训练策略随后停滞，余下回合不再推进；CoachSI 则进入下一步并完成任务，测试时不使用教练。条形图使用共同步数轴，分别标出第一步（绿色）、停滞（斜线）和第二步（蓝色）。**

### coachsi-b066 · S4.SS4.p1.1

**Coaching yields successes the policy does not produce alone.** With the image-only coach in the loop, the policy completes 28.7% of the evaluation episodes it fails on its own. The training data shows the same pattern: we roll out the policy with and without the coach from identical initial states, 100 scenes for each of the 18 tasks, and a third of the 694 coached successes come from initial states where the policy alone fails. These trajectories lie outside what self-collection reaches.

**指导产生策略独立执行得不到的成功。** 纯图像教练在线参与时，策略能完成独立执行失败的评估回合中的 28.7%。训练数据也呈现同样模式：18 个任务每个 100 个场景，分别从相同初始状态运行有教练和无教练策略；694 条辅助成功轨迹中，三分之一来自策略独立执行会失败的初始状态。这些轨迹超出了自主收集能达到的范围。

### coachsi-b067 · S4.SS4.p2.1

**CoachSI improves the policy where demonstrations and self-collection do not.** Tab. 1 reports unassisted success. Additional human demonstrations raise the pretrained policy from 47.4% to 49.4%, and the policy’s own successes reach 51.9%. CoachSI reaches 59.3%, a gain of 11.9 points over the pretrained policy. It exceeds human demonstrations by 9.8 points (95% CI [4.0, 16.3]) and self-collected successes by 7.3 points [4.0, 10.7], and it does so with fewer trajectories than self-collection (694 against 794). At an equal budget, what matters is not how much the policy practices but whether the practice contains what it cannot yet do.

**在人类示范和自主收集难以改进处，CoachSI 能改进策略。** 表 1 报告无辅助成功率。额外人类示范使预训练策略从 47.4% 升至 49.4%，策略自身成功轨迹达到 51.9%。CoachSI 达到 59.3%，比预训练策略高 11.9 个百分点。它比人类示范高 9.8 个百分点（95% CI [4.0,16.3]），比自主成功高 7.3 个百分点 [4.0,10.7]，而使用的轨迹还少于自主收集（694 对 794）。相同预算下，重要的不是练习多少，而是练习中是否包含策略尚不能独立完成的内容。

### coachsi-b068 · S4.SS4.p3.1

**CoachSI works from camera images alone.** With a coach that sees only camera images during collection, CoachSI reaches 56.8% (Tab. 1), 9.4 points above the pretrained policy (95% CI [2.3, 17.9]), 7.3 above human demonstrations [1.7, 13.9], and 4.8 above self-collected successes [0.6, 9.5].

**CoachSI 只看相机图像也有效。** 收集阶段的教练只看相机图像时，CoachSI 达到 56.8%（表 1），比预训练策略高 9.4 个百分点（95% CI [2.3,17.9]），比人类示范高 7.3 个百分点 [1.7,13.9]，比自主成功高 4.8 个百分点 [0.6,9.5]。

### coachsi-b069 · S4.SS4.p4.1

**The coach is better distilled than deployed.** Keeping the coach in the loop at test time, the deployment mode of hierarchical systems [1, 47], yields 41.9% (Tab. 1): the coach adds successes the policy does not reach alone, but it also redirects episodes the policy would have completed. CoachSI keeps only the successes. The fine-tuned policy exceeds the coached pretrained policy by 17.3 points (95% CI [9.8, 26.5]) and queries no VLM at test time, where the coach in the loop is queried 43 times per episode.

**教练更适合被蒸馏，而不是一直部署。** 测试时始终保留教练这种分层系统部署方式 [1, 47]，得到 41.9%（表 1）：教练带来一些策略独立达不到的成功，却也打断了原本能够完成的回合。CoachSI 只保留成功。微调策略比受教练指导的预训练策略高 17.3 个百分点（95% CI [9.8,26.5]），且测试时不查询 VLM；在线保留教练则每回合查询 43 次。

### coachsi-b070 · S4.SS4.p5.1

**Every component of CoachSI contributes.** Tab. 2 removes one component at a time. Without the coach, the policy trains on its own successes and reaches 51.9%. Without hindsight relabeling, the coached data keeps the next-step instructions the policy executed, and success falls to 51.7%, 7.6 points below CoachSI (95% CI [3.8, 11.3]): coached experience becomes a capability under the task instruction because it is relabeled with it.

**CoachSI 各组件均有贡献。** 表 2 每次去掉一个组件。没有教练时，策略用自身成功训练，达到 51.9%。没有事后重标注时，辅助数据仍保留执行时的下一步指令，成功率降到 51.7%，比 CoachSI 低 7.6 个百分点（95% CI [3.8,11.3]）：辅助经验之所以能变成完整任务指令下的能力，是因为重标注把它们绑定到了该任务指令。

### coachsi-b071 · S4.SS4.p6.1

**The policy now takes the next step by itself.** Fig. 5 follows the unassisted rollouts over time. By step 1,200, CoachSI has reached the success rate that the pretrained policy attains only at the end of the episode (Fig. 5a). The difference appears from the first step of the task: within 320 steps of the start, 41.5% of CoachSI episodes have completed a first subgoal, against 23.9% for the pretrained policy, 24.9% with human demonstrations, and 28.8% with self-collected successes (Fig. 5b). After the first subgoal, the policy proceeds to the second more often and sooner (Fig. 5c). On episodes that both policies complete, CoachSI finishes in a median of 593 steps, against 735 for the policy fine-tuned on human demonstrations. This is the behavior the coach induced in Fig. 3, now produced without the coach.

**策略如今会自己迈出下一步。** 图 5 跟踪无辅助执行的时间进展。第 1,200 步，CoachSI 就达到预训练策略在回合结束时才达到的成功率（图 5a）。差异从任务第一步就出现：开始后的 320 步内，CoachSI 有 41.5% 回合完成第一子目标，预训练策略为 23.9%，人类示范微调为 24.9%，自主成功微调为 28.8%（图 5b）。完成第一个子目标后，策略更常、更快地推进到第二个（图 5c）。在两个策略均成功的回合中，CoachSI 完成步数中位数为 593，而人类示范微调策略为 735。这正是图 3 中教练诱导的行为，如今无需教练也能产生。

### coachsi-b072 · S4.SS4.p7.1

**The gain is broad, and the skills were already there.** CoachSI improves on the pretrained policy on 14 of the 18 tasks (Fig. 6). The largest gains are on tasks the pretrained policy rarely completes: FillKettle rises from 18.3% to 70.0% and HeatMug from 41.7% to 86.7%. Across tasks, the gain follows the share of scenes that only coaching solves (Pearson $r=0.70$, $p=0.001$; Fig. 7): the policy improves where the coach showed it successes it could not produce. The action backbone is frozen throughout, so every motor command at test time is produced by the pretrained weights. What changed is the video backbone’s prediction of what happens next. Fig. 8 shows the result on three tasks: the pretrained policy completes the first step and stalls for the rest of the episode, while CoachSI, from the same initial state and the same task instruction, proceeds to the next step and completes the task. Language coaching taught the policy the next step, and the skills it already had did the rest.

**收益覆盖较广，技能原本已经存在。** CoachSI 在 18 个任务中的 14 个上优于预训练策略（图 6）。最大收益来自预训练策略很少完成的任务：FillKettle 从 18.3% 升至 70.0%，HeatMug 从 41.7% 升至 86.7%。跨任务看，提升与只有教练能解决的场景比例相关（Pearson $r=0.70,p=0.001$；图 7）：教练展示了策略独立不能产生的成功，策略就在那里改善。动作主干始终冻结，所以测试时每条运动命令仍由预训练权重产生。改变的是视频主干对下一步的预测。图 8 展示三个任务的结果：预训练策略完成第一步后一直停滞，而 CoachSI 从相同初始状态、接收相同任务指令，却能进入下一步并完成任务。语言指导教会策略下一步，其余由原有技能完成。

### coachsi-b073 · S5

5 Conclusion

5 结论

### coachsi-b074 · S5.p1.1

We presented CoachSI, a self-improvement method guided by language alone. A frozen VLM coach tells a stalled policy its next step, and fine-tuning on the relabeled successes turns the coached behavior into the policy’s own. A single next-step instruction raises subgoal completion on stalled states by $4.6\times$ on a WAM and a VLA, and an off-the-shelf VLM supplies it from camera images alone. Fine-tuning on the coached experience raises unassisted success in unseen scenes from 47.4% to 59.3%, above both human demonstrations and self-collected experience at an equal data budget, with the action backbone frozen. Generalist policies already hold the skills that long-horizon tasks require. What they need is to be told the next step, once.

本文提出了只用语言指导的自我改进方法 CoachSI。冻结 VLM 教练告诉停滞策略下一步，再用重标注后的成功经验微调，将辅助行为转为策略自身能力。在 WAM 和 VLA 的停滞状态上，一条下一步指令让子目标完成率达到原来的 4.6 倍，现成 VLM 只看相机图像就能提供该指令。在动作主干冻结、数据预算相同的条件下，用辅助经验微调使未见场景的无辅助成功率从 47.4% 升至 59.3%，超过人类示范和自主收集经验。通用策略已经具备长时程任务所需技能。它们需要的是被教会一次下一步该怎么走。

### coachsi-b075 · bib

References

参考文献（书目信息保留原文，以便检索核对）

### coachsi-b076 · bib.bib1

[1]

Michael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron
David, Chelsea Finn, et al.


Do as I can, not as I say: Grounding language in robotic
affordances.


*arXiv preprint arXiv:2204.01691*, 2022.

[1]

Michael Ahn, Anthony Brohan, Noah Brown, Yevgen Chebotar, Omar Cortes, Byron
David, Chelsea Finn, et al.


Do as I can, not as I say: Grounding language in robotic
affordances.


*arXiv preprint arXiv:2204.01691*, 2022.

### coachsi-b077 · bib.bib2

[2]

Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Kevin Black, Ken Conley,
et al.


$\pi^{*}_{0.6}$: a VLA that learns from experience.


In *Robotics: Science and Systems (RSS)*, 2026.

[2]

Ali Amin, Raichelle Aniceto, Ashwin Balakrishna, Kevin Black, Ken Conley,
et al.


$\pi^{*}_{0.6}$: a VLA that learns from experience.


In *Robotics: Science and Systems (RSS)*, 2026.

### coachsi-b078 · bib.bib3

[3]

Marcin Andrychowicz, Filip Wolski, Alex Ray, Jonas Schneider, Rachel Fong,
Peter Welinder, Bob McGrew, Josh Tobin, Pieter Abbeel, and Wojciech Zaremba.


Hindsight experience replay.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2017.

[3]

Marcin Andrychowicz, Filip Wolski, Alex Ray, Jonas Schneider, Rachel Fong,
Peter Welinder, Bob McGrew, Josh Tobin, Pieter Abbeel, and Wojciech Zaremba.


Hindsight experience replay.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2017.

### coachsi-b079 · bib.bib4

[4]

Suneel Belkhale, Tianli Ding, Ted Xiao, Pierre Sermanet, Quan Vuong, Jonathan
Tompson, Yevgen Chebotar, Debidatta Dwibedi, and Dorsa Sadigh.


RT-H: Action hierarchies using language.


In *Robotics: Science and Systems (RSS)*, 2024.

[4]

Suneel Belkhale, Tianli Ding, Ted Xiao, Pierre Sermanet, Quan Vuong, Jonathan
Tompson, Yevgen Chebotar, Debidatta Dwibedi, and Dorsa Sadigh.


RT-H: Action hierarchies using language.


In *Robotics: Science and Systems (RSS)*, 2024.

### coachsi-b080 · bib.bib5

[5]

Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan
Esmail, et al.


$\pi_{0.5}$: a vision-language-action model with open-world
generalization.


In *Conference on Robot Learning (CoRL)*, 2025a.

[5]

Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan
Esmail, et al.


$\pi_{0.5}$: a vision-language-action model with open-world
generalization.


In *Conference on Robot Learning (CoRL)*, 2025a.

### coachsi-b081 · bib.bib6

[6]

Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea
Finn, Niccolo Fusai, et al.


$\pi_{0}$: A vision-language-action flow model for general robot
control.


In *Robotics: Science and Systems (RSS)*, 2025b.

[6]

Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea
Finn, Niccolo Fusai, et al.


$\pi_{0}$: A vision-language-action flow model for general robot
control.


In *Robotics: Science and Systems (RSS)*, 2025b.

### coachsi-b082 · bib.bib7

[7]

Konstantinos Bousmalis, Giulia Vezzani, Dushyant Rao, Coline Devin, Alex X.
Lee, Maria Bauza, Todor Davchev, et al.


RoboCat: A self-improving generalist agent for robotic
manipulation.


*Transactions on Machine Learning Research*, 2023.

[7]

Konstantinos Bousmalis, Giulia Vezzani, Dushyant Rao, Coline Devin, Alex X.
Lee, Maria Bauza, Todor Davchev, et al.


RoboCat: A self-improving generalist agent for robotic
manipulation.


*Transactions on Machine Learning Research*, 2023.

### coachsi-b083 · bib.bib8

[8]

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Xi Chen,
Krzysztof Choromanski, Tianli Ding, et al.


RT-2: Vision-language-action models transfer web knowledge to
robotic control.


*arXiv preprint arXiv:2307.15818*, 2023a.

[8]

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Xi Chen,
Krzysztof Choromanski, Tianli Ding, et al.


RT-2: Vision-language-action models transfer web knowledge to
robotic control.


*arXiv preprint arXiv:2307.15818*, 2023a.

### coachsi-b084 · bib.bib9

[9]

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Joseph Dabis,
Chelsea Finn, Keerthana Gopalakrishnan, et al.


RT-1: Robotics transformer for real-world control at scale.


In *Robotics: Science and Systems (RSS)*, 2023b.

[9]

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Joseph Dabis,
Chelsea Finn, Keerthana Gopalakrishnan, et al.


RT-1: Robotics transformer for real-world control at scale.


In *Robotics: Science and Systems (RSS)*, 2023b.

### coachsi-b085 · bib.bib10

[10]

Qianzhong Chen, Hau Zheng, Justin Yu, Suning Huang, Jiankai Sun, Ken Goldberg,
Chuan Wen, Pieter Abbeel, Yide Shentu, Philipp Wu, and Mac Schwager.


SARM2: Multi-task stage aware reward modeling for self improving
robotic manipulation.


*arXiv preprint arXiv:2606.10305*, 2026.

[10]

Qianzhong Chen, Hau Zheng, Justin Yu, Suning Huang, Jiankai Sun, Ken Goldberg,
Chuan Wen, Pieter Abbeel, Yide Shentu, Philipp Wu, and Mac Schwager.


SARM2: Multi-task stage aware reward modeling for self improving
robotic manipulation.


*arXiv preprint arXiv:2606.10305*, 2026.

### coachsi-b086 · bib.bib11

[11]

Cheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin
Burchfiel, and Shuran Song.


Diffusion policy: Visuomotor policy learning via action diffusion.


In *Robotics: Science and Systems (RSS)*, 2023.

[11]

Cheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin
Burchfiel, and Shuran Song.


Diffusion policy: Visuomotor policy learning via action diffusion.


In *Robotics: Science and Systems (RSS)*, 2023.

### coachsi-b087 · bib.bib12

[12]

Yinpei Dai, Jayjun Lee, Nima Fazeli, and Joyce Chai.


RACER: Rich language-guided failure recovery policies for imitation
learning.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2025.

[12]

Yinpei Dai, Jayjun Lee, Nima Fazeli, and Joyce Chai.


RACER: Rich language-guided failure recovery policies for imitation
learning.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2025.

### coachsi-b088 · bib.bib13

[13]

Yilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Joshua B. Tenenbaum,
Dale Schuurmans, and Pieter Abbeel.


Learning universal policies via text-guided video generation.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2023.

[13]

Yilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Joshua B. Tenenbaum,
Dale Schuurmans, and Pieter Abbeel.


Learning universal policies via text-guided video generation.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2023.

### coachsi-b089 · bib.bib14

[14]

Jiafei Duan, Wentao Yuan, Wilbert Pumacay, Yi Ru Wang, Kiana Ehsani, Dieter
Fox, and Ranjay Krishna.


Manipulate-Anything: Automating real-world robots using
vision-language models.


In *Conference on Robot Learning (CoRL)*, 2024.

[14]

Jiafei Duan, Wentao Yuan, Wilbert Pumacay, Yi Ru Wang, Kiana Ehsani, Dieter
Fox, and Ranjay Krishna.


Manipulate-Anything: Automating real-world robots using
vision-language models.


In *Conference on Robot Learning (CoRL)*, 2024.

### coachsi-b090 · bib.bib15

[15]

Jiafei Duan, Wilbert Pumacay, Nishanth Kumar, Yi Ru Wang, Shulin Tian, Wentao
Yuan, Ranjay Krishna, Dieter Fox, Ajay Mandlekar, and Yijie Guo.


AHA: A vision-language-model for detecting and reasoning over
failures in robotic manipulation.


In *International Conference on Learning Representations
(ICLR)*, 2025.

[15]

Jiafei Duan, Wilbert Pumacay, Nishanth Kumar, Yi Ru Wang, Shulin Tian, Wentao
Yuan, Ranjay Krishna, Dieter Fox, Ajay Mandlekar, and Yijie Guo.


AHA: A vision-language-model for detecting and reasoning over
failures in robotic manipulation.


In *International Conference on Learning Representations
(ICLR)*, 2025.

### coachsi-b091 · bib.bib16

[16]

Yiguo Fan, Pengxiang Ding, Shuanghao Bai, Xinyang Tong, Yuyang Zhu, Hongchao
Lu, Fengqi Dai, Wei Zhao, Yang Liu, Siteng Huang, Zhaoxin Fan, Badong Chen,
and Donglin Wang.


Long-VLA: Unleashing long-horizon capability of vision language
action model for robot manipulation.


In *Conference on Robot Learning (CoRL)*, 2025.

[16]

Yiguo Fan, Pengxiang Ding, Shuanghao Bai, Xinyang Tong, Yuyang Zhu, Hongchao
Lu, Fengqi Dai, Wei Zhao, Yang Liu, Siteng Huang, Zhaoxin Fan, Badong Chen,
and Donglin Wang.


Long-VLA: Unleashing long-horizon capability of vision language
action model for robot manipulation.


In *Conference on Robot Learning (CoRL)*, 2025.

### coachsi-b092 · bib.bib17

[17]

Huy Ha, Pete Florence, and Shuran Song.


Scaling up and distilling down: Language-guided robot skill
acquisition.


In *Conference on Robot Learning (CoRL)*, 2023.

[17]

Huy Ha, Pete Florence, and Shuran Song.


Scaling up and distilling down: Language-guided robot skill
acquisition.


In *Conference on Robot Learning (CoRL)*, 2023.

### coachsi-b093 · bib.bib18

[18]

Jiaheng Hu, Mohit Shridhar, Caden Lu, Dhruv Shah, Hao-Tien Lewis Chiang, Jie
Tan, and Annie Xie.


What matters in orchestrating robot policies: A systematic study of
hierarchical VLA agents.


*arXiv preprint arXiv:2606.10267*, 2026.

[18]

Jiaheng Hu, Mohit Shridhar, Caden Lu, Dhruv Shah, Hao-Tien Lewis Chiang, Jie
Tan, and Annie Xie.


What matters in orchestrating robot policies: A systematic study of
hierarchical VLA agents.


*arXiv preprint arXiv:2606.10267*, 2026.

### coachsi-b094 · bib.bib19

[19]

Yucheng Hu, Yanjiang Guo, Pengchao Wang, Xiaoyu Chen, Yen-Jen Wang, Jianke
Zhang, Koushil Sreenath, Chaochao Lu, and Jianyu Chen.


Video prediction policy: A generalist robot policy with predictive
visual representations.


In *International Conference on Machine Learning (ICML)*, 2025.

[19]

Yucheng Hu, Yanjiang Guo, Pengchao Wang, Xiaoyu Chen, Yen-Jen Wang, Jianke
Zhang, Koushil Sreenath, Chaochao Lu, and Jianyu Chen.


Video prediction policy: A generalist robot policy with predictive
visual representations.


In *International Conference on Machine Learning (ICML)*, 2025.

### coachsi-b095 · bib.bib20

[20]

Wenlong Huang, Pieter Abbeel, Deepak Pathak, and Igor Mordatch.


Language models as zero-shot planners: Extracting actionable
knowledge for embodied agents.


In *International Conference on Machine Learning (ICML)*,
2022a.

[20]

Wenlong Huang, Pieter Abbeel, Deepak Pathak, and Igor Mordatch.


Language models as zero-shot planners: Extracting actionable
knowledge for embodied agents.


In *International Conference on Machine Learning (ICML)*,
2022a.

### coachsi-b096 · bib.bib21

[21]

Wenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy
Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Noah
Brown, Tomas Jackson, Linda Luu, Sergey Levine, Karol Hausman, and Brian
Ichter.


Inner monologue: Embodied reasoning through planning with language
models.


In *Conference on Robot Learning (CoRL)*, 2022b.

[21]

Wenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy
Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Noah
Brown, Tomas Jackson, Linda Luu, Sergey Levine, Karol Hausman, and Brian
Ichter.


Inner monologue: Embodied reasoning through planning with language
models.


In *Conference on Robot Learning (CoRL)*, 2022b.

### coachsi-b097 · bib.bib22

[22]

Eric Jang, Alex Irpan, Mohi Khansari, Daniel Kappler, Frederik Ebert, Corey
Lynch, Sergey Levine, and Chelsea Finn.


BC-Z: Zero-shot task generalization with robotic imitation
learning.


In *Conference on Robot Learning (CoRL)*, 2022.

[22]

Eric Jang, Alex Irpan, Mohi Khansari, Daniel Kappler, Frederik Ebert, Corey
Lynch, Sergey Levine, and Chelsea Finn.


BC-Z: Zero-shot task generalization with robotic imitation
learning.


In *Conference on Robot Learning (CoRL)*, 2022.

### coachsi-b098 · bib.bib23

[23]

Michael Kelly, Chelsea Sidrane, Katherine Driggs-Campbell, and Mykel J.
Kochenderfer.


HG-DAgger: Interactive imitation learning with human experts.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2019.

[23]

Michael Kelly, Chelsea Sidrane, Katherine Driggs-Campbell, and Mykel J.
Kochenderfer.


HG-DAgger: Interactive imitation learning with human experts.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2019.

### coachsi-b099 · bib.bib24

[24]

Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna,
Suraj Nair, Rafael Rafailov, Ethan Foster, Pannag Sanketi, Quan Vuong, Thomas
Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy
Liang, and Chelsea Finn.


OpenVLA: An open-source vision-language-action model.


In *Conference on Robot Learning (CoRL)*, 2024.

[24]

Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna,
Suraj Nair, Rafael Rafailov, Ethan Foster, Pannag Sanketi, Quan Vuong, Thomas
Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy
Liang, and Chelsea Finn.


OpenVLA: An open-source vision-language-action model.


In *Conference on Robot Learning (CoRL)*, 2024.

### coachsi-b100 · bib.bib25

[25]

Moo Jin Kim, Yihuai Gao, Tsung-Yi Lin, Yen-Chen Lin, Yunhao Ge, Grace Lam,
Percy Liang, Shuran Song, Ming-Yu Liu, Chelsea Finn, and Jinwei Gu.


Cosmos Policy: Fine-tuning video models for visuomotor control and
planning.


In *International Conference on Learning Representations
(ICLR)*, 2026.

[25]

Moo Jin Kim, Yihuai Gao, Tsung-Yi Lin, Yen-Chen Lin, Yunhao Ge, Grace Lam,
Percy Liang, Shuran Song, Ming-Yu Liu, Chelsea Finn, and Jinwei Gu.


Cosmos Policy: Fine-tuning video models for visuomotor control and
planning.


In *International Conference on Learning Representations
(ICLR)*, 2026.

### coachsi-b101 · bib.bib26

[26]

Tony Lee, Andrew Wagenmaker, Karl Pertsch, Percy Liang, Sergey Levine, and
Chelsea Finn.


RoboReward: General-purpose vision-language reward models for
robotics.


*arXiv preprint arXiv:2601.00675*, 2026.

[26]

Tony Lee, Andrew Wagenmaker, Karl Pertsch, Percy Liang, Sergey Levine, and
Chelsea Finn.


RoboReward: General-purpose vision-language reward models for
robotics.


*arXiv preprint arXiv:2601.00675*, 2026.

### coachsi-b102 · bib.bib27

[27]

Shuang Li, Yihuai Gao, Dorsa Sadigh, and Shuran Song.


Unified video action model.


In *Robotics: Science and Systems (RSS)*, 2025.

[27]

Shuang Li, Yihuai Gao, Dorsa Sadigh, and Shuran Song.


Unified video action model.


In *Robotics: Science and Systems (RSS)*, 2025.

### coachsi-b103 · bib.bib28

[28]

Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete
Florence, and Andy Zeng.


Code as policies: Language model programs for embodied control.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2023.

[28]

Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete
Florence, and Andy Zeng.


Code as policies: Language model programs for embodied control.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2023.

### coachsi-b104 · bib.bib29

[29]

Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter
Stone.


LIBERO: Benchmarking knowledge transfer for lifelong robot
learning.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2023a.

[29]

Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter
Stone.


LIBERO: Benchmarking knowledge transfer for lifelong robot
learning.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2023a.

### coachsi-b105 · bib.bib30

[30]

Huihan Liu, Alice Chen, Yuke Zhu, Adith Swaminathan, Andrey Kolobov, and
Ching-An Cheng.


Interactive robot learning from verbal correction.


*arXiv preprint arXiv:2310.17555*, 2023b.

[30]

Huihan Liu, Alice Chen, Yuke Zhu, Adith Swaminathan, Andrey Kolobov, and
Ching-An Cheng.


Interactive robot learning from verbal correction.


*arXiv preprint arXiv:2310.17555*, 2023b.

### coachsi-b106 · bib.bib31

[31]

Huihan Liu, Soroush Nasiriany, Lance Zhang, Zhiyao Bao, and Yuke Zhu.


Robot learning on the job: Human-in-the-loop autonomy and learning
during deployment.


In *Robotics: Science and Systems (RSS)*, 2023c.

[31]

Huihan Liu, Soroush Nasiriany, Lance Zhang, Zhiyao Bao, and Yuke Zhu.


Robot learning on the job: Human-in-the-loop autonomy and learning
during deployment.


In *Robotics: Science and Systems (RSS)*, 2023c.

### coachsi-b107 · bib.bib32

[32]

Jiajun Liu, Yifan Chen, Yichao Liu, Jiayi Zhang, Ruoqu Chen, Shaoxuan Xie,
Guocai Yao, Mengdi Xu, Sen Cui, and Changshui Zhang.


RoboCoach: World models as active coaches for compositional robot
skills.


*arXiv preprint arXiv:2609.39685*, 2026.

[32]

Jiajun Liu, Yifan Chen, Yichao Liu, Jiayi Zhang, Ruoqu Chen, Shaoxuan Xie,
Guocai Yao, Mengdi Xu, Sen Cui, and Changshui Zhang.


RoboCoach: World models as active coaches for compositional robot
skills.


*arXiv preprint arXiv:2609.39685*, 2026.

### coachsi-b108 · bib.bib33

[33]

Zeyi Liu, Arpit Bahety, and Shuran Song.


REFLECT: Summarizing robot experiences for failure explanation and
correction.


In *Conference on Robot Learning (CoRL)*, 2023d.

[33]

Zeyi Liu, Arpit Bahety, and Shuran Song.


REFLECT: Summarizing robot experiences for failure explanation and
correction.


In *Conference on Robot Learning (CoRL)*, 2023d.

### coachsi-b109 · bib.bib34

[34]

Jianlan Luo, Charles Xu, Jeffrey Wu, and Sergey Levine.


Precise and dexterous robotic manipulation via human-in-the-loop
reinforcement learning.


*Science Robotics*, 10(105):eads5033, 2025.

[34]

Jianlan Luo, Charles Xu, Jeffrey Wu, and Sergey Levine.


Precise and dexterous robotic manipulation via human-in-the-loop
reinforcement learning.


*Science Robotics*, 10(105):eads5033, 2025.

### coachsi-b110 · bib.bib35

[35]

Meng Luo, Zechen Bai, Shanqing Xu, Yanlin Li, Kaixin Li, Mengchen Qian, Weifeng
Lu, Ran Zhang, Yingtian Zou, Ziyang Luo, Wei Chen, and Hongzhan Lin.


Toward recursive self-improvement in physical AI.


*arXiv preprint arXiv:2610.29677*, 2026.

[35]

Meng Luo, Zechen Bai, Shanqing Xu, Yanlin Li, Kaixin Li, Mengchen Qian, Weifeng
Lu, Ran Zhang, Yingtian Zou, Ziyang Luo, Wei Chen, and Hongzhan Lin.


Toward recursive self-improvement in physical AI.


*arXiv preprint arXiv:2610.29677*, 2026.

### coachsi-b111 · bib.bib36

[36]

Yecheng Jason Ma, Joey Hejna, Ayzaan Wahid, Chuyuan Fu, Dhruv Shah, Jacky
Liang, Zhuo Xu, Sean Kirmani, Peng Xu, Danny Driess, Ted Xiao, Jonathan
Tompson, Osbert Bastani, Dinesh Jayaraman, Wenhao Yu, Tingnan Zhang, Dorsa
Sadigh, and Fei Xia.


Vision language models are in-context value learners.


In *International Conference on Learning Representations
(ICLR)*, 2025.

[36]

Yecheng Jason Ma, Joey Hejna, Ayzaan Wahid, Chuyuan Fu, Dhruv Shah, Jacky
Liang, Zhuo Xu, Sean Kirmani, Peng Xu, Danny Driess, Ted Xiao, Jonathan
Tompson, Osbert Bastani, Dinesh Jayaraman, Wenhao Yu, Tingnan Zhang, Dorsa
Sadigh, and Fei Xia.


Vision language models are in-context value learners.


In *International Conference on Learning Representations
(ICLR)*, 2025.

### coachsi-b112 · bib.bib37

[37]

Oier Mees, Lukas Hermann, Erick Rosete-Beas, and Wolfram Burgard.


CALVIN: A benchmark for language-conditioned policy learning for
long-horizon robot manipulation tasks.


*IEEE Robotics and Automation Letters*, 7:7327–7334,
2022.

[37]

Oier Mees, Lukas Hermann, Erick Rosete-Beas, and Wolfram Burgard.


CALVIN: A benchmark for language-conditioned policy learning for
long-horizon robot manipulation tasks.


*IEEE Robotics and Automation Letters*, 7:7327–7334,
2022.

### coachsi-b113 · bib.bib38

[38]

Soroush Nasiriany, Abhiram Maddukuri, Lance Zhang, Adeet Parikh, Aaron Lo,
Abhishek Joshi, Ajay Mandlekar, and Yuke Zhu.


RoboCasa: Large-scale simulation of everyday tasks for generalist
robots.


In *Robotics: Science and Systems (RSS)*, 2024.

[38]

Soroush Nasiriany, Abhiram Maddukuri, Lance Zhang, Adeet Parikh, Aaron Lo,
Abhishek Joshi, Ajay Mandlekar, and Yuke Zhu.


RoboCasa: Large-scale simulation of everyday tasks for generalist
robots.


In *Robotics: Science and Systems (RSS)*, 2024.

### coachsi-b114 · bib.bib39

[39]

Soroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.


RoboCasa365: A large-scale simulation framework for training and
benchmarking generalist robots.


In *International Conference on Learning Representations
(ICLR)*, 2026.

[39]

Soroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu.


RoboCasa365: A large-scale simulation framework for training and
benchmarking generalist robots.


In *International Conference on Learning Representations
(ICLR)*, 2026.

### coachsi-b115 · bib.bib40

[40]

NVIDIA, Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da,
Runyu Ding, Linxi Fan, Yu Fang, et al.


GR00T N1: An open foundation model for generalist humanoid robots.


*arXiv preprint arXiv:2503.14734*, 2025.

[40]

NVIDIA, Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da,
Runyu Ding, Linxi Fan, Yu Fang, et al.


GR00T N1: An open foundation model for generalist humanoid robots.


*arXiv preprint arXiv:2503.14734*, 2025.

### coachsi-b116 · bib.bib41

[41]

Octo Model Team, Dibya Ghosh, Homer Walke, Karl Pertsch, Kevin Black, Oier
Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo,
You Liang Tan, Lawrence Yunliang Chen, Pannag Sanketi, Quan Vuong, Ted Xiao,
Dorsa Sadigh, Chelsea Finn, and Sergey Levine.


Octo: An open-source generalist robot policy.


In *Robotics: Science and Systems (RSS)*, 2024.

[41]

Octo Model Team, Dibya Ghosh, Homer Walke, Karl Pertsch, Kevin Black, Oier
Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo,
You Liang Tan, Lawrence Yunliang Chen, Pannag Sanketi, Quan Vuong, Ted Xiao,
Dorsa Sadigh, Chelsea Finn, and Sergey Levine.


Octo: An open-source generalist robot policy.


In *Robotics: Science and Systems (RSS)*, 2024.

### coachsi-b117 · bib.bib42

[42]

Open X-Embodiment Collaboration.


Open X-Embodiment: Robotic learning datasets and RT-X models.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2024.

[42]

Open X-Embodiment Collaboration.


Open X-Embodiment: Robotic learning datasets and RT-X models.


In *IEEE International Conference on Robotics and Automation
(ICRA)*, 2024.

### coachsi-b118 · bib.bib43

[43]

Qwen Team.


Qwen3.8-Max: A new bar for coding and cowork.


[https://qwen.ai/blog?id=qwen3.8](https://qwen.ai/blog?id=qwen3.8), 2026.

[43]

Qwen Team.


Qwen3.8-Max: A new bar for coding and cowork.


[https://qwen.ai/blog?id=qwen3.8](https://qwen.ai/blog?id=qwen3.8), 2026.

### coachsi-b119 · bib.bib44

[44]

Stéphane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell.


A reduction of imitation learning and structured prediction to
no-regret online learning.


In *International Conference on Artificial Intelligence and
Statistics (AISTATS)*, 2011.

[44]

Stéphane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell.


A reduction of imitation learning and structured prediction to
no-regret online learning.


In *International Conference on Artificial Intelligence and
Statistics (AISTATS)*, 2011.

### coachsi-b120 · bib.bib45

[45]

Seyed Kamyar Seyed Ghasemipour, Ayzaan Wahid, Jonathan Tompson, Pannag Sanketi,
and Igor Mordatch.


Self-improving embodied foundation models.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2025.

[45]

Seyed Kamyar Seyed Ghasemipour, Ayzaan Wahid, Jonathan Tompson, Pannag Sanketi,
and Igor Mordatch.


Self-improving embodied foundation models.


In *Advances in Neural Information Processing Systems
(NeurIPS)*, 2025.

### coachsi-b121 · bib.bib46

[46]

Lucy Xiaoyang Shi, Zheyuan Hu, Tony Z. Zhao, Archit Sharma, Karl Pertsch,
Jianlan Luo, Sergey Levine, and Chelsea Finn.


Yell at your robot: Improving on-the-fly from language corrections.


In *Robotics: Science and Systems (RSS)*, 2024.

[46]

Lucy Xiaoyang Shi, Zheyuan Hu, Tony Z. Zhao, Archit Sharma, Karl Pertsch,
Jianlan Luo, Sergey Levine, and Chelsea Finn.


Yell at your robot: Improving on-the-fly from language corrections.


In *Robotics: Science and Systems (RSS)*, 2024.

### coachsi-b122 · bib.bib47

[47]

Lucy Xiaoyang Shi, Brian Ichter, Michael Equi, Liyiming Ke, Karl Pertsch, Quan
Vuong, James Tanner, Anna Walling, Haohuan Wang, Niccolo Fusai, Adrian
Li-Bell, Danny Driess, Lachy Groom, Sergey Levine, and Chelsea Finn.


Hi Robot: Open-ended instruction following with hierarchical
vision-language-action models.


In *International Conference on Machine Learning (ICML)*, 2025.

[47]

Lucy Xiaoyang Shi, Brian Ichter, Michael Equi, Liyiming Ke, Karl Pertsch, Quan
Vuong, James Tanner, Anna Walling, Haohuan Wang, Niccolo Fusai, Adrian
Li-Bell, Danny Driess, Lachy Groom, Sergey Levine, and Chelsea Finn.


Hi Robot: Open-ended instruction following with hierarchical
vision-language-action models.


In *International Conference on Machine Learning (ICML)*, 2025.

### coachsi-b123 · bib.bib48

[48]

Jiachen Tao, Gengyu Zhang, Haoxuan Wang, Bing Liu, and Yan Yan.


PRISM: Primitive routing via in-context skill mixing for retentive
VLA adaptation.


*arXiv preprint arXiv:2611.08917*, 2026.

[48]

Jiachen Tao, Gengyu Zhang, Haoxuan Wang, Bing Liu, and Yan Yan.


PRISM: Primitive routing via in-context skill mixing for retentive
VLA adaptation.


*arXiv preprint arXiv:2611.08917*, 2026.

### coachsi-b124 · bib.bib49

[49]

Yuran Wang, Siqiao Huang, Mingleyang Li, Chenhao Zhang, Jiaqi Liang, Weiyang
Jin, Yue Chen, et al.


OpenWAM: An open, modular exploration towards systematic
world-action model pretraining.


*arXiv preprint arXiv:2609.07398*, 2026.

[49]

Yuran Wang, Siqiao Huang, Mingleyang Li, Chenhao Zhang, Jiaqi Liang, Weiyang
Jin, Yue Chen, et al.


OpenWAM: An open, modular exploration towards systematic
world-action model pretraining.


*arXiv preprint arXiv:2609.07398*, 2026.

### coachsi-b125 · bib.bib50

[50]

Zimo Wen, Yijin Chen, Yuxuan Cao, Wendi Chen, Yanwen Zou, Wenye Yu, Fuhang
Kuang, Han Xue, Jun Lv, Chuan Wen, and Cewu Lu.


RoboRSI: Stable, efficient, and reusable robot self-evolution in
complex real-world environments.


*arXiv preprint arXiv:2610.12424*, 2026.

[50]

Zimo Wen, Yijin Chen, Yuxuan Cao, Wendi Chen, Yanwen Zou, Wenye Yu, Fuhang
Kuang, Han Xue, Jun Lv, Chuan Wen, and Cewu Lu.


RoboRSI: Stable, efficient, and reusable robot self-evolution in
complex real-world environments.


*arXiv preprint arXiv:2610.12424*, 2026.

### coachsi-b126 · bib.bib51

[51]

Hongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li,
Minghuan Liu, Hang Li, and Tao Kong.


Unleashing large-scale video generative pre-training for visual robot
manipulation.


In *International Conference on Learning Representations
(ICLR)*, 2024.

[51]

Hongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li,
Minghuan Liu, Hang Li, and Tao Kong.


Unleashing large-scale video generative pre-training for visual robot
manipulation.


In *International Conference on Learning Representations
(ICLR)*, 2024.

### coachsi-b127 · bib.bib52

[52]

Yilin Wu, Ran Tian, Gokul Swamy, and Andrea Bajcsy.


From foresight to forethought: VLM-in-the-loop policy steering via
latent alignment.


In *Robotics: Science and Systems (RSS)*, 2025.

[52]

Yilin Wu, Ran Tian, Gokul Swamy, and Andrea Bajcsy.


From foresight to forethought: VLM-in-the-loop policy steering via
latent alignment.


In *Robotics: Science and Systems (RSS)*, 2025.

### coachsi-b128 · bib.bib53

[53]

Ted Xiao, Harris Chan, Pierre Sermanet, Ayzaan Wahid, Anthony Brohan, Karol
Hausman, Sergey Levine, and Jonathan Tompson.


Robotic skill acquisition via instruction augmentation with
vision-language models.


In *Robotics: Science and Systems (RSS)*, 2023.

[53]

Ted Xiao, Harris Chan, Pierre Sermanet, Ayzaan Wahid, Anthony Brohan, Karol
Hausman, Sergey Levine, and Jonathan Tompson.


Robotic skill acquisition via instruction augmentation with
vision-language models.


In *Robotics: Science and Systems (RSS)*, 2023.

### coachsi-b129 · bib.bib54

[54]

Wenli Xiao, Haotian Lin, Andy Peng, Haoru Xue, Tairan He, Yuqi Xie, Fengyuan
Hu, Jimmy Wu, Zhengyi Luo, Linxi Fan, Guanya Shi, and Yuke Zhu.


Self-improving vision-language-action models with data generation via
residual RL.


In *International Conference on Learning Representations
(ICLR)*, 2026.

[54]

Wenli Xiao, Haotian Lin, Andy Peng, Haoru Xue, Tairan He, Yuqi Xie, Fengyuan
Hu, Jimmy Wu, Zhengyi Luo, Linxi Fan, Guanya Shi, and Yuke Zhu.


Self-improving vision-language-action models with data generation via
residual RL.


In *International Conference on Learning Representations
(ICLR)*, 2026.

### coachsi-b130 · bib.bib55

[55]

Xiaomi Robotics Team, Jun Guo, Piaopiao Jin, Jason Li, Peiyan Li, Yingyan Li,
Futeng Liu, et al.


Xiaomi-Robotics-1: Scaling vision-language-action models with over
100K hours of real-world trajectories.


*arXiv preprint arXiv:2607.15330*, 2026.

[55]

Xiaomi Robotics Team, Jun Guo, Piaopiao Jin, Jason Li, Peiyan Li, Yingyan Li,
Futeng Liu, et al.


Xiaomi-Robotics-1: Scaling vision-language-action models with over
100K hours of real-world trajectories.


*arXiv preprint arXiv:2607.15330*, 2026.

### coachsi-b131 · bib.bib56

[56]

Charles Xu, Qiyang Li, Jianlan Luo, and Sergey Levine.


RLDG: Robotic generalist policy distillation via reinforcement
learning.


In *Robotics: Science and Systems (RSS)*, 2025.

[56]

Charles Xu, Qiyang Li, Jianlan Luo, and Sergey Levine.


RLDG: Robotic generalist policy distillation via reinforcement
learning.


In *Robotics: Science and Systems (RSS)*, 2025.

### coachsi-b132 · bib.bib57

[57]

Jiazhi Yang, Kunyang Lin, Wencong Zhang, Jinwei Li, Tianwei Lin, Longyan Wu,
Ya-Qin Zhang, Hao Zhao, Ping Luo, Zhizhong Su, Hongyang Li, Xiangyu Yue, and
Li Chen.


RISE: Self-improving robot policy with compositional world model.


In *Robotics: Science and Systems (RSS)*, 2026.

[57]

Jiazhi Yang, Kunyang Lin, Wencong Zhang, Jinwei Li, Tianwei Lin, Longyan Wu,
Ya-Qin Zhang, Hao Zhao, Ping Luo, Zhizhong Su, Hongyang Li, Xiangyu Yue, and
Li Chen.


RISE: Self-improving robot policy with compositional world model.


In *Robotics: Science and Systems (RSS)*, 2026.

### coachsi-b133 · bib.bib58

[58]

Yi Yang, Jiaxuan Sun, Siqi Kou, Yihan Wang, and Zhijie Deng.


LoHoVLA: A unified vision-language-action model for long-horizon
embodied tasks.


*arXiv preprint arXiv:2506.00411*, 2025.

[58]

Yi Yang, Jiaxuan Sun, Siqi Kou, Yihan Wang, and Zhijie Deng.


LoHoVLA: A unified vision-language-action model for long-horizon
embodied tasks.


*arXiv preprint arXiv:2506.00411*, 2025.

### coachsi-b134 · bib.bib59

[59]

Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George
Kurian, Suneel Indupuru, et al.


World action models are zero-shot policies.


*arXiv preprint arXiv:2602.15922*, 2026.

[59]

Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George
Kurian, Suneel Indupuru, et al.


World action models are zero-shot policies.


*arXiv preprint arXiv:2602.15922*, 2026.

### coachsi-b135 · bib.bib60

[60]

Michał Zawalski, William Chen, Karl Pertsch, Oier Mees, Chelsea Finn, and
Sergey Levine.


Robotic control via embodied chain-of-thought reasoning.


In *Conference on Robot Learning (CoRL)*, 2024.

[60]

Michał Zawalski, William Chen, Karl Pertsch, Oier Mees, Chelsea Finn, and
Sergey Levine.


Robotic control via embodied chain-of-thought reasoning.


In *Conference on Robot Learning (CoRL)*, 2024.

### coachsi-b136 · bib.bib61

[61]

Jesse Zhang, Jiahui Zhang, Karl Pertsch, Ziyi Liu, Xiang Ren, Minsuk Chang,
Shao-Hua Sun, and Joseph J. Lim.


Bootstrap your own skills: Learning to solve new tasks with large
language model guidance.


In *Conference on Robot Learning (CoRL)*, 2023.

[61]

Jesse Zhang, Jiahui Zhang, Karl Pertsch, Ziyi Liu, Xiang Ren, Minsuk Chang,
Shao-Hua Sun, and Joseph J. Lim.


Bootstrap your own skills: Learning to solve new tasks with large
language model guidance.


In *Conference on Robot Learning (CoRL)*, 2023.

### coachsi-b137 · bib.bib62

[62]

Qingqing Zhao, Yao Lu, Moo Jin Kim, Zipeng Fu, Zhuoyang Zhang, Yecheng Wu,
Zhaoshuo Li, Qianli Ma, Song Han, Chelsea Finn, Ankur Handa, Tsung-Yi Lin,
Gordon Wetzstein, Ming-Yu Liu, and Donglai Xiang.


CoT-VLA: Visual chain-of-thought reasoning for
vision-language-action models.


In *IEEE/CVF Conference on Computer Vision and Pattern
Recognition (CVPR)*, 2025.

[62]

Qingqing Zhao, Yao Lu, Moo Jin Kim, Zipeng Fu, Zhuoyang Zhang, Yecheng Wu,
Zhaoshuo Li, Qianli Ma, Song Han, Chelsea Finn, Ankur Handa, Tsung-Yi Lin,
Gordon Wetzstein, Ming-Yu Liu, and Donglai Xiang.


CoT-VLA: Visual chain-of-thought reasoning for
vision-language-action models.


In *IEEE/CVF Conference on Computer Vision and Pattern
Recognition (CVPR)*, 2025.

### coachsi-b138 · bib.bib63

[63]

Tony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn.


Learning fine-grained bimanual manipulation with low-cost hardware.


In *Robotics: Science and Systems (RSS)*, 2023.

[63]

Tony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn.


Learning fine-grained bimanual manipulation with low-cost hardware.


In *Robotics: Science and Systems (RSS)*, 2023.

### coachsi-b139 · bib.bib64

[64]

Zhiyuan Zhou, Pranav Atreya, Abraham Lee, Homer Walke, Oier Mees, and Sergey
Levine.


Autonomous improvement of instruction following skills via foundation
models.


In *Conference on Robot Learning (CoRL)*, 2024.

[64]

Zhiyuan Zhou, Pranav Atreya, Abraham Lee, Homer Walke, Oier Mees, and Sergey
Levine.


Autonomous improvement of instruction following skills via foundation
models.


In *Conference on Robot Learning (CoRL)*, 2024.

### coachsi-b140 · bib.bib65

[65]

Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and
Abhishek Gupta.


Unified world models: Coupling video and action diffusion for
pretraining on large robotic datasets.


In *Robotics: Science and Systems (RSS)*, 2025.

[65]

Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and
Abhishek Gupta.


Unified world models: Coupling video and action diffusion for
pretraining on large robotic datasets.


In *Robotics: Science and Systems (RSS)*, 2025.
