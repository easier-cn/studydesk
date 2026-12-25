/* 科目注册：计算机科学概论（华南理工 全英期末题型，七章）
   新增科目时照抄本文件改 id / name / types / files 即可，界面会自动出现入口。 */
window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS.focs = {
  id: "focs",
  majorId: "software-engineering",
  name: "计算机科学概论",
  short: "计概",
  edition: "七章 · 全英期末题型",
  color: "#2E5A4E",
  intro: "按全景图、信息层、硬件层、程序设计层、操作系统层、应用层、通讯层七层铺开，题型对齐全英期末 A 卷：一格一空的填空、四选一、判断、只填结果的计算、配参考答案的简答；只考概念、原理与辨析，不考人名、年代、机型或语言名称。",
  files: [
    "banks/focs/blank.js",
    "banks/focs/choice.js",
    "banks/focs/tf.js",
    "banks/focs/calc.js",
    "banks/focs/essay.js"
  ],
  types: [
    { key: "blank", name: "填空题", badge: "填", kind: "fill", hint: "每题一个空，填英文术语或数字，答案在交卷后给出" },
    { key: "choice", name: "单项选择题", badge: "选", kind: "choice", hint: "四个选项选一个最佳答案，可用按键 A–D 或 1–4" },
    { key: "tf", name: "判断题", badge: "判", kind: "tf", hint: "判断说法是否正确，可用按键 T / F" },
    { key: "calc", name: "计算题", badge: "算", kind: "calc", hint: "只填最终结果，进制与补码的推导步骤写在解析里" },
    { key: "essay", name: "简答题", badge: "答", kind: "essay", hint: "先写要点，交卷后对照参考答案自评掌握程度" }
  ],
  bank: function () {
    return window.QB_FOCS || {};
  }
};
