// 核心与两端生成物测试：node tools/test-content.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { ROOT } from "./content-lib.mjs";

const coreFile = path.join(ROOT, "app", "pc", "web", "js", "core.js");
const coreCode = fs.readFileSync(coreFile, "utf8");

function makeSandbox() {
  const store = new Map();
  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  };
  const sandbox = { window: { localStorage }, console };
  vm.createContext(sandbox);
  vm.runInContext(coreCode, sandbox, { filename: coreFile });
  return sandbox;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function checkCore(sandbox, label) {
  const C = sandbox.window.StudyCore;
  assert(C, `${label}: StudyCore 未注册`);
  assert(C.listMajors().length >= 5, `${label}: 专业数应至少有 5 个`);
  assert(C.list().length >= 6, `${label}: 课程数应至少有 6 门`);
  assert(C.subjectsOfMajor("software-engineering").length >= 2, `${label}: 软件工程应至少有 2 门课程`);
  const shared = C.list().find((item) => Array.isArray(item.majorIds) && item.majorIds.length > 1);
  if (shared) {
    for (const majorId of shared.majorIds) {
      assert(
        C.subjectsOfMajor(majorId).some((item) => item.id === shared.id),
        `${label}: 共享课程 ${shared.id} 未出现在专业 ${majorId}`
      );
    }
    assert(C.list().filter((item) => item.id === shared.id).length === 1, `${label}: 共享课程 ${shared.id} 被重复注册`);
  }
  const focs = C.get("focs");
  assert(focs && focs.majorId === "software-engineering", `${label}: focs 专业归属错误`);
  const counts = ["blank", "choice", "tf", "calc", "essay"].map((key) => C.count("focs", key));
  assert(counts.join(",") === "100,140,70,50,40", `${label}: focs 题量错误 ${counts.join(",")}`);
  const firstChoice = C.bank("focs", "choice")[0];
  assert(C.judge("focs", "choice", firstChoice, String(firstChoice.a)) === true, `${label}: 选择题判分失败`);
  assert(C.judge("focs", "tf", { a: false }, "F") === true, `${label}: 判断题判分失败`);
  assert(C.judge("focs", "blank", { a: ["Software"] }, " software ") === true, `${label}: 填空题判分失败`);
  const state = C.emptyState();
  const item = C.bank("focs", "blank")[0];
  state.answers[C.qid("focs", "blank", 0, 0)] = { ua: item.a[0], ok: C.judge("focs", "blank", item, item.a[0]) };
  C.recordGroup(state, "focs", "blank", 0, 1, 10);
  const stats = C.typeStats(state, "focs", "blank");
  assert(stats.answered === 1 && stats.right === 1 && stats.doneGroups === 1, `${label}: 统计错误`);
  const totals = C.totals(state);
  const expectedTotal = C.list().reduce(
    (sum, item) => sum + C.typesOf(item.id).reduce((n, type) => n + C.count(item.id, type.key), 0),
    0
  );
  assert(totals.total === expectedTotal && expectedTotal >= 320, `${label}: 总题量统计错误 ${totals.total}/${expectedTotal}`);
  console.log(`${label}: 专业 ${C.listMajors().length} / 课程 ${C.list().length} / 总题量 ${expectedTotal}，判分与统计通过`);
}

/* PC：按 loader 的顺序加载生成后的 web/banks */
{
  const sandbox = makeSandbox();
  const pcWeb = path.join(ROOT, "app", "pc", "web");
  const index = JSON.parse(fs.readFileSync(path.join(pcWeb, "banks", "index.json"), "utf8"));
  sandbox.window.StudyCore.setMajors(index.majors);
  for (const metaFile of index.subjects) {
    vm.runInContext(fs.readFileSync(path.join(pcWeb, metaFile), "utf8"), sandbox, { filename: metaFile });
  }
  const banks = sandbox.window.STUDY_BANKS || {};
  for (const id of Object.keys(banks)) {
    for (const file of banks[id].files || []) {
      vm.runInContext(fs.readFileSync(path.join(pcWeb, file), "utf8"), sandbox, { filename: file });
    }
    sandbox.window.StudyCore.register(banks[id]);
  }
  checkCore(sandbox, "PC");
}

/* Android：core.js 后加载 catalog.js */
{
  const sandbox = makeSandbox();
  const catalogFile = path.join(ROOT, "app", "android", "app", "assets", "js", "catalog.js");
  vm.runInContext(fs.readFileSync(catalogFile, "utf8"), sandbox, { filename: catalogFile });
  sandbox.window.StudyCore.setMajors(sandbox.window.STUDY_MAJORS || []);
  const banks = sandbox.window.STUDY_BANKS || {};
  for (const id of Object.keys(banks)) sandbox.window.StudyCore.register(banks[id]);
  checkCore(sandbox, "Android");
}

console.log("\n核心与生成物测试通过");
