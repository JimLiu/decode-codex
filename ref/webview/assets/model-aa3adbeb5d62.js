import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `Q_VS_K`),
      (n = `q-vs-k-v2`),
      (r = {
        equilibrium_constant: {
          kind: `number`,
          defaultValue: 1,
          min: 1e-100,
          max: 1e100,
        },
        initial_reaction_quotient: {
          kind: `number`,
          defaultValue: 0.1,
          min: 0,
          max: 1e101,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = i.parameters.equilibrium_constant),
      (s = i.parameters.initial_reaction_quotient),
      (c = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (l = (e, t, n) => Math.min(n, Math.max(t, e))),
      (u = {
        equilibrium_constant: o.defaultValue,
        initial_reaction_quotient: s.defaultValue,
      }),
      (d = (e) => ({
        equilibrium_constant: l(
          c(e.equilibrium_constant, o.defaultValue),
          o.min,
          o.max,
        ),
        initial_reaction_quotient: l(
          c(e.initial_reaction_quotient, s.defaultValue),
          s.min,
          s.max,
        ),
      })),
      (f = (e, t) => (e < t ? `below` : e > t ? `above` : `equal`)),
      (p = (e) => (e < 0 ? `below` : e > 0 ? `above` : `equal`)),
      (m = (e, t) => {
        let n = d(e),
          r = p(t),
          i =
            r === `below`
              ? n.equilibrium_constant / 10
              : r === `above`
                ? n.equilibrium_constant * 10
                : n.equilibrium_constant;
        return { ...n, initial_reaction_quotient: l(i, s.min, s.max) };
      }),
      (h = (e) =>
        Array.from({ length: 49 }, (t, n) => {
          let r = (6 * n) / 48;
          return {
            x: r,
            y:
              1 +
              ((e === `below` ? 0.16 : e === `above` ? 1.84 : 1) - 1) *
                Math.exp(-r / 1.55),
          };
        })),
      (g = (e) => {
        let t = d(e);
        return {
          values: t,
          relation: f(t.initial_reaction_quotient, t.equilibrium_constant),
        };
      }));
  }))();
}
export { m as a, _ as i, g as n, a as o, h as r, i as s, u as t };
//# sourceMappingURL=model-aa3adbeb5d62.js.map
