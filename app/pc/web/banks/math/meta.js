/* 数学分析：预留科目位。
   接入步骤：
   1) 在 banks/math/ 下放题库文件（同 focs 的格式：window.QB_MATH.<typeKey> = [ ... ]）；
   2) 在本文件的 files 数组里按顺序列上这些文件；
   3) 删掉 pending: true 这一行（或改成 false），保存重启即可，界面会自动出现入口。
   题型可以自己加：types 里新增一项，key 与题库文件的 window.QB_MATH.<key> 对应即可。 */
window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS.math = {
  id: "math",
  majorId: "software-engineering",
  name: "数学分析",
  short: "数分",
  edition: "待接入",
  color: "#8A5A2B",
  pending: true,
  intro: "科目位已预留：题库文件接入后，这个入口会像计概一样支持分组刷题、交卷看答案、重做与进度统计。",
  files: [],
  types: [
    { key: "judge", name: "判断题", badge: "判", kind: "tf", hint: "判断命题真假，交卷后看反例或证明思路" },
    { key: "calc", name: "计算题", badge: "算", kind: "calc", hint: "极限、导数、积分只填最终结果" },
    { key: "proof", name: "证明题", badge: "证", kind: "essay", hint: "写证明思路，交卷后对照参考答案自评" }
  ],
  bank: function () {
    return window.QB_MATH || {};
  }
};
