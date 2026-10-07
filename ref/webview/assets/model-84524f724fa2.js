import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LINEAR_INEQUALITIES_FEASIBLE_REGION`),
      (n = `linear-inequalities-feasible-region-v1`),
      (r = {
        slope1: { kind: `number`, defaultValue: 1, min: -4, max: 4 },
        intercept1: { kind: `number`, defaultValue: -2, min: -6, max: 6 },
        relation1: {
          kind: `enum`,
          defaultValue: `>=`,
          allowedValues: [`<=`, `>=`, `<`, `>`],
        },
        slope2: { kind: `number`, defaultValue: -1, min: -4, max: 4 },
        intercept2: { kind: `number`, defaultValue: -2, min: -6, max: 6 },
        relation2: {
          kind: `enum`,
          defaultValue: `>=`,
          allowedValues: [`<=`, `>=`, `<`, `>`],
        },
        slope3: { kind: `number`, defaultValue: 0, min: -4, max: 4 },
        intercept3: { kind: `number`, defaultValue: 3, min: -6, max: 6 },
        relation3: {
          kind: `enum`,
          defaultValue: `<=`,
          allowedValues: [`<=`, `>=`, `<`, `>`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o,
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
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V;
function H() {
  return (H = e(() => {
    (a(),
      (o = `custom`),
      (s = { xMin: -7, xMax: 7, yMin: -7, yMax: 7 }),
      (c = i.parameters),
      (l = (e, t) => ({
        min: e.min,
        max: e.max,
        defaultValue: e.defaultValue,
        step: t,
      })),
      (u = l(c.slope1, 0.25)),
      (d = l(c.intercept1, 0.5)),
      (f = { min: 1, max: 3, defaultValue: 3, step: 1 }),
      (p = { min: 1, max: 3, step: 1, defaultValue: 1 }),
      (m = {
        min: 0,
        max: c.relation1.allowedValues.length - 1,
        step: 1,
        allowedValues: c.relation1.allowedValues,
      }),
      (h = {
        allowedValues: [`bounded`, `unbounded`, `empty`],
        defaultValue: `bounded`,
      }),
      (g = 1e-8),
      (_ = (e, t, n) => Math.min(n, Math.max(t, e))),
      (v = (e, t, n, r) => (Number.isFinite(e) ? _(e, n, r) : t)),
      (y = (e, t, n, r) => Math.round(v(e, t, n, r))),
      (b = {
        inequalityCount: f.defaultValue,
        activeInequality: p.defaultValue,
        scenario: h.defaultValue,
        slope1: c.slope1.defaultValue,
        intercept1: c.intercept1.defaultValue,
        relation1: c.relation1.defaultValue,
        slope2: c.slope2.defaultValue,
        intercept2: c.intercept2.defaultValue,
        relation2: c.relation2.defaultValue,
        slope3: c.slope3.defaultValue,
        intercept3: c.intercept3.defaultValue,
        relation3: c.relation3.defaultValue,
      }),
      (x = {
        bounded: b,
        unbounded: {
          inequalityCount: 3,
          activeInequality: 1,
          scenario: `unbounded`,
          slope1: 1,
          intercept1: -2,
          relation1: `>=`,
          slope2: -1,
          intercept2: -2,
          relation2: `>=`,
          slope3: 0,
          intercept3: -4,
          relation3: `>=`,
        },
        empty: {
          inequalityCount: 3,
          activeInequality: 1,
          scenario: `empty`,
          slope1: 1,
          intercept1: 2,
          relation1: `>=`,
          slope2: 1,
          intercept2: -2,
          relation2: `<=`,
          slope3: 0,
          intercept3: 5,
          relation3: `<=`,
        },
      }),
      (S = (e) => {
        let t = y(e.inequalityCount, b.inequalityCount, f.min, f.max);
        return {
          inequalityCount: t,
          activeInequality: y(e.activeInequality, b.activeInequality, p.min, t),
          scenario:
            e.scenario === `custom` || h.allowedValues.includes(e.scenario)
              ? e.scenario
              : b.scenario,
          slope1: v(e.slope1, b.slope1, c.slope1.min, c.slope1.max),
          intercept1: v(
            e.intercept1,
            b.intercept1,
            c.intercept1.min,
            c.intercept1.max,
          ),
          relation1: m.allowedValues.includes(e.relation1)
            ? e.relation1
            : b.relation1,
          slope2: v(e.slope2, b.slope2, c.slope2.min, c.slope2.max),
          intercept2: v(
            e.intercept2,
            b.intercept2,
            c.intercept2.min,
            c.intercept2.max,
          ),
          relation2: m.allowedValues.includes(e.relation2)
            ? e.relation2
            : b.relation2,
          slope3: v(e.slope3, b.slope3, c.slope3.min, c.slope3.max),
          intercept3: v(
            e.intercept3,
            b.intercept3,
            c.intercept3.min,
            c.intercept3.max,
          ),
          relation3: m.allowedValues.includes(e.relation3)
            ? e.relation3
            : b.relation3,
        };
      }),
      (C = (e, t) => {
        let n = x[e];
        return n ? { ...n } : S(t);
      }),
      (w = (e = {}) => {
        let t = Object.keys(e).some(
            (e) => e !== `scenario` && e !== `activeInequality`,
          ),
          n = h.allowedValues.includes(e.scenario) ? e.scenario : b.scenario,
          r = x[n] ?? b,
          i = t ? o : n;
        return S({ ...r, ...e, scenario: i });
      }),
      (T = (e) => {
        let t = S(e);
        return [
          {
            slope: t.slope1,
            intercept: t.intercept1,
            relation: m.allowedValues.indexOf(t.relation1),
          },
          {
            slope: t.slope2,
            intercept: t.intercept2,
            relation: m.allowedValues.indexOf(t.relation2),
          },
          {
            slope: t.slope3,
            intercept: t.intercept3,
            relation: m.allowedValues.indexOf(t.relation3),
          },
        ].slice(0, t.inequalityCount);
      }),
      (E = (e) => e === 1 || e === 3),
      (D = (e) => e === 2 || e === 3),
      (O = ({ slope: e, intercept: t, relation: n }) =>
        E(n) ? { a: e, b: -1, c: -t } : { a: -e, b: 1, c: t }),
      (k = (e, t) => t.a * e.x + t.b * e.y - t.c),
      (A = (e, t) => k(e, t) <= g),
      (j = (e, t, n) => {
        let r = k(e, n),
          i = r - k(t, n),
          a = Math.abs(i) <= g ? 0 : r / i;
        return { x: e.x + (t.x - e.x) * a, y: e.y + (t.y - e.y) * a };
      }),
      (M = (e, t) => {
        if (e.length === 0) return [];
        let n = O(t),
          r = [];
        for (let t = 0; t < e.length; t += 1) {
          let i = e[t],
            a = e[(t + e.length - 1) % e.length],
            o = A(i, n),
            s = A(a, n);
          o ? (s || r.push(j(a, i, n)), r.push(i)) : s && r.push(j(a, i, n));
        }
        return r;
      }),
      (N = (e) => [
        { x: e.xMin, y: e.yMin },
        { x: e.xMax, y: e.yMin },
        { x: e.xMax, y: e.yMax },
        { x: e.xMin, y: e.yMax },
      ]),
      (P = (e, t) => e.reduce((e, t) => M(e, t), N(t))),
      (F = (e) => {
        let t = e.filter(({ relation: e }) => E(e)),
          n = e.filter(({ relation: e }) => !E(e));
        if (t.length === 0 || n.length === 0) return `unbounded`;
        let r = -1 / 0,
          i = !1,
          a = 1 / 0,
          o = !1;
        for (let e of t)
          for (let t of n) {
            let n = e.slope - t.slope,
              s = t.intercept - e.intercept,
              c = D(e.relation) || D(t.relation);
            if (Math.abs(n) <= g) {
              if (!(c ? s > g : s >= -1e-8)) return `empty`;
              continue;
            }
            let l = s / n;
            n > 0
              ? l < a - g
                ? ((a = l), (o = c))
                : Math.abs(l - a) <= g && (o ||= c)
              : l > r + g
                ? ((r = l), (i = c))
                : Math.abs(l - r) <= g && (i ||= c);
          }
        return r > a + g || (Math.abs(r - a) <= g && (i || o))
          ? `empty`
          : Number.isFinite(r) && Number.isFinite(a)
            ? `bounded`
            : `unbounded`;
      }),
      (I = (e, t) => {
        e.every((e) => Math.abs(e.x - t.x) > g || Math.abs(e.y - t.y) > g) &&
          e.push(t);
      }),
      (L = (e, t) => {
        let { slope: n, intercept: r } = e,
          i = [],
          a = (e) => {
            e.x >= t.xMin - g &&
              e.x <= t.xMax + g &&
              e.y >= t.yMin - g &&
              e.y <= t.yMax + g &&
              I(i, e);
          };
        if (
          (a({ x: t.xMin, y: n * t.xMin + r }),
          a({ x: t.xMax, y: n * t.xMax + r }),
          Math.abs(n) > g &&
            (a({ x: (t.yMin - r) / n, y: t.yMin }),
            a({ x: (t.yMax - r) / n, y: t.yMax })),
          i.length < 2)
        )
          return null;
        let o = [i[0], i[1]],
          s = -1;
        for (let e = 0; e < i.length; e += 1)
          for (let t = e + 1; t < i.length; t += 1) {
            let n = i[e].x - i[t].x,
              r = i[e].y - i[t].y,
              a = n * n + r * r;
            a > s && ((o = [i[e], i[t]]), (s = a));
          }
        return o;
      }),
      (R = (e) => {
        let t = Number(e.toFixed(2));
        return Object.is(t, -0) ? `0` : String(t);
      }),
      (z = (e) => [`≤`, `≥`, `<`, `>`][e]),
      (B = (e, t) => {
        let n = Number(e.toFixed(2)),
          r = Number(t.toFixed(2)),
          i = n === 0 ? `` : n === 1 ? `x` : n === -1 ? `-x` : `${R(n)}x`;
        return r === 0
          ? i || `0`
          : i
            ? `${i} ${r > 0 ? `+` : `−`} ${R(Math.abs(r))}`
            : R(r);
      }),
      (V = (e) => `y ${z(e.relation)} ${B(e.slope, e.intercept)}`));
  }))();
}
export {
  S as _,
  m as a,
  C as c,
  V as d,
  L as f,
  D as g,
  H as h,
  d as i,
  F as l,
  T as m,
  f as n,
  u as o,
  P as p,
  o as r,
  s,
  p as t,
  w as u,
  a as v,
  i as y,
};
//# sourceMappingURL=model-84524f724fa2.js.map
