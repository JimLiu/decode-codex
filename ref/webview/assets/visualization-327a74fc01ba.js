import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
var h, g;
function _() {
  return (_ = e(() => {
    ((h = [
      { name: `whole`, denominator: 1, count: 1 },
      { name: `half`, denominator: 2, count: 2 },
      { name: `quarter`, denominator: 4, count: 4 },
      { name: `eighth`, denominator: 8, count: 8 },
      { name: `sixteenth`, denominator: 16, count: 16 },
    ]),
      (g = (e) => {
        let t = Number.isFinite(e.selectedValue)
            ? Math.max(0, Math.min(h.length - 1, Math.round(e.selectedValue)))
            : 2,
          n = h[t],
          r = h[t + 1];
        return {
          selectedIndex: t,
          selectedName: n.name,
          denominator: n.denominator,
          countInWhole: n.count,
          nextShorterName: r?.name ?? null,
          nextShorterCount: r ? 2 : null,
        };
      }));
  }))();
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = `_denseRestMarks_g9wst_1`),
      (y = `_denseSecondStaff_g9wst_6`),
      (b = { denseRestMarks: v, denseSecondStaff: y }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (t(),
      i(),
      c(),
      d(),
      p(),
      _(),
      x(),
      (S = r()),
      (C = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.restValueChartV5.whole`,
              defaultMessage: `Whole`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.restValueChartV5.half`,
              defaultMessage: `Half`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.restValueChartV5.quarter`,
              defaultMessage: `Quarter`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.restValueChartV5.eighth`,
              defaultMessage: `Eighth`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.restValueChartV5.sixteenth`,
              defaultMessage: `Sixteenth`,
            });
        }
      }),
      (w = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.visualAriaWhole`,
              defaultMessage: `Rest-value chart. One whole rest and one whole note have equal duration. One whole rest equals two half rests.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.visualAriaHalf`,
              defaultMessage: `Rest-value chart. One half rest and one half note have equal duration. Two of either fill one whole duration, and one half rest equals two quarter rests.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.visualAriaQuarter`,
              defaultMessage: `Rest-value chart. One quarter rest and one quarter note have equal duration. Four of either fill one whole duration, and one quarter rest equals two eighth rests.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.visualAriaEighth`,
              defaultMessage: `Rest-value chart. One eighth rest and one eighth note have equal duration. Eight of either fill one whole duration, and one eighth rest equals two sixteenth rests.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.visualAriaSixteenth`,
              defaultMessage: `Rest-value chart. One sixteenth rest and one sixteenth note have equal duration. Sixteen of either fill one whole duration.`,
            });
        }
      }),
      (T = ({ index: e, active: t }) => {
        let n = t
          ? `var(--learning-block-accent)`
          : `var(--learning-block-color-secondary)`;
        if (e === 0)
          return (0, S.jsx)(`svg`, {
            "aria-hidden": !0,
            className: `h-8 w-4 shrink-0`,
            viewBox: `0 0 16 32`,
            children: (0, S.jsx)(`rect`, {
              fill: n,
              height: `5`,
              rx: `0.5`,
              width: `12`,
              x: `2`,
              y: `10`,
            }),
          });
        if (e === 1)
          return (0, S.jsx)(`svg`, {
            "aria-hidden": !0,
            className: `h-8 w-4 shrink-0`,
            viewBox: `0 0 16 32`,
            children: (0, S.jsx)(`rect`, {
              fill: n,
              height: `5`,
              rx: `0.5`,
              width: `12`,
              x: `2`,
              y: `11`,
            }),
          });
        if (e === 2)
          return (0, S.jsx)(`svg`, {
            "aria-hidden": !0,
            className: `h-8 w-3 shrink-0`,
            viewBox: `0 0 12 32`,
            children: (0, S.jsx)(`path`, {
              d: `M3.5 4 L8.5 8.5 L4.5 13 L8.5 17 Q10.5 20 6.5 22 Q4.5 23 6.5 27`,
              fill: `none`,
              stroke: n,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2.3`,
            }),
          });
        let r = e === 4;
        return (0, S.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-8 w-2.5 shrink-0`,
          viewBox: `0 0 10 32`,
          children: [
            (0, S.jsx)(`path`, {
              d: r ? `M8.5 10 L3 29` : `M8.5 12 L3.5 27`,
              fill: `none`,
              stroke: n,
              strokeLinecap: `round`,
              strokeWidth: `1.8`,
            }),
            (0, S.jsx)(`path`, {
              d: r
                ? `M8.5 10 Q5.5 9 4.2 11 Q3.5 12.7 5.5 13.1 Q7.2 13.2 7.7 11.7`
                : `M8.5 12 Q5.5 11 4.2 13 Q3.5 14.7 5.5 15.1 Q7.2 15.2 7.7 13.7`,
              fill: `none`,
              stroke: n,
              strokeLinecap: `round`,
              strokeWidth: `1.8`,
            }),
            r
              ? (0, S.jsx)(`path`, {
                  d: `M6.5 17 Q3.5 16 2.2 18 Q1.5 19.7 3.5 20.1 Q5.2 20.2 5.7 18.7`,
                  fill: `none`,
                  stroke: n,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                })
              : null,
          ],
        });
      }),
      (E = ({ index: e, active: t }) => {
        let n = t
          ? `var(--learning-block-accent)`
          : `var(--learning-block-color-companion)`;
        return (0, S.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-8 w-5 shrink-0`,
          viewBox: `0 0 20 32`,
          children: [
            (0, S.jsx)(`ellipse`, {
              cx: `7`,
              cy: `21`,
              fill:
                e >= 2
                  ? n
                  : `var(--learning-block-visualization-surface, var(--bg-primary))`,
              rx: `5.3`,
              ry: `3.7`,
              stroke: n,
              strokeWidth: `1.8`,
              transform: `rotate(-18 7 21)`,
            }),
            e > 0
              ? (0, S.jsx)(`path`, {
                  d: `M12 20 L12 5`,
                  fill: `none`,
                  stroke: n,
                  strokeWidth: `1.8`,
                })
              : null,
            e >= 3
              ? (0, S.jsx)(`path`, {
                  d: `M12 5 Q19 9 16 14`,
                  fill: `none`,
                  stroke: n,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                })
              : null,
            e === 4
              ? (0, S.jsx)(`path`, {
                  d: `M12 9 Q19 13 16 18`,
                  fill: `none`,
                  stroke: n,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                })
              : null,
          ],
        });
      }),
      (D = () =>
        (0, S.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute inset-x-0 top-0 h-8 w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 100 32`,
          children: [4, 10, 16, 22, 28].map((e) =>
            (0, S.jsx)(
              `path`,
              {
                d: `M0 ${e} H100`,
                stroke: `var(--border-heavy)`,
                strokeOpacity: `0.72`,
                strokeWidth: `1`,
                vectorEffect: `non-scaling-stroke`,
              },
              e,
            ),
          ),
        })),
      (O = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = g(e),
          a = t === `thumbnail`,
          o = w(r, i.selectedIndex);
        return a
          ? (0, S.jsx)(`div`, {
              "aria-label": o,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, S.jsxs)(`div`, {
                className: `flex w-full flex-col items-center gap-1`,
                children: [
                  (0, S.jsxs)(`div`, {
                    className: `relative flex h-8 w-full items-center justify-center gap-1`,
                    children: [
                      (0, S.jsx)(D, {}),
                      (0, S.jsx)(`span`, {
                        className: `relative flex items-center`,
                        children: (0, S.jsx)(T, {
                          active: !0,
                          index: i.selectedIndex,
                        }),
                      }),
                      (0, S.jsx)(`span`, {
                        className: `relative flex items-center`,
                        children: (0, S.jsx)(E, {
                          active: !0,
                          index: i.selectedIndex,
                        }),
                      }),
                    ],
                  }),
                  (0, S.jsx)(`div`, {
                    className: `flex h-1.5 w-full overflow-hidden rounded-full`,
                    children: Array.from({ length: i.countInWhole }, (e, t) =>
                      (0, S.jsx)(
                        `span`,
                        {
                          className: `min-w-0 flex-1`,
                          style: {
                            background: `var(--learning-block-accent)`,
                            borderInlineStart:
                              t > 0
                                ? `1px solid var(--learning-block-visualization-surface, var(--bg-primary))`
                                : void 0,
                          },
                        },
                        t,
                      ),
                    ),
                  }),
                ],
              }),
            })
          : (0, S.jsx)(`div`, {
              "aria-label": o,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, S.jsxs)(`div`, {
                className: `w-full min-w-0`,
                children: [
                  (0, S.jsxs)(`div`, {
                    className: `text-token-text-tertiary mb-1 grid items-end gap-x-2.5 text-xs`,
                    style: {
                      gridTemplateColumns: `minmax(4.75rem, max-content) 2rem minmax(0, 1fr)`,
                    },
                    children: [
                      (0, S.jsx)(`span`, {
                        children: r.formatMessage({
                          id: `learningBlock.restValueChartV5.valueHeader`,
                          defaultMessage: `Value`,
                        }),
                      }),
                      (0, S.jsx)(`span`, {
                        className: `text-center`,
                        children: r.formatMessage({
                          id: `learningBlock.restValueChartV5.noteHeader`,
                          defaultMessage: `Note`,
                        }),
                      }),
                      (0, S.jsxs)(`span`, {
                        className: `text-center leading-tight`,
                        children: [
                          (0, S.jsx)(`span`, {
                            className: `sm:hidden`,
                            children: r.formatMessage({
                              id: `learningBlock.restValueChartV7.restHeaderCompact`,
                              defaultMessage: `Rests in one whole`,
                            }),
                          }),
                          (0, S.jsx)(`span`, {
                            className: `hidden sm:inline`,
                            children: r.formatMessage({
                              id: `learningBlock.restValueChartV6.restHeader`,
                              defaultMessage: `Rests in one whole duration`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, S.jsx)(`div`, {
                    className: `flex flex-col gap-2`,
                    children: h.map((e, t) => {
                      let n = t === i.selectedIndex,
                        a = t === i.selectedIndex + 1,
                        o = e.count;
                      return (0, S.jsxs)(
                        `div`,
                        {
                          className: `grid items-center gap-x-2.5`,
                          style: {
                            gridTemplateColumns: `minmax(4.75rem, max-content) 2rem minmax(0, 1fr)`,
                          },
                          children: [
                            (0, S.jsx)(`span`, {
                              className: n
                                ? `text-xs font-semibold`
                                : `text-token-text-secondary text-xs`,
                              style: n
                                ? { color: `var(--learning-block-accent)` }
                                : void 0,
                              children: C(r, t),
                            }),
                            (0, S.jsx)(`span`, {
                              className: `flex items-center justify-center`,
                              children: (0, S.jsx)(E, { active: n, index: t }),
                            }),
                            (0, S.jsxs)(`div`, {
                              className: `relative min-w-0`,
                              children: [
                                (0, S.jsx)(D, {}),
                                t === h.length - 1
                                  ? (0, S.jsx)(`div`, {
                                      className: b.denseSecondStaff,
                                      children: (0, S.jsx)(D, {}),
                                    })
                                  : null,
                                (0, S.jsx)(`div`, {
                                  className:
                                    t === h.length - 1
                                      ? `${b.denseRestMarks} relative grid items-center`
                                      : `relative grid h-8 items-center`,
                                  style:
                                    t === h.length - 1
                                      ? void 0
                                      : {
                                          gridTemplateColumns: `repeat(${o}, minmax(0, 1fr))`,
                                        },
                                  children: Array.from({ length: o }, (e, r) =>
                                    (0, S.jsx)(
                                      `span`,
                                      {
                                        className: `flex min-w-0 items-center justify-center`,
                                        children: (0, S.jsx)(T, {
                                          active: n || (a && r < 2),
                                          index: t,
                                        }),
                                      },
                                      r,
                                    ),
                                  ),
                                }),
                                (0, S.jsx)(`div`, {
                                  className: `mt-0.5 flex h-1.5 w-full overflow-hidden rounded-full`,
                                  children: Array.from({ length: o }, (e, t) =>
                                    (0, S.jsx)(
                                      `span`,
                                      {
                                        className: `min-w-0 flex-1`,
                                        style: {
                                          background:
                                            n || (a && t < 2)
                                              ? `var(--learning-block-accent)`
                                              : `var(--learning-block-color-secondary)`,
                                          borderInlineStart:
                                            t > 0
                                              ? `1px solid var(--learning-block-visualization-surface, var(--bg-primary))`
                                              : void 0,
                                          opacity:
                                            n || (a && t < 2) ? 0.92 : 0.5,
                                        },
                                      },
                                      t,
                                    ),
                                  ),
                                }),
                                n && i.nextShorterCount
                                  ? (0, S.jsx)(`svg`, {
                                      "aria-hidden": !0,
                                      className: `pointer-events-none absolute inset-x-0 -bottom-2 z-10 h-2 w-full`,
                                      preserveAspectRatio: `none`,
                                      viewBox: `0 0 100 8`,
                                      children: (0, S.jsx)(m, {
                                        path: `M ${50 / o} 0 L ${25 / o} 8 M ${50 / o} 0 L ${75 / o} 8`,
                                        strokeWidth: 2,
                                        vectorEffect: `non-scaling-stroke`,
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        },
                        e.name,
                      );
                    }),
                  }),
                ],
              }),
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        let r = n(),
          i = g(e),
          a = l(h.map((e, t) => ({ value: t, label: C(r, t) })));
        return (0, S.jsx)(o, {
          children: (0, S.jsx)(f, {
            inputs: [
              u(`selectedValue`, { min: 0, max: 4, step: 1 }, e, t, {
                options: a,
                value: i.selectedIndex,
                variable: r.formatMessage({
                  id: `learningBlock.restValueChartV5.selectValue`,
                  defaultMessage: `Rest value`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.restValueChartV5.selectValueAria`,
                  defaultMessage: `Choose a rest value to compare`,
                }),
              }),
            ],
          }),
        });
      }),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.captionWhole`,
              defaultMessage: `Whole rest and note last as long as two half rests`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.captionHalf`,
              defaultMessage: `Half rest and note last as long as two quarter rests`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.captionQuarter`,
              defaultMessage: `Quarter rest and note last as long as two eighth rests`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.captionEighth`,
              defaultMessage: `Eighth rest and note last as long as two sixteenth rests`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.restValueChartV6.captionSixteenth`,
              defaultMessage: `Sixteen sixteenth rests or notes fill one whole duration`,
            });
        }
      }),
      (j = ({ values: e }) => {
        let t = n(),
          r = g(e),
          i =
            r.nextShorterCount == null
              ? `16\\times\\frac{1}{16}=1`
              : r.denominator === 1
                ? `1=2\\times\\frac{1}{2}`
                : `\\frac{1}{${r.denominator}}=2\\times\\frac{1}{${r.denominator * 2}}`;
        return (0, S.jsxs)(s, {
          reserveLines: 2,
          children: [
            (0, S.jsx)(a, { content: i, format: `katex` }),
            (0, S.jsx)(a, { content: A(t, r.selectedIndex) }),
          ],
        });
      }));
  }))();
}
M();
export { j as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-327a74fc01ba.js.map
