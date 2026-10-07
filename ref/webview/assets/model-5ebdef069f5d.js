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
  W;
function G() {
  return (G = e(() => {
    (r(),
      n(),
      l(),
      s(),
      (u = [0, 5]),
      (d = {
        integrand: `x`,
        lowerBound: u[0],
        subintervalCount: 8,
        upperBound: u[1],
      }),
      (f = { min: 2, max: 8, step: 1 }),
      (p = o(i(`y=x`))),
      (m = 2e3),
      (h = `-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)`),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e) => Math.round(e / 2) * 2),
      (v = (e) => {
        if (e == null) return null;
        let t = Number.parseFloat(e);
        return Number.isFinite(t) ? t : null;
      }),
      (y = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (b = (e) =>
        e
          .toLowerCase()
          .replace(/\\left|\\right/g, ``)
          .replace(/[−–—]/g, `-`)
          .replace(/\s+/g, ``)),
      (x = (e) => c(e)),
      (S = (e) => {
        let t = i(`y=${e}`);
        return !t || t.some((e) => e.type === `function`) || a(t).length > 0
          ? null
          : t;
      }),
      (C = (e) => {
        let t = x(e);
        return t.hasUnsupportedLetter || !t.integrand || !S(t.integrand)
          ? `x`
          : t.integrand;
      }),
      (w = (e) => {
        let t = b(e).replace(/\\,/g, ``),
          n = t.match(
            RegExp(
              `\\\\int_(?:\\{(?<lowerBraced>${h})\\}|(?<lowerPlain>${h}))\\^(?:\\{(?<upperBraced>${h})\\}|(?<upperPlain>${h}))(?<integrand>.+?)dx`,
            ),
          );
        if (n?.groups?.integrand)
          return {
            integrand: n.groups.integrand,
            lowerBound:
              v(n.groups.lowerBraced ?? n.groups.lowerPlain) ?? d.lowerBound,
            upperBound:
              v(n.groups.upperBraced ?? n.groups.upperPlain) ?? d.upperBound,
          };
        let r = t.match(
          RegExp(
            `\\\\int\\^(?:\\{(?<upperBraced>${h})\\}|(?<upperPlain>${h}))_(?:\\{(?<lowerBraced>${h})\\}|(?<lowerPlain>${h}))(?<integrand>.+?)dx`,
          ),
        );
        return r?.groups?.integrand
          ? {
              integrand: r.groups.integrand,
              lowerBound:
                v(r.groups.lowerBraced ?? r.groups.lowerPlain) ?? d.lowerBound,
              upperBound:
                v(r.groups.upperBraced ?? r.groups.upperPlain) ?? d.upperBound,
            }
          : {
              integrand:
                e.match(/^\s*f\s*\(\s*x\s*\)\s*=\s*(.+?)\s*$/i)?.[1] ?? e,
              lowerBound: d.lowerBound,
              upperBound: d.upperBound,
            };
      }),
      (T = (e) => {
        let t = b(e).replace(/\\,/g, ``),
          n = `(?:\\{${h}\\}|${h})`;
        return RegExp(`^\\\\int(?:_${n}\\^${n}|\\^${n}_${n}).+?dx$`).test(t);
      }),
      (E = (e) =>
        C(e)
          .replace(/pi/g, (e, t, n) =>
            /[a-z]/.test(n[t + 2] ?? ``) ? `\\pi ` : `\\pi`,
          )
          .replace(/\*/g, `\\cdot `)),
      (D = (e) => V(e, 4)),
      (O = (e) => {
        let {
          integrand: t,
          lowerBound: n,
          upperBound: r,
        } = typeof e == `string`
          ? { integrand: e, lowerBound: d.lowerBound, upperBound: d.upperBound }
          : e;
        return `\\int_{${D(n)}}^{${D(r)}} ${E(t)} \\, dx`;
      }),
      (k = (e) => {
        let t = Math.round(Number.isFinite(e) ? (e ?? d.subintervalCount) : 0),
          n = g(t || d.subintervalCount, f.min, f.max),
          r = _(n);
        return g(r, f.min, f.max);
      }),
      (A = (e) => {
        let t = e.match(/\bn\s*=\s*(\d+)/i);
        if (t?.[1]) return Number.parseInt(t[1], 10);
        let n = e.match(/(?:with|using)\s+(\d+)\s+subintervals?/i);
        return n?.[1] ? Number.parseInt(n[1], 10) : d.subintervalCount;
      }),
      (j = (e) => ({
        integrand: C(e.integrand),
        lowerBound: y(e.lowerBound, d.lowerBound),
        subintervalCount: k(e.subintervalCount),
        upperBound:
          y(e.upperBound, d.upperBound) === y(e.lowerBound, d.lowerBound)
            ? d.upperBound
            : y(e.upperBound, d.upperBound),
      })),
      (M = (e) => j({ ...w(e), subintervalCount: A(e) })),
      (N = ({ lowerBound: e, upperBound: t }) => [
        y(e, d.lowerBound),
        y(t, d.upperBound),
      ]),
      (P = (e) => {
        let [t, n] = N(e),
          r = Math.min(t, n),
          i = Math.max(t, n),
          a = Math.max(i - r, 1),
          o = Math.max(a * 0.15, 0.75);
        return [r - o, i + o];
      }),
      (F = (e) => S(j(e).integrand) ?? p),
      (I = (e, n) => t(F(e), n, {})),
      (L = (e) => O(j(e))),
      (R = (e) => j(e).integrand),
      (z = (e) => {
        let n = j(e),
          [r, i] = N(n),
          a = F(n),
          o = (i - r) / m,
          s = t(a, r, {}) + t(a, i, {});
        if (!Number.isFinite(s)) return NaN;
        let c = 0;
        for (let e = 1; e < m; e += 1) {
          let n = t(a, r + e * o, {});
          if (!Number.isFinite(n)) return NaN;
          c += (e % 2 == 0 ? 2 : 4) * n;
        }
        return (o / 3) * (s + c);
      }),
      (B = (e) => z(j(e))),
      (V = (e, t = 3) => {
        if (!Number.isFinite(e)) return `0`;
        let n = Number(e.toFixed(t));
        return Object.is(n, -0) ? `0` : n.toString();
      }),
      (H = (e, t) => {
        let n = 0;
        for (let r = 0; r < e; r += 1) n += t(r);
        return n;
      }),
      (U = (e) => {
        let t = j(e),
          [n, r] = N(t),
          i = t.subintervalCount,
          a = (r - n) / i,
          o = (e) => I(t, e);
        return (
          (a / 3) *
          (o(n) +
            o(r) +
            H(i - 1, (e) => ((e + 1) % 2 == 0 ? 2 : 4) * o(n + (e + 1) * a)))
        );
      }),
      (W = (e) => {
        let t = j(e),
          n = U(t),
          r = B(t);
        return { estimate: n, exactValue: r, error: n - r };
      }));
  }))();
}
export {
  V as a,
  P as c,
  G as d,
  T as f,
  I as i,
  R as l,
  M as n,
  L as o,
  j as p,
  W as r,
  N as s,
  f as t,
  F as u,
};
//# sourceMappingURL=model-5ebdef069f5d.js.map
