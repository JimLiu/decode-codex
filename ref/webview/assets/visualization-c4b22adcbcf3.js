import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = (e, t, n) =>
      Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e ?? n))) : n),
      (_ = (e, t, n, r) => {
        let i = e - r;
        return {
          allocated: e,
          received: e - t,
          didNotReceive: t,
          discontinued: n,
          lost: r,
          followed: i,
          excludedFromAnalysis: 1,
          analyzed: i - 1,
        };
      }),
      (v = (e) => {
        let t = g(e.phase, 3, 3),
          n = g(e.lossScenario, 2, 0),
          r = [0, 4, 12][n] ?? 0,
          i = [0, 4, 2][n] ?? 0;
        return {
          phase: t,
          lossScenario: n,
          assessed: 120,
          ineligible: 12,
          declined: 8,
          excluded: 20,
          randomized: 100,
          intervention: _(52, 3, 4, r),
          control: _(48, 2, 3, i),
        };
      }));
  }))();
}
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      m(),
      y(),
      (b = r()),
      (x = d([
        { value: 0, label: `No loss` },
        { value: 1, label: `4 in each group` },
        { value: 2, label: `Intervention 12 vs 2` },
      ])),
      (S = ({ branchCount: e, color: t, label: n, side: r }) => {
        let i = e > 0 ? 44 + e * 4 : 0,
          a = r === `left` ? 160 - i : 160 + i;
        return (0, b.jsxs)(`div`, {
          className: `relative h-8 min-w-0`,
          children: [
            (0, b.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 320 32`,
              preserveAspectRatio: `none`,
              children: [
                (0, b.jsx)(h, {
                  from: { x: 160, y: 0 },
                  to: { x: 160, y: 32 },
                  variant: `roundedArrowAccent`,
                  color: t,
                  strokeWidth: 1.5,
                  vectorEffect: `non-scaling-stroke`,
                }),
                e > 0
                  ? (0, b.jsx)(h, {
                      from: { x: 160, y: 18 },
                      to: { x: a, y: 29 },
                      variant: `roundedArrowAccent`,
                      color: t,
                      strokeWidth: 1.5 + e / 8,
                      vectorEffect: `non-scaling-stroke`,
                    })
                  : null,
              ],
            }),
            e > 0
              ? (0, b.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `absolute top-0 text-xs font-semibold whitespace-nowrap ${r === `left` ? `left-0` : `right-0`}`,
                  style: { color: t },
                  children: n,
                })
              : null,
          ],
        });
      }),
      (C = ({ active: e, color: t, title: r, value: i, detail: a }) => {
        let o = n();
        return (0, b.jsxs)(`div`, {
          className: `min-w-0 rounded-lg border px-2 py-1 text-center`,
          style: {
            borderColor: e
              ? (t ?? `var(--learning-block-accent)`)
              : `var(--border-light)`,
            backgroundColor: e
              ? `var(--learning-block-accent-surface)`
              : `var(--bg-primary)`,
          },
          children: [
            (0, b.jsxs)(`div`, {
              className: `text-token-text-primary text-xs font-semibold whitespace-normal`,
              children: [
                r,
                ` `,
                (0, b.jsx)(`span`, {
                  style: { color: t ?? `var(--text-secondary)` },
                  children: o.formatNumber(i),
                }),
              ],
            }),
            a
              ? (0, b.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs whitespace-normal`,
                  children: a,
                })
              : null,
          ],
        });
      }),
      (w = (e) => {
        let t = n();
        return {
          allocationDetail: t.formatMessage(
            {
              id: `learningBlock.randomizedControlledTrialFlow.allocationDetail`,
              defaultMessage: `{received} received · {didNotReceive} did not receive`,
            },
            { received: e.received, didNotReceive: e.didNotReceive },
          ),
          followUpDetail: t.formatMessage(
            {
              id: `learningBlock.randomizedControlledTrialFlow.followUpDetail`,
              defaultMessage: `{discontinued} stopped treatment`,
            },
            { discontinued: e.discontinued },
          ),
        };
      }),
      (T = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = v(e),
          a = t === `thumbnail`,
          o = [
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.enrollment`,
              defaultMessage: `Enrollment`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.allocation`,
              defaultMessage: `Allocation`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.followUp`,
              defaultMessage: `Follow-up`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.analysis`,
              defaultMessage: `Analysis`,
            }),
          ],
          s = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.assessed`,
            defaultMessage: `Assessed`,
          }),
          c = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.excluded`,
            defaultMessage: `Excluded`,
          }),
          l = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.randomized`,
            defaultMessage: `Randomized`,
          }),
          u = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.intervention`,
            defaultMessage: `Intervention`,
          }),
          d = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.control`,
            defaultMessage: `Control`,
          }),
          f = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.followed`,
            defaultMessage: `Followed`,
          }),
          p = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.analyzed`,
            defaultMessage: `Analyzed`,
          }),
          m = r.formatMessage(
            {
              id: `learningBlock.randomizedControlledTrialFlow.enrollmentDetail`,
              defaultMessage: `{ineligible} ineligible · {declined} declined`,
            },
            { ineligible: i.ineligible, declined: i.declined },
          ),
          g = r.formatMessage({
            id: `learningBlock.randomizedControlledTrialFlow.chance`,
            defaultMessage: `assigned by chance`,
          }),
          _ = r.formatMessage(
            {
              id: `learningBlock.randomizedControlledTrialFlow.visualAria.complete`,
              defaultMessage: `Randomized controlled trial flow, {phase} phase. {assessed} assessed; {excluded} excluded before randomization, including {ineligible} ineligible and {declined} who declined; {randomized} randomized. Intervention: {interventionAllocated} allocated, {interventionReceived} received, {interventionDidNotReceive} did not receive, {interventionDiscontinued} stopped treatment, {interventionLost} lost to follow-up, {interventionFollowed} followed, {interventionExcluded} not analyzed, and {interventionAnalyzed} analyzed. Control: {controlAllocated} allocated, {controlReceived} received, {controlDidNotReceive} did not receive, {controlDiscontinued} stopped treatment, {controlLost} lost to follow-up, {controlFollowed} followed, {controlExcluded} not analyzed, and {controlAnalyzed} analyzed. Both groups are compared for the same outcome in their assigned groups.`,
            },
            {
              phase: o[i.phase],
              assessed: i.assessed,
              excluded: i.excluded,
              ineligible: i.ineligible,
              declined: i.declined,
              randomized: i.randomized,
              interventionAllocated: i.intervention.allocated,
              interventionReceived: i.intervention.received,
              interventionDidNotReceive: i.intervention.didNotReceive,
              interventionDiscontinued: i.intervention.discontinued,
              interventionLost: i.intervention.lost,
              interventionFollowed: i.intervention.followed,
              interventionExcluded: i.intervention.excludedFromAnalysis,
              interventionAnalyzed: i.intervention.analyzed,
              controlAllocated: i.control.allocated,
              controlReceived: i.control.received,
              controlDidNotReceive: i.control.didNotReceive,
              controlDiscontinued: i.control.discontinued,
              controlLost: i.control.lost,
              controlFollowed: i.control.followed,
              controlExcluded: i.control.excludedFromAnalysis,
              controlAnalyzed: i.control.analyzed,
            },
          ),
          y = `var(--learning-block-color-primary)`,
          x = `var(--learning-block-color-companion)`,
          T = w(i.intervention),
          E = w(i.control),
          D = (e) =>
            r.formatMessage(
              {
                id: `learningBlock.randomizedControlledTrialFlow.lostBranch`,
                defaultMessage: `{count} lost`,
              },
              { count: e },
            ),
          O = (e) =>
            r.formatMessage(
              {
                id: `learningBlock.randomizedControlledTrialFlow.notAnalyzedBranch`,
                defaultMessage: `{count} not analyzed`,
              },
              { count: e },
            );
        return a
          ? (0, b.jsxs)(`div`, {
              role: `img`,
              "aria-label": _,
              className: `text-token-text-primary mx-auto w-full max-w-[300px] px-2 py-2`,
              children: [
                (0, b.jsx)(`div`, {
                  className: `border-token-border-light text-token-text-primary rounded-md border px-1 py-1 text-center text-xs font-semibold`,
                  children: r.formatNumber(i.randomized),
                }),
                (0, b.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `block h-4 w-full`,
                  viewBox: `0 0 200 16`,
                  children: [
                    (0, b.jsx)(h, {
                      from: { x: 100, y: 0 },
                      to: { x: 50, y: 14 },
                      variant: `roundedArrowAccent`,
                      color: y,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(h, {
                      from: { x: 100, y: 0 },
                      to: { x: 150, y: 14 },
                      variant: `roundedArrowAccent`,
                      color: x,
                      strokeWidth: 2,
                    }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `grid min-w-0 grid-cols-2 gap-1`,
                  children: [
                    (0, b.jsx)(`div`, {
                      className: `rounded-md border px-1 py-1 text-center text-xs font-semibold`,
                      style: { borderColor: y, color: y },
                      children: r.formatNumber(i.intervention.allocated),
                    }),
                    (0, b.jsx)(`div`, {
                      className: `rounded-md border px-1 py-1 text-center text-xs font-semibold`,
                      style: { borderColor: x, color: x },
                      children: r.formatNumber(i.control.allocated),
                    }),
                  ],
                }),
              ],
            })
          : (0, b.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `flex w-full min-w-0 items-center justify-center px-6 pb-6 sm:pb-3`,
              children: (0, b.jsxs)(`div`, {
                role: `img`,
                "aria-label": _,
                className: `text-token-text-primary mx-auto w-full max-w-[720px]`,
                children: [
                  (0, b.jsx)(C, {
                    active: i.phase === 0,
                    title: s,
                    value: i.assessed,
                  }),
                  (0, b.jsxs)(`div`, {
                    className: `relative flex min-h-10 items-start justify-end py-1`,
                    children: [
                      (0, b.jsxs)(`svg`, {
                        "aria-hidden": !0,
                        className: `absolute inset-0 h-full w-full`,
                        viewBox: `0 0 700 40`,
                        preserveAspectRatio: `none`,
                        children: [
                          (0, b.jsx)(h, {
                            from: { x: 350, y: 0 },
                            to: { x: 350, y: 40 },
                            variant: `roundedArrowAccent`,
                            color: `var(--text-tertiary)`,
                            strokeWidth: 1.5,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                          (0, b.jsx)(h, {
                            from: { x: 350, y: 10 },
                            to: { x: 408, y: 20 },
                            variant: `roundedArrowAccent`,
                            color: `var(--text-tertiary)`,
                            strokeWidth: 1.5,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                        ],
                      }),
                      (0, b.jsx)(`div`, {
                        className: `relative w-[40%] min-w-0`,
                        children: (0, b.jsx)(C, {
                          active: i.phase === 0,
                          title: c,
                          value: i.excluded,
                          detail: i.phase === 0 ? m : void 0,
                        }),
                      }),
                    ],
                  }),
                  (0, b.jsx)(C, {
                    active: i.phase === 1,
                    title: l,
                    value: i.randomized,
                    detail: i.phase === 1 ? g : void 0,
                  }),
                  (0, b.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `block h-4 w-full`,
                    viewBox: `0 0 400 16`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, b.jsx)(h, {
                        from: { x: 200, y: 0 },
                        to: { x: 100, y: 15 },
                        variant: `roundedArrowAccent`,
                        color: y,
                        strokeWidth: 1.8,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, b.jsx)(h, {
                        from: { x: 200, y: 0 },
                        to: { x: 300, y: 15 },
                        variant: `roundedArrowAccent`,
                        color: x,
                        strokeWidth: 1.8,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                    ],
                  }),
                  (0, b.jsxs)(`div`, {
                    className: `grid min-w-0 grid-cols-2 gap-x-2 sm:gap-x-12`,
                    children: [
                      (0, b.jsx)(C, {
                        active: i.phase === 1,
                        color: y,
                        title: u,
                        value: i.intervention.allocated,
                        detail: i.phase === 1 ? T.allocationDetail : void 0,
                      }),
                      (0, b.jsx)(C, {
                        active: i.phase === 1,
                        color: x,
                        title: d,
                        value: i.control.allocated,
                        detail: i.phase === 1 ? E.allocationDetail : void 0,
                      }),
                      (0, b.jsx)(S, {
                        branchCount: i.phase >= 2 ? i.intervention.lost : 0,
                        color: y,
                        label: D(i.intervention.lost),
                        side: `left`,
                      }),
                      (0, b.jsx)(S, {
                        branchCount: i.phase >= 2 ? i.control.lost : 0,
                        color: x,
                        label: D(i.control.lost),
                        side: `right`,
                      }),
                      (0, b.jsx)(C, {
                        active: i.phase === 2,
                        color: y,
                        title: f,
                        value: i.intervention.followed,
                        detail: i.phase === 2 ? T.followUpDetail : void 0,
                      }),
                      (0, b.jsx)(C, {
                        active: i.phase === 2,
                        color: x,
                        title: f,
                        value: i.control.followed,
                        detail: i.phase === 2 ? E.followUpDetail : void 0,
                      }),
                      (0, b.jsx)(S, {
                        branchCount:
                          i.phase === 3
                            ? i.intervention.excludedFromAnalysis
                            : 0,
                        color: y,
                        label: O(i.intervention.excludedFromAnalysis),
                        side: `left`,
                      }),
                      (0, b.jsx)(S, {
                        branchCount:
                          i.phase === 3 ? i.control.excludedFromAnalysis : 0,
                        color: x,
                        label: O(i.control.excludedFromAnalysis),
                        side: `right`,
                      }),
                      (0, b.jsx)(C, {
                        active: i.phase === 3,
                        color: y,
                        title: p,
                        value: i.intervention.analyzed,
                      }),
                      (0, b.jsx)(C, {
                        active: i.phase === 3,
                        color: x,
                        title: p,
                        value: i.control.analyzed,
                      }),
                    ],
                  }),
                  i.phase === 3
                    ? (0, b.jsx)(`div`, {
                        className: `text-token-text-secondary pt-1 text-center text-xs font-semibold whitespace-normal`,
                        children: r.formatMessage({
                          id: `learningBlock.randomizedControlledTrialFlow.compare`,
                          defaultMessage: `Compare the same outcome`,
                        }),
                      })
                    : null,
                ],
              }),
            });
      }),
      (E = ({ values: e, setValues: t }) => {
        let r = n(),
          a = v(e),
          o = [
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.phaseOption.enrollment`,
              defaultMessage: `Enrollment`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.phaseOption.allocation`,
              defaultMessage: `Allocation`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.phaseOption.followUp`,
              defaultMessage: `Follow-up`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.phaseOption.analysis`,
              defaultMessage: `Analysis`,
            }),
          ],
          s = x.map((e, t) => ({
            ...e,
            label:
              [
                r.formatMessage({
                  id: `learningBlock.randomizedControlledTrialFlow.lossOption.none`,
                  defaultMessage: `No loss`,
                }),
                r.formatMessage({
                  id: `learningBlock.randomizedControlledTrialFlow.lossOption.each`,
                  defaultMessage: `4 in each group`,
                }),
                r.formatMessage({
                  id: `learningBlock.randomizedControlledTrialFlow.lossOption.unequal`,
                  defaultMessage: `Intervention 12 vs 2`,
                }),
              ][t] ?? e.label,
          }));
        return (0, b.jsx)(c, {
          children: (0, b.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: a.phase,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.randomizedControlledTrialFlow.phaseAria`,
                  defaultMessage: `Trial phase`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.randomizedControlledTrialFlow.phaseValue`,
                    defaultMessage: `{phase}, step {step} of {total}`,
                  },
                  { phase: o[a.phase], step: a.phase + 1, total: o.length },
                ),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, phase: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: a.lossScenario,
                options: s,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.randomizedControlledTrialFlow.lossAria`,
                  defaultMessage: `Follow-up loss scenario`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, lossScenario: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = n(),
          r = v(e),
          i = [
            t.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.captionTitle.enrollment`,
              defaultMessage: `Eligibility`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.captionTitle.allocation`,
              defaultMessage: `Random allocation`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.captionTitle.followUp`,
              defaultMessage: `Outcome follow-up`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedControlledTrialFlow.captionTitle.analysis`,
              defaultMessage: `Assigned-group comparison`,
            }),
          ][r.phase],
          a =
            r.phase === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.randomizedControlledTrialFlow.caption.enrollment.compact`,
                    defaultMessage: `{randomized} of {assessed} enter the trial; {excluded} are excluded before randomization.`,
                  },
                  {
                    assessed: r.assessed,
                    excluded: r.excluded,
                    randomized: r.randomized,
                  },
                )
              : r.phase === 1
                ? t.formatMessage(
                    {
                      id: `learningBlock.randomizedControlledTrialFlow.caption.allocation.compact`,
                      defaultMessage: `Chance assigns {intervention} to intervention and {control} to control; group sizes need not match.`,
                    },
                    {
                      intervention: r.intervention.allocated,
                      control: r.control.allocated,
                    },
                  )
                : r.phase === 2
                  ? r.lossScenario === 2
                    ? t.formatMessage(
                        {
                          id: `learningBlock.randomizedControlledTrialFlow.caption.followUp.unequal`,
                          defaultMessage: `{interventionLost} intervention and {controlLost} control outcomes are lost; unequal retention can weaken comparability.`,
                        },
                        {
                          interventionLost: r.intervention.lost,
                          controlLost: r.control.lost,
                        },
                      )
                    : t.formatMessage(
                        {
                          id: `learningBlock.randomizedControlledTrialFlow.caption.followUp.balanced`,
                          defaultMessage: `{interventionLost} intervention and {controlLost} control outcomes are lost; stopping treatment does not end follow-up.`,
                        },
                        {
                          interventionLost: r.intervention.lost,
                          controlLost: r.control.lost,
                        },
                      )
                  : r.lossScenario === 2
                    ? t.formatMessage(
                        {
                          id: `learningBlock.randomizedControlledTrialFlow.caption.analysis.unequal`,
                          defaultMessage: `Compare {intervention} intervention with {control} control in their assigned groups; unequal retention can weaken the comparison.`,
                        },
                        {
                          intervention: r.intervention.analyzed,
                          control: r.control.analyzed,
                        },
                      )
                    : t.formatMessage(
                        {
                          id: `learningBlock.randomizedControlledTrialFlow.caption.analysis.balanced`,
                          defaultMessage: `Compare {intervention} intervention with {control} control in their assigned groups; missing outcomes reduce information.`,
                        },
                        {
                          intervention: r.intervention.analyzed,
                          control: r.control.analyzed,
                        },
                      );
        return (0, b.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(s, { variant: `title`, children: i }),
            (0, b.jsx)(s, { children: a }),
          ],
        });
      }));
  }))();
}
O();
export { D as Caption, E as Controls, T as Visualization };
//# sourceMappingURL=visualization-c4b22adcbcf3.js.map
