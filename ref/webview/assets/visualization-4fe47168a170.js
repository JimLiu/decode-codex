import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./linear-679e303fb101.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as u, r as d } from "./control-panel-8a714d48e044.js";
import { i as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { n as m, t as h } from "./interactive-chart-a6cd716b321f.js";
import { n as g, t as _ } from "./math-block-graph-a434ba164e72.js";
import {
  a as v,
  i as y,
  n as b,
  r as x,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as S, t as C } from "./format-coordinate-pair-15d6e6a018f8.js";
import { n as w, t as T } from "./template-2134600f834e.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (l(),
      s(),
      (E = i()),
      n(),
      u(),
      m(),
      g(),
      v(),
      S(),
      f(),
      w(),
      (D = a()),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(2, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (A = (e, t) => p(e, t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (j = (e, t, n, r) => `${t}${C(e, k(e, n, T.step), k(e, r, T.step))}`),
      (M = { xDomain: [-11, 11], yDomain: [-11, 11] }),
      (N = 2),
      (P = 4),
      (F = 8),
      (I = 2),
      (L = 14),
      (R = 8),
      (z = () => {
        "use forget";
        return (0, D.jsx)(d, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.distanceFormula.dragThePointsToUpdateTheDistance`,
              defaultMessage: `Drag the points to update the distance between two points.`,
            }),
          }),
        });
      }),
      (B = ({ values: e, setValues: t, presentationMode: n, logEdit: i }) => {
        "use forget";
        let a = r(),
          { width: s, height: l, padding: u } = b(n),
          d = O(e.x1, T.min, T.max),
          f = O(e.y1, T.min, T.max),
          p = O(e.x2, T.min, T.max),
          m = O(e.y2, T.min, T.max),
          g = Math.abs(p - d),
          v = Math.abs(m - f),
          S = Math.hypot(p - d, m - f),
          C = `d = ${A(a, S)}`,
          w = a.formatMessage(
            {
              id: `learningBlock.distanceFormula.horizontalLegLabel`,
              defaultMessage: `Delta x = {deltaX}`,
            },
            { deltaX: A(a, g) },
          ),
          k = a.formatMessage(
            {
              id: `learningBlock.distanceFormula.verticalLegLabel`,
              defaultMessage: `Delta y = {deltaY}`,
            },
            { deltaY: A(a, v) },
          ),
          z = (0, E.useMemo)(
            () => ({
              ...y(
                {
                  xDomain: M.xDomain ?? [-10, 10],
                  yDomain: M.yDomain ?? [-10, 10],
                },
                n,
              ),
              paths: [],
              segments: [],
              rawSegments: [],
            }),
            [n],
          ),
          B = (0, E.useMemo)(
            () => [
              { x: d, y: f, label: j(a, `A`, d, f) },
              { x: p, y: m, label: j(a, `B`, p, m) },
            ],
            [a, d, p, f, m],
          ),
          V = (0, E.useMemo)(() => {
            let e = o()
                .domain(z.xDomain)
                .range([u, s - u]),
              t = o()
                .domain(z.yDomain)
                .range([l - u, u]),
              n = e(d),
              r = t(f),
              i = e(p),
              a = t(m),
              c = i,
              h = r,
              _ = `M ${n} ${r} L ${i} ${a}`,
              y = [`M ${n} ${r} L ${c} ${h}`, `M ${c} ${h} L ${i} ${a}`],
              b = g > 0 && v > 0,
              x = Math.sign(n - c) || 1,
              S = Math.sign(a - h) || 1;
            return {
              hypotenusePath: _,
              legPaths: y,
              rightAnglePath: b
                ? `M ${c + x * R} ${h} L ${c + x * R} ${h + S * R} L ${c} ${h + S * R}`
                : null,
            };
          }, [l, u, s, g, v, z.xDomain, z.yDomain, d, p, f, m]),
          H = (0, E.useMemo)(() => {
            let [e, t] = B,
              n = o()
                .domain(z.xDomain)
                .range([u, s - u]),
              r = o()
                .domain(z.yDomain)
                .range([l - u, u]),
              i = z.yDomain[0] <= 0 && z.yDomain[1] >= 0,
              a = l - u - N - P - F - I,
              c = i ? r(0) : l - u,
              d = O(c, u, a) - c,
              f = (e) => r(e) + d,
              p = n(e.x),
              m = f(e.y),
              h = n(t.x),
              g = f(t.y),
              _ = (p + h) / 2,
              v = (m + g) / 2,
              y = Math.atan2(g - m, h - p),
              b = -Math.sin(y),
              x = Math.cos(y);
            x < 0 && ((b = -b), (x = -x));
            let S = _ + b * 14,
              w = v + x * 14,
              T = C.length * 7,
              E = L,
              D = O(S - T / 2, u, s - u - T),
              k = O(w, u + E / 2, l - u - E / 2),
              A = (y * 180) / Math.PI;
            return (
              A > 90 ? (A -= 180) : A < -90 && (A += 180),
              { x: D, y: k, rotation: A, label: C }
            );
          }, [l, u, s, C, z, B]),
          U = (e, n) => {
            t(
              (t) =>
                e === 0
                  ? {
                      ...t,
                      x1: O(t.x1 + n.dx, T.min, T.max),
                      y1: O(t.y1 + n.dy, T.min, T.max),
                    }
                  : {
                      ...t,
                      x2: O(t.x2 + n.dx, T.min, T.max),
                      y2: O(t.y2 + n.dy, T.min, T.max),
                    },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          };
        if (n === `thumbnail`)
          return (0, D.jsx)(_, {
            ...x(n),
            viewport: z,
            series: [
              {
                paths: V.legPaths,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.5,
                strokeDasharray: `4 3`,
                opacity: 0.7,
              },
              {
                paths: V.rightAnglePath ? [V.rightAnglePath] : [],
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.5,
                opacity: 0.8,
              },
              {
                paths: [V.hypotenusePath],
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2,
              },
            ],
            points: B,
            onDragPoint: U,
            showPointLabels: !0,
            showHoverTooltip: !1,
            pathLabels: [H],
          });
        let W = g > 0 && v > 0;
        return (0, D.jsx)(h, {
          viewport: { xDomain: z.xDomain, yDomain: z.yDomain },
          points: B,
          onDragPoint: U,
          showPointLabels: !0,
          showHoverTooltip: !1,
          geometrySegments: [
            {
              from: { x: d, y: f },
              to: { x: p, y: f },
              ...(g ? { label: w } : {}),
              labelPlacement: m <= f ? `above` : `below`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 1.5,
              strokeDasharray: `4 3`,
              opacity: 0.7,
            },
            {
              from: { x: p, y: f },
              to: { x: p, y: m },
              ...(v ? { label: k } : {}),
              labelPlacement: p >= d ? `right` : `left`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 1.5,
              strokeDasharray: `4 3`,
              opacity: 0.7,
            },
            {
              from: { x: d, y: f },
              to: { x: p, y: m },
              label: C,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2,
            },
          ],
          rightAngleMarkers: W
            ? [
                {
                  corner: { x: p, y: f },
                  horizontalDirection: d < p ? -1 : 1,
                  verticalDirection: m > f ? -1 : 1,
                  stroke: `var(--learning-block-color-companion)`,
                  strokeWidth: 1.5,
                  opacity: 0.8,
                },
              ]
            : void 0,
          onViewportPan: () =>
            i?.(c.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
          onViewportReset: () =>
            i?.(c.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
        });
      }));
  }))();
}
V();
export { z as DistanceFormulaControls, B as DistanceFormulaVisualization };
//# sourceMappingURL=visualization-4fe47168a170.js.map
