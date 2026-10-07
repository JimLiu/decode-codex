import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { n as d, s as f } from "./build-graph-data-26a534f8bbfd.js";
import { n as p, t as m } from "./interactive-chart-a6cd716b321f.js";
import { a as h, i as g } from "./interactive-sampling-711dc182eef4.js";
import { r as _, t as v } from "./format-coordinate-75e277cc4ffc.js";
import { n as y, t as b } from "./math-block-graph-a434ba164e72.js";
import {
  a as x,
  r as S,
  t as C,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as w, r as T } from "./tokenize-math-block-92dba400da42.js";
import { i as E, n as D, r as O } from "./x-like-435c693d8722.js";
var k, A, j;
function M() {
  return (M = e(() => {
    (f(),
      (k = 240),
      (A = 1e-6),
      (j = ({ graphData: e, rpn: t, constants: n = {} }) => {
        let [r, i] = e.xDomain,
          a = (i - r) / k,
          o = [],
          s = e.yDomain[1] - e.yDomain[0],
          c = 1 / 0,
          l = -1 / 0;
        for (let e = 0; e <= k; e += 1) {
          let i = r + a * e,
            s = d(t, i, n);
          (Number.isFinite(s) && ((c = Math.min(c, s)), (l = Math.max(l, s))),
            o.push({ x: i, y: Number.isFinite(s) ? s : NaN }));
        }
        let u = [],
          f = null;
        for (let e of o) {
          if (!Number.isFinite(e.y)) {
            f = null;
            continue;
          }
          (f != null && u.push(Math.abs(e.y - f)), (f = e.y));
        }
        let p = u.sort((e, t) => e - t),
          m = p.length === 0 ? 0 : p[Math.floor((p.length - 1) * 0.9)],
          h = Math.max(m * 4, s * 0.1),
          g = Math.max(A * 10, s * 1e-6);
        if (Number.isFinite(c) && Number.isFinite(l) && l - c <= g) return [];
        let _ = [];
        for (let e = 1; e < o.length - 1; e += 1) {
          let s = o[e - 1],
            c = o[e],
            l = o[e + 1];
          if (
            !Number.isFinite(s.y) ||
            !Number.isFinite(c.y) ||
            !Number.isFinite(l.y) ||
            Math.abs(c.y - s.y) > h ||
            Math.abs(c.y - l.y) > h
          )
            continue;
          let u = c.y <= s.y && c.y <= l.y,
            f = c.y >= s.y && c.y >= l.y;
          if (!u && !f) continue;
          let p = s.y - 2 * c.y + l.y,
            m = c.x;
          if (Math.abs(p) > A) {
            let e = ((a / 2) * (s.y - l.y)) / p;
            m = c.x + e;
          }
          if (m < r || m > i) continue;
          let g = d(t, m, n);
          Number.isFinite(g) && _.push({ x: m, y: g, kind: u ? `min` : `max` });
        }
        return _.sort((e, t) => e.x - t.x)
          .filter((e, t, n) => {
            let r = n[t - 1];
            return r == null || Math.abs(e.x - r.x) > a * 0.75;
          })
          .filter((t) => t.y >= e.yDomain[0] && t.y <= e.yDomain[1]);
      }));
  }))();
}
var N, P, F, I;
function L() {
  return (L = e(() => {
    (f(),
      (N = 240),
      (P = 1e-4),
      (F = 24),
      (I = ({ graphData: e, rpn: t, constants: n = {} }) => {
        let [r, i] = e.xDomain,
          a = [],
          o = (i - r) / N,
          s = e.yDomain[0] <= 0 && e.yDomain[1] >= 0,
          c = e.xDomain[0] <= 0 && e.xDomain[1] >= 0,
          l = P * 4,
          u = e.yDomain[1] - e.yDomain[0],
          f = 1 / 0,
          p = -1 / 0,
          m = [],
          h = null;
        for (let e = 0; e <= N; e += 1) {
          let i = r + o * e,
            a = d(t, i, n);
          if (!Number.isFinite(a)) {
            h = null;
            continue;
          }
          ((f = Math.min(f, a)),
            (p = Math.max(p, a)),
            h != null && m.push(Math.abs(a - h)),
            (h = a));
        }
        let g = m.sort((e, t) => e - t),
          _ = g.length === 0 ? 0 : g[Math.floor((g.length - 1) * 0.9)],
          v = Math.max(_ * 4, u * 0.1),
          y = Math.max(P * 10, u * 1e-6);
        if (Number.isFinite(f) && Number.isFinite(p) && p - f <= y) {
          let r = c ? d(t, 0, n) : null;
          return {
            roots: [],
            yAtZero:
              c &&
              r != null &&
              Number.isFinite(r) &&
              r >= e.yDomain[0] &&
              r <= e.yDomain[1]
                ? r
                : null,
          };
        }
        let b = r,
          x = d(t, b, n);
        for (let e = 1; e <= N; e += 1) {
          let i = r + o * e,
            s = d(t, i, n),
            c = e < N ? r + o * (e + 1) : null,
            u = c == null ? null : d(t, c, n);
          if (!Number.isFinite(s) || !Number.isFinite(x)) {
            ((b = i), (x = s));
            continue;
          }
          if (Math.abs(s) <= l && Number.isFinite(u) && Number.isFinite(x))
            (x * u < 0 ||
              (x >= s && u != null && u >= s) ||
              (x <= s && u != null && u <= s)) &&
              a.push(i);
          else if (x * s < 0) {
            if (Math.abs(s - x) > v) {
              ((b = i), (x = s));
              continue;
            }
            let e = b,
              r = i,
              o = x,
              c = !1;
            for (let i = 0; i < F; i += 1) {
              let i = (e + r) / 2,
                a = d(t, i, n);
              if (!Number.isFinite(a)) {
                c = !0;
                break;
              }
              if (Math.abs(a) <= l) {
                ((e = i), (r = i));
                break;
              }
              o * a < 0 ? (r = i) : ((e = i), (o = a));
            }
            if (!c) {
              let i = (e + r) / 2,
                o = d(t, i, n);
              Number.isFinite(o) && Math.abs(o) <= l && a.push(i);
            }
          }
          ((b = i), (x = s));
        }
        let S = a
            .sort((e, t) => e - t)
            .filter((e, t, n) => {
              let r = n[t - 1];
              return r == null || Math.abs(e - r) > P * 4;
            }),
          C = c ? d(t, 0, n) : null,
          w =
            c &&
            C != null &&
            Number.isFinite(C) &&
            C >= e.yDomain[0] &&
            C <= e.yDomain[1];
        return { roots: s ? S : [], yAtZero: w ? C : null };
      }));
  }))();
}
var R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      (R = r()),
      t(),
      g(),
      l(),
      s(),
      w(),
      M(),
      L(),
      y(),
      x(),
      _(),
      p(),
      O(),
      (z = i()),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        return e.identifiers.length === 0
          ? null
          : (0, z.jsx)(c, {
              children: (0, z.jsx)(u, {
                inputs: e.identifiers.map((n) => ({
                  variable: n,
                  min: -10,
                  max: 10,
                  step: 0.1,
                  value: e.constants[n] ?? 1,
                  onChange: (e) => {
                    t(
                      (t) => ({ ...t, constants: { ...t.constants, [n]: e } }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                })),
              }),
            });
      }),
      (V = ({ content: e, values: t, presentationMode: r, logEdit: i }) => {
        "use forget";
        let o = n(),
          s = (0, R.useMemo)(() => {
            let t = T(e);
            return t ? E(t) : null;
          }, [e]),
          c = s != null && !D(s),
          l = (0, R.useMemo)(
            () =>
              c && s
                ? C(s, t.constants, void 0, r, {
                    discontinuityMode: `interactive`,
                  })
                : null,
            [c, r, s, t.constants],
          ),
          u = (0, R.useMemo)(() => {
            let e = [];
            if (!c || !s || !l) return e;
            let n = I({ rpn: s, graphData: l, constants: t.constants });
            return (
              e.push(
                ...n.roots.map((e) => ({
                  x: e,
                  y: 0,
                  label: o.formatMessage(h.xIntercept),
                })),
              ),
              n.yAtZero != null &&
                e.push({
                  x: 0,
                  y: n.yAtZero,
                  label: o.formatMessage(h.yIntercept),
                }),
              e.push(
                ...j({ rpn: s, graphData: l, constants: t.constants }).map(
                  (e) => ({
                    x: e.x,
                    y: e.y,
                    label:
                      e.kind === `min`
                        ? o.formatMessage(h.minimum)
                        : o.formatMessage(h.maximum),
                  }),
                ),
              ),
              e.push(
                ...(l.holes ?? []).map((e) => ({
                  x: e.x,
                  y: e.y,
                  label: o.formatMessage(h.undefinedPoint),
                  variant: `hole`,
                })),
              ),
              e
            );
          }, [l, c, o, s, t.constants]),
          d = (0, R.useMemo)(
            () =>
              r === `thumbnail` || !l
                ? null
                : { xDomain: l.xDomain, yDomain: l.yDomain },
            [l, r],
          );
        if (!c || !l || !s) return null;
        if (d)
          return (0, z.jsx)(m, {
            viewport: d ?? l,
            rpn: s,
            constants: t.constants,
            points: u,
            hoverInteractionMode: `adaptive`,
            onViewportPan: () =>
              i?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
            onViewportReset: () =>
              i?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
          });
        let f = {
          viewport: l,
          series: [{ paths: l.paths, rpn: s }],
          constants: t.constants,
        };
        return r === `thumbnail`
          ? (0, z.jsx)(b, {
              ...f,
              ...S(r),
              axisStroke: `var(--icon-tertiary)`,
              showAxisLabels: !1,
              seriesStrokeWidthScale: 2,
              points: [],
              showHoverTooltip: !1,
            })
          : (0, z.jsx)(b, {
              ...f,
              points: u,
              showAxisLabels: !0,
              formatCoordinateValue: v,
            });
      }));
  }))();
}
H();
export { B as GraphableFunctionControls, V as GraphableFunctionVisualization };
//# sourceMappingURL=visualization-813526e34141.js.map
