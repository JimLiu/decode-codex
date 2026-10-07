import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `GAY_LUSSACS_LAW`),
      (n = `gay-lussacs-law-v1`),
      (r = `\\frac{P_1}{T_1}=\\frac{P_2}{T_2}`),
      (i = {
        initial_temperature_k: {
          kind: `number`,
          defaultValue: 300,
          min: 250,
          max: 400,
        },
        initial_pressure_kpa: {
          kind: `number`,
          defaultValue: 100,
          min: 50,
          max: 160,
        },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (o(),
      (s = a.parameters.initial_temperature_k),
      (c = a.parameters.initial_pressure_kpa),
      (l = { defaultValue: 450, min: 150, max: 600, step: 0.1 }),
      (u = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t),
      (d = (e) => ({
        initial_temperature_k: u(
          e.initial_temperature_k,
          s.defaultValue,
          s.min,
          s.max,
        ),
        initial_pressure_kpa: u(
          e.initial_pressure_kpa,
          c.defaultValue,
          c.min,
          c.max,
        ),
        finalTemperatureK: u(e.finalTemperatureK, l.defaultValue, l.min, l.max),
      })),
      (f = (e) => {
        let t = d(e),
          n = t.initial_pressure_kpa / t.initial_temperature_k,
          r = n * t.finalTemperatureK,
          i = t.finalTemperatureK / t.initial_temperature_k;
        return {
          ...t,
          pressurePerKelvin: n,
          finalPressureKpa: r,
          temperatureRatio: i,
          direction: i > 1 ? `heating` : i < 1 ? `cooling` : `unchanged`,
        };
      }));
  }))();
}
export { a, o as i, f as n, p as r, l as t };
//# sourceMappingURL=model-235829f7022e.js.map
