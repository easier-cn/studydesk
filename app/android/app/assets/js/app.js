/* 学习台 · 手机版界面逻辑：专业/课程选择 + 多题库（插件化内容） */
(function () {
  var C = window.StudyCore;
  var app = document.getElementById("app");

  C.setMajors(window.STUDY_MAJORS || []);
  var banks = window.STUDY_BANKS || {};
  Object.keys(banks).forEach(function (id) {
    try { C.register(banks[id]); } catch (e) { console.error("科目注册失败", id, e); }
  });
  migrateLegacyProgress();

  var S = {
    state: C.load(),
    majorId: null,
    subjectId: null,
    view: "home",
    type: null,
    gi: 0,
    idx: 0,
    draft: {},
    submitted: false,
    result: null
  };
  initSelection();

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtQ(s) {
    return esc(s).replace(/_{3,}/g, '<span class="blank"></span>');
  }

  function renderMath(rootEl) {
    if (!rootEl || !window.katex) return;
    var walker = document.createTreeWalker(rootEl, 4, null, false);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);
    for (var i = 0; i < nodes.length; i++) {
      var text = nodes[i].nodeValue;
      if (!text || text.indexOf("$") < 0) continue;
      var parent = nodes[i].parentNode;
      if (!parent) continue;
      var parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
      if (parts.length < 2) continue;
      var frag = document.createDocumentFragment();
      for (var j = 0; j < parts.length; j++) {
        var part = parts[j];
        if (!part) continue;
        var m = /^\$\$([\s\S]+?)\$\$$/.exec(part) || /^\$([^$\n]+?)\$$/.exec(part);
        if (m) {
          var span = document.createElement("span");
          try {
            span.innerHTML = window.katex.renderToString(m[1], {
              throwOnError: false,
              displayMode: part.indexOf("$$") === 0
            });
          } catch (e) {
            span.textContent = part;
          }
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      }
      parent.replaceChild(frag, nodes[i]);
    }
  }

  function subject() { return S.subjectId ? C.get(S.subjectId) : null; }
  function subjectsForMajor(majorId) { return majorId ? C.subjectsOfMajor(majorId) : C.list(); }

  function types() {
    var s = subject();
    return s ? s.types : [];
  }

  function typeName(key) {
    var ts = types();
    for (var i = 0; i < ts.length; i++) if (ts[i].key === key) return ts[i].name;
    return "";
  }

  function typeMeta(key) {
    var ts = types();
    for (var i = 0; i < ts.length; i++) if (ts[i].key === key) return ts[i];
    return {};
  }

  function firstCourse(majorId) {
    var pool = subjectsForMajor(majorId);
    for (var i = 0; i < pool.length; i++) if (!pool[i].pending) return pool[i];
    return pool[0] || null;
  }

  function saveUi() {
    if (!S.state.ui) S.state.ui = {};
    S.state.ui.majorId = S.majorId || "";
    S.state.ui.subjectId = S.subjectId || "";
    C.save(S.state);
  }

  function initSelection() {
    var majors = C.listMajors();
    var ui = S.state.ui || {};
    var savedSubject = ui.subjectId ? C.get(ui.subjectId) : null;
    if (savedSubject) {
      S.majorId = savedSubject.majorIds && savedSubject.majorIds.indexOf(ui.majorId) >= 0
        ? ui.majorId
        : (savedSubject.majorId || (majors[0] && majors[0].id) || null);
    } else if (ui.majorId && C.getMajor(ui.majorId)) {
      S.majorId = ui.majorId;
    } else {
      S.majorId = majors.length ? majors[0].id : null;
    }
    var pick = savedSubject || firstCourse(S.majorId);
    if (pick) {
      S.subjectId = pick.id;
      if (!S.majorId) S.majorId = pick.majorId || null;
    }
  }

  /* 把旧版手机端的 focs.progress.v1 迁移到新的多科目进度格式 */
  function migrateLegacyProgress() {
    try {
      if (C.load() && localStorage.getItem(C.STORE_KEY)) return;
      var raw = localStorage.getItem("focs.progress.v1");
      if (!raw) return;
      var old = JSON.parse(raw);
      var next = C.emptyState();
      var answers = old.answers || {};
      Object.keys(answers).forEach(function (key) {
        var parts = key.split(":");
        var type = parts[0];
        var n = Number(parts[1]);
        if (!type || !Number.isInteger(n)) return;
        var gi = Math.floor(n / C.DEFAULT_GROUP);
        var i = n % C.DEFAULT_GROUP;
        next.answers[C.qid("focs", type, gi, i)] = answers[key];
      });
      var groups = old.groups || {};
      Object.keys(groups).forEach(function (key) {
        var parts = key.split(":");
        var type = parts[0];
        var gi = Number(parts[1]);
        if (!type || !Number.isInteger(gi)) return;
        next.groups[C.groupKey("focs", type, gi)] = groups[key];
      });
      next.ui = old.ui || {};
      localStorage.setItem(C.STORE_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  /* ---------------- 首页：专业 / 课程 / 题型 ---------------- */
  function viewHome() {
    var majors = C.listMajors();
    var majorOptions = majors.length
      ? majors.map(function (m) {
          return '<option value="' + esc(m.id) + '"' + (m.id === S.majorId ? " selected" : "") + ">" + esc(m.name) + "</option>";
        }).join("")
      : '<option value="">全部课程</option>';
    var courses = subjectsForMajor(S.majorId);
    var courseOptions = courses.length
      ? courses.map(function (s) {
          return '<option value="' + esc(s.id) + '"' + (s.id === S.subjectId ? " selected" : "") + ">" +
            esc(s.name) + (s.pending ? "（待接入）" : "") + "</option>";
        }).join("")
      : '<option value="">暂无课程</option>';
    var m = S.majorId ? C.getMajor(S.majorId) : null;
    var s = subject();

    var html = "";
    html += '<header class="hd">';
    html += '<div class="hd-kicker">Learn · Practice · Co-create</div>';
    html += '<h1 class="hd-title">学习台 · 刷题</h1>';
    html += '<div class="hd-sub">按专业与课程组合选择题库，按题型分组练习</div>';
    html += "</header>";

    html += '<section class="picker-card">';
    html += '<label class="picker-row"><span>专业</span><select id="majorSel">' + majorOptions + "</select></label>";
    html += '<label class="picker-row"><span>课程</span><select id="subjectSel"' + (courses.length ? "" : " disabled") + ">" + courseOptions + "</select></label>";
    html += "</section>";
    if (m && m.intro) html += '<div class="picker-intro">' + esc(m.intro) + "</div>";

    if (!s) {
      html += '<div class="tip">该专业暂无课程。题库内容放在 content/，贡献者可通过 DSH 题库插件导入文档并提交分支。</div>';
      html += '<div class="home-actions">';
      html += '<button class="btn ghost" data-act="howto">怎么用</button>';
      html += '<button class="btn danger-ghost" data-act="reset-all">重置全部记录</button>';
      html += "</div>";
      html += '<div class="foot-note">题库来自 content/，做题记录只保存在本机。</div>';
      return html;
    }

    var st = C.subjectStats(S.state, s.id);
    var rateTxt = st.rate === null ? "—" : st.rate + "%";
    html += '<section class="stat-card">';
    html += '<div class="stat-row">';
    html += '<div class="stat"><b>' + st.total + "</b><span>总题量</span></div>";
    html += '<div class="stat"><b>' + st.answered + "</b><span>已练</span></div>";
    html += '<div class="stat"><b>' + rateTxt + "</b><span>正确率</span></div>";
    html += "</div>";
    html += '<div class="bar big"><i style="width:' + (st.total ? Math.round((st.answered / st.total) * 100) : 0) + '%"></i></div>';
    html += '<div class="stat-foot">' + esc(s.edition || "") + " · 进度 " + st.answered + " / " + st.total + " 题</div>";
    html += "</section>";

    if (s.pending) {
      html += '<div class="tip">' + esc(s.intro || "课程位已预留。") + "<br><br>用 DSH 题库插件导入题目文档，校验通过后提交分支即可自动出现题目。</div>";
      html += '<div class="home-actions">';
      html += '<button class="btn ghost" data-act="howto">怎么用</button>';
      html += '<button class="btn danger-ghost" data-act="reset-all">重置全部记录</button>';
      html += "</div>";
      html += '<div class="foot-note">题库来自 content/，做题记录只保存在本机。</div>';
      return html;
    }

    html += '<div class="sec-title">选择题型</div>';
    var ts = types();
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i];
      var tst = C.typeStats(S.state, s.id, t.key);
      var pct = tst.total ? Math.round((tst.answered / tst.total) * 100) : 0;
      var rightTxt = t.kind === "essay"
        ? (tst.marked ? "已掌握 " + tst.mastered + "/" + tst.marked : "未开始")
        : (tst.answered ? "正确 " + tst.right + "/" + tst.answered : "未开始");
      html += '<button class="type-card" data-act="open-type" data-type="' + t.key + '">';
      html += '<span class="badge b-' + t.key + '">' + esc(t.badge) + "</span>";
      html += '<span class="tc-body">';
      html += '<span class="tc-name">' + esc(t.name) + "<em>" + C.groupCount(s.id, t.key) + " 组 / " + tst.total + " 题</em></span>";
      html += '<span class="tc-meta">' + rightTxt + "</span>";
      html += '<span class="bar"><i style="width:' + pct + '%"></i></span>';
      html += "</span>";
      html += '<span class="chev">›</span>';
      html += "</button>";
    }

    html += '<div class="home-actions">';
    html += '<button class="btn ghost" data-act="howto">怎么用</button>';
    html += '<button class="btn danger-ghost" data-act="reset-all">重置全部记录</button>';
    html += "</div>";
    html += '<div class="foot-note">题库来自 content/，做题记录只保存在本机。</div>';
    return html;
  }

  /* ---------------- 组列表 ---------------- */
  function viewGroups() {
    var key = S.type;
    var t = typeMeta(key);
    var n = C.groupCount(S.subjectId, key);
    var html = "";
    html += '<header class="hd sub">';
    html += '<button class="back" data-act="home">‹</button>';
    html += '<div><div class="hd-title sm">' + esc(t.name) + '</div><div class="hd-sub">' + esc(t.hint) + "</div></div>";
    html += "</header>";

    html += '<div class="group-list">';
    for (var gi = 0; gi < n; gi++) {
      var items = C.groupItems(S.subjectId, key, gi);
      var answered = 0, right = 0, marked = 0, mastered = 0;
      for (var i = 0; i < items.length; i++) {
        var rec = S.state.answers[C.qid(S.subjectId, key, gi, i)];
        if (!rec) continue;
        answered++;
        if (t.kind === "essay") {
          if (rec.ok !== null && rec.ok !== undefined) { marked++; if (rec.ok) mastered++; }
        } else if (rec.ok) right++;
      }
      var g = S.state.groups[C.groupKey(S.subjectId, key, gi)];
      var status, cls;
      if (g && g.done) {
        cls = "done";
        status = t.kind === "essay" ? "已对照 " + mastered + "/" + items.length : "得分 " + g.score + "/" + items.length;
      } else if (answered > 0) {
        cls = "doing";
        status = "进行中 " + answered + "/" + items.length;
      } else {
        cls = "todo";
        status = items.length + " 题 · 未开始";
      }
      var pct = Math.round((answered / items.length) * 100);
      html += '<button class="group-row ' + cls + '" data-act="open-group" data-gi="' + gi + '">';
      html += '<span class="g-no">第 ' + (gi + 1) + " 组</span>";
      html += '<span class="g-body"><span class="g-status">' + status + '</span><span class="bar"><i style="width:' + pct + '%"></i></span></span>';
      html += '<span class="g-score">' + (g && g.done ? (t.kind === "essay" ? "✓" : g.score) : "") + "</span>";
      html += "</button>";
    }
    html += "</div>";
    return html;
  }

  /* ---------------- 答题 ---------------- */
  function currentItems() {
    return C.groupItems(S.subjectId, S.type, S.gi);
  }

  function answeredCount() {
    var items = currentItems(), n = 0;
    for (var i = 0; i < items.length; i++) {
      var v = S.draft[i];
      if (v !== undefined && v !== null && String(v).length > 0) n++;
    }
    return n;
  }

  function viewQuiz() {
    var key = S.type, t = typeMeta(key);
    var items = currentItems();
    var item = items[S.idx];
    var total = items.length;
    var done = answeredCount();
    var qtext = item ? item.q : "";

    var html = "";
    html += '<header class="hd quiz">';
    html += '<button class="back" data-act="groups">‹</button>';
    html += '<div class="q-title"><div class="hd-title sm">' + esc(t.name) + " · 第 " + (S.gi + 1) + " 组</div>";
    html += '<div class="hd-sub">第 ' + (S.idx + 1) + " / " + total + " 题 · 已答 " + done + "</div></div>";
    html += "</header>";

    html += '<div class="dots">';
    for (var i = 0; i < total; i++) {
      var cls = "dot";
      if (S.draft[i] && String(S.draft[i]).length) cls += " filled";
      if (i === S.idx) cls += " cur";
      html += '<button class="' + cls + '" data-act="jump" data-i="' + i + '">' + (i + 1) + "</button>";
    }
    html += "</div>";

    html += '<section class="q-card">';
    html += '<div class="q-no">Q' + (S.idx + 1) + ' · <span class="q-type">' + esc(t.name) + "</span></div>";
    html += '<div class="q-text">' + fmtQ(qtext) + "</div>";

    if (t.kind === "choice") {
      html += '<div class="opts">';
      for (var j = 0; j < item.o.length; j++) {
        var sel = String(S.draft[S.idx]) === String(j) ? " sel" : "";
        html += '<button class="opt' + sel + '" data-act="pick-choice" data-i="' + j + '">';
        html += '<span class="opt-k">' + "ABCD".charAt(j) + "</span>";
        html += '<span class="opt-v">' + esc(item.o[j]) + "</span>";
        html += "</button>";
      }
      html += "</div>";
    } else if (t.kind === "tf") {
      html += '<div class="tf-row">';
      html += '<button class="tf' + (S.draft[S.idx] === "T" ? " sel" : "") + '" data-act="pick-tf" data-v="T">正确<em>True</em></button>';
      html += '<button class="tf' + (S.draft[S.idx] === "F" ? " sel" : "") + '" data-act="pick-tf" data-v="F">错误<em>False</em></button>';
      html += "</div>";
    } else if (t.kind === "essay") {
      html += '<textarea class="ans-area" id="ans" rows="7" placeholder="先自己写要点，提交后才会显示参考答案">' + esc(S.draft[S.idx] || "") + "</textarea>";
      html += '<div class="tip">简答题不自动判分，提交后对照参考答案自己评分。</div>';
    } else {
      var ph = t.kind === "calc" ? "只填最终结果，如 219 / 11101101 / DB" : "填一个英文术语或数字";
      html += '<input class="ans-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + ph + '" value="' + esc(S.draft[S.idx] || "") + '">';
    }
    html += "</section>";

    html += '<div class="nav-row">';
    html += '<button class="btn ghost" data-act="prev"' + (S.idx === 0 ? " disabled" : "") + ">上一题</button>";
    html += '<button class="btn ghost" data-act="next"' + (S.idx >= total - 1 ? " disabled" : "") + ">下一题</button>";
    html += "</div>";

    var allDone = done >= total;
    html += '<div class="submit-bar">';
    html += '<button class="btn primary wide" data-act="submit"' + (allDone ? "" : " disabled") + ">";
    html += allDone ? "提交本组，查看答案" : "还有 " + (total - done) + " 题未作答";
    html += "</button></div>";
    return html;
  }

  /* ---------------- 结果 ---------------- */
  function viewResult() {
    var key = S.type, t = typeMeta(key);
    var items = currentItems();
    var res = S.result;
    var html = "";

    var head = t.kind === "essay" ? "已提交，对照答案自评" : "本组得分 " + res.score + " / " + items.length;
    var sub = t.kind === "essay"
      ? "参考答案在每题下方；觉得答到了就点“掌握”。"
      : (res.score === items.length ? "全对，这一组可以过了。" : "错题看解析，回列表可整组重做。");

    html += '<header class="hd sub">';
    html += '<button class="back" data-act="groups">‹</button>';
    html += '<div><div class="hd-title sm">' + esc(t.name) + " · 第 " + (S.gi + 1) + ' 组</div><div class="hd-sub">' + head + "</div></div>";
    html += "</header>";

    html += '<div class="result-hero">';
    if (t.kind === "essay") {
      html += '<div class="ring"><b>' + res.mastered + "</b><span>/ " + items.length + "</span></div>";
    } else {
      html += '<div class="ring"><b>' + res.score + "</b><span>/ " + items.length + "</span></div>";
    }
    html += '<div class="hero-side"><p>' + sub + "</p></div>";
    html += "</div>";

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var ua = res.answers[i];
      var ok = res.oks[i];
      var mark, cls;
      if (t.kind === "essay") {
        cls = ok === true ? "good" : ok === false ? "bad" : "neutral";
        mark = ok === true ? "已掌握" : ok === false ? "待复习" : "待自评";
      } else {
        cls = ok ? "good" : "bad";
        mark = ok ? "答对" : "答错";
      }
      html += '<section class="res-card ' + cls + '">';
      html += '<div class="res-head"><span class="res-no">' + (i + 1) + '</span><span class="res-tag">' + mark + "</span></div>";
      html += '<div class="res-q">' + fmtQ(item.q) + "</div>";
      html += '<div class="res-line"><span class="k">你的答案</span><span class="v">' + (ua && String(ua).length ? esc(key === "tf" ? (ua === "T" ? "正确" : "错误") : ua) : '<i class="muted">未作答</i>') + "</span></div>";
      if (t.kind !== "essay") {
        html += '<div class="res-line"><span class="k">正确答案</span><span class="v strong">' + esc(C.answerText(S.subjectId, key, item)) + "</span></div>";
        html += '<div class="res-exp">' + esc(item.e) + "</div>";
      } else {
        html += '<div class="res-exp ref"><b>参考答案</b><p>' + esc(item.ref) + "</p></div>";
        html += '<div class="res-exp key"><b>踩分要点</b><p>' + esc(item.key) + "</p></div>";
        html += '<div class="self-row">';
        html += '<button class="btn mini' + (ok === true ? " on" : "") + '" data-act="mark" data-i="' + i + '" data-v="1">掌握</button>';
        html += '<button class="btn mini' + (ok === false ? " on bad" : "") + '" data-act="mark" data-i="' + i + '" data-v="0">没答到</button>';
        html += "</div>";
      }
      html += "</section>";
    }

    html += '<div class="result-actions">';
    if (S.gi + 1 < C.groupCount(S.subjectId, key)) {
      html += '<button class="btn primary wide" data-act="next-group">下一组（第 ' + (S.gi + 2) + " 组）</button>";
    } else {
      html += '<button class="btn primary wide" data-act="groups">这一类型已到最后一组</button>';
    }
    html += '<div class="row2">';
    html += '<button class="btn ghost" data-act="redo">重做本组</button>';
    html += '<button class="btn ghost" data-act="groups">返回列表</button>';
    html += "</div></div>";
    return html;
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    var html = "";
    if (S.view === "home") html = viewHome();
    else if (S.view === "groups") html = viewGroups();
    else if (S.view === "quiz") html = viewQuiz();
    else if (S.view === "result") html = viewResult();
    app.innerHTML = html;
    renderMath(app);
    app.scrollTop = 0;
    try { window.scrollTo(0, 0); } catch (e) {}
    if (S.view === "quiz") {
      var inp = document.getElementById("ans");
      if (inp && S.focusInput) {
        inp.focus();
        var v = inp.value;
        try { inp.setSelectionRange(v.length, v.length); } catch (e) {}
        S.focusInput = false;
      }
    }
  }

  function openGroup(gi) {
    S.gi = gi;
    S.idx = 0;
    S.submitted = false;
    S.result = null;
    S.draft = {};
    var items = C.groupItems(S.subjectId, S.type, S.gi);
    for (var i = 0; i < items.length; i++) {
      var rec = S.state.answers[C.qid(S.subjectId, S.type, S.gi, i)];
      if (rec) S.draft[i] = rec.ua;
    }
    S.view = "quiz";
    render();
  }

  function setDraft(val) {
    S.draft[S.idx] = val;
    var qid = C.qid(S.subjectId, S.type, S.gi, S.idx);
    var rec = S.state.answers[qid];
    if (!rec) {
      S.state.answers[qid] = { ua: val, ok: typeMeta(S.type).kind === "essay" ? null : C.judge(S.subjectId, S.type, currentItems()[S.idx], val), at: Date.now() };
      C.save(S.state);
    }
  }

  function submit() {
    var items = currentItems();
    var t = typeMeta(S.type);
    var oks = [], answers = [], score = 0, mastered = 0;
    for (var i = 0; i < items.length; i++) {
      var ua = S.draft[i] === undefined ? "" : String(S.draft[i]);
      answers.push(ua);
      var ok = t.kind === "essay" ? null : C.judge(S.subjectId, S.type, items[i], ua);
      oks.push(ok);
      if (ok) score++;
      var qid = C.qid(S.subjectId, S.type, S.gi, i);
      var rec = S.state.answers[qid] || { ua: ua, ok: ok, at: Date.now() };
      rec.ua = ua;
      if (t.kind !== "essay") rec.ok = ok;
      rec.at = Date.now();
      S.state.answers[qid] = rec;
      if (t.kind === "essay" && rec.ok === true) mastered++;
    }
    S.state.groups[C.groupKey(S.subjectId, S.type, S.gi)] = {
      done: true,
      score: t.kind === "essay" ? mastered : score,
      total: items.length,
      at: Date.now()
    };
    C.save(S.state);
    S.result = { score: score, answers: answers, oks: oks, mastered: mastered };
    S.view = "result";
    render();
  }

  /* ---------------- 事件 ---------------- */
  app.addEventListener("change", function (e) {
    var target = e.target;
    if (!target) return;
    if (target.id === "majorSel") {
      S.majorId = target.value || null;
      var pick = firstCourse(S.majorId);
      S.subjectId = pick ? pick.id : null;
      S.type = null;
      S.view = "home";
      saveUi();
      render();
    } else if (target.id === "subjectSel") {
      S.subjectId = target.value || null;
      S.type = null;
      S.view = "home";
      saveUi();
      render();
    }
  });

  app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    if (act === "open-type") {
      S.type = el.getAttribute("data-type");
      S.view = "groups";
      render();
    } else if (act === "open-group") {
      openGroup(parseInt(el.getAttribute("data-gi"), 10));
    } else if (act === "home") {
      S.view = "home";
      render();
    } else if (act === "groups") {
      S.view = "groups";
      render();
    } else if (act === "pick-choice") {
      setDraft(el.getAttribute("data-i"));
      render();
    } else if (act === "pick-tf") {
      setDraft(el.getAttribute("data-v"));
      render();
    } else if (act === "prev") {
      if (S.idx > 0) { S.idx--; S.focusInput = true; render(); }
    } else if (act === "next") {
      if (S.idx < currentItems().length - 1) { S.idx++; S.focusInput = true; render(); }
    } else if (act === "jump") {
      S.idx = parseInt(el.getAttribute("data-i"), 10);
      S.focusInput = true;
      render();
    } else if (act === "submit") {
      if (answeredCount() >= currentItems().length) submit();
    } else if (act === "next-group") {
      openGroup(S.gi + 1);
    } else if (act === "redo") {
      C.resetGroup(S.state, S.subjectId, S.type, S.gi);
      openGroup(S.gi);
    } else if (act === "mark") {
      var i = parseInt(el.getAttribute("data-i"), 10);
      var v = el.getAttribute("data-v") === "1";
      var qid = C.qid(S.subjectId, S.type, S.gi, i);
      var rec = S.state.answers[qid];
      if (!rec) rec = { ua: S.draft[i] || "", ok: null, at: Date.now() };
      rec.ok = v;
      S.state.answers[qid] = rec;
      var mastered = 0;
      for (var k = 0; k < currentItems().length; k++) {
        var r = S.state.answers[C.qid(S.subjectId, S.type, S.gi, k)];
        if (r && r.ok === true) mastered++;
      }
      S.state.groups[C.groupKey(S.subjectId, S.type, S.gi)] = { done: true, score: mastered, total: currentItems().length, at: Date.now() };
      C.save(S.state);
      S.result.oks[i] = v;
      S.result.mastered = mastered;
      render();
    } else if (act === "reset-all") {
      if (window.confirm("清空全部做题记录？题目本身不会删除，可以重新从头刷。")) {
        S.state = C.resetAll();
        S.view = "home";
        saveUi();
        render();
      }
    } else if (act === "howto") {
      window.alert("1. 先选专业与课程，再选题型与分组（每组 10 题）。\n2. 十道题都答完，提交后才显示答案与解析。\n3. 计算题只填最终结果，步骤在解析里。\n4. 简答题提交后对照参考答案，自己点“掌握/没答到”。\n5. 首页底部可以重置全部记录，重新刷。\n6. 题库内容来自 content/，新课程由贡献者通过题库插件导入并提交分支。");
    }
  });

  app.addEventListener("input", function (e) {
    var t = e.target;
    if (t && t.id === "ans") {
      S.draft[S.idx] = t.value;
      setDraft(t.value);
      var foot = app.querySelector(".submit-bar .btn");
      var items = currentItems();
      var done = answeredCount();
      if (foot) {
        if (done >= items.length) {
          foot.disabled = false;
          foot.textContent = "提交本组，查看答案";
        } else {
          foot.disabled = true;
          foot.textContent = "还有 " + (items.length - done) + " 题未作答";
        }
      }
      var hd = app.querySelector(".hd.quiz .hd-sub");
      if (hd) hd.textContent = "第 " + (S.idx + 1) + " / " + items.length + " 题 · 已答 " + done;
      var cur = app.querySelector(".dots .dot.cur");
      if (cur) cur.classList.toggle("filled", t.value.length > 0);
    }
  });

  window.__androidBack = function () {
    if (S.view === "home") return "0";
    if (S.view === "quiz") S.view = "groups";
    else if (S.view === "result") S.view = "groups";
    else S.view = "home";
    render();
    return "1";
  };

  render();
})();
