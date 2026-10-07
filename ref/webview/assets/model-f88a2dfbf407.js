import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { n as r, r as i } from "./tokenize-math-block-92dba400da42.js";
var a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (r(),
      n(),
      (a = `\\int_{0}^{2}\\int_{0}^{1}\\int_{0}^{x+y} f\\,dz\\,dy\\,dx`),
      (o = [`x`, `y`, `z`]),
      (s = new Set([`e`, `pi`])),
      (c = /\\int(?![a-zA-Z])/g),
      (l =
        /(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*([xyz])\s*(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*([xyz])\s*(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*([xyz])\s*$/i),
      (u = 12),
      (d = (e) => {
        let t = e.trim();
        return (t.startsWith(`\\(`) && t.endsWith(`\\)`)) ||
          (t.startsWith(`\\[`) && t.endsWith(`\\]`))
          ? t.slice(2, -2).trim()
          : t.startsWith(`$`) && t.endsWith(`$`)
            ? t.slice(1, -1).trim()
            : t;
      }),
      (f = (e) =>
        d(e)
          .replaceAll(`∫`, `\\int`)
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .replace(/\\(?:quad|qquad)(?![a-zA-Z])/g, ` `)
          .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
          .trim()),
      (p = (e, t) => {
        let n = t;
        for (; /\s/.test(e[n] ?? ``); ) n += 1;
        return n;
      }),
      (m = (e, t) => {
        let n = p(e, t),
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
          .match(/^[+-]?(?:\\pi|π|(?:\d+(?:\.\d*)?|\.\d+)|[exyz])/i);
        return i ? { content: i[0], end: n + i[0].length } : null;
      }),
      (h = (e) => {
        let t = i(`y=${e}`);
        if (!t) return null;
        let n = new Set();
        for (let e of t) {
          if (e.type !== `identifier`) continue;
          let t = e.value.toLowerCase();
          if (!s.has(t)) {
            if (!o.includes(t)) return null;
            n.add(t);
          }
        }
        return { dependencies: [...n], source: e, tokens: t };
      }),
      (g = (e, n = {}, r = 0) => {
        if (e.dependencies.some((e) => !Number.isFinite(n[e]))) return null;
        let i = t(e.tokens, n.x ?? 0, n) + r;
        return Number.isFinite(i) && Math.abs(i) <= 20 ? i : null;
      }),
      (_ = (e, t) => {
        let n = p(e, t);
        if (!e.startsWith(`\\int`, n)) return null;
        n += 4;
        let r = null,
          i = null;
        for (let t = 0; t < 2; t += 1) {
          ((n = p(e, n)),
            e.startsWith(`\\limits`, n) && (n = p(e, n + 7)),
            e.startsWith(`\\nolimits`, n) && (n = p(e, n + 9)));
          let t = e[n];
          if (t !== `_` && t !== `^`) return null;
          let a = m(e, n + 1),
            o = a ? h(a.content) : null;
          if (!a || !o) return null;
          if (t === `_`) {
            if (r != null) return null;
            r = o;
          } else {
            if (i != null) return null;
            i = o;
          }
          n = a.end;
        }
        return !r || !i ? null : { end: n, lower: r, upper: i };
      }),
      (v = (e, t) => {
        let n = g(e.lower, t),
          r = g(e.upper, t);
        return n == null || r == null ? null : { lower: n, upper: r };
      }),
      (y = (e, t) => {
        let [n, r, i] = t,
          a = v(e[n], {});
        if (!a) return null;
        let o = Math.max(Math.abs(a.lower), Math.abs(a.upper));
        for (let t = 0; t <= u; t += 1) {
          let s = a.lower + ((a.upper - a.lower) * t) / u,
            c = { [n]: s },
            l = v(e[r], c);
          if (!l) return null;
          o = Math.max(o, Math.abs(l.lower), Math.abs(l.upper));
          for (let t = 0; t <= u; t += 1) {
            let n = l.lower + ((l.upper - l.lower) * t) / u,
              a = v(e[i], { ...c, [r]: n });
            if (!a) return null;
            o = Math.max(o, Math.abs(a.lower), Math.abs(a.upper));
          }
        }
        return o;
      }),
      (b = (e, t) => {
        let n = {},
          r = {};
        for (let i of t) {
          let t = v(e[i], r);
          if (!t) return null;
          ((n[i] = t), (r[i] = (t.lower + t.upper) / 2));
        }
        return n;
      }),
      (x = (e) => {
        if (!e?.trim() || /[∮∬∭]/.test(e)) return null;
        let t = d(e),
          n = f(e),
          r = [...n.matchAll(c)];
        if (r.length !== 3 || r[0]?.index == null) return null;
        let i = r[0].index,
          a = n.slice(0, i).trim();
        if (a && !/^[a-zA-Z][a-zA-Z0-9_]*(?:\([^)]*\))?\s*=\s*$/.test(a))
          return null;
        let s = [],
          u = i;
        for (let e = 0; e < 3; e += 1) {
          let e = _(n, u);
          if (!e) return null;
          (s.push({ lower: e.lower, upper: e.upper }), (u = e.end));
        }
        let p = n.slice(u).trim(),
          m = p.match(l);
        if (!m || m.index == null) return null;
        let h = m.slice(1).map((e) => e.toLowerCase());
        if (new Set(h).size !== o.length) return null;
        let g = p.slice(0, m.index).trim();
        if (!g || /(?:\\int|[∮∬∭])/.test(g)) return null;
        let v = [...h].reverse(),
          x = {};
        for (let e = 0; e < s.length; e += 1) {
          let t = v[e],
            n = new Set(v.slice(0, e)),
            r = s[e];
          if (
            [...r.lower.dependencies, ...r.upper.dependencies].some(
              (e) => !n.has(e),
            )
          )
            return null;
          x[t] = r;
        }
        let S = y(x, v);
        if (S == null) return null;
        let C = b(x, v);
        return C
          ? {
              axisOrder: v,
              bounds: C,
              differentialOrder: h,
              expressions: x,
              integrand: g,
              isRectangular: o.every(
                (e) =>
                  x[e].lower.dependencies.length === 0 &&
                  x[e].upper.dependencies.length === 0,
              ),
              maxCoordinate: S,
              prefix: a,
              source: t,
            }
          : null;
      }),
      (S = (e, t, n, r) => {
        if (e.dependencies.length === 0) return r(n);
        let i = n - t;
        if (Math.abs(i) < 1e-9) return e.source;
        let a = i < 0 ? `-` : `+`;
        return `\\left(${e.source}\\right)${a}${r(Math.abs(i))}`;
      }),
      (C = (e, t, n) => {
        let r = e.axisOrder
            .map((r) => {
              let i = t[r],
                a = e.bounds[r],
                o = e.expressions[r];
              return `\\int_{${S(o.lower, a.lower, i.lower, n)}}^{${S(o.upper, a.upper, i.upper, n)}}`;
            })
            .join(``),
          i = e.differentialOrder.map((e) => `\\,d${e}`).join(``);
        return `${e.prefix}${r}${e.integrand}${i}`;
      }));
  }))();
}
var T,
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
  X,
  Z,
  Q,
  $;
