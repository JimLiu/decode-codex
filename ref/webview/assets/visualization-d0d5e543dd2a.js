import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./linear-679e303fb101.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, n as c, t as l } from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./math-block-viewport-65322be98479.js";
import { n as f, t as p } from "./interactive-chart-a6cd716b321f.js";
import { n as m, t as h } from "./math-block-graph-a434ba164e72.js";
import {
  a as g,
  n as _,
  r as v,
  t as y,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as b, r as x } from "./tokenize-math-block-92dba400da42.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      i(),
      (S = t()),
      b(),
      f(),
      m(),
      g(),
      d(),
      s(),
      (C = n()),
      (w = (e, t, n) => Math.min(n, Math.max(t, e))),
      (T = { xDomain: [-12, 12], yDomain: [-12, 12] }),
      (E = 10),
      (D = 22),
      (O = 2),
      (k = 4),
      (A = 8),
      (j = 2),
      (M = 14),
      (N = (e) => Number(e.toFixed(2)).toString()),
      (P = (e) => {
        let t = N(e);
        return e < 0 ? `(${t})` : t;
      }),
      (F = ({ values: e, setValues: t, presentationMode: n, logEdit: i }) => {
        "use forget";
        let { width: o, height: s, padding: c } = _(n),
          l = (0, S.useRef)(
            [e.x_1, e.y_1, e.x_2, e.y_2].some((e) => Math.abs(e) > E),
          ),
          d =
            u({
              viewport: l.current
                ? {
                    mode: `points`,
                    points: [
                      { x: e.x_1, y: e.y_1 },
                      { x: e.x_2, y: e.y_2 },
                    ],
                    minUnitSpan: D,
                  }
                : void 0,
              canvasSize: { width: o, height: s, padding: c },
            }) ?? T,
          f = (0, S.useMemo)(() => {
            let t = e.x_2 - e.x_1;
            if (Math.abs(t) <= 2 ** -52) return null;
            let n = (e.y_2 - e.y_1) / t,
              r = e.y_1 - n * e.x_1;
            return x(`y = ${n}x + ${r}`);
          }, [e]),
          m = (0, S.useMemo)(() => {
            let t = e.x_2 - e.x_1;
            return Math.abs(t) <= 2 ** -52
              ? null
              : `m = ${((e.y_2 - e.y_1) / t).toFixed(2)}`;
          }, [e]),
          g = (0, S.useMemo)(() => (f ? y(f, {}, d, n) : null), [d, f, n]),
          b = (0, S.useMemo)(
            () =>
              g
                ? [
                    { x: e.x_1, y: e.y_1, label: `A(${N(e.x_1)},${N(e.y_1)})` },
                    { x: e.x_2, y: e.y_2, label: `B(${N(e.x_2)},${N(e.y_2)})` },
                  ]
                : [],
            [g, e],
          ),
          P = (0, S.useMemo)(() => {
            if (!g || !m || b.length < 2) return null;
            let [e, t] = b,
              n = r()
                .domain(g.xDomain)
                .range([c, o - c]),
              i = r()
                .domain(g.yDomain)
                .range([s - c, c]),
              a = g.yDomain[0] <= 0 && g.yDomain[1] >= 0,
              l = s - c - O - k - A - j,
              u = a ? i(0) : s - c,
              d = w(u, c, l) - u,
              f = (e) => i(e) + d,
              p = n(e.x),
              h = f(e.y),
              _ = n(t.x),
              v = f(t.y),
              y = (p + _) / 2,
              x = (h + v) / 2,
              S = Math.atan2(v - h, _ - p),
              C = -Math.sin(S),
              T = Math.cos(S),
              E = y + C * 14,
              D = x + T * 14,
              N = m.length * 7,
              P = M;
            return {
              x: w(E - N / 2, c, o - c - N),
              y: w(D, c + P / 2, s - c - P / 2),
              rotation: (S * 180) / Math.PI,
              label: m,
            };
          }, [s, c, o, g, m, b]),
          F = (e, n) => {
            t((t) => {
              let r = t.x_1 ?? 0,
                i = t.y_1 ?? 0,
                a = t.x_2 ?? 1,
                o = t.y_2 ?? 1;
              if (e === 0) {
                let e = r + n.dx,
                  o = i + n.dy;
                return {
                  ...t,
                  x_1: Math.abs(e - a) <= 2 ** -52 ? r : e,
                  y_1: o,
                };
              }
              let s = a + n.dx,
                c = o + n.dy;
              return { ...t, x_2: Math.abs(s - r) <= 2 ** -52 ? a : s, y_2: c };
            }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          };
        return !g || !f
          ? null
          : n === `thumbnail`
            ? (0, C.jsx)(h, {
                ...v(n),
                viewport: g,
                series: [{ paths: g.paths, rpn: f }],
                points: b,
                onDragPoint: F,
                showPointLabels: !0,
                showHoverTooltip: !1,
                pathLabel: P ?? void 0,
              })
            : (0, C.jsx)(p, {
                viewport: { xDomain: g.xDomain, yDomain: g.yDomain },
                rpn: f,
                constants: {},
                points: b,
                onDragPoint: F,
                showPointLabels: !0,
                showHoverTooltip: !1,
                onViewportPan: () =>
                  i?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                onViewportReset: () =>
                  i?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
              });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = e.x_2 - e.x_1;
        if (Math.abs(t) <= 2 ** -52) return null;
        let n = (e.y_2 - e.y_1) / t,
          r = P(e.y_2),
          i = P(e.y_1),
          a = P(e.x_2),
          o = P(e.x_1);
        return (0, C.jsx)(l, {
          children: (0, C.jsx)(c, {
            format: `katex`,
            content: `m = \\frac{${r} - ${i}}{${a} - ${o}} = ${n.toFixed(2)}`,
          }),
        });
      }));
  }))();
}
L();
export { I as SlopeEquationCaption, F as SlopeEquationVisualization };
//# sourceMappingURL=visualization-d0d5e543dd2a.js.map
