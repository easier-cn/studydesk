// 校验 content/：node tools/validate-content.mjs
import { loadContent } from "./content-lib.mjs";

const result = loadContent();
for (const bank of result.banks) {
  const counts = Object.entries(bank.data ?? {})
    .map(([key, arr]) => `${key}=${Array.isArray(arr) ? arr.length : 0}`)
    .join(" ");
  console.log(`${bank.meta.pending ? "pending" : "ok     "} ${bank.id} (${bank.meta.name}) ${counts}`);
}
for (const major of result.majors) console.log(`major   ${major.id} (${major.name}) courses=${major.courses.join(",") || "—"}`);
if (result.problems.length) {
  for (const problem of result.problems) console.error(`问题：${problem}`);
  console.error(`\n内容校验失败：${result.problems.length} 条问题`);
  process.exit(1);
}
console.log(`\n内容校验通过：${result.majors.length} 个专业 / ${result.banks.length} 门课程`);
