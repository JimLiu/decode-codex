import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((t = `components`),
      (n = `polar`),
      (r = 0.25),
      (i = { min: -6, max: 6, step: r }),
      (a = { min: 0, max: 6, step: 0.01 }),
      (o = { min: -180, max: 180, step: 0.1 }),
      (s = {
        inputMode: t,
        ax: 4,
        ay: 1,
        bx: -1,
        by: 3,
        aThetaDeg: 14.036,
        bThetaDeg: 108.435,
      }),
      (c = 1e-6),
      (l = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (u = (e) => {
        let t = Math.abs(e) < c ? 0 : e;
        return Object.is(t, -0) ? 0 : t;
      }),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e) => {
        let t = Math.hypot(e.x, e.y);
        if (t <= 6 || t <= c) return { x: u(e.x), y: u(e.y) };
        let n = 6 / t;
        return { x: u(e.x * n), y: u(e.y * n) };
      }),
      (p = (e) => ({
        magnitude: u(Math.hypot(e.x, e.y)),
        angleDeg:
          Math.hypot(e.x, e.y) <= c
            ? 0
            : u((Math.atan2(e.y, e.x) * 180) / Math.PI),
      })),
      (m = (e, t) => {
        let n = d(l(e, 0), a.min, a.max),
          r = (d(l(t, 0), o.min, o.max) * Math.PI) / 180;
        return { x: u(n * Math.cos(r)), y: u(n * Math.sin(r)) };
      }),
      (h = (e) => {
        let r = f({ x: l(e.ax, s.ax), y: l(e.ay, s.ay) }),
          i = f({ x: l(e.bx, s.bx), y: l(e.by, s.by) });
        return {
          inputMode: e.inputMode === `polar` ? n : t,
          ax: r.x,
          ay: r.y,
          bx: i.x,
          by: i.y,
          aThetaDeg:
            Math.hypot(r.x, r.y) > c
              ? p(r).angleDeg
              : d(l(e.aThetaDeg, s.aThetaDeg), o.min, o.max),
          bThetaDeg:
            Math.hypot(i.x, i.y) > c
              ? p(i).angleDeg
              : d(l(e.bThetaDeg, s.bThetaDeg), o.min, o.max),
        };
      }),
      (g = (e) => {
        let t = h(e),
          n = { x: t.ax, y: t.ay },
          r = { x: t.bx, y: t.by },
          i = p(n),
          a = p(r),
          o = { ...i, angleDeg: i.magnitude <= c ? t.aThetaDeg : i.angleDeg },
          s = { ...a, angleDeg: a.magnitude <= c ? t.bThetaDeg : a.angleDeg },
          l = u(n.x * r.x + n.y * r.y),
          f = o.magnitude <= c || s.magnitude <= c,
          m = f ? 1 : d(l / (o.magnitude * s.magnitude), -1, 1),
          g = f ? null : u((Math.acos(m) * 180) / Math.PI),
          _ =
            Math.abs(l) <= c
              ? `perpendicular`
              : l > 0
                ? `positive`
                : `negative`;
        return {
          inputMode: t.inputMode,
          vectorA: n,
          vectorB: r,
          polarA: o,
          polarB: s,
          includedAngleDeg: g,
          dotProduct: l,
          alignment: _,
        };
      }),
      (_ = (e, t, n, r) => {
        let i = h(e),
          a = t === `a` ? `ax` : `bx`,
          o = t === `a` ? `ay` : `by`,
          s = n === `x` ? i[o] : i[a],
          f = Math.sqrt(Math.max(0, 36 - s ** 2)),
          m = { ...i, [n === `x` ? a : o]: u(d(l(r, 0), -f, f)) },
          g = t === `a` ? { x: m.ax, y: m.ay } : { x: m.bx, y: m.by };
        return Math.hypot(g.x, g.y) <= c
          ? m
          : { ...m, [t === `a` ? `aThetaDeg` : `bThetaDeg`]: p(g).angleDeg };
      }),
      (v = (e, t, n, r) => {
        let i = h(e),
          a = t === `a` ? { x: i.ax, y: i.ay } : { x: i.bx, y: i.by },
          s = p(a),
          u = t === `a` ? `aThetaDeg` : `bThetaDeg`,
          f = { ...s, angleDeg: s.magnitude <= c ? i[u] : s.angleDeg },
          g = m(
            n === `magnitude` ? r : f.magnitude,
            n === `angleDeg` ? r : f.angleDeg,
          ),
          _ = d(n === `angleDeg` ? l(r, f.angleDeg) : f.angleDeg, o.min, o.max);
        return t === `a`
          ? { ...i, ax: g.x, ay: g.y, aThetaDeg: _ }
          : { ...i, bx: g.x, by: g.y, bThetaDeg: _ };
      }),
      (y = (e, t, n) => {
        let i = h(e),
          a = f({ x: Math.round(n.x / r) * r, y: Math.round(n.y / r) * r }),
          o =
            Math.hypot(a.x, a.y) <= c
              ? i[t === `a` ? `aThetaDeg` : `bThetaDeg`]
              : p(a).angleDeg;
        return t === `a`
          ? { ...i, ax: a.x, ay: a.y, aThetaDeg: o }
          : { ...i, bx: a.x, by: a.y, bThetaDeg: o };
      }));
  }))();
}
export {
  a,
  b as c,
  _ as d,
  v as f,
  s as i,
  y as l,
  i as n,
  n as o,
  t as r,
  g as s,
  o as t,
  h as u,
};
//# sourceMappingURL=model-78dd2f7b3a04.js.map
