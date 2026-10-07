import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { n as r, r as i, t as a } from "./tokenize-math-block-92dba400da42.js";
import { n as o, t as s } from "./null-throws-c7a886463bcb.js";
import { n as c, t as l } from "./numerical-integration-e14603542012.js";
var u,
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
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X;
function Z() {
  return (Z = e(() => {
    (r(),
      n(),
      l(),
      s(),
      (u = [`riemann`, `trapezoidal`, `simpson`]),
      (d = [`left`, `middle`, `right`]),
      (f = [-5, 5]),
      (p = {
        integrand: `x^2`,
        lowerBound: f[0],
        method: `riemann`,
        riemannVariant: `middle`,
        subintervalCount: 8,
        upperBound: f[1],
      }),
      (m = { min: 2, max: 20, step: 1 }),
      (h = o(i(`y=x^2`))),
      (g = 2e3),
      (_ = `-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)`),
      (v = (e) => u.includes(e)),
      (y = (e) => d.includes(e)),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = (e) => Math.round(e / 2) * 2),
      (S = (e) => {
        if (e == null) return null;
        let t = Number.parseFloat(e);
        return Number.isFinite(t) ? t : null;
      }),
      (C = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (w = (e) =>
        e
          .toLowerCase()
          .replace(/\\left|\\right/g, ``)
          .replace(/[−–—]/g, `-`)
          .replace(/\s+/g, ``)),
      (T = (e) => c(e)),
      (E = (e) => {
        let t = i(`y=${e}`);
        return !t || t.some((e) => e.type === `function`) || a(t).length > 0
          ? null
          : t;
      }),
      (D = (e) => {
        let t = T(e);
        return t.hasUnsupportedLetter || !t.integrand || !E(t.integrand)
          ? `x^2`
          : t.integrand;
      }),
      (O = (e) => {
        let t = w(e).replace(/\\,/g, ``),
          n = t.match(
            RegExp(
              `\\\\int_(?:\\{(?<lowerBraced>${_})\\}|(?<lowerPlain>${_}))\\^(?:\\{(?<upperBraced>${_})\\}|(?<upperPlain>${_}))(?<integrand>.+?)dx`,
            ),
          );
        if (n?.groups?.integrand)
          return {
            integrand: n.groups.integrand,
            lowerBound:
              S(n.groups.lowerBraced ?? n.groups.lowerPlain) ?? p.lowerBound,
            upperBound:
              S(n.groups.upperBraced ?? n.groups.upperPlain) ?? p.upperBound,
          };
        let r = t.match(
          RegExp(
            `\\\\int\\^(?:\\{(?<upperBraced>${_})\\}|(?<upperPlain>${_}))_(?:\\{(?<lowerBraced>${_})\\}|(?<lowerPlain>${_}))(?<integrand>.+?)dx`,
          ),
        );
        return r?.groups?.integrand
          ? {
              integrand: r.groups.integrand,
              lowerBound:
                S(r.groups.lowerBraced ?? r.groups.lowerPlain) ?? p.lowerBound,
              upperBound:
                S(r.groups.upperBraced ?? r.groups.upperPlain) ?? p.upperBound,
            }
          : {
              integrand:
                e.match(/^\s*f\s*\(\s*x\s*\)\s*=\s*(.+?)\s*$/i)?.[1] ?? e,
              lowerBound: p.lowerBound,
              upperBound: p.upperBound,
            };
      }),
      (k = (e) => {
        let t = w(e).replace(/\\,/g, ``),
          n = `(?:\\{${_}\\}|${_})`;
        return RegExp(`^\\\\int(?:_${n}\\^${n}|\\^${n}_${n}).+?dx$`).test(t);
      }),
      (A = (e) =>
        D(e)
          .replace(/pi/g, (e, t, n) =>
            /[a-z]/.test(n[t + 2] ?? ``) ? `\\pi ` : `\\pi`,
          )
          .replace(/\*/g, `\\cdot `)),
      (j = (e) => G(e, 4)),
      (M = (e) => {
        let {
          integrand: t,
          lowerBound: n,
          upperBound: r,
        } = typeof e == `string`
          ? { integrand: e, lowerBound: p.lowerBound, upperBound: p.upperBound }
          : e;
        return `\\int_{${j(n)}}^{${j(r)}} ${A(t)} \\, dx`;
      }),
      (N = (e, t) => {
        let n = Math.round(Number.isFinite(e) ? (e ?? p.subintervalCount) : 0),
          r = b(n || p.subintervalCount, m.min, m.max);
        if (t !== `simpson`) return r;
        let i = x(r);
        return b(i, m.min, m.max);
      }),
      (P = (e) => {
        let t = e.toLowerCase();
        return t.includes(`simpson`)
          ? `simpson`
          : t.includes(`trapezoid`)
            ? `trapezoidal`
            : t.includes(`riemann`) ||
                t.includes(`midpoint`) ||
                t.includes(`middle`) ||
                t.includes(`left`) ||
                t.includes(`right`)
              ? `riemann`
              : p.method;
      }),
      (F = (e) => {
        let t = e.toLowerCase();
        return t.includes(`left`)
          ? `left`
          : t.includes(`right`)
            ? `right`
            : t.includes(`midpoint`) || t.includes(`middle`)
              ? `middle`
              : p.riemannVariant;
      }),
      (I = (e) => {
        let t = e.match(/\bn\s*=\s*(\d+)/i);
        if (t?.[1]) return Number.parseInt(t[1], 10);
        let n = e.match(/(?:with|using)\s+(\d+)\s+subintervals?/i);
        return n?.[1] ? Number.parseInt(n[1], 10) : p.subintervalCount;
      }),
      (L = (e) => {
        let t = v(e.method ?? ``) ? e.method : p.method,
          n = y(e.riemannVariant ?? ``) ? e.riemannVariant : p.riemannVariant;
        return {
          integrand: D(e.integrand),
          lowerBound: C(e.lowerBound, p.lowerBound),
          method: t,
          riemannVariant: n,
          subintervalCount: N(e.subintervalCount, t),
          upperBound:
            C(e.upperBound, p.upperBound) === C(e.lowerBound, p.lowerBound)
              ? p.upperBound
              : C(e.upperBound, p.upperBound),
        };
      }),
      (R = (e) =>
        L({
          ...O(e),
          method: P(e),
          riemannVariant: F(e),
          subintervalCount: I(e),
        })),
      (z = ({ lowerBound: e, upperBound: t }) => [
        C(e, p.lowerBound),
        C(t, p.upperBound),
      ]),
      (B = (e) => {
        let [t, n] = z(e),
          r = Math.min(t, n),
          i = Math.max(t, n),
          a = Math.max(i - r, 1),
          o = Math.max(a * 0.15, 0.75);
        return [r - o, i + o];
      }),
      (V = (e) => E(L(e).integrand) ?? h),
      (H = (e, n) => t(V(e), n, {})),
      (U = (e) => M(L(e))),
      (W = (e) => L(e).integrand),
      (G = (e, t = 3) => {
        if (!Number.isFinite(e)) return `0`;
        let n = Number(e.toFixed(t));
        return Object.is(n, -0) ? `0` : n.toString();
      }),
      (K = (e, t) => {
        let n = 0;
        for (let r = 0; r < e; r += 1) n += t(r);
        return n;
      }),
      (q = (e) => {
        let t = L(e),
          [n, r] = z(t),
          i = t.subintervalCount,
          a = (r - n) / i,
          o = (e) => H(t, e);
        return t.method === `riemann`
          ? a *
              K(i, (e) => {
                let r =
                  t.riemannVariant === `left`
                    ? n + e * a
                    : t.riemannVariant === `right`
                      ? n + (e + 1) * a
                      : n + (e + 0.5) * a;
                return o(r);
              })
          : t.method === `trapezoidal`
            ? a *
              (0.5 * o(n) + K(i - 1, (e) => o(n + (e + 1) * a)) + 0.5 * o(r))
            : (a / 3) *
              (o(n) +
                o(r) +
                K(
                  i - 1,
                  (e) => ((e + 1) % 2 == 0 ? 2 : 4) * o(n + (e + 1) * a),
                ));
      }),
      (J = (e) => {
        let n = L(e),
          [r, i] = z(n),
          a = V(n),
          o = (i - r) / g,
          s = t(a, r, {}) + t(a, i, {});
        if (!Number.isFinite(s)) return NaN;
        let c = 0;
        for (let e = 1; e < g; e += 1) {
          let n = t(a, r + e * o, {});
          if (!Number.isFinite(n)) return NaN;
          c += (e % 2 == 0 ? 2 : 4) * n;
        }
        return (o / 3) * (s + c);
      }),
      (Y = (e) => J(L(e))),
      (X = (e) => {
        let t = L(e),
          n = q(t),
          r = Y(t);
        return { estimate: n, exactValue: r, error: n - r };
      }));
  }))();
}
export {
  G as a,
  W as c,
  Z as d,
  k as f,
  H as i,
  V as l,
  R as n,
  U as o,
  L as p,
  X as r,
  z as s,
  m as t,
  B as u,
};
//# sourceMappingURL=model-259fb49d2aba.js.map
