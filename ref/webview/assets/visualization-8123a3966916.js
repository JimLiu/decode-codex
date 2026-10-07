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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./math-block-drag-point-7840c60eb654.js";
import { n as y, t as b } from "./type-d42397bb5e22.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (b(),
      (x = [`central-outlier`, `aligned-high-leverage`, `influential`]),
      (S = { xMin: 0, xMax: 13, yMin: 0, yMax: 12, pointInset: 0.6 }),
      (C = [
        { x: 0.8, y: 1.25 },
        { x: 1.4, y: 2.3 },
        { x: 2, y: 2.1 },
        { x: 2.7, y: 3.3 },
        { x: 3.3, y: 3.1 },
        { x: 4, y: 4.15 },
        { x: 4.6, y: 4.02 },
        { x: 5.2, y: 5.05 },
        { x: 5.9, y: 4.95 },
        { x: 6.5, y: 5.94 },
        { x: 7.2, y: 5.9 },
        { x: 7.8, y: 6.92 },
      ]),
      (w = (e) => {
        let t = e.reduce((e, t) => e + t.x, 0) / e.length,
          n = e.reduce((e, t) => e + t.y, 0) / e.length,
          r = e.reduce((e, n) => e + (n.x - t) ** 2, 0),
          i = e.reduce((e, r) => e + (r.x - t) * (r.y - n), 0),
          a = r <= 2 ** -52 ? 0 : i / r;
        return { slope: a, intercept: n - a * t };
      }),
      (T = w(C)),
      (E = C.reduce((e, t) => e + t.x, 0) / C.length),
      (D = Math.sqrt(C.reduce((e, t) => e + (t.x - E) ** 2, 0) / C.length)),
      (O = (e) =>
        e === `central-outlier`
          ? { x: 4.3, y: 10.5 }
          : e === `aligned-high-leverage`
            ? { x: 12, y: T.intercept + T.slope * 12 }
            : { x: 12, y: 2 }),
      (k = y.parameters.initial_case.defaultValue),
      (A = (e, t, n) => Math.min(n, Math.max(t, e))),
      (j = (e) => x.some((t) => t === e)),
      (M = (e) => {
        let t = j(e.initial_case) ? e.initial_case : k,
          n = O(t),
          r = e.unusualPoint;
        return {
          initial_case: t,
          unusualPoint: {
            x: Number.isFinite(r?.x)
              ? A(Number(r?.x), S.xMin + S.pointInset, S.xMax - S.pointInset)
              : n.x,
            y: Number.isFinite(r?.y)
              ? A(Number(r?.y), S.yMin + S.pointInset, S.yMax - S.pointInset)
              : n.y,
          },
        };
      }),
      (N = (e) => {
        let t = M(e),
          n = [...C, t.unusualPoint],
          r = w(n),
          i = T.intercept + T.slope * t.unusualPoint.x,
          a = t.unusualPoint.y - i,
          o = r.slope - T.slope,
          s = r.intercept - T.intercept,
          c = Math.max(Math.abs(s + o * S.xMin), Math.abs(s + o * S.xMax)),
          l = n.reduce((e, t) => e + t.x, 0) / n.length,
          u = n.reduce((e, t) => e + (t.x - l) ** 2, 0),
          d = 1 / n.length + (t.unusualPoint.x - l) ** 2 / u,
          f = d > 4 / n.length,
          p = Math.abs(t.unusualPoint.x - E) <= D * 0.75,
          m = Math.abs(a) >= 1.2,
          h = c >= 0.55;
        return {
          ...t,
          bulkFit: T,
          includedFit: r,
          bulkPrediction: i,
          residual: a,
          slopeChange: o,
          interceptChange: s,
          maxFitChange: c,
          leverage: d,
          highLeverage: f,
          nearCenter: p,
          largeResidual: m,
          influential: h,
        };
      }));
  }))();
}
var F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      P(),
      (F = i()),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--learning-block-accent)`),
      (z = `var(--learning-block-color-third)`),
      (B = ({ values: e }) => {
        let t = N(e),
          n = r(),
          i =
            t.influential && t.highLeverage && t.largeResidual
              ? n.formatMessage({
                  id: `learningBlock.outlierLeverageInfluence.caption.influential`,
                  defaultMessage: `High leverage and a large residual pull the included fit away from the bulk trend`,
                })
              : t.influential && t.nearCenter
                ? n.formatMessage({
                    id: `learningBlock.outlierLeverageInfluence.caption.centralShift`,
                    defaultMessage: `A large central residual shifts the fitted relationship, even though its slope stays similar`,
                  })
                : t.influential
                  ? n.formatMessage({
                      id: `learningBlock.outlierLeverageInfluence.caption.fitShift`,
                      defaultMessage: `The unusual point changes the fitted relationship across the plot`,
                    })
                  : t.highLeverage && !t.largeResidual
                    ? n.formatMessage({
                        id: `learningBlock.outlierLeverageInfluence.caption.aligned`,
                        defaultMessage: `High leverage, but a small residual: the two fitted lines stay together`,
                      })
                    : t.largeResidual && t.nearCenter
                      ? n.formatMessage({
                          id: `learningBlock.outlierLeverageInfluence.caption.central`,
                          defaultMessage: `Large residual near the center of x: an outlier with little effect on slope`,
                        })
                      : t.largeResidual
                        ? n.formatMessage({
                            id: `learningBlock.outlierLeverageInfluence.caption.residual`,
                            defaultMessage: `Large residual, but the two fitted relationships stay close`,
                          })
                        : n.formatMessage({
                            id: `learningBlock.outlierLeverageInfluence.caption.stable`,
                            defaultMessage: `The unusual point has little effect on the fitted relationship`,
                          });
        return (0, F.jsx)(u, { children: (0, F.jsx)(c, { children: i }) });
      }),
      (V = ({ values: e, setValues: n }) => {
        let i = r(),
          o = M(e),
          s = x.indexOf(o.initial_case),
          c = [
            i.formatMessage({
              id: `learningBlock.outlierLeverageInfluence.option.central`,
              defaultMessage: `Central outlier`,
            }),
            i.formatMessage({
              id: `learningBlock.outlierLeverageInfluence.option.aligned`,
              defaultMessage: `High leverage`,
            }),
            i.formatMessage({
              id: `learningBlock.outlierLeverageInfluence.option.influential`,
              defaultMessage: `Influential`,
            }),
          ];
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.outlierLeverageInfluence.controls.description`,
            defaultMessage: `Choose a starting regression case, then move the highlighted observation in the plot. The bulk-data fit remains fixed while the fit including the observation updates.`,
          }),
          children: (0, F.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: x.length - 1,
                step: 1,
                value: s,
                variable: i.formatMessage({
                  id: `learningBlock.outlierLeverageInfluence.controls.case`,
                  defaultMessage: `Start`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.outlierLeverageInfluence.controls.caseAria`,
                  defaultMessage: `Choose a starting regression case`,
                }),
                options: c.map((e, t) => ({
                  value: t,
                  label: e,
                  ariaLabel: e,
                })),
                onChange: (e) => {
                  let t = x[e] ?? x[0];
                  n(
                    (e) => ({ ...M(e), initial_case: t, unusualPoint: O(t) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (H = ({ values: e, setValues: n, presentationMode: i }) => {
        let a = r(),
          o = N(e),
          s = i === `thumbnail`,
          c = (e, t, n) => ({ x: n, y: t + e * n }),
          l = [
            {
              id: `fit-without-unusual-point`,
              kind: `line-segment`,
              from: c(o.bulkFit.slope, o.bulkFit.intercept, 0),
              to: c(o.bulkFit.slope, o.bulkFit.intercept, 13),
              stroke: L,
              strokeWidth: s ? 2 : 2.3,
              strokeDasharray: `5 3`,
            },
            {
              id: `fit-with-unusual-point`,
              kind: `line-segment`,
              from: c(o.includedFit.slope, o.includedFit.intercept, 0),
              to: c(o.includedFit.slope, o.includedFit.intercept, 13),
              stroke: R,
              strokeWidth: s ? 2.2 : 2.7,
            },
            {
              id: `bulk-data`,
              kind: `point-collection`,
              points: s ? C.filter((e, t) => t % 2 == 0) : C,
              fill: I,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 1.2,
              radius: s ? 3.8 : 4.5,
            },
            {
              id: `unusual-residual`,
              kind: `line-segment`,
              from: { x: o.unusualPoint.x, y: o.bulkPrediction },
              to: o.unusualPoint,
              stroke: z,
              strokeWidth: s ? 2.2 : 2.5,
              strokeDasharray: `2 2`,
            },
            {
              id: `unusual-point-ring`,
              kind: `point-collection`,
              points: [o.unusualPoint],
              fill: `transparent`,
              stroke: R,
              strokeWidth: s ? 1.8 : 1.5,
              radius: s ? 7 : 7.6,
            },
            ...(s
              ? [
                  {
                    id: `unusual-point`,
                    kind: `point-collection`,
                    points: [o.unusualPoint],
                    fill: R,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1.4,
                    radius: 4.5,
                  },
                ]
              : []),
          ],
          u = v(n, (e, t, n) => (e) => ({ ...M(e), unusualPoint: n })),
          d = a.formatMessage(
            {
              id: `learningBlock.outlierLeverageInfluence.visualization.aria`,
              defaultMessage: `Regression scatterplot with a stable bulk-data trend and one unusual observation at x {x}, y {y}. Its signed residual from the bulk trend is {residual}. Including it changes the fitted slope by {slopeChange}, with a largest fitted-value difference of {fitChange} across the plot. {interaction}`,
            },
            {
              x: a.formatNumber(o.unusualPoint.x, { maximumFractionDigits: 1 }),
              y: a.formatNumber(o.unusualPoint.y, { maximumFractionDigits: 1 }),
              residual: a.formatNumber(o.residual, {
                maximumFractionDigits: 1,
              }),
              slopeChange: a.formatNumber(o.slopeChange, {
                maximumFractionDigits: 2,
              }),
              fitChange: a.formatNumber(o.maxFitChange, {
                maximumFractionDigits: 1,
              }),
              interaction: s
                ? a.formatMessage({
                    id: `learningBlock.outlierLeverageInfluence.visualization.thumbnail`,
                    defaultMessage: `The solid line includes the observation; the dashed line excludes it.`,
                  })
                : a.formatMessage({
                    id: `learningBlock.outlierLeverageInfluence.visualization.interaction`,
                    defaultMessage: `Move the highlighted observation to compare the solid included fit with the dashed excluded fit.`,
                  }),
            },
          ),
          f = [
            {
              label: a.formatMessage({
                id: `learningBlock.outlierLeverageInfluence.legend.included`,
                defaultMessage: `Included`,
              }),
              stroke: R,
              strokeWidth: 2.7,
            },
            {
              label: a.formatMessage({
                id: `learningBlock.outlierLeverageInfluence.legend.excluded`,
                defaultMessage: `Excluded`,
              }),
              stroke: L,
              strokeWidth: 2.3,
              dashArray: `5 3`,
            },
            {
              label: a.formatMessage({
                id: `learningBlock.outlierLeverageInfluence.legend.residual`,
                defaultMessage: `Residual`,
              }),
              stroke: z,
              strokeWidth: 2.5,
              dashArray: `2 2`,
            },
          ],
          p = (0, F.jsx)(m, {
            ...g(i),
            viewport: {
              mode: `bounds`,
              bounds: S,
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: l,
            points: s
              ? []
              : [
                  {
                    ...o.unusualPoint,
                    draggable: !0,
                    ariaLabel: a.formatMessage({
                      id: `learningBlock.outlierLeverageInfluence.visualization.pointAria`,
                      defaultMessage: `Unusual observation. Use arrow keys to move the point.`,
                    }),
                    appearance: {
                      fill: R,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 1.5,
                      radius: 5.2,
                    },
                  },
                ],
            onDragPoint: s ? void 0 : u,
            xAxisLabel: a.formatMessage({
              id: `learningBlock.outlierLeverageInfluence.axis.x`,
              defaultMessage: `Predictor x`,
            }),
            xAxisLabelFormat: `text`,
            yAxisLabel: a.formatMessage({
              id: `learningBlock.outlierLeverageInfluence.axis.y`,
              defaultMessage: `Response y`,
            }),
            yAxisLabelFormat: `text`,
            showCoordinateTooltip: !1,
            legend: s
              ? void 0
              : f.map(
                  ({ label: e, stroke: t, strokeWidth: n, dashArray: r }) => ({
                    label: e,
                    stroke: t,
                    strokeWidth: n,
                    strokeDasharray: r,
                  }),
                ),
            ariaLabel: d,
          });
        return s
          ? p
          : (0, F.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col`,
              "data-learning-block-wide-width": `full`,
              children: [
                (0, F.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs`,
                  children: (0, F.jsx)(t, {
                    id: `learningBlock.outlierLeverageInfluence.visualization.drag`,
                    defaultMessage: `Drag the highlighted point`,
                  }),
                }),
                p,
              ],
            });
      }));
  }))();
}
U();
export { B as Caption, V as Controls, H as Visualization };
//# sourceMappingURL=visualization-8123a3966916.js.map
