import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { n as r, r as i } from "./tokenize-math-block-92dba400da42.js";
var a, o, s, c;
function l() {
  return (l = e(() => {
    ((a = `PARAMETRIZED_SURFACES`),
      (o = `parametrized-surfaces-v1`),
      (s = {
        t: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
        s: {
          kind: `number`,
          defaultValue: 1.5707963267948966,
          min: -6.283185307179586,
          max: 6.283185307179586,
        },
      }),
      (c = { type: a, version: 1, thumbnailAssetKey: o, parameters: s }));
  }))();
}
var u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (r(),
      l(),
      (u = new Set([`e`, `pi`])),
      (d = /^(?:\\[a-zA-Z]+|[a-zA-Z](?:_\{?\d+\}?)?)$/),
      (f =
        /^(?<name>(?:\\(?:mathbf|boldsymbol|vec)\s*\{[^{}]+\}|[a-zA-Z][a-zA-Z0-9_]*))\s*\((?<parameters>[^()]*)\)$/),
      (p = new Set([`s`, `theta`, `phi`, `vartheta`, `varphi`])),
      (m = 1e3),
      (h = 35),
      (g = `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`),
      (_ = (e) => p.has(e)),
      (v = (e) => {
        let t = new Set(),
          n = new Set(e.filter((e) => [`t`, `s`].includes(e)));
        return e.map((e) => {
          let r = e === `t` ? `t` : _(e) ? `s` : `t`,
            i = ((r) => !t.has(r) && (!n.has(r) || e === r))(r)
              ? r
              : r === `t`
                ? `s`
                : `t`;
          return (t.add(i), { name: e, slot: i });
        });
      }),
      (y = (e) =>
        e.every(Number.isFinite) ? [Math.min(...e), Math.max(...e)] : null),
      (b = (e, [t, n]) => {
        switch (e) {
          case `neg`:
            return [-n, -t];
          case `sin`:
          case `cos`:
            return [-1, 1];
          case `tanh`:
            return [Math.tanh(t), Math.tanh(n)];
          case `sigmoid`:
            return [1 / (1 + Math.exp(-t)), 1 / (1 + Math.exp(-n))];
          case `relu`:
            return [Math.max(0, t), Math.max(0, n)];
          case `abs`:
            return [
              t <= 0 && n >= 0 ? 0 : Math.min(Math.abs(t), Math.abs(n)),
              Math.max(Math.abs(t), Math.abs(n)),
            ];
          case `arctan`:
            return [Math.atan(t), Math.atan(n)];
          case `arcsin`:
          case `arccos`:
            return t < -1 || n > 1
              ? null
              : y([
                  e === `arcsin` ? Math.asin(t) : Math.acos(t),
                  e === `arcsin` ? Math.asin(n) : Math.acos(n),
                ]);
          case `sqrt`:
            return t < 0 ? null : [Math.sqrt(t), Math.sqrt(n)];
          case `ln`:
          case `log`:
            return t <= 0
              ? null
              : y([
                  e === `ln` ? Math.log(t) : Math.log10(t),
                  e === `ln` ? Math.log(n) : Math.log10(n),
                ]);
          case `exp`:
          case `sinh`:
            return y([
              e === `exp` ? Math.exp(t) : Math.sinh(t),
              e === `exp` ? Math.exp(n) : Math.sinh(n),
            ]);
          case `cosh`:
            return y([
              t <= 0 && n >= 0 ? 1 : Math.cosh(t),
              Math.cosh(t),
              Math.cosh(n),
            ]);
          case `tan`: {
            let e = Math.ceil((t - Math.PI / 2) / Math.PI);
            return Math.PI / 2 + e * Math.PI <= n
              ? null
              : y([Math.tan(t), Math.tan(n)]);
          }
          default:
            return null;
        }
      }),
      (x = (e, t) => {
        let n = [];
        for (let r of e) {
          if (r.type === `number`) {
            n.push([r.value, r.value]);
            continue;
          }
          if (r.type === `identifier`) {
            let e = r.value.toLowerCase(),
              i = e === `pi` ? Math.PI : e === `e` ? Math.E : null,
              a = i === null ? t.get(e) : [i, i];
            if (!a) return null;
            n.push(a);
            continue;
          }
          if (r.type === `function`) {
            let e = n.pop(),
              t = e && b(r.value, e);
            if (!t) return null;
            n.push(t);
            continue;
          }
          if (r.type !== `operator`) return null;
          let e = n.pop(),
            i = n.pop();
          if (!i || !e) return null;
          let a = null;
          switch (r.value) {
            case `+`:
              a = [i[0] + e[0], i[1] + e[1]];
              break;
            case `-`:
              a = [i[0] - e[1], i[1] - e[0]];
              break;
            case `*`:
              a = y([i[0] * e[0], i[0] * e[1], i[1] * e[0], i[1] * e[1]]);
              break;
            case `/`:
              if (e[0] <= 0 && e[1] >= 0) return null;
              a = y([i[0] / e[0], i[0] / e[1], i[1] / e[0], i[1] / e[1]]);
              break;
            case `^`: {
              if (e[0] !== e[1]) return null;
              let t = e[0];
              if (
                (!Number.isInteger(t) && i[0] < 0) ||
                (t < 0 && i[0] <= 0 && i[1] >= 0)
              )
                return null;
              a = y([
                i[0] ** +t,
                i[1] ** +t,
                ...(i[0] < 0 && i[1] > 0 && t > 0 ? [0] : []),
              ]);
              break;
            }
            default:
              return null;
          }
          if (!a || !a.every(Number.isFinite)) return null;
          n.push(a);
        }
        return n.length === 1 ? n[0] : null;
      }),
      (S = (e, t) => {
        let n = new Map(
          v(t).map(({ name: e, slot: t }) => [
            e,
            [c.parameters[t].min, c.parameters[t].max],
          ]),
        );
        return e.every((e) => {
          let t = x(e, n);
          return t !== null && t[0] >= -1e3 && t[1] <= m;
        });
      }),
      (C = (e) => {
        let t = e.trim();
        return (t.startsWith(`\\(`) && t.endsWith(`\\)`)) ||
          (t.startsWith(`\\[`) && t.endsWith(`\\]`))
          ? t.slice(2, -2).trim()
          : t.startsWith(`$`) && t.endsWith(`$`)
            ? t.slice(1, -1).trim()
            : t;
      }),
      (w = (e) =>
        e
          .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .trim()),
      (T = (e) =>
        e.trim().replace(/^\\/, ``).replace(/[{}]/g, ``).toLowerCase()),
      (E = (e) => {
        let t = w(e),
          n = t.match(
            /^\\begin\{(?:b|p|v|V)?matrix\}(?<body>[\s\S]+)\\end\{(?:b|p|v|V)?matrix\}$/,
          );
        return n?.groups?.body
          ? n.groups.body
          : t.startsWith(`\\langle`) && t.endsWith(`\\rangle`)
            ? t.slice(7, -7).trim()
            : (t.startsWith(`[`) && t.endsWith(`]`)) ||
                (t.startsWith(`(`) && t.endsWith(`)`))
              ? t.slice(1, -1).trim()
              : null;
      }),
      (D = (e) => {
        let t = [],
          n = 0,
          r = 0;
        for (let i = 0; i < e.length; i += 1) {
          let a = e[i];
          if (a === `(` || a === `[` || a === `{`) {
            n += 1;
            continue;
          }
          if (a === `)` || a === `]` || a === `}`) {
            if ((--n, n < 0)) return null;
            continue;
          }
          let o = a === `\\` && e[i + 1] === `\\` && n === 0;
          (((a === `,` || a === `;`) && n === 0) || o) &&
            (t.push(e.slice(r, i).trim()), o && (i += 1), (r = i + 1));
        }
        return n === 0
          ? (t.push(e.slice(r).trim()),
            t.length === 3 && t.every(Boolean) ? t : null)
          : null;
      }),
      (O = (e) => {
        let t = 0;
        for (let n of e)
          if (n.type === `number` || n.type === `identifier`) t += 1;
          else if (n.type === `operator`) {
            if (t < 2) return !1;
            --t;
          } else if (n.type === `function`) {
            if (t < 1) return !1;
          } else return !1;
        return t === 1;
      }),
      (k = (e) => {
        if (!e?.trim()) return null;
        let t = C(e),
          n =
            t.match(/^\\boxed\{(?<inner>[\s\S]+)\}$/)?.groups?.inner.trim() ??
            t,
          r = [...n.matchAll(/(?<!\\)=/g)];
        if (r.length !== 1 || r[0].index === void 0) return null;
        let a = r[0].index,
          o = w(n.slice(0, a)).match(f);
        if (!o?.groups) return null;
        let s = o.groups.parameters.split(`,`).map((e) => e.trim());
        if (s.length !== 2 || s.some((e) => !d.test(e))) return null;
        let c = s.map(T);
        if (new Set(c).size !== s.length) return null;
        let l = E(n.slice(a + 1));
        if (!l) return null;
        let p = D(l);
        if (!p) return null;
        let m = p.map((e) =>
          i(`y=${e}`)?.map((e) =>
            e.type === `identifier`
              ? { ...e, value: e.value.toLowerCase() }
              : e,
          ),
        );
        if (m.some((e) => e == null || !O(e))) return null;
        let h = m,
          g = new Set();
        for (let e of h)
          for (let t of e)
            t.type === `identifier` &&
              !u.has(t.value.toLowerCase()) &&
              g.add(t.value.toLowerCase());
        return g.size !== 2 || c.some((e) => !g.has(e)) || !S(h, c)
          ? null
          : {
              components: h,
              componentExpressions: p,
              declaredParameters: c,
              functionName: o.groups.name,
              parameters: c,
              source: t,
            };
      }),
      (A = new Map()),
      (j = (e) => {
        if (!e) return null;
        if (A.has(e)) return A.get(e) ?? null;
        let t = k(e);
        if (A.size >= 32) {
          let e = A.keys().next().value;
          e !== void 0 && A.delete(e);
        }
        return (A.set(e, t), t);
      }),
      (M = (e) => (e.length === 1 || e.includes(`_`) ? e : `\\${e}`)),
      (N = (e) => {
        let t = new Set(e.declaredParameters);
        if (
          e.source
            .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
            .replace(/\\(?:,|;|:|!| )/g, ``)
            .replace(/\\([a-zA-Z]+)/g, (e, n) =>
              t.has(n.toLowerCase()) ? `x` : n,
            )
            .replace(/[{}\s]/g, ``).length <= h ||
          /\\begin\{(?:b|p|v|V)?matrix\}/.test(e.source)
        )
          return e.source;
        let n = e.declaredParameters.map(M).join(`,`),
          r = e.componentExpressions
            .map((t, n) =>
              n < e.componentExpressions.length - 1 ? `${t},` : t,
            )
            .join(`\\\\`),
          i = w(e.source.slice(e.source.indexOf(`=`) + 1)),
          [a, o] = i.startsWith(`\\langle`)
            ? [`\\left\\langle`, `\\right\\rangle`]
            : i.startsWith(`(`)
              ? [`\\left(`, `\\right)`]
              : [`\\left[`, `\\right]`];
        return `${e.functionName}(${n})=${a}\\begin{gathered}${r}\\end{gathered}${o}`;
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $;
function ee() {
  return (ee = e(() => {
    (n(),
      P(),
      l(),
      (F = { ...c.parameters.t, step: 0.05 }),
      (I = { ...c.parameters.s, step: 0.05 }),
      (L = 1e3),
      (R = 2.4),
      (z = j(g)),
      (B = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, n));
      }),
      (V = (e) => ({
        t: F.defaultValue,
        s: I.defaultValue,
        sourceContent:
          j(e)?.source ?? `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
      })),
      (H = (e) => ({
        t: B(e.t, F),
        s: B(e.s, I),
        sourceContent:
          j(e.sourceContent)?.source ??
          `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
      })),
      (U = (e) => v(e.parameters)),
      (W = (e) => {
        let n = U(e),
          r = {},
          [i, a, o] = e.components;
        return (e, s) => {
          for (let { name: t, slot: i } of n) r[t] = i === `t` ? e : s;
          let c = r.x ?? 0,
            l = t(i, c, r),
            u = t(a, c, r),
            d = t(o, c, r);
          return Number.isFinite(l) &&
            Number.isFinite(u) &&
            Number.isFinite(d) &&
            Math.abs(l) <= L &&
            Math.abs(u) <= L &&
            Math.abs(d) <= L
            ? [l, u, d]
            : null;
        };
      }),
      (G = (e, t) => W(e)(t.t, t.s)),
      (K = ([e, t, n]) => [e, n, t]),
      (q = (e, t, n) => {
        let { min: r, max: i } = e === `t` ? F : I;
        return r + ((i - r) * t) / n;
      }),
      (J = (e = z, t = 16, n = 72) => {
        let r = W(e);
        return Array.from({ length: t + 1 }, (e, i) =>
          Array.from({ length: n + 1 }, (e, a) =>
            r(q(`t`, i, t), q(`s`, a, n)),
          ),
        );
      }),
      (Y = (e) => {
        let t = [],
          n = [];
        for (let r of e) r ? n.push(r) : (n.length > 1 && t.push(n), (n = []));
        return (n.length > 1 && t.push(n), t);
      }),
      (X = (e, t, n, r = 120) => {
        let i = W(e);
        return Y(
          Array.from({ length: r + 1 }, (e, a) =>
            i(n === `t` ? q(n, a, r) : t.t, n === `s` ? q(n, a, r) : t.s),
          ),
        );
      }),
      (Z = (e) => {
        let t = e.filter((e) => e !== null);
        return {
          x: Math.max(R, ...t.map((e) => Math.abs(e[0]) * 1.15)),
          y: Math.max(R, ...t.map((e) => Math.abs(e[1]) * 1.15)),
          z: Math.max(R, ...t.map((e) => Math.abs(e[2]) * 1.12)),
        };
      }),
      (Q = (e) => {
        let t = Z(e);
        return { x: R / t.x, y: R / t.y, z: R / t.z };
      }),
      ($ = ([e, t, n], r) => [e * r.x, t * r.y, n * r.z]));
  }))();
}
export {
  c as C,
  l as S,
  M as _,
  J as a,
  _ as b,
  G as c,
  Q as d,
  ee as f,
  g,
  K as h,
  F as i,
  $ as l,
  Y as m,
  R as n,
  X as o,
  H as p,
  I as r,
  V as s,
  z as t,
  U as u,
  N as v,
  j as x,
  P as y,
};
//# sourceMappingURL=model-a4f0614d0c79.js.map