function ee() {
  return (ee = e(() => {
    (w(),
      (T = x(a)),
      (E = 0.01),
      (D = 24),
      (O = 64),
      (k = 64),
      (A = 4),
      (j = (e) => {
        let t = [];
        for (let n of e.tokens)
          if (n.type === `number`) t.push({ degree: 0, constant: n.value });
          else if (n.type === `identifier`)
            t.push({
              degree: +!!e.dependencies.includes(n.value.toLowerCase()),
              constant:
                n.value.toLowerCase() === `pi`
                  ? Math.PI
                  : n.value.toLowerCase() === `e`
                    ? Math.E
                    : null,
            });
          else if (n.type === `function`) {
            if (n.value !== `neg` || t.length === 0) return !1;
            let e = t.pop();
            t.push({
              degree: e.degree,
              constant: e.constant === null ? null : -e.constant,
            });
          } else if (n.type === `operator`) {
            let e = t.pop(),
              r = t.pop();
            if (!r || !e) return !1;
            let i,
              a = null;
            switch (n.value) {
              case `+`:
              case `-`:
                ((i = Math.max(r.degree, e.degree)),
                  r.constant !== null &&
                    e.constant !== null &&
                    (a =
                      n.value === `+`
                        ? r.constant + e.constant
                        : r.constant - e.constant));
                break;
              case `*`:
                ((i = r.degree + e.degree),
                  r.constant !== null &&
                    e.constant !== null &&
                    (a = r.constant * e.constant));
                break;
              case `/`:
                if (e.degree !== 0) return !1;
                ((i = r.degree),
                  r.constant !== null &&
                    e.constant !== null &&
                    (a = r.constant / e.constant));
                break;
              case `^`:
                if (e.constant === 0) ((i = 0), (a = 1));
                else if (e.constant === 1) ((i = r.degree), (a = r.constant));
                else return !1;
                break;
              default:
                return !1;
            }
            if (i > 1) return !1;
            t.push({ degree: i, constant: a });
          } else return !1;
        return t.length === 1 && t[0].degree <= 1;
      }),
      (M = (e) =>
        o.every((t) =>
          [`lower`, `upper`].every((n) => j(e.expressions[t][n])),
        )),
      (N = (e) => {
        let t = M(e);
        return { edges: t ? 1 : O, surfaces: t ? 1 : D, volume: t ? A : k };
      }),
      (P = (e) => `${e}Lower`),
      (F = (e) => `${e}Upper`),
      (I = (e) => ({
        xLower: e.bounds.x.lower,
        xUpper: e.bounds.x.upper,
        yLower: e.bounds.y.lower,
        yUpper: e.bounds.y.upper,
        zLower: e.bounds.z.lower,
        zUpper: e.bounds.z.upper,
        activeAxis: e.axisOrder[2],
        sourceContent: e.source,
      })),
      (L = (e) => I(x(e) ?? T)),
      (R = (e) => Math.min(20, Math.max(2, Math.ceil(e.maxCoordinate) + 1))),
      (z = (e, t) => Math.min(t, Math.max(-t, e))),
      (B = (e) => {
        let t = x(e.sourceContent) ?? T,
          n = R(t),
          r = I(t);
        for (let i of o) {
          let a = t.bounds[i],
            o = e[P(i)],
            s = e[F(i)],
            c = z(typeof o == `number` && Number.isFinite(o) ? o : a.lower, n),
            l = z(typeof s == `number` && Number.isFinite(s) ? s : a.upper, n),
            u = a.lower <= a.upper ? c <= l : c >= l;
          ((r[P(i)] = u ? c : a.lower), (r[F(i)] = u ? l : a.upper));
        }
        if (!t.isRectangular && !K(t, V(r))) {
          let e = I(t);
          for (let n of t.axisOrder)
            ((e[P(n)] = r[P(n)]),
              (e[F(n)] = r[F(n)]),
              K(t, V(e)) ||
                ((e[P(n)] = t.bounds[n].lower), (e[F(n)] = t.bounds[n].upper)));
          for (let t of o) ((r[P(t)] = e[P(t)]), (r[F(t)] = e[F(t)]));
        }
        return (
          (r.activeAxis = o.includes(e.activeAxis)
            ? e.activeAxis
            : t.axisOrder[2]),
          r
        );
      }),
      (V = (e) => ({
        x: { lower: e.xLower, upper: e.xUpper },
        y: { lower: e.yLower, upper: e.yUpper },
        z: { lower: e.zLower, upper: e.zUpper },
      })),
      (H = (e, t, n) => [e, t, n]),
      (U = ([e, t, n]) => [e, n, -t]),
      (W = (e, t, n, r) => t[n][r] - e.bounds[n][r]),
      (G = (e, t, n, r) => {
        let i = g(e.expressions[n].lower, r, W(e, t, n, `lower`)),
          a = g(e.expressions[n].upper, r, W(e, t, n, `upper`));
        return i == null || a == null ? null : { lower: i, upper: a };
      }),
      (K = (e, t) => {
        let n = N(e).surfaces,
          [r, i, a] = e.axisOrder,
          o = G(e, t, r, {});
        if (!o) return !1;
        for (let s = 0; s <= n; s += 1) {
          let c = o.lower + ((o.upper - o.lower) * s) / n,
            l = { [r]: c },
            u = G(e, t, i, l);
          if (!u) return !1;
          for (let r = 0; r <= n; r += 1) {
            let o = u.lower + ((u.upper - u.lower) * r) / n;
            if (!G(e, t, a, { ...l, [i]: o })) return !1;
          }
        }
        return !0;
      }),
      (q = (e, t, n) => {
        let r = {};
        for (let i = 0; i < e.axisOrder.length; i += 1) {
          let a = e.axisOrder[i],
            o = G(e, t, a, r);
          if (!o) return null;
          r[a] = o.lower + (o.upper - o.lower) * n[i];
        }
        return H(r.x, r.y, r.z);
      }),
      (J = (e, t) => {
        let n = N(e).surfaces;
        return e.axisOrder.flatMap((r, i) => {
          let a = [0, 1, 2].filter((e) => e !== i);
          return [`lower`, `upper`].map((o) => {
            let s = Array.from({ length: n + 1 }, (r, s) =>
              Array.from({ length: n + 1 }, (r, c) => {
                let l = [0, 0, 0];
                return (
                  (l[i] = o === `lower` ? 0 : 1),
                  (l[a[0]] = s / n),
                  (l[a[1]] = c / n),
                  q(e, t, l)
                );
              }),
            );
            return {
              axis: r,
              side: o,
              corners: [s[0][0], s[0][n], s[n][n], s[n][0]],
              grid: s,
            };
          });
        });
      }),
      (Y = (e, t) => {
        let n = [],
          r = N(e).edges;
        for (let i = 0; i < 3; i += 1) {
          let a = [0, 1, 2].filter((e) => e !== i);
          for (let o of [0, 1])
            for (let s of [0, 1]) {
              let c = Array.from({ length: r + 1 }, (n, c) => {
                let l = [0, 0, 0];
                return (
                  (l[i] = c / r),
                  (l[a[0]] = o),
                  (l[a[1]] = s),
                  q(e, t, l)
                );
              }).filter((e) => e != null);
              c.length < 2 ||
                n.push({
                  axis: e.axisOrder[i],
                  from: c[0],
                  to: c[c.length - 1],
                  points: c,
                });
            }
        }
        return n;
      }),
      (X = (e, t) => {
        if (e.isRectangular)
          return o.reduce((e, n) => e * (t[n].upper - t[n].lower), 1);
        let [n, r, i] = e.axisOrder,
          a = G(e, t, n, {});
        if (!a || a.lower === a.upper) return 0;
        let s = N(e).volume;
        if (s === A) {
          let o = (e, t, n) => {
              let r = (t - e) / A,
                i = 0;
              for (let t = 0; t <= A; t += 1) {
                let a = t === 0 || t === A ? 1 : t % 2 == 0 ? 2 : 4;
                i += a * n(e + t * r);
              }
              return (r * i) / 3;
            },
            s = o(a.lower, a.upper, (a) => {
              let s = { [n]: a },
                c = G(e, t, r, s);
              return c
                ? o(c.lower, c.upper, (n) => {
                    let a = G(e, t, i, { ...s, [r]: n });
                    return a ? a.upper - a.lower : 0;
                  })
                : 0;
            });
          return Math.round(s * 1e9) / 1e9;
        }
        let c = (a.upper - a.lower) / s,
          l = 0;
        for (let o = 0; o < s; o += 1) {
          let u = a.lower + (o + 0.5) * c,
            d = { [n]: u },
            f = G(e, t, r, d);
          if (!f || f.lower === f.upper) continue;
          let p = (f.upper - f.lower) / s;
          for (let n = 0; n < s; n += 1) {
            let a = f.lower + (n + 0.5) * p,
              o = G(e, t, i, { ...d, [r]: a });
            o && (l += c * p * (o.upper - o.lower));
          }
        }
        return Math.round(l * 1e9) / 1e9;
      }),
      ($ = (e) => {
        let t = JSON.stringify([
          e.sourceContent,
          e.xLower,
          e.xUpper,
          e.yLower,
          e.yUpper,
          e.zLower,
          e.zUpper,
          e.activeAxis,
        ]);
        if (Z?.key === t) return Z.analysis;
        let n = B(e),
          r = x(n.sourceContent),
          i = V(n),
          a = JSON.stringify([n.sourceContent, i]),
          o =
            Q?.key === a
              ? Q
              : {
                  key: a,
                  center:
                    q(r, i, [0.5, 0.5, 0.5]) ??
                    H(
                      (i.x.lower + i.x.upper) / 2,
                      (i.y.lower + i.y.upper) / 2,
                      (i.z.lower + i.z.upper) / 2,
                    ),
                  edges: Y(r, i),
                  faces: J(r, i),
                  volume: X(r, i),
                };
        Q = o;
        let s = {
          bounds: i,
          center: o.center,
          edges: o.edges,
          faces: o.faces,
          parsed: r,
          rangeLimit: R(r),
          values: n,
          volume: o.volume,
        };
        return ((Z = { analysis: s, key: t }), s);
      }));
  }))();
}
export {
  R as a,
  U as c,
  C as d,
  w as f,
  _ as h,
  V as i,
  o as l,
  x as m,
  $ as n,
  ee as o,
  f as p,
  L as r,
  B as s,
  E as t,
  S as u,
};
//# sourceMappingURL=model-f88a2dfbf407.js.map
