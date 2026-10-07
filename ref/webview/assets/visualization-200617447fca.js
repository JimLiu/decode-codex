import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _, t as v } from "./model-f4dbaa3dfc38.js";
var y, b;
function x() {
  return (x = e(() => {
    ((y = `_visualization_1429q_2`), (b = { visualization: y }));
  }))();
}
var S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      _(),
      x(),
      (S = s()),
      (C = t({
        event: {
          id: `learningBlock.sampleSpaceGrid.event`,
          defaultMessage: `Event`,
        },
        sumEquals5: {
          id: `learningBlock.sampleSpaceGrid.sumEquals5`,
          defaultMessage: `Sum = 5`,
        },
        sumEquals7: {
          id: `learningBlock.sampleSpaceGrid.sumEquals7`,
          defaultMessage: `Sum = 7`,
        },
        sumAtLeast10: {
          id: `learningBlock.sampleSpaceGrid.sumAtLeast10`,
          defaultMessage: `Sum ≥ 10`,
        },
        matchingValues: {
          id: `learningBlock.sampleSpaceGrid.matchingValues`,
          defaultMessage: `Matching values`,
        },
        firstDie: {
          id: `learningBlock.sampleSpaceGrid.firstDie`,
          defaultMessage: `Die 1 ↓`,
        },
        secondDie: {
          id: `learningBlock.sampleSpaceGrid.secondDie`,
          defaultMessage: `Die 2 →`,
        },
        tableAria: {
          id: `learningBlock.sampleSpaceGrid.tableAria`,
          defaultMessage: `Complete sample-space grid for two fair dice. {event}: {favorable} of {total} ordered outcomes are highlighted.`,
        },
        outcomeAria: {
          id: `learningBlock.sampleSpaceGrid.outcomeAria`,
          defaultMessage: `Die 1 is {firstDie}, die 2 is {secondDie}, sum {sum}{favorable, select, yes {, favorable outcome} other {}}`,
        },
        caption: {
          id: `learningBlock.sampleSpaceGrid.caption`,
          defaultMessage: `{event}: {favorable} of {total, plural, one {# outcome} other {# outcomes}}, so the probability is {favorable}/{total} = {numerator}/{denominator}`,
        },
      })),
      (w = (e, t) => {
        switch (e) {
          case `sum equals 5`:
            return t.formatMessage(C.sumEquals5);
          case `sum equals 7`:
            return t.formatMessage(C.sumEquals7);
          case `sum at least 10`:
            return t.formatMessage(C.sumAtLeast10);
          case `matching values`:
            return t.formatMessage(C.matchingValues);
        }
      }),
      (T = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = g(e),
          o = n.formatMessage(C.event);
        return (0, S.jsx)(f, {
          screenReaderContent: (0, S.jsx)(r, {
            id: `learningBlock.sampleSpaceGrid.controlsDescription`,
            defaultMessage: `Choose an event to highlight the matching ordered outcomes and update its probability.`,
          }),
          children: (0, S.jsx)(h, {
            inputs: [
              {
                variable: o,
                variableFormat: `text`,
                min: 0,
                max: v.length - 1,
                step: 1,
                value: v.indexOf(i.event),
                options: v.map((e, t) => ({ value: t, label: w(e, n) })),
                ariaLabel: o,
                ariaValueText: w(i.event, n),
                onChange: (e) => {
                  let n = v[Math.round(e)];
                  n &&
                    t(
                      { event: n },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = g(e);
        return (0, S.jsx)(p, {
          children: (0, S.jsx)(d, {
            content: t.formatMessage(C.caption, {
              event: w(n.event, t),
              favorable: n.favorableCount,
              total: n.totalCount,
              numerator: n.simplifiedNumerator,
              denominator: n.simplifiedDenominator,
            }),
          }),
        });
      }),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = g(e),
          o = t === `thumbnail`,
          s = w(i.event, r);
        return o
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": r.formatMessage(C.tableAria, {
                event: s,
                favorable: i.favorableCount,
                total: i.totalCount,
              }),
              className: `grid size-full grid-cols-6 grid-rows-6 p-2`,
              style: {
                gap: `1px`,
                backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              },
              children: i.outcomes.map((e) =>
                (0, S.jsx)(
                  `span`,
                  {
                    "aria-hidden": `true`,
                    className: n(
                      `flex items-center justify-center rounded-sm`,
                      e.favorable
                        ? `bg-[var(--learning-block-accent-surface)]`
                        : `bg-[var(--bg-secondary)]`,
                    ),
                    children: e.favorable
                      ? (0, S.jsx)(`span`, {
                          className: `block size-1.5 rounded-full bg-[var(--learning-block-accent)]`,
                        })
                      : null,
                  },
                  `${e.firstDie}-${e.secondDie}`,
                ),
              ),
            })
          : (0, S.jsxs)(`div`, {
              role: `img`,
              "aria-label": r.formatMessage(C.tableAria, {
                event: s,
                favorable: i.favorableCount,
                total: i.totalCount,
              }),
              "data-learning-block-wide-width": `38rem`,
              className: `${b.visualization} text-token-text-primary mx-auto flex h-[300px] w-full max-w-[576px] flex-col justify-center px-6 pb-6 sm:pb-4`,
              children: [
                (0, S.jsx)(`div`, {
                  className: `text-token-text-secondary mb-1 text-center text-xs font-semibold`,
                  children: r.formatMessage(C.secondDie),
                }),
                (0, S.jsxs)(`div`, {
                  className: `grid min-h-0 grid-cols-[auto_minmax(0,1fr)] items-stretch gap-x-2`,
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `flex min-w-0 flex-col`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `text-token-text-secondary flex h-6 items-center justify-center text-xs font-semibold`,
                          children: r.formatMessage(C.firstDie),
                        }),
                        Array.from({ length: 6 }, (e, t) =>
                          (0, S.jsx)(
                            `span`,
                            {
                              className: `text-token-text-secondary flex h-9 items-center justify-center text-xs font-semibold sm:h-10`,
                              children: t + 1,
                            },
                            t,
                          ),
                        ),
                      ],
                    }),
                    (0, S.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, S.jsx)(`div`, {
                          className: `grid h-6 grid-cols-6`,
                          children: Array.from({ length: 6 }, (e, t) =>
                            (0, S.jsx)(
                              `span`,
                              {
                                className: `text-token-text-secondary flex items-center justify-center text-xs font-semibold`,
                                children: t + 1,
                              },
                              t,
                            ),
                          ),
                        }),
                        (0, S.jsx)(`div`, {
                          className: `grid grid-cols-6 overflow-hidden rounded-md`,
                          style: {
                            gap: `1px`,
                            backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          },
                          children: i.outcomes.map((e) =>
                            (0, S.jsxs)(
                              `div`,
                              {
                                "aria-label": r.formatMessage(C.outcomeAria, {
                                  firstDie: e.firstDie,
                                  secondDie: e.secondDie,
                                  sum: e.sum,
                                  favorable: e.favorable ? `yes` : `no`,
                                }),
                                className: n(
                                  `flex min-w-0 flex-col items-center justify-center transition-colors duration-200 motion-reduce:transition-none`,
                                  `h-9 sm:h-10`,
                                  e.favorable
                                    ? `bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`
                                    : `bg-[var(--bg-secondary)] text-token-text-secondary`,
                                ),
                                children: [
                                  (0, S.jsxs)(`span`, {
                                    className: `text-xs font-semibold`,
                                    children: [
                                      `(`,
                                      e.firstDie,
                                      `,`,
                                      e.secondDie,
                                      `)`,
                                    ],
                                  }),
                                  (0, S.jsx)(`span`, {
                                    className: `text-xs`,
                                    children: e.sum,
                                  }),
                                ],
                              },
                              `${e.firstDie}-${e.secondDie}`,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
O();
export {
  E as SampleSpaceGridCaption,
  T as SampleSpaceGridControls,
  D as SampleSpaceGridVisualization,
};
//# sourceMappingURL=visualization-200617447fca.js.map
