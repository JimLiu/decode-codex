import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t,
  n,
  r,
  i,
  a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O;
function k() {
  return (k = e(() => {
    ((t = 0.05),
      (n = 5370206),
      (r = { left: 24, right: 360, top: 24, bottom: 258, midpoint: 192 }),
      (i = 16),
      (a = 9),
      (o = 5.25),
      (s = Math.round(16 / t) + 1),
      (c = 24),
      (l = Math.round(s * 1.5)),
      (u = 0.8),
      (d = 6),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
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
        let t = Math.max(e(), 2 ** -52),
          n = e();
        return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * n);
      }),
      (h = (e, t, n) => {
        let r = n - t,
          i = r * 2,
          a = (((e - t) % i) + i) % i;
        return a <= r ? t + a : n - (a - r);
      }),
      (g = (e, t, n) => {
        let i = e < t,
          o = i ? r.left + a : r.midpoint + a,
          s = i ? r.midpoint - a : r.right - a;
        return {
          id: e,
          x: o + n() * (s - o),
          y: r.top + a + n() * (r.bottom - r.top - 18),
        };
      }),
      (_ = (e) => {
        let t = e.map((e) => ({ ...e })),
          n = t.filter((e) => e.x < r.midpoint).length;
        return { positions: t, leftCount: n, rightCount: t.length - n };
      }),
      (v = (e) => {
        let t = e.slice(Math.floor(e.length * u));
        return (
          t.reduce((e, t) => e + Math.abs(t.leftCount - t.rightCount), 0) /
            t.length <=
          d
        );
      }),
      (y = (e) =>
        Array.from(
          { length: s },
          (t, n) => e[Math.round((n * (e.length - 1)) / 320)] ?? e[0],
        )),
      (b = (e, t) => {
        let n = (e + Math.imul(t, 2654435769)) >>> 0;
        return (
          (n = Math.imul(n ^ (n >>> 16), 569420461)),
          (n = Math.imul(n ^ (n >>> 15), 1935289751)),
          (n ^ (n >>> 15)) >>> 0
        );
      }),
      (x = (e, t) => {
        let n = p(e),
          s = Array.from({ length: 32 }, (e, r) => g(r, t, n)),
          c = [_(s)];
        for (let e = 1; e < l; e += 1) {
          s = s.map((e) => ({
            id: e.id,
            x: h(e.x + m(n) * o, r.left + a, r.right - a),
            y: h(e.y + m(n) * o, r.top + a, r.bottom - a),
          }));
          let t = _(s);
          if ((c.push(t), e >= 320 && t.leftCount === i)) {
            let e = y(c);
            if (v(e)) return e;
          }
        }
      }),
      (S = (e, t) => {
        for (let n = 0; n < c; n += 1) {
          let r = x(b(e, n), t);
          if (r) return r;
        }
      }),
      (C = (e) => (Number.isFinite(e) ? f(Math.round(e), 20, 30) : 27)),
      (w = (e, t = 27) => {
        let n = Number.isFinite(e) ? Math.trunc(e) >>> 0 : 0,
          r = C(t),
          i = S(n, r) ?? S(5370206, r);
        if (!i) throw Error(`Diffusion run did not reach equal side counts`);
        return { seed: n, initialLeftCount: r, frames: i };
      }),
      (T = () =>
        typeof crypto < `u` && `getRandomValues` in crypto
          ? (crypto.getRandomValues(new Uint32Array(1))[0] ?? 0)
          : Math.floor(Math.random() * 4294967296) >>> 0),
      (E = (e) => {
        let t = f(e, 0, 16) / 16;
        return t < 0.2 ? `start` : t < 0.8 ? `middle` : `equilibrium`;
      }),
      (D = (e, n) => {
        let r = f(Math.round(f(n, 0, 16) / t), 0, e.frames.length - 1);
        return e.frames[r] ?? e.frames[0];
      }),
      (O = (e) => ({
        initialLeftCount: C(e.initialLeftCount ?? 27),
        phase:
          e.phase === `middle` || e.phase === `equilibrium` ? e.phase : `start`,
      })));
  }))();
}
export {
  T as a,
  k as c,
  w as i,
  O as l,
  t as n,
  D as o,
  n as r,
  E as s,
  r as t,
};
//# sourceMappingURL=model-916bb0f1566f.js.map
