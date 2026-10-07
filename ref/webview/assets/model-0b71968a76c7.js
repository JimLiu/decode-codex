import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EQUILIBRIUM_CONCENTRATION_GRAPH`),
      (n = `equilibrium-concentration-graph-v1`),
      (r = {
        equilibrium_constant: {
          kind: `number`,
          defaultValue: 2,
          min: 0.25,
          max: 4,
        },
        initial_total_concentration: {
          kind: `number`,
          defaultValue: 1,
          min: 0.5,
          max: 2,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = { ...i.parameters.equilibrium_constant, step: 0.25 }),
      (s = { ...i.parameters.initial_total_concentration, step: 0.1 }),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? c(e, t.min, t.max)
          : t.defaultValue),
      (u = (e) => ({
        equilibrium_constant: l(e.equilibrium_constant, o),
        initial_total_concentration: l(e.initial_total_concentration, s),
        addition: +(e.addition >= 0.5),
      })),
      (d = (e) => 1 - (1 - e) ** 3),
      (f = (e, t, n, r, i) =>
        Array.from({ length: i + 1 }, (a, o) => {
          let s = o / i;
          return { x: e + (t - e) * s, y: n + (r - n) * d(s) };
        })),
      (p = (e) => {
        let t = u(e),
          n = t.equilibrium_constant,
          r = t.initial_total_concentration,
          i = r * 0.5,
          a = r / (1 + n),
          o = r - a,
          s = r + i,
          c = s / (1 + n),
          l = s - c,
          d = +(t.addition === 1),
          p = a + (d === 0 ? i : 0),
          m = o + (d === 1 ? i : 0);
        return {
          equilibriumConstant: n,
          initialTotal: r,
          addedAmount: i,
          addition: d,
          initialA: a,
          initialB: o,
          finalA: c,
          finalB: l,
          immediateA: p,
          immediateB: m,
          reactantCurve: [
            ...f(0, 32, r, a, 32),
            { x: 58, y: a },
            { x: 58, y: p },
            ...f(58, 86, p, c, 28).slice(1),
            { x: 110, y: c },
          ],
          productCurve: [
            ...f(0, 32, 0, o, 32),
            { x: 58, y: o },
            { x: 58, y: m },
            ...f(58, 86, m, l, 28).slice(1),
            { x: 110, y: l },
          ],
        };
      }));
  }))();
}
export { u as a, m as i, s as n, a as o, p as r, i as s, o as t };
//# sourceMappingURL=model-0b71968a76c7.js.map
