import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  c as n,
  i as r,
  l as i,
  n as a,
  o,
  r as s,
  t as c,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as l, r as u, t as d } from "./matrix-rank-examples-08226fdf405c.js";
var f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((f = `NULL_SPACE`),
      (p = `null-space-v1`),
      (m = `A\\mathbf{x}=\\mathbf{0}`),
      (h = [`\\operatorname{Null}(A)=\\ker(A)`]),
      (g = { rank: { kind: `integer`, defaultValue: 1, min: 1, max: 3 } }),
      (_ = {
        type: f,
        version: 1,
        thumbnailAssetKey: p,
        canonicalFormula: m,
        canonicalFormulaAliases: h,
        parameters: g,
      }));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      u(),
      v(),
      (y = 1e-9),
      (b = 3.2),
      (x = 0.72),
      (S = 1.2),
      (C = 2.05),
      (w = `primary`),
      (T = `secondary`),
      (E = d),
      (D = {
        rank: _.parameters.rank.defaultValue,
        collapseVersion: 0,
        isCollapsed: !1,
      }),
      (O = (e, t, n) => Math.min(n, Math.max(t, e))),
      (k = (e) => ({
        rank: Number.isFinite(e.rank)
          ? O(Math.round(e.rank), _.parameters.rank.min, _.parameters.rank.max)
          : _.parameters.rank.defaultValue,
        collapseVersion:
          Number.isFinite(e.collapseVersion) && (e.collapseVersion ?? 0) > 0
            ? Math.floor(e.collapseVersion)
            : 0,
        isCollapsed: e.isCollapsed === !0,
      })),
      (A = l),
      (j = (e) =>
        e[0][0] * (e[1][1] * e[2][2] - e[1][2] * e[2][1]) -
        e[0][1] * (e[1][0] * e[2][2] - e[1][2] * e[2][0]) +
        e[0][2] * (e[1][0] * e[2][1] - e[1][1] * e[2][0])),
      (M = (e) => {
        let t = e.map((e) => [...e]),
          n = 0;
        for (let e = 0; e < 3; e += 1) {
          let r = t.findIndex((t, r) => r >= n && Math.abs(t[e]) > y);
          if (r < 0) continue;
          [t[n], t[r]] = [t[r], t[n]];
          let i = t[n][e];
          for (let r = n + 1; r < t.length; r += 1) {
            let a = t[r][e] / i;
            for (let i = e; i < 3; i += 1) t[r][i] -= a * t[n][i];
          }
          n += 1;
        }
        return n;
      }),
      (N = (e) => {
        let t = k(e),
          n = E[t.rank],
          r = M(n.matrix);
        return {
          matrix: n.matrix,
          rank: r,
          nullity: 3 - r,
          determinant: j(n.matrix),
          nullBasis: n.nullBasis,
          columnBasis: n.columnBasis,
          nullSpaceShape: r === 1 ? `plane` : r === 2 ? `line` : `origin`,
          columnSpaceShape: r === 1 ? `line` : r === 2 ? `plane` : `space`,
        };
      }),
      (P = (e, t) => r(A(e, t)) <= y),
      (F = (e, t, n) => {
        let r = O(n, 0, 1),
          a = A(e, t);
        return c(i(t, 1 - r), i(a, r));
      }),
      (I = (e, n) => {
        let r = t(e);
        return [r, t(c(n, i(r, -a(n, r))))];
      }),
      (L = (e, t, r, a) => {
        let [o, s] = I(e, t),
          l = n(-2.05, C, 5);
        return {
          grid: l.map((e) => l.map((t) => a(c(i(o, e), i(s, t))))),
          role: r,
          opacity: r === T ? 0.24 : 0.16,
          wireOpacity: r === T ? 0.56 : 0.42,
        };
      }),
      (R = (e, t, n, r) => {
        let i = [];
        for (let a = 0; a < 3; a += 1)
          for (let s of [-1, 1])
            for (let c of [-1, 1]) {
              let l = [s * e, c * e, -e],
                u = [...l],
                d = [0, 1, 2].filter((e) => e !== a);
              ((l[a] = -e),
                (u[a] = e),
                (l[d[0]] = s * e),
                (u[d[0]] = s * e),
                (l[d[1]] = c * e),
                (u[d[1]] = c * e),
                i.push({
                  points: [n(o(l[0], l[1], l[2])), n(o(u[0], u[1], u[2]))],
                  role: t,
                  opacity: r,
                  width: t === w ? 1.5 : 0.9,
                }));
            }
        return i;
      }),
      (z = (e, t) => {
        let n = e.rank === 3 ? S : x,
          i = [-n, 0, n],
          a = [];
        for (let n of i)
          for (let s of i)
            for (let c of i) {
              let i = o(n, s, c),
                l = P(e.matrix, i);
              (l && r(i) > y) ||
                a.push({
                  point: F(e.matrix, i, t),
                  role: l ? T : e.rank === 3 || t > 0.75 ? w : `neutral`,
                  radius: l ? 0.055 : 0.038,
                });
            }
        return a;
      }),
      (B = (e, n) => {
        let r = O(n, 0, 1),
          a = (t) => F(e.matrix, t, r),
          o = R(
            e.rank === 3 ? S : x,
            e.rank === 3 ? w : `neutral`,
            a,
            e.rank === 3 ? 0.78 : 0.34,
          ),
          s = [];
        if (e.rank === 1) {
          let n = i(t(e.columnBasis[0]), 2.85);
          (o.push({ points: [i(n, -1), n], role: w, width: 3, opacity: 0.95 }),
            r < 0.995 && s.push(L(e.nullBasis[0], e.nullBasis[1], T, a)));
        }
        if (
          e.rank === 2 &&
          (s.push(L(e.columnBasis[0], e.columnBasis[1], w, (e) => e)),
          r < 0.995)
        ) {
          let n = i(t(e.nullBasis[0]), 2.8);
          o.push({
            points: [a(i(n, -1)), a(n)],
            role: T,
            width: 3,
            opacity: 0.96,
          });
        }
        return {
          kind: `three`,
          extent: b,
          camera: [7.8, -8.6, 6.6],
          lines: o,
          surfaces: s,
          points: z(e, r),
          arrows: e.nullBasis.map((e) => ({
            to: a(i(t(e), 1.45)),
            role: T,
            emphasis: !0,
          })),
        };
      }));
  }))();
}
export { k as a, V as i, N as n, v as o, B as r, _ as s, D as t };
//# sourceMappingURL=model-b86e7b9561e2.js.map
