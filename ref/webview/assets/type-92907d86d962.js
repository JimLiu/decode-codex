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
        label: `h`,
        min: 1,
        max: 20,
        step: 0.5,
        defaultValue: 8,
        thumbnailDefaultValue: 20,
      }),
      (r = { properties: { radius: t, height: n } }));
  }))();
}
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = `CONE_VOLUME`),
      (o = `cone-volume-v1`),
      (s = `V = \\frac{1}{3}\\pi r^2 h`),
      (c = [
        `V = \\frac{1}{3} \\pi r^2 h`,
        `V = \\frac{1}{3} \\pi h r^2`,
        `V = \\pi r^2 h / 3`,
        `V = \\pi h r^2 / 3`,
        `\\frac{1}{3} \\pi r^2 h = V`,
        `\\frac{1}{3} \\pi h r^2 = V`,
        `\\pi r^2 h / 3 = V`,
        `\\pi h r^2 / 3 = V`,
      ]),
      (l = {
        radius: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
        height: { kind: `number`, defaultValue: 8, min: 0.01, max: 1e4 },
      }),
      (u = {
        type: a,
        version: 4,
        thumbnailAssetKey: o,
        canonicalFormula: s,
        canonicalFormulaAliases: c,
        parameters: l,
      }));
  }))();
}
export { t as a, n as i, u as n, i as o, r, d as t };
//# sourceMappingURL=type-92907d86d962.js.map
