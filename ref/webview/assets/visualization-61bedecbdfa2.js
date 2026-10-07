import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { n as h, r as g, t as _ } from "./button-a9047f567576.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { a as b, i as x, t as S } from "./model-3df69373af20.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      g(),
      s(),
      d(),
      p(),
      v(),
      b(),
      (C = i()),
      (w = f([
        { value: 0, label: `Matched units` },
        { value: 1, label: `Same unit` },
      ])),
      (T = f([
        { value: 0, label: `Close pairs` },
        { value: 1, label: `Poor pairs` },
      ])),
      (E = `minmax(56px,1.15fr) minmax(10px,0.18fr) minmax(42px,0.85fr) minmax(10px,0.18fr) minmax(80px,1.45fr) minmax(10px,0.18fr) minmax(32px,0.62fr)`),
      (D = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (O = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          signDisplay: `exceptZero`,
          useGrouping: !1,
        })),
      (k = ({ compact: e = !1 }) =>
        (0, C.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: e ? `h-4 w-2 shrink-0` : `h-5 w-full`,
          viewBox: `0 0 20 20`,
          children: (0, C.jsx)(y, {
            anchor: { x: 1, y: 10 },
            toward: { x: 20, y: 10 },
            size: 1,
            maxLength: 18,
            minLength: 18,
            strokeWidth: 1.5,
            color: `var(--text-tertiary)`,
          }),
        })),
      (A = ({ height: e }) =>
        (0, C.jsxs)(`span`, {
          className: `flex w-3 flex-col items-center justify-end gap-px`,
          children: [
            (0, C.jsx)(`span`, {
              className: `bg-token-text-secondary block h-2 w-2 rounded-full`,
            }),
            (0, C.jsx)(`span`, {
              className: `bg-token-text-secondary block w-2 rounded-sm`,
              style: { height: e },
            }),
          ],
        })),
      (j = ({ label: e, value: t }) =>
        (0, C.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center justify-center gap-0.5 rounded-md px-1 py-1 text-xs font-semibold`,
          style: {
            backgroundColor:
              e === `A`
                ? `var(--learning-block-accent-surface)`
                : `var(--bg-secondary)`,
            color:
              e === `A`
                ? `var(--learning-block-color-primary)`
                : `var(--learning-block-color-companion)`,
          },
          children: [
            (0, C.jsx)(`span`, { children: e }),
            t ? (0, C.jsx)(`span`, { children: t }) : null,
          ],
        })),
      (M = ({ lane: e, index: t, selfPaired: n }) => {
        let i = r(),
          a = 8 + t * 2,
          o = Math.min(12, Math.abs(e.secondBaseline - e.firstBaseline)),
          s = Math.max(4, a - o / 2),
          c = Math.min(20, a + o / 2);
        return (0, C.jsxs)(`div`, {
          className: `grid min-w-0 items-center gap-x-1`,
          style: { gridTemplateColumns: E },
          children: [
            (0, C.jsxs)(`div`, {
              className: `bg-token-bg-secondary flex h-8 min-w-0 items-center justify-between gap-1 rounded-md px-1.5`,
              children: [
                (0, C.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: n
                    ? i.formatMessage(
                        {
                          id: `learningBlock.matchedPairsDesign.unitLabel`,
                          defaultMessage: `U{number}`,
                        },
                        { number: i.formatNumber(t + 1) },
                      )
                    : i.formatMessage(
                        {
                          id: `learningBlock.matchedPairsDesign.pairLabel`,
                          defaultMessage: `P{number}`,
                        },
                        { number: i.formatNumber(t + 1) },
                      ),
                }),
                (0, C.jsxs)(`span`, {
                  className: `flex h-7 shrink-0 items-end gap-0.5`,
                  children: [
                    (0, C.jsx)(A, { height: n ? a : s }),
                    !n && (0, C.jsx)(A, { height: c }),
                  ],
                }),
              ],
            }),
            (0, C.jsx)(k, {}),
            (0, C.jsx)(`div`, {
              className: `border-token-border-light text-token-text-secondary flex h-8 min-w-0 items-center justify-center rounded-md border px-1 text-xs font-semibold`,
              children: n
                ? `${e.firstTreatment}→${e.secondTreatment}`
                : `${e.firstTreatment}/${e.secondTreatment}`,
            }),
            (0, C.jsx)(k, {}),
            (0, C.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-1`,
              children: [
                (0, C.jsx)(j, { label: `A`, value: D(i, e.responseA) }),
                (0, C.jsx)(j, { label: `B`, value: D(i, e.responseB) }),
              ],
            }),
            (0, C.jsx)(k, {}),
            (0, C.jsx)(`div`, {
              className: `text-token-text-primary text-center text-xs font-semibold`,
              children: O(i, e.difference),
            }),
          ],
        });
      }),
      (N = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = i.lanes[0],
          o = i.variant === `self-paired`;
        if (!a) return null;
        let s = Math.max(4, Math.min(22, 12 + a.difference)),
          c = n.formatMessage(
            t(
              o
                ? {
                    id: `learningBlock.matchedPairsDesign.thumbnailSelfAria`,
                    defaultMessage: `One unit receives A and B with washout; its B minus A difference is {difference}`,
                  }
                : {
                    id: `learningBlock.matchedPairsDesign.thumbnailSeparateAria`,
                    defaultMessage: `One matched pair supplies A and B responses; its B minus A difference is {difference}`,
                  },
            ),
            { difference: O(n, a.difference) },
          );
        return (0, C.jsx)(`div`, {
          role: `img`,
          "aria-label": c,
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-1`,
          children: (0, C.jsxs)(`span`, {
            className: `flex items-center gap-1`,
            children: [
              (0, C.jsxs)(`span`, {
                className: `bg-token-bg-secondary flex h-8 items-end gap-0.5 rounded-md px-1 py-0.5`,
                children: [
                  (0, C.jsx)(A, { height: o ? 11 : 8 }),
                  !o && (0, C.jsx)(A, { height: 12 }),
                ],
              }),
              (0, C.jsx)(k, { compact: !0 }),
              (0, C.jsxs)(`span`, {
                className: `flex w-[22px] flex-col items-start gap-1`,
                children: [
                  (0, C.jsx)(`span`, {
                    className: `block h-2 rounded-sm`,
                    style: {
                      backgroundColor: `var(--learning-block-color-primary)`,
                      width: 12,
                    },
                  }),
                  (0, C.jsx)(`span`, {
                    className: `block h-2 rounded-sm`,
                    style: {
                      backgroundColor: `var(--learning-block-color-companion)`,
                      width: s,
                    },
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = x(e),
          o = a.variant === `self-paired`;
        if (n === `thumbnail`) return (0, C.jsx)(N, { values: e });
        let s = i.formatMessage(
            a.quality === `poor`
              ? t({
                  id: `learningBlock.matchedPairsDesign.wideSpreadAria`,
                  defaultMessage: `more variable`,
                })
              : t({
                  id: `learningBlock.matchedPairsDesign.narrowSpreadAria`,
                  defaultMessage: `tightly grouped`,
                }),
          ),
          c = i.formatMessage(
            t(
              o
                ? {
                    id: `learningBlock.matchedPairsDesign.selfVisualAria`,
                    defaultMessage: `{countCount, plural, one {{count} unit} other {{count} units}} each receive A and B in balanced randomized order with washout. Their average B minus A difference is {mean}; the treatment effect is {effect}.`,
                  }
                : {
                    id: `learningBlock.matchedPairsDesign.separateVisualAria`,
                    defaultMessage: `{countCount, plural, one {{count} pair} other {{count} pairs}} of similar units receive A and B within each pair. Their B minus A differences are {spread}; the average is {mean} and the treatment effect is {effect}.`,
                  },
            ),
            {
              count: i.formatNumber(a.lanes.length),
              countCount: a.lanes.length,
              effect: O(i, a.effect),
              mean: O(i, a.meanDifference),
              spread: s,
            },
          );
        return (0, C.jsxs)(`div`, {
          role: `img`,
          "aria-label": c,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[760px] flex-col gap-2 px-6 pb-6`,
          children: [
            (0, C.jsxs)(`div`, {
              className: `text-token-text-secondary grid items-center gap-x-1 text-center text-xs leading-4 font-semibold`,
              style: { gridTemplateColumns: E },
              children: [
                (0, C.jsx)(`span`, {
                  className: `min-w-0 break-words whitespace-normal`,
                  children: o
                    ? i.formatMessage({
                        id: `learningBlock.matchedPairsDesign.unitsHeader`,
                        defaultMessage: `Units`,
                      })
                    : i.formatMessage({
                        id: `learningBlock.matchedPairsDesign.baselineHeader`,
                        defaultMessage: `Baseline`,
                      }),
                }),
                (0, C.jsx)(`span`, {}),
                (0, C.jsx)(`span`, {
                  className: `min-w-0 break-words whitespace-normal`,
                  children: o
                    ? i.formatMessage({
                        id: `learningBlock.matchedPairsDesign.orderHeader`,
                        defaultMessage: `Order`,
                      })
                    : i.formatMessage({
                        id: `learningBlock.matchedPairsDesign.assignHeader`,
                        defaultMessage: `Assign`,
                      }),
                }),
                (0, C.jsx)(`span`, {}),
                (0, C.jsx)(`span`, {
                  className: `min-w-0 break-words whitespace-normal`,
                  children: i.formatMessage({
                    id: `learningBlock.matchedPairsDesign.responsesHeader`,
                    defaultMessage: `Responses`,
                  }),
                }),
                (0, C.jsx)(`span`, {}),
                (0, C.jsx)(`span`, { children: `B−A` }),
              ],
            }),
            (0, C.jsx)(`div`, {
              className: `flex flex-col gap-1.5`,
              children: a.lanes.map((e, t) =>
                (0, C.jsx)(M, { lane: e, index: t, selfPaired: o }, t),
              ),
            }),
            o
              ? (0, C.jsx)(`span`, {
                  className: `text-token-text-tertiary text-center text-xs`,
                  children: i.formatMessage({
                    id: `learningBlock.matchedPairsDesign.washout`,
                    defaultMessage: `A/B orders include washout`,
                  }),
                })
              : null,
            (0, C.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-0.5 text-xs font-semibold`,
              children: [
                (0, C.jsx)(`span`, {
                  className: `bg-token-bg-secondary text-token-text-primary rounded-full px-2.5 py-1`,
                  children: i.formatMessage(
                    {
                      id: `learningBlock.matchedPairsDesign.meanDifference`,
                      defaultMessage: `Mean B−A: {mean}`,
                    },
                    { mean: O(i, a.meanDifference) },
                  ),
                }),
                (0, C.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: i.formatMessage(
                    {
                      id: `learningBlock.matchedPairsDesign.effectReference`,
                      defaultMessage: `Effect: {effect}`,
                    },
                    { effect: O(i, a.effect) },
                  ),
                }),
              ],
            }),
          ],
        });
      }),
      (F = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          o = i.variant === `self-paired`,
          s = w.map((e, t) => ({
            ...e,
            label:
              t === 0
                ? n.formatMessage({
                    id: `learningBlock.matchedPairsDesign.separateOption`,
                    defaultMessage: `Matched units`,
                  })
                : n.formatMessage({
                    id: `learningBlock.matchedPairsDesign.selfOption`,
                    defaultMessage: `Same unit`,
                  }),
          })),
          c = T.map((e, t) => ({
            ...e,
            label:
              t === 0
                ? n.formatMessage({
                    id: `learningBlock.matchedPairsDesign.closeOption`,
                    defaultMessage: `Close pairs`,
                  })
                : n.formatMessage({
                    id: `learningBlock.matchedPairsDesign.poorOption`,
                    defaultMessage: `Poor pairs`,
                  }),
          })),
          u = [
            {
              min: 0,
              max: 1,
              step: 1,
              value: +!!o,
              variable: n.formatMessage({
                id: `learningBlock.matchedPairsDesign.variantControl`,
                defaultMessage: `Design`,
              }),
              options: s,
              optionLabelFormat: `text`,
              ariaLabel: n.formatMessage({
                id: `learningBlock.matchedPairsDesign.variantAria`,
                defaultMessage: `Choose matched-pairs design variant`,
              }),
              onChange: (e) =>
                t(
                  (t) => ({
                    ...t,
                    design_variant: e === 1 ? `self-paired` : `separate-units`,
                  }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                ),
            },
            ...(o
              ? []
              : [
                  {
                    min: 0,
                    max: 1,
                    step: 1,
                    value: +(i.quality === `poor`),
                    variable: n.formatMessage({
                      id: `learningBlock.matchedPairsDesign.qualityControl`,
                      defaultMessage: `Matching`,
                    }),
                    options: c,
                    optionLabelFormat: `text`,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.matchedPairsDesign.qualityAria`,
                      defaultMessage: `Choose within-pair matching quality`,
                    }),
                    onChange: (e) =>
                      t(
                        (t) => ({
                          ...t,
                          matchingQuality: e === 1 ? `poor` : `close`,
                        }),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ]),
          ];
        return (0, C.jsxs)(l, {
          children: [
            (0, C.jsx)(m, { inputs: u }),
            (0, C.jsx)(h, {
              children: (0, C.jsx)(_, {
                onClick: () =>
                  t((e) => {
                    let t = x(e),
                      n = (
                        t.variant === `self-paired`
                          ? S
                          : Array.from({ length: 16 }, (e, t) => t)
                      ).filter((e) => e !== t.assignment),
                      r = n[Math.floor(Math.random() * n.length)];
                    return { ...e, assignment: r ?? t.assignment };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: n.formatMessage({
                  id: `learningBlock.matchedPairsDesign.randomize`,
                  defaultMessage: `Randomize`,
                }),
              }),
            }),
          ],
        });
      }),
      (I = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = i.variant === `self-paired`,
          o = n.formatMessage(
            a
              ? t({
                  id: `learningBlock.matchedPairsDesign.selfCaption`,
                  defaultMessage: `Each unit gets A and B; balanced order + washout avoid order bias`,
                })
              : i.quality === `poor`
                ? t({
                    id: `learningBlock.matchedPairsDesign.poorCaption`,
                    defaultMessage: `Poor pairs make B−A differences vary; the mean {mean} can miss the {effect} effect`,
                  })
                : t({
                    id: `learningBlock.matchedPairsDesign.closeCaption`,
                    defaultMessage: `Close pairs keep B−A differences tight; the mean {mean} stays near the {effect} effect`,
                  }),
            { effect: O(n, i.effect), mean: O(n, i.meanDifference) },
          );
        return (0, C.jsx)(u, { children: (0, C.jsx)(c, { children: o }) });
      }));
  }))();
}
L();
export { I as Caption, F as Controls, P as Visualization };
//# sourceMappingURL=visualization-61bedecbdfa2.js.map
