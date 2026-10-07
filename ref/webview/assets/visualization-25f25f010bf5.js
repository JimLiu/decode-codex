import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as ee } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as te,
  t as h,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { a as ne, i as g, n as _, r as v } from "./model-60673a8e81e9.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((y = `_root_f6bcp_1`),
      (b = `_layout_f6bcp_8`),
      (x = `_matrixRegion_f6bcp_16`),
      (S = `_selectionCue_f6bcp_23`),
      (C = `_matrix_f6bcp_16`),
      (w = `_row_f6bcp_37`),
      (T = `_corner_f6bcp_41`),
      (E = `_columnHeader_f6bcp_42`),
      (D = `_rowHeader_f6bcp_43`),
      (O = `_headerLabel_f6bcp_71`),
      (k = `_cell_f6bcp_77`),
      (A = `_cellButton_f6bcp_97`),
      (j = `_legend_f6bcp_115`),
      (M = `_legendBar_f6bcp_126`),
      (N = `_legendZero_f6bcp_133`),
      (P = `_plotRegion_f6bcp_142`),
      (F = `_plotLabel_f6bcp_150`),
      (I = `_plot_f6bcp_142`),
      (L = `_thumbnail_f6bcp_161`),
      (R = `_thumbnailCell_f6bcp_172`),
      (z = {
        root: y,
        layout: b,
        matrixRegion: x,
        selectionCue: S,
        matrix: C,
        row: w,
        corner: T,
        columnHeader: E,
        rowHeader: D,
        headerLabel: O,
        cell: k,
        cellButton: A,
        legend: j,
        legendBar: M,
        legendZero: N,
        plotRegion: P,
        plotLabel: F,
        plot: I,
        thumbnail: L,
        thumbnailCell: R,
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q, $, re, ie;
function ae() {
  return (ae = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      h(),
      ne(),
      B(),
      (V = a()),
      (H = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (U = `var(--learning-block-color-blue)`),
      (W = `var(--learning-block-color-pink)`),
      (G = (e, t) => {
        let n = Math.abs(t) < 0.005 ? 0 : t,
          r = Math.abs(n) < 1 && Math.abs(n) >= 0.995;
        return e.formatNumber(n, {
          minimumFractionDigits: r ? 3 : 2,
          maximumFractionDigits: r ? 3 : 2,
          signDisplay: `exceptZero`,
        });
      }),
      (K = (e, t) => {
        switch (t) {
          case `height`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.height`,
              defaultMessage: `Height`,
            });
          case `weight`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.weight`,
              defaultMessage: `Weight`,
            });
          case `arm-span`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.armSpan`,
              defaultMessage: `Arm span`,
            });
          case `pulse`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.pulse`,
              defaultMessage: `Pulse`,
            });
          case `power`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.power`,
              defaultMessage: `Power`,
            });
          case `economy`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.economy`,
              defaultMessage: `Economy`,
            });
          case `zero-to-sixty-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.zeroToSixtyTime`,
              defaultMessage: `0–60 time`,
            });
          case `study-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.studyTime`,
              defaultMessage: `Study time`,
            });
          case `score`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.score`,
              defaultMessage: `Score`,
            });
          case `sleep`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.sleep`,
              defaultMessage: `Sleep`,
            });
          case `screen-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.variable.screenTime`,
              defaultMessage: `Screen time`,
            });
        }
      }),
      (q = (e, t) => {
        switch (t) {
          case `height`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.height`,
              defaultMessage: `Ht.`,
            });
          case `weight`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.weight`,
              defaultMessage: `Wt.`,
            });
          case `arm-span`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.armSpan`,
              defaultMessage: `Arm`,
            });
          case `pulse`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.pulse`,
              defaultMessage: `Pulse`,
            });
          case `power`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.power`,
              defaultMessage: `Pwr.`,
            });
          case `economy`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.economy`,
              defaultMessage: `Eco.`,
            });
          case `zero-to-sixty-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.zeroToSixtyTime`,
              defaultMessage: `0–60`,
            });
          case `study-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.studyTime`,
              defaultMessage: `Stdy.`,
            });
          case `score`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.score`,
              defaultMessage: `Scr.`,
            });
          case `sleep`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.sleep`,
              defaultMessage: `Slp.`,
            });
          case `screen-time`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.compactVariable.screenTime`,
              defaultMessage: `Scrn.`,
            });
        }
      }),
      (J = (e, t) => {
        switch (t) {
          case `body-measurements`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.context.body`,
              defaultMessage: `Body`,
            });
          case `vehicle-features`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.context.vehicle`,
              defaultMessage: `Vehicle`,
            });
          case `student-survey`:
            return e.formatMessage({
              id: `learningBlock.correlationMatrix.context.survey`,
              defaultMessage: `Survey`,
            });
        }
      }),
      (Y = (e) => {
        let t = Math.round(Math.abs(e) * 68);
        return {
          backgroundColor: `color-mix(in srgb, ${e < 0 ? U : W} ${t}%, ${H})`,
        };
      }),
      (X = (e) => (e < -0.08 ? U : e > 0.08 ? W : `var(--text-secondary)`)),
      (Z = (e, t) => {
        let n = Math.abs(t);
        return n >= 0.75
          ? e.formatMessage({
              id: `learningBlock.correlationMatrix.strength.strong`,
              defaultMessage: `strong`,
            })
          : n >= 0.4
            ? e.formatMessage({
                id: `learningBlock.correlationMatrix.strength.moderate`,
                defaultMessage: `moderate`,
              })
            : e.formatMessage({
                id: `learningBlock.correlationMatrix.strength.weak`,
                defaultMessage: `weak`,
              });
      }),
      (Q = (e, t) =>
        t > 0.08
          ? e.formatMessage({
              id: `learningBlock.correlationMatrix.direction.positive`,
              defaultMessage: `positive`,
            })
          : t < -0.08
            ? e.formatMessage({
                id: `learningBlock.correlationMatrix.direction.negative`,
                defaultMessage: `negative`,
              })
            : e.formatMessage({
                id: `learningBlock.correlationMatrix.direction.nearZero`,
                defaultMessage: `linear`,
              })),
      ($ = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = g(e);
        return (0, V.jsx)(u, {
          screenReaderContent: (0, V.jsx)(n, {
            id: `learningBlock.correlationMatrix.controlsDescription`,
            defaultMessage: `Choose a variable pair or a coherent data example. Both symmetric matrix cells and the linked scatterplot update together.`,
          }),
          children: (0, V.jsx)(p, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.correlationMatrix.pairControl`,
                  defaultMessage: `Pair`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.correlationMatrix.pairAria`,
                  defaultMessage: `Variable pair`,
                }),
                min: 0,
                max: v.length - 1,
                step: 1,
                value: a.pairIndex,
                options: v.map(([e, t], n) => ({
                  value: n,
                  label: `${r.formatNumber(e + 1)}–${r.formatNumber(t + 1)}`,
                })),
                onChange: (n) =>
                  t(
                    { ...e, selectedPair: n },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.correlationMatrix.exampleControl`,
                  defaultMessage: `Example`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.correlationMatrix.exampleAria`,
                  defaultMessage: `Data example`,
                }),
                min: 0,
                max: _.length - 1,
                step: 1,
                value: _.indexOf(a.exampleContext),
                options: _.map((e, t) => ({ value: t, label: J(r, e) })),
                onChange: (n) =>
                  t(
                    { ...e, exampleContext: _[n] ?? _[0] },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (re = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = g(e),
          r = n.variableKeys.map((e) => K(t, e)),
          a = r[n.pair[0]],
          o = r[n.pair[1]];
        return (0, V.jsx)(d, {
          children: (0, V.jsx)(l, {
            children: t.formatMessage(
              {
                id: `learningBlock.correlationMatrix.caption`,
                defaultMessage: `{first} and {second}: {strength} {direction} correlation {correlation}`,
              },
              {
                first: a,
                second: o,
                strength: Z(t, n.correlation),
                direction: Q(t, n.correlation),
                correlation: G(t, n.correlation),
              },
            ),
          }),
        });
      }),
      (ie = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          s = g(e),
          c = r === `thumbnail`,
          { isWideLayout: l, visualizationRef: u } = te({
            disabled: c,
            minWidth: 620,
          }),
          d = s.variableKeys.map((e) => K(a, e)),
          f = s.variableKeys.map((e) => q(a, e)),
          p = d[s.pair[0]],
          m = d[s.pair[1]],
          h = a.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.correlationMatrix.thumbnailDescription`,
                    defaultMessage: `Correlation matrix for four variables. The diagonal is +1 and the two highlighted symmetric cells show {first} with {second}, Pearson correlation {correlation}.`,
                  }
                : {
                    id: `learningBlock.correlationMatrix.visualizationDescription`,
                    defaultMessage: `Correlation matrix for four variables. The diagonal is +1 and the two highlighted symmetric cells show {first} with {second}, Pearson correlation {correlation}. The linked scatterplot shows the same paired observations.`,
                  },
            ),
            { first: p, second: m, correlation: G(a, s.correlation) },
          );
        return c
          ? (0, V.jsx)(`div`, {
              className: z.thumbnail,
              role: `img`,
              "aria-label": h,
              children: s.matrix.flatMap((e, t) =>
                e.map((e, n) =>
                  (0, V.jsx)(
                    `div`,
                    {
                      className: z.thumbnailCell,
                      "data-selected":
                        (t === s.pair[0] && n === s.pair[1]) ||
                        (t === s.pair[1] && n === s.pair[0]),
                      style: Y(e),
                    },
                    `${t}-${n}`,
                  ),
                ),
              ),
            })
          : (0, V.jsx)(`div`, {
              ref: u,
              "data-learning-block-wide-width": `44rem`,
              className: z.root,
              role: `group`,
              "aria-label": h,
              children: (0, V.jsxs)(`div`, {
                className: z.layout,
                children: [
                  (0, V.jsxs)(`div`, {
                    className: z.matrixRegion,
                    children: [
                      (0, V.jsx)(`div`, {
                        className: z.selectionCue,
                        children: a.formatMessage({
                          id: `learningBlock.correlationMatrix.selectionCue`,
                          defaultMessage: `Select a cell`,
                        }),
                      }),
                      (0, V.jsxs)(`div`, {
                        className: z.matrix,
                        role: `table`,
                        "aria-label": a.formatMessage({
                          id: `learningBlock.correlationMatrix.tableLabel`,
                          defaultMessage: `Pearson correlation matrix`,
                        }),
                        children: [
                          (0, V.jsxs)(`div`, {
                            className: z.row,
                            role: `row`,
                            children: [
                              (0, V.jsx)(`div`, {
                                className: z.corner,
                                role: `columnheader`,
                                children: `r`,
                              }),
                              f.map((e, t) =>
                                (0, V.jsxs)(
                                  `div`,
                                  {
                                    className: z.columnHeader,
                                    role: `columnheader`,
                                    children: [
                                      (0, V.jsx)(`span`, {
                                        children: a.formatNumber(t + 1),
                                      }),
                                      (0, V.jsx)(`span`, {
                                        className: z.headerLabel,
                                        children: e,
                                      }),
                                    ],
                                  },
                                  e,
                                ),
                              ),
                            ],
                          }),
                          s.matrix.map((t, r) =>
                            (0, V.jsxs)(
                              `div`,
                              {
                                className: z.row,
                                role: `row`,
                                children: [
                                  (0, V.jsxs)(`div`, {
                                    className: z.rowHeader,
                                    role: `rowheader`,
                                    children: [
                                      (0, V.jsx)(`span`, {
                                        children: a.formatNumber(r + 1),
                                      }),
                                      (0, V.jsx)(`span`, {
                                        className: z.headerLabel,
                                        children: f[r],
                                      }),
                                    ],
                                  }),
                                  t.map((t, i) => {
                                    let c = r === i,
                                      l =
                                        (r === s.pair[0] && i === s.pair[1]) ||
                                        (r === s.pair[1] && i === s.pair[0]),
                                      u = v.findIndex(
                                        ([e, t]) =>
                                          (e === r && t === i) ||
                                          (e === i && t === r),
                                      ),
                                      f = c
                                        ? a.formatMessage(
                                            {
                                              id: `learningBlock.correlationMatrix.diagonalCell`,
                                              defaultMessage: `{variable} with itself: +1.00, diagonal self-correlation`,
                                            },
                                            { variable: d[r] },
                                          )
                                        : a.formatMessage(
                                            {
                                              id: `learningBlock.correlationMatrix.pairCell`,
                                              defaultMessage: `{rowVariable} with {columnVariable}: r {correlation}{selected, select, yes {, selected} other {}}`,
                                            },
                                            {
                                              rowVariable: d[r],
                                              columnVariable: d[i],
                                              correlation: G(a, t),
                                              selected: l ? `yes` : `no`,
                                            },
                                          );
                                    return (0, V.jsx)(
                                      `div`,
                                      {
                                        className: z.cell,
                                        role: `cell`,
                                        "data-diagonal": c,
                                        "data-selected": l,
                                        "aria-label": c ? f : void 0,
                                        style: Y(t),
                                        children: c
                                          ? (0, V.jsx)(`span`, {
                                              children: G(a, t),
                                            })
                                          : (0, V.jsx)(`button`, {
                                              className: z.cellButton,
                                              type: `button`,
                                              "aria-label": f,
                                              "aria-pressed": l,
                                              onClick: () =>
                                                n(
                                                  { ...e, selectedPair: u },
                                                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                                                ),
                                              children: G(a, t),
                                            }),
                                      },
                                      `${r}-${i}`,
                                    );
                                  }),
                                ],
                              },
                              d[r],
                            ),
                          ),
                        ],
                      }),
                      (0, V.jsxs)(`div`, {
                        className: z.legend,
                        "aria-hidden": `true`,
                        children: [
                          (0, V.jsx)(`span`, { children: `-1` }),
                          (0, V.jsx)(`div`, {
                            className: z.legendBar,
                            children: [
                              -1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1,
                            ].map((e) =>
                              (0, V.jsx)(`span`, { style: Y(e) }, e),
                            ),
                          }),
                          (0, V.jsx)(`span`, { children: `+1` }),
                          (0, V.jsx)(`span`, {
                            className: z.legendZero,
                            children: `0`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, V.jsxs)(`div`, {
                    className: z.plotRegion,
                    children: [
                      (0, V.jsxs)(`div`, {
                        className: z.plotLabel,
                        children: [m, ` ↑ \xA0 `, p, ` →`],
                      }),
                      (0, V.jsx)(`div`, {
                        className: z.plot,
                        children: (0, V.jsx)(ee, {
                          canvasSize: {
                            width: 360,
                            height: l ? 290 : 145,
                            padding: 0,
                          },
                          viewport: {
                            mode: `bounds`,
                            bounds: {
                              xMin: -0.5,
                              xMax: 10.5,
                              yMin: -0.5,
                              yMax: 10.5,
                            },
                            equalScale: !1,
                            paddingUnits: 0,
                            refreshOnDataChange: !1,
                          },
                          series: [
                            {
                              kind: `point-collection`,
                              points: s.points,
                              fill: X(s.correlation),
                              stroke: H,
                              strokeWidth: 1,
                              radius: 4.8,
                            },
                          ],
                          ariaLabel: h,
                          showAxisLabels: !1,
                          showCoordinateTooltip: !1,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
ae();
export {
  re as CorrelationMatrixCaption,
  $ as CorrelationMatrixControls,
  ie as CorrelationMatrixVisualization,
};
//# sourceMappingURL=visualization-25f25f010bf5.js.map
