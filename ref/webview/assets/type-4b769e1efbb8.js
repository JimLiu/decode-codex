import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `OHMS_LAW`),
      (n = `ohms-law-v1`),
      (r = `I = \\frac{V}{R}`),
      (i = [
        `V = IR`,
        `V = I \\cdot R`,
        `V = I \\times R`,
        `\\Delta V = IR`,
        `u = ri`,
        `v=ri`,
        `ir=v`,
        `ri=v`,
        `i=\\Delta V/R`,
        `i=(1/r)v`,
        `i=v(1/r)`,
        `i=1/r(v)`,
        `r=v/i`,
        `r=\\Delta V/i`,
        `ri=u`,
        `i=u/r`,
        `i=(1/r)u`,
        `i=u(1/r)`,
        `i=1/r(u)`,
        `r=u/i`,
        `i=(v-v)/r`,
        `(v-v)/r=i`,
        `r=(v-v)/i`,
        `(v-v)/i=r`,
      ]),
      (a = {
        voltage: { kind: `number`, defaultValue: 12, min: 0, max: 1e3 },
        resistance: { kind: `number`, defaultValue: 6, min: 0.1, max: 1e5 },
      }),
      (o = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-4b769e1efbb8.js.map
