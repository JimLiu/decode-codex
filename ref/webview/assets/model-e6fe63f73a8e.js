import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, n } from "./adaptive-slider-field-38d0711e14bf.js";
var r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((r = `LOGARITHM_INVERSE_EXPONENTIAL`),
      (i = `logarithm-inverse-exponential-v1`),
      (a = `b^x = y \\Longleftrightarrow \\log_b(y) = x`),
      (o = {
        base: { kind: `number`, defaultValue: 2, min: 1.2, max: 4 },
        input: { kind: `number`, defaultValue: 1.2, min: -1.5, max: 1.5 },
      }),
      (s = {
        type: r,
        version: 3,
        thumbnailAssetKey: i,
        canonicalFormula: a,
        parameters: o,
      }));
  }))();
}
var l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      c(),
      (l = s.parameters.base),
      (u = s.parameters.input),
      (d = { baseMin: 1.2, baseMax: 4, step: 0.1 }),
      (f = { baseMin: -1.5, baseMax: 1.5, step: 0.1 }),
      (p = { base: l.defaultValue, input: u.defaultValue }),
      (m = { xMin: -3, xMax: 9, yMin: -3, yMax: 9 }),
      (h = (e) => ({ base: t(e.base, l), input: t(e.input, u) })),
      (g = (e) => {
        let { base: t, input: n } = h(e),
          r = t ** n;
        return {
          base: t,
          input: n,
          output: r,
          exponentialPoint: { x: n, y: r },
          logarithmPoint: { x: r, y: n },
        };
      }),
      (_ = (e) => e.toFixed(2).replace(/\.?0+$/, ``)));
  }))();
}
export {
  u as a,
  _ as c,
  c as d,
  s as f,
  m as i,
  v as l,
  d as n,
  f as o,
  p as r,
  g as s,
  l as t,
  h as u,
};
//# sourceMappingURL=model-e6fe63f73a8e.js.map
