import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = {
      label: `b`,
      min: 2,
      max: 20,
      step: 0.5,
      defaultValue: 8,
      thumbnailDefaultValue: 20,
    }),
      (n = {
        label: `h`,
        min: 2,
        max: 16,
        step: 0.5,
        defaultValue: 6,
        thumbnailDefaultValue: 16,
      }),
      (r = { properties: { base: t, height: n } }));
  }))();
}
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = `TRIANGLE_AREA`),
      (o = `triangle-area-v1`),
      (s = `A = \\frac{1}{2}bh`),
      (c = [
        `A = \\frac{1}{2} b h`,
        `a=bh/2`,
        `1/2bh=a`,
        `bh/2=a`,
        `1/2bh`,
        `b = \\frac{2A}{h}`,
        `h = \\frac{2A}{b}`,
      ]),
      (l = {
        base: { kind: `number`, defaultValue: 8, min: 0.01, max: 1e4 },
        height: { kind: `number`, defaultValue: 6, min: 0.01, max: 1e4 },
      }),
      (u = {
        type: a,
        version: 3,
        thumbnailAssetKey: o,
        canonicalFormula: s,
        canonicalFormulaAliases: c,
        parameters: l,
      }));
  }))();
}
export { r as a, n as i, u as n, i as o, t as r, d as t };
//# sourceMappingURL=type-cb23494cad1e.js.map
