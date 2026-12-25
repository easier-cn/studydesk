/* StudyCore —— 学习台题库引擎（PC 版与后续科目共用）
   职责：科目/题型注册、分组、判分、进度存储与统计。界面逻辑全部在 ui.js。
   设计原则：新增科目只需注册一份元信息 + 题库数组，不改引擎、不改界面。 */
(function (root) {
  var DEFAULT_GROUP = 10;
  var STORE_KEY = "studydesk.progress.v1";

  var subjects = [];
  var byId = {};
  var majors = [];
  var majorById = {};

  /* ---------------- 专业 ---------------- */
  function setMajors(list) {
    majors = [];
    majorById = {};
    var incoming = Array.isArray(list) ? list : [];
    for (var i = 0; i < incoming.length; i++) {
      var m = incoming[i];
      if (!m || !m.id) continue;
      var spec = {
        id: m.id,
        name: m.name || m.id,
        intro: m.intro || "",
        courses: Array.isArray(m.courses) ? m.courses.slice() : []
      };
      majors.push(spec);
      majorById[spec.id] = spec;
    }
  }
  function listMajors() { return majors.slice(); }
  function getMajor(id) { return majorById[id] || null; }
  function subjectsOfMajor(majorId) {
    var out = [];
    var major = majorById[majorId];
    var courses = major && Array.isArray(major.courses) ? major.courses : [];
    for (var i = 0; i < courses.length; i++) {
      var subject = byId[courses[i]];
      if (subject && subject.majorIds && subject.majorIds.indexOf(majorId) >= 0) out.push(subject);
    }
    return out;
  }

  /* ---------------- 注册 ---------------- */
  function register(spec) {
    if (!spec || !spec.id) throw new Error("科目缺少 id");
    if (byId[spec.id]) throw new Error("科目 id 重复：" + spec.id);
    var types = (spec.types || []).map(function (t, i) {
      if (!t || !t.key) throw new Error("科目 " + spec.id + " 的题型缺少 key");
      return {
        key: t.key,
        name: t.name || t.key,
        badge: t.badge || String(i + 1),
        hint: t.hint || "",
        kind: t.kind || "fill",           // fill | choice | tf | calc | essay
        groupSize: t.groupSize || DEFAULT_GROUP,
        judge: t.judge || null,           // 可选：自定义判定 (item, ua, api) => bool
        norm: t.norm || null              // 可选：自定义归一化 (s) => string
      };
    });
    var s = {
      id: spec.id,
      name: spec.name || spec.id,
      short: spec.short || spec.name || spec.id,
      edition: spec.edition || "",
      color: spec.color || "#2E5A4E",
      intro: spec.intro || "",
      majorId: spec.majorId || "",
      majorIds: Array.isArray(spec.majorIds) && spec.majorIds.length
        ? spec.majorIds.slice()
        : (spec.majorId ? [spec.majorId] : []),
      pending: !!spec.pending,
      note: spec.note || "",
      types: types,
      bankFn: typeof spec.bank === "function" ? spec.bank : function () { return spec.bank || {}; }
    };
    subjects.push(s);
    byId[s.id] = s;
    return s;
  }

  function list() { return subjects.slice(); }
  function get(id) { return byId[id] || null; }
  function typesOf(id) { var s = byId[id]; return s ? s.types : []; }
  function typeOf(id, key) {
    var ts = typesOf(id);
    for (var i = 0; i < ts.length; i++) if (ts[i].key === key) return ts[i];
    return null;
  }
  function bank(id, key) {
    var s = byId[id];
    if (!s) return [];
    var b = s.bankFn() || {};
    return b[key] || [];
  }
  function count(id, key) { return bank(id, key).length; }

  function groupCount(id, key) {
    var t = typeOf(id, key);
    var gs = t ? t.groupSize : DEFAULT_GROUP;
    return Math.ceil(bank(id, key).length / gs);
  }

  function groupItems(id, key, gi) {
    var t = typeOf(id, key);
    var gs = t ? t.groupSize : DEFAULT_GROUP;
    return bank(id, key).slice(gi * gs, gi * gs + gs);
  }

  function qid(id, key, gi, i) {
    var t = typeOf(id, key);
    var gs = t ? t.groupSize : DEFAULT_GROUP;
    return id + "." + key + ":" + (gi * gs + i);
  }

  /* ---------------- 判分 ---------------- */
  function norm(s, type) {
    if (type && type.norm) return type.norm(s);
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[\u3000]/g, " ")
      .replace(/[，。、；：！？“”‘’（）【】《》〈〉,.;:!?"'()\[\]{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function asNumber(s) {
    var t = String(s == null ? "" : s).replace(/[\s,]/g, "");
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
    var n = parseFloat(t);
    return isNaN(n) ? null : n;
  }

  function judge(id, key, item, ua) {
    var t = typeOf(id, key);
    if (!t) return false;
    if (t.kind === "essay") return null;
    if (t.judge) return !!t.judge(item, ua, { norm: function (s) { return norm(s, t); }, asNumber: asNumber });
    if (ua == null || String(ua).length === 0) return false;
    if (t.kind === "choice") return String(item.a) === String(ua);
    if (t.kind === "tf") return (String(ua) === "T") === !!item.a;

    var cands = item.a || [];
    var u = norm(ua, t);
    for (var i = 0; i < cands.length; i++) if (norm(cands[i], t) === u) return true;
    var un = asNumber(ua);
    if (un !== null) {
      for (var j = 0; j < cands.length; j++) {
        var cn = asNumber(cands[j]);
        if (cn !== null && Math.abs(cn - un) < 1e-9) return true;
      }
    }
    return false;
  }

  function answerText(id, key, item) {
    var t = typeOf(id, key);
    if (!t) return "";
    if (t.kind === "choice") return "ABCD".charAt(item.a) + "、" + item.o[item.a];
    if (t.kind === "tf") return item.a ? "正确（True）" : "错误（False）";
    if (t.kind === "essay") return "";
    return (item.a || [])[0] || "";
  }

  /* ---------------- 存储 ---------------- */
  function emptyState() { return { answers: {}, groups: {}, ui: {}, updated: 0 }; }

  function load() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORE_KEY);
      if (!raw) return emptyState();
      var s = JSON.parse(raw);
      if (!s || typeof s !== "object") return emptyState();
      s.answers = s.answers || {};
      s.groups = s.groups || {};
      s.ui = s.ui || {};
      return s;
    } catch (e) { return emptyState(); }
  }

  function save(state) {
    try {
      state.updated = Date.now();
      root.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {}
    return state;
  }

  function resetAll() {
    try { root.localStorage.removeItem(STORE_KEY); } catch (e) {}
    return emptyState();
  }

  function resetSubject(state, id) {
    var keys = Object.keys(state.answers);
    for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(id + ".") === 0) delete state.answers[keys[i]];
    keys = Object.keys(state.groups);
    for (var j = 0; j < keys.length; j++) if (keys[j].indexOf(id + "|") === 0) delete state.groups[keys[j]];
    save(state);
    return state;
  }

  function groupKey(id, key, gi) { return id + "|" + key + "|" + gi; }

  function resetGroup(state, id, key, gi) {
    var items = groupItems(id, key, gi);
    for (var i = 0; i < items.length; i++) delete state.answers[qid(id, key, gi, i)];
    delete state.groups[groupKey(id, key, gi)];
    save(state);
    return state;
  }

  function recordGroup(state, id, key, gi, score, total) {
    state.groups[groupKey(id, key, gi)] = { score: score, total: total, done: true, at: Date.now() };
    save(state);
  }

  /* ---------------- 统计 ---------------- */
  function typeStats(state, id, key) {
    var t = typeOf(id, key);
    var total = count(id, key);
    var gc = groupCount(id, key);
    var answered = 0, right = 0, marked = 0, mastered = 0, doneGroups = 0, scoreSum = 0;
    for (var gi = 0; gi < gc; gi++) {
      var g = state.groups[groupKey(id, key, gi)];
      if (g && g.done) { doneGroups++; scoreSum += g.score || 0; }
      var items = groupItems(id, key, gi);
      for (var i = 0; i < items.length; i++) {
        var rec = state.answers[qid(id, key, gi, i)];
        if (!rec) continue;
        answered++;
        if (t && t.kind === "essay") {
          if (rec.ok === true) { marked++; mastered++; }
          else if (rec.ok === false) { marked++; }
        } else if (rec.ok) right++;
      }
    }
    return {
      total: total, answered: answered, right: right,
      marked: marked, mastered: mastered,
      groups: gc, doneGroups: doneGroups, scoreSum: scoreSum,
      rate: (t && t.kind === "essay") ? (marked ? Math.round(mastered / marked * 100) : null)
                                      : (answered ? Math.round(right / answered * 100) : null)
    };
  }

  function subjectStats(state, id) {
    var ts = typesOf(id);
    var out = { total: 0, answered: 0, right: 0, graded: 0, groups: 0, doneGroups: 0, types: {} };
    for (var i = 0; i < ts.length; i++) {
      var s = typeStats(state, id, ts[i].key);
      out.types[ts[i].key] = s;
      out.total += s.total;
      out.answered += s.answered;
      out.groups += s.groups;
      out.doneGroups += s.doneGroups;
      if (ts[i].kind === "essay") { out.right += s.mastered; out.graded += s.marked; }
      else { out.right += s.right; out.graded += s.answered; }
    }
    out.rate = out.graded ? Math.round(out.right / out.graded * 100) : null;
    return out;
  }

  function totals(state) {
    var ls = list();
    var out = { total: 0, answered: 0, right: 0, graded: 0, groups: 0, doneGroups: 0 };
    for (var i = 0; i < ls.length; i++) {
      var s = subjectStats(state, ls[i].id);
      out.total += s.total; out.answered += s.answered; out.right += s.right;
      out.graded += s.graded; out.groups += s.groups; out.doneGroups += s.doneGroups;
    }
    out.rate = out.graded ? Math.round(out.right / out.graded * 100) : null;
    return out;
  }

  var Core = {
    STORE_KEY: STORE_KEY,
    DEFAULT_GROUP: DEFAULT_GROUP,
    setMajors: setMajors,
    listMajors: listMajors,
    getMajor: getMajor,
    subjectsOfMajor: subjectsOfMajor,
    register: register,
    list: list,
    get: get,
    typesOf: typesOf,
    typeOf: typeOf,
    bank: bank,
    count: count,
    groupCount: groupCount,
    groupItems: groupItems,
    qid: qid,
    groupKey: groupKey,
    norm: norm,
    asNumber: asNumber,
    judge: judge,
    answerText: answerText,
    load: load,
    save: save,
    emptyState: emptyState,
    resetAll: resetAll,
    resetSubject: resetSubject,
    resetGroup: resetGroup,
    recordGroup: recordGroup,
    typeStats: typeStats,
    subjectStats: subjectStats,
    totals: totals
  };

  root.StudyCore = Core;
  if (typeof module !== "undefined" && module.exports) module.exports = Core;
})(typeof window !== "undefined" ? window : global);
