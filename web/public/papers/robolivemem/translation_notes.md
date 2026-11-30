# 翻译与来源说明

依据 https://arxiv.org/abs/2611.30047v1 的完整HTML与PDF。正文、表格、图注及可用附录均已收录；参考文献保留原始书目信息并单独标注。表格按原始rowspan/colspan恢复，避免错列；原式保留LaTeX。原文及改编遵循CC BY-NC-SA 4.0；不得将相关材料改授代码仓库宽松许可。中文是直接依原文完成的翻译；导师解释在右侧原创报告，未混入原文译段。

图1在HTML缺图，从PDF第1页区域(59,245,557,409)按216dpi裁切，未改动图中数据；图注单独保留。§5.2原文重复写Tables 3 and 3，译文保留；§5.1关于check模型数与Table5不完全一致，以表中完整数值呈现。Table5、10不同统计项集合不同，不跨分母相减。

术语约定：episode为单次完整任务回合；harness为包围模型的执行框架；handover为交还控制；resumption为策略继续执行；live clock为实时钟；paused clock为暂停时钟；event/decoy/null分别是真实变化/假动作/无变化seed；visible twin为可见孪生；commit check为提交前检查。原有模型名、任务代码和工具函数名保留，避免误认成新的方法。Markdown重排保留数值及加粗，原表颜色和第二名下划线请对照官方PDF。
