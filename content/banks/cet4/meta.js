/* 大学英语四级（CET-4）历年真题题库（不含听力）。 */
var CET4_MATCH_NORM = function (s) {
  return String(s == null ? "" : s).toLowerCase().replace(/[^a-z]/g, "");
};

window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS.cet4 = {
  id: "cet4",
  majorId: "college-english",
  majorIds: [
    "software-engineering",
    "computer-science",
    "artificial-intelligence",
    "data-science",
    "cyber-security",
    "college-english"
  ],
  name: "英语四级真题",
  short: "四级",
  edition: "2024年12月—2025年12月 · 7 套真题（不含听力）",
  color: "#2F5D8A",
  intro: "收录 2024 年 12 月至 2025 年 12 月共 7 套大学英语四级考试真题，含写作、选词填空、信息匹配、仔细阅读与翻译；听力暂未加入。答案以真题卷末 KEYS 为准；信息匹配按整套合并为一道题，答题时按 36–45 顺序填写 10 个段落字母。",
  files: [
    "banks/cet4/writing.js",
    "banks/cet4/cloze.js",
    "banks/cet4/matching.js",
    "banks/cet4/reading.js",
    "banks/cet4/translation.js"
  ],
  types: [
    { key: "writing", name: "写作", badge: "写", kind: "essay", groupSize: 1, hint: "先自己写，交卷后对照参考范文与要点自评" },
    { key: "cloze", name: "选词填空", badge: "词", kind: "fill", groupSize: 10, hint: "从词库中选词填入空格；答案可填单词或选项字母" },
    { key: "matching", name: "信息匹配", badge: "配", kind: "fill", groupSize: 1, hint: "每题为一整套信息匹配（36–45），按顺序填写 10 个段落字母", norm: CET4_MATCH_NORM },
    { key: "reading", name: "仔细阅读", badge: "读", kind: "choice", groupSize: 10, hint: "阅读短文，选择最佳答案" },
    { key: "translation", name: "翻译", badge: "译", kind: "essay", groupSize: 1, hint: "先自己翻译，交卷后对照参考译文与要点自评" }
  ],
  bank: function () {
    return window.QB_CET4 || {};
  }
};
