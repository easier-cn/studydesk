/* 题库加载器：读 banks/index.json → 注入科目元信息 → 注入题库文件 → 注册到 StudyCore
   新增科目不需要改这里，也不需要重新编译 exe。 */
(function (root) {
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(src); };
      s.onerror = function () { reject(new Error("题库文件加载失败：" + src)); };
      document.head.appendChild(s);
    });
  }

  function boot() {
    return fetch("banks/index.json", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("找不到 banks/index.json");
        return r.json();
      })
      .then(function (idx) {
        var metas = idx.subjects || [];
        if (root.StudyCore && root.StudyCore.setMajors) {
          root.StudyCore.setMajors(idx.majors || []);
        }
        return metas.reduce(function (p, path) {
          return p.then(function () { return loadScript(path); });
        }, Promise.resolve());
      })
      .then(function () {
        var banks = root.STUDY_BANKS || {};
        var ids = Object.keys(banks);
        return ids.reduce(function (p, id) {
          return p.then(function () {
            var spec = banks[id];
            var files = spec.files || [];
            return files.reduce(function (q, f) {
              return q.then(function () { return loadScript(f); });
            }, Promise.resolve()).then(function () {
              try {
                root.StudyCore.register(spec);
              } catch (e) {
                console.error("科目注册失败", id, e);
              }
            });
          });
        }, Promise.resolve());
      })
      .then(function () { return root.StudyCore; });
  }

  root.StudyBoot = boot;
})(window);
