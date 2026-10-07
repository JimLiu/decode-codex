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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { r as h, t as g } from "./model-65fc78301123.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      (_ = i()),
      (v = f([
        { value: 0, label: `intermingled` },
        { value: 1, label: `group-a-lower` },
        { value: 2, label: `group-a-higher` },
        { value: 3, label: `ties` },
      ])),
      (y = [`intermingled`, `group-a-lower`, `group-a-higher`, `ties`]),
      (b = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (x = (e) =>
        e === `A`
          ? `var(--learning-block-color-primary)`
          : `var(--learning-block-color-secondary)`),
      (S = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.wilcoxonRankSum.stage.original`,
              defaultMessage: `Two independent samples`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.wilcoxonRankSum.stage.pooled`,
              defaultMessage: `Pool and order from smallest to largest`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.wilcoxonRankSum.stage.ranked`,
              defaultMessage: `Assign ranks across the pooled order`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.wilcoxonRankSum.stage.sums`,
              defaultMessage: `Collect each group's pooled ranks`,
            });
        }
      }),
      (C = ({ group: e, label: t, compact: n = !1 }) =>
        (0, _.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col items-center justify-center rounded-lg border px-0.5 py-1`,
          style: {
            borderColor: x(e),
            backgroundColor:
              e === `A`
                ? `var(--learning-block-accent-surface)`
                : `var(--bg-secondary)`,
          },
          children: [
            (0, _.jsx)(`span`, {
              className: `text-xs font-semibold`,
              style: { color: x(e) },
              children: e,
            }),
            (0, _.jsx)(`span`, {
              className: n ? `text-xs font-semibold` : `text-lg`,
              style: { color: `var(--text-primary)` },
              children: t,
            }),
          ],
        })),
      (w = ({ intl: e, samples: n }) =>
        (0, _.jsx)(`div`, {
          className: `mx-auto flex w-full max-w-[460px] flex-col gap-3`,
          children: [`A`, `B`].map((r) =>
            (0, _.jsxs)(
              `div`,
              {
                className: `grid grid-cols-[auto_1fr] items-center gap-3`,
                children: [
                  (0, _.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    style: { color: x(r) },
                    children: (0, _.jsx)(t, {
                      id: `learningBlock.wilcoxonRankSum.groupLabel`,
                      defaultMessage: `Group {group}`,
                      values: { group: r },
                    }),
                  }),
                  (0, _.jsx)(`div`, {
                    className: `grid grid-cols-5 gap-1.5`,
                    children: n[r].map((t, n) =>
                      (0, _.jsx)(C, { group: r, label: b(e, t) }, `${r}${n}`),
                    ),
                  }),
                ],
              },
              r,
            ),
          ),
        })),
      (T = ({ intl: e, pooled: n, showRanks: r, compact: i }) =>
        (0, _.jsxs)(`div`, {
          className: `mx-auto w-full max-w-[560px]`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `text-token-text-secondary mb-1 flex items-center justify-between text-xs`,
              children: [
                (0, _.jsx)(`span`, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.wilcoxonRankSum.smallest`,
                    defaultMessage: `Smallest`,
                  }),
                }),
                (0, _.jsx)(`span`, { "aria-hidden": `true`, children: `→` }),
                (0, _.jsx)(`span`, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.wilcoxonRankSum.largest`,
                    defaultMessage: `Largest`,
                  }),
                }),
              ],
            }),
            (0, _.jsx)(`div`, {
              className: `grid gap-1`,
              style: { gridTemplateColumns: `repeat(10, minmax(0, 1fr))` },
              children: n.map((t) =>
                (0, _.jsxs)(
                  `div`,
                  {
                    className: `flex min-w-0 flex-col items-center gap-1`,
                    children: [
                      (0, _.jsx)(C, {
                        compact: i,
                        group: t.group,
                        label: b(e, t.value),
                      }),
                      r
                        ? (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: b(e, t.rank),
                          })
                        : null,
                    ],
                  },
                  t.id,
                ),
              ),
            }),
            r
              ? (0, _.jsx)(`div`, {
                  className: `text-token-text-tertiary mt-1 text-center text-xs`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.wilcoxonRankSum.ranksLabel`,
                    defaultMessage: `Pooled rank`,
                  }),
                })
              : null,
          ],
        })),
      (E = ({ group: e, intl: t, ranks: n, sum: r }) =>
        (0, _.jsxs)(`div`, {
          className: `grid grid-cols-[auto_1fr_auto] items-center gap-2`,
          children: [
            (0, _.jsx)(`span`, {
              className: `text-xs font-semibold`,
              style: { color: x(e) },
              children: e,
            }),
            (0, _.jsx)(`div`, {
              className: `flex min-w-0 items-center justify-center gap-1`,
              children: n.map((n, r) =>
                (0, _.jsxs)(
                  `span`,
                  {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      r > 0
                        ? (0, _.jsx)(`span`, {
                            className: `text-token-text-tertiary text-xs`,
                            children: `+`,
                          })
                        : null,
                      (0, _.jsx)(`span`, {
                        className: `inline-flex min-w-6 items-center justify-center rounded-md border px-1 py-0.5 text-xs font-semibold`,
                        style: { color: x(e), borderColor: x(e) },
                        children: b(t, n),
                      }),
                    ],
                  },
                  `${e}${r}`,
                ),
              ),
            }),
            (0, _.jsxs)(`span`, {
              className: `text-xs font-semibold`,
              style: { color: x(e) },
              children: [`= `, b(t, r)],
            }),
          ],
        })),
      (D = ({ pooled: e }) =>
        (0, _.jsx)(`div`, {
          className: `mx-auto flex w-full max-w-[96px] flex-col gap-1 px-2`,
          children: [`A`, `B`].map((t) =>
            (0, _.jsxs)(
              `div`,
              {
                className: `grid grid-cols-[auto_1fr] items-center gap-1`,
                children: [
                  (0, _.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    style: { color: x(t) },
                    children: t,
                  }),
                  (0, _.jsx)(`div`, {
                    className: `grid gap-px`,
                    style: {
                      gridTemplateColumns: `repeat(10, minmax(0, 1fr))`,
                    },
                    children: e.map((e) =>
                      (0, _.jsx)(
                        `span`,
                        {
                          className: `block h-2 rounded-sm`,
                          style: {
                            backgroundColor:
                              e.group === t ? x(t) : `var(--bg-tertiary)`,
                          },
                        },
                        `${t}${e.id}`,
                      ),
                    ),
                  }),
                ],
              },
              t,
            ),
          ),
        })),
      (O = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = g(e),
          o = n === `thumbnail` ? 3 : a.values.stage,
          s = n === `thumbnail`,
          c = a.pooled
            .map((e) => `${e.group} ${b(i, e.value)}, rank ${b(i, e.rank)}`)
            .join(`; `);
        return (0, _.jsxs)(`div`, {
          role: `img`,
          "aria-label": i.formatMessage(
            {
              id: `learningBlock.wilcoxonRankSum.visualAria`,
              defaultMessage: `{stage}. Pooled order: {pooled}. Group A rank sum {sumA}, group B rank sum {sumB}; Mann-Whitney U for A is {uA}.`,
            },
            {
              stage: S(i, o),
              pooled: c,
              sumA: b(i, a.sumA),
              sumB: b(i, a.sumB),
              uA: b(i, a.uA),
            },
          ),
          "data-learning-block-wide-width": `42rem`,
          className: s
            ? `text-token-text-primary flex h-full w-full items-center justify-center p-1`
            : `text-token-text-primary flex h-full min-h-[190px] w-full min-w-0 flex-col justify-center gap-3 px-6 pb-6`,
          children: [
            s
              ? (0, _.jsx)(D, { pooled: a.pooled })
              : o === 0
                ? (0, _.jsx)(w, { intl: i, samples: a.samples })
                : (0, _.jsx)(T, {
                    compact: s,
                    intl: i,
                    pooled: a.pooled,
                    showRanks: o >= 2,
                  }),
            o === 3 && !s
              ? (0, _.jsxs)(`div`, {
                  className: `mx-auto flex w-full max-w-[500px] flex-col gap-1.5`,
                  children: [
                    (0, _.jsx)(E, {
                      group: `A`,
                      intl: i,
                      ranks: a.ranksA,
                      sum: a.sumA,
                    }),
                    (0, _.jsx)(E, {
                      group: `B`,
                      intl: i,
                      ranks: a.ranksB,
                      sum: a.sumB,
                    }),
                  ],
                })
              : null,
            o === 3 && !s
              ? (0, _.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.wilcoxonRankSum.uLabel`,
                    defaultMessage: `Equivalent U: A = {uA} · B = {uB}`,
                    values: { uA: b(i, a.uA), uB: b(i, a.uB) },
                  }),
                })
              : null,
          ],
        });
      }),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          i = g(e),
          o = [
            n.formatMessage({
              id: `learningBlock.wilcoxonRankSum.pattern.intermingled`,
              defaultMessage: `Mixed`,
            }),
            n.formatMessage({
              id: `learningBlock.wilcoxonRankSum.pattern.aLower`,
              defaultMessage: `A low`,
            }),
            n.formatMessage({
              id: `learningBlock.wilcoxonRankSum.pattern.aHigher`,
              defaultMessage: `A high`,
            }),
            n.formatMessage({
              id: `learningBlock.wilcoxonRankSum.pattern.ties`,
              defaultMessage: `Ties`,
            }),
          ],
          s = v.map((e, t) => ({ ...e, label: o[t] ?? e.label }));
        return (0, _.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.wilcoxonRankSum.controlsHelp`,
            defaultMessage: `Choose a sample pattern, then move through original samples, pooled order, assigned ranks, and rank sums.`,
          }),
          children: (0, _.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: y.indexOf(i.values.initial_pattern),
                options: s,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.wilcoxonRankSum.patternControl`,
                  defaultMessage: `Sample pattern`,
                }),
                onChange: (e) => {
                  let n = y[Math.round(e)] ?? `intermingled`;
                  t(
                    (e) => ({ ...e, initial_pattern: n }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: 0,
                max: 3,
                step: 1,
                value: i.values.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.wilcoxonRankSum.stageControl`,
                  defaultMessage: `Ranking stage`,
                }),
                ariaValueText: S(n, i.values.stage),
                onChange: (e) => {
                  t(
                    (t) => ({ ...t, stage: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = g(e),
          i = n.values.stage,
          a;
        return (
          (a =
            i === 0
              ? t.formatMessage({
                  id: `learningBlock.wilcoxonRankSum.caption.original`,
                  defaultMessage: `Five values from each independent sample will share one pooled rank scale.`,
                })
              : i === 1
                ? t.formatMessage({
                    id: `learningBlock.wilcoxonRankSum.caption.pooled`,
                    defaultMessage: `Each value keeps its group label as the samples are ordered together.`,
                  })
                : i === 2 && n.values.initial_pattern === `ties`
                  ? t.formatMessage({
                      id: `learningBlock.wilcoxonRankSum.caption.tiedRanks`,
                      defaultMessage: `The three 3s share rank 4; the two 6s share rank 7.5.`,
                    })
                  : i === 2
                    ? t.formatMessage({
                        id: `learningBlock.wilcoxonRankSum.caption.ranked`,
                        defaultMessage: `Ranks now increase across both samples on the same scale.`,
                      })
                    : n.values.initial_pattern === `group-a-lower`
                      ? t.formatMessage({
                          id: `learningBlock.wilcoxonRankSum.caption.aLower`,
                          defaultMessage: `A fills the five lowest ranks and tends smaller; a median shift is supported only when shapes and spreads are similar.`,
                        })
                      : n.values.initial_pattern === `group-a-higher`
                        ? t.formatMessage({
                            id: `learningBlock.wilcoxonRankSum.caption.aHigher`,
                            defaultMessage: `A fills the five highest ranks and tends larger; a median shift is supported only when shapes and spreads are similar.`,
                          })
                        : n.values.initial_pattern === `ties`
                          ? t.formatMessage({
                              id: `learningBlock.wilcoxonRankSum.caption.ties`,
                              defaultMessage: `Shared midranks enter both sums and give ties half-credit in U.`,
                            })
                          : t.formatMessage({
                              id: `learningBlock.wilcoxonRankSum.caption.intermingled`,
                              defaultMessage: `A and B alternate across the pooled order, so neither is concentrated at an end.`,
                            })),
          (0, _.jsxs)(u, {
            children: [
              (0, _.jsx)(c, { variant: `title`, children: S(t, i) }),
              (0, _.jsx)(c, { children: a }),
            ],
          })
        );
      }));
  }))();
}
j();
export {
  A as WilcoxonRankSumCaption,
  k as WilcoxonRankSumControls,
  O as WilcoxonRankSumVisualization,
};
//# sourceMappingURL=visualization-c360c91f59de.js.map
