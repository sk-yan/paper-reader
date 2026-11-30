# 翻译与来源说明

依据 https://arxiv.org/abs/2611.30101v1 的完整HTML与PDF。正文、表格、图注及可用附录均已收录；参考文献保留原始书目信息并单独标注。表格按原始rowspan/colspan恢复，避免错列；原式保留LaTeX。原文及改编遵循CC BY-NC-SA 4.0；不得将相关材料改授代码仓库宽松许可。中文是直接依原文完成的翻译；导师解释在右侧原创报告，未混入原文译段。

原文§4.3指向Appendix C，但所核验14页PDF和HTML均不含该附录；保留引用，不补造缺失内容。Eq.1合并HTML拆开的等号单元恢复完整公式。

术语约定：episode为单次完整任务回合；harness为包围模型的执行框架；handover为交还控制；resumption为策略继续执行；live clock为实时钟；paused clock为暂停时钟；event/decoy/null分别是真实变化/假动作/无变化seed；visible twin为可见孪生；commit check为提交前检查。原有模型名、任务代码和工具函数名保留，避免误认成新的方法。Markdown重排保留数值及加粗，原表颜色和第二名下划线请对照官方PDF。
