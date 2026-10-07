import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./type-f50250083878.js";
var v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (_(),
      (v = [`observedA`, `observedB`, `observedC`, `observedD`]),
      (y = [`A`, `B`, `C`, `D`]),
      (b = 0.05),
      (x = 7.814727903),
      (S = {
        observedA: g.parameters.observedA,
        observedB: g.parameters.observedB,
        observedC: g.parameters.observedC,
        observedD: g.parameters.observedD,
      }),
      (C = (e, t, n) => Math.min(Math.max(e, t), n)),
      (w = (e, t) => {
        let n = S[e],
          r = Number.isFinite(t) ? t : n.defaultValue;
        return Math.round(C(r, n.min, n.max));
      }),
      (T = (e) => ({
        observedA: w(`observedA`, e.observedA),
        observedB: w(`observedB`, e.observedB),
        observedC: w(`observedC`, e.observedC),
        observedD: w(`observedD`, e.observedD),
      })),
      (E = (e) => {
        let t = 1 / (1 + 0.3275911 * e);
        return (
          ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
            0.284496736) *
            t +
            0.254829592) *
          t *
          Math.exp(-(e * e))
        );
      }),
      (D = (e) => {
        let t = Math.max(0, e) / 2,
          n = Math.sqrt(t),
          r = E(n) + (2 / Math.sqrt(Math.PI)) * n * Math.exp(-t);
        return C(r, 0, 1);
      }),
      (O = (e) => {
        let t = T(e),
          n = v.map((e) => t[e]).reduce((e, t) => e + t, 0),
          r = n / v.length,
          i = v.map((e, n) => {
            let i = t[e],
              a = ((i - r) * (i - r)) / r;
            return {
              key: e,
              name: y[n],
              observed: i,
              expected: r,
              contribution: a,
            };
          }),
          a = i.reduce((e, t) => e + t.contribution, 0),
          o = D(a);
        return {
          categories: i,
          totalObserved: n,
          expectedPerCategory: r,
          statistic: a,
          pValue: o,
          rejectsEqualProportions: o <= b,
        };
      }),
      g.parameters.observedA.defaultValue,
      g.parameters.observedB.defaultValue,
      g.parameters.observedC.defaultValue,
      g.parameters.observedD.defaultValue);
  }))();
}
var A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (c(),
      a(),
      r(),
      l(),
      m(),
      k(),
      (A = o()),
      (j = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
        `var(--learning-block-color-fourth)`,
      ]),
      (M = Math.max(...v.map((e) => S[e].max))),
      (N = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: +!Number.isInteger(t),
          minimumFractionDigits: +!Number.isInteger(t),
          useGrouping: !1,
        })),
      (P = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
          useGrouping: !1,
        })),
      (F = (e, t) =>
        t < 0.001
          ? `<${e.formatNumber(0.001, { maximumFractionDigits: 3, minimumFractionDigits: 3, useGrouping: !1 })}`
          : e.formatNumber(t, {
              maximumFractionDigits: 3,
              minimumFractionDigits: 3,
              useGrouping: !1,
            })),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = T(e),
          o = v.map((e, n) =>
            p(e, { ...S[e], step: 1 }, a, t, {
              variable: r.formatMessage(
                {
                  id: `learningBlock.chiSquareGoodnessOfFit.observedCountControl`,
                  defaultMessage: `Observed {category}`,
                },
                { category: String.fromCharCode(65 + n) },
              ),
              variableFormat: `text`,
              ariaLabel: r.formatMessage(
                {
                  id: `learningBlock.chiSquareGoodnessOfFit.observedCountControlAccessibleLabel`,
                  defaultMessage: `Observed count for category {category}`,
                },
                { category: String.fromCharCode(65 + n) },
              ),
              editType: s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            }),
          );
        return (0, A.jsx)(d, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.chiSquareGoodnessOfFit.controlsDescription`,
            defaultMessage: `Adjust the four observed category counts. The equal expected count, each category contribution, and the goodness-of-fit result update together.`,
          }),
          children: (0, A.jsx)(h, { inputs: o }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = O(e),
          a = P(t, r.statistic),
          o = F(t, r.pValue);
        return (0, A.jsxs)(f, {
          children: [
            (0, A.jsx)(u, {
              content: `\\chi^2(3)=${a},\\quad p=${o}`,
              format: `katex`,
            }),
            (0, A.jsx)(u, {
              children: r.rejectsEqualProportions
                ? (0, A.jsx)(n, {
                    id: `learningBlock.chiSquareGoodnessOfFit.evidenceAgainstEqualProportions`,
                    defaultMessage: `The sample provides evidence that the four proportions are not all equal`,
                  })
                : (0, A.jsx)(n, {
                    id: `learningBlock.chiSquareGoodnessOfFit.insufficientEvidenceAgainstEqualProportions`,
                    defaultMessage: `The sample does not provide enough evidence that the four proportions differ`,
                  }),
            }),
          ],
        });
      }),
      (R = ({ analysis: e }) => {
        let t = 0;
        return (0, A.jsxs)(`div`, {
          className: `relative h-3 overflow-hidden rounded-sm border border-[var(--border-light)] bg-[var(--bg-secondary)]`,
          "aria-hidden": `true`,
          children: [
            e.categories.map((e, n) => {
              let r = Math.min((t / x) * 100, 100);
              t += e.contribution;
              let i = Math.min((t / x) * 100, 100);
              return (0, A.jsx)(
                `span`,
                {
                  "data-testid": `total-contribution-${e.name}`,
                  className: `absolute inset-y-0`,
                  style: {
                    backgroundColor: j[n],
                    left: `${r}%`,
                    width: `${Math.max(0, i - r)}%`,
                  },
                },
                e.key,
              );
            }),
            (0, A.jsx)(`span`, {
              className: `absolute inset-y-0 right-0 w-0.5 bg-[var(--learning-block-accent)]`,
            }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = O(e),
          s = r === `thumbnail`,
          c = a.formatMessage({
            id: `learningBlock.chiSquareGoodnessOfFit.expectedLabel`,
            defaultMessage: `Expected`,
          }),
          l = a.formatMessage({
            id: `learningBlock.chiSquareGoodnessOfFit.observedLabel`,
            defaultMessage: `Observed`,
          }),
          u = a.formatMessage({
            id: `learningBlock.chiSquareGoodnessOfFit.contributionLabel`,
            defaultMessage: `Contribution`,
          }),
          d = o.rejectsEqualProportions
            ? a.formatMessage({
                id: `learningBlock.chiSquareGoodnessOfFit.pastCutoffLabel`,
                defaultMessage: `Past 5% cutoff`,
              })
            : a.formatMessage({
                id: `learningBlock.chiSquareGoodnessOfFit.belowCutoffLabel`,
                defaultMessage: `Below 5% cutoff`,
              }),
          f = a.formatMessage(
            {
              id: `learningBlock.chiSquareGoodnessOfFit.visualizationAccessibleDescription`,
              defaultMessage: `Chi-square goodness-of-fit comparison for four equally expected categories. Expected count {expected}. Total chi-square statistic {statistic}. P-value {pValue}. Result: {result}.`,
            },
            {
              expected: N(a, o.expectedPerCategory),
              statistic: P(a, o.statistic),
              pValue: F(a, o.pValue),
              result: d,
            },
          );
        return s
          ? (0, A.jsxs)(`div`, {
              "data-testid": `chi-square-thumbnail`,
              className: `flex h-full w-full flex-col justify-center gap-1 p-2`,
              role: `img`,
              "aria-label": f,
              children: [
                o.categories.map((e, t) => {
                  let n = (e.observed / M) * 100,
                    r = (e.expected / M) * 100,
                    i = Math.min((e.contribution / x) * 100, 100);
                  return (0, A.jsxs)(
                    `div`,
                    {
                      className: `grid grid-cols-[0.375rem_minmax(0,1fr)_1.25rem] items-center gap-1`,
                      children: [
                        (0, A.jsx)(`span`, {
                          className: `size-1.5 rounded-full`,
                          style: { backgroundColor: j[t] },
                        }),
                        (0, A.jsxs)(`span`, {
                          className: `relative h-1.5 rounded-sm bg-[var(--bg-secondary)]`,
                          children: [
                            (0, A.jsx)(`span`, {
                              className: `absolute inset-y-0 left-0 rounded-sm`,
                              style: { backgroundColor: j[t], width: `${n}%` },
                            }),
                            (0, A.jsx)(`span`, {
                              className: `absolute -inset-y-0.5 w-px bg-[var(--learning-block-accent)]`,
                              style: { left: `${r}%` },
                            }),
                          ],
                        }),
                        (0, A.jsx)(`span`, {
                          className: `h-1.5 rounded-sm bg-[var(--bg-secondary)]`,
                          children: (0, A.jsx)(`span`, {
                            className: `block h-full rounded-sm`,
                            style: { backgroundColor: j[t], width: `${i}%` },
                          }),
                        }),
                      ],
                    },
                    e.key,
                  );
                }),
                (0, A.jsx)(R, { analysis: o }),
              ],
            })
          : (0, A.jsxs)(`div`, {
              className: t(
                `text-token-text-primary flex w-full flex-col justify-center p-6`,
                `h-[240px] gap-3`,
              ),
              role: `img`,
              "aria-label": f,
              children: [
                (0, A.jsx)(`div`, {
                  className: `grid grid-cols-2 gap-x-4 gap-y-3`,
                  children: o.categories.map((e, t) => {
                    let n = (e.observed / M) * 100,
                      r = (e.expected / M) * 100;
                    return (0, A.jsxs)(
                      `div`,
                      {
                        "data-testid": `category-${e.name}`,
                        className: `min-w-0`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `mb-1 flex items-center justify-between gap-2`,
                            children: [
                              (0, A.jsx)(`span`, {
                                className: `text-token-text-primary flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold`,
                                style: { borderColor: j[t] },
                                children: e.name,
                              }),
                              (0, A.jsxs)(`span`, {
                                className: `text-token-text-secondary min-w-0 text-right text-xs`,
                                children: [
                                  (0, A.jsxs)(`span`, { children: [u, ` `] }),
                                  (0, A.jsx)(`strong`, {
                                    className: `text-token-text-primary`,
                                    children: P(a, e.contribution),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `text-token-text-secondary mb-1 flex justify-between gap-2 text-xs`,
                            children: [
                              (0, A.jsxs)(`span`, {
                                children: [l, ` `, N(a, e.observed)],
                              }),
                              (0, A.jsxs)(`span`, {
                                children: [c, ` `, N(a, e.expected)],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `relative h-3 rounded-sm bg-[var(--bg-secondary)]`,
                            children: [
                              (0, A.jsx)(`span`, {
                                className: `absolute inset-y-0 left-0 rounded-sm`,
                                style: {
                                  backgroundColor: j[t],
                                  width: `${n}%`,
                                },
                              }),
                              (0, A.jsx)(`span`, {
                                "data-testid": `expected-marker-${e.name}`,
                                className: `absolute -inset-y-1 w-0.5`,
                                style: {
                                  backgroundColor: `var(--learning-block-accent)`,
                                  left: `${r}%`,
                                },
                              }),
                            ],
                          }),
                        ],
                      },
                      e.key,
                    );
                  }),
                }),
                (0, A.jsxs)(`div`, {
                  className: `border-t border-[var(--border-light)] pt-2`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `mb-1 flex items-center justify-between gap-2 text-xs`,
                      children: [
                        (0, A.jsx)(`span`, {
                          className: `text-token-text-primary font-semibold`,
                          children: (0, A.jsx)(n, {
                            id: `learningBlock.chiSquareGoodnessOfFit.totalContributionLabel`,
                            defaultMessage: `Total contribution {statistic}`,
                            values: { statistic: P(a, o.statistic) },
                          }),
                        }),
                        (0, A.jsx)(`span`, {
                          className: t(
                            `rounded-md px-2 py-0.5 font-semibold whitespace-nowrap`,
                            o.rejectsEqualProportions
                              ? `bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`
                              : `bg-[var(--bg-secondary)] text-token-text-secondary`,
                          ),
                          children: d,
                        }),
                      ],
                    }),
                    (0, A.jsx)(R, { analysis: o }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
B();
export {
  L as ChiSquareGoodnessOfFitCaption,
  I as ChiSquareGoodnessOfFitControls,
  z as ChiSquareGoodnessOfFitVisualization,
};
//# sourceMappingURL=visualization-28f7aa50073a.js.map
