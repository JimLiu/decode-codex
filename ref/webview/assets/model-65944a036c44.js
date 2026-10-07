import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `RATIONAL_LIMITS_AT_INFINITY`),
      (n = `rational-limits-at-infinity-v1`),
      (r = `\\lim_{x\\to\\pm\\infty}\\left(f(x)-q(x)\\right)=0`),
      (i = {
        numeratorDegree: { kind: `integer`, defaultValue: 1, min: 0, max: 3 },
        denominatorDegree: { kind: `integer`, defaultValue: 2, min: 1, max: 3 },
        numeratorLeadingCoefficient: {
          kind: `number`,
          defaultValue: 2,
          min: 0.5,
          max: 5,
        },
        denominatorLeadingCoefficient: {
          kind: `number`,
          defaultValue: 1,
          min: 0.5,
          max: 5,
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      ({ parameters: s } = a),
      (c = 0.5),
      (l = (e, t) =>
        Array.from({ length: Math.floor(t) - Math.ceil(e) + 1 }, (t, n) =>
          Math.ceil(e + n),
        )),
      (u = l(s.numeratorDegree.min, s.numeratorDegree.max)),
      (d = l(s.denominatorDegree.min, s.denominatorDegree.max)),
      (f = {
        numeratorDegree: s.numeratorDegree.defaultValue,
        denominatorDegree: s.denominatorDegree.defaultValue,
        numeratorLeadingCoefficient: s.numeratorLeadingCoefficient.defaultValue,
        denominatorLeadingCoefficient:
          s.denominatorLeadingCoefficient.defaultValue,
      }),
      (p = (e, t, n) => Math.min(n, Math.max(t, e))),
      (m = (e, t, n, r) => p(Number.isFinite(e) ? e : t, n, r)),
      (h = (e) => ({
        numeratorDegree: Math.round(
          m(
            e.numeratorDegree,
            s.numeratorDegree.defaultValue,
            s.numeratorDegree.min,
            s.numeratorDegree.max,
          ),
        ),
        denominatorDegree: Math.round(
          m(
            e.denominatorDegree,
            s.denominatorDegree.defaultValue,
            s.denominatorDegree.min,
            s.denominatorDegree.max,
          ),
        ),
        numeratorLeadingCoefficient: m(
          e.numeratorLeadingCoefficient,
          s.numeratorLeadingCoefficient.defaultValue,
          s.numeratorLeadingCoefficient.min,
          s.numeratorLeadingCoefficient.max,
        ),
        denominatorLeadingCoefficient: m(
          e.denominatorLeadingCoefficient,
          s.denominatorLeadingCoefficient.defaultValue,
          s.denominatorLeadingCoefficient.min,
          s.denominatorLeadingCoefficient.max,
        ),
      })),
      (g = (e, t) =>
        e === 0 ? [t] : e === 1 ? [1, t] : e === 2 ? [1, 1, t] : [1, 1, 0, t]),
      (_ = (e, t) => (e === 1 ? [3, t] : e === 2 ? [3, 0, t] : [3, 0, 0, t])),
      (v = (e) => {
        let t = [...e];
        for (; t.length > 1 && Math.abs(t[t.length - 1] ?? 0) < 1e-10; )
          t.pop();
        return t;
      }),
      (y = (e, t) => {
        let n = [...e],
          r = e.length - t.length;
        if (r < 0) return { quotient: [0], remainder: v(n) };
        let i = Array.from({ length: r + 1 }, () => 0),
          a = t[t.length - 1] ?? 1;
        for (let e = r; e >= 0; --e) {
          let r = (n[t.length - 1 + e] ?? 0) / a;
          i[e] = r;
          for (let i = 0; i < t.length; i += 1)
            n[i + e] = (n[i + e] ?? 0) - r * (t[i] ?? 0);
        }
        return {
          quotient: v(i),
          remainder: v(n.slice(0, Math.max(1, t.length - 1))),
        };
      }),
      (b = (e) => {
        let t = e.numeratorDegree - e.denominatorDegree;
        return t < 0
          ? `zero`
          : t === 0
            ? `ratio`
            : t === 1
              ? `slant`
              : `unbounded`;
      }),
      (x = (e) => Number((Math.abs(e) < 1e-10 ? 0 : e).toFixed(2)).toString()),
      (S = (e) => Number(e.toPrecision(15)).toString()),
      (C = (e, t, n, r, i) => {
        if (Math.abs(e) < 1e-10) return ``;
        let a = e < 0 ? `-` : n ? `` : `+`,
          o = Math.abs(e);
        return `${a}${t > 0 && Math.abs(o - 1) < 1e-10 ? `` : i(o)}${t === 0 ? `` : t === 1 ? `x` : r ? `x^{${t}}` : `x^${t}`}`;
      }),
      (w = (e, t, n) => {
        let r = [];
        for (let i = e.length - 1; i >= 0; --i) {
          let a = C(e[i] ?? 0, i, r.length === 0, t, n);
          a && r.push(a);
        }
        return r.join(``) || `0`;
      }),
      (T = (e) => w(e, !0, x)),
      (E = (e) => w(e, !1, S)),
      (D = (e) => {
        let t = h(e),
          n = g(t.numeratorDegree, t.numeratorLeadingCoefficient),
          r = _(t.denominatorDegree, t.denominatorLeadingCoefficient),
          i = y(n, r),
          a = b(t),
          o = t.numeratorLeadingCoefficient / t.denominatorLeadingCoefficient;
        return {
          safeValues: t,
          numerator: n,
          denominator: r,
          quotient: i.quotient,
          remainder: i.remainder,
          limitCase: a,
          ratio: o,
          functionLatex: `f(x)=\\frac{${T(n)}}{${T(r)}}`,
          functionExpression: `y=(${E(n)})/(${E(r)})`,
          quotientExpression: `y=${E(i.quotient)}`,
        };
      }));
  }))();
}
export {
  O as a,
  h as c,
  u as i,
  o as l,
  d as n,
  T as o,
  c as r,
  D as s,
  f as t,
  a as u,
};
//# sourceMappingURL=model-65944a036c44.js.map
