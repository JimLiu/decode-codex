import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = [`methane`, `oxygen`, `carbon-monoxide`, `nitrogen`, `helium`]),
      (n = { min: 0, max: 30, step: 0.5, defaultValue: 20 }),
      (r = { min: 0.5, max: 2, step: 0.05, defaultValue: 1 }),
      (i = {
        methane: { at10: 1.9, at30: 1.3 },
        oxygen: { at10: 1.8, at30: 1.21 },
        "carbon-monoxide": { at10: 1.2, at30: 0.92 },
        nitrogen: { at10: 0.7, at30: 0.6 },
        helium: { at10: 0.4, at30: 0.38 },
      }),
      (a = (e, t, n) => Math.min(Math.max(e, t), n)),
      (o = (e, t) => (Number.isFinite(e) ? (e ?? t) : t)),
      (s = (e) => typeof e == `string` && t.some((t) => t === e)),
      (c = (e) => ({
        focus_gas: s(e.focus_gas) ? e.focus_gas : `oxygen`,
        temperature_c: a(o(e.temperature_c, n.defaultValue), n.min, n.max),
        partial_pressure_atm: a(
          o(e.partial_pressure_atm, r.defaultValue),
          r.min,
          r.max,
        ),
      })),
      (l = (e, t, n) => {
        let r = i[e],
          a = (r.at10 / r.at30) ** ((30 - t) / 20);
        return r.at30 * a * n;
      }),
      (u = (e) => {
        let n = c(e);
        return {
          ...n,
          results: t.map((e) => ({
            gas: e,
            concentrationMillimolar: l(
              e,
              n.temperature_c,
              n.partial_pressure_atm,
            ),
          })),
        };
      }));
  }))();
}
export { d as a, u as i, r as n, c as o, n as r, l as s, t };
//# sourceMappingURL=model-3fdea9ffafb6.js.map
