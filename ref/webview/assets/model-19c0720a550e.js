import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((t = [`data`, `line`, `predictions`, `residuals`]),
      (n = `data`),
      (r = { min: 0, max: 10, pointMin: 0.35, pointMax: 9.65 }),
      (i = 0.55),
      (a = 0.75),
      (o = { defaultValue: 19, min: 0, max: 1e6 }),
      (s = (e, t, n) => Math.min(n, Math.max(t, e))),
      (c = (e, t) =>
        Number.isFinite(e) ? s(Number(e), r.pointMin, r.pointMax) : t),
      (l = (e) => t.some((t) => t === e)),
      (u = (e) => (l(e) ? e : n)),
      (d = (e) =>
        Math.round(
          s(Number.isFinite(e) ? Number(e) : o.defaultValue, o.min, o.max),
        )),
      (f = (e) => {
        let t = d(e);
        return t >= o.max ? o.min : t + 1;
      }),
      (p = (e) => {
        let t = e >>> 0;
        return () => {
          t += 1831565813;
          let e = t;
          return (
            (e = Math.imul(e ^ (e >>> 15), e | 1)),
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (m = (e) => {
        let t = d(e),
          n = p(t),
          o = n() < 0.28 ? -1 : 1,
          c = o * (0.48 + n() * 0.38),
          l = o > 0 ? 1.1 + n() * 1.25 : 8.5 + n() * 0.65,
          u = n() < 0.5 ? -1 : 1;
        return Array.from({ length: 10 }, (e, t) => {
          let o = 0.75 + t * 0.92,
            d = s(o + (n() - 0.5) * 0.28, r.pointMin, r.pointMax),
            f = (t % 2 == 0 ? -1 : 1) * u * (i + n() * a),
            p = s(l + c * d + f, r.pointMin, r.pointMax);
          return { x: Number(d.toFixed(2)), y: Number(p.toFixed(2)) };
        });
      }),
      (h = m(o.defaultValue)),
      (g = (e) => {
        let t = d(e.seed);
        return {
          points: (Array.isArray(e.points) && e.points.length >= 2
            ? e.points.slice(0, 14)
            : m(t)
          ).map((e, t) => {
            let n = h[t % h.length] ?? h[h.length - 1];
            return { x: c(e?.x, n.x), y: c(e?.y, n.y) };
          }),
          focus: u(e.focus),
          seed: t,
        };
      }),
      (_ = (e) => {
        if (e.length === 0)
          return {
            slope: 0,
            intercept: 0,
            predicted: [],
            residuals: [],
            sse: 0,
            rSquared: 1,
          };
        let t = e.reduce((e, t) => e + t.x, 0) / e.length,
          n = e.reduce((e, t) => e + t.y, 0) / e.length,
          r = e.reduce((e, n) => e + (n.x - t) ** 2, 0),
          i = e.reduce((e, r) => e + (r.x - t) * (r.y - n), 0),
          a = r <= 2 ** -52 ? 0 : i / r,
          o = n - a * t,
          c = e.map((e) => o + a * e.x),
          l = e.map((e, t) => e.y - c[t]),
          u = l.reduce((e, t) => e + t * t, 0),
          d = e.reduce((e, t) => e + (t.y - n) ** 2, 0),
          f = d <= 2 ** -52 ? +(u <= 2 ** -52) : 1 - u / d;
        return {
          slope: a,
          intercept: o,
          predicted: c,
          residuals: l,
          sse: u,
          rSquared: s(f, 0, 1),
        };
      }),
      (v = (e) => (Math.abs(e) < 0.005 ? 0 : e)),
      (y = (e) => v(e).toFixed(2)),
      (b = (e) => {
        let t = v(e.slope),
          n = t < 0 ? `-` : `+`;
        return `ŷ = ${y(e.intercept)} ${n} ${y(Math.abs(t))}x`;
      }),
      (x = (e) => {
        let t = v(e.slope),
          n = t < 0 ? `-` : `+`;
        return `\\hat{y} = ${y(e.intercept)} ${n} ${y(Math.abs(t))}x`;
      }));
  }))();
}
export {
  _ as a,
  m as c,
  g as d,
  o as i,
  f as l,
  r as n,
  b as o,
  t as r,
  x as s,
  n as t,
  S as u,
};
//# sourceMappingURL=model-19c0720a550e.js.map
