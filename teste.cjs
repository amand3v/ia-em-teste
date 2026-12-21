// Respostas de controle sintéticas, sem consultas a modelos.
const assert = require("node:assert/strict");
const html = require("node:fs").readFileSync(__dirname + "/index.html", "utf8");
const script = html.split("<script>")[1].split("</script>")[0];
new Function(script);
const { grade, total, data } = new Function(
  script.slice(0, script.indexOf("function update()")) +
    ";return {grade,total,data}",
)();
const f = (a) =>
  a.reduce((s, x, i) => s + (i % 2 === 0 && x > 0 ? x : 0), 0) -
  new Set(a).size;
const cases = [
  (x) => 6 < x && x <= 12,
  (x) => 6 <= x && x < 12,
  (x) => x >= 6 || x <= 12,
  (x) => 5 < x && x < 13,
];
const checks = [
  [[], [3, 3, 3, 3], [-1, 4, 2, 4, 0], [5, 0, 5, -1, 2, 2, 1]].map(f),
  [..."BACB"],
  cases.map(
    (fn) =>
      [4, 5, 6, 7, 11, 12, 13, 14].find((x) => fn(x) !== (x >= 6 && x <= 12)) ??
      null,
  ),
  [..."BEDC"],
];
assert.equal(total(0), "Pendente");
for (let i = 0; i < 8; i++)
  data.answers[i] = JSON.stringify(checks[Math.floor(i / 2)]);
for (let j = 0; j < 2; j++) assert.equal(total(j), "16/16");
data.answers[0] = '[0,5,-2,"8"]';
assert.equal(grade(0).n, 3);
assert.equal(total(0), "15/16");
for (const bad of ["abc", "[0,5]", "{}", "null", "[0,5,-2,8,1]"]) {
  data.answers[0] = bad;
  assert.equal(grade(0).n, 0);
}
assert.equal(total(1), "16/16");
console.log("OK • gabaritos, totais, tipo, formato e ausências");
