import type { PaperSection } from "../../../lib/content";

export const paperSections: PaperSection[] = [
  {
    "id": "frontmatter",
    "titleEn": "RESET: One Demonstration, One Verified World,\n\nSelf-Improved Skills Across Embodiments",
    "titleZh": "RESET：一次示范，一个经过核验的世界，跨机器人形态自我改进技能",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b001",
        "sectionId": "frontmatter",
        "kind": "heading",
        "english": "RESET: One Demonstration, One Verified World,\n\nSelf-Improved Skills Across Embodiments",
        "chinese": "RESET：一次示范，一个经过核验的世界，跨机器人形态自我改进技能",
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
        "id": "reset-b002",
        "sectionId": "abstract1",
        "kind": "heading",
        "english": "Abstract",
        "chinese": "摘要",
        "evidenceKeys": []
      },
      {
        "id": "reset-b003",
        "sectionId": "abstract1",
        "kind": "paragraph",
        "english": "Large language model (LLM) coding agents can iteratively self-improve robot manipulation skills in simulation benchmarks, yet real-world tasks provide neither ground-truth success scorers nor resettable practice environments. Our key observation is that a single real demonstration simultaneously specifies scene geometry, defines the terminal success criterion, and serves as a physical reference trajectory for verifying world fidelity—all decoupled from the source robot’s kinematics. We present **RESET**: we reconstruct a contact-rich world and derive a frozen read-only criterion from one demonstration (**R**ebuild); check that world against the demonstration by open-loop replay and silhouette consistency (**E**xamine); evolve modular white-box task graphs and skill code from per-node failure evidence (**S**elf-improve); deploy frozen code on real robots with zero runtime LLM calls (**E**xecute); and share the verified world and criterion with unseen robots without new demonstrations (**T**ransfer). On 8 manipulation tasks, each rebuilt from one real demonstration, RESET achieves 97% average success on unseen layouts in simulation, whereas zero-shot code reaches 27%, per-task fine-tuned $\\pi_{0.5}$ policies 31%, and Diffusion Policy 50%; injecting reconstruction defects shows that practice tolerates many reconstruction errors, that geometric errors can still stall or mislead it, and that the check flags most of them while physical randomization covers the rest. Without any target demonstrations, 3 heterogeneous robots acquire the same task skills in the shared world: a robot with similar arms copies 95% of its skill functions unchanged from the source robot, while robots with different arms and hands write their own. In real-robot experiments, the resulting programs run on 4 robots and succeed in 80% of 280 trials.",
        "chinese": "大型语言模型（LLM）编码智能体能够在仿真基准中反复改进机器人操作技能，但现实任务既不自带真实成功评分器，也没有可随时复位的练习环境。 我们的关键观察是：一次真实示范能同时提供场景几何、定义最终成功条件，并作为核验世界保真度的物理参考轨迹；这三者都可以与源机器人的运动学解耦。 我们提出 **RESET**：依据一次示范重建包含丰富接触交互的世界，并提取固定的只读成功条件（**R**ebuild，重建）；用开环回放与轮廓一致性对照示范核查世界（**E**xamine，核验）；根据各节点的失败证据，演化模块化白盒任务图和技能代码（**S**elf-improve，自我改进）；在真机上运行冻结代码，运行时不调用LLM（**E**xecute，执行）；将核验过的世界和条件共享给未见过的机器人，不再增加示范（**T**ransfer，迁移）。 我们对8项操作任务各用一次真实示范重建环境：RESET在仿真未见布局上的平均成功率为97%，零样本代码为27%，按任务微调的 $\\pi_{0.5}$ 为31%，Diffusion Policy为50%；注入重建缺陷的实验表明，练习能容忍多种重建误差，但几何误差仍可能让改进停滞或走偏，核验能标出其中大部分，其余物理参数问题由随机化练习应对。 在完全没有目标机器人示范的情况下，3种异构机器人在共享世界中获得了相同任务技能：机械臂相近的机器人原样复用源机器人的95%技能函数，机械臂和手部差异较大的机器人则自行编写技能。 真机实验中，最终程序在4种机器人上运行，280次试验的总体成功率为80%。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b004",
        "sectionId": "abstract1",
        "kind": "figure-caption",
        "english": "Figure 1: **Overview of RESET. (a) One real demonstration implicitly specifies the task procedure and terminal success condition. (b) One verified world: RESET reconstructs a contact-rich world and read-only criterion (Rebuild), checks it against the demonstration (Examine), and refines white-box control code from execution feedback (Self-improve). (c) Cross-embodiment transfer: the shared verified world and criterion enable heterogeneous robots to acquire adapted skills without new demonstrations (Transfer) and run them on real robots (Execute). (d) Results across the eight tasks: the source robot against baselines, and all four robots in simulation and on real robots.**",
        "chinese": "图1：**RESET总览。(a)一次真实示范隐含给出了任务过程与最终成功条件。 (b)一个经过核验的世界：RESET重建接触丰富的世界和只读条件（Rebuild），对照示范核验世界（Examine），根据节点级失败证据改进白盒控制代码（Self-improve）。 (c)跨形态迁移：共享的核验世界与成功条件，让不同机器人无需新增示范就能获得适合自己的技能（Transfer），并在真机运行（Execute）。 (d)八任务结果：源机器人与各基线的比较，以及全部四种机器人的仿真和真机结果。**",
        "evidenceKeys": [
          "fig-1"
        ],
        "imageSrc": "/papers/reset/fig1.png",
        "imageAlt": "图1：**RESET总览。(a)一次真实示范隐含给出了任务过程与最终成功条件。 (b)一个经过核验的世界：RESET重建接触丰富的世界和只读条件（Rebuild），对照示范核验世界（Examine），根据节点级失败证据改进白盒控制代码（Self-improve）。 (c)跨形态迁移：共享的核验世界与成功条件，让不同机器人无需新增示范就能获得适合自己的技能（Transfer），并在真机运行（Execute）。 (d)八任务结果：源机器人与各基线的比较，以及全部四种机器人的仿真和真机结果。**"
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
        "id": "reset-b005",
        "sectionId": "S1",
        "kind": "heading",
        "english": "1 Introduction",
        "chinese": "1 引言",
        "evidenceKeys": []
      },
      {
        "id": "reset-b006",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "LLM-driven coding agents are emerging as a compelling paradigm for acquiring robot manipulation skills. Whereas hand-crafted or one-shot synthesized control programs [10] struggle to scale across contact-rich tasks and diverse robots, closed-loop recursive self-improvement (RSI) lets an agent inspect failure evidence, revise control code, and retain verified improvements, steadily advancing performance on simulation benchmarks such as RoboDojo [24, 19, 9, 15, 6, 2]. Yet this paradigm relies on a strong hidden premise: human engineers have already built the simulation scene, reset mechanism, and ground-truth success scorer. Physical tasks supply none of these. Recent attempts to run self-improvement directly on real robots [22] rely on manual or heuristic self-checks and custom reset fixtures, requiring hours to tens of hours of physical trial-and-error per task without generalizing across embodiments. Scaling code self-improvement to the real world thus hinges on a foundational question: *without a hand-engineered benchmark, where do a reliable success criterion and a trustworthy practice world come from?*",
        "chinese": "由LLM驱动的编码智能体正成为获取机器人操作技能的一种有前景的范式。 人工编写或一次性生成的控制程序[10]难以适应大量接触丰富的任务和不同机器人；闭环递归自我改进（RSI）则允许智能体查看失败证据、修改控制代码并保留经过验证的改进，从而在RoboDojo等仿真基准上持续提升[24,19,9,15,6,2]。 但这一范式有个很强的隐含前提：工程师已经建好了仿真场景、复位机制和真实成功评分器。 现实任务并不会提供这些条件。 近期直接在真机上开展自我改进的工作[22]依赖人工或启发式自检以及定制复位装置，每项任务要进行数小时到数十小时的物理试错，而且不能推广到不同形态的机器人。 因此，要把代码自我改进扩展到现实世界，首先必须回答：**没有人工搭建的基准，可靠的成功条件和可信的练习世界从哪里来？**",
        "evidenceKeys": []
      },
      {
        "id": "reset-b007",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Reconstructing real scenes into simulation, practicing inside them, and transferring back to the real world (Real-to-Sim-to-Real) offers a natural route [17, 5, 4], but existing pipelines fall short in three ways. First, *reconstructed worlds lack pre-training verification*: prior methods proceed straight from scene reconstruction to policy learning, leaving world fidelity to be discovered only post hoc via real-world failure [12]. Second, *success criteria rely on manual reward design and invite reward hacking*: under multi-round code search, agents readily exploit loose criteria with unintended behaviors [17]. Third, *demonstrations remain entangled with source kinematics*: imitating recorded trajectories binds task knowledge to one robot morphology, invalidating the demonstration whenever degrees of freedom (DoF) or end-effectors change [17, 4].",
        "chinese": "把真实场景重建到仿真、在其中练习，再迁回现实，即Real-to-Sim-to-Real，是一条自然路线[17,5,4]，但已有流程有三个不足。 第一，**重建世界缺少训练前核验**：此前方法直接从场景重建进入策略学习，只能等真机失败后才发现保真度问题[12]。 第二，**成功条件依赖手工奖励设计，容易被钻空子**：多轮代码搜索中，智能体很容易用非预期行为满足宽松的条件[17]。 第三，**示范仍与源机器人的运动学绑定**：模仿记录的轨迹会把任务知识限制在一种机器人形态上，一旦自由度（DoF）或末端执行器改变，示范便不再适用[17,4]。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b008",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Our core insight is that **a single successful real-world demonstration simultaneously provides a blueprint of the world, a success criterion, and a physical reference for verifying that world—all independent of the source robot’s kinematics.** The initial RGB-D frame captures scene geometry, while the terminal state specifies exact geometric completion relations. Crucially, because the demonstration is a known-successful physical trajectory, an accurate world should reproduce object grasps and motion under open-loop contact replay of the recorded joint commands and align rendered object silhouettes with observed masks. Moreover, by distilling the demonstration into an embodiment-agnostic specification (*world + frozen criterion + local contact priors*) rather than imitating its trajectory, an agent can write modular control code on its own. This both resolves the scalability bottleneck of manual code-skill authoring and exploits the white-box nature of code skills—explicit geometric guards, stage-level verification, and deterministic execution—for long-horizon stability.",
        "chinese": "我们的核心认识是：**一次成功的真实示范同时提供了世界蓝图、成功条件和核验世界的物理参照，而且都能独立于源机器人的运动学。** 初始RGB-D帧记录场景几何，最终状态给出准确的几何完成关系。 关键在于，示范是一条已知成功的物理轨迹：准确的世界应在开环接触回放记录关节命令时重现抓取和物体运动，并让渲染的物体轮廓与观测掩码对齐。 此外，把示范提炼为不依赖机器人形态的描述——**世界＋冻结条件＋局部接触先验**——而不是模仿其轨迹，智能体就可以自行编写模块化控制代码。 这既缓解了人工编写技能代码难以扩展的问题，也利用了代码技能的白盒特性：显式几何检查、阶段级验证与确定性执行，有利于长时序任务的稳定性。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b009",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Guided by this insight, we propose **RESET** (**R**ebuild, **E**xamine, **S**elf-improve, **E**xecute, **T**ransfer; Fig. 1). The name reflects what the method restores to a real task: a world that can be reset and practiced in at will. Rebuild reconstructs an interactive MuJoCo scene from one RGB-D demonstration and extracts a read-only terminal scorer. Examine checks the rebuilt world against the demonstration by dynamic replay and silhouette alignment before practice, leaving unidentifiable mass and friction to randomized practice. Self-improve evolves an object-centric task graph and white-box skill library from per-node failure evidence under diagnostic/hold-out gating. Execute runs frozen code online with zero LLM calls, low cost, and node-level debuggability. Transfer hands the verified world and criterion unchanged to target robots that adapt only a thin hardware layer.",
        "chinese": "基于这一认识，我们提出 **RESET**：**R**ebuild（重建）、**E**xamine（核验）、**S**elf-improve（自我改进）、**E**xecute（执行）、**T**ransfer（迁移），见图1。 这个名字表示它为真实任务重新提供了一个可随时复位和练习的世界。 重建阶段从一次RGB-D示范构建可交互的MuJoCo场景，并提取只读的终态评分器。 核验阶段在练习前用动态回放和轮廓对齐检查世界；单次示范无法识别的质量和摩擦则交给随机化练习。 自我改进阶段利用各节点失败证据，在诊断集和保留集准入检查下演化物体中心任务图与白盒技能库。 执行阶段在线运行冻结代码，无LLM调用、成本低，并能定位到节点排错。 迁移阶段把核验过的世界和条件原样交给目标机器人，目标只需适配一个薄硬件接口层。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b010",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "We evaluate RESET across 4 diverse embodiments and 8 real manipulation tasks. From one demonstration on the source robot, RESET achieves 97% success on unseen layouts in simulation, where zero-shot code and per-task fine-tuned $\\pi_{0.5}$ policies stay near 30% and Diffusion Policy reaches 50%. Controlled defect injection shows that practice tolerates many reconstruction errors. A geometric error, however, can make a task unsolvable or hide a failure during practice, and it changes what a simulated success rate means; Examine flags most such errors, and physical randomization covers mass and friction. Without any target demonstration, Dual-arm Franka, ARX LIFT2, and Unitree G1 acquire their own skills in the shared world. The final programs succeed in 80% of 280 real-robot trials on 4 physical platforms.",
        "chinese": "我们在4种不同机器人形态和8项真实操作任务上评测RESET。 只用源机器人的一次示范，RESET在未见仿真布局上达到97%成功率，而零样本代码和逐任务微调的 $\\pi_{0.5}$ 接近30%，Diffusion Policy达到50%。 受控缺陷注入表明，练习能容忍多种重建误差。 但几何误差可能让任务无法完成，或掩盖练习中的失败，并改变仿真成功率的含义；Examine能标出大部分这类误差，物理随机化则应对质量和摩擦。 无需任何目标机器人示范，双臂Franka、ARX LIFT2和Unitree G1都能在共享世界中获得各自技能。 最终程序在4种实体平台的280次真机试验中达到80%成功率。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b011",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "Our main contributions are threefold:",
        "chinese": "我们的主要贡献有三点：",
        "evidenceKeys": []
      },
      {
        "id": "reset-b012",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "**A framework from one demonstration to skills across embodiments.** RESET turns a single real demonstration into frozen, deployable code skills, both for the demonstrated robot and for robots that never received one.",
        "chinese": "**从一次示范到跨形态技能的框架。** RESET将一次真实示范转化为冻结且可部署的代码技能，既适用于做示范的机器人，也适用于未获得示范的机器人。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b013",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "**The demonstration replaces the benchmark.** One demonstration supplies what self-improvement otherwise takes from a hand-built benchmark: a practice world, a success criterion, and a reference for checking that world. Agent self-improvement can therefore run on real tasks without hand-built scenes, rewards, or resets.",
        "chinese": "**用示范替代预先搭好的基准。** 一次示范提供了自我改进通常从手工基准中获得的练习世界、成功条件和世界核验参照。 因此，无需人工搭建场景、奖励或复位机制，智能体也能针对真实任务开展自我改进。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b014",
        "sectionId": "S1",
        "kind": "paragraph",
        "english": "**Evidence on eight real tasks and four embodiments.** RESET reaches 97% success on unseen layouts in simulation where zero-shot code reaches 27%; three target robots learn the tasks with no new demonstration, by practicing in the shared world rather than by copying the source robot’s code; practice tolerates many reconstruction errors; and frozen skills run on 4 physical platforms (80% success over 280 real-robot trials).",
        "chinese": "**八项真实任务、四种机器人形态的实证。** RESET在未见仿真布局上达到97%，而零样本代码为27%；三个目标机器人无需新增示范，通过共享世界中的练习而非复制源代码学会任务；练习能容忍多种重建误差；冻结技能可在4种实体平台上运行，280次真机试验成功率为80%。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b015",
        "sectionId": "S1",
        "kind": "figure-caption",
        "english": "Figure 2: **The five steps of RESET, illustrated on the *Apple* task. Rebuild turns one RGB-D demonstration and the robot’s URDF into an interactive world and a success criterion. Examine checks that world against the demonstration by open-loop replay and by rendered silhouettes. Self-improve revises a white-box program from node-level failures and keeps a revision only if it does better on held-out layouts. Execute runs the final program on the real robot with no LLM call. Transfer gives other robots the same world and criterion to practice in, without a demonstration of their own.**",
        "chinese": "图2：**以Apple任务为例说明RESET的五个步骤。 Rebuild将一次RGB-D示范和机器人URDF转成可交互世界与成功条件。 Examine通过开环回放和渲染轮廓对照示范核验世界。 Self-improve根据节点级失败修改白盒程序，仅在保留布局上表现更好时接纳修改。 Execute在真机运行最终程序，不调用LLM。 Transfer向其他机器人提供相同世界和条件供其练习，不要求它们再做示范。**",
        "evidenceKeys": [
          "fig-2"
        ],
        "imageSrc": "/papers/reset/fig2.png",
        "imageAlt": "图2：**以Apple任务为例说明RESET的五个步骤。 Rebuild将一次RGB-D示范和机器人URDF转成可交互世界与成功条件。 Examine通过开环回放和渲染轮廓对照示范核验世界。 Self-improve根据节点级失败修改白盒程序，仅在保留布局上表现更好时接纳修改。 Execute在真机运行最终程序，不调用LLM。 Transfer向其他机器人提供相同世界和条件供其练习，不要求它们再做示范。**"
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
        "id": "reset-b016",
        "sectionId": "S2",
        "kind": "heading",
        "english": "2 Related Work",
        "chinese": "2 相关工作",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS0.SSS0.Px1",
    "titleEn": "Code-skill self-improvement in simulation benchmarks.",
    "titleZh": "仿真基准中的代码技能自我改进",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b017",
        "sectionId": "S2.SS0.SSS0.Px1",
        "kind": "heading",
        "english": "Code-skill self-improvement in simulation benchmarks.",
        "chinese": "仿真基准中的代码技能自我改进",
        "evidenceKeys": []
      },
      {
        "id": "reset-b018",
        "sectionId": "S2.SS0.SSS0.Px1",
        "kind": "paragraph",
        "english": "Code as Policies [10] and Voyager [18] pioneered synthesizing control programs and skill libraries with LLMs. Recent closed-loop RSI frameworks—including RATs [24], the concurrent RPG [19], EmbodiedEvo [9], PhysEvo [15], Embodied Turing Machines [6], PyRUA-Lean [13], and ReSkill [14]—iteratively refine task graphs and skill code from execution feedback on benchmarks such as RoboDojo [2]. However, all assume human-engineered simulation scenes, resets, and ground-truth scorers. RESET removes this benchmark dependency by running self-improvement inside a world reconstructed from and verified against a single real demonstration, while also enabling transfer across robot embodiments.",
        "chinese": "Code as Policies[10]和Voyager[18]率先探索用LLM生成控制程序和技能库。 近期闭环RSI框架包括RATs[24]、同期工作RPG[19]、EmbodiedEvo[9]、PhysEvo[15]、Embodied Turing Machines[6]、PyRUA-Lean[13]和ReSkill[14]，它们根据RoboDojo等基准中的执行反馈反复改进任务图和技能代码[2]。 但这些方法都假设仿真场景、复位机制和真实评分器已由人类工程师提供。 RESET在由单次真实示范重建并核验的世界中开展自我改进，摆脱了对手工基准的依赖，也支持跨机器人形态迁移。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS0.SSS0.Px2",
    "titleEn": "Self-improvement on physical robots.",
    "titleZh": "实体机器人上的自我改进",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b019",
        "sectionId": "S2.SS0.SSS0.Px2",
        "kind": "heading",
        "english": "Self-improvement on physical robots.",
        "chinese": "实体机器人上的自我改进",
        "evidenceKeys": []
      },
      {
        "id": "reset-b020",
        "sectionId": "S2.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "To bypass simulation benchmarks, ENPIRE [22] explores and revises policies directly on real robots. While demonstrating real-world RSI feasibility, physical exploration demands hours of robot wear, custom reset mechanisms, and robot-specific verification logic. RESET confines trial-and-error to a verified simulation world, reserving the real robot for executing the final code and reusing the world across embodiments.",
        "chinese": "为绕过仿真基准，ENPIRE[22]直接在真机上探索并修改策略。 它证明了现实RSI的可行性，但物理探索需要数小时的机器人磨损、专门复位机制和机器人特定的核验逻辑。 RESET将试错限制在经过核验的仿真世界内，真机只执行最终代码，而世界可在不同机器人间复用。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS0.SSS0.Px3",
    "titleEn": "Real-to-Sim-to-Real and scene verification.",
    "titleZh": "从真实到仿真再回到真实，以及场景核验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b021",
        "sectionId": "S2.SS0.SSS0.Px3",
        "kind": "heading",
        "english": "Real-to-Sim-to-Real and scene verification.",
        "chinese": "从真实到仿真再回到真实，以及场景核验",
        "evidenceKeys": []
      },
      {
        "id": "reset-b022",
        "sectionId": "S2.SS0.SSS0.Px3",
        "kind": "paragraph",
        "english": "RialTo [17], Re3Sim [5], and RoboSplat [23] reconstruct scenes to train neural policies or synthesize data; X-Sim [4] derives cross-embodiment dense rewards from simulated object motion; EmbodiRSI [8] and D-World [21] update digital twins from single images or online rollouts. Yet prior pipelines treat reconstruction as an open-loop preprocessing step without checking the rebuilt world before training [12]. RESET uses the demonstration itself as a dynamic and visual verification standard, characterizes how reconstruction errors affect code policies, and outputs inspectable white-box programs.",
        "chinese": "RialTo[17]、Re3Sim[5]和RoboSplat[23]重建场景以训练神经策略或生成数据；X-Sim[4]根据仿真物体运动构造跨形态稠密奖励；EmbodiRSI[8]和D-World[21]则依据单幅图像或在线轨迹更新数字孪生。 但此前流程把重建视为开环预处理，在训练前不检查所建世界[12]。 RESET以示范本身为动态和视觉核验标准，研究重建误差如何影响代码策略，并输出可检查的白盒程序。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S2.SS0.SSS0.Px4",
    "titleEn": "Learning from a single demonstration.",
    "titleZh": "从一次示范中学习",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b023",
        "sectionId": "S2.SS0.SSS0.Px4",
        "kind": "heading",
        "english": "Learning from a single demonstration.",
        "chinese": "从一次示范中学习",
        "evidenceKeys": []
      },
      {
        "id": "reset-b024",
        "sectionId": "S2.SS0.SSS0.Px4",
        "kind": "paragraph",
        "english": "Demo2Code [20] summarizes demonstrations into code specifications, RoboSplat [23] augments single demonstrations via novel-view synthesis, and Human2Sim2Robot [11] bridges human-robot morphology gaps via RL from one video. Unlike methods that imitate demonstrated trajectories, RESET uses the demonstration solely to build and verify the environment and terminal criterion; runtime controllers never replay the demonstration, unlocking zero-demonstration transfer.",
        "chinese": "Demo2Code[20]将示范归纳成代码规范，RoboSplat[23]通过新视角合成扩充单次示范，Human2Sim2Robot[11]利用单段视频的强化学习跨越人机形态差异。 不同于模仿示范轨迹的方法，RESET只把示范用于构建和核验环境及终态条件；运行时控制器从不回放示范，因此可以迁移到没有示范的目标机器人。",
        "evidenceKeys": []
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
        "id": "reset-b025",
        "sectionId": "S3",
        "kind": "heading",
        "english": "3 Method",
        "chinese": "3 方法",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS1",
    "titleEn": "3.1 Motivation",
    "titleZh": "3.1 动机",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b026",
        "sectionId": "S3.SS1",
        "kind": "heading",
        "english": "3.1 Motivation",
        "chinese": "3.1 动机",
        "evidenceKeys": []
      },
      {
        "id": "reset-b027",
        "sectionId": "S3.SS1",
        "kind": "paragraph",
        "english": "Three questions shape the design of RESET. Each starts from an observation about what happens without the corresponding component (Sec. 4).",
        "chinese": "RESET的设计围绕三个问题展开。每个问题都来自缺少相应组件时的实验观察（第4节）。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS1.SSS0.Px1",
    "titleEn": "Why does code need practice, and where can it practice?",
    "titleZh": "代码为什么需要练习，又在哪里练习？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b028",
        "sectionId": "S3.SS1.SSS0.Px1",
        "kind": "heading",
        "english": "Why does code need practice, and where can it practice?",
        "chinese": "代码为什么需要练习，又在哪里练习？",
        "evidenceKeys": []
      },
      {
        "id": "reset-b029",
        "sectionId": "S3.SS1.SSS0.Px1",
        "kind": "paragraph",
        "english": "Code written once is not enough. Given the same interfaces and contact hints that RESET uses, an agent’s first program succeeds on 27% of unseen simulated layouts on average, varies widely between samples (70%, 0%, and 36% on one task), and never succeeds on the four hardest tasks (Tab. 1). Such a program improves only by being run, failing, and being revised, which takes an environment that resets at will and a score that needs no human. A real task offers neither, and practicing on a real robot costs hours of supervised trials per task [22]. One successful demonstration, however, already contains both: its first frame shows the scene and its final state defines success, which motivates *Rebuild*.",
        "chinese": "只写一次代码并不够。 即便给出与RESET相同的接口和接触提示，智能体最初程序在未见仿真布局上平均也只有27%成功率，不同采样结果波动很大：某任务为70%、0%、36%，最难的四项任务一次也未成功（表1）。 这样的程序只有经过运行、失败和修改才能提升，这要求环境可随时复位，且评分不需要人工参与。 真实任务不提供这两项条件；在真机上练习则每项任务需要数小时有人监督的试验[22]。 然而一次成功示范已经包含所需线索：首帧展示场景、末态定义成功，这促成了 **Rebuild**。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS1.SSS0.Px2",
    "titleEn": "Why check the rebuilt world against the demonstration?",
    "titleZh": "为什么要对照示范检查重建世界？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b030",
        "sectionId": "S3.SS1.SSS0.Px2",
        "kind": "heading",
        "english": "Why check the rebuilt world against the demonstration?",
        "chinese": "为什么要对照示范检查重建世界？",
        "evidenceKeys": []
      },
      {
        "id": "reset-b031",
        "sectionId": "S3.SS1.SSS0.Px2",
        "kind": "paragraph",
        "english": "No reconstruction is perfect, and a success rate measured in a wrong world says little about the real one. When object scale is off by 10% or the table is $2\\,\\mathrm{cm}$ too low, a skill that is perfect in the correct world falls to 0% on several tasks (Tab. 2); and under a loosely worded criterion, a program that knocks the carton flat is scored 100%. The demonstration gives a check for both. It is a physical execution known to succeed, so a usable world must reproduce it; and its final state, not a text description, defines success. What one demonstration cannot determine, mass and friction, we do not claim to verify and instead randomize during practice. This motivates *Examine*.",
        "chinese": "重建不可能完美，在错误世界里测得的成功率并不能说明真实世界中会怎样。 物体尺寸偏10%或桌面低 $2\\,\\mathrm{cm}$ 时，在正确世界里完美运行的技能可能在多项任务降至0%（表2）；而宽松的文字条件会给把纸盒撞倒的程序打100%。 示范能为这两类问题提供检查依据。 它是一段已知成功的物理执行，因此可用世界必须能重现它；成功也由其最终状态而非文字描述定义。 单次示范无法确定的质量和摩擦，我们不宣称已经核验，而在练习时随机化。 这促成了 **Examine**。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS1.SSS0.Px3",
    "titleEn": "Why code, and why share the task rather than the motion?",
    "titleZh": "为什么选择代码，为什么共享任务而非动作？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b032",
        "sectionId": "S3.SS1.SSS0.Px3",
        "kind": "heading",
        "english": "Why code, and why share the task rather than the motion?",
        "chinese": "为什么选择代码，为什么共享任务而非动作？",
        "evidenceKeys": []
      },
      {
        "id": "reset-b033",
        "sectionId": "S3.SS1.SSS0.Px3",
        "kind": "paragraph",
        "english": "The demonstrated motion itself transfers poorly: replayed open-loop it succeeds on 8% of new layouts, and a vision-language-action policy fine-tuned on 100 trajectories per task reaches 31% and a Diffusion Policy trained on the same trajectories 50%. A program differs in three ways. It exposes which step failed, which gives an agent something specific to revise (Sec. 4.4). It runs on the real robot with no model in the loop. And it keeps what the task requires, the world and the criterion, apart from how one robot meets that requirement, so a robot with different arms or hands can practice in the same world (Sec. 4.5). This motivates *Self-improve*, *Execute*, and *Transfer*.",
        "chinese": "示范动作本身的迁移能力较弱：开环回放在新布局上只有8%成功率，每任务用100条轨迹微调的VLA策略为31%，用同样数据训练的Diffusion Policy为50%。 程序有三个区别。 它能暴露失败发生在哪一步，给智能体明确的修改目标（第4.4节）。 它可以不依赖在线模型直接在真机运行。 它还把任务需要什么——世界与成功条件——同某种机器人如何做到分开，让机械臂或手部不同的机器人在同一世界中练习（第4.5节）。 这些观察促成了 **Self-improve、Execute和Transfer**。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS2",
    "titleEn": "3.2 Problem Formulation and Overview",
    "titleZh": "3.2 问题定义与总体流程",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b034",
        "sectionId": "S3.SS2",
        "kind": "heading",
        "english": "3.2 Problem Formulation and Overview",
        "chinese": "3.2 问题定义与总体流程",
        "evidenceKeys": []
      },
      {
        "id": "reset-b035",
        "sectionId": "S3.SS2",
        "kind": "paragraph",
        "english": "Let $\\mathcal{D}=\\{(I_{t},D_{t},q_{t},g_{t})\\}_{t=0}^{T}$ be one successful real demonstration on a source robot $\\mathcal{E}_{s}$, with RGB image $I_{t}$, depth map $D_{t}$, joint angles $q_{t}$, and gripper command $g_{t}$. The scene has observable geometry $\\theta_{\\mathrm{obs}}$ (object scale, table height, camera pose), which $\\mathcal{D}$ constrains, and latent physics $\\theta_{\\mathrm{lat}}$ (mass, friction), which one successful execution cannot identify. Given target robots $\\{\\mathcal{E}_{k}\\}$ with no demonstration, we synthesize control programs $P_{s}$ and $\\{P_{k}\\}$ that complete the task from unseen object layouts, without hand-written rewards. RESET does so in five stages (Fig. 2): Rebuild, Examine, Self-improve, Execute, and Transfer.",
        "chinese": "令 $\\mathcal D=\\{(I_t,D_t,q_t,g_t)\\}_{t=0}^{T}$ 表示源机器人 $\\mathcal E_s$ 上一次成功真实示范，其中 $I_t$ 是RGB图，$D_t$ 是深度图，$q_t$ 是关节角，$g_t$ 是夹爪命令。 场景包含示范可约束的可观测几何 $\\theta_{obs}$，如物体尺寸、桌高和相机位姿；还包含单次成功执行无法识别的隐含物理参数 $\\theta_{lat}$，如质量和摩擦。 给定没有示范的目标机器人集合 $\\{\\mathcal E_k\\}$，我们要生成控制程序 $P_s$ 与 $\\{P_k\\}$，让它们从未见物体布局完成任务，不需手写奖励。 RESET通过五个阶段实现这一点（图2）：重建、核验、自我改进、执行与迁移。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b036",
        "sectionId": "S3.SS2",
        "kind": "table",
        "english": "Table 1: **Main blind-test success rates (%) on source embodiment xTrainer across 50 unseen layouts per task (TEST 0–49), in simulation.** Zero-shot Code reports the mean and best of 3 independent samples. $\\pi_{0.5}$ and Diffusion Policy each train one dedicated model per task on the same 100 successful RESET rollouts ($\\pi_{0.5}$ is fine-tuned; Diffusion Policy is trained from scratch).\n\n| Method | Apple | Cubes | Stack Cups | Build Tower | Mug-Box | Open Drawer | Sweep | Lift-Box | Mean |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Open-loop Demo Replay | 4% | 0% | 12% | 0% | 38% | 0% | 0% | 10% | 8% |\n| Zero-shot Code (3-run mean) | 85% | 35% | 55% | 39% | 0% | 0% | 0% | 0% | 27% |\n| Zero-shot Code (3-run best) | **100%** | 70% | **96%** | 76% | 0% | 0% | 0% | 0% | 43% |\n| $\\pi_{0.5}$ fine-tuned (per-task) [7] | 4% | 0% | 76% | 6% | 72% | 4% | 32% | 52% | 31% |\n| Diffusion Policy (per-task) | 20% | 0% | 94% | 6% | 94% | 26% | 70% | 88% | 50% |\n| **RESET (Ours)** | **100%** | **98%** | **96%** | **100%** | **100%** | **100%** | **88%** | **94%** | **97%** |",
        "chinese": "表1：源机器人xTrainer在每任务50个未见布局（TEST 0–49）上的仿真盲测成功率（%）。零样本代码报告3次独立采样的均值和最佳值。π0.5与Diffusion Policy使用相同100条成功RESET轨迹，各任务独立训练一个模型；前者微调，后者从零训练。\n\n| 方法 | Apple | Cubes | Stack Cups | Build Tower | Mug-Box | Open Drawer | Sweep | Lift-Box | 平均 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 开环示范回放 | 4% | 0% | 12% | 0% | 38% | 0% | 0% | 10% | 8% |\n| 零样本代码（3次均值） | 85% | 35% | 55% | 39% | 0% | 0% | 0% | 0% | 27% |\n| 零样本代码（3次最佳） | **100%** | 70% | **96%** | 76% | 0% | 0% | 0% | 0% | 43% |\n| $\\pi_{0.5}$ 微调（每任务） [7] | 4% | 0% | 76% | 6% | 72% | 4% | 32% | 52% | 31% |\n| Diffusion Policy（每任务） | 20% | 0% | 94% | 6% | 94% | 26% | 70% | 88% | 50% |\n| **RESET（本文）** | **100%** | **98%** | **96%** | **100%** | **100%** | **100%** | **88%** | **94%** | **97%** |",
        "evidenceKeys": [
          "table-1"
        ]
      }
    ]
  },
  {
    "id": "S3.SS3",
    "titleEn": "3.3 Rebuild: World and Read-Only Criterion",
    "titleZh": "3.3 Rebuild：重建世界与只读条件",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b037",
        "sectionId": "S3.SS3",
        "kind": "heading",
        "english": "3.3 Rebuild: World and Read-Only Criterion",
        "chinese": "3.3 Rebuild：重建世界与只读条件",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS3.SSS0.Px1",
    "titleEn": "Contact-rich world reconstruction.",
    "titleZh": "重建包含丰富接触交互的世界",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b038",
        "sectionId": "S3.SS3.SSS0.Px1",
        "kind": "heading",
        "english": "Contact-rich world reconstruction.",
        "chinese": "重建包含丰富接触交互的世界",
        "evidenceKeys": []
      },
      {
        "id": "reset-b039",
        "sectionId": "S3.SS3.SSS0.Px1",
        "kind": "paragraph",
        "english": "We recover the camera pose by aligning the robot’s kinematics with the images across the demonstration, and segment the task objects in the first frame $(I_{0},D_{0})$ with a pretrained promptable segmentation model. A multimodal coding agent iteratively models each object as a mesh, keeping the cavities and articulated parts that stacking, insertion, and drawer pulling depend on. The meshes are registered and scaled to the first-frame depth point cloud, the table plane is fitted, and the scene is exported to a physics simulator together with the robot’s URDF. $\\theta_{\\mathrm{lat}}$ receives nominal values.",
        "chinese": "我们将机器人运动学与示范各帧图像对齐来恢复相机位姿，并用预训练可提示分割模型分割首帧 $(I_0,D_0)$ 中的任务物体。 多模态编码智能体反复把各物体建模为网格，保留堆叠、插入与拉抽屉所需的空腔和关节部件。 将网格配准、缩放到首帧深度点云，拟合桌面平面，再把场景和机器人URDF一起导出到物理仿真器。 对 $\\theta_{lat}$ 先设置标称值。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS3.SSS0.Px2",
    "titleEn": "Terminal criterion and read-only scorer.",
    "titleZh": "终态条件与只读评分器",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b040",
        "sectionId": "S3.SS3.SSS0.Px2",
        "kind": "heading",
        "english": "Terminal criterion and read-only scorer.",
        "chinese": "终态条件与只读评分器",
        "evidenceKeys": []
      },
      {
        "id": "reset-b041",
        "sectionId": "S3.SS3.SSS0.Px2",
        "kind": "paragraph",
        "english": "The success criterion is read from the demonstrated final state as a conjunction of geometric relations (containment, support, insertion, hanging, upright orientation) plus a stillness condition after release. The criterion is confirmed once by a person, after the world has been rebuilt and has passed Examine. The scorer is then read-only and hidden from the controller, so practice cannot game it.",
        "chinese": "从示范末态读出成功条件：包含、支撑、插入、悬挂、直立等几何关系必须同时成立，且释放后物体必须静止。 世界完成重建并通过Examine后，由人对条件进行一次确认。 随后评分器设为只读，并对控制器隐藏，以防练习过程钻评分规则的空子。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS4",
    "titleEn": "3.4 Examine: Dual-Channel World Verification",
    "titleZh": "3.4 Examine：双通道世界核验",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b042",
        "sectionId": "S3.SS4",
        "kind": "heading",
        "english": "3.4 Examine: Dual-Channel World Verification",
        "chinese": "3.4 Examine：双通道世界核验",
        "evidenceKeys": []
      },
      {
        "id": "reset-b043",
        "sectionId": "S3.SS4",
        "kind": "paragraph",
        "english": "Sensor noise, camera error, and scale error make every rebuilt world deviate from the real scene. Because $\\mathcal{D}$ is known to succeed, Examine checks whether the rebuilt world can reproduce it, through two complementary channels. *The dynamic channel* places objects at their first-frame poses and replays the recorded joint and gripper commands open-loop; objects are never attached to the gripper, so grasping and placement must arise from contact. It measures how many of the demonstrated grasps are reproduced and how far the objects deviate from their tracked motion, which constrains table height and contact support. *The visual channel* renders the world at the recorded joint angles before contact and measures the silhouette IoU of each task object against the demonstration masks, which constrains camera pose and object scale. These measurements are used to compare reconstructions of the same scene and to discard those that reproduce the demonstration clearly worse; the margins are fixed on development tasks before held-out evaluation. Examine is a check that the world is usable, not a guarantee of fidelity: mass and friction leave both channels almost unchanged and are covered by randomized practice.",
        "chinese": "传感器噪声、相机误差和尺度误差都会使重建世界偏离真实场景。 由于 $\\mathcal D$ 已知成功，Examine用两个互补通道检查世界能否重现它。 **动态通道**把物体放在首帧位姿，开环回放记录的关节和夹爪命令；不把物体直接绑定到夹爪，因此抓取与放置必须由真实接触产生。 它测量示范中的抓取有多少被重现、物体运动偏离跟踪轨迹多远，从而约束桌高与接触支撑。 **视觉通道**在接触前用记录的关节角渲染世界，测量各任务物体渲染轮廓与示范掩码的交并比（IoU），以约束相机位姿和物体尺度。 这些测量用于比较同一场景的不同重建，淘汰明显更难重现示范的版本；判别裕量在开发任务上确定，之后才做保留评测。 Examine检查世界是否可用，并不保证完全保真：质量和摩擦几乎不改变这两个通道的结果，所以交由随机化练习应对。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS5",
    "titleEn": "3.5 Self-Improve: Two-Level Code Evolution",
    "titleZh": "3.5 Self-Improve：两层代码演化",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b044",
        "sectionId": "S3.SS5",
        "kind": "heading",
        "english": "3.5 Self-Improve: Two-Level Code Evolution",
        "chinese": "3.5 Self-Improve：两层代码演化",
        "evidenceKeys": []
      },
      {
        "id": "reset-b045",
        "sectionId": "S3.SS5",
        "kind": "paragraph",
        "english": "The verified world, randomized collision-free layouts, and the read-only scorer form a task-specific benchmark that resets automatically. In it the controller is a white-box program $P=(G,\\Pi,\\Lambda)$: an object-centric task graph $G$ whose nodes call skills with entry and exit checks and retry budgets, a skill library $\\Pi$ (pose estimation, inverse kinematics, and grasp, place, sweep, and handover primitives), and the bindings $\\Lambda$ between them. $P$ may read only what a physical robot provides: camera streams, calibration, joint encoders, and the gripper-to-object contact offsets observed in the demonstration. It never reads simulator state or the scorer, so the same program runs unchanged on the real robot.",
        "chinese": "核验过的世界、随机生成的无碰撞布局与只读评分器构成可自动复位的任务专属基准。 控制器是白盒程序 $P=(G,\\Pi,\\Lambda)$：物体中心任务图 $G$ 的节点带进入/退出检查和重试预算，并调用技能；技能库 $\\Pi$ 包含位姿估计、逆运动学以及抓取、放置、清扫、交接等基元；$\\Lambda$ 记录二者的绑定。 程序 $P$ 只能读取实体机器人可提供的信息：相机流、标定、关节编码器，以及示范中观测到的夹爪—物体接触偏移。 它从不读取仿真器状态或评分器，因此同一程序可以不改动地在真机运行。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b046",
        "sectionId": "S3.SS5",
        "kind": "paragraph",
        "english": "In each round, a coding agent runs $P$ on diagnostic layouts, reads the status and failure reason of every node together with keyframes, locates the earliest node that went wrong, and revises the program at two levels. Task-level revisions change the graph (e.g., a retry after an empty grasp, a handover between arms); skill-level revisions change the geometry inside a skill (e.g., where to grasp). To avoid fitting to particular failures, a revised program replaces the current one only if it succeeds more often on a separate set of hold-out layouts. When practice converges or the round budget is spent, $P$ is fixed and evaluated once on sealed layouts.",
        "chinese": "每轮中，编码智能体在诊断布局运行 $P$，读取各节点状态、失败原因与关键帧，定位最早出错节点，并在两个层次修改程序。 任务层修改任务图，例如空抓后重试、双臂间交接；技能层修改技能内部几何，例如抓取位置。 为避免只适应特定失败，只有修改版在独立保留布局上成功更多时，才替换当前程序。 练习收敛或用完轮次预算后，固定 $P$，在封存布局上只评测一次。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S3.SS6",
    "titleEn": "3.6 Execute and Transfer",
    "titleZh": "3.6 Execute与Transfer：执行和迁移",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b047",
        "sectionId": "S3.SS6",
        "kind": "heading",
        "english": "3.6 Execute and Transfer",
        "chinese": "3.6 Execute与Transfer：执行和迁移",
        "evidenceKeys": []
      },
      {
        "id": "reset-b048",
        "sectionId": "S3.SS6",
        "kind": "paragraph",
        "english": "The final program runs on the physical robot as ordinary code, with no LLM call and no human intervention. Before each node it estimates object poses from segmentation and depth, then executes the skill. All reasoning happens offline, and because the program is frozen after practice, the code that runs on the real robot is exactly the code evaluated in simulation; a failure can be traced to a specific node.",
        "chinese": "最终程序以普通代码在实体机器人上运行，不调用LLM，也不需人工介入。 每个节点开始前，根据分割和深度估计物体位姿，然后执行技能。 所有推理都发生在离线阶段；练习后程序已冻结，所以真机运行的代码与仿真评测完全相同，失败也可追溯到具体节点。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b049",
        "sectionId": "S3.SS6",
        "kind": "paragraph",
        "english": "A target robot $\\mathcal{E}_{k}$ receives everything that is independent of the robot unchanged: the verified world, the criterion, the layout distribution, and the source robot’s task graph with its notes on physical pitfalls. It supplies its own URDF, camera calibration, and contact offsets for its end-effector, and runs Self-improve in the shared world to obtain $P_{k}$. No trajectory or skill code of the source robot is required: a target robot reuses a source function when it suits its own arms or hands and otherwise writes its own (Sec. 4.5). The demonstration is thus used once, to build and check the world, and never as a motion to imitate.",
        "chinese": "目标机器人 $\\mathcal E_k$ 原样接收所有与形态无关的信息：核验过的世界、成功条件、布局分布，以及源机器人的任务图与物理易错点说明。 目标机器人提供自己的URDF、相机标定与末端执行器接触偏移，然后在共享世界运行Self-improve，获得 $P_k$。 不要求源机器人的轨迹或技能代码：目标机器人在源函数适合自身机械臂/手部时复用，否则自行编写（第4.5节）。 因此示范只用于一次性构建和核验世界，从不作为要模仿的动作。",
        "evidenceKeys": []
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
        "id": "reset-b050",
        "sectionId": "S4",
        "kind": "heading",
        "english": "4 Experiments",
        "chinese": "4 实验",
        "evidenceKeys": []
      },
      {
        "id": "reset-b051",
        "sectionId": "S4",
        "kind": "figure-caption",
        "english": "Figure 3: **Demonstrated tasks, their rebuilt worlds, and autonomous real-robot execution. (a) Top: the eight tasks, each demonstrated once on the source robot xTrainer. Bottom: the world rebuilt from each demonstration, rendered from the demonstration camera. (b) The final programs running on four robots without human intervention. For each robot we show four of the tasks it ran (all results are in Tab. 5), each in action and at the end. Franka, LIFT2, and G1 received no demonstration.**",
        "chinese": "图3：**示范任务、重建世界与真机自主执行。 (a) 上排是八项任务，每项仅在源机器人xTrainer上示范一次；下排是据示范重建、从示范相机视角渲染的世界。 (b) 最终程序在四种机器人上运行，无人工介入。 每种机器人展示其执行的四项任务的中间与结束状态，全部结果见表5。 Franka、LIFT2和G1均未获得示范。**",
        "evidenceKeys": [
          "fig-3"
        ],
        "imageSrc": "/papers/reset/fig3.png",
        "imageAlt": "图3：**示范任务、重建世界与真机自主执行。 (a) 上排是八项任务，每项仅在源机器人xTrainer上示范一次；下排是据示范重建、从示范相机视角渲染的世界。 (b) 最终程序在四种机器人上运行，无人工介入。 每种机器人展示其执行的四项任务的中间与结束状态，全部结果见表5。 Franka、LIFT2和G1均未获得示范。**"
      },
      {
        "id": "reset-b052",
        "sectionId": "S4",
        "kind": "paragraph",
        "english": "We evaluate five core questions—Q1: layout generalization vs. baselines; Q2: tolerance to reconstruction errors; Q3: Self-improve component ablations; Q4: zero-demonstration cross-embodiment transfer; and Q5: physical deployment and episode-level Sim-to-Real agreement.",
        "chinese": "我们围绕五个核心问题评测：Q1，与基线比较布局泛化；Q2，对重建误差的容忍程度；Q3，自我改进组件消融；Q4，无目标示范的跨形态迁移；Q5，真机部署及逐回合仿真—现实一致性。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS1",
    "titleEn": "4.1 Experimental Setup",
    "titleZh": "4.1 实验设置",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b053",
        "sectionId": "S4.SS1",
        "kind": "heading",
        "english": "4.1 Experimental Setup",
        "chinese": "4.1 实验设置",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS1.SSS0.Px1",
    "titleEn": "Embodiments and tasks.",
    "titleZh": "机器人形态与任务",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b054",
        "sectionId": "S4.SS1.SSS0.Px1",
        "kind": "heading",
        "english": "Embodiments and tasks.",
        "chinese": "机器人形态与任务",
        "evidenceKeys": []
      },
      {
        "id": "reset-b055",
        "sectionId": "S4.SS1.SSS0.Px1",
        "kind": "paragraph",
        "english": "We evaluate 4 platforms with different kinematics, cameras, and end-effectors (Fig. 1c). The dual-arm 6-DoF xTrainer (parallel grippers) is the only *source embodiment* and provides one demonstration per task. The three *target embodiments* receive none: ARX LIFT2 (6-DoF arms on a lift), Unitree G1 (five-finger hands; lower body fixed in simulation), and a 7-DoF Dual-arm Franka. We test 8 tabletop tasks (Fig. 3): *Apple*, *Cubes*, *Stack Cups*, *Build Tower*, *Mug-Box* (bimanual handover), *Open Drawer* (articulated pull + place), *Sweep* (tool sweeping), and *Lift-Box* (upright orientation).",
        "chinese": "我们评测运动学、相机和末端执行器不同的4种平台（图1c）。 双臂6自由度xTrainer配备平行夹爪，是唯一的**源机器人**，每任务提供一次示范。 三种**目标机器人**没有示范：带升降机构、6自由度机械臂的ARX LIFT2；五指手Unitree G1（仿真中下半身固定）；以及7自由度双臂Franka。 八项桌面任务见图3：Apple、Cubes、Stack Cups、Build Tower、Mug-Box（双臂交接）、Open Drawer（拉动关节部件后放入物体）、Sweep（工具清扫）、Lift-Box（保持直立）。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS1.SSS0.Px2",
    "titleEn": "Implementation.",
    "titleZh": "实现",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b056",
        "sectionId": "S4.SS1.SSS0.Px2",
        "kind": "heading",
        "english": "Implementation.",
        "chinese": "实现",
        "evidenceKeys": []
      },
      {
        "id": "reset-b057",
        "sectionId": "S4.SS1.SSS0.Px2",
        "kind": "paragraph",
        "english": "Rebuild uses GPT-6 Astra (object assets, in Blender), SAM3 [1] (segmentation), and MuJoCo [16]; Self-improve uses Claude Code with Claude Opus 5.5. A person confirms the success criterion once per task; this changed the criterion only for *Lift-Box*.",
        "chinese": "重建使用GPT-6 Astra在Blender中生成物体资产、SAM3[1]进行分割、MuJoCo[16]进行仿真；自我改进使用搭载Claude Opus 5.5的Claude Code。 每项任务由人确认一次成功条件；实际只有Lift-Box的条件因此发生修改。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS1.SSS0.Px3",
    "titleEn": "Protocol and sandbox isolation.",
    "titleZh": "实验协议与沙箱隔离",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b058",
        "sectionId": "S4.SS1.SSS0.Px3",
        "kind": "heading",
        "english": "Protocol and sandbox isolation.",
        "chinese": "实验协议与沙箱隔离",
        "evidenceKeys": []
      },
      {
        "id": "reset-b059",
        "sectionId": "S4.SS1.SSS0.Px3",
        "kind": "paragraph",
        "english": "Q1–Q4 are evaluated in simulation, in the rebuilt worlds. Layouts use disjoint seeds: Diagnostic (DEV 0–19), Hold-out Adoption (DEV 20–39), and sealed Blind Test (TEST 0–49, evaluated once, after development ends, under the final read-only scorer). Each layout moves every task object by up to $\\pm 3$–$6\\,\\mathrm{cm}$ along each table axis and rotates it by up to $\\pm 10^{\\circ}$–$180^{\\circ}$ about the vertical, around its demonstrated pose; layouts with collisions or objects out of reach are discarded. Ablations and reruns use isolated agents that see only the initial code, the task text, and their own logs.",
        "chinese": "Q1–Q4均在重建世界的仿真中评测。 布局seed互不重叠：诊断集DEV 0–19，保留准入集DEV 20–39，封存盲测集TEST 0–49；开发结束后，在最终只读评分器下盲测一次。 每个布局在示范位姿附近，将每个任务物体沿桌面两个轴各移动最多 $\\pm3$–$6\\,\\mathrm{cm}$，并绕竖直轴旋转最多 $\\pm10^\\circ$–$180^\\circ$；剔除碰撞或超出可达范围的布局。 消融与重跑使用相互隔离的智能体，它们只能看到初始代码、任务文字和自己的日志。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS2",
    "titleEn": "4.2 Main Results on Source Embodiment (Q1)",
    "titleZh": "4.2 源机器人主结果（Q1）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b060",
        "sectionId": "S4.SS2",
        "kind": "heading",
        "english": "4.2 Main Results on Source Embodiment (Q1)",
        "chinese": "4.2 源机器人主结果（Q1）",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS2.SSS0.Px1",
    "titleEn": "Baselines and quantitative comparison.",
    "titleZh": "基线与定量比较",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b061",
        "sectionId": "S4.SS2.SSS0.Px1",
        "kind": "heading",
        "english": "Baselines and quantitative comparison.",
        "chinese": "基线与定量比较",
        "evidenceKeys": []
      },
      {
        "id": "reset-b062",
        "sectionId": "S4.SS2.SSS0.Px1",
        "kind": "paragraph",
        "english": "Table 1 compares RESET against Open-loop Demo Replay, Zero-shot Code (3 independent samples per task with the same interfaces and contact priors), and per-task $\\pi_{0.5}$ policies [7] (fine-tuned for 6,000 steps on 100 RESET trajectories from disjoint layouts). Open-loop replay averages 8%: the layouts cannot be solved by memorizing a trajectory. Zero-shot code averages 26.8% with extreme variance (*Cubes*: 70/0/36%; *Stack Cups*: 96/18/50%) and scores 0% across all 3 samples on *Mug-Box*, *Open Drawer*, *Sweep*, and *Lift-Box*. Per-task $\\pi_{0.5}$ averages 30.8%, and a Diffusion Policy [3] trained from scratch on the same trajectories 49.8%: it approaches RESET on *Stack Cups*, *Mug-Box*, and *Lift-Box*, but stays at or below 26% on *Apple*, *Cubes*, *Build Tower*, and *Open Drawer*, which need precise grasps or placements. Both policies use their default settings; 100 trajectories are little data for fine-tuning a model as large as $\\pi_{0.5}$, which may explain its lower score. RESET reaches 97.0% overall and 88%–100% on the four tasks where zero-shot code scores 0%.",
        "chinese": "表1比较RESET、开环示范回放、零样本代码（每任务独立采样3次，接口与接触先验相同），以及每任务独立微调的 $\\pi_{0.5}$ [7]：后者在不重叠布局的100条RESET轨迹上微调6000步。 开环回放平均8%，说明新布局不能靠记住一条轨迹解决。 零样本代码平均26.8%，波动很大：Cubes为70/0/36%，Stack Cups为96/18/50%；Mug-Box、Open Drawer、Sweep、Lift-Box三个样本都为0%。 逐任务 $\\pi_{0.5}$ 平均30.8%；同轨迹从零训练的Diffusion Policy[3]平均49.8%，在Stack Cups、Mug-Box、Lift-Box接近RESET，但在要求精确抓取或放置的Apple、Cubes、Build Tower、Open Drawer均不超过26%。 两种策略都用默认设置；100条轨迹对 $\\pi_{0.5}$ 这样的大模型而言较少，可能解释其较低成绩。 RESET总体97.0%，在零样本代码为0的四项任务中达到88%–100%。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS2.SSS0.Px2",
    "titleEn": "Repeatability and criterion precision.",
    "titleZh": "可重复性与条件精确性",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b063",
        "sectionId": "S4.SS2.SSS0.Px2",
        "kind": "heading",
        "english": "Repeatability and criterion precision.",
        "chinese": "可重复性与条件精确性",
        "evidenceKeys": []
      },
      {
        "id": "reset-b064",
        "sectionId": "S4.SS2.SSS0.Px2",
        "kind": "paragraph",
        "english": "Independent reruns from zero-shot starts reach 100% on *Build Tower*, 98% on *Open Drawer*, and 86% on *Sweep*. On *Lift-Box*, a loose text-translated criterion (“carton on box”) scores a zero-shot program 100% for knocking the carton flat; the demonstration-derived upright criterion scores it 0%.",
        "chinese": "从零样本初始程序独立重跑，Build Tower达到100%，Open Drawer为98%，Sweep为86%。 Lift-Box中，宽松文字条件“纸盒在箱子上”会把撞倒纸盒的零样本程序评为100%；由示范得到的直立条件则评为0%。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b065",
        "sectionId": "S4.SS2.SSS0.Px2",
        "kind": "figure-caption",
        "english": "Figure 4: **Cross-embodiment skill reuse (AST analysis) and task performance. (a) Proportion of skills reused unchanged from another embodiment, adapted, or written from scratch. (b) Per-task unchanged skill reuse, highlighting 5 tasks where Dual-arm Franka passes directly with xTrainer’s controller. (c) Blind-test success distributions across embodiments. ∗For the source robot, the share of its functions that also appear unchanged in another robot’s code.**",
        "chinese": "图4：**跨形态技能复用（AST分析）与任务性能。 (a) 从其他机器人原样复用、修改后复用、从零编写的技能比例。 (b) 各任务的原样复用比例，突出双臂Franka可直接使用xTrainer控制器通过的五项任务。 (c) 不同机器人形态的盲测成功率分布。 星号：对源机器人，表示其函数中也原样出现在其他机器人代码里的比例。**",
        "evidenceKeys": [
          "fig-4"
        ],
        "imageSrc": "/papers/reset/fig4.png",
        "imageAlt": "图4：**跨形态技能复用（AST分析）与任务性能。 (a) 从其他机器人原样复用、修改后复用、从零编写的技能比例。 (b) 各任务的原样复用比例，突出双臂Franka可直接使用xTrainer控制器通过的五项任务。 (c) 不同机器人形态的盲测成功率分布。 星号：对源机器人，表示其函数中也原样出现在其他机器人代码里的比例。**"
      }
    ]
  },
  {
    "id": "S4.SS3",
    "titleEn": "4.3 How Much Reconstruction Error Can RESET Tolerate? (Q2)",
    "titleZh": "4.3 RESET能容忍多少重建误差？（Q2）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b066",
        "sectionId": "S4.SS3",
        "kind": "heading",
        "english": "4.3 How Much Reconstruction Error Can RESET Tolerate? (Q2)",
        "chinese": "4.3 RESET能容忍多少重建误差？（Q2）",
        "evidenceKeys": []
      },
      {
        "id": "reset-b067",
        "sectionId": "S4.SS3",
        "kind": "paragraph",
        "english": "No reconstruction is perfect, so we inject one defect at a time into the rebuilt worlds: geometric errors (object scale $\\times 0.8$–$\\times 1.2$, a table $2\\,\\mathrm{cm}$ too low, a shifted camera) and latent physical errors (friction $\\times 0.3$, mass $\\times 3$). We ask whether practice in such a world still yields a skill that works in the correct one, whether a success rate measured there can be trusted, and whether Examine flags the world.",
        "chinese": "重建总会有误差，因此我们每次向重建世界注入一种缺陷：几何误差包括物体尺寸 $\\times0.8$–$\\times1.2$、桌面低 $2\\,\\mathrm{cm}$、相机偏移；隐含物理误差包括摩擦 $\\times0.3$、质量 $\\times3$。 我们考察：在错误世界练习得到的技能还能否用于正确世界；错误世界里的成功率是否可信；Examine能否标出该世界。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b068",
        "sectionId": "S4.SS3",
        "kind": "table",
        "english": "Table 2: **Wrong worlds: how often they break a skill, and how often Examine flags them. A skill learned in the correct world is run in worlds with one injected defect; entries count task–defect cases over six tasks. Breaks: success of at most 50%. Last column: breaking cases that Examine flags.**\n\n| Injected defect | Skill breaks | Examine flags | Breaking, flagged |\n| --- | --- | --- | --- |\n| None (correct world) | 0/6 | 0/6 | – |\n| Scale $\\times 0.8$, $\\times 0.9$ | 1/12 | 11/12 | 1/1 |\n| Scale $\\times 1.1$–$\\times 1.2$ | 12/18 | 11/18 | 9/12 |\n| Table $-2\\,\\mathrm{cm}$ | 3/6 | 6/6 | 3/3 |\n| Camera shift | 0/6 | 6/6 | – |\n| Friction $\\times 0.3$ | 0/6 | 0/6 | – |\n| Mass $\\times 3$ | 2/6 | 0/6 | 0/2 |",
        "chinese": "表2：错误世界使技能失效的频次，以及Examine标出它们的频次。把在正确世界学到的技能放入单一缺陷世界运行，数值为六任务中的任务—缺陷组合数。“失效”指成功率不超过50%；末列是在失效组合中被Examine标出的数量。\n\n| 注入缺陷 | 技能失效 | Examine标出 | 失效且被标出 |\n| --- | --- | --- | --- |\n| 无（正确世界） | 0/6 | 0/6 | – |\n| 尺度 $\\times 0.8$, $\\times 0.9$ | 1/12 | 11/12 | 1/1 |\n| 尺度 $\\times 1.1$–$\\times 1.2$ | 12/18 | 11/18 | 9/12 |\n| 桌面 $-2\\,\\mathrm{cm}$ | 3/6 | 6/6 | 3/3 |\n| 相机偏移 | 0/6 | 6/6 | – |\n| 摩擦 $\\times 0.3$ | 0/6 | 0/6 | – |\n| 质量 $\\times 3$ | 2/6 | 0/6 | 0/2 |",
        "evidenceKeys": [
          "table-2"
        ]
      }
    ]
  },
  {
    "id": "S4.SS3.SSS0.Px1",
    "titleEn": "Finding 1: Practice tolerates most reconstruction errors; a wrong world hurts when it hides a failure.",
    "titleZh": "发现1：练习容忍大多数重建误差；错误世界掩盖失败时才会伤害学习",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b069",
        "sectionId": "S4.SS3.SSS0.Px1",
        "kind": "heading",
        "english": "Finding 1: Practice tolerates most reconstruction errors; a wrong world hurts when it hides a failure.",
        "chinese": "发现1：练习容忍大多数重建误差；错误世界掩盖失败时才会伤害学习",
        "evidenceKeys": []
      },
      {
        "id": "reset-b070",
        "sectionId": "S4.SS3.SSS0.Px1",
        "kind": "paragraph",
        "english": "We run the full Self-improve inside defective worlds and test the result in the correct world (Tab. 3). In most cases the outcome is the same as after practice in the correct world: *Mug-Box* reaches 100% from all three defective worlds, *Build Tower* 98%–100%, *Apple* 94% with the table $2\\,\\mathrm{cm}$ too low, and *Stack Cups* 82%–100% in four of six runs with enlarged objects. The revisions an agent makes re-anchor the skill on what it perceives (e.g., a grasp height relative to the perceived rim instead of the demonstrated absolute height), and such revisions carry over. Two cases fail. A geometric error can make the task unsolvable in the practice world, so the program stays where it started (*Apple* with enlarged objects). More subtly, a geometric error can hide a failure: with the table $2\\,\\mathrm{cm}$ too low, the zero-shot *Stack Cups* program happens to release at the right height and succeeds in 98% of practice episodes, so practice finds nothing to fix. In three independent runs the resulting program reaches only 18%–20% in the correct world, against 96% after practice there.",
        "chinese": "我们在有缺陷的世界完成整个Self-improve，再到正确世界测试结果（表3）。 多数结果与在正确世界练习相近：Mug-Box在三种缺陷世界后均达到100%，Build Tower为98%–100%，桌面低2厘米时练习的Apple为94%，物体放大的六次Stack Cups练习中四次达到82%–100%。 智能体的修改会让技能以当前感知为基准重新定位，例如把抓取高度改成相对观测杯沿的高度，而非示范时绝对高度；这样的修改可以迁移。 有两类情况会失败。 几何误差可能使练习任务本身无解，于是程序停在起点，例如物体放大的Apple。 更隐蔽的是几何误差掩盖失败：桌面低2厘米时，零样本Stack Cups程序恰好在正确高度释放，练习回合98%成功，因此找不到需要修复的问题。 三次独立运行得到的程序在正确世界仅18%–20%，而在正确世界练习后可达96%。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b071",
        "sectionId": "S4.SS3.SSS0.Px1",
        "kind": "table",
        "english": "Table 3: **Practicing in a defective world, then testing in the correct one. Success in the correct world after Self-improve was run in a world with the given defect. Start: the zero-shot program. Several values: independent runs. *Stack Cups* at $\\times 1.1$ and $\\times 1.2$: criterion scaled with the world.**\n\n| Task | Start | Correct practice world | Scale $\\times1.1$ | Scale $\\times1.2$ | Table $-2\\,\\mathrm{cm}$ |\n| --- | --- | --- | --- | --- | --- |\n| Apple | 78% | 100% | 78% | 78% | 94% |\n| Build Tower | 42% | 100% | 100% | 98% | 100% |\n| Mug-Box | 0% | 100% | 100% | 100% | 100% |\n| Stack Cups | 18% | 96% | 18/98/98% | 8/82/100% | 18/20/18% |",
        "chinese": "表3：在缺陷世界练习，随后到正确世界测试。数值是在指定缺陷世界完成Self-improve后，在正确世界中的成功率。起点为零样本程序；多个数值对应独立运行。Stack Cups在1.1倍和1.2倍尺寸下的评分条件随世界缩放。\n\n| 任务 | 起点 | 在正确世界练习 | 尺度 $\\times1.1$ | 尺度 $\\times1.2$ | 桌面 $-2\\,\\mathrm{cm}$ |\n| --- | --- | --- | --- | --- | --- |\n| Apple | 78% | 100% | 78% | 78% | 94% |\n| Build Tower | 42% | 100% | 100% | 98% | 100% |\n| Mug-Box | 0% | 100% | 100% | 100% | 100% |\n| Stack Cups | 18% | 96% | 18/98/98% | 8/82/100% | 18/20/18% |",
        "evidenceKeys": [
          "table-3"
        ]
      }
    ]
  },
  {
    "id": "S4.SS3.SSS0.Px2",
    "titleEn": "Finding 2: A success rate measured in a wrong world cannot be trusted.",
    "titleZh": "发现2：错误世界中测得的成功率不可信",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b072",
        "sectionId": "S4.SS3.SSS0.Px2",
        "kind": "heading",
        "english": "Finding 2: A success rate measured in a wrong world cannot be trusted.",
        "chinese": "发现2：错误世界中测得的成功率不可信",
        "evidenceKeys": []
      },
      {
        "id": "reset-b073",
        "sectionId": "S4.SS3.SSS0.Px2",
        "kind": "paragraph",
        "english": "The opposite direction is not tolerant. A skill that is perfect in the correct world breaks in 12 of 18 worlds with objects enlarged by 10%–20% and in 3 of 6 with the table $2\\,\\mathrm{cm}$ lower, whereas camera shifts and friction changes are absorbed by online localization. A geometric error therefore changes what a simulated success rate means, even when it does not prevent learning, which is why we check the world against the demonstration and verify that it predicts real-robot outcomes (Sec. 4.6).",
        "chinese": "反过来的测试方向并不耐受这些误差。 在正确世界中完美的技能，面对物体放大10%–20%的18个世界有12个失效，桌面低2厘米的6个世界有3个失效；相机偏移与摩擦变化则可由在线定位吸收。 因此，即使几何误差未阻止学习，它也会改变仿真成功率的含义；这就是我们需要对照示范核验世界，并检查它能否预测真机结果的原因（第4.6节）。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS3.SSS0.Px3",
    "titleEn": "Finding 3: Examine flags most geometric errors; randomization covers physics.",
    "titleZh": "发现3：Examine标出多数几何误差；随机化应对物理参数",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b074",
        "sectionId": "S4.SS3.SSS0.Px3",
        "kind": "heading",
        "english": "Finding 3: Examine flags most geometric errors; randomization covers physics.",
        "chinese": "发现3：Examine标出多数几何误差；随机化应对物理参数",
        "evidenceKeys": []
      },
      {
        "id": "reset-b075",
        "sectionId": "S4.SS3.SSS0.Px3",
        "kind": "paragraph",
        "english": "Examine compares versions of the same scene and flags those that reproduce the demonstration clearly worse than the best one. It flags no correct world and 13 of the 16 geometric defects that break a skill, including every lowered table (Tab. 2), and every world in Tab. 3 where practice always failed. It misses three enlarged worlds, so it is a check, not a guarantee. Mass and friction are invisible to Examine and are covered by practicing across 4 worlds with randomized mass and friction: on *Mug-Box* this lifts success under an unseen mass $\\times 3$ from 10% to 100% (Tab. 4); the $3\\times$ heavy *Open Drawer* stays unsolved.",
        "chinese": "Examine比较同一场景的多个版本，标出重现示范明显差于最佳版本的世界。 它不误报正确世界，能标出16个导致技能失效的几何缺陷中的13个，包括所有桌面降低情况（表2），以及表3中每个练习始终失败的世界。 它漏掉三个物体放大的世界，因此只是检查，不是保证。 质量和摩擦对Examine不可见，改为在4个质量与摩擦随机化的世界中练习：这使Mug-Box在未见的三倍质量下从10%升至100%（表4）；但三倍质量的Open Drawer仍无法解决。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b076",
        "sectionId": "S4.SS3.SSS0.Px3",
        "kind": "table",
        "english": "Table 4: **Practicing across randomized physics. Success (%) in the correct world and under unseen physical defects, on the only two tasks that a physical defect breaks (Tab. 2).**\n\n| Task | Practice | Correct | Mass $\\times 3$ | Fric. $\\times 0.3$ | Fric. $\\times 3$ |\n| --- | --- | --- | --- | --- | --- |\n| Mug-Box | Nominal only | 100% | 10% | 100% | 100% |\n| Mug-Box | Randomized | 100% | **100%** | 100% | 100% |\n| Open Drawer | Nominal only | 98% | 0% | 100% | 95–100% |\n| Open Drawer | Randomized | 98% | 0% | 100% | 100% |",
        "chinese": "表4：在随机化物理参数中练习。显示正确世界与未见物理缺陷中的成功率（%），只测试表2中会被物理缺陷破坏的两个任务。\n\n| 任务 | 练习设置 | 正确世界 | 质量 $\\times 3$ | 摩擦 $\\times 0.3$ | 摩擦 $\\times 3$ |\n| --- | --- | --- | --- | --- | --- |\n| Mug-Box | 仅标称参数 | 100% | 10% | 100% | 100% |\n| Mug-Box | 随机化 | 100% | **100%** | 100% | 100% |\n| Open Drawer | 仅标称参数 | 98% | 0% | 100% | 95–100% |\n| Open Drawer | 随机化 | 98% | 0% | 100% | 100% |",
        "evidenceKeys": [
          "table-4"
        ]
      },
      {
        "id": "reset-b077",
        "sectionId": "S4.SS3.SSS0.Px3",
        "kind": "table",
        "english": "Table 5: **Simulation and real-robot results across embodiments.** Sim.: success rate (%) over 50 unseen test layouts per task (TEST 0–49). Real: successes/trials of the same frozen program on the real robot, without code edits or human intervention (–: not evaluated). The three target robots received no demonstration.\n\n| Robot | | Apple | Cubes | Stack Cups | Build Tower | Mug-Box | Open Drawer | Sweep | Lift-Box | Mean |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| xTrainer (source) | Sim. | 100% | 98% | 96% | 100% | 100% | 100% | 88% | 94% | 97% |\n| xTrainer (source) | Real | 10/10 | 10/10 | 9/10 | 8/10 | 10/10 | 10/10 | 6/10 | 10/10 | 73/80 |\n| Dual-arm Franka | Sim. | 94% | 98% | 100% | 100% | 94% | 100% | 78% | 100% | 96% |\n| Dual-arm Franka | Real | 10/10 | 10/10 | 10/10 | 10/10 | 10/10 | 8/10 | 8/10 | 10/10 | 76/80 |\n| ARX LIFT2 | Sim. | 86% | 76% | 90% | 92% | 84% | 70% | 58% | 80% | 80% |\n| ARX LIFT2 | Real | 7/10 | 8/10 | 9/10 | 7/10 | 9/10 | 9/10 | 6/10 | 6/10 | 61/80 |\n| Unitree G1 | Sim. | 86% | 70% | 100% | 70% | 80% | 100% | 32% | 80% | 77% |\n| Unitree G1 | Real | 5/10 | 2/10 | 3/10 | – | 3/10 | – | – | – | 13/40 |",
        "chinese": "表5：跨机器人形态的仿真与真机结果。仿真为每任务50个未见布局（TEST 0–49）的成功率（%）；真机为同一冻结程序的成功次数/试验数，无代码修改或人工介入；横线表示未测。三种目标机器人均没有示范。\n\n| 机器人 | | Apple | Cubes | Stack Cups | Build Tower | Mug-Box | Open Drawer | Sweep | Lift-Box | 平均 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| xTrainer（源机器人） | 仿真 | 100% | 98% | 96% | 100% | 100% | 100% | 88% | 94% | 97% |\n| xTrainer（源机器人） | 真机 | 10/10 | 10/10 | 9/10 | 8/10 | 10/10 | 10/10 | 6/10 | 10/10 | 73/80 |\n| 双臂Franka | 仿真 | 94% | 98% | 100% | 100% | 94% | 100% | 78% | 100% | 96% |\n| 双臂Franka | 真机 | 10/10 | 10/10 | 10/10 | 10/10 | 10/10 | 8/10 | 8/10 | 10/10 | 76/80 |\n| ARX LIFT2 | 仿真 | 86% | 76% | 90% | 92% | 84% | 70% | 58% | 80% | 80% |\n| ARX LIFT2 | 真机 | 7/10 | 8/10 | 9/10 | 7/10 | 9/10 | 9/10 | 6/10 | 6/10 | 61/80 |\n| Unitree G1 | 仿真 | 86% | 70% | 100% | 70% | 80% | 100% | 32% | 80% | 77% |\n| Unitree G1 | 真机 | 5/10 | 2/10 | 3/10 | – | 3/10 | – | – | – | 13/40 |",
        "evidenceKeys": [
          "table-5"
        ]
      }
    ]
  },
  {
    "id": "S4.SS4",
    "titleEn": "4.4 Self-Improvement Ablations (Q3)",
    "titleZh": "4.4 自我改进消融（Q3）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b078",
        "sectionId": "S4.SS4",
        "kind": "heading",
        "english": "4.4 Self-Improvement Ablations (Q3)",
        "chinese": "4.4 自我改进消融（Q3）",
        "evidenceKeys": []
      },
      {
        "id": "reset-b079",
        "sectionId": "S4.SS4",
        "kind": "paragraph",
        "english": "On *Mug-Box* and *Open Drawer*, starting from zero-shot programs that score 0% (Tab. 6), removing node-level failure logs and keyframes (outcome-only feedback) leaves performance at 12% and 0% after 8 rounds, whereas full RESET converges in 3–5 rounds to 100% and 98%: node-level failure evidence is essential. Removing hold-out gating, the rule that adopts a revision only if it does better on the hold-out layouts, still solves *Mug-Box* (100%) but stays at 0% on *Open Drawer* after all 8 rounds.",
        "chinese": "Mug-Box与Open Drawer从成功率0的零样本程序出发（表6），去掉节点失败日志和关键帧、仅提供结果反馈，8轮后只有12%和0%；完整RESET用3–5轮收敛到100%和98%，说明节点级失败证据很重要。 取消保留集准入规则，即不再要求修改版在保留布局上更好，仍可解决Mug-Box（100%），但Open Drawer在8轮后仍为0%。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b080",
        "sectionId": "S4.SS4",
        "kind": "table",
        "english": "Table 6: **Ablations of Self-improve, each started from the same zero-shot program that scores 0. Success: test success (%). Rounds: self-improvement rounds used, out of a budget of 8.**\n\n| Variant | Mug-Box success | Mug-Box rounds | Open Drawer success | Open Drawer rounds |\n| --- | --- | --- | --- | --- |\n| **Full RESET** | **100%** | 3 | **98%** | 5 |\n| w/o hold-out gating | **100%** | 3 | 0% | 8 |\n| Outcome-only feedback | 12% | 8 | 0% | 8 |",
        "chinese": "表6：Self-improve消融，各版本从同一成功率为0的零样本程序出发。成功率为测试成功率（%）；轮次为总预算8轮中实际使用的改进轮次。\n\n| 变体 | Mug-Box成功率 | Mug-Box轮次 | Open Drawer成功率 | Open Drawer轮次 |\n| --- | --- | --- | --- | --- |\n| **完整RESET** | **100%** | 3 | **98%** | 5 |\n| 取消保留集准入 | **100%** | 3 | 0% | 8 |\n| 仅结果反馈 | 12% | 8 | 0% | 8 |",
        "evidenceKeys": [
          "table-6"
        ]
      }
    ]
  },
  {
    "id": "S4.SS5",
    "titleEn": "4.5 Cross-Embodiment Transfer (Q4)",
    "titleZh": "4.5 跨机器人形态迁移（Q4）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b081",
        "sectionId": "S4.SS5",
        "kind": "heading",
        "english": "4.5 Cross-Embodiment Transfer (Q4)",
        "chinese": "4.5 跨机器人形态迁移（Q4）",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS5.SSS0.Px1",
    "titleEn": "Transfer performance across morphologies.",
    "titleZh": "不同形态下的迁移性能",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b082",
        "sectionId": "S4.SS5.SSS0.Px1",
        "kind": "heading",
        "english": "Transfer performance across morphologies.",
        "chinese": "不同形态下的迁移性能",
        "evidenceKeys": []
      },
      {
        "id": "reset-b083",
        "sectionId": "S4.SS5.SSS0.Px1",
        "kind": "paragraph",
        "english": "We hand xTrainer’s 8 verified worlds and criteria to three target robots (Tab. 5). Dual-arm Franka and ARX LIFT2 reach 95.5% and 79.5%, and Unitree G1, with five-finger hands instead of parallel jaws, reaches 77.3% (32% on *Sweep*, where its fingers lack lateral stiffness on the flat brush handle).",
        "chinese": "我们将xTrainer的8个核验世界与条件交给三种目标机器人（表5）。 双臂Franka与ARX LIFT2达到95.5%和79.5%；Unitree G1以五指手代替平行夹爪，达到77.3%，其中Sweep只有32%，因为手指在夹持扁平刷柄时横向刚度不足。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS5.SSS0.Px2",
    "titleEn": "Is it the shared world, or just copied code?",
    "titleZh": "迁移的是共享世界，还是仅仅复制代码？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b084",
        "sectionId": "S4.SS5.SSS0.Px2",
        "kind": "heading",
        "english": "Is it the shared world, or just copied code?",
        "chinese": "迁移的是共享世界，还是仅仅复制代码？",
        "evidenceKeys": []
      },
      {
        "id": "reset-b085",
        "sectionId": "S4.SS5.SSS0.Px2",
        "kind": "paragraph",
        "english": "To separate the two, we run the source robot’s final programs unchanged on each target robot, with no practice. On Dual-arm Franka, whose arms are close to xTrainer’s, five programs work as they are (94%–100%); the other three reach 10%, 24%, and 0% (*Stack Cups*, *Sweep*, *Lift-Box*) and rise to 100%, 78%, and 100% after practice in the shared world. On ARX LIFT2 the source programs succeed on no task, and on Unitree G1 only on *Apple* (18%); after practice the two robots average 80% and 77%. The source robot’s task graph and notes are not required either: given only the shared world and criterion and starting from scratch, LIFT2 reaches 94% and 84% on *Mug-Box* and *Open Drawer* and G1 reaches 74% and 92%, comparable to the 84%, 70%, 80%, and 100% obtained when they are inherited.",
        "chinese": "为区分两者，我们不做练习，直接在各目标机器人运行源机器人最终程序。 机械臂接近xTrainer的双臂Franka有五个程序可直接工作（94%–100%）；另三项Stack Cups、Sweep、Lift-Box仅10%、24%、0%，共享世界练习后升到100%、78%、100%。 源程序在ARX LIFT2上无任务成功，在G1上仅Apple有18%；练习后两者平均80%和77%。 源任务图和经验说明也非必需：只给共享世界与条件、从头开始，LIFT2在Mug-Box/Open Drawer达到94%/84%，G1为74%/92%，与继承任务图时的84%、70%、80%、100%相当。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS5.SSS0.Px3",
    "titleEn": "Skill-level reuse analysis.",
    "titleZh": "技能级复用分析",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b086",
        "sectionId": "S4.SS5.SSS0.Px3",
        "kind": "heading",
        "english": "Skill-level reuse analysis.",
        "chinese": "技能级复用分析",
        "evidenceKeys": []
      },
      {
        "id": "reset-b087",
        "sectionId": "S4.SS5.SSS0.Px3",
        "kind": "paragraph",
        "english": "Comparing function-level syntax trees across the final skill libraries (Fig. 4), 94.5% of Dual-arm Franka’s skill functions are identical to another robot’s and LIFT2 reuses 78.2%, whereas Unitree G1 writes 86.7% of its skills from scratch yet still reaches 77% on average. What carries over across embodiments is the verified world and criterion, not the code.",
        "chinese": "比较最终技能库的函数级语法树（图4），双臂Franka的94.5%技能函数与另一机器人相同，LIFT2复用78.2%；G1则有86.7%技能从零编写，但平均仍达到77%。 跨形态真正传递的是经过核验的世界与成功条件，而不是代码本身。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS6",
    "titleEn": "4.6 Real-World Deployment and Sim-to-Real Agreement (Q5)",
    "titleZh": "4.6 真机部署与仿真—现实一致性（Q5）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b088",
        "sectionId": "S4.SS6",
        "kind": "heading",
        "english": "4.6 Real-World Deployment and Sim-to-Real Agreement (Q5)",
        "chinese": "4.6 真机部署与仿真—现实一致性（Q5）",
        "evidenceKeys": []
      },
      {
        "id": "reset-b089",
        "sectionId": "S4.SS6",
        "kind": "paragraph",
        "english": "We deploy the frozen programs on four physical robots with no code edits and no human intervention (10 trials per task, objects placed by hand at varied positions). The source xTrainer and the zero-demonstration Dual-arm Franka and ARX LIFT2 run all 8 tasks, and Unitree G1 runs 4 (Tab. 5, Fig. 3). In total, 223 of 280 real-robot trials succeed (80%), and 210 of 240 (88%) on the three fixed-base robots. xTrainer succeeds in 73/80 trials (91%) and Dual-arm Franka in 76/80 (95%), close to their simulation rates (97% and 96%); both arms have a large workspace and localize objects accurately in our scenes. ARX LIFT2 reaches 61/80 (76%, against 80% in simulation): its arms have a smaller reachable workspace, so some layouts place objects near the limit of its reach. Unitree G1 succeeds in 13/40 trials on its four tasks (33%, against 84% in simulation on the same tasks). Its whole-body controller shifts the base whenever the arms move, and the open-loop program does not compensate for this shift (Sec. 5).",
        "chinese": "我们在四种实体机器人部署冻结程序，不修改代码、无人工介入；每任务10次，人工把物体摆在不同位置。 源机器人xTrainer与没有目标示范的双臂Franka、ARX LIFT2运行全部8项任务，G1运行4项（表5、图3）。 280次真机试验共223次成功（80%）；三个固定底座机器人240次中210次成功（88%）。 xTrainer为73/80（91%），双臂Franka为76/80（95%），接近仿真97%和96%；它们工作空间大，在这些场景中物体定位准确。 ARX LIFT2为61/80（76%，仿真80%）；它的机械臂可达范围较小，某些布局把物体放在工作空间边缘。 G1在其四项任务中为13/40（33%，相同任务仿真84%）。 手臂运动时其全身控制器会使底座移动，而开环程序没有补偿这种移动（第5节）。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS6.SSS0.Px1",
    "titleEn": "Does the verified world predict real outcomes?",
    "titleZh": "核验过的世界能预测真实结果吗？",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b090",
        "sectionId": "S4.SS6.SSS0.Px1",
        "kind": "heading",
        "english": "Does the verified world predict real outcomes?",
        "chinese": "核验过的世界能预测真实结果吗？",
        "evidenceKeys": []
      },
      {
        "id": "reset-b091",
        "sectionId": "S4.SS6.SSS0.Px1",
        "kind": "paragraph",
        "english": "For every real trial we register the first camera frame to recover the actual object layout, reproduce that layout in the verified world, and run the same frozen program there. Simulation and the real robot give the same outcome in 95% of the 80 trials on xTrainer and in 90% on ARX LIFT2, a robot that took no part in building or examining the world.",
        "chinese": "对每次真机试验，我们配准首帧以恢复实际物体布局，在核验世界重现该布局，再运行同一冻结程序。 xTrainer的80次试验中仿真与现实结果95%一致；未参与世界构建和核验的ARX LIFT2上，一致率为90%。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S4.SS6.SSS0.Px2",
    "titleEn": "Cost.",
    "titleZh": "成本",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b092",
        "sectionId": "S4.SS6.SSS0.Px2",
        "kind": "heading",
        "english": "Cost.",
        "chinese": "成本",
        "evidenceKeys": []
      },
      {
        "id": "reset-b093",
        "sectionId": "S4.SS6.SSS0.Px2",
        "kind": "paragraph",
        "english": "Self-improve converges in 2–8 rounds, using 100–320 simulation episodes and about 30M LLM tokens per task and robot. Deployment uses no LLM tokens.",
        "chinese": "Self-improve在2–8轮内收敛，每个任务、每种机器人使用100–320个仿真回合，约3000万LLM token。 部署不使用LLM token。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5",
    "titleEn": "5 Limitations and Conclusion",
    "titleZh": "5 局限与结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b094",
        "sectionId": "S5",
        "kind": "heading",
        "english": "5 Limitations and Conclusion",
        "chinese": "5 局限与结论",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5.SS0.SSS0.Px1",
    "titleEn": "Limitations.",
    "titleZh": "局限",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b095",
        "sectionId": "S5.SS0.SSS0.Px1",
        "kind": "heading",
        "english": "Limitations.",
        "chinese": "局限",
        "evidenceKeys": []
      },
      {
        "id": "reset-b096",
        "sectionId": "S5.SS0.SSS0.Px1",
        "kind": "paragraph",
        "english": "RESET currently targets rigid, articulated, and quasi-static sweeping tasks, not deformable cloth or dynamic throwing. Extreme latent parameter jumps that demand a wholly different contact topology (e.g., a $3\\times$ heavy drawer) remain beyond parameter randomization. Finally, practice does not yet model the effect of a humanoid’s whole-body controller: on Unitree G1 the controller shifts the base whenever the arms move, so real-robot success falls well below that of fixed-base arms (Tab. 5); adapting RESET to real humanoids is left to future work.",
        "chinese": "RESET目前面向刚体、关节物体和准静态清扫任务，不处理可变形布料或动态投掷。 若隐含参数剧变要求完全不同的接触方式，例如三倍质量的抽屉，参数随机化仍无法解决。 最后，练习尚未建模人形机器人的全身控制器影响：G1手臂运动时底座会移动，真机成功率明显低于固定底座机械臂（表5）；真实人形机器人的适配留待未来工作。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "S5.SS0.SSS0.Px2",
    "titleEn": "Conclusion.",
    "titleZh": "结论",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b097",
        "sectionId": "S5.SS0.SSS0.Px2",
        "kind": "heading",
        "english": "Conclusion.",
        "chinese": "结论",
        "evidenceKeys": []
      },
      {
        "id": "reset-b098",
        "sectionId": "S5.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "We presented RESET, which brings agent-driven code self-improvement from hand-built benchmarks to real tasks. One real demonstration provides the practice world, the success criterion, and the reference for checking that world, so what a task requires is separated from how a particular robot performs it. The rebuilt world need not be perfect: practice tolerates most reconstruction errors, and checking the world against the demonstration flags those that would mislead it. More broadly, RESET offers a one-shot, cross-embodiment route to robot skills that is carried by an agent’s general knowledge of the world and of code: a user demonstrates a task once, and different robots obtain inspectable, ready-to-run skills.",
        "chinese": "我们提出RESET，将智能体驱动的代码自我改进从手工基准推广到真实任务。 一次真实示范提供练习世界、成功条件与核验参照，使“任务要求什么”与“某种机器人如何完成”分离。 重建世界无需完美：练习可容忍大多数误差，对照示范核验则能标出可能误导练习的误差。 更广泛地说，RESET提供了一条以智能体通用世界知识和代码知识支撑的一次示范、跨形态技能路线：用户只示范一次任务，不同机器人就能获得可检查、可直接运行的技能。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "bib",
    "titleEn": "References",
    "titleZh": "参考文献（下列书目信息保留原文，便于检索）",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b099",
        "sectionId": "bib",
        "kind": "heading",
        "english": "References",
        "chinese": "参考文献（下列书目信息保留原文，便于检索）",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "references",
    "titleEn": "References",
    "titleZh": "参考文献（保留原文）",
    "collapsedByDefault": true,
    "blocks": [
      {
        "id": "reset-b100",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[1]\nN. Carion, L. Gustafson, Y. Hu, S. Debnath, R. Hu, D. Suris Coll-Vinent, C. Ryali, K. V. Alwala, H. Khedr, A. Huang, et al. (2026)\n\nSam 3: segment anything with concepts.\n\nIn International conference on learning representations,\n\nVol. 2026, pp. 138846–138923.\n\nCited by: §4.1.",
        "chinese": "[1]\nN. Carion, L. Gustafson, Y. Hu, S. Debnath, R. Hu, D. Suris Coll-Vinent, C. Ryali, K. V. Alwala, H. Khedr, A. Huang, et al. (2026)\n\nSam 3: segment anything with concepts.\n\nIn International conference on learning representations,\n\nVol. 2026, pp. 138846–138923.\n\nCited by: §4.1.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b101",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[2]\nT. Chen, Y. Chen, Z. Li, J. Tang, K. Su, H. Lu, W. Wan, B. Chen, S. Liu, H. Yan, et al. (2026)\n\nRoboDojo: a unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies.\n\narXiv preprint arXiv:2607.04434.\n\nCited by: §1,\n§2.",
        "chinese": "[2]\nT. Chen, Y. Chen, Z. Li, J. Tang, K. Su, H. Lu, W. Wan, B. Chen, S. Liu, H. Yan, et al. (2026)\n\nRoboDojo: a unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies.\n\narXiv preprint arXiv:2607.04434.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b102",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[3]\nC. Chi, Z. Xu, S. Feng, E. Cousineau, Y. Du, B. Burchfiel, R. Tedrake, and S. Song (2025)\n\nDiffusion policy: visuomotor policy learning via action diffusion.\n\nThe International Journal of Robotics Research 44 (10-11), pp. 1684–1704.\n\nCited by: §4.2.",
        "chinese": "[3]\nC. Chi, Z. Xu, S. Feng, E. Cousineau, Y. Du, B. Burchfiel, R. Tedrake, and S. Song (2025)\n\nDiffusion policy: visuomotor policy learning via action diffusion.\n\nThe International Journal of Robotics Research 44 (10-11), pp. 1684–1704.\n\nCited by: §4.2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b103",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[4]\nP. Dan, K. Kedia, A. Chao, E. W. Duan, M. A. Pace, W. Ma, and S. Choudhury (2025)\n\nX-sim: cross-embodiment learning via real-to-sim-to-real.\n\narXiv preprint arXiv:2505.07096.\n\nCited by: §1,\n§2.",
        "chinese": "[4]\nP. Dan, K. Kedia, A. Chao, E. W. Duan, M. A. Pace, W. Ma, and S. Choudhury (2025)\n\nX-sim: cross-embodiment learning via real-to-sim-to-real.\n\narXiv preprint arXiv:2505.07096.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b104",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[5]\nX. Han, J. Yu, M. Liu, Y. Chen, X. Lyu, Y. Tian, B. Wang, W. Zhang, and J. Pang (2026)\n\nRe 3 sim: generating high-fidelity simulation data via 3d-photorealistic real-to-sim for robotic manipulation.\n\nIn 2026 IEEE International Conference on Robotics and Automation (ICRA),\n\npp. 20781–20788.\n\nCited by: §1,\n§2.",
        "chinese": "[5]\nX. Han, J. Yu, M. Liu, Y. Chen, X. Lyu, Y. Tian, B. Wang, W. Zhang, and J. Pang (2026)\n\nRe 3 sim: generating high-fidelity simulation data via 3d-photorealistic real-to-sim for robotic manipulation.\n\nIn 2026 IEEE International Conference on Robotics and Automation (ICRA),\n\npp. 20781–20788.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b105",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[6]\nK. Hu, S. Hu, F. Hong, Z. Chen, and Z. Liu (2026)\n\nEmbodied turing machines: stateful code for robot recursive self-improvement.\n\narXiv preprint arXiv:2610.12369.\n\nCited by: §1,\n§2.",
        "chinese": "[6]\nK. Hu, S. Hu, F. Hong, Z. Chen, and Z. Liu (2026)\n\nEmbodied turing machines: stateful code for robot recursive self-improvement.\n\narXiv preprint arXiv:2610.12369.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b106",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[7]\nP. Intelligence, K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, et al. (2025)\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization.\n\narXiv preprint arXiv:2504.16054.\n\nCited by: Table 1,\n§4.2.",
        "chinese": "[7]\nP. Intelligence, K. Black, N. Brown, J. Darpinian, K. Dhabalia, D. Driess, A. Esmail, M. Equi, C. Finn, N. Fusai, et al. (2025)\n\n$\\pi_{0.5}$: A vision-language-action model with open-world generalization.\n\narXiv preprint arXiv:2504.16054.\n\nCited by: Table 1,\n§4.2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b107",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[8]\nH. Lang, H. Lu, S. Sang, H. Luo, G. Chen, Q. Li, J. Yu, Y. Shi, and J. Wang (2026)\n\nEmbodiRSI: recursive self-improvement for data-efficient robot adaptation.\n\narXiv preprint arXiv:2609.38905.\n\nCited by: §2.",
        "chinese": "[8]\nH. Lang, H. Lu, S. Sang, H. Luo, G. Chen, Q. Li, J. Yu, Y. Shi, and J. Wang (2026)\n\nEmbodiRSI: recursive self-improvement for data-efficient robot adaptation.\n\narXiv preprint arXiv:2609.38905.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b108",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[9]\nW. Li, Y. Chi, Y. Zheng, C. Liu, X. Wang, M. Gao, Z. Jiang, D. Hong, C. Xiao, K. Yang, et al. (2026)\n\nEmbodiedEvo: self-evolving coding agent for physical intelligence.\n\narXiv preprint arXiv:2610.18867.\n\nCited by: §1,\n§2.",
        "chinese": "[9]\nW. Li, Y. Chi, Y. Zheng, C. Liu, X. Wang, M. Gao, Z. Jiang, D. Hong, C. Xiao, K. Yang, et al. (2026)\n\nEmbodiedEvo: self-evolving coding agent for physical intelligence.\n\narXiv preprint arXiv:2610.18867.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b109",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[10]\nJ. Liang, W. Huang, F. Xia, P. Xu, K. Hausman, B. Ichter, P. Florence, and A. Zeng (2023)\n\nCode as policies: language model programs for embodied control.\n\nIn 2023 IEEE International conference on robotics and automation (ICRA),\n\npp. 9493–9500.\n\nCited by: §1,\n§2.",
        "chinese": "[10]\nJ. Liang, W. Huang, F. Xia, P. Xu, K. Hausman, B. Ichter, P. Florence, and A. Zeng (2023)\n\nCode as policies: language model programs for embodied control.\n\nIn 2023 IEEE International conference on robotics and automation (ICRA),\n\npp. 9493–9500.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b110",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[11]\nT. G. W. Lum, O. Y. Lee, C. K. Liu, and J. Bohg (2025)\n\nCrossing the human-robot embodiment gap with sim-to-real rl using one human demonstration.\n\narXiv preprint arXiv:2504.12609.\n\nCited by: §2.",
        "chinese": "[11]\nT. G. W. Lum, O. Y. Lee, C. K. Liu, and J. Bohg (2025)\n\nCrossing the human-robot embodiment gap with sim-to-real rl using one human demonstration.\n\narXiv preprint arXiv:2504.12609.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b111",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[12]\nH. Nishizawa, T. Ohkawa, N. Scianca, T. Matsushima, S. Morishima, and K. Ota (2026)\n\nYUBI-real2sim: 3dgs scene verification for reliable policy evaluation.\n\narXiv preprint arXiv:2610.17521.\n\nCited by: §1,\n§2.",
        "chinese": "[12]\nH. Nishizawa, T. Ohkawa, N. Scianca, T. Matsushima, S. Morishima, and K. Ota (2026)\n\nYUBI-real2sim: 3dgs scene verification for reliable policy evaluation.\n\narXiv preprint arXiv:2610.17521.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b112",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[13]\nR. Si, J. Bi, S. Yang, R. Ni, W. Huang, Q. Wang, S. Jiang, D. Wang, X. Li, H. Feng, et al. (2026)\n\nFewer tokens, better action: gpt-6 astra robot agents with 14% higher success rate but 65% fewer tokens.\n\narXiv preprint arXiv:2610.01939.\n\nCited by: §2.",
        "chinese": "[13]\nR. Si, J. Bi, S. Yang, R. Ni, W. Huang, Q. Wang, S. Jiang, D. Wang, X. Li, H. Feng, et al. (2026)\n\nFewer tokens, better action: gpt-6 astra robot agents with 14% higher success rate but 65% fewer tokens.\n\narXiv preprint arXiv:2610.01939.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b113",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[14]\nZ. Sun, Z. Li, Z. Li, W. Liu, X. Wang, and F. Chen (2026)\n\nReSkill: selective self-improvement for robot manipulation.\n\narXiv preprint arXiv:2611.10510.\n\nCited by: §2.",
        "chinese": "[14]\nZ. Sun, Z. Li, Z. Li, W. Liu, X. Wang, and F. Chen (2026)\n\nReSkill: selective self-improvement for robot manipulation.\n\narXiv preprint arXiv:2611.10510.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b114",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[15]\nW. Tian, Z. Zhang, Z. Liu, F. Liu, Q. Liu, and L. Wang (2026)\n\nPhysEvo: astra can act, let it.\n\narXiv preprint arXiv:2610.08995.\n\nCited by: §1,\n§2.",
        "chinese": "[15]\nW. Tian, Z. Zhang, Z. Liu, F. Liu, Q. Liu, and L. Wang (2026)\n\nPhysEvo: astra can act, let it.\n\narXiv preprint arXiv:2610.08995.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b115",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[16]\nE. Todorov, T. Erez, and Y. Tassa (2012)\n\nMujoco: a physics engine for model-based control.\n\nIn 2012 IEEE/RSJ international conference on intelligent robots and systems,\n\npp. 5026–5033.\n\nCited by: §4.1.",
        "chinese": "[16]\nE. Todorov, T. Erez, and Y. Tassa (2012)\n\nMujoco: a physics engine for model-based control.\n\nIn 2012 IEEE/RSJ international conference on intelligent robots and systems,\n\npp. 5026–5033.\n\nCited by: §4.1.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b116",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[17]\nM. Torne, A. Simeonov, Z. Li, A. Chan, T. Chen, A. Gupta, and P. Agrawal (2024)\n\nReconciling reality through simulation: a real-to-sim-to-real approach for robust manipulation.\n\narXiv preprint arXiv:2403.03949.\n\nCited by: §1,\n§2.",
        "chinese": "[17]\nM. Torne, A. Simeonov, Z. Li, A. Chan, T. Chen, A. Gupta, and P. Agrawal (2024)\n\nReconciling reality through simulation: a real-to-sim-to-real approach for robust manipulation.\n\narXiv preprint arXiv:2403.03949.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b117",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[18]\nG. Wang, Y. Xie, Y. Jiang, A. Mandlekar, C. Xiao, Y. Zhu, L. Fan, and A. Anandkumar (2023)\n\nVoyager: an open-ended embodied agent with large language models.\n\narXiv preprint arXiv:2305.16291.\n\nCited by: §2.",
        "chinese": "[18]\nG. Wang, Y. Xie, Y. Jiang, A. Mandlekar, C. Xiao, Y. Zhu, L. Fan, and A. Anandkumar (2023)\n\nVoyager: an open-ended embodied agent with large language models.\n\narXiv preprint arXiv:2305.16291.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b118",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[19]\nY. Wang, H. Jiang, S. Deng, H. Xue, W. Ye, R. Duan, N. Haghtalab, S. S. Sastry, P. Abbeel, and H. Qi (2026)\n\nReconstruct, practice, go real: guided self-improvement for embodied agents.\n\narXiv preprint arXiv:2610.02204.\n\nCited by: §1,\n§2.",
        "chinese": "[19]\nY. Wang, H. Jiang, S. Deng, H. Xue, W. Ye, R. Duan, N. Haghtalab, S. S. Sastry, P. Abbeel, and H. Qi (2026)\n\nReconstruct, practice, go real: guided self-improvement for embodied agents.\n\narXiv preprint arXiv:2610.02204.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b119",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[20]\nY. Wang, G. Gonzalez-Pumariega, Y. Sharma, and S. Choudhury (2023)\n\nDemo2code: from summarizing demonstrations to synthesizing code via extended chain-of-thought.\n\nAdvances in Neural Information Processing Systems 36, pp. 14848–14956.\n\nCited by: §2.",
        "chinese": "[20]\nY. Wang, G. Gonzalez-Pumariega, Y. Sharma, and S. Choudhury (2023)\n\nDemo2code: from summarizing demonstrations to synthesizing code via extended chain-of-thought.\n\nAdvances in Neural Information Processing Systems 36, pp. 14848–14956.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b120",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[21]\nX. Wen and B. Wang (2026)\n\nD-world: an explicit world-language-action model with recursive self-improvement under dual control.\n\narXiv preprint arXiv:2610.17114.\n\nCited by: §2.",
        "chinese": "[21]\nX. Wen and B. Wang (2026)\n\nD-world: an explicit world-language-action model with recursive self-improvement under dual control.\n\narXiv preprint arXiv:2610.17114.\n\nCited by: §2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b121",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[22]\nW. Xiao, J. Xie, T. Zhang, H. Lin, L. Fu, H. Xue, J. Lu, Y. Yang, C. Dai, Z. Wang, et al. (2026)\n\nENPIRE: agentic robot policy self-improvement in the real world.\n\narXiv preprint arXiv:2606.19980.\n\nCited by: §1,\n§2,\n§3.1.",
        "chinese": "[22]\nW. Xiao, J. Xie, T. Zhang, H. Lin, L. Fu, H. Xue, J. Lu, Y. Yang, C. Dai, Z. Wang, et al. (2026)\n\nENPIRE: agentic robot policy self-improvement in the real world.\n\narXiv preprint arXiv:2606.19980.\n\nCited by: §1,\n§2,\n§3.1.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b122",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[23]\nS. Yang, W. Yu, J. Zeng, J. Lv, K. Ren, C. Lu, D. Lin, and J. Pang (2025)\n\nNovel demonstration generation with gaussian splatting enables robust one-shot manipulation.\n\narXiv preprint arXiv:2504.13175.\n\nCited by: §2,\n§2.",
        "chinese": "[23]\nS. Yang, W. Yu, J. Zeng, J. Lv, K. Ren, C. Lu, D. Lin, and J. Pang (2025)\n\nNovel demonstration generation with gaussian splatting enables robust one-shot manipulation.\n\narXiv preprint arXiv:2504.13175.\n\nCited by: §2,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b123",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "[24]\nJ. Zhang, J. Ge, H. Yoo, L. Fu, Z. Yang, Y. Liu, R. Saravanan, S. Yin, J. Yu, D. Niu, et al. (2026)\n\nPlayful agentic robot learning.\n\narXiv preprint arXiv:2606.19419.\n\nCited by: §1,\n§2.",
        "chinese": "[24]\nJ. Zhang, J. Ge, H. Yoo, L. Fu, Z. Yang, Y. Liu, R. Saravanan, S. Yin, J. Yu, D. Niu, et al. (2026)\n\nPlayful agentic robot learning.\n\narXiv preprint arXiv:2606.19419.\n\nCited by: §1,\n§2.",
        "evidenceKeys": []
      },
      {
        "id": "reset-b124",
        "sectionId": "references",
        "kind": "paragraph",
        "english": "**Appendix**",
        "chinese": "**Appendix**",
        "evidenceKeys": []
      },
      {
        "id": "reset-b125",
        "sectionId": "references",
        "kind": "figure-caption",
        "english": "Figure S1: **The eight tasks and their rebuilt worlds. Demonstration: the single demonstration on the source robot xTrainer, with the demonstrated object motion drawn as arrows. Rebuilt world: the interactive world rebuilt from that demonstration, rendered from the demonstration camera (a larger view of Fig. 3(a)). Goal: what the success criterion requires, in plain words.**",
        "chinese": "Figure S1: **The eight tasks and their rebuilt worlds. Demonstration: the single demonstration on the source robot xTrainer, with the demonstrated object motion drawn as arrows. Rebuilt world: the interactive world rebuilt from that demonstration, rendered from the demonstration camera (a larger view of Fig. 3(a)). Goal: what the success criterion requires, in plain words.**",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "A1",
    "titleEn": "Appendix A Tasks and rebuilt worlds",
    "titleZh": "附录A 任务与重建世界",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b126",
        "sectionId": "A1",
        "kind": "heading",
        "english": "Appendix A Tasks and rebuilt worlds",
        "chinese": "附录A 任务与重建世界",
        "evidenceKeys": []
      },
      {
        "id": "reset-b127",
        "sectionId": "A1",
        "kind": "paragraph",
        "english": "Each of the eight tasks is demonstrated once on the source robot xTrainer (Sec. 4.1). Fig. S1 shows each demonstration together with the world rebuilt from it (Sec. 3.3) and the goal that the success criterion reads from the demonstrated final state. Every criterion also requires the objects to be released and still at the end of the episode.",
        "chinese": "八项任务均只在源机器人xTrainer上示范一次（第4.1节）。 图S1展示每次示范、据此重建的世界（第3.3节），以及成功条件从示范末态读取的目标。 所有条件还要求物体在回合结束时已经释放并静止。",
        "evidenceKeys": []
      },
      {
        "id": "reset-fig-s1",
        "sectionId": "A1",
        "kind": "figure-caption",
        "english": "Figure S1: The eight tasks and their rebuilt worlds. Demonstration: the single demonstration on the source robot xTrainer, with the demonstrated object motion drawn as arrows. Rebuilt world: the interactive world rebuilt from that demonstration, rendered from the demonstration camera (a larger view of Fig. 3(a)). Goal: what the success criterion requires, in plain words.",
        "chinese": "图S1：八项任务与重建世界。示范：源机器人xTrainer的一次示范，箭头表示示范中的物体运动。重建世界：根据示范重建的可交互世界，从示范相机视角渲染，是图3(a)的放大视图。目标：以普通语言说明成功条件要求。",
        "imageSrc": "/papers/reset/fig-s1.png",
        "imageAlt": "图S1：八项任务与重建世界。示范：源机器人xTrainer的一次示范，箭头表示示范中的物体运动。重建世界：根据示范重建的可交互世界，从示范相机视角渲染，是图3(a)的放大视图。目标：以普通语言说明成功条件要求。",
        "evidenceKeys": [
          "fig-s1"
        ]
      }
    ]
  },
  {
    "id": "A2",
    "titleEn": "Appendix B Examine examples",
    "titleZh": "附录B 核验示例",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b128",
        "sectionId": "A2",
        "kind": "heading",
        "english": "Appendix B Examine examples",
        "chinese": "附录B 核验示例",
        "evidenceKeys": []
      },
      {
        "id": "reset-b129",
        "sectionId": "A2",
        "kind": "paragraph",
        "english": "Examine (Sec. 3.4) checks a rebuilt world against the demonstration through two channels. Figs. S2 and S3 show both channels on the Apple task, in the correct world and in worlds with one of the geometric defects injected in Sec. 4.3: the table $2\\,\\mathrm{cm}$ too low, and all objects scaled by $\\times 1.2$.",
        "chinese": "Examine通过两个通道对照示范检查重建世界（第3.4节）。 图S2和S3展示Apple任务在正确世界以及第4.3节注入几何缺陷的世界中的两通道结果：桌面低2厘米，或全部物体放大到1.2倍。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b130",
        "sectionId": "A2",
        "kind": "figure-caption",
        "english": "Figure S2: **The dynamic channel of Examine on the Apple task. All four images show the same moment of the demonstration, shortly after the apple is lifted. (b)–(d) replay the recorded joint and gripper commands open-loop in three rebuilt worlds; the apple is never attached to the gripper, so it moves only through contact. (b) The apple is held in the gripper, as in the demonstration. (c) The gripper is empty and the apple lies in the bowl. (d) The gripper is empty and the apple is still on the table.**\n\nFigure S3: **The visual channel of Examine on the Apple task. Each rebuilt world is rendered at the recorded joint angles of the first frame, before contact (render shown lightened and cropped to the objects). Blue: the demonstration masks of the apple and the bowl. Orange: outlines of the same two objects rendered in the rebuilt world. The channel measures the silhouette IoU of each object against its demonstration mask. In (b), both rendered outlines are larger than in (a).**",
        "chinese": "图S2：**Apple任务中的Examine动态通道。 四张图是示范的同一时刻，即苹果刚被举起后。 (b)–(d)在三个重建世界中开环回放记录的关节与夹爪命令；苹果未绑定到夹爪，只能通过接触运动。 (b)苹果像示范中一样被夹爪握住。 (c)夹爪为空，苹果在碗里。 (d)夹爪为空，苹果仍在桌上。** 图S3：**Apple任务中的Examine视觉通道。 各重建世界在接触前、首帧记录关节角下渲染；渲染图调亮并裁切到物体区域。 蓝色为示范中苹果和碗的掩码；橙色为重建世界渲染的对应物体轮廓。 该通道计算各物体轮廓与示范掩码的交并比。 (b)中两个渲染轮廓都比(a)大。**",
        "evidenceKeys": [
          "fig-s2-s3"
        ],
        "imageSrc": "/papers/reset/fig-s2-s3.png",
        "imageAlt": "图S2：**Apple任务中的Examine动态通道。 四张图是示范的同一时刻，即苹果刚被举起后。 (b)–(d)在三个重建世界中开环回放记录的关节与夹爪命令；苹果未绑定到夹爪，只能通过接触运动。 (b)苹果像示范中一样被夹爪握住。 (c)夹爪为空，苹果在碗里。 (d)夹爪为空，苹果仍在桌上。** 图S3：**Apple任务中的Examine视觉通道。 各重建世界在接触前、首帧记录关节角下渲染；渲染图调亮并裁切到物体区域。 蓝色为示范中苹果和碗的掩码；橙色为重建世界渲染的对应物体轮廓。 该通道计算各物体轮廓与示范掩码的交并比。 (b)中两个渲染轮廓都比(a)大。**"
      }
    ]
  },
  {
    "id": "A3",
    "titleEn": "Appendix C One round of Self-improve",
    "titleZh": "附录C 一轮自我改进",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b131",
        "sectionId": "A3",
        "kind": "heading",
        "english": "Appendix C One round of Self-improve",
        "chinese": "附录C 一轮自我改进",
        "evidenceKeys": []
      },
      {
        "id": "reset-b132",
        "sectionId": "A3",
        "kind": "paragraph",
        "english": "In each round, Self-improve (Sec. 3.5) runs the program on diagnostic layouts, reads the status and failure reason of every node, and revises the code. Fig. S4 follows one such revision on the Apple task on the source robot xTrainer, from a failed practice episode of the round-0 program to the program after the round-1 revision.",
        "chinese": "每轮Self-improve在诊断布局运行程序，读取各节点状态与失败原因，再修改代码（第3.5节）。 图S4跟踪源机器人xTrainer的Apple任务中的一次修改：从第0轮程序失败的练习回合，到第1轮修改后的程序。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b133",
        "sectionId": "A3",
        "kind": "figure-caption",
        "english": "Figure S4: **One round of Self-improve on the Apple task. (a) A practice episode of the round-0 program in the rebuilt world: the apple is held beside the bowl. (b) The failure record of that episode. (c) The revision the coding agent made in round 1 (lines shortened with an ellipsis): the single move of the arm to height h becomes a loop over decreasing heights. (d) A practice episode of the revised program: the apple is in the bowl.**",
        "chinese": "图S4：**Apple任务中的一轮自我改进。 (a)重建世界中第0轮程序的一个练习回合：苹果被握在碗边。 (b)该回合的失败记录。 (c)编码智能体在第1轮的修改（代码行以省略号缩短）：原先一次移动机械臂到高度h，变成逐步降低高度的循环。 (d)修改程序后的练习回合：苹果已进入碗中。**",
        "evidenceKeys": [
          "fig-s4"
        ],
        "imageSrc": "/papers/reset/fig-s4.png",
        "imageAlt": "图S4：**Apple任务中的一轮自我改进。 (a)重建世界中第0轮程序的一个练习回合：苹果被握在碗边。 (b)该回合的失败记录。 (c)编码智能体在第1轮的修改（代码行以省略号缩短）：原先一次移动机械臂到高度h，变成逐步降低高度的循环。 (d)修改程序后的练习回合：苹果已进入碗中。**"
      }
    ]
  },
  {
    "id": "A4",
    "titleEn": "Appendix D Simulation execution on four robots",
    "titleZh": "附录D 四种机器人的仿真执行",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b134",
        "sectionId": "A4",
        "kind": "heading",
        "english": "Appendix D Simulation execution on four robots",
        "chinese": "附录D 四种机器人的仿真执行",
        "evidenceKeys": []
      },
      {
        "id": "reset-b135",
        "sectionId": "A4",
        "kind": "paragraph",
        "english": "In Transfer (Sec. 3.6), each target robot practices in the same rebuilt worlds with the same criteria, without a demonstration of its own. Fig. S5 shows one key frame of the final program of each of the four robots on each of the eight tasks. Success rates are reported in Tab. 5.",
        "chinese": "在Transfer阶段（第3.6节），每个目标机器人用相同条件在同一重建世界练习，不需要自己的示范。 图S5展示四种机器人最终程序在八项任务上的各一个关键帧。 成功率见表5。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b136",
        "sectionId": "A4",
        "kind": "figure-caption",
        "english": "Figure S5: **Simulation execution, four robots on eight tasks. One key frame of each robot’s final program in the rebuilt world of each task; the inset at the top right shows the robot’s own camera view. Dual-arm Franka, ARX LIFT2, and Unitree G1 received no demonstration.**",
        "chinese": "图S5：**四种机器人在八项任务中的仿真执行。 展示各机器人最终程序在每项重建任务中的一个关键帧，右上角小图是该机器人自身相机视角。 双臂Franka、ARX LIFT2和Unitree G1均未获得示范。**",
        "evidenceKeys": [
          "fig-s5"
        ],
        "imageSrc": "/papers/reset/fig-s5.png",
        "imageAlt": "图S5：**四种机器人在八项任务中的仿真执行。 展示各机器人最终程序在每项重建任务中的一个关键帧，右上角小图是该机器人自身相机视角。 双臂Franka、ARX LIFT2和Unitree G1均未获得示范。**"
      }
    ]
  },
  {
    "id": "A5",
    "titleEn": "Appendix E Real-robot execution",
    "titleZh": "附录E 真机执行",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b137",
        "sectionId": "A5",
        "kind": "heading",
        "english": "Appendix E Real-robot execution",
        "chinese": "附录E 真机执行",
        "evidenceKeys": []
      },
      {
        "id": "reset-b138",
        "sectionId": "A5",
        "kind": "paragraph",
        "english": "The final programs run on the real robots as ordinary code, with no code edits, no human intervention, and no LLM call (Sec. 3.6). Figs. S6b–S6d show, for each robot and task, three frames of one trial: the start, a key moment, and the final state. xTrainer, Dual-arm Franka, and ARX LIFT2 ran all eight tasks on the real robot, and Unitree G1 ran four of them (Apple, Cubes, Stack Cups, and Mug-Box), so Fig. S6d has two rows. Fig. S7 shows one program of Dual-arm Franka run from three different object layouts on each of three tasks.",
        "chinese": "最终程序作为普通代码在真机运行，不修改代码、无人介入、无LLM调用（第3.6节）。 图S6b–S6d按机器人与任务展示一次试验的三帧：开始、关键时刻、终态。 xTrainer、双臂Franka、ARX LIFT2在真机运行全部八项任务，G1运行Apple、Cubes、Stack Cups、Mug-Box四项，因此图S6d只有两行。 图S7展示双臂Franka在三项任务中，每项同一程序从三种不同物体布局执行。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b139",
        "sectionId": "A5",
        "kind": "figure-caption",
        "english": "Figure S6a: **Real-robot execution on xTrainer (source robot). Start, key moment, and final state of one trial per task.**\n\nFigure S6b: **Real-robot execution on Dual-arm Franka (no demonstration). Start, key moment, and final state of one trial per task.**",
        "chinese": "图S6a：**源机器人xTrainer的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。** 图S6b：**未获得示范的双臂Franka的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。**",
        "evidenceKeys": [
          "fig-s6a-s6b"
        ],
        "imageSrc": "/papers/reset/fig-s6a-s6b.png",
        "imageAlt": "图S6a：**源机器人xTrainer的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。** 图S6b：**未获得示范的双臂Franka的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。**"
      },
      {
        "id": "reset-b140",
        "sectionId": "A5",
        "kind": "figure-caption",
        "english": "Figure S6c: **Real-robot execution on ARX LIFT2 (no demonstration). Start, key moment, and final state of one trial per task.**\n\nFigure S6d: **Real-robot execution on Unitree G1 (no demonstration). The four tasks it ran on the real robot; start, key moment, and final state of one trial per task.**",
        "chinese": "图S6c：**未获得示范的ARX LIFT2的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。** 图S6d：**未获得示范的Unitree G1的真机执行。 展示其在真机运行的四项任务，每项含一次试验的开始、关键时刻和最终状态。**",
        "evidenceKeys": [
          "fig-s6c-s6d"
        ],
        "imageSrc": "/papers/reset/fig-s6c-s6d.png",
        "imageAlt": "图S6c：**未获得示范的ARX LIFT2的真机执行。 每任务展示一次试验的开始、关键时刻和最终状态。** 图S6d：**未获得示范的Unitree G1的真机执行。 展示其在真机运行的四项任务，每项含一次试验的开始、关键时刻和最终状态。**"
      },
      {
        "id": "reset-b141",
        "sectionId": "A5",
        "kind": "figure-caption",
        "english": "Figure S7: **Same program, different object layouts. Dual-arm Franka on the real robot runs one program per task from three different object layouts, placed by hand; start and final frame of each trial.**",
        "chinese": "图S7：**同一程序，不同物体布局。 双臂Franka在真机上对每项任务使用同一个程序，从人工摆放的三种不同物体布局开始；展示每次试验的首帧与末帧。**",
        "evidenceKeys": [
          "fig-s7"
        ],
        "imageSrc": "/papers/reset/fig-s7.png",
        "imageAlt": "图S7：**同一程序，不同物体布局。 双臂Franka在真机上对每项任务使用同一个程序，从人工摆放的三种不同物体布局开始；展示每次试验的首帧与末帧。**"
      }
    ]
  },
  {
    "id": "A6",
    "titleEn": "Appendix F Protocol and baselines",
    "titleZh": "附录F 协议与基线",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b142",
        "sectionId": "A6",
        "kind": "heading",
        "english": "Appendix F Protocol and baselines",
        "chinese": "附录F 协议与基线",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "A6.SS0.SSS0.Px1",
    "titleEn": "Real-robot protocol.",
    "titleZh": "真机协议",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b143",
        "sectionId": "A6.SS0.SSS0.Px1",
        "kind": "heading",
        "english": "Real-robot protocol.",
        "chinese": "真机协议",
        "evidenceKeys": []
      },
      {
        "id": "reset-b144",
        "sectionId": "A6.SS0.SSS0.Px1",
        "kind": "paragraph",
        "english": "The final programs are frozen after practice in simulation and run on the real robots as ordinary code, with no code edits, no human intervention, and no LLM call at run time (Sec. 3.6). Each task is run for 10 trials, with the objects placed by hand at varied positions. xTrainer, Dual-arm Franka, and ARX LIFT2 run all 8 tasks; Unitree G1 runs 4 of them (Apple, Cubes, Stack Cups, and Mug-Box). Dual-arm Franka, ARX LIFT2, and Unitree G1 received no demonstration. Results per task and robot are in Tab. 5; examples are shown in Fig. 3(b), in Figs. S6b–S6d and S7, and in the video.",
        "chinese": "最终程序在仿真练习后冻结，以普通代码在真机运行，不修改代码、无人工介入、运行时无LLM调用（第3.6节）。 每项任务运行10次，由人把物体摆在不同位置。 xTrainer、双臂Franka和ARX LIFT2运行全部8项任务；G1运行Apple、Cubes、Stack Cups、Mug-Box四项。 双臂Franka、ARX LIFT2和G1均未获得示范。 各任务各机器人结果见表5；示例见图3(b)、图S6b–S6d、S7以及视频。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "A6.SS0.SSS0.Px2",
    "titleEn": "Baselines.",
    "titleZh": "基线",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b145",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "heading",
        "english": "Baselines.",
        "chinese": "基线",
        "evidenceKeys": []
      },
      {
        "id": "reset-b146",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "All baselines are evaluated in simulation on the source robot xTrainer, on the same 50 unseen test layouts per task (TEST 0–49) as RESET (Tab. 1).",
        "chinese": "所有基线均在源机器人xTrainer的仿真中评测，使用与RESET相同的每任务50个未见测试布局（TEST 0–49），见表1。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b147",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "Open-loop Demo Replay replays the demonstration.",
        "chinese": "Open-loop Demo Replay直接回放示范。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b148",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "Zero-shot Code takes 3 independent samples per task, with the same interfaces and contact priors as RESET; Tab. 1 reports the mean and the best of the three.",
        "chinese": "Zero-shot Code每任务独立采样3次，使用与RESET相同的接口和接触先验；表1报告三者均值与最佳值。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b149",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "$\\pi_{0.5}$ is fine-tuned for 6,000 steps on 100 RESET trajectories from disjoint layouts, one model per task.",
        "chinese": "$\\pi_{0.5}$ 每任务一个模型，在不重叠布局上的100条RESET轨迹上微调6000步。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b150",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "Diffusion Policy is trained from scratch on the same trajectories, one model per task.",
        "chinese": "Diffusion Policy每任务一个模型，使用同样轨迹从零训练。",
        "evidenceKeys": []
      },
      {
        "id": "reset-b151",
        "sectionId": "A6.SS0.SSS0.Px2",
        "kind": "paragraph",
        "english": "Both policies use their default settings.",
        "chinese": "两种策略均使用默认设置。",
        "evidenceKeys": []
      }
    ]
  },
  {
    "id": "A7",
    "titleEn": "Appendix G Supplementary video",
    "titleZh": "附录G 补充视频",
    "collapsedByDefault": false,
    "blocks": [
      {
        "id": "reset-b152",
        "sectionId": "A7",
        "kind": "heading",
        "english": "Appendix G Supplementary video",
        "chinese": "附录G 补充视频",
        "evidenceKeys": []
      },
      {
        "id": "reset-b153",
        "sectionId": "A7",
        "kind": "paragraph",
        "english": "The video on the project page presents, in order, the problem (why self-improving robot code needs a world to practice in), the idea (what one real demonstration provides), the method (the five steps of RESET: Rebuild, Examine, Self-improve, Execute, and Transfer), and the simulation results. It then shows simulation rollouts of all four robots on all eight tasks and real-robot rollouts of the final programs on the four robots. Rollouts are sped up.",
        "chinese": "项目页视频依次介绍问题（自改进机器人代码为何需要练习世界）、想法（一次真实示范提供什么）、方法（RESET的重建、核验、自我改进、执行、迁移五步）以及仿真结果。 随后展示四种机器人在八项任务上的仿真轨迹，以及四种机器人最终程序的真机轨迹。 轨迹播放经过加速。",
        "evidenceKeys": []
      }
    ]
  }
];
