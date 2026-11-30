# RESET 翻译、图片与来源说明

- 原文：Zheng Sun、Zhuo Li、Zhihao Li、Hengyi Sim、Ge Wang、Ziyue Zhu、Mingkai Jia、Fei Chen，RESET: One Demonstration, One Verified World, Self-Improved Skills Across Embodiments，arXiv:2611.31894v1。
- 固定版本：https://arxiv.org/abs/2611.31894v1 。许可：https://creativecommons.org/licenses/by/4.0/ 。本页中文为独立翻译，导师报告为原创分析。
- 逐段阅读并翻译正文、附录A–G、图注和表格。26项参考文献保留原文书目信息，不伪称中文全文翻译。原英文块ID保留；数学与数据不变。
- 逐句映射在翻译过程中按语义建立，允许一对多/多对一；表格按标题、表头、数据行对齐。外部alignment.json由主代理并入全局注册表后才算网站交互完成。
- HTML漏提取图S1，已从PDF第11页补回完整图及图注。主图1–4、S1–S5、S6a–d、S7均包含全部面板；原文合并图注对应的S2/S3、S6a/S6b、S6c/S6d在网页中以完整合图呈现。图片为PDF 3倍分辨率裁切，保留原图内容，没有重画、换数或重新排列面板。
- 表3、表6多层表头改为单层可访问列名；表4、表5的跨行单元格在每行明确补出任务名/机器人名，修正HTML提取后的移列。数字按原论文核对。
- 附录B的HTML把S2/S3写为S3/S3，按PDF第11页修复英文与中文引用。附录E和F原文引用范围从S6b起，但实际图含S6a；正文译文保留原引用，所有四种机器人图均已展示。
- frozen criterion译为“冻结/固定的成功条件”；read-only scorer译为“只读评分器”；hold-out adoption译为“保留集准入”，与最终封存盲测分开；embodiment译为“机器人形态”；world fidelity译为“世界保真度”。
- 容易误读的边界：一次示范是每个任务一次，并非八任务共一次；目标零示范不等于零适配；条件需要人工确认；部署零LLM调用不等于感知模块不用神经网络；97%是源机器人仿真平均，80%为223/280真机汇总且G1仅测四任务。
- 全文没有编号公式或算法；报告中为解释关系而写出的集合、条件式与伪代码均明确是教学重述，不冒充作者未提供的公式。
