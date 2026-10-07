import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { n as r, s as i } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a, r as o } from "./control-panel-8a714d48e044.js";
import { r as s, t as c } from "./input-selector-group-55b516b8b3e2.js";
import { n as l, s as u, t as d } from "./build-graph-data-26a534f8bbfd.js";
import { n as f, t as p } from "./interactive-chart-a6cd716b321f.js";
import { n as m, t as h } from "./math-block-graph-a434ba164e72.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as b, r as x } from "./tokenize-math-block-92dba400da42.js";
import { n as S, t as C } from "./system-of-equations-d1ddfd8d6710.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (i(),
      (w = t()),
      a(),
      s(),
      u(),
      f(),
      m(),
      g(),
      b(),
      S(),
      (T = n()),
      (E = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-yellow)`,
        `var(--learning-block-color-purple)`,
      ]),
      (D = 480),
      (O = 10),
      (k = 1e-4),
      (A = 40),
      (j = (e) => e != null),
      (M = (e, t, n) => {
        let r = l(e, t, n);
        return Number.isFinite(r) ? r : null;
      }),
      (N = (e, t, n, r, i) => {
        let a = n,
          o = r,
          s = M(e, a, i),
          c = M(t, a, i);
        if (s == null || c == null) return null;
        let l = s - c;
        if (((s = M(e, o, i)), (c = M(t, o, i)), s == null || c == null))
          return null;
        let u = s - c;
        if (!Number.isFinite(l) || !Number.isFinite(u)) return null;
        for (let n = 0; n < A; n += 1) {
          let n = (a + o) / 2,
            r = M(e, n, i),
            s = M(t, n, i);
          if (r == null || s == null) return null;
          let c = r - s;
          if (Math.abs(c) <= k) return n;
          if (
            (l * c <= 0 ? ((o = n), (u = c)) : ((a = n), (l = c)),
            Math.abs(o - a) <= k)
          )
            return (a + o) / 2;
        }
        return (a + o) / 2;
      }),
      (P = (e, t, n, r, i) => {
        let [a, o] = n,
          [s, c] = r,
          l = Math.max(0.5, (c - s) * 0.05),
          u = (o - a) / 479,
          d = [],
          f = null;
        for (let n = 0; n < D; n += 1) {
          let r = a + u * n,
            o = M(e, r, i),
            p = M(t, r, i);
          if (o == null || p == null) {
            f = null;
            continue;
          }
          let m = o - p;
          if (!Number.isFinite(m)) {
            f = null;
            continue;
          }
          if (Math.abs(m) <= k) {
            let e = (o + p) / 2;
            (e >= s - l && e <= c + l && d.push({ x: r, y: e }),
              (f = { x: r, diff: m }));
            continue;
          }
          if (f && f.diff * m < 0) {
            let n = N(e, t, f.x, r, i);
            if (n != null) {
              let r = M(e, n, i),
                a = M(t, n, i);
              if (r != null && a != null) {
                let e = (r + a) / 2;
                e >= s - l && e <= c + l && d.push({ x: n, y: e });
              }
            }
          }
          f = { x: r, diff: m };
        }
        return d;
      }),
      (F = (e, t, n) => {
        if (e.length === 0) return e;
        let [r, i] = t,
          [a, o] = n,
          s = Math.max(0.001, (i - r) / 320),
          c = Math.max(0.001, (o - a) / 320),
          l = e.slice().sort((e, t) => e.x - t.x),
          u = [];
        for (let e of l)
          u.some((t) => Math.abs(t.x - e.x) <= s && Math.abs(t.y - e.y) <= c) ||
            u.push(e);
        return u;
      }),
      (I = (e, t, n, r) => {
        let i = [];
        for (let a = 0; a < e.length; a += 1)
          for (let o = a + 1; o < e.length; o += 1)
            i.push(...P(e[a], e[o], t, n, r));
        return F(i, t, n).slice(0, O);
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let { identifiers: n, constants: i } = e;
        return n.length === 0
          ? null
          : (0, T.jsx)(o, {
              children: (0, T.jsx)(c, {
                inputs: n.map((e) => ({
                  variable: e,
                  min: -10,
                  max: 10,
                  step: 0.1,
                  value: i[e] ?? 1,
                  onChange: (n) => {
                    t(
                      (t) => ({ ...t, constants: { ...t.constants, [e]: n } }),
                      r.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                })),
              }),
            });
      }),
      (R = ({ content: e, values: t, presentationMode: n, logEdit: i }) => {
        "use forget";
        let a = (0, w.useMemo)(() => C(e), [e]),
          o = (0, w.useMemo)(() => {
            if (!a) return null;
            let e = a.map((e) => x(e));
            return e.every(j) ? e : null;
          }, [a]),
          s = (0, w.useMemo)(() => {
            if (!o) return null;
            let e = o.map((e) => d(e, t.constants));
            return e.every(j) ? e : null;
          }, [o, t.constants]),
          c = (0, w.useMemo)(() => {
            if (!o || !s) return null;
            let e = Math.min(...s.map((e) => e.xDomain[0])),
              r = Math.max(...s.map((e) => e.xDomain[1])),
              i = Math.min(...s.map((e) => e.yDomain[0])),
              a = Math.max(...s.map((e) => e.yDomain[1])),
              c = _({ xDomain: [e, r], yDomain: [i, a] }, n),
              l = v(n),
              u = o.map((e) => d(e, t.constants, c, l));
            return u.every(j) ? u : null;
          }, [s, n, o, t.constants]),
          l = (0, w.useMemo)(
            () =>
              !o || !c
                ? !1
                : o.every(Boolean) && c.length > 0 && c.every(Boolean),
            [o, c],
          ),
          u = (0, w.useMemo)(() => {
            if (!o || !c || c.length === 0) return [];
            let e = c[0];
            return e
              ? I(o, e.xDomain, e.yDomain, t.constants).map((e) => ({
                  x: e.x,
                  y: e.y,
                }))
              : [];
          }, [o, c, t.constants]),
          f = (0, w.useMemo)(
            () =>
              o
                ? o.map((e, n) => {
                    let r = E[n % E.length],
                      i = n >= E.length;
                    return {
                      id: `equation-${n}`,
                      rpn: e,
                      constants: t.constants,
                      stroke: r,
                      strokeDasharray: i ? `6 4` : void 0,
                      opacity: 0.95,
                    };
                  })
                : [],
            [o, t.constants],
          ),
          m = (0, w.useMemo)(
            () => (c ? c.map((e, t) => ({ paths: e.paths, ...f[t] })) : []),
            [f, c],
          );
        if (!l || !o || !c) return null;
        let g = c[0];
        return !g || m.length === 0
          ? null
          : n === `thumbnail`
            ? (0, T.jsx)(h, {
                ...y(n),
                viewport: g,
                series: m,
                points: u,
                constants: t.constants,
              })
            : (0, T.jsx)(p, {
                viewport: g,
                series: f,
                points: u,
                onViewportPan: () =>
                  i?.(r.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                onViewportReset: () =>
                  i?.(r.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
              });
      }));
  }))();
}
function B() {
  return (B = e(() => {
    z();
  }))();
}
B();
export { L as SystemOfEquationsControls, R as SystemOfEquationsVisualization };
//# sourceMappingURL=visualization-2bea8e46deec.js.map
