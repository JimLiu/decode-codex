import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CORRELATION`),
      (n = `correlation-v1`),
      (r = {
        pattern: {
          kind: `enum`,
          defaultValue: `positive`,
          allowedValues: [`negative`, `none`, `positive`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (a(),
      (o = i.parameters.pattern.allowedValues),
      (s = i.parameters.pattern.defaultValue),
      (c = { min: 0, max: 10 }),
      (l = 4),
      (u = 1e-9),
      (d = {
        negative: [
          { x: 0.8, y: 8.6 },
          { x: 1.7, y: 7.3 },
          { x: 2.6, y: 7.8 },
          { x: 3.4, y: 5.9 },
          { x: 4.3, y: 6.2 },
          { x: 5.2, y: 4.3 },
          { x: 6.1, y: 3.7 },
          { x: 7, y: 3.3 },
          { x: 8, y: 1.5 },
          { x: 9.1, y: 1.9 },
        ],
        none: [
          { x: 0.8, y: 5.8 },
          { x: 1.7, y: 2 },
          { x: 2.6, y: 8.1 },
          { x: 3.4, y: 4.2 },
          { x: 4.3, y: 6.9 },
          { x: 5.2, y: 1.3 },
          { x: 6.1, y: 7.5 },
          { x: 7, y: 3 },
          { x: 8, y: 5.1 },
          { x: 9.1, y: 6.2 },
        ],
        positive: [
          { x: 0.8, y: 1.4 },
          { x: 1.7, y: 2.6 },
          { x: 2.6, y: 2.2 },
          { x: 3.4, y: 4.1 },
          { x: 4.3, y: 3.8 },
          { x: 5.2, y: 5.7 },
          { x: 6.1, y: 6.3 },
          { x: 7, y: 6.7 },
          { x: 8, y: 8.5 },
          { x: 9.1, y: 8.1 },
        ],
      }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) => {
        if (!e || typeof e != `object`) return !1;
        let t = e;
        return Number.isFinite(t.x) && Number.isFinite(t.y);
      }),
      (m = (e) => d[e].map((e) => ({ ...e }))),
      (h = (e) => (o.includes(e) ? e : s)),
      (g = (e, t) => {
        let n = e.reduce((e, n) => e + n[t], 0) / e.length;
        return e.reduce((e, r) => e + (r[t] - n) ** 2, 0) > u;
      }),
      (_ = (e) => {
        let t = h(e.pattern),
          n = Array.isArray(e.points)
            ? e.points.filter(p).map((e) => ({
                x: f(e.x, c.min, c.max),
                y: f(e.y, c.min, c.max),
              }))
            : [],
          r = n.length >= l && g(n, `x`) && g(n, `y`) ? n : m(t),
          i = v(r);
        return { pattern: i == null ? t : y(i), points: r };
      }),
      (v = (e) => {
        if (e.length < 2) return null;
        let t = e.reduce((e, t) => e + t.x, 0) / e.length,
          n = e.reduce((e, t) => e + t.y, 0) / e.length,
          r = 0,
          i = 0,
          a = 0;
        e.forEach((e) => {
          let o = e.x - t,
            s = e.y - n;
          ((r += o * s), (i += o * o), (a += s * s));
        });
        let o = Math.sqrt(i * a);
        return o <= u ? null : f(r / o, -1, 1);
      }),
      (y = (e) => (e <= -0.25 ? `negative` : e >= 0.25 ? `positive` : `none`)),
      (b = (e) => {
        if (e.length < 2) return null;
        let t = e.reduce((e, t) => e + t.x, 0) / e.length,
          n = e.reduce((e, t) => e + t.y, 0) / e.length,
          r = e.reduce((e, n) => e + (n.x - t) ** 2, 0);
        if (r <= u) return null;
        let i = e.reduce((e, r) => e + (r.x - t) * (r.y - n), 0) / r;
        return { slope: i, intercept: n - i * t };
      }),
      (x = (e, t) => Math.abs(e.x - t.x) <= u && Math.abs(e.y - t.y) <= u),
      (S = (e) => {
        let t = b(e);
        if (!t) return null;
        let { min: n, max: r } = c,
          { slope: i, intercept: a } = t,
          o = [],
          s = (e) => {
            e.x >= n - u &&
              e.x <= r + u &&
              e.y >= n - u &&
              e.y <= r + u &&
              !o.some((t) => x(t, e)) &&
              o.push({ x: f(e.x, n, r), y: f(e.y, n, r) });
          };
        if (
          (s({ x: n, y: a + i * n }),
          s({ x: r, y: a + i * r }),
          Math.abs(i) > u &&
            (s({ x: (n - a) / i, y: n }), s({ x: (r - a) / i, y: r })),
          o.length < 2)
        )
          return null;
        let l = [o[0], o[1]],
          d = -1;
        for (let e = 0; e < o.length; e += 1)
          for (let t = e + 1; t < o.length; t += 1) {
            let n = o[e].x - o[t].x,
              r = o[e].y - o[t].y,
              i = n * n + r * r;
            i > d && ((d = i), (l = [o[e], o[t]]));
          }
        return l;
      }));
  }))();
}
export {
  m as a,
  _ as c,
  v as i,
  a as l,
  o as n,
  S as o,
  s as r,
  C as s,
  c as t,
  i as u,
};
//# sourceMappingURL=model-624ee5d1bac5.js.map
