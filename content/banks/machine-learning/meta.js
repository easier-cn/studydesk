/* 课程位示例：机器学习基础（待接入）。 */
window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS["machine-learning"] = {
  id: "machine-learning",
  majorId: "artificial-intelligence",
  name: "机器学习基础",
  short: "ML",
  edition: "待接入",
  color: "#7A4EAB",
  pending: true,
  intro: "课程位已预留。贡献者可通过题库导入插件把题目文档转换成本课程的题库。",
  files: [],
  types: [
    { key: "choice", name: "单项选择题", badge: "选", kind: "choice", hint: "四个选项选一个最佳答案" },
    { key: "tf", name: "判断题", badge: "判", kind: "tf", hint: "判断说法是否正确" },
    { key: "calc", name: "计算题", badge: "算", kind: "calc", hint: "只填最终结果" },
    { key: "essay", name: "简答题", badge: "答", kind: "essay", hint: "交卷后对照参考答案自评" }
  ],
  bank: function () {
    return window.QB_MACHINE_LEARNING || {};
  }
};
