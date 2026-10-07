import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((t = { min: 0, max: 36, step: 1, optimal: 18 }),
      (n = { externalityType: `negative`, policySize: 6 }),
      (r = { quantityMin: 0, quantityMax: 100, valueMin: 0, valueMax: 100 }),
      (i = 82),
      (a = 64),
      (o = 0.7),
      (s = 18),
      (c = 0.5),
      (l = t.optimal),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e) => ({
        externalityType:
          e.externalityType === `positive` ? `positive` : `negative`,
        policySize: Number.isFinite(e.policySize)
          ? u(e.policySize, t.min, t.max)
          : n.policySize,
      })),
      (f = (e, t) => (t === `positive` ? a : i) - o * e),
      (p = (e, t) => f(e, t) + (t === `positive` ? l : 0)),
      (m = (e) => s + c * e),
      (h = (e, t) => m(e) + (t === `negative` ? l : 0)),
      (g = (e, t) => (e - t) / 1.2),
      (_ = (e) => {
        let t = d(e),
          n = t.externalityType === `negative`,
          r = n ? i : a,
          o = n ? i : a + l,
          c = s,
          u = n ? s + l : s,
          h = n ? r : r + t.policySize,
          _ = n ? c + t.policySize : c,
          v = g(r, c),
          y = g(h, _),
          b = g(o, u),
          x = n ? f(y, t.externalityType) : m(y),
          S = p(b, t.externalityType),
          C = Math.abs(y - b),
          w =
            Math.abs(t.policySize - l) < 0.01
              ? `exact`
              : t.policySize < l
                ? `short`
                : `overshoot`;
        return {
          type: t.externalityType,
          policySize: t.policySize,
          optimalPolicy: l,
          privateQuantity: v,
          policyQuantity: y,
          socialQuantity: b,
          policyValue: x,
          socialValue: S,
          gap: C,
          status: w,
        };
      }));
  }))();
}
export {
  f as a,
  h as c,
  _ as i,
  v as l,
  n,
  m as o,
  t as r,
  p as s,
  r as t,
  d as u,
};
//# sourceMappingURL=model-8e03f56687a2.js.map
