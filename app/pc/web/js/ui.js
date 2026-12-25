/* PC 界面：侧栏导航 + 主区（总览 / 组列表 / 答题 / 结果）
   引擎能力全部来自 StudyCore，界面不硬编码任何科目，新增科目自动出现。 */
(function () {
  var C = null;
  var S = {
    state: null,
    majorId: null,
    subjectId: null,
    typeKey: null,
    view: "dashboard",
    gi: 0,
    idx: 0,
    draft: {},
    result: null,
    filter: "all",
    zoom: 1
  };
  var els = {};

  /* ---------- 小工具 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtQ(s) { return esc(s).replace(/_{3,}/g, '<span class="blank"></span>'); }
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
  function el(id) { return document.getElementById(id); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function type() { return C.typeOf(S.subjectId, S.typeKey); }
  function subject() { return C.get(S.subjectId); }
  function major() { return S.majorId ? C.getMajor(S.majorId) : null; }
  function items() { return C.groupItems(S.subjectId, S.typeKey, S.gi); }

  var toastTimer = null;
  function toast(msg) {
    var t = el("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }

  function confirmDialog(title, body, okText) {
    return new Promise(function (resolve) {
      var mask = el("modalMask");
      el("modalTitle").textContent = title;
      el("modalBody").innerHTML = body;
      renderMath(el("modalBody"));
      el("modalOk").textContent = okText || "确定";
      mask.hidden = false;
      function done(v) {
        mask.hidden = true;
        el("modalOk").removeEventListener("click", onOk);
        el("modalCancel").removeEventListener("click", onCancel);
        resolve(v);
      }
      function onOk() { done(true); }
      function onCancel() { done(false); }
      el("modalOk").addEventListener("click", onOk);
      el("modalCancel").addEventListener("click", onCancel);
    });
  }

  /* ---------- 侧栏 ---------- */
  function renderMajors() {
    if (!els.majorSelect) return;
    var ms = C.listMajors();
    if (!ms.length) {
      els.majorSelect.disabled = true;
      els.majorSelect.innerHTML = '<option value="">全部课程</option>';
      if (els.majorIntro) els.majorIntro.textContent = "";
      return;
    }
    els.majorSelect.disabled = false;
    els.majorSelect.innerHTML = ms.map(function (m) {
      return '<option value="' + esc(m.id) + '"' + (m.id === S.majorId ? " selected" : "") + ">" + esc(m.name) + "</option>";
    }).join("");
    if (els.majorIntro) {
      var m = major();
      els.majorIntro.textContent = m ? m.intro : "";
    }
  }

  function renderSubjects() {
    var ls = S.majorId ? C.subjectsOfMajor(S.majorId) : C.list();
    if (!ls.length) {
      els.subjNav.innerHTML = '<div class="foot-note">该专业暂无课程，等待题库插件接入。</div>';
      return;
    }
    els.subjNav.innerHTML = ls.map(function (s) {
      var st = C.subjectStats(S.state, s.id);
      var meta = s.pending ? "待接入" : st.total + " 题";
      return '<button class="subj-item' + (s.id === S.subjectId ? " active" : "") + (s.pending ? " pending" : "") +
        '" data-act="subject" data-id="' + s.id + '">' +
        '<span class="subj-dot" style="color:' + s.color + '"></span>' +
        '<span class="subj-name">' + esc(s.name) + '</span>' +
        '<span class="subj-meta">' + meta + '</span></button>';
    }).join("");
  }

  function renderTypes() {
    var s = subject();
    if (!s) { els.typeNav.innerHTML = ""; return; }
    els.typeLabel.textContent = s.short + " · 题型";
    els.typeNav.innerHTML = s.types.map(function (t) {
      var n = C.count(s.id, t.key);
      var active = t.key === S.typeKey && S.view !== "dashboard";
      return '<button class="type-item' + (active ? " active" : "") + (n ? "" : " pending") +
        '" data-act="type" data-key="' + t.key + '">' +
        '<span class="type-badge">' + esc(t.badge) + '</span>' +
        '<span class="type-name">' + esc(t.name) + '</span>' +
        '<span class="type-count">' + n + '</span></button>';
    }).join("");
    if (s.pending) {
      els.typeNav.innerHTML += '<div class="foot-note">题库文件接入后这里会显示题量</div>';
    }
  }

  /* ---------- 顶栏 ---------- */
  function renderTop(crumb, right) {
    els.crumb.innerHTML = crumb;
    els.topRight.innerHTML = right || "";
  }

  function crumbHtml(parts) {
    return parts.map(function (p) {
      return p.act ? '<a href="#" data-act="' + p.act + '" style="color:inherit;text-decoration:none">' + esc(p.label) + "</a>" : "<b>" + esc(p.label) + "</b>";
    }).join('<span class="sep">/</span>');
  }

  /* ---------- 总览 ---------- */
  function viewDashboard() {
    var s = subject();
    var st = C.subjectStats(S.state, s.id);
    var html = "";
    html += '<div class="page-head"><div>';
    html += '<h2 class="page-title">' + esc(s.name) + '<span class="edition">' + esc(s.edition) + "</span></h2>";
    html += '<div class="page-sub">' + esc(s.intro) + "</div>";
    html += "</div>";
    if (st.answered > 0) html += '<button class="btn ghost" data-act="reset-subject">清空本科目记录</button>';
    html += "</div>";

    html += '<div class="stat-strip">';
    html += '<div class="stat-box"><b>' + st.total + "</b><span>总题量</span></div>";
    html += '<div class="stat-box"><b>' + st.answered + "</b><span>已练题目</span></div>";
    html += '<div class="stat-box"><b>' + (st.rate === null ? "—" : st.rate + "%") + "</b><span>正确率</span></div>";
    html += '<div class="stat-box"><b>' + st.doneGroups + "/" + st.groups + "</b><span>已完成组</span></div>";
    html += "</div>";

    if (s.pending) {
      html += '<div class="notice"><b>这个科目位已经预留好了。</b><br>';
      html += "题库内容放在 <code>content/banks/</code>，运行 <code>node tools/build-content.mjs</code> 同步到两端；贡献者可通过 DSH 题库插件导入文档并提交分支。";
      html += "</div>";
      return html;
    }

    html += '<div class="type-grid">';
    s.types.forEach(function (t) {
      var ts = st.types[t.key];
      var n = C.count(s.id, t.key);
      var meta;
      if (t.kind === "essay") meta = ts.marked ? "已自评 " + ts.marked + " · 掌握 " + ts.mastered : "未开始";
      else meta = ts.answered ? "正确 " + ts.right + " / " + ts.answered : "未开始";
      html += '<button class="type-card' + (n ? "" : " off") + '" data-act="type" data-key="' + t.key + '">';
      html += '<div class="tc-top"><span class="tc-badge">' + esc(t.badge) + "</span>";
      html += '<span class="tc-name">' + esc(t.name) + "</span>";
      html += '<span class="tc-num">' + n + " 题</span></div>";
      html += '<div class="tc-meta"><span>' + ts.groups + " 组 · 已完成 " + ts.doneGroups + "</span><span>" + meta + "</span></div>";
      html += '<div class="bar"><i style="width:' + pct(ts.answered, ts.total) + '%"></i></div>';
      html += "</button>";
    });
    html += "</div>";

    html += '<div class="dash-tip">';
    html += '<div class="dt-col"><b>怎么刷</b><p>选一个题型 → 选一组（每组 10 题）→ 10 题都做完再点「交卷并查看答案」。作答过程中不给任何提示，答案和解析一次性在交卷后出现。</p></div>';
    html += '<div class="dt-col"><b>怎么重置</b><p>想整门重刷，点上面的「清空本科目记录」；只想重刷一组，在答案页点「重做本组」。记录只存在本机，也能导出成 JSON 备份。</p></div>';
    html += '<div class="dt-col"><b>键盘</b><p>1–4 / A–D 选选项，T / F 判断，Enter 下一题，Shift+Enter 上一题，Ctrl+Enter 交卷，Esc 返回，F11 全屏。</p></div>';
    html += "</div>";
    return html;
  }

  /* ---------- 组列表 ---------- */
  function viewGroups() {
    var t = type();
    var ts = C.typeStats(S.state, S.subjectId, S.typeKey);
    var gc = C.groupCount(S.subjectId, S.typeKey);
    var html = "";

    html += '<div class="page-head"><div>';
    html += '<h2 class="page-title">' + esc(t.name) + '<span class="edition">' + ts.total + " 题 · " + gc + " 组 · 每组 " + t.groupSize + " 题</span></h2>";
    html += '<div class="page-sub">' + esc(t.hint) + "</div></div>";
    html += '<div style="display:flex;gap:9px">';
    if (ts.answered) html += '<button class="btn ghost" data-act="reset-type">清空本题型记录</button>';
    html += "</div></div>";

    if (!ts.total) {
      html += '<div class="empty">这个题型还没有题目。</div>';
      return html;
    }

    html += '<div class="group-grid">';
    for (var gi = 0; gi < gc; gi++) {
      var g = S.state.groups[C.groupKey(S.subjectId, S.typeKey, gi)];
      var its = C.groupItems(S.subjectId, S.typeKey, gi);
      var answered = 0, mastered = 0;
      for (var i = 0; i < its.length; i++) {
        var rec = S.state.answers[C.qid(S.subjectId, S.typeKey, gi, i)];
        if (!rec) continue;
        answered++;
        if (rec.ok === true) mastered++;
      }
      var done = g && g.done;
      var status, scoreTxt = "";
      if (done) {
        status = t.kind === "essay" ? "已对照 · 掌握 " + g.score + "/" + its.length : "已完成";
        scoreTxt = t.kind === "essay" ? g.score + "/" + its.length : g.score + "/" + its.length;
      } else if (answered) status = "进行中 " + answered + "/" + its.length;
      else status = "未开始";

      html += '<div class="group-card' + (done ? " done" : "") + '">';
      html += '<div class="gc-head"><span class="gc-no">第 ' + (gi + 1) + " 组</span>";
      html += '<span class="gc-score">' + scoreTxt + "</span></div>";
      html += '<div class="gc-status">' + status + "</div>";
      html += '<div class="bar thin"><i style="width:' + pct(answered, its.length) + '%"></i></div>';
      html += '<div class="gc-actions">';
      html += '<button class="btn primary sm" data-act="open-group" data-gi="' + gi + '">' + (answered && !done ? "继续" : done ? "重做" : "开始") + "</button>";
      if (done) html += '<button class="btn sm" data-act="view-result" data-gi="' + gi + '">看答案</button>';
      html += "</div></div>";
    }
    html += "</div>";
    return html;
  }

  /* ---------- 答题 ---------- */
  function answeredCount() {
    var its = items(), n = 0;
    for (var i = 0; i < its.length; i++) {
      var v = S.draft[i];
      if (v !== undefined && v !== null && String(v).length > 0) n++;
    }
    return n;
  }

  function viewQuiz() {
    var t = type();
    var its = items();
    var item = its[S.idx];
    var total = its.length;
    var done = answeredCount();
    var html = "";

    html += '<div class="quiz"><div class="q-main">';

    html += '<div class="page-head" style="margin-bottom:14px"><div>';
    html += '<h2 class="page-title" style="font-size:20px">' + esc(t.name) + " · 第 " + (S.gi + 1) + " 组</h2>";
    html += '<div class="page-sub">第 ' + (S.idx + 1) + " / " + total + " 题 · 已答 " + done + " · 交卷后才给答案</div></div>";
    html += '<button class="btn ghost sm" data-act="groups">返回组列表</button></div>';

    html += '<section class="q-card">';
    html += '<div class="q-head"><span class="q-index">Q' + (S.idx + 1) + '</span><span class="q-kind">' + esc(t.name) + "</span></div>";
    html += '<div class="q-text">' + fmtQ(item.q) + "</div>";

    if (t.kind === "choice") {
      html += '<div class="opts">';
      for (var j = 0; j < item.o.length; j++) {
        var sel = String(S.draft[S.idx]) === String(j) ? " sel" : "";
        html += '<button class="opt' + sel + '" data-act="pick" data-v="' + j + '">';
        html += '<span class="opt-k">' + "ABCD".charAt(j) + '</span><span class="opt-v">' + esc(item.o[j]) + "</span></button>";
      }
      html += "</div>";
    } else if (t.kind === "tf") {
      html += '<div class="tf-row">';
      html += '<button class="tf' + (S.draft[S.idx] === "T" ? " sel" : "") + '" data-act="pick" data-v="T">正确<em>True · 按 T</em></button>';
      html += '<button class="tf' + (S.draft[S.idx] === "F" ? " sel" : "") + '" data-act="pick" data-v="F">错误<em>False · 按 F</em></button>';
      html += "</div>";
    } else if (t.kind === "essay") {
      html += '<textarea class="ans-area" id="ans" placeholder="先自己写要点，交卷后才显示参考答案">' + esc(S.draft[S.idx] || "") + "</textarea>";
      html += '<div class="tip">简答、证明类不自动判分，交卷后对照参考答案自己点“掌握 / 没答到”。</div>';
    } else {
      var ph = t.kind === "calc" ? "只填最终结果，例如 219 / 11101101 / DB" : "填英文术语或数字，例如 bus";
      html += '<input class="ans-input" id="ans" autocomplete="off" spellcheck="false" placeholder="' + ph + '" value="' + esc(S.draft[S.idx] || "") + '">';
      html += '<div class="tip">不区分大小写；多个可接受写法都算对。按 Enter 到下一题。</div>';
    }
    html += "</section>";

    html += '<div class="q-nav">';
    html += '<button class="btn" data-act="prev"' + (S.idx === 0 ? " disabled" : "") + ">← 上一题</button>";
    html += '<button class="btn" data-act="next"' + (S.idx >= total - 1 ? " disabled" : "") + ">下一题 →</button>";
    html += '<span class="grow"></span>';
    html += '<span style="font-size:11.5px;color:#9a9384">键盘：← → 翻题，Ctrl+Enter 交卷</span>';
    html += "</div>";

    html += "</div>"; // q-main

    html += '<aside class="sheet">';
    html += '<div class="sheet-title">答题卡</div>';
    html += '<div class="sheet-grid">';
    for (var k = 0; k < total; k++) {
      var cls = "dot";
      if (S.draft[k] && String(S.draft[k]).length) cls += " filled";
      if (k === S.idx) cls += " cur";
      html += '<button class="' + cls + '" data-act="jump" data-i="' + k + '">' + (k + 1) + "</button>";
    }
    html += "</div>";
    html += '<div class="sheet-sum"><span>已答 ' + done + " / " + total + '</span><span>' + esc(t.name) + "</span></div>";
    var ready = done >= total;
    html += '<button class="btn primary wide lg" data-act="submit"' + (ready ? "" : " disabled") + ">" + (ready ? "交卷并查看答案" : "还有 " + (total - done) + " 题未作答") + "</button>";
    html += '<div class="kbd-hint">';
    html += "<kbd>1</kbd>–<kbd>4</kbd> 选选项 · <kbd>T</kbd>/<kbd>F</kbd> 判断<br>";
    html += "<kbd>Enter</kbd> 下一题 · <kbd>Shift</kbd>+<kbd>Enter</kbd> 上一题<br>";
    html += "<kbd>Ctrl</kbd>+<kbd>Enter</kbd> 交卷 · <kbd>Esc</kbd> 返回组列表";
    html += "</div>";
    html += "</aside></div>";
    return html;
  }

  /* ---------- 结果 ---------- */
  function buildResult(gi) {
    var t = type();
    var its = C.groupItems(S.subjectId, S.typeKey, gi);
    var answers = [], oks = [], score = 0, mastered = 0;
    for (var i = 0; i < its.length; i++) {
      var rec = S.state.answers[C.qid(S.subjectId, S.typeKey, gi, i)];
      var ua = rec ? rec.ua : "";
      answers.push(ua == null ? "" : ua);
      var ok = rec ? rec.ok : null;
      oks.push(ok);
      if (ok === true) { if (t.kind === "essay") mastered++; else score++; }
    }
    return { gi: gi, typeKey: S.typeKey, answers: answers, oks: oks, score: score, mastered: mastered, total: its.length };
  }

  function viewResult() {
    var t = type();
    var r = S.result;
    var its = C.groupItems(S.subjectId, r.typeKey, r.gi);
    var html = "";
    var isEssay = t.kind === "essay";
    var head = isEssay ? "掌握 " + r.mastered + " / " + r.total : "得分 " + r.score + " / " + r.total;
    var sub = isEssay
      ? "参考答案已展开，逐题自评“掌握 / 没答到”，结果会记进进度。"
      : (r.score === r.total ? "全对，这组可以过了。" : "错题看解析；可以整组重做，也可以只清掉本组记录重来。");

    html += '<div class="result-hero">';
    html += '<div class="ring"><b>' + (isEssay ? r.mastered : r.score) + "</b><span>/ " + r.total + "</span></div>";
    html += '<div class="hero-side"><h3>' + esc(t.name) + " · 第 " + (r.gi + 1) + " 组 · " + head + "</h3><p>" + sub + "</p></div>";
    html += '<div class="hero-actions">';
    if (r.gi + 1 < C.groupCount(S.subjectId, r.typeKey)) {
      html += '<button class="btn primary" data-act="next-group">下一组</button>';
    }
    html += '<button class="btn" data-act="redo">重做本组</button>';
    html += '<button class="btn ghost" data-act="groups">返回列表</button>';
    html += "</div></div>";

    var wrongCount = 0;
    for (var w = 0; w < r.oks.length; w++) if (r.oks[w] !== true) wrongCount++;
    html += '<div class="res-filter">';
    html += '<button class="chip' + (S.filter === "all" ? " on" : "") + '" data-act="filter" data-v="all">全部 ' + r.total + "</button>";
    html += '<button class="chip' + (S.filter === "wrong" ? " on" : "") + '" data-act="filter" data-v="wrong">' + (isEssay ? "未掌握" : "错题") + " " + wrongCount + "</button>";
    html += "</div>";

    html += '<div class="res-list">';
    for (var i = 0; i < its.length; i++) {
      var item = its[i];
      var ua = r.answers[i];
      var ok = r.oks[i];
      if (S.filter === "wrong" && ok === true) continue;
      var cls, tag;
      if (isEssay) {
        cls = ok === true ? "good" : ok === false ? "bad" : "neutral";
        tag = ok === true ? "已掌握" : ok === false ? "待复习" : "待自评";
      } else {
        cls = ok === true ? "good" : "bad";
        tag = ok === true ? "答对" : "答错";
      }
      html += '<section class="res-card ' + cls + '">';
      html += '<div class="res-head"><span class="res-no">' + (i + 1) + '</span><span class="res-tag">' + tag + "</span></div>";
      html += '<div class="res-q">' + fmtQ(item.q) + "</div>";
      var uaTxt = ua && String(ua).length
        ? esc(t.kind === "tf" ? (ua === "T" ? "正确" : "错误") : ua)
        : '<i class="muted">未作答</i>';
      html += '<div class="res-line"><span class="k">你的答案</span><span class="v' + (t.kind === "calc" ? " mono" : "") + '">' + uaTxt + "</span></div>";
      if (!isEssay) {
        html += '<div class="res-line"><span class="k">正确答案</span><span class="v strong">' + esc(C.answerText(S.subjectId, r.typeKey, item)) + "</span></div>";
        html += '<div class="res-exp">' + esc(item.e) + "</div>";
      } else {
        if (item.ref) html += '<div class="res-exp ref"><b>参考答案</b><p>' + esc(item.ref) + "</p></div>";
        if (item.key) html += '<div class="res-exp key"><b>踩分要点</b><p>' + esc(item.key) + "</p></div>";
        html += '<div class="self-row">';
        html += '<button class="btn mini' + (ok === true ? " on" : "") + '" data-act="mark" data-i="' + i + '" data-v="1">掌握</button>';
        html += '<button class="btn mini' + (ok === false ? " on bad" : "") + '" data-act="mark" data-i="' + i + '" data-v="0">没答到</button>';
        html += "</div>";
      }
      html += "</section>";
    }
    html += "</div>";
    return html;
  }

  /* ---------- 渲染 ---------- */
  function render() {
    var s = subject();
    if (!s) {
      els.pane.innerHTML = '<div class="empty">该专业暂无可用课程。题库由 content/ 生成，运行 node tools/build-content.mjs 后重载。</div>';
      renderMajors();
      renderSubjects();
      els.typeNav.innerHTML = "";
      return;
    }
    if (S.view === "dashboard") {
      renderTop(crumbHtml([{ label: major() ? major().name : "课程" }, { label: s.name }]), "");
      els.pane.innerHTML = viewDashboard();
    } else if (S.view === "groups") {
      var t = type();
      renderTop(crumbHtml([{ label: s.short, act: "dashboard" }, { label: t.name }]),
        '<span class="pill">正确率 <b>' + (C.typeStats(S.state, s.id, t.key).rate === null ? "—" : C.typeStats(S.state, s.id, t.key).rate + "%") + "</b></span>");
      els.pane.innerHTML = viewGroups();
    } else if (S.view === "quiz") {
      var tt = type();
      renderTop(crumbHtml([{ label: s.short, act: "dashboard" }, { label: tt.name, act: "groups" }, { label: "第 " + (S.gi + 1) + " 组" }]),
        '<span class="pill">已答 <b>' + answeredCount() + "</b>/" + items().length + "</span>");
      els.pane.innerHTML = viewQuiz();
    } else if (S.view === "result") {
      var t3 = type();
      renderTop(crumbHtml([{ label: s.short, act: "dashboard" }, { label: t3.name, act: "groups" }, { label: "第 " + (S.result.gi + 1) + " 组 · 答案" }]), "");
      els.pane.innerHTML = viewResult();
    }
    renderMath(els.pane);
    els.pane.scrollTop = 0;
    renderMajors();
    renderSubjects();
    renderTypes();
    updateTitle();
    if (S.view === "quiz" && S.focusInput) {
      var inp = el("ans");
      if (inp) {
        inp.focus();
        var v = inp.value;
        try { inp.setSelectionRange(v.length, v.length); } catch (e) {}
      }
      S.focusInput = false;
    }
  }

  function updateTitle() {
    var s = subject();
    if (!s) { document.title = "学习台"; return; }
    if (S.view === "quiz") document.title = s.short + " · 第 " + (S.gi + 1) + " 组 " + answeredCount() + "/" + items().length + " — 学习台";
    else if (S.view === "result") document.title = s.short + " · 第 " + (S.result.gi + 1) + " 组答案 — 学习台";
    else if (S.view === "groups") document.title = s.short + " · " + type().name + " — 学习台";
    else document.title = s.name + " — 学习台";
  }

  /* ---------- 动作 ---------- */
  function selectSubject(id) {
    S.subjectId = id;
    S.view = "dashboard";
    var s = subject();
    if (!s.majorIds || s.majorIds.indexOf(S.majorId) < 0) {
      if (s.majorId) S.majorId = s.majorId;
    }
    if (S.state && S.state.ui) {
      S.state.ui.majorId = S.majorId;
      S.state.ui.subjectId = id;
      C.save(S.state);
    }
    var first = null;
    for (var i = 0; i < s.types.length; i++) if (C.count(id, s.types[i].key) > 0) { first = s.types[i].key; break; }
    S.typeKey = first || (s.types[0] ? s.types[0].key : null);
    render();
  }

  function selectMajor(id) {
    S.majorId = id;
    if (S.state && S.state.ui) {
      S.state.ui.majorId = id;
      C.save(S.state);
    }
    var ms = C.subjectsOfMajor(id);
    var pick = null;
    for (var i = 0; i < ms.length; i++) if (!ms[i].pending) { pick = ms[i]; break; }
    if (!pick) pick = ms[0] || null;
    if (pick) selectSubject(pick.id);
    else { S.subjectId = null; S.typeKey = null; S.view = "dashboard"; render(); }
  }

  function selectType(key) {
    S.typeKey = key;
    S.view = "groups";
    S.filter = "all";
    render();
  }

  function openGroup(gi) {
    S.gi = gi;
    S.idx = 0;
    S.view = "quiz";
    S.filter = "all";
    S.draft = {};
    var its = items();
    for (var i = 0; i < its.length; i++) {
      var rec = S.state.answers[C.qid(S.subjectId, S.typeKey, gi, i)];
      if (rec && rec.ua != null) S.draft[i] = rec.ua;
    }
    S.focusInput = true;
    render();
  }

  function storeAnswer(i, val) {
    var qid = C.qid(S.subjectId, S.typeKey, S.gi, i);
    var rec = S.state.answers[qid] || { ua: val, ok: null, at: 0 };
    rec.ua = val;
    if (type().kind !== "essay") rec.ok = C.judge(S.subjectId, S.typeKey, items()[i], val);
    rec.at = Date.now();
    S.state.answers[qid] = rec;
    C.save(S.state);
  }

  function submitGroup() {
    var t = type();
    var its = items();
    var score = 0, mastered = 0;
    for (var i = 0; i < its.length; i++) {
      var ua = S.draft[i] == null ? "" : String(S.draft[i]);
      var rec = S.state.answers[C.qid(S.subjectId, S.typeKey, S.gi, i)] || { ua: ua, ok: null, at: 0 };
      rec.ua = ua;
      if (t.kind !== "essay") rec.ok = C.judge(S.subjectId, S.typeKey, its[i], ua);
      rec.at = Date.now();
      S.state.answers[C.qid(S.subjectId, S.typeKey, S.gi, i)] = rec;
      if (rec.ok === true) { if (t.kind === "essay") mastered++; else score++; }
    }
    C.recordGroup(S.state, S.subjectId, S.typeKey, S.gi, t.kind === "essay" ? mastered : score, its.length);
    S.result = buildResult(S.gi);
    S.view = "result";
    S.filter = "all";
    render();
  }

  function back() {
    if (S.view === "quiz" || S.view === "result") { S.view = "groups"; render(); }
    else if (S.view === "groups") { S.view = "dashboard"; render(); }
  }

  /* ---------- 事件 ---------- */
  function bind() {
    document.addEventListener("change", function (e) {
      if (e.target && e.target.id === "majorSelect") selectMajor(e.target.value);
    });
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-act]");
      if (!t) return;
      var act = t.getAttribute("data-act");
      if (act === "subject") { selectSubject(t.getAttribute("data-id")); }
      else if (act === "type") { selectType(t.getAttribute("data-key")); }
      else if (act === "dashboard") { S.view = "dashboard"; render(); }
      else if (act === "groups") { S.view = "groups"; render(); }
      else if (act === "open-group") { openGroup(parseInt(t.getAttribute("data-gi"), 10)); }
      else if (act === "view-result") {
        var gi = parseInt(t.getAttribute("data-gi"), 10);
        S.gi = gi;
        S.result = buildResult(gi);
        S.view = "result";
        render();
      }
      else if (act === "pick") {
        S.draft[S.idx] = t.getAttribute("data-v");
        storeAnswer(S.idx, S.draft[S.idx]);
        render();
      }
      else if (act === "prev") { if (S.idx > 0) { S.idx--; S.focusInput = true; render(); } }
      else if (act === "next") { if (S.idx < items().length - 1) { S.idx++; S.focusInput = true; render(); } }
      else if (act === "jump") { S.idx = parseInt(t.getAttribute("data-i"), 10); S.focusInput = true; render(); }
      else if (act === "submit") { if (answeredCount() >= items().length) submitGroup(); }
      else if (act === "next-group") { openGroup(S.result.gi + 1); }
      else if (act === "redo") {
        C.resetGroup(S.state, S.subjectId, S.typeKey, S.result.gi);
        openGroup(S.result.gi);
      }
      else if (act === "filter") { S.filter = t.getAttribute("data-v"); render(); }
      else if (act === "mark") {
        var idx = parseInt(t.getAttribute("data-i"), 10);
        var v = t.getAttribute("data-v") === "1";
        var qid = C.qid(S.subjectId, S.typeKey, S.result.gi, idx);
        var rec = S.state.answers[qid] || { ua: "", ok: null, at: 0 };
        rec.ok = v;
        S.state.answers[qid] = rec;
        var mastered = 0;
        var its = C.groupItems(S.subjectId, S.typeKey, S.result.gi);
        for (var i = 0; i < its.length; i++) {
          var r = S.state.answers[C.qid(S.subjectId, S.typeKey, S.result.gi, i)];
          if (r && r.ok === true) mastered++;
        }
        C.recordGroup(S.state, S.subjectId, S.typeKey, S.result.gi, mastered, its.length);
        S.result = buildResult(S.result.gi);
        render();
      }
      else if (act === "reset-subject") {
        confirmDialog("清空本科目记录？", "已练题目、组得分都会清空，题目本身不动。", "清空").then(function (ok) {
          if (!ok) return;
          C.resetSubject(S.state, S.subjectId);
          render(); toast("已清空本科目记录");
        });
      }
      else if (act === "reset-type") {
        confirmDialog("清空本题型记录？", "这一题型的作答与组得分会清空。", "清空").then(function (ok) {
          if (!ok) return;
          var gc = C.groupCount(S.subjectId, S.typeKey);
          for (var gi = 0; gi < gc; gi++) C.resetGroup(S.state, S.subjectId, S.typeKey, gi);
          render(); toast("已清空本题型记录");
        });
      }
      else if (act === "export") { exportProgress(); }
      else if (act === "import") { el("importFile").click(); }
      else if (act === "reload") { location.reload(); }
    });

    document.addEventListener("click", function (e) {
      var h = e.target.closest("[data-host]");
      if (!h) return;
      var cmd = h.getAttribute("data-host");
      if (window.chrome && window.chrome.webview) window.chrome.webview.postMessage(cmd);
      else toast("这个按钮只在桌面版里有效");
    });

    document.addEventListener("input", function (e) {
      var t = e.target;
      if (t && t.id === "ans") {
        S.draft[S.idx] = t.value;
        storeAnswer(S.idx, t.value);
        // 局部更新，避免输入过程中重建 DOM
        var btn = document.querySelector(".sheet .btn.wide");
        var its = items();
        var done = answeredCount();
        if (btn) {
          if (done >= its.length) { btn.disabled = false; btn.textContent = "交卷并查看答案"; }
          else { btn.disabled = true; btn.textContent = "还有 " + (its.length - done) + " 题未作答"; }
        }
        var sum = document.querySelector(".sheet-sum span");
        if (sum) sum.textContent = "已答 " + done + " / " + its.length;
        var pill = document.querySelector(".top-right .pill b");
        if (pill) pill.textContent = done;
        var sub = document.querySelector(".page-sub");
        if (sub) sub.textContent = "第 " + (S.idx + 1) + " / " + its.length + " 题 · 已答 " + done + " · 交卷后才给答案";
        var cur = document.querySelector(".sheet-grid .dot.cur");
        if (cur) cur.classList.toggle("filled", t.value.length > 0);
        updateTitle();
      }
    });

    el("importFile").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result));
          if (!data || typeof data !== "object" || !data.answers) throw new Error("格式不对");
          C.save(data);
          S.state = C.load();
          render();
          toast("进度已导入");
        } catch (err) {
          toast("导入失败：不是有效的进度文件");
        }
        e.target.value = "";
      };
      reader.readAsText(f, "utf-8");
    });

    document.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = parseInt(b.getAttribute("data-zoom"), 10);
        setZoom(S.zoom + d * 0.05);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (!el("modalMask").hidden) {
        if (e.key === "Escape") el("modalCancel").click();
        if (e.key === "Enter") el("modalOk").click();
        return;
      }
      if (e.key === "Escape") {
        if (S.view === "quiz" || S.view === "result" || S.view === "groups") { back(); e.preventDefault(); }
        return;
      }
      if (S.view === "result" && e.key === "Enter") {
        e.preventDefault();
        if (S.result.gi + 1 < C.groupCount(S.subjectId, S.result.typeKey)) openGroup(S.result.gi + 1);
        return;
      }
      if (S.view !== "quiz") return;

      var typing = e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
      if (e.key === "Enter") {
        e.preventDefault();
        if ((e.ctrlKey || e.metaKey)) { if (answeredCount() >= items().length) submitGroup(); return; }
        if (e.shiftKey) { if (S.idx > 0) { S.idx--; S.focusInput = true; render(); } return; }
        if (S.idx < items().length - 1) { S.idx++; S.focusInput = true; render(); }
        return;
      }
      if (typing) return;
      if (e.key === "ArrowLeft") { if (S.idx > 0) { S.idx--; render(); } return; }
      if (e.key === "ArrowRight") { if (S.idx < items().length - 1) { S.idx++; render(); } return; }
      var t = type();
      var k = e.key.toLowerCase();
      if (t.kind === "choice") {
        var n = "1234".indexOf(k) >= 0 ? parseInt(k, 10) - 1 : "abcd".indexOf(k);
        if (n >= 0 && n < items()[S.idx].o.length) {
          S.draft[S.idx] = String(n);
          storeAnswer(S.idx, String(n));
          render();
        }
      } else if (t.kind === "tf") {
        if (k === "t" || k === "1") { S.draft[S.idx] = "T"; storeAnswer(S.idx, "T"); render(); }
        if (k === "f" || k === "2") { S.draft[S.idx] = "F"; storeAnswer(S.idx, "F"); render(); }
      }
    });
  }

  function setZoom(z) {
    S.zoom = Math.min(1.3, Math.max(0.85, Math.round(z * 100) / 100));
    document.body.style.zoom = String(S.zoom);
    S.state.ui.zoom = S.zoom;
    C.save(S.state);
  }

  function exportProgress() {
    var stamp = new Date();
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    var name = "学习台进度-" + stamp.getFullYear() + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) + "-" + pad(stamp.getHours()) + pad(stamp.getMinutes()) + ".json";
    var blob = new Blob([JSON.stringify(S.state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    toast("已导出进度文件");
  }

  /* ---------- 启动 ---------- */
  function init(core) {
    C = core;
    els.majorSelect = el("majorSelect");
    els.majorIntro = el("majorIntro");
    els.subjNav = el("subjNav");
    els.typeNav = el("typeNav");
    els.typeLabel = el("typeLabel");
    els.crumb = el("crumb");
    els.topRight = el("topRight");
    els.pane = el("pane");
    els.footNote = el("footNote");

    S.state = C.load();
    S.zoom = S.state.ui && S.state.ui.zoom ? S.state.ui.zoom : 1;
    document.body.style.zoom = String(S.zoom);

    var ls = C.list();
    if (!ls.length) {
      els.pane.innerHTML = '<div class="empty">没有加载到任何题库，检查 web/banks/index.json。</div>';
      return;
    }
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
    var pick = savedSubject || null;
    if (!pick) {
      var pool = S.majorId ? C.subjectsOfMajor(S.majorId) : ls;
      for (var i = 0; i < pool.length; i++) if (!pool[i].pending) { pick = pool[i]; break; }
      if (!pick) pick = pool[0] || ls[0];
    }
    if (pick && !S.majorId) S.majorId = pick.majorId || null;
    bind();
    selectSubject(pick.id);
    var tot = C.totals(S.state);
    els.footNote.textContent = "本地记录 · " + ls.length + " 个科目 / " + tot.total + " 题";
    showVersion();
  }

  // 版本号由 build.ps1 写进 web/version.json，界面自动显示，不用改代码
  function showVersion() {
    try {
      fetch("version.json", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (v) {
          if (!v || !v.versionName) return;
          els.footNote.textContent += " · v" + v.versionName;
        })
        .catch(function () { });
    } catch (e) { }
  }

  window.StudyBoot().then(init).catch(function (err) {
    var pane = document.getElementById("pane");
    if (pane) pane.innerHTML = '<div class="empty">题库加载失败：' + (err && err.message ? err.message : err) + "</div>";
    console.error(err);
  });
})();
