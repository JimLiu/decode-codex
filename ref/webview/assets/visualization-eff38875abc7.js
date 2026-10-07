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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  i as g,
  n as _,
  o as v,
  t as y,
} from "./model-d9cf6b8411c6.js";
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      g(),
      h(),
      (b = o()),
      (x = v.parameters.target),
      (S = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (C = (e, t, n) => {
        if (t.comparison === `empty`)
          return e.formatMessage({
            id: `learningBlock.binarySearch.emptyHeading`,
            defaultMessage: `Bounds crossed`,
          });
        let r = y[t.mid ?? 0];
        return t.comparison === `equal`
          ? e.formatMessage(
              {
                id: `learningBlock.binarySearch.equalHeading`,
                defaultMessage: `{target} = {midValue}`,
              },
              { midValue: S(e, r), target: S(e, n) },
            )
          : t.comparison === `less`
            ? e.formatMessage(
                {
                  id: `learningBlock.binarySearch.lessHeading`,
                  defaultMessage: `{target} < {midValue}`,
                },
                { midValue: S(e, r), target: S(e, n) },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.binarySearch.greaterHeading`,
                  defaultMessage: `{target} > {midValue}`,
                },
                { midValue: S(e, r), target: S(e, n) },
              );
      }),
      (w = (e, t, n) => {
        let r = [];
        return (
          t.low === n &&
            r.push(
              e.formatMessage({
                id: `learningBlock.binarySearch.lowMarker`,
                defaultMessage: `L`,
              }),
            ),
          t.mid === n &&
            r.push(
              e.formatMessage({
                id: `learningBlock.binarySearch.midpointMarker`,
                defaultMessage: `M`,
              }),
            ),
          t.high === n &&
            r.push(
              e.formatMessage({
                id: `learningBlock.binarySearch.highMarker`,
                defaultMessage: `H`,
              }),
            ),
          r.join(`·`)
        );
      }),
      (T = (e, t) =>
        t.comparison === `empty`
          ? e.formatMessage({
              id: `learningBlock.binarySearch.emptyVisualHeading`,
              defaultMessage: `No midpoint remains`,
            })
          : t.comparison === `equal`
            ? e.formatMessage({
                id: `learningBlock.binarySearch.equalVisualHeading`,
                defaultMessage: `Midpoint matches`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.binarySearch.compareVisualHeading`,
                  defaultMessage: `Midpoint {midValue}`,
                },
                { midValue: S(e, y[t.mid ?? 0]) },
              )),
      (E = ({ values: e, presentationMode: r }) => {
        let a = i(),
          o = _(e),
          { frame: s, nextInterval: c } = o,
          l = C(a, s, o.values.target),
          u = T(a, s),
          d =
            s.mid === null
              ? a.formatMessage({
                  id: `learningBlock.binarySearch.noMidpoint`,
                  defaultMessage: `none`,
                })
              : S(a, y[s.mid]),
          f =
            s.comparison === `empty`
              ? a.formatMessage(
                  {
                    id: `learningBlock.binarySearch.crossedBounds`,
                    defaultMessage: `Low {low} > high {high}`,
                  },
                  { high: S(a, s.high), low: S(a, s.low) },
                )
              : a.formatMessage(
                  {
                    id: `learningBlock.binarySearch.currentInterval`,
                    defaultMessage: `Indices {low}–{high} · {count, plural, one {# candidate} other {# candidates}}`,
                  },
                  {
                    count: s.candidateCount,
                    high: S(a, s.high),
                    low: S(a, s.low),
                  },
                ),
          p = a.formatMessage(
            {
              id: `learningBlock.binarySearch.visualizationAria`,
              defaultMessage: `Binary search for {target}. {heading}. {interval}. Midpoint {mid}. {trace}.`,
            },
            {
              heading: l,
              interval: f,
              mid: d,
              target: S(a, o.values.target),
              trace: a.formatMessage(
                {
                  id: `learningBlock.binarySearch.candidateTraceAria`,
                  defaultMessage: `Candidate counts {trace}`,
                },
                { trace: o.candidateHistory.map((e) => S(a, e)).join(` → `) },
              ),
            },
          );
        if (r === `thumbnail`) {
          let e = Array.from({ length: 5 }, (e, t) => {
            let n = t * 2,
              r = n + 1,
              i = s.mid !== null && s.mid >= n && s.mid <= r;
            return {
              containsCandidate: s.low <= r && s.high >= n && s.low <= s.high,
              containsMidpoint: i,
              newlyDiscarded:
                s.discardedLow !== null &&
                s.discardedHigh !== null &&
                s.discardedLow <= r &&
                s.discardedHigh >= n,
              start: n,
            };
          });
          return (0, b.jsx)(`div`, {
            "aria-label": p,
            className: `flex h-full w-full items-center justify-center px-2 py-2`,
            role: `img`,
            children: (0, b.jsx)(`div`, {
              className: `grid w-full grid-cols-5 gap-0.5`,
              "aria-hidden": `true`,
              children: e.map((e) =>
                (0, b.jsx)(
                  `span`,
                  {
                    className: t(
                      `relative flex h-10 items-center justify-center rounded-sm border`,
                      e.containsMidpoint &&
                        `border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                      e.newlyDiscarded &&
                        !e.containsMidpoint &&
                        `border-dashed border-token-border-heavy bg-token-bg-secondary`,
                      !e.newlyDiscarded &&
                        !e.containsMidpoint &&
                        e.containsCandidate &&
                        `border-[var(--learning-block-color-primary)]`,
                      !e.newlyDiscarded &&
                        !e.containsMidpoint &&
                        !e.containsCandidate &&
                        `border-token-border-default bg-token-bg-secondary`,
                    ),
                    children: e.containsMidpoint
                      ? (0, b.jsx)(`span`, {
                          className: `h-2 w-2 rounded-full bg-[var(--learning-block-accent)]`,
                        })
                      : null,
                  },
                  e.start,
                ),
              ),
            }),
          });
        }
        return (0, b.jsx)(`div`, {
          "aria-label": p,
          className: t(
            `min-w-0 overflow-hidden`,
            `text-token-text-primary flex h-[220px] w-full flex-col justify-start px-6 pt-3 pb-2 sm:h-[238px] sm:pt-4 sm:pb-3`,
          ),
          role: `img`,
          children: (0, b.jsxs)(`div`, {
            className: `mx-auto flex w-full flex-col gap-2 sm:gap-3`,
            children: [
              (0, b.jsxs)(`div`, {
                className: `flex min-h-9 items-start justify-between gap-3`,
                children: [
                  (0, b.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-0.5`,
                    children: [
                      (0, b.jsx)(`span`, {
                        className: `text-xs font-semibold sm:text-lg`,
                        children: (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.targetLabel`,
                          defaultMessage: `Target {target}`,
                          values: { target: S(a, o.values.target) },
                        }),
                      }),
                      (0, b.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: f,
                      }),
                    ],
                  }),
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary max-w-[11rem] text-right text-xs font-semibold sm:max-w-none`,
                    children: u,
                  }),
                ],
              }),
              (0, b.jsxs)(`div`, {
                className: `text-token-text-secondary flex items-center justify-between gap-2 text-xs font-semibold`,
                children: [
                  (0, b.jsx)(`span`, {
                    children: (0, b.jsx)(n, {
                      id: `learningBlock.binarySearch.markerLegend`,
                      defaultMessage: `L low · M mid · H high`,
                    }),
                  }),
                  (0, b.jsxs)(`span`, {
                    className: `flex shrink-0 gap-x-1`,
                    children: [
                      (0, b.jsx)(`span`, {
                        children: (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.valuesRowLegend`,
                          defaultMessage: `Values ↑`,
                        }),
                      }),
                      (0, b.jsx)(`span`, {
                        "aria-hidden": `true`,
                        children: `·`,
                      }),
                      (0, b.jsx)(`span`, {
                        children: (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.indicesRowLegend`,
                          defaultMessage: `Indices ↓`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, b.jsx)(`div`, {
                className: `grid grid-cols-10 gap-px sm:gap-1`,
                style: { gridTemplateColumns: `repeat(10, minmax(0, 1fr))` },
                children: y.map((e, n) => {
                  let r = n < s.low || n > s.high,
                    i =
                      s.discardedLow !== null &&
                      s.discardedHigh !== null &&
                      n >= s.discardedLow &&
                      n <= s.discardedHigh,
                    o = s.mid === n,
                    c = o && s.comparison === `equal`;
                  return (0, b.jsxs)(
                    `div`,
                    {
                      className: `flex min-w-0 flex-col items-center gap-0.5`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: t(
                            `text-token-text-secondary flex h-4 w-full items-center justify-center text-xs font-semibold whitespace-nowrap`,
                            o && `text-[var(--learning-block-accent)]`,
                          ),
                          children: w(a, s, n),
                        }),
                        (0, b.jsx)(`div`, {
                          className: t(
                            `flex h-12 w-full items-center justify-center rounded-md border text-xs font-semibold transition-colors sm:h-14`,
                            c &&
                              `border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`,
                            o &&
                              !c &&
                              `border-2 border-dashed border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`,
                            !o &&
                              i &&
                              `border-dashed border-token-border-heavy bg-token-bg-secondary text-token-text-secondary`,
                            !o &&
                              r &&
                              `border-token-border-default bg-token-bg-secondary text-token-text-secondary`,
                            !o &&
                              !i &&
                              !r &&
                              `border-[var(--learning-block-color-primary)] text-token-text-primary`,
                          ),
                          children: S(a, e),
                        }),
                        (0, b.jsx)(`span`, {
                          className: `text-token-text-tertiary text-xs`,
                          children: S(a, n),
                        }),
                      ],
                    },
                    e,
                  );
                }),
              }),
              (0, b.jsxs)(`div`, {
                className: `flex min-h-5 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs`,
                children: [
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: c
                      ? (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.nextInterval`,
                          defaultMessage: `Next: {low}–{high}`,
                          values: { high: S(a, c.high), low: S(a, c.low) },
                        })
                      : s.comparison === `equal`
                        ? (0, b.jsx)(n, {
                            id: `learningBlock.binarySearch.matchIndex`,
                            defaultMessage: `Match: index {index}`,
                            values: { index: S(a, s.mid ?? 0) },
                          })
                        : (0, b.jsx)(n, {
                            id: `learningBlock.binarySearch.emptyInterval`,
                            defaultMessage: `No candidates`,
                          }),
                  }),
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: (0, b.jsx)(n, {
                      id: `learningBlock.binarySearch.candidateTrace`,
                      defaultMessage: `Candidates {trace}`,
                      values: {
                        trace: o.candidateHistory
                          .map((e) => S(a, e))
                          .join(` → `),
                      },
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (D = ({ values: e, setValues: t }) => {
        let r = i(),
          a = _(e),
          o = C(r, a.frame, a.values.target);
        return (0, b.jsx)(d, {
          screenReaderContent: (0, b.jsx)(n, {
            id: `learningBlock.binarySearch.controlsDescription`,
            defaultMessage: `Choose a target, then move through each midpoint comparison and the terminal result. Changing the target restarts the search.`,
          }),
          children: (0, b.jsx)(m, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.binarySearch.targetControl`,
                  defaultMessage: `Target value; type an exact value or use the slider`,
                }),
                min: x.min,
                max: x.max,
                step: 1,
                value: a.values.target,
                formatValueForInput: (e) => S(r, e),
                variable: r.formatMessage({
                  id: `learningBlock.binarySearch.targetVariable`,
                  defaultMessage: `Target`,
                }),
                variableFormat: `text`,
                onChange: (e) => {
                  t(
                    { target: Math.round(e), step: 0 },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.binarySearch.stepControl`,
                  defaultMessage: `Search step`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.binarySearch.stepValue`,
                    defaultMessage: `Step {step} of {total}: {state}`,
                  },
                  { state: o, step: a.values.step + 1, total: a.maxStep + 1 },
                ),
                min: 1,
                max: a.maxStep + 1,
                step: 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: a.values.step + 1,
                onChange: (e) => {
                  t(
                    { ...a.values, step: Math.round(e) - 1 },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let t = i(),
          r = _(e),
          { frame: a } = r,
          o = r.values.step + 1;
        return (0, b.jsxs)(f, {
          reserveLines: 2,
          children: [
            (0, b.jsx)(u, {
              variant: `title`,
              children:
                a.comparison === `equal`
                  ? (0, b.jsx)(n, {
                      id: `learningBlock.binarySearch.foundTitle`,
                      defaultMessage: `Found at index {index}`,
                      values: { index: a.mid },
                    })
                  : a.comparison === `empty`
                    ? (0, b.jsx)(n, {
                        id: `learningBlock.binarySearch.absentTitle`,
                        defaultMessage: `Target is absent`,
                      })
                    : a.comparison === `less`
                      ? (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.keepLeftTitle`,
                          defaultMessage: `Keep the left half`,
                        })
                      : (0, b.jsx)(n, {
                          id: `learningBlock.binarySearch.keepRightTitle`,
                          defaultMessage: `Keep the right half`,
                        }),
            }),
            (0, b.jsx)(u, {
              children:
                a.comparison === `equal`
                  ? (0, b.jsx)(n, {
                      id: `learningBlock.binarySearch.foundSentence`,
                      defaultMessage: `{comparisons, plural, one {# comparison} other {# comparisons}}.`,
                      values: { comparisons: o },
                    })
                  : a.comparison === `empty`
                    ? (0, b.jsx)(n, {
                        id: `learningBlock.binarySearch.absentSentence`,
                        defaultMessage: `No value equals {target}.`,
                        values: { target: S(t, r.values.target) },
                      })
                    : (0, b.jsx)(n, {
                        id: `learningBlock.binarySearch.compareSentence`,
                        defaultMessage: `Indices {discardedLow}–{discardedHigh} excluded · {count, plural, one {# candidate remains} other {# candidates remain}}.`,
                        values: {
                          count: r.nextInterval?.candidateCount ?? 0,
                          discardedHigh: S(t, a.discardedHigh ?? 0),
                          discardedLow: S(t, a.discardedLow ?? 0),
                        },
                      }),
            }),
          ],
        });
      }));
  }))();
}
k();
export {
  O as BinarySearchCaption,
  D as BinarySearchControls,
  E as BinarySearchVisualization,
};
//# sourceMappingURL=visualization-eff38875abc7.js.map
