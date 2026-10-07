import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ACID_BASE_SPECIATION`),
      (n = `acid-base-speciation-v1`),
      (r = {
        pKa1: { kind: `number`, defaultValue: 6.35, min: 0, max: 6.5 },
        pKa2: { kind: `number`, defaultValue: 10.33, min: 7.5, max: 14 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = { ...i.parameters.pKa1, step: 0.01 }),
      (s = { ...i.parameters.pKa2, step: 0.01 }),
      (c = { defaultValue: 7, min: 0, max: 14, step: 0.01 }),
      (l = (e, t, n) => Math.min(n, Math.max(t, e))),
      (u = (e, t) => (Number.isFinite(e) ? e : t)),
      (d = (e) => ({
        pKa1: l(u(e.pKa1, o.defaultValue), o.min, o.max),
        pKa2: l(u(e.pKa2, s.defaultValue), s.min, s.max),
        pH: l(u(e.pH, c.defaultValue), c.min, c.max),
      })),
      (f = (e, t, n) => {
        let r = 10 ** (e - t),
          i = 10 ** (2 * e - t - n),
          a = 1 + r + i;
        return { h2a: 1 / a, ha: r / a, a: i / a };
      }),
      (p = (e) => {
        let t = d(e),
          n = f(t.pH, t.pKa1, t.pKa2),
          r =
            n.h2a >= n.ha && n.h2a >= n.a ? `H2A` : n.ha >= n.a ? `HA-` : `A2-`;
        return { ...t, fractions: n, predominant: r };
      }),
      (m = (e, t, n) =>
        Array.from({ length: 281 }, (r, i) => {
          let a = i / 20;
          return { x: a, y: f(a, e, t)[n] };
        })));
  }))();
}
export { m as a, i as c, p as i, o as n, h as o, s as r, a as s, c as t };
//# sourceMappingURL=model-579301f7f78f.js.map
