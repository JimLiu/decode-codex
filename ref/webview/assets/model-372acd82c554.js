import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `VELOCITY_AS_SLOPE_GRAPH`),
      (n = `velocity-as-slope-graph-v1`),
      (r = `v = \\frac{\\Delta x}{\\Delta t}`),
      (i = {
        positionAt0SecondsMeters: {
          kind: `number`,
          defaultValue: -3,
          min: -10,
          max: 10,
        },
        positionAt2_5SecondsMeters: {
          kind: `number`,
          defaultValue: 4,
          min: -10,
          max: 10,
        },
        positionAt5SecondsMeters: {
          kind: `number`,
          defaultValue: 4,
          min: -10,
          max: 10,
        },
        positionAt7_5SecondsMeters: {
          kind: `number`,
          defaultValue: -2,
          min: -10,
          max: 10,
        },
        positionAt10SecondsMeters: {
          kind: `number`,
          defaultValue: 3,
          min: -10,
          max: 10,
        },
      }),
      (a = {
        type: t,
        version: 5,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      (s = [0, 2.5, 5, 7.5, 10]),
      (c = [
        a.parameters.positionAt0SecondsMeters,
        a.parameters.positionAt2_5SecondsMeters,
        a.parameters.positionAt5SecondsMeters,
        a.parameters.positionAt7_5SecondsMeters,
        a.parameters.positionAt10SecondsMeters,
      ]),
      (l = [
        `positionAt0SecondsMeters`,
        `positionAt2_5SecondsMeters`,
        `positionAt5SecondsMeters`,
        `positionAt7_5SecondsMeters`,
        `positionAt10SecondsMeters`,
      ]),
      (u = s[0]),
      (d = s[4]),
      (f = Math.min(...c.map((e) => e.min))),
      (p = Math.max(...c.map((e) => e.max))),
      (m = s[1] - s[0]),
      (h = 0.05),
      (g = [
        { t: s[0], x: a.parameters.positionAt0SecondsMeters.defaultValue },
        { t: s[1], x: a.parameters.positionAt2_5SecondsMeters.defaultValue },
        { t: s[2], x: a.parameters.positionAt5SecondsMeters.defaultValue },
        { t: s[3], x: a.parameters.positionAt7_5SecondsMeters.defaultValue },
        { t: s[4], x: a.parameters.positionAt10SecondsMeters.defaultValue },
      ]),
      (_ = (e, t, n) => Math.min(n, Math.max(t, e))),
      (v = (e, t) => (Number.isFinite(e) ? e : t)),
      (y = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.max(0, Math.floor(e))
          : 0),
      (b = (e) => (Math.abs(e) < h ? 0 : e)),
      (x = (e, t = 0) => ({
        trajectoryRevision: y(t),
        t0: s[0],
        positionAt0SecondsMeters: e[0]?.x ?? g[0].x,
        t1: s[1],
        positionAt2_5SecondsMeters: e[1]?.x ?? g[1].x,
        t2: s[2],
        positionAt5SecondsMeters: e[2]?.x ?? g[2].x,
        t3: s[3],
        positionAt7_5SecondsMeters: e[3]?.x ?? g[3].x,
        t4: s[4],
        positionAt10SecondsMeters: e[4]?.x ?? g[4].x,
      })),
      (S = (e) => {
        let t = g.map((t, n) =>
          _(v(e[l[n] ?? `positionAt0SecondsMeters`], t.x), f, p),
        );
        return s.map((e, n) => ({ t: e, x: t[n] ?? 0 }));
      }),
      (C = (e) =>
        e.slice(0, -1).map((t, n) => {
          let r = e[n + 1] ?? t;
          return { start: t.t, end: r.t, velocity: (r.x - t.x) / (r.t - t.t) };
        })),
      (w = 1e-9),
      (T = (e, t) => {
        let n = C(e);
        return !e.slice(1, -1).some((e, r) => {
          let i = n[r]?.velocity,
            a = n[r + 1]?.velocity;
          return (
            Math.abs(t - e.t) <= w &&
            i != null &&
            a != null &&
            Math.abs(i - a) > w
          );
        });
      }),
      (E = (e, t) => {
        let n = e[0] ?? g[0],
          r = e[e.length - 1] ?? n,
          i = _(t, n.t, r.t),
          a = C(e),
          o = Math.min(
            a.findIndex((e) => i < e.end),
            a.length - 1,
          ),
          s = o < 0 ? a.length - 1 : o,
          c = a[s] ?? { start: n.t, end: r.t, velocity: 0 };
        return {
          time: i,
          position: (e[s] ?? n).x + c.velocity * (i - c.start),
          velocity: c.velocity,
          velocityDefined: T(e, i),
          intervalIndex: s,
        };
      }),
      (D = () => {
        let e = (p - f) / m;
        return {
          time: [u, d],
          position: [f - 1, p + 1],
          velocity: [-e - 1, e + 1],
        };
      }),
      (O = (e) => {
        let t = C(e).map((e) => e.velocity);
        return (
          Math.max(...t) > 0.8 &&
          Math.min(...t) < -0.8 &&
          t.some((e) => Math.abs(e) < 0.45)
        );
      }),
      (k = (e = Math.random) => {
        let t = p - f,
          n = t * 0.15,
          r = f + n,
          i = t - n * 2;
        for (let t = 0; t < 20; t += 1) {
          let t = Array.from({ length: 5 }, () => r + e() * i),
            n = s.map((e, n) => ({ t: e, x: t[n] ?? 0 }));
          if (O(n)) return n;
        }
        return g.map((e) => ({ ...e }));
      }));
  }))();
}
export {
  k as a,
  C as c,
  x as d,
  S as f,
  a as h,
  f as i,
  A as l,
  o as m,
  m as n,
  D as o,
  y as p,
  p as r,
  E as s,
  g as t,
  b as u,
};
//# sourceMappingURL=model-372acd82c554.js.map
