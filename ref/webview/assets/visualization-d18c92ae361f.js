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
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { i as _, n as v, r as y } from "./model-12b1180c259e.js";
var b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      y(),
      (b = i()),
      (x = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: +!Number.isInteger(t),
          maximumFractionDigits: +!Number.isInteger(t),
          useGrouping: !1,
        })),
      (S = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (C = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (w = (e, t) =>
        t < 0.001
          ? `<${e.formatNumber(0.001, { minimumFractionDigits: 3, maximumFractionDigits: 3, useGrouping: !1 })}`
          : e.formatNumber(t, {
              minimumFractionDigits: 3,
              maximumFractionDigits: 3,
              useGrouping: !1,
            })),
      (T = (e) =>
        Math.exp(-e / 2) / Math.sqrt(2 * Math.PI * Math.max(e, 0.04))),
      (E = (e) =>
        Array.from({ length: 241 }, (t, n) => {
          let r = (n / 240) * e;
          return { x: r, y: T(r) };
        })),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e),
          s = v(o),
          c = i.formatMessage({
            id: `learningBlock.chiSquareIndependence.associationControl`,
            defaultMessage: `Association shift · top-left`,
          });
        return (0, b.jsx)(l, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.chiSquareIndependence.controlsDescription`,
            defaultMessage: `Shift the top-left observed count. The other three observed counts move with it so both row totals and both column totals remain fixed.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                min: s.minimumTopLeft,
                max: s.maximumTopLeft,
                step: 1,
                value: s.topLeftObserved,
                ariaLabel: c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.chiSquareIndependence.associationControlValue`,
                    defaultMessage: `Top-left observed count {count}; row and column totals stay fixed`,
                  },
                  { count: x(i, s.topLeftObserved) },
                ),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      associationShift: Math.round(e) - o.observedTopLeft,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = x(n, i.rowTotals[0]),
          o = x(n, i.columnTotals[0]),
          s = x(n, i.grandTotal),
          l = x(n, i.cells[0].expected),
          d =
            i.pValue < 0.001
              ? `p<${w(n, i.pValue).slice(1)}`
              : `p=${w(n, i.pValue)}`;
        return (0, b.jsxs)(u, {
          children: [
            (0, b.jsx)(c, {
              content: `E_{11}=\\frac{${a}\\cdot${o}}{${s}}=${l}`,
              format: `katex`,
            }),
            (0, b.jsx)(c, {
              content: `\\chi^2=${S(n, i.statistic)};\\ ${d}`,
              format: `katex`,
            }),
            (0, b.jsx)(c, {
              children: i.rejectsIndependence
                ? (0, b.jsx)(t, {
                    id: `learningBlock.chiSquareIndependence.evidenceOfAssociation`,
                    defaultMessage: `Evidence of association, not causation`,
                  })
                : (0, b.jsx)(t, {
                    id: `learningBlock.chiSquareIndependence.insufficientEvidence`,
                    defaultMessage: `Insufficient evidence; independence is not proved`,
                  }),
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          o = n === `thumbnail`,
          { isWideLayout: s, visualizationRef: c } = h({ disabled: o }),
          l = Math.max(24, Math.ceil(a.maximumStatistic + 2)),
          u = E(l),
          d = a.statistic,
          f = u.filter((e) => e.x >= d),
          p = [{ x: d, y: 0 }, { x: d, y: T(d) }, ...f, { x: l, y: 0 }],
          g = Math.max(
            Math.abs(a.minimumTopLeft - a.cells[0].expected),
            Math.abs(a.maximumTopLeft - a.cells[0].expected),
          ),
          _ = i.formatMessage(
            {
              id: `learningBlock.chiSquareIndependence.visualizationDescription`,
              defaultMessage: `Two-by-two table with row totals {rowOne} and {rowTwo}, column totals {columnOne} and {columnTwo}, and grand total {total}. The observed counts are {topLeft}, {topRight}, {bottomLeft}, and {bottomRight}; the expected counts stay fixed at {expectedTopLeft}, {expectedTopRight}, {expectedBottomLeft}, and {expectedBottomRight}. Chi-square with one degree of freedom is {statistic}, with right-tail p-value {pValue}.`,
            },
            {
              rowOne: x(i, a.rowTotals[0]),
              rowTwo: x(i, a.rowTotals[1]),
              columnOne: x(i, a.columnTotals[0]),
              columnTwo: x(i, a.columnTotals[1]),
              total: x(i, a.grandTotal),
              topLeft: x(i, a.cells[0].observed),
              topRight: x(i, a.cells[1].observed),
              bottomLeft: x(i, a.cells[2].observed),
              bottomRight: x(i, a.cells[3].observed),
              expectedTopLeft: x(i, a.cells[0].expected),
              expectedTopRight: x(i, a.cells[1].expected),
              expectedBottomLeft: x(i, a.cells[2].expected),
              expectedBottomRight: x(i, a.cells[3].expected),
              statistic: S(i, a.statistic),
              pValue: w(i, a.pValue),
            },
          );
        if (o) {
          let e = Math.max(
            ...a.cells.flatMap((e) => [e.observed, e.expected]),
            1,
          );
          return (0, b.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            role: `img`,
            "aria-label": _,
            children: (0, b.jsx)(`div`, {
              className: `grid h-full w-full grid-cols-2 grid-rows-2 gap-px bg-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
              children: a.cells.map((t, n) =>
                (0, b.jsx)(
                  `div`,
                  {
                    className: `flex min-w-0 items-center bg-[var(--bg-primary)] px-1`,
                    children: (0, b.jsxs)(`span`, {
                      className: `relative block h-2 w-full bg-[var(--bg-secondary)]`,
                      "aria-hidden": `true`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: `absolute inset-y-0 left-0`,
                          style: {
                            backgroundColor: `var(--learning-block-color-primary)`,
                            width: `${(t.observed / e) * 100}%`,
                          },
                        }),
                        (0, b.jsx)(`span`, {
                          className: `absolute -inset-y-1 w-px`,
                          style: {
                            backgroundColor: `var(--learning-block-accent)`,
                            left: `${(t.expected / e) * 100}%`,
                          },
                        }),
                      ],
                    }),
                  },
                  n,
                ),
              ),
            }),
          });
        }
        return (0, b.jsxs)(`div`, {
          ref: c,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex w-full flex-col gap-2`,
          role: `img`,
          "aria-label": _,
          children: [
            (0, b.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, b.jsx)(`div`, {
                  className: `text-token-text-secondary mb-1 text-center text-xs font-semibold`,
                  children: (0, b.jsx)(t, {
                    id: `learningBlock.chiSquareIndependence.tableTitle`,
                    defaultMessage: `Study habit × outcome`,
                  }),
                }),
                (0, b.jsxs)(`table`, {
                  className: `border-token-border-heavy w-full table-fixed border-collapse border text-xs`,
                  children: [
                    (0, b.jsx)(`caption`, {
                      className: `sr-only`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.tableCaption`,
                        defaultMessage: `Observed counts, expected counts, and chi-square contributions for study habit and passing outcome, with row totals, column totals, and a grand total.`,
                      }),
                    }),
                    (0, b.jsxs)(`colgroup`, {
                      children: [
                        (0, b.jsx)(`col`, { className: `w-[25%]` }),
                        (0, b.jsx)(`col`, { className: `w-[29%]` }),
                        (0, b.jsx)(`col`, { className: `w-[29%]` }),
                        (0, b.jsx)(`col`, { className: `w-[17%]` }),
                      ],
                    }),
                    (0, b.jsx)(`thead`, {
                      children: (0, b.jsxs)(`tr`, {
                        children: [
                          (0, b.jsx)(`th`, {
                            className: `border-token-border-heavy text-token-text-secondary border px-1 py-1 text-left`,
                            children: (0, b.jsx)(t, {
                              id: `learningBlock.chiSquareIndependence.habitHeader`,
                              defaultMessage: `Habit`,
                            }),
                          }),
                          (0, b.jsx)(`th`, {
                            className: `border-token-border-heavy text-token-text-secondary border px-1 py-1 text-center`,
                            children: (0, b.jsx)(t, {
                              id: `learningBlock.chiSquareIndependence.passedHeader`,
                              defaultMessage: `Passed`,
                            }),
                          }),
                          (0, b.jsx)(`th`, {
                            className: `border-token-border-heavy text-token-text-secondary border px-1 py-1 text-center leading-tight`,
                            children: (0, b.jsx)(t, {
                              id: `learningBlock.chiSquareIndependence.didNotPassHeader`,
                              defaultMessage: `Did not pass`,
                            }),
                          }),
                          (0, b.jsx)(`th`, {
                            className: `border-token-border-heavy text-token-text-secondary border-l-2 px-1 py-1 text-center font-semibold`,
                            children: (0, b.jsx)(t, {
                              id: `learningBlock.chiSquareIndependence.totalHeader`,
                              defaultMessage: `Total`,
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, b.jsxs)(`tbody`, {
                      children: [
                        [0, 1].map((e) =>
                          (0, b.jsxs)(
                            `tr`,
                            {
                              children: [
                                (0, b.jsx)(`th`, {
                                  className: `border-token-border-heavy text-token-text-secondary border px-1 py-1 text-left leading-tight`,
                                  children:
                                    e === 0
                                      ? (0, b.jsx)(t, {
                                          id: `learningBlock.chiSquareIndependence.studiedRow`,
                                          defaultMessage: `Studied`,
                                        })
                                      : (0, b.jsx)(t, {
                                          id: `learningBlock.chiSquareIndependence.didNotStudyRow`,
                                          defaultMessage: `Did not study`,
                                        }),
                                }),
                                [0, 1].map((t) => {
                                  let n = a.cells[e * 2 + t],
                                    r = g ** 2 / n.expected,
                                    o =
                                      r > 0
                                        ? Math.min(
                                            (n.contribution / r) * 100,
                                            100,
                                          )
                                        : 0;
                                  return (0, b.jsxs)(
                                    `td`,
                                    {
                                      className: `border-token-border-heavy border px-1 py-1 text-center sm:px-2 sm:py-1.5`,
                                      children: [
                                        (0, b.jsx)(`div`, {
                                          className: `text-lg leading-5 font-semibold tabular-nums`,
                                          children: x(i, n.observed),
                                        }),
                                        (0, b.jsxs)(`div`, {
                                          className: `text-token-text-secondary text-xs whitespace-nowrap tabular-nums`,
                                          children: [
                                            `E`,
                                            x(i, n.expected),
                                            ` `,
                                            (0, b.jsxs)(`span`, {
                                              className: `font-semibold`,
                                              style: {
                                                color: `var(--learning-block-accent)`,
                                              },
                                              children: [
                                                `+`,
                                                C(i, n.contribution),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, b.jsx)(`span`, {
                                          className: `mx-auto mt-0.5 block h-1 w-full overflow-hidden rounded-sm bg-[var(--bg-secondary)]`,
                                          "aria-hidden": `true`,
                                          children: (0, b.jsx)(`span`, {
                                            className: `block h-full rounded-sm`,
                                            style: {
                                              backgroundColor: `var(--learning-block-accent)`,
                                              width: `${o}%`,
                                            },
                                          }),
                                        }),
                                      ],
                                    },
                                    t,
                                  );
                                }),
                                (0, b.jsx)(`td`, {
                                  className: `border-token-border-heavy border-l-2 px-1 py-1 text-center font-semibold tabular-nums`,
                                  children: x(i, a.rowTotals[e]),
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                        (0, b.jsxs)(`tr`, {
                          children: [
                            (0, b.jsx)(`th`, {
                              className: `border-token-border-heavy text-token-text-secondary border border-t-2 px-1 py-1 text-left font-semibold`,
                              children: (0, b.jsx)(t, {
                                id: `learningBlock.chiSquareIndependence.totalHeader`,
                                defaultMessage: `Total`,
                              }),
                            }),
                            a.columnTotals.map((e, t) =>
                              (0, b.jsx)(
                                `td`,
                                {
                                  className: `border-token-border-heavy border border-t-2 px-1 py-1 text-center font-semibold tabular-nums`,
                                  children: x(i, e),
                                },
                                t,
                              ),
                            ),
                            (0, b.jsx)(`td`, {
                              className: `border-token-border-heavy border-t-2 border-l-2 px-1 py-1 text-center font-semibold tabular-nums`,
                              children: x(i, a.grandTotal),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary mt-0.5 flex flex-wrap justify-center gap-x-2 text-xs`,
                  children: [
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.observedLegend`,
                        defaultMessage: `O = observed`,
                      }),
                    }),
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.expectedLegend`,
                        defaultMessage: `E = expected`,
                      }),
                    }),
                    (0, b.jsx)(`span`, {
                      style: { color: `var(--learning-block-accent)` },
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.contributionLegend`,
                        defaultMessage: `+ = contribution`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary flex flex-wrap items-center justify-between gap-x-2 text-xs font-semibold`,
                  children: [
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.tailTitle`,
                        defaultMessage: `χ² right tail · df 1`,
                      }),
                    }),
                    (0, b.jsx)(`span`, {
                      style: { color: `var(--learning-block-accent)` },
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.chiSquareIndependence.tailLegend`,
                        defaultMessage: `shaded = p`,
                      }),
                    }),
                  ],
                }),
                (0, b.jsx)(`div`, {
                  className: `w-full`,
                  children: (0, b.jsx)(m, {
                    canvasSize: {
                      width: s ? 640 : 320,
                      height: 122,
                      padding: 0,
                    },
                    viewport: {
                      mode: `bounds`,
                      bounds: { xMin: 0, xMax: l, yMin: 0, yMax: 0.5 },
                      equalScale: !1,
                      paddingUnits: 0,
                      refreshOnDataChange: !1,
                    },
                    series: [
                      {
                        id: `chi-square-tail`,
                        kind: `polyline`,
                        points: p,
                        closed: !0,
                        stroke: `transparent`,
                        fill: `var(--learning-block-accent)`,
                        opacity: 0.62,
                      },
                      {
                        id: `chi-square-density`,
                        kind: `polyline`,
                        points: u,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeWidth: 2.5,
                      },
                      {
                        id: `chi-square-marker`,
                        kind: `line-segment`,
                        from: { x: d, y: 0 },
                        to: { x: d, y: 0.46 },
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: 2,
                        strokeDasharray: `4 3`,
                      },
                    ],
                    showAxisLabels: !1,
                    showCoordinateTooltip: !1,
                    ariaLabel: _,
                  }),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
A();
export {
  O as ChiSquareIndependenceCaption,
  D as ChiSquareIndependenceControls,
  k as ChiSquareIndependenceVisualization,
};
//# sourceMappingURL=visualization-d18c92ae361f.js.map
