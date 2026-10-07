import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DELTA_G_K_E_RELATIONSHIP`),
      (n = `delta-g-k-e-relationship-v1`),
      (r = {
        standard_cell_potential_volts: {
          kind: `number`,
          defaultValue: 0.12,
          min: -0.3,
          max: 0.3,
        },
        electrons_transferred: {
          kind: `integer`,
          defaultValue: 2,
          min: 1,
          max: 6,
        },
        temperature_kelvin: {
          kind: `number`,
          defaultValue: 298.15,
          min: 250,
          max: 400,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters),
      (s = {
        ...o.standard_cell_potential_volts,
        step: 0.02,
        variable: String.raw`E^\circ_{\mathrm{cell}}`,
        unit: `V`,
      }),
      (c = { ...o.electrons_transferred, step: 1, variable: `n` }),
      (l = o.temperature_kelvin),
      (u = 96485.33212),
      (d = 8.314462618),
      (f = Math.LN10),
      (p = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t),
      (m = (e) => ({
        standard_cell_potential_volts: p(
          e.standard_cell_potential_volts,
          s.defaultValue,
          s.min,
          s.max,
        ),
        electrons_transferred: Math.round(
          p(e.electrons_transferred, c.defaultValue, c.min, c.max),
        ),
        temperature_kelvin: p(
          e.temperature_kelvin,
          l.defaultValue,
          l.min,
          l.max,
        ),
      })),
      (h = (e) => {
        let t = m(e),
          n = t.standard_cell_potential_volts,
          r = t.electrons_transferred,
          i = t.temperature_kelvin,
          a = (-r * u * n) / 1e3,
          o = (r * u * n) / (d * i),
          s = o / f,
          c = n > 0 ? `forward` : n < 0 ? `reverse` : `balanced`;
        return {
          ...t,
          deltaGKilojoules: n === 0 ? 0 : a,
          lnK: n === 0 ? 0 : o,
          log10K: n === 0 ? 0 : s,
          regime: c,
        };
      }));
  }))();
}
export { g as a, h as i, s as n, a as o, l as r, i as s, c as t };
//# sourceMappingURL=model-873e0c320c3b.js.map
