import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = {
      label: `r`,
      min: 0.5,
      max: 10,
      step: 0.1,
      defaultValue: 3,
      thumbnailDefaultValue: 10,
    }),
      (n = {
        label: `l`,
        min: 1,
        max: 15,
        step: 0.5,
        defaultValue: 6,
        thumbnailDefaultValue: 15,
      }),
      (r = { properties: { radius: t, slantHeight: n } }));
  }))();
}
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = `CONE_SURFACE_AREA`),
      (o = `cone-surface-area-v1`),
      (s = `A = \\pi r(r + l)`),
      (c = [
        `A = \\pi r (r + l)`,
        `A = \\pi r^2 + \\pi r l`,
        `A = \\pi r l + \\pi r^2`,
        `\\pi r (r + l) = A`,
        `\\pi r^2 + \\pi r l = A`,
        `\\pi r l + \\pi r^2 = A`,
      ]),
      (l = {
        radius: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
        slantHeight: { kind: `number`, defaultValue: 6, min: 0.01, max: 1e4 },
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
export { n as a, t as i, u as n, i as o, r, d as t };
//# sourceMappingURL=type-286f80bf78cd.js.map
