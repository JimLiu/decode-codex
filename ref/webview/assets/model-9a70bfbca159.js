import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    ((t = { min: 0, max: 100, step: 1 }),
      (n = { temperature: 30, pressure: 25 }),
      (r = { temperature: 82, pressure: 78 }),
      (i = { temperature: 56, pressure: 54 }),
      (a = 0.75),
      (o = (e) => Math.min(t.max, Math.max(t.min, e))),
      (s = (e, t) => (Number.isFinite(e) ? o(e) : t)),
      (c = (e) => ({
        temperature: s(e.temperature, i.temperature),
        pressure: s(e.pressure, i.pressure),
      })),
      (l = (e) =>
        2 + (n.pressure - 2) * (Math.max(0, e) / n.temperature) ** 0.82),
      (u = (e) =>
        n.pressure +
        (r.pressure - n.pressure) *
          (Math.max(0, e - n.temperature) / (r.temperature - n.temperature)) **
            1.65),
      (d = (e) => n.temperature + (e - n.pressure) * 0.075),
      (f = l(t.min)),
      (p = d(t.max)),
      (m = (e, t) => Math.abs(e - t) <= a),
      (h = (e) => {
        let { temperature: t, pressure: i } = c(e);
        if (m(t, n.temperature) && m(i, n.pressure)) return `triple`;
        if (m(t, r.temperature) && m(i, r.pressure)) return `critical`;
        if (t < n.temperature) {
          let e = l(t);
          return m(i, e) ? `solid-gas` : i > e ? `solid` : `gas`;
        }
        if (i >= n.pressure && m(t, d(i))) return `solid-liquid`;
        if (i >= n.pressure && t < d(i)) return `solid`;
        if (t <= r.temperature) {
          let e = u(t);
          return m(i, e) ? `liquid-gas` : i > e ? `liquid` : `gas`;
        }
        return i >= r.pressure ? `supercritical` : `gas`;
      }),
      (g = (e) => {
        let t = s(e, i.pressure);
        return t < f
          ? `gas-only`
          : t < n.pressure
            ? `sublimation`
            : t === n.pressure
              ? `triple`
              : t < r.pressure
                ? `melting-vaporization`
                : t === r.pressure
                  ? `melting-critical`
                  : `melting-supercritical`;
      }),
      (_ = (e) => {
        let t = s(e, i.temperature);
        return t < n.temperature
          ? `deposition`
          : t === n.temperature
            ? `triple`
            : t <= p
              ? `condensation-freezing`
              : t < r.temperature
                ? `condensation`
                : t === r.temperature
                  ? `critical`
                  : `supercritical`;
      }),
      (v = (e, t, n, r = 36) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = e + ((t - e) * a) / r;
          return { x: o, y: n(o) };
        })));
  }))();
}
export {
  d as a,
  h as c,
  c as d,
  l as f,
  n as i,
  y as l,
  i as n,
  _ as o,
  u as p,
  t as r,
  g as s,
  r as t,
  v as u,
};
//# sourceMappingURL=model-9a70bfbca159.js.map
