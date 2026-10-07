import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `LINEAR_INEQUALITY_SOLUTION_RAY`),
      (n = `linear-inequality-solution-ray-v1`),
      (r = `ax + b \\lessgtr c`),
      (i = {
        a: { kind: `integer`, defaultValue: -3, min: -5, max: 5 },
        b: { kind: `number`, defaultValue: 2, min: -12, max: 12 },
        c: { kind: `number`, defaultValue: 11, min: -12, max: 12 },
        relation: {
          kind: `enum`,
          defaultValue: `greater_than`,
          allowedValues: [`less_than`, `greater_than`],
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (o(),
      (s = { ...a.parameters.a, step: 1 }),
      (c = {
        min: a.parameters.b.min,
        max: a.parameters.b.max,
        step: 1,
        defaultValue: a.parameters.b.defaultValue,
      }),
      (l = {
        min: a.parameters.c.min,
        max: a.parameters.c.max,
        step: 1,
        defaultValue: a.parameters.c.defaultValue,
      }),
      (u = new Set(a.parameters.relation.allowedValues)),
      (d = (e) => typeof e == `string` && u.has(e)),
      (f = {
        a: s.defaultValue,
        b: c.defaultValue,
        c: l.defaultValue,
        relation: d(a.parameters.relation.defaultValue)
          ? a.parameters.relation.defaultValue
          : `greater_than`,
      }),
      (p = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (m = (e) => ({
        a: Math.round(p(e.a ?? NaN, s.min, s.max, s.defaultValue)),
        b: p(e.b ?? NaN, c.min, c.max, c.defaultValue),
        c: p(e.c ?? NaN, l.min, l.max, l.defaultValue),
        relation: d(e.relation) ? e.relation : f.relation,
      })),
      (h = (e) => (e === `less_than` ? `<` : `>`)),
      (g = (e) => {
        let t = m(e),
          n = t.a,
          r = t.c - t.b,
          i = n < 0,
          a =
            n === 0
              ? t.relation === `less_than`
                ? t.b < t.c
                  ? `all_real`
                  : `empty`
                : t.b > t.c
                  ? `all_real`
                  : `empty`
              : `ray`,
          o = i
            ? t.relation === `less_than`
              ? `greater_than`
              : `less_than`
            : t.relation;
        return {
          ...t,
          a: n,
          shiftedBoundary: r,
          signFlips: i,
          solutionBoundary: n === 0 ? 0 : r / n,
          solutionRelation: o,
          solutionSet: a,
        };
      }),
      (_ = (e) => {
        let t = Math.round(e * 100) / 100;
        return Number.isInteger(t)
          ? String(t)
          : t.toFixed(2).replace(/0+$/, ``).replace(/\.$/, ``);
      }),
      (v = (e, t) => (t === 0 ? Math.abs(e) : v(t, Math.abs(e) % Math.abs(t)))),
      (y = (e) => {
        let t = g(e),
          n = t.shiftedBoundary,
          r = t.a;
        if (r === 0)
          return t.solutionSet === `all_real`
            ? `all real numbers`
            : `no values`;
        if (!Number.isInteger(n) || n % r === 0) return _(n / r);
        let i = v(n, r),
          a = n / i,
          o = r / i;
        return `${a * o < 0 ? `-` : ``}${Math.abs(a)}/${Math.abs(o)}`;
      }),
      (b = (e) => (e === 1 ? `x` : e === -1 ? `-x` : `${_(e)}x`)),
      (x = (e, t) => {
        let n = t === 0 ? `` : t > 0 ? ` + ${_(t)}` : ` - ${_(Math.abs(t))}`;
        return `${b(e)}${n}`;
      }),
      (S = (e) => {
        let t = g(e);
        return `${x(t.a, t.b)} ${h(t.relation)} ${_(t.c)}`;
      }),
      (C = (e) => {
        let t = g(e);
        return `${b(t.a)} ${h(t.relation)} ${_(t.shiftedBoundary)}`;
      }),
      (w = (e) => {
        let t = g(e);
        return t.solutionSet === `all_real`
          ? `x ∈ ℝ`
          : t.solutionSet === `empty`
            ? `∅`
            : `x ${h(t.solutionRelation)} ${y(e)}`;
      }),
      (T = (e) => {
        let t = 10 ** Math.floor(Math.log10(Math.max(e, 0.01))),
          n = e / t;
        return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * t;
      }),
      (E = (e) => {
        let t = Math.min(...e),
          n = Math.max(...e),
          r = Math.max(n - t + 4, 8),
          i = T(r / 6),
          a = Math.floor((t - 2) / i) * i,
          o = Math.ceil((n + 2) / i) * i,
          s = [];
        for (let e = a; e <= o + i / 2; e += i)
          s.push(Math.round(e * 100) / 100);
        return { min: a, max: o, ticks: s };
      }));
  }))();
}
export {
  E as a,
  C as c,
  h as d,
  D as f,
  a as g,
  o as h,
  f as i,
  y as l,
  g as m,
  s as n,
  _ as o,
  m as p,
  l as r,
  S as s,
  c as t,
  w as u,
};
//# sourceMappingURL=model-f27f59868f2e.js.map
