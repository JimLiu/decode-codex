import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { a as i, r as a } from "./control-panel-8a714d48e044.js";
import { n as o, r as s, t as c } from "./input-selector-group-55b516b8b3e2.js";
import { n as l, t as u } from "./svg-arrow-110061980a04.js";
var d, f, p, m;
function h() {
  return (h = e(() => {
    ((d = [
      `var(--red-500)`,
      `color-mix(in srgb, var(--red-500) 78%, var(--learning-block-color-orange))`,
      `color-mix(in srgb, var(--red-500) 42%, var(--learning-block-color-orange))`,
      `var(--learning-block-color-orange)`,
      `color-mix(in srgb, var(--learning-block-color-orange) 62%, var(--learning-block-color-yellow))`,
      `color-mix(in srgb, var(--learning-block-color-orange) 24%, var(--learning-block-color-yellow))`,
      `var(--learning-block-color-yellow)`,
      `var(--learning-block-color-green)`,
      `color-mix(in srgb, var(--learning-block-color-green) 68%, var(--learning-block-color-blue))`,
      `color-mix(in srgb, var(--learning-block-color-green) 34%, var(--learning-block-color-blue))`,
      `var(--learning-block-color-blue)`,
      `color-mix(in srgb, var(--learning-block-color-blue) 76%, var(--learning-block-color-purple))`,
      `color-mix(in srgb, var(--learning-block-color-blue) 52%, var(--learning-block-color-purple))`,
      `color-mix(in srgb, var(--learning-block-color-blue) 25%, var(--learning-block-color-purple))`,
      `var(--learning-block-color-purple)`,
    ]),
      (f = (e) =>
        Number.isFinite(e) ? Math.min(14, Math.max(0, Math.round(e))) : 7),
      (p = (e) => {
        let t = f(e);
        return t < 7 ? `acidic` : t > 7 ? `alkaline` : `neutral`;
      }),
      (m = (e) => {
        let t = f(e.initial_ph);
        return {
          ph: t,
          classification: p(t),
          color: d[t],
          markerPercent: ((t + 0.5) / d.length) * 100,
        };
      }));
  }))();
}
var g, _, v, y;
function b() {
  return (b = e(() => {
    (t(),
      i(),
      s(),
      l(),
      h(),
      (g = r()),
      (_ = (e, t) =>
        t === `acidic`
          ? e.formatMessage({
              id: `learningBlock.phIndicatorScale.acidic`,
              defaultMessage: `acidic`,
            })
          : t === `alkaline`
            ? e.formatMessage({
                id: `learningBlock.phIndicatorScale.alkaline`,
                defaultMessage: `alkaline`,
              })
            : e.formatMessage({
                id: `learningBlock.phIndicatorScale.neutral`,
                defaultMessage: `neutral`,
              })),
      (v = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { ph: i, classification: a, color: o, markerPercent: s } = m(e),
          c = _(r, a),
          l = t === `thumbnail`,
          f = r.formatMessage(
            {
              id: `learningBlock.phIndicatorScale.visualizationAria`,
              defaultMessage: `Universal-indicator chart from pH 0 to 14. The tested solution is approximately pH {ph}, {classification}. Neutral is pH 7; lower values are more acidic and higher values are more alkaline.`,
            },
            { ph: i, classification: c },
          );
        return (0, g.jsxs)(`div`, {
          role: `img`,
          "aria-label": f,
          "data-learning-block-time-loop": l ? void 0 : ``,
          className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col ${l ? `px-2 pb-2` : `px-6 pb-6`}`,
          children: [
            (0, g.jsxs)(`div`, {
              className: `flex items-center justify-center gap-3 ${l ? `mb-1` : `mb-4`}`,
              children: [
                (0, g.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-heavy relative overflow-hidden rounded-b-2xl border-x-2 border-b-2 ${l ? `h-8 w-7` : `h-14 w-12`}`,
                  children: [
                    (0, g.jsx)(`div`, {
                      className: `absolute inset-x-0 bottom-0 transition-colors duration-200 motion-reduce:transition-none ${l ? `h-5` : `h-9`}`,
                      style: { backgroundColor: o },
                    }),
                    (0, g.jsx)(`div`, {
                      className: `absolute inset-x-1 bottom-1 h-1 rounded-full bg-white/35`,
                    }),
                  ],
                }),
                l
                  ? null
                  : (0, g.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, g.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: r.formatMessage({
                            id: `learningBlock.phIndicatorScale.testedSolution`,
                            defaultMessage: `Tested solution + universal indicator`,
                          }),
                        }),
                        (0, g.jsxs)(`div`, {
                          className: `flex items-baseline gap-2`,
                          children: [
                            (0, g.jsx)(`span`, {
                              className: `text-lg font-semibold`,
                              children: r.formatMessage(
                                {
                                  id: `learningBlock.phIndicatorScale.selectedReading`,
                                  defaultMessage: `≈ pH {ph}`,
                                },
                                { ph: i },
                              ),
                            }),
                            (0, g.jsx)(`span`, {
                              className: `text-token-text-secondary text-xs font-semibold`,
                              children: c,
                            }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
            (0, g.jsxs)(`div`, {
              className: `relative w-full`,
              children: [
                l
                  ? null
                  : (0, g.jsx)(`div`, {
                      className: `mb-1 grid text-center text-xs font-semibold`,
                      style: {
                        gridTemplateColumns: `repeat(15, minmax(0, 1fr))`,
                      },
                      children: d.map((e, t) =>
                        (0, g.jsx)(
                          `span`,
                          {
                            children:
                              t >= 10 && t % 2 == 1
                                ? (0, g.jsxs)(g.Fragment, {
                                    children: [
                                      (0, g.jsx)(`span`, {
                                        className: `hidden sm:inline`,
                                        children: r.formatNumber(t, {
                                          useGrouping: !1,
                                        }),
                                      }),
                                      (0, g.jsx)(`span`, {
                                        className: `inline-block -translate-y-full sm:hidden`,
                                        children: r.formatNumber(t, {
                                          useGrouping: !1,
                                        }),
                                      }),
                                    ],
                                  })
                                : r.formatNumber(t, { useGrouping: !1 }),
                          },
                          t,
                        ),
                      ),
                    }),
                (0, g.jsx)(`div`, {
                  className: `grid overflow-hidden rounded-md ${l ? `h-4` : `h-11`}`,
                  style: { gridTemplateColumns: `repeat(15, minmax(0, 1fr))` },
                  children: d.map((e, t) =>
                    (0, g.jsx)(
                      `span`,
                      {
                        "aria-hidden": `true`,
                        className: `border-e border-[var(--learning-block-visualization-surface,var(--bg-primary))] last:border-e-0`,
                        style: { backgroundColor: e },
                      },
                      t,
                    ),
                  ),
                }),
                l
                  ? null
                  : (0, g.jsx)(`div`, {
                      "aria-hidden": `true`,
                      className: `relative h-5`,
                      children: (0, g.jsxs)(`div`, {
                        className: `absolute top-1 -translate-x-1/2 transition-[left] duration-200 motion-reduce:transition-none`,
                        style: { left: `${s}%` },
                        children: [
                          (0, g.jsx)(`div`, {
                            className: `border-b-token-text-primary mx-auto h-0 w-0 border-x-[7px] border-b-[9px] border-x-transparent`,
                          }),
                          (0, g.jsx)(`div`, {
                            className: `bg-token-text-primary mx-auto h-2 w-0.5`,
                          }),
                        ],
                      }),
                    }),
              ],
            }),
            l
              ? null
              : (0, g.jsxs)(`div`, {
                  className: `mt-3 grid items-center gap-1`,
                  style: { gridTemplateColumns: `7fr 1fr 7fr` },
                  children: [
                    (0, g.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, g.jsx)(`svg`, {
                          "aria-hidden": `true`,
                          className: `h-4 w-full overflow-visible`,
                          viewBox: `0 0 300 16`,
                          preserveAspectRatio: `none`,
                          children: (0, g.jsx)(u, {
                            anchor: { x: 290, y: 8 },
                            toward: { x: 8, y: 8 },
                            size: 10,
                            strokeWidth: 2.5,
                            color: `var(--learning-block-color-orange)`,
                          }),
                        }),
                        (0, g.jsx)(`div`, {
                          className: `text-token-text-secondary text-center text-xs font-semibold`,
                          children: r.formatMessage({
                            id: `learningBlock.phIndicatorScale.moreAcidic`,
                            defaultMessage: `More acidic`,
                          }),
                        }),
                      ],
                    }),
                    (0, g.jsx)(`div`, {
                      className: `text-center text-xs font-semibold`,
                      children: r.formatMessage({
                        id: `learningBlock.phIndicatorScale.neutralSeven`,
                        defaultMessage: `7`,
                      }),
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, g.jsx)(`svg`, {
                          "aria-hidden": `true`,
                          className: `h-4 w-full overflow-visible`,
                          viewBox: `0 0 300 16`,
                          preserveAspectRatio: `none`,
                          children: (0, g.jsx)(u, {
                            anchor: { x: 10, y: 8 },
                            toward: { x: 292, y: 8 },
                            size: 10,
                            strokeWidth: 2.5,
                            color: `var(--learning-block-color-blue)`,
                          }),
                        }),
                        (0, g.jsx)(`div`, {
                          className: `text-token-text-secondary text-center text-xs font-semibold`,
                          children: r.formatMessage({
                            id: `learningBlock.phIndicatorScale.moreAlkaline`,
                            defaultMessage: `More alkaline`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (y = ({ values: e, setValues: t }) => {
        let r = n(),
          { ph: i, classification: s } = m(e),
          l = _(r, s),
          u = r.formatMessage({
            id: `learningBlock.phIndicatorScale.selectorLabel`,
            defaultMessage: `Solution pH`,
          });
        return (0, g.jsx)(a, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.phIndicatorScale.controlHelp`,
            defaultMessage: `Choose a whole-number pH to compare its universal-indicator color and classification.`,
          }),
          children: (0, g.jsx)(c, {
            inputs: [
              o(
                `initial_ph`,
                { min: 0, max: 14, step: 1, variable: `pH` },
                e,
                t,
                {
                  value: i,
                  formatValueForInput: (e) =>
                    r.formatNumber(e, {
                      maximumFractionDigits: 0,
                      useGrouping: !1,
                    }),
                  ariaLabel: u,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.phIndicatorScale.selectorValue`,
                      defaultMessage: `pH {ph}, {classification}`,
                    },
                    { ph: i, classification: l },
                  ),
                },
              ),
            ],
          }),
        });
      }));
  }))();
}
b();
export { y as Controls, v as Visualization };
//# sourceMappingURL=visualization-eb1027d63a4f.js.map
