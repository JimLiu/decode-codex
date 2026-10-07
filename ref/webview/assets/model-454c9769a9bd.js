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
  J;
function Y() {
  return (Y = e(() => {
    (r(),
      n(),
      l(),
      s(),
      (u = [`riemann`]),
      (d = [`left`, `middle`, `right`]),
      (f = [0, 5]),
      (p = {
        integrand: `x`,
        lowerBound: f[0],
        method: `riemann`,
        riemannVariant: `middle`,
        subintervalCount: 8,
        upperBound: f[1],
      }),
      (m = { min: 2, max: 20, step: 1 }),
      (h = o(i(`y=x`))),
      (g = 2e3),
      (_ = `-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)`),
      (v = (e) => u.includes(e)),
      (y = (e) => d.includes(e)),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = (e) => {
        if (e == null) return null;
        let t = Number.parseFloat(e);
        return Number.isFinite(t) ? t : null;
      }),
      (S = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (C = (e) =>
        e
          .toLowerCase()
          .replace(/\\left|\\right/g, ``)
          .replace(/[−–—]/g, `-`)
          .replace(/\s+/g, ``)),
      (w = (e) => {
        let t = Math.round(Number.isFinite(e) ? (e ?? p.subintervalCount) : 0);
        return b(t || p.subintervalCount, m.min, m.max);
      }),
      (T = (e) => c(e)),
      (E = (e) => {
        let t = T(e);
        return t.hasUnsupportedLetter || !t.integrand ? `x` : t.integrand;
      }),
      (D = (e) => {
        let t = C(e).replace(/\\,/g, ``),
          n = t.match(
            RegExp(
              `\\\\int_(?:\\{(?<lowerBraced>${_})\\}|(?<lowerPlain>${_}))\\^(?:\\{(?<upperBraced>${_})\\}|(?<upperPlain>${_}))(?<integrand>.+?)dx`,
            ),
          );
        if (n?.groups?.integrand)
          return {
            integrand: n.groups.integrand,
            lowerBound:
              x(n.groups.lowerBraced ?? n.groups.lowerPlain) ?? p.lowerBound,
            upperBound:
              x(n.groups.upperBraced ?? n.groups.upperPlain) ?? p.upperBound,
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
                x(r.groups.lowerBraced ?? r.groups.lowerPlain) ?? p.lowerBound,
              upperBound:
                x(r.groups.upperBraced ?? r.groups.upperPlain) ?? p.upperBound,
            }
          : {
              integrand:
                e.match(/^\s*f\s*\(\s*x\s*\)\s*=\s*(.+?)\s*$/i)?.[1] ?? e,
              lowerBound: p.lowerBound,
              upperBound: p.upperBound,
            };
      }),
      (O = (e) => {
        let t = C(e).replace(/\\,/g, ``),
          n = `(?:\\{${_}\\}|${_})`;
        return RegExp(`^\\\\int(?:_${n}\\^${n}|\\^${n}_${n}).+?dx$`).test(t);
      }),
      (k = (e) => E(e).replace(/pi/g, `\\pi`).replace(/\*/g, `\\cdot `)),
      (A = (e) => U(e, 4)),
      (j = (e) => {
        let {
          integrand: t,
          lowerBound: n,
          upperBound: r,
        } = typeof e == `string`
          ? { integrand: e, lowerBound: p.lowerBound, upperBound: p.upperBound }
          : e;
        return `\\int_{${A(n)}}^{${A(r)}} ${k(t)} \\, dx`;
      }),
      (M = (e) => {
        let t = i(`y=${E(e)}`);
        return !t || t.some((e) => e.type === `function`) || a(t).length > 0
          ? null
          : t;
      }),
      (N = (e) => {
        let t = e.toLowerCase();
        return t.includes(`left`)
          ? `left`
          : t.includes(`right`)
            ? `right`
            : t.includes(`midpoint`) || t.includes(`middle`)
              ? `middle`
              : p.riemannVariant;
      }),
      (P = (e) => {
        let t = e.match(/\bn\s*=\s*(\d+)/i);
        if (t?.[1]) return Number.parseInt(t[1], 10);
        let n = e.match(/with\s+(\d+)\s+subintervals?/i);
        return n?.[1] ? Number.parseInt(n[1], 10) : p.subintervalCount;
      }),
      (F = (e) => {
        let t = v(e.method ?? ``) ? e.method : p.method,
          n = y(e.riemannVariant ?? ``) ? e.riemannVariant : p.riemannVariant;
        return {
          integrand: E(e.integrand),
          lowerBound: S(e.lowerBound, p.lowerBound),
          method: t,
          riemannVariant: n,
          subintervalCount: w(e.subintervalCount),
          upperBound:
            S(e.upperBound, p.upperBound) === S(e.lowerBound, p.lowerBound)
              ? p.upperBound
              : S(e.upperBound, p.upperBound),
        };
      }),
      (I = (e) =>
        F({
          ...D(e),
          method: p.method,
          riemannVariant: N(e),
          subintervalCount: P(e),
        })),
      (L = ({ lowerBound: e, upperBound: t }) => [
        S(e, p.lowerBound),
        S(t, p.upperBound),
      ]),
      (R = (e) => {
        let [t, n] = L(e),
          r = Math.min(t, n),
          i = Math.max(t, n),
          a = Math.max(i - r, 1),
          o = Math.max(a * 0.15, 0.75);
        return [r - o, i + o];
      }),
      (z = (e, n) => t(H(e), n, {})),
      (B = (e) => j(F(e))),
      (V = (e) => F(e).integrand),
      (H = (e) => M(F(e).integrand) ?? h),
      (U = (e, t = 3) => {
        if (!Number.isFinite(e)) return `0`;
        let n = Number(e.toFixed(t));
        return Object.is(n, -0) ? `0` : n.toString();
      }),
      (W = (e, t) => {
        let n = 0;
        for (let r = 0; r < e; r += 1) n += t(r);
        return n;
      }),
      (G = (e) => {
        let n = F(e),
          [r, i] = L(n),
          a = n.subintervalCount,
          o = (i - r) / a,
          s = H(n);
        return (
          o *
          W(a, (e) => {
            let i =
              n.riemannVariant === `left`
                ? r + e * o
                : n.riemannVariant === `right`
                  ? r + (e + 1) * o
                  : r + (e + 0.5) * o;
            return t(s, i, {});
          })
        );
      }),
      (K = (e) => {
        let n = F(e),
          [r, i] = L(n),
          a = H(n),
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
      (q = (e) => K(F(e))),
      (J = (e) => {
        let t = F(e),
          n = G(t),
          r = q(t);
        return { estimate: n, exactValue: r, error: n - r };
      }));
  }))();
}
export {
  U as a,
  V as c,
  Y as d,
  O as f,
  z as i,
  H as l,
  I as n,
  B as o,
  F as p,
  J as r,
  L as s,
  m as t,
  R as u,
};
//# sourceMappingURL=model-454c9769a9bd.js.map
