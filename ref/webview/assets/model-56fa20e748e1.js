import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { n as r, r as i } from "./tokenize-math-block-92dba400da42.js";
import { a, u as o } from "./classify-ada82896e961.js";
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (r(),
      n(),
      a(),
      (s = `\\int_{-\\pi}^{\\pi}\\int_{0}^{1+\\cos\\theta}f(r,\\theta)r\\,dr\\,d\\theta`),
      (c = [`r`, `theta`]),
      (l = 1e-8),
      (u = 96),
      (d = /\\int(?![a-zA-Z])/g),
      (f =
        /(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*(r|\\(?:theta|vartheta)|theta)\s*(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*(r|\\(?:theta|vartheta)|theta)\s*$/i),
      (p = (e) =>
        o(e)
          .replaceAll(`∫`, `\\int`)
          .replaceAll(`θ`, `\\theta`)
          .replace(/\\vartheta\b/gi, `\\theta`)
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .replace(/\\(?:quad|qquad)(?![a-zA-Z])/g, ` `)
          .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
          .trim()),
      (m = (e) => (e.toLowerCase() === `r` ? `r` : `theta`)),
      (h = (e, t) => {
        let n = t;
        for (; /\s/.test(e[n] ?? ``); ) n += 1;
        return n;
      }),
      (g = (e, t) => {
        let n = h(e, t),
          r = e[n];
        if (r === `{` || r === `(`) {
          let t = r === `{` ? `}` : `)`,
            i = 0;
          for (let a = n; a < e.length; a += 1)
            if ((e[a] === r && (i += 1), e[a] === t && --i, i === 0))
              return { content: e.slice(n + 1, a).trim(), end: a + 1 };
          return null;
        }
        let i = e
          .slice(n)
          .match(
            /^[+-]?(?:\\pi|π|\\theta|theta|(?:\d+(?:\.\d*)?|\.\d+)|[er])/i,
          );
        return i ? { content: i[0], end: n + i[0].length } : null;
      }),
      (_ = (e) => {
        let t = i(`y=${e}`);
        if (!t) return null;
        let n = new Set();
        for (let e of t) {
          if (e.type !== `identifier`) continue;
          let t = e.value.toLowerCase();
          if (t !== `pi` && t !== `e`) {
            if (!c.includes(t)) return null;
            n.add(t);
          }
        }
        return { dependencies: [...n], source: e, tokens: t };
      }),
      (v = (e, n = {}) => {
        if (e.dependencies.some((e) => !Number.isFinite(n[e]))) return null;
        let r = t(e.tokens, n.r ?? n.theta ?? 0, n);
        return Number.isFinite(r) && Math.abs(r) <= 20 ? r : null;
      }),
      (y = (e, t) => {
        let n = h(e, t);
        if (!e.startsWith(`\\int`, n)) return null;
        n += 4;
        let r = null,
          i = null;
        for (let t = 0; t < 2; t += 1) {
          ((n = h(e, n)),
            e.startsWith(`\\limits`, n) && (n = h(e, n + 7)),
            e.startsWith(`\\nolimits`, n) && (n = h(e, n + 9)));
          let t = e[n];
          if (t !== `_` && t !== `^`) return null;
          let a = g(e, n + 1),
            o = a ? _(a.content) : null;
          if (!a || !o) return null;
          if (t === `_`) {
            if (r) return null;
            r = o;
          } else {
            if (i) return null;
            i = o;
          }
          n = a.end;
        }
        return r && i ? { lower: r, upper: i, end: n } : null;
      }),
      (b = (e, t) => {
        let n = v(e.lower, t),
          r = v(e.upper, t);
        return n == null || r == null ? null : { lower: n, upper: r };
      }),
      (x = (e) => {
        if (!e?.trim() || /[∮∬∭]/.test(e)) return null;
        let t = o(e),
          n = p(e),
          r = [...n.matchAll(d)];
        if (r.length !== 2 || r[0]?.index == null) return null;
        let i = r[0].index,
          a = n.slice(0, i).trim();
        if (a && !/^[a-zA-Z][a-zA-Z0-9_]*(?:\([^)]*\))?\s*=\s*$/.test(a))
          return null;
        let s = i,
          c = [];
        for (let e = 0; e < 2; e += 1) {
          let e = y(n, s);
          if (!e) return null;
          (c.push({ lower: e.lower, upper: e.upper }), (s = e.end));
        }
        let l = n.slice(s).trim(),
          h = l.match(f);
        if (!h || h.index == null) return null;
        let g = h.slice(1).map(m);
        if (new Set(g).size !== 2) return null;
        let _ = l.slice(0, h.index).trim();
        if (!_ || /(?:\\int|[∮∬∭])/.test(_)) return null;
        let v = [...g].reverse(),
          [x, S] = v,
          C = { [x]: c[0], [S]: c[1] };
        for (let e of Object.values(C[x]))
          if (e.dependencies.length !== 0) return null;
        for (let e of Object.values(C[S]))
          if (e.dependencies.some((e) => e !== x)) return null;
        let w = b(C[x], {});
        if (!w || (x === `r` && Math.min(w.lower, w.upper) < 0)) return null;
        let T = x === `r` ? Math.max(Math.abs(w.lower), Math.abs(w.upper)) : 0,
          E =
            x === `theta` ? Math.max(Math.abs(w.lower), Math.abs(w.upper)) : 0;
        for (let e = 0; e <= u; e += 1) {
          let t = w.lower + ((w.upper - w.lower) * e) / u,
            n = b(C[S], { [x]: t });
          if (!n || (S === `r` && Math.min(n.lower, n.upper) < 0)) return null;
          let r = Math.max(Math.abs(n.lower), Math.abs(n.upper));
          S === `r` ? (T = Math.max(T, r)) : (E = Math.max(E, r));
        }
        let D = b(C[S], { [x]: (w.lower + w.upper) / 2 });
        return D
          ? {
              axisOrder: v,
              bounds: { [x]: w, [S]: D },
              differentialOrder: g,
              expressions: C,
              integrand: _,
              maxAngle: E,
              maxRadius: T,
              prefix: a,
              source: t,
            }
          : null;
      }),
      (S = (e, t) =>
        e.formatNumber(Math.abs(t) < l ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (C = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < l
          ? `0`
          : Math.abs(n - 1) < l
            ? `\\pi`
            : Math.abs(n + 1) < l
              ? `-\\pi`
              : Math.abs(n - 2) < l
                ? `2\\pi`
                : Math.abs(n + 2) < l
                  ? `-2\\pi`
                  : Math.abs(n - 0.5) < l
                    ? `\\frac{\\pi}{2}`
                    : Math.abs(n + 0.5) < l
                      ? `-\\frac{\\pi}{2}`
                      : Math.abs(n - 1.5) < l
                        ? `\\frac{3\\pi}{2}`
                        : Math.abs(n + 1.5) < l
                          ? `-\\frac{3\\pi}{2}`
                          : `${S(e, n)}\\pi`;
      }),
      (w = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < l
          ? `0`
          : Math.abs(n - 1) < l
            ? `π`
            : Math.abs(n + 1) < l
              ? `-π`
              : `${S(e, n)}π`;
      }),
      (T = (e, t, n) => {
        let r = e.axisOrder
            .map((r) => {
              let i = e.bounds[r],
                a = t[r],
                o = e.expressions[r],
                s = r === `theta` ? C : S;
              return `\\int_{${o.lower.dependencies.length > 0 || Math.abs(i.lower - a.lower) < l ? o.lower.source : s(n, a.lower).replaceAll(`,`, `{,}`)}}^{${o.upper.dependencies.length > 0 || Math.abs(i.upper - a.upper) < l ? o.upper.source : s(n, a.upper).replaceAll(`,`, `{,}`)}}`;
            })
            .join(``),
          i = e.differentialOrder
            .map((e) => `\\,d${e === `theta` ? `\\theta` : e}`)
            .join(``);
        return `${e.prefix}${r}${e.integrand}${i}`;
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (E(),
      (D = 0.01),
      (O = 0.01),
      (k = 192),
      (A = 384),
      (j = x(s)),
      (M = (e) => `${e}Lower`),
      (N = (e) => `${e}Upper`),
      (P = (e, t, n) => Math.min(n, Math.max(t, e))),
      (F = (e, t) => ({ x: e * Math.cos(t), y: e * Math.sin(t) })),
      (I = (e) => ({
        activeAxis: e.axisOrder[1],
        rLower: e.bounds.r.lower,
        rUpper: e.bounds.r.upper,
        sourceContent: e.source,
        thetaLower: e.bounds.theta.lower,
        thetaUpper: e.bounds.theta.upper,
      })),
      (L = (e) => I(x(e) ?? j)),
      (R = (e, t, n, r = {}) => {
        let i = e.expressions[n],
          a = i.lower.dependencies.length === 0 ? t[M(n)] : v(i.lower, r),
          o = i.upper.dependencies.length === 0 ? t[N(n)] : v(i.upper, r);
        return a == null || o == null ? null : { lower: a, upper: o };
      }),
      (z = (e, t) => {
        let [n, r] = e.axisOrder,
          i = R(e, t, n);
        if (!i) return !1;
        for (let a = 0; a <= k; a += 1) {
          let o = i.lower + ((i.upper - i.lower) * a) / k;
          if (!R(e, t, r, { [n]: o })) return !1;
        }
        return !0;
      }),
      (B = (e) => {
        let t = x(e.sourceContent) ?? j,
          n = I(t),
          r = {
            activeAxis:
              e.activeAxis === `r` || e.activeAxis === `theta`
                ? e.activeAxis
                : n.activeAxis,
            rLower: Number.isFinite(e.rLower) ? P(e.rLower, 0, 20) : n.rLower,
            rUpper: Number.isFinite(e.rUpper) ? P(e.rUpper, 0, 20) : n.rUpper,
            sourceContent: t.source,
            thetaLower: Number.isFinite(e.thetaLower)
              ? P(e.thetaLower, -20, 20)
              : n.thetaLower,
            thetaUpper: Number.isFinite(e.thetaUpper)
              ? P(e.thetaUpper, -20, 20)
              : n.thetaUpper,
          };
        return z(t, r) ? r : n;
      }),
      (V = (e) => {
        let t = B(e);
        return {
          r: { lower: t.rLower, upper: t.rUpper },
          theta: { lower: t.thetaLower, upper: t.thetaUpper },
        };
      }),
      (H = (e) => Math.min(20, Math.max(2, Math.ceil(e.maxRadius) + 1))),
      (U = (e) =>
        Math.min(
          20,
          Math.max(Math.PI * 2, Math.ceil(e.maxAngle / Math.PI) * Math.PI),
        )),
      (W = (e, t, n) => {
        let [r, i] = e.axisOrder,
          a = R(e, t, r);
        return Array.from({ length: n + 1 }, (o, s) => {
          let c = a.lower + ((a.upper - a.lower) * s) / n;
          return { inner: R(e, t, i, { [r]: c }), outerValue: c };
        });
      }),
      (G = (e) => {
        let t = B(e),
          n = x(t.sourceContent) ?? j,
          [r, i] = n.axisOrder,
          a = R(n, t, r),
          o = W(n, t, k),
          s = o.map(({ outerValue: e, inner: t }) =>
            r === `theta` ? F(t.lower, e) : F(e, t.lower),
          ),
          c = o.map(({ outerValue: e, inner: t }) =>
            r === `theta` ? F(t.upper, e) : F(e, t.upper),
          ),
          l = (e) =>
            Array.from({ length: 49 }, (t, n) => {
              let i =
                e.inner.lower + ((e.inner.upper - e.inner.lower) * n) / 48;
              return r === `theta` ? F(i, e.outerValue) : F(e.outerValue, i);
            }),
          u = l(o[0]),
          d = l(o.at(-1)),
          f = [...s, ...c, ...u, ...d],
          p = Math.min(
            20,
            Math.max(
              1,
              Math.ceil(Math.max(...f.map((e) => Math.hypot(e.x, e.y)))) + 0.4,
            ),
          ),
          m = W(n, t, A),
          h = (a.upper - a.lower) / A,
          g = 0;
        for (let e = 0; e < A; e += 1) {
          let t = m[e],
            n = m[e + 1],
            i = ({ inner: e, outerValue: t }) =>
              r === `theta`
                ? (e.upper ** 2 - e.lower ** 2) / 2
                : t * (e.upper - e.lower);
          g += ((i(t) + i(n)) / 2) * h;
        }
        return {
          area: g,
          bounds: V(t),
          formula: `${r}:[${a.lower},${a.upper}],${i}:[${t[M(i)]},${t[N(i)]}]`,
          parsed: n,
          radiusLimit: p,
          scene: {
            kind: `plane`,
            bounds: { xMin: -p, xMax: p, yMin: -p, yMax: p },
            polygons: [
              {
                points: [...c, ...s.slice().reverse()],
                role: `secondary`,
                opacity: 0.24,
              },
            ],
            curves: [
              { points: c, role: `primary`, width: 2.2 },
              { points: s, role: `primary`, width: 1.7 },
              { points: u, role: `third`, width: 1.7 },
              { points: d, role: `third`, width: 1.7 },
            ],
          },
          state: `r=[${t.rLower},${t.rUpper}],theta=[${t.thetaLower},${t.thetaUpper}],area=${g}`,
          thetaLimit: U(n),
          values: t,
        };
      }));
  }))();
}
export {
  U as a,
  K as c,
  C as d,
  w as f,
  x as g,
  E as h,
  L as i,
  B as l,
  S as m,
  D as n,
  V as o,
  T as p,
  G as r,
  H as s,
  O as t,
  c as u,
};
//# sourceMappingURL=model-56fa20e748e1.js.map
