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
  G;
function K() {
  return (K = e(() => {
    (r(),
      n(),
      l(),
      s(),
      (u = [`trapezoidal`]),
      (d = [0, 5]),
      (f = {
        integrand: `x`,
        lowerBound: d[0],
        method: `trapezoidal`,
        subintervalCount: 8,
        upperBound: d[1],
      }),
      (p = { min: 2, max: 20, step: 1 }),
      (m = o(i(`y=x`))),
      (h = 2e3),
      (g = `-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)`),
      (_ = (e) => u.includes(e)),
      (v = (e, t, n) => Math.min(Math.max(e, t), n)),
      (y = (e) => {
        if (e == null) return null;
        let t = Number.parseFloat(e);
        return Number.isFinite(t) ? t : null;
      }),
      (b = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (x = (e) =>
        e
          .toLowerCase()
          .replace(/\\left|\\right/g, ``)
          .replace(/[−–—]/g, `-`)
          .replace(/\s+/g, ``)),
      (S = (e) => {
        let t = Math.round(Number.isFinite(e) ? (e ?? f.subintervalCount) : 0);
        return v(t || f.subintervalCount, p.min, p.max);
      }),
      (C = (e) => c(e)),
      (w = (e) => {
        let t = i(`y=${e}`);
        return !t || t.some((e) => e.type === `function`) || a(t).length > 0
          ? null
          : t;
      }),
      (T = (e) => {
        let t = C(e);
        return t.hasUnsupportedLetter || !t.integrand || !w(t.integrand)
          ? `x`
          : t.integrand;
      }),
      (E = (e) => {
        let t = x(e).replace(/\\,/g, ``),
          n = t.match(
            RegExp(
              `\\\\int_(?:\\{(?<lowerBraced>${g})\\}|(?<lowerPlain>${g}))\\^(?:\\{(?<upperBraced>${g})\\}|(?<upperPlain>${g}))(?<integrand>.+?)dx`,
            ),
          );
        if (n?.groups?.integrand)
          return {
            integrand: n.groups.integrand,
            lowerBound:
              y(n.groups.lowerBraced ?? n.groups.lowerPlain) ?? f.lowerBound,
            upperBound:
              y(n.groups.upperBraced ?? n.groups.upperPlain) ?? f.upperBound,
          };
        let r = t.match(
          RegExp(
            `\\\\int\\^(?:\\{(?<upperBraced>${g})\\}|(?<upperPlain>${g}))_(?:\\{(?<lowerBraced>${g})\\}|(?<lowerPlain>${g}))(?<integrand>.+?)dx`,
          ),
        );
        return r?.groups?.integrand
          ? {
              integrand: r.groups.integrand,
              lowerBound:
                y(r.groups.lowerBraced ?? r.groups.lowerPlain) ?? f.lowerBound,
              upperBound:
                y(r.groups.upperBraced ?? r.groups.upperPlain) ?? f.upperBound,
            }
          : {
              integrand:
                e.match(/^\s*f\s*\(\s*x\s*\)\s*=\s*(.+?)\s*$/i)?.[1] ?? e,
              lowerBound: f.lowerBound,
              upperBound: f.upperBound,
            };
      }),
      (D = (e) => {
        let t = x(e).replace(/\\,/g, ``),
          n = `(?:\\{${g}\\}|${g})`;
        return RegExp(`^\\\\int(?:_${n}\\^${n}|\\^${n}_${n}).+?dx$`).test(t);
      }),
      (O = (e) => T(e).replace(/pi/g, `\\pi`).replace(/\*/g, `\\cdot `)),
      (k = (e) => B(e, 4)),
      (A = (e) => {
        let {
          integrand: t,
          lowerBound: n,
          upperBound: r,
        } = typeof e == `string`
          ? { integrand: e, lowerBound: f.lowerBound, upperBound: f.upperBound }
          : e;
        return `\\int_{${k(n)}}^{${k(r)}} ${O(t)} \\, dx`;
      }),
      (j = (e) => {
        let t = e.match(/\bn\s*=\s*(\d+)/i);
        if (t?.[1]) return Number.parseInt(t[1], 10);
        let n = e.match(/(?:with|using)\s+(\d+)\s+subintervals?/i);
        return n?.[1] ? Number.parseInt(n[1], 10) : f.subintervalCount;
      }),
      (M = (e) => {
        let t = _(e.method ?? ``) ? e.method : f.method;
        return {
          integrand: T(e.integrand),
          lowerBound: b(e.lowerBound, f.lowerBound),
          method: t,
          subintervalCount: S(e.subintervalCount),
          upperBound:
            b(e.upperBound, f.upperBound) === b(e.lowerBound, f.lowerBound)
              ? f.upperBound
              : b(e.upperBound, f.upperBound),
        };
      }),
      (N = (e) => M({ ...E(e), method: f.method, subintervalCount: j(e) })),
      (P = ({ lowerBound: e, upperBound: t }) => [
        b(e, f.lowerBound),
        b(t, f.upperBound),
      ]),
      (F = (e) => {
        let [t, n] = P(e),
          r = Math.min(t, n),
          i = Math.max(t, n),
          a = Math.max(i - r, 1),
          o = Math.max(a * 0.15, 0.75);
        return [r - o, i + o];
      }),
      (I = (e) => w(M(e).integrand) ?? m),
      (L = (e, n) => t(I(e), n, {})),
      (R = (e) => A(M(e))),
      (z = (e) => M(e).integrand),
      (B = (e, t = 3) => {
        if (!Number.isFinite(e)) return `0`;
        let n = Number(e.toFixed(t));
        return Object.is(n, -0) ? `0` : n.toString();
      }),
      (V = (e, t) => {
        let n = 0;
        for (let r = 0; r < e; r += 1) n += t(r);
        return n;
      }),
      (H = (e) => {
        let n = M(e),
          [r, i] = P(n),
          a = n.subintervalCount,
          o = (i - r) / a,
          s = I(n),
          c = (e) => t(s, e, {});
        return (
          o * (0.5 * c(r) + V(a - 1, (e) => c(r + (e + 1) * o)) + 0.5 * c(i))
        );
      }),
      (U = (e) => {
        let n = M(e),
          [r, i] = P(n),
          a = I(n),
          o = (i - r) / h,
          s = t(a, r, {}) + t(a, i, {});
        if (!Number.isFinite(s)) return NaN;
        let c = 0;
        for (let e = 1; e < h; e += 1) {
          let n = t(a, r + e * o, {});
          if (!Number.isFinite(n)) return NaN;
          c += (e % 2 == 0 ? 2 : 4) * n;
        }
        return (o / 3) * (s + c);
      }),
      (W = (e) => U(M(e))),
      (G = (e) => {
        let t = M(e),
          n = H(t),
          r = W(t);
        return { estimate: n, exactValue: r, error: n - r };
      }));
  }))();
}
export {
  B as a,
  z as c,
  K as d,
  D as f,
  L as i,
  I as l,
  N as n,
  R as o,
  M as p,
  G as r,
  P as s,
  p as t,
  F as u,
};
//# sourceMappingURL=model-b06437739c5d.js.map
