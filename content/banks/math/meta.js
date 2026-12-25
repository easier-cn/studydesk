/* 数学分析：工科数学分析（一）题库（旧版工科数分刷题 App 转换）
   9 套期末真题 + 3 套模拟卷，共 179 题，按学习台题库格式接入；
  公式沿用原文的 $...$ 写法，PC 与 Android 由离线 KaTeX 渲染。 */
var MATH_JUDGE = (function () {
  function grabGroup(s, i) {
    if (s[i] !== "{") return [s[i] == null ? "" : s[i], i + 1];
    var d = 0, j = i;
    for (; j < s.length; j++) {
      if (s[j] === "{") d++;
      else if (s[j] === "}") { d--; if (d === 0) return [s.slice(i + 1, j), j + 1]; }
    }
    return [s.slice(i + 1), s.length];
  }
  function stripOuterParen(s) {
    s = String(s).trim();
    var guard = 0;
    while (s.length > 2 && s[0] === "(" && s[s.length - 1] === ")" && guard++ < 20) {
      var d = 0, ok = true;
      for (var k = 0; k < s.length - 1; k++) {
        if (s[k] === "(") d++;
        else if (s[k] === ")") { d--; if (d === 0) { ok = false; break; } }
      }
      if (!ok) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  }
  function simplifyTex(t) {
    var out = "", i = 0, guard = 0, g, j;
    while (i < t.length && guard++ < 20000) {
      if (t.substr(i, 5) === "\\frac") {
        g = grabGroup(t, i + 5); var a = g[0]; j = g[1];
        g = grabGroup(t, j); var b = g[0]; j = g[1];
        out += stripOuterParen(a) + "/" + stripOuterParen(b); i = j; continue;
      }
      if (t.substr(i, 5) === "\\sqrt") {
        g = grabGroup(t, i + 5);
        out += "sqrt(" + g[0] + ")"; i = g[1]; continue;
      }
      out += t[i]; i++;
    }
    return out;
  }
  function canon(s) {
    var t = String(s == null ? "" : s);
    t = t.replace(/\$/g, "");
    t = t.replace(/[\uFF01-\uFF5E]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); });
    t = t.replace(/\u3000/g, " ");
    t = t.replace(/[−–—﹣－]/g, "-");
    t = t.replace(/[×·⋅∙]/g, "*");
    t = t.replace(/÷/g, "/");
    t = t.replace(/√/g, "sqrt");
    t = t.replace(/π/g, "pi");
    t = t.replace(/\\dfrac|\\tfrac/g, "\\frac");
    t = t.replace(/\\(?:left|right|!|,|;|:|quad|qquad|displaystyle|limits|mathrm|text)/g, " ");
    t = simplifyTex(t);
    t = t.replace(/\\([a-zA-Z]+)/g, "$1");
    t = t.replace(/\^\{/g, "^").replace(/_\{/g, "_");
    t = t.replace(/[{}]/g, "");
    t = t.replace(/\s+/g, "");
    return t.toLowerCase();
  }
  function looseKey(s) { return canon(s).replace(/[()[\]*\/^_,;.'"`]/g, ""); }
  function judge(item, ua, api) {
    var u = canon(ua);
    if (!u) return false;
    var cands = item.a || [];
    for (var i = 0; i < cands.length; i++) if (cands[i] && canon(cands[i]) === u) return true;
    var ul = looseKey(ua);
    if (ul) {
      for (var j = 0; j < cands.length; j++) {
        var cl = looseKey(cands[j]);
        if (cl && cl === ul) return true;
      }
    }
    var un = api.asNumber(ua);
    if (un !== null) {
      for (var k = 0; k < cands.length; k++) {
        var cn = api.asNumber(cands[k]);
        if (cn !== null && Math.abs(cn - un) < 1e-9) return true;
      }
    }
    return false;
  }
  return judge;
})();

window.STUDY_BANKS = window.STUDY_BANKS || {};

window.STUDY_BANKS.math = {
  id: "math",
  majorId: "software-engineering",
  name: "数学分析",
  short: "数分",
  edition: "工科数学分析（一）· 9 套真题 + 3 套模拟",
  color: "#8A5A2B",
  intro: "9 套期末真题 + 3 套模拟卷，共 179 题：填空 61、计算 46、证明 32、综合解答 34、应用 6。公式由离线 KaTeX 渲染。",
  files: [
  "banks/math/fill.js",
  "banks/math/calc.js",
  "banks/math/proof.js",
  "banks/math/solve.js",
  "banks/math/app.js"
],
  types: [
  {
    "key": "fill",
    "name": "填空题",
    "badge": "填",
    "kind": "fill",
    "hint": "填写最终结果或结论，交卷后看答案与解析",
    "judge": MATH_JUDGE
  },
  {
    "key": "calc",
    "name": "计算题",
    "badge": "算",
    "kind": "calc",
    "hint": "只填最终结果，交卷后看步骤与答案",
    "judge": MATH_JUDGE
  },
  {
    "key": "proof",
    "name": "证明题",
    "badge": "证",
    "kind": "essay",
    "hint": "写证明思路，交卷后对照参考答案自评"
  },
  {
    "key": "solve",
    "name": "综合解答题",
    "badge": "解",
    "kind": "essay",
    "hint": "写关键步骤或结论，交卷后对照参考答案自评"
  },
  {
    "key": "app",
    "name": "应用题",
    "badge": "用",
    "kind": "calc",
    "hint": "只填最终结果，交卷后看应用步骤",
    "judge": MATH_JUDGE
  }
],
  bank: function () {
    return window.QB_MATH || {};
  }
};
