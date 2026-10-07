import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, o as n, r } from "./multivariable-geometry-1d1450791b70.js";
import { a as i, c as a, u as o } from "./classify-ada82896e961.js";
import { n as s, t as c } from "./multivariable-values-7824504b85e5.js";
import {
  a as l,
  c as u,
  h as d,
  i as ee,
  s as te,
  u as f,
} from "./equation-bfe7e0998958.js";
var p, m, h, g, _, v, y, b, x, S, C, w, ne, T, E;
function D() {
  return (D = e(() => {
    (f(),
      i(),
      (p = [`x`, `y`, `z`]),
      (m = new Set([...p, `e`, `pi`])),
      (h = `z=\\frac{x^2+y^2}{2}`),
      (g = new Map()),
      (_ = (e) => {
        if (!e?.trim()) return null;
        if (g.has(e)) return g.get(e) ?? null;
        let t = a(o(e)),
          n = d(t),
          r = n
            ? te(n).flatMap((e) =>
                e.flatMap((e) =>
                  e.type === `identifier` ? [e.value.toLowerCase()] : [],
                ),
              )
            : [],
          i = new Set(r.filter((e) => p.includes(e)));
        n?.kind === `explicit-3d` && i.add(`z`);
        let s =
          n &&
          (n.kind === `explicit-3d` || n.kind === `implicit-3d`) &&
          n.relation === `=` &&
          r.every((e) => m.has(e)) &&
          p.every((e) => i.has(e))
            ? { equation: n, source: t }
            : null;
        if (g.size >= 32) {
          let e = g.keys().next().value;
          e !== void 0 && g.delete(e);
        }
        return (g.set(e, s), s);
      }),
      (v = (e) => ({ kind: `number`, value: Object.is(e, -0) ? 0 : e })),
      (y = (e, t, n) => {
        switch (e) {
          case `+`:
            return t + n;
          case `-`:
            return t - n;
          case `*`:
            return t * n;
          case `/`:
            return t / n;
          case `^`:
            return t ** n;
        }
      }),
      (b = (e, t, n) => {
        if (t.kind === `number` && n.kind === `number`) {
          let r = y(e, t.value, n.value);
          if (Number.isFinite(r)) return v(r);
        }
        if (e === `+` && t.kind === `number` && t.value === 0) return n;
        if ((e === `+` || e === `-`) && n.kind === `number` && n.value === 0)
          return t;
        if (e === `*` && t.kind === `number`) {
          if (t.value === 0) return t;
          if (t.value === 1) return n;
        }
        if (e === `*` && n.kind === `number`) {
          if (n.value === 0) return n;
          if (n.value === 1) return t;
        }
        return (e === `/` || e === `^`) && n.kind === `number` && n.value === 1
          ? t
          : e === `^` && n.kind === `number` && n.value === 0
            ? v(1)
            : { kind: `operator`, operator: e, left: t, right: n };
      }),
      (x = (e, t, n) => {
        let r = [];
        for (let i of e) {
          if (i.type === `number`) {
            r.push(v(i.value));
            continue;
          }
          if (i.type === `identifier`) {
            r.push(
              i.value === t ? v(n) : { kind: `identifier`, value: i.value },
            );
            continue;
          }
          if (i.type === `function`) {
            let e = r.pop();
            if (!e) return null;
            i.value === `neg`
              ? r.push(b(`*`, v(-1), e))
              : r.push({ kind: `function`, name: i.value, value: e });
            continue;
          }
          if (i.type !== `operator`) return null;
          let e = r.pop(),
            a = r.pop();
          if (!a || !e) return null;
          r.push(b(i.value, a, e));
        }
        return r.length === 1 ? r[0] : null;
      }),
      (S = (e, t = 1) =>
        e.kind === `operator` && (e.operator === `+` || e.operator === `-`)
          ? [...S(e.left, t), ...S(e.right, e.operator === `+` ? t : -t)]
          : [{ expression: e, sign: t }]),
      (C = (e) =>
        e.reduce(
          (e, t) =>
            e
              ? b(t.sign === 1 ? `+` : `-`, e, t.expression)
              : t.sign === 1
                ? t.expression
                : b(`*`, v(-1), t.expression),
          null,
        )),
      (w = (e, t) => {
        let n = e,
          r = t;
        if (
          (n.kind === `number` && r.kind !== `number` && ([n, r] = [r, n]),
          r.kind === `number` &&
            n.kind === `operator` &&
            n.operator === `/` &&
            n.right.kind === `number` &&
            ((r = v(r.value * n.right.value)), (n = n.left)),
          r.kind === `number`)
        ) {
          let e = S(n),
            t = e.filter((e) => e.expression.kind === `number`),
            i = e.filter((e) => e.expression.kind !== `number`);
          if (t.length > 0 && i.length > 0) {
            let e = t.reduce(
              (e, t) =>
                e +
                t.sign *
                  (t.expression.kind === `number` ? t.expression.value : 0),
              0,
            );
            ((n = C(i) ?? n), (r = v(r.value - e)));
          }
        }
        return [n, r];
      }),
      (ne = (e) =>
        e.kind === `operator`
          ? e.operator === `+` || e.operator === `-`
            ? 1
            : e.operator === `*` || e.operator === `/`
              ? 2
              : 3
          : 5),
      (T = (e, t, n = 0) => {
        if (e.kind === `number`) return t(e.value);
        if (e.kind === `identifier`) return e.value;
        if (e.kind === `function`) {
          let n = e.name === `sqrt` ? `sqrt` : `\\${e.name}`,
            r = T(e.value, t);
          return e.name === `sqrt` ? `\\sqrt{${r}}` : `${n}\\left(${r}\\right)`;
        }
        let r = ne(e);
        if (e.operator === `/`) {
          let i = `\\frac{${T(e.left, t)}}{${T(e.right, t)}}`;
          return r < n ? `\\left(${i}\\right)` : i;
        }
        let i = T(e.left, t, r),
          a = T(e.right, t, e.operator === `^` ? 0 : r + 1),
          o =
            e.operator === `^`
              ? `${i}^{${a}}`
              : e.operator === `*`
                ? e.left.kind === `number` && e.left.value === -1
                  ? `-${a}`
                  : `${i}${a}`
                : `${i}${e.operator}${a}`;
        return r < n ? `\\left(${o}\\right)` : o;
      }),
      (E = (e, t, n, r = (e) => String(Number(e.toPrecision(6)))) => {
        let [i, a] =
            e.equation.kind === `explicit-3d`
              ? [[{ type: `identifier`, value: `z` }], e.equation.expression]
              : [e.equation.left, e.equation.right],
          o = x(i, t, n),
          s = x(a, t, n);
        if (!o || !s) return e.source;
        let [c, l] = w(o, s);
        return `${T(c, r)}=${T(l, r)}`;
      }));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = `SURFACE_LEVEL_CURVES`),
      (k = `surface-level-curves-v1`),
      (A = {
        axis: {
          kind: `enum`,
          defaultValue: `z`,
          allowedValues: [`x`, `y`, `z`],
        },
        level: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
      }),
      (j = { type: O, version: 1, thumbnailAssetKey: k, parameters: A }));
  }))();
}
var N,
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
  $,
  re,
  ie,
  ae,
  oe;
