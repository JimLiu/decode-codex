import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = { min: 0, max: 20, step: 0.25, defaultValue: 6 }),
      (n = { min: 1, max: 8, step: 0.25, defaultValue: 4 }),
      (r = { min: 2, max: 10, step: 0.25, defaultValue: 8 }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e, t, n, r) => (Number.isFinite(e) ? i(e ?? t, n, r) : t)),
      (o = (e) => ({
        substrateConcentration: a(
          e.substrateConcentration,
          t.defaultValue,
          t.min,
          t.max,
        ),
        km: a(e.km, n.defaultValue, n.min, n.max),
        vmax: a(e.vmax, r.defaultValue, r.min, r.max),
      })),
      (s = ({ substrateConcentration: e, km: t, vmax: n }) =>
        e === 0 ? 0 : (n * e) / (t + e)),
      (c = (e) => {
        let t = o(e);
        return {
          ...t,
          reactionVelocity: s(t),
          halfVmax: t.vmax / 2,
          kmVelocity: s({ ...t, substrateConcentration: t.km }),
        };
      }));
  }))();
}
export { l as a, c as i, t as n, o, r, n as t };
//# sourceMappingURL=model-e1970db810b5.js.map
