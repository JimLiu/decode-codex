import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = { min: 5, max: 15, step: 0.1 }),
      (n = { ...t, label: `a`, defaultValue: 15 }),
      (r = { ...t, label: `b`, defaultValue: 15 }),
      (i = { properties: { a: n, b: r } }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((o = `PYTHAGOREAN_THEOREM`),
      (s = `pythagorean-v1`),
      (c = `a^2 + b^2 = c^2`),
      (l = [
        `c^2 = a^2 + b^2`,
        `c = \\sqrt{a^2 + b^2}`,
        `c = \\sqrt{(a^2 + b^2)}`,
      ]),
      (u = {
        a: { kind: `number`, defaultValue: 15, min: 0.01, max: 1e4 },
        b: { kind: `number`, defaultValue: 15, min: 0.01, max: 1e4 },
      }),
      (d = {
        type: o,
        version: 4,
        thumbnailAssetKey: s,
        canonicalFormula: c,
        canonicalFormulaAliases: l,
        parameters: u,
      }));
  }))();
}
export { i as a, r as i, d as n, a as o, n as r, f as t };
//# sourceMappingURL=type-8d5332dc0d4a.js.map