function se() {
  return (se = e(() => {
    (f(),
      r(),
      c(),
      D(),
      M(),
      (N = 2.25),
      (P = 2.65),
      (F = 21),
      (I = 38),
      (L = 26),
      (R = 1e-8),
      (z = new Map()),
      (B = new Map()),
      (V = _(h)),
      (H = (e) => Number((Math.abs(e) < 1e-9 ? 0 : e).toPrecision(5))),
      (U = (e) =>
        Object.fromEntries(e.equation.identifiers.map((e) => [e, 1]))),
      (W = (e, t, n) =>
        ee({ constants: t, equation: e.equation, x: n.x, y: n.y, z: n.z })),
      (G = (e) => ({
        axis: j.parameters.axis.defaultValue,
        level: j.parameters.level.defaultValue,
        sourceContent: _(e)?.source ?? `z=\\frac{x^2+y^2}{2}`,
      })),
      (K = (e) => ({
        ...s(e, j.parameters),
        sourceContent: _(e.sourceContent)?.source ?? `z=\\frac{x^2+y^2}{2}`,
      })),
      (q = (e, t, r, i) => {
        let a = [],
          o = -2.25,
          s = W(e, t, n(r, i, o));
        for (let c = 1; c <= L; c += 1) {
          let l = -2.25 + (2 * N * c) / L,
            u = W(e, t, n(r, i, l));
          if (Number.isFinite(s) && Number.isFinite(u)) {
            if (Math.abs(s) < R) a.push(o);
            else if (Math.sign(s) !== Math.sign(u) || Math.abs(u) < R) {
              let c = o,
                u = l,
                d = s;
              for (let a = 0; a < 10; a += 1) {
                let a = (c + u) / 2,
                  o = W(e, t, n(r, i, a));
                if (!Number.isFinite(o)) break;
                Math.sign(o) === Math.sign(d) ? ((c = a), (d = o)) : (u = a);
              }
              a.push((c + u) / 2);
            }
          }
          ((o = l), (s = u));
        }
        return a.filter((e, t) => t === 0 || Math.abs(e - a[t - 1]) > 1e-5);
      }),
      (J = (e) => {
        let r = t(-2.25, N, F),
          i = [];
        return {
          grid: r.map(
            (t, a) => (
              (i[a] = []),
              r.map((r, o) => {
                let s = e(t, r),
                  c = s != null && Number.isFinite(s) && Math.abs(s) <= N;
                return ((i[a][o] = c), n(t, r, c ? s : 0));
              })
            ),
          ),
          validity: i,
          role: `secondary`,
          opacity: 0.17,
          wireOpacity: 0.38,
        };
      }),
      (Y = (e) => {
        let r = z.get(e.source);
        if (r) return r;
        let i = U(e),
          a = u(e.equation, { constants: i }),
          o;
        if (a.kind === `explicit` && a.dependentVariable === `z`)
          o = a.expressions.map((e) =>
            J((t, n) => l({ constants: i, tokens: e, x: t, y: n })),
          );
        else {
          let r = t(-2.25, N, F),
            a = r.map((t) => r.map((n) => q(e, i, t, n))),
            s = Math.min(4, Math.max(0, ...a.flat().map((e) => e.length)));
          o = Array.from({ length: s }, (e, t) => {
            let i = a.map((e) => e.map((e) => e[t] != null));
            return {
              grid: r.map((e, i) => r.map((r, o) => n(e, r, a[i][o][t] ?? 0))),
              validity: i,
              role: `secondary`,
              opacity: 0.17,
              wireOpacity: 0.38,
            };
          });
        }
        if (z.size >= 12) {
          let e = z.keys().next().value;
          e !== void 0 && z.delete(e);
        }
        return (z.set(e.source, o), o);
      }),
      (X = (e, t, r, i) =>
        e === `x` ? n(t, r, i) : e === `y` ? n(r, t, i) : n(r, i, t)),
      (Z = (e, t) => {
        let r = e.value - t.value,
          i = r === 0 ? 0.5 : e.value / r;
        return n(
          e.point.x + i * (t.point.x - e.point.x),
          e.point.y + i * (t.point.y - e.point.y),
          e.point.z + i * (t.point.z - e.point.z),
        );
      }),
      (Q = (e, t, n) => {
        let r = [e, t, n],
          i = [];
        for (let e = 0; e < r.length; e += 1) {
          let t = r[e],
            n = r[(e + 1) % r.length];
          if (
            !Number.isFinite(t.value) ||
            !Number.isFinite(n.value) ||
            Math.sign(t.value) === Math.sign(n.value)
          )
            continue;
          let a = Z(t, n);
          i.some((e) => Math.hypot(e.x - a.x, e.y - a.y, e.z - a.z) < R) ||
            i.push(a);
        }
        return i.length === 2 ? [i[0], i[1]] : null;
      }),
      ($ = (e) => `${e.x.toFixed(6)}:${e.y.toFixed(6)}:${e.z.toFixed(6)}`),
      (re = (e) => {
        let t = new Map();
        e.forEach(([e, n], r) => {
          for (let i of [e, n]) {
            let e = $(i),
              n = t.get(e) ?? [];
            (n.push(r), t.set(e, n));
          }
        });
        let n = new Set(),
          r = [];
        for (let i = 0; i < e.length; i += 1) {
          if (n.has(i)) continue;
          let [a, o] = e[i],
            s = t.get($(a))?.length ?? 0,
            c = t.get($(o))?.length ?? 0,
            l = s === 1 || c !== 1 ? [a] : [o],
            u = i,
            d = l[0];
          for (; !n.has(u); ) {
            n.add(u);
            let [r, i] = e[u],
              a = $(d) === $(r) ? i : r;
            (l.push(a), (d = a));
            let o = (t.get($(d)) ?? []).find((e) => !n.has(e));
            if (o == null) break;
            u = o;
          }
          l.length > 1 && r.push(l);
        }
        return r;
      }),
      (ie = (e, n, r) => {
        let i = U(e),
          a = t(-2.25, N, 39),
          o = a.map((t) =>
            a.map((a) => {
              let o = X(n, r, t, a);
              return { point: o, value: W(e, i, o) };
            }),
          ),
          s = [];
        for (let e = 0; e < I; e += 1)
          for (let t = 0; t < I; t += 1) {
            let n = o[e][t],
              r = o[e + 1][t],
              i = o[e + 1][t + 1],
              a = o[e][t + 1],
              c = Q(n, r, i),
              l = Q(n, i, a);
            (c && s.push(c), l && s.push(l));
          }
        return re(s);
      }),
      (ae = (e, t) =>
        [
          [-2.25, -2.25],
          [N, -2.25],
          [N, N],
          [-2.25, N],
        ].map(([n, r]) => X(e, t, n, r))),
      (oe = (e) => {
        let t = K(e),
          n = `${t.sourceContent}|${t.axis}|${t.level}`,
          r = B.get(n);
        if (r) return r;
        let i = _(t.sourceContent) ?? V,
          a = E(i, t.axis, t.level, (e) => String(H(e))),
          o = ie(i, t.axis, t.level),
          s = {
            scene: {
              kind: `three`,
              extent: P,
              surfaces: Y(i),
              patches: [
                { corners: ae(t.axis, t.level), role: `third`, opacity: 0.1 },
              ],
              lines: o.map((e) => ({ points: e, role: `accent`, width: 3 })),
            },
            formula: `${t.axis}=${H(t.level)},\\qquad ${a}`,
            state: `${t.axis}=${H(t.level)}, ${a}`,
          };
        if (B.size >= 48) {
          let e = B.keys().next().value;
          e !== void 0 && B.delete(e);
        }
        return (B.set(n, s), s);
      }));
  }))();
}
export {
  M as a,
  p as c,
  K as i,
  D as l,
  G as n,
  j as o,
  se as r,
  h as s,
  oe as t,
  _ as u,
};
//# sourceMappingURL=model-8407dd056273.js.map
