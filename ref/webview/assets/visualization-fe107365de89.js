import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-5ace481a4856.js";
var x, S, C, w;
function T() {
  return (T = e(() => {
    (b(),
      (x = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, n));
      }),
      (S = (e) => ({
        slope: x(e.slope, y.parameters.slope),
        referenceIntercept: x(
          e.referenceIntercept,
          y.parameters.referenceIntercept,
        ),
        comparisonIntercept: x(
          e.comparisonIntercept,
          y.parameters.comparisonIntercept,
        ),
      })),
      (C = (e, t) => Math.abs(e - t) < 1e-9),
      (w = (e) => {
        let t = S(e);
        return C(t.referenceIntercept, t.comparisonIntercept)
          ? `coincident`
          : `parallel`;
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      T(),
      b(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = -7),
      (A = 7),
      (j = {
        min: y.parameters.comparisonIntercept.min,
        max: y.parameters.comparisonIntercept.max,
        step: 0.5,
      }),
      (M = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 3, useGrouping: !1 })),
      (N = (e) => {
        let t = Math.abs(e) < 5e-4 ? 0 : Number(e.toFixed(3));
        return String(t);
      }),
      (P = (e, t) => {
        let n = N(e),
          r = N(Math.abs(t));
        return `y = ${n}x ${t < 0 ? `-` : `+`} ${r}`;
      }),
      (F = ({ color: e, dash: t, label: n, latex: r }) =>
        (0, E.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [
            (0, E.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `w-6 shrink-0 border-t-[3px]`,
              style: { borderColor: e, borderTopStyle: t ?? `solid` },
            }),
            (0, E.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, E.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs`,
                  children: n,
                }),
                (0, E.jsx)(f, {
                  latex: r,
                  className: `text-xs`,
                  style: { color: e },
                }),
              ],
            }),
          ],
        })),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = i.formatMessage({
            id: `learningBlock.parallelLine.comparisonInterceptControl`,
            defaultMessage: `Comparison line y-intercept`,
          }),
          c = (e) => {
            n(
              { ...o, comparisonIntercept: e },
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.parallelLine.controlsDescription`,
            defaultMessage: `Move the comparison line's y-intercept to compare parallel and coincident lines. The common slope stays fixed.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                variable: `b_2`,
                variableFormat: `katex`,
                ...j,
                value: o.comparisonIntercept,
                ariaLabel: s,
                ariaValueText: M(i, o.comparisonIntercept),
                onChange: c,
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let n = w(e);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children:
              n === `coincident`
                ? (0, E.jsx)(t, {
                    id: `learningBlock.parallelLine.coincidentCaption`,
                    defaultMessage: `The two equations describe the same coincident line`,
                  })
                : (0, E.jsx)(t, {
                    id: `learningBlock.parallelLine.parallelCaption`,
                    defaultMessage: `Different y-intercepts make the two lines parallel`,
                  }),
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = [
            {
              id: `reference`,
              intercept: i.referenceIntercept,
              color: D,
              strokeWidth: 5,
            },
            {
              id: `comparison`,
              intercept: i.comparisonIntercept,
              color: O,
              strokeWidth: 3.5,
              strokeDasharray: `10 7`,
            },
          ],
          s = o.map((e, t) => ({
            x: 0,
            y: e.intercept,
            style: `dot`,
            appearance: {
              fill: e.color,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 1.5,
              radius: 7 - t * 2,
            },
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.parallelLine.interceptPointAriaLabel`,
                defaultMessage: `{lineName} crosses the y-axis at {intercept}.`,
              },
              {
                lineName:
                  t === 0
                    ? n.formatMessage({
                        id: `learningBlock.parallelLine.referenceLabel`,
                        defaultMessage: `Reference`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.parallelLine.comparisonLabel`,
                        defaultMessage: `Comparison`,
                      }),
                intercept: M(n, e.intercept),
              },
            ),
          })),
          c = w(i),
          l = n.formatMessage(
            {
              id: `learningBlock.parallelLine.graphAriaLabel`,
              defaultMessage: `Two lines share slope {slope}. The reference y-intercept is {reference}, and the comparison y-intercept is {comparison}. Current relationship: {relationship}.`,
            },
            {
              slope: M(n, i.slope),
              reference: M(n, i.referenceIntercept),
              comparison: M(n, i.comparisonIntercept),
              relationship: c.replaceAll(`-`, ` `),
            },
          ),
          u = n.formatMessage({
            id: `learningBlock.parallelLine.referenceLabel`,
            defaultMessage: `Reference`,
          }),
          d = n.formatMessage({
            id: `learningBlock.parallelLine.comparisonLabel`,
            defaultMessage: `Comparison`,
          });
        return (0, E.jsxs)(`div`, {
          className: `text-token-text-primary grid w-full ${a ? `grid-cols-[minmax(0,1fr)_7.5rem] gap-2` : `grid-cols-[minmax(0,1fr)_9.5rem] gap-3`}`,
          children: [
            (0, E.jsx)(`div`, {
              className: `min-w-0`,
              children: (0, E.jsx)(g, {
                ...v(t),
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: k, xMax: A, yMin: k, yMax: A },
                  equalScale: !0,
                  paddingUnits: 0,
                  refreshOnDataChange: !1,
                },
                series: o.map((e) => ({
                  id: e.id,
                  kind: `line-segment`,
                  from: { x: k, y: i.slope * k + e.intercept },
                  to: { x: A, y: i.slope * A + e.intercept },
                  stroke: e.color,
                  strokeWidth: a ? e.strokeWidth * 0.8 : e.strokeWidth,
                  strokeDasharray:
                    `strokeDasharray` in e ? e.strokeDasharray : void 0,
                })),
                points: s,
                xAxisLabel: a ? void 0 : `x`,
                yAxisLabel: a ? void 0 : `y`,
                showCoordinateTooltip: !1,
                ariaLabel: l,
              }),
            }),
            (0, E.jsxs)(`div`, {
              className: `flex min-w-0 flex-col justify-center gap-3`,
              children: [
                (0, E.jsx)(F, {
                  color: D,
                  label: u,
                  latex: P(i.slope, i.referenceIntercept),
                }),
                (0, E.jsx)(F, {
                  color: O,
                  dash: `dashed`,
                  label: d,
                  latex: P(i.slope, i.comparisonIntercept),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
z();
export {
  L as ParallelLineCaption,
  I as ParallelLineControls,
  R as ParallelLineVisualization,
};
//# sourceMappingURL=visualization-fe107365de89.js.map
