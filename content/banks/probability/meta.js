/* 课程位示例：概率论与数理统计（待接入）。 */
window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS.probability = {
  id: "probability",
  majorId: "data-science",
  name: "概率论与数理统计",
  short: "概率统计",
  edition: "待接入",
  color: "#B0602B",
  pending: true,
  intro: "课程位已预留。贡献者可通过题库导入插件把题目文档转换成本课程的题库。",
  files: [],
  types: [
    { key: "blank", name: "填空题", badge: "填", kind: "fill", hint: "每题一个空，答案在交卷后给出" },
    { key: "choice", name: "单项选择题", badge: "选", kind: "choice", hint: "四个选项选一个最佳答案" },
    { key: "tf", name: "判断题", badge: "判", kind: "tf", hint: "判断说法是否正确" },
    { key: "calc", name: "计算题", badge: "算", kind: "calc", hint: "只填最终结果" }
  ],
  bank: function () {
    return window.QB_PROBABILITY || {};
  }
};
