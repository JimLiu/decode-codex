import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = { pressureAtm: 1, volumeLiters: 12, temperatureKelvin: 300 }),
      (n = { min: 0.7, max: 1.6, step: 0.05, defaultValue: 1.3 }),
      (r = { min: 240, max: 420, step: 10, defaultValue: 330 }),
      (i = 0.8),
      (a = 2.4),
      (o = (e, t, n, r) =>
        typeof e != `number` || !Number.isFinite(e)
          ? r
          : Math.min(Math.max(e, t), n)),
      (s = () => ({
        pressure2Atm: n.defaultValue,
        temperature2Kelvin: r.defaultValue,
      })),
      (c = (e) => ({
        pressure2Atm: o(e.pressure2Atm, n.min, n.max, n.defaultValue),
        temperature2Kelvin: o(
          e.temperature2Kelvin,
          r.min,
          r.max,
          r.defaultValue,
        ),
      })),
      (l = (e) => {
        let n = c(e),
          r =
            (t.pressureAtm * t.volumeLiters * n.temperature2Kelvin) /
            (t.temperatureKelvin * n.pressure2Atm),
          i = (t.pressureAtm * t.volumeLiters) / t.temperatureKelvin,
          a = (n.pressure2Atm * r) / n.temperature2Kelvin;
        return { ...n, volume2Liters: r, state1Ratio: i, state2Ratio: a };
      }),
      (u = (e) => Math.min(Math.max(e / 26, 0), 1)),
      (d = (e) => (e - n.min) / (n.max - n.min)),
      (f = (e) =>
        e < t.temperatureKelvin
          ? `cooling`
          : e > t.temperatureKelvin
            ? `heating`
            : `same`),
      (p = (e) => {
        let n = Math.min(Math.max(e, r.min), r.max);
        if (n <= t.temperatureKelvin) {
          let e = (n - r.min) / (t.temperatureKelvin - r.min);
          return i + e * 1.5999999999999999;
        }
        let o = (n - t.temperatureKelvin) / (r.max - t.temperatureKelvin);
        return a + o * 3.6;
      }));
  }))();
}
export {
  d as a,
  u as c,
  l as d,
  s as i,
  m as l,
  t as n,
  p as o,
  r,
  f as s,
  n as t,
  c as u,
};
//# sourceMappingURL=model-a1c2220761f3.js.map
