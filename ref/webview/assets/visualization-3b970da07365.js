import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, r as p, t as m } from "./button-a9047f567576.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import { n as _, t as v } from "./type-b2315d4b532d.js";
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (v(),
      (y = _.parameters.experimental_units),
      (b = _.parameters.treatment_effect),
      (x = (e, t, n) => Math.min(n, Math.max(t, e))),
      (S = (e, t) => (Number.isFinite(e) ? e : t)),
      (C = (e) => {
        let t = e >>> 0;
        return (
          (t = Math.imul(t ^ (t >>> 16), 2146121005)),
          (t = Math.imul(t ^ (t >>> 15), 2221713035)),
          (t ^ (t >>> 16)) >>> 0
        );
      }),
      (w = (e) => ({
        experimentalUnits: x(
          Math.round(S(e.experimental_units, y.defaultValue)),
          y.min,
          y.max,
        ),
        treatmentEffect: x(S(e.treatment_effect, b.defaultValue), b.min, b.max),
        stage: x(Math.round(S(e.stage, 3)), 0, 3),
        assignment: Math.max(0, Math.round(S(e.assignment, 0))),
      })),
      (T = (e) => {
        let t = w(e),
          n = Math.ceil(t.experimentalUnits / 2),
          r = Array.from({ length: t.experimentalUnits }, (e, n) => ({
            id: n,
            order: C(n + 1 + t.assignment * 2654435761),
          })).sort((e, t) => e.order - t.order),
          i = new Set(r.slice(0, n).map((e) => e.id)),
          a = Array.from({ length: t.experimentalUnits }, (e, n) => {
            let r = C(n + 913) % 3 == 0,
              a = 48 + (C(n + 71) % 13) * 1.5 + (r ? 9 : 0),
              o = i.has(n);
            return {
              id: n,
              baseline: a,
              highBaseline: r,
              treated: o,
              response: a + (o ? t.treatmentEffect : 0),
            };
          }),
          o = a.filter((e) => e.treated),
          s = a.filter((e) => !e.treated),
          c = (e, t) => e.reduce((e, n) => e + n[t], 0) / e.length,
          l = c(o, `response`),
          u = c(s, `response`);
        return {
          ...t,
          units: a,
          treatment: o,
          control: s,
          treatmentMean: l,
          controlMean: u,
          estimatedEffect: l - u,
          baselineImbalance: c(o, `baseline`) - c(s, `baseline`),
          treatmentHigh: o.filter((e) => e.highBaseline).length,
          controlHigh: s.filter((e) => e.highBaseline).length,
        };
      }),
      (E = (e) => {
        let t = Math.round(e * 10) / 10;
        return Object.is(t, -0) ? `0.0` : t.toFixed(1);
      }));
  }))();
}
var O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (a(),
      t(),
      o(),
      p(),
      u(),
      h(),
      D(),
      (O = r()),
      (k = ({ color: e }) =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 28 16`,
          className: `h-4 w-5 shrink-0 sm:w-10`,
          children: (0, O.jsx)(g, {
            anchor: { x: 1, y: 8 },
            toward: { x: 27, y: 8 },
            size: 1,
            maxLength: 25,
            strokeWidth: 2,
            color: e,
          }),
        })),
      (A = ({ color: e, direction: t }) =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 24 18`,
          className: `h-4 w-5 shrink-0`,
          children: (0, O.jsx)(g, {
            anchor: { x: 12, y: 1 },
            toward: { x: t === `left` ? 1 : 23, y: 17 },
            size: 1,
            maxLength: 18,
            strokeWidth: 2,
            color: e,
          }),
        })),
      (j = ({ units: e, color: t }) =>
        (0, O.jsx)(`span`, {
          className: `grid w-20 shrink-0 grid-cols-8 justify-items-center gap-x-0.5 gap-y-1 sm:w-28 sm:grid-cols-8`,
          children: e.map((e) =>
            (0, O.jsx)(
              `span`,
              {
                className: `relative block size-2.5 rounded-full border-[1.5px]`,
                style: { borderColor: t },
                children: e.highBaseline
                  ? (0, O.jsx)(`span`, {
                      className: `absolute top-1/2 left-1/2 block size-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                      style: { backgroundColor: t },
                    })
                  : (0, O.jsx)(`span`, {
                      className: `absolute top-1/2 left-1/2 block h-px w-1 -translate-x-1/2 -translate-y-1/2`,
                      style: { backgroundColor: t },
                    }),
              },
              e.id,
            ),
          ),
        })),
      (M = ({
        label: e,
        condition: t,
        units: n,
        color: r,
        applied: i,
        measured: a,
        mean: o,
      }) =>
        (0, O.jsxs)(`div`, {
          className: `flex min-h-[72px] w-full items-center justify-center gap-2 sm:min-h-14 sm:gap-4`,
          children: [
            (0, O.jsxs)(`span`, {
              className: `flex w-24 shrink-0 flex-col items-center gap-1 sm:w-60 sm:flex-row sm:justify-between sm:gap-4`,
              children: [
                (0, O.jsxs)(`span`, {
                  className: `text-token-text-primary text-center text-xs leading-4 font-semibold sm:w-28 sm:shrink-0`,
                  children: [
                    e,
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary block text-xs font-normal`,
                      children: n.length,
                    }),
                  ],
                }),
                (0, O.jsx)(j, { units: n, color: r }),
              ],
            }),
            i
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(k, { color: r }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-primary w-16 shrink-0 text-center text-xs leading-4 font-semibold sm:w-32`,
                      children: t,
                    }),
                  ],
                })
              : null,
            a
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(k, { color: r }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary w-10 shrink-0 text-center text-xs leading-4 sm:w-20`,
                      children: (0, O.jsx)(`span`, {
                        className: `text-token-text-primary block font-semibold`,
                        children: E(o),
                      }),
                    }),
                  ],
                })
              : null,
          ],
        })),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = T(e),
          a = i.stage >= 1,
          o = i.stage >= 2,
          s = i.stage >= 3,
          c = `var(--learning-block-color-primary)`,
          l = `var(--learning-block-color-companion)`,
          u = `var(--learning-block-accent, var(--text-primary))`,
          d = Math.min(94, Math.max(72, 67 + (i.treatmentMean - 45) * 0.7)),
          f = Math.min(94, Math.max(72, 67 + (i.controlMean - 45) * 0.7)),
          p = r.formatMessage({
            id: `learningBlock.randomizedExperiment.visual.treatmentGroup`,
            defaultMessage: `Treatment group`,
          }),
          m = r.formatMessage({
            id: `learningBlock.randomizedExperiment.visual.controlGroup`,
            defaultMessage: `Control group`,
          }),
          h = r.formatMessage(
            {
              id: `learningBlock.randomizedExperiment.visual.aria`,
              defaultMessage: `Randomized experiment with {units} experimental units. Treatment has {treatment} units and control has {control}. {result}`,
            },
            {
              units: i.experimentalUnits,
              treatment: i.treatment.length,
              control: i.control.length,
              result: s
                ? r.formatMessage(
                    {
                      id: `learningBlock.randomizedExperiment.visual.ariaResult`,
                      defaultMessage: `The estimated treatment effect is {effect} response units.`,
                    },
                    { effect: E(i.estimatedEffect) },
                  )
                : o
                  ? r.formatMessage({
                      id: `learningBlock.randomizedExperiment.visual.ariaMeasured`,
                      defaultMessage: `The same response is measured in both groups.`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.randomizedExperiment.visual.ariaAssigned`,
                      defaultMessage: `The allocation is based on chance, not unit characteristics.`,
                    }),
            },
          );
        return t === `thumbnail`
          ? (0, O.jsx)(`div`, {
              className: `flex h-full min-h-16 w-full items-center justify-center`,
              role: `img`,
              "aria-label": h,
              children: (0, O.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 70`,
                className: `h-full max-h-20 w-full`,
                children: [
                  i.units.slice(0, 12).map((e, t) =>
                    (0, O.jsx)(
                      `circle`,
                      {
                        cx: 12 + (t % 4) * 4,
                        cy: 29 + Math.floor(t / 4) * 4,
                        r: 1.5,
                        fill: e.highBaseline
                          ? `var(--text-secondary)`
                          : `transparent`,
                        stroke: `var(--text-secondary)`,
                      },
                      `pool-${e.id}`,
                    ),
                  ),
                  (0, O.jsx)(g, {
                    anchor: { x: 31, y: 35 },
                    toward: { x: 45, y: 22 },
                    size: 1,
                    color: c,
                  }),
                  (0, O.jsx)(g, {
                    anchor: { x: 31, y: 39 },
                    toward: { x: 45, y: 53 },
                    size: 1,
                    color: l,
                  }),
                  (0, O.jsx)(g, {
                    anchor: { x: 51, y: 21 },
                    toward: { x: d, y: 21 },
                    size: 1,
                    maxLength: d - 51,
                    color: c,
                  }),
                  (0, O.jsx)(g, {
                    anchor: { x: 51, y: 54 },
                    toward: { x: f, y: 54 },
                    size: 1,
                    maxLength: f - 51,
                    color: l,
                  }),
                  (0, O.jsx)(`circle`, { cx: d, cy: 21, r: 3, fill: u }),
                  (0, O.jsx)(`circle`, { cx: f, cy: 54, r: 3, fill: u }),
                ],
              }),
            })
          : (0, O.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto flex h-[276px] w-full max-w-[760px] flex-col items-center justify-center px-6 pb-6 sm:h-[284px] sm:px-8`,
              "data-learning-block-time-loop": ``,
              role: `img`,
              "aria-label": h,
              children: [
                (0, O.jsx)(`span`, {
                  className: `text-token-text-primary text-center text-xs leading-4 font-semibold`,
                  children: r.formatMessage(
                    {
                      id: `learningBlock.randomizedExperiment.visual.units`,
                      defaultMessage: `Experimental units · {count}`,
                    },
                    { count: i.experimentalUnits },
                  ),
                }),
                (0, O.jsx)(`span`, {
                  className: `mt-2 flex max-w-56 flex-wrap justify-center gap-1`,
                  children: i.units.map((e) =>
                    (0, O.jsx)(
                      `span`,
                      {
                        className: `border-token-text-secondary relative block size-2.5 rounded-full border-[1.5px]`,
                        children: e.highBaseline
                          ? (0, O.jsx)(`span`, {
                              className: `bg-token-text-secondary absolute top-1/2 left-1/2 block size-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                            })
                          : (0, O.jsx)(`span`, {
                              className: `bg-token-text-secondary absolute top-1/2 left-1/2 block h-px w-1 -translate-x-1/2 -translate-y-1/2`,
                            }),
                      },
                      `pool-${e.id}`,
                    ),
                  ),
                }),
                (0, O.jsxs)(`span`, {
                  className: `text-token-text-secondary mt-2 flex items-center gap-1.5 text-xs font-semibold`,
                  children: [
                    (0, O.jsx)(A, { color: c, direction: `left` }),
                    r.formatMessage({
                      id: `learningBlock.randomizedExperiment.visual.assignment`,
                      defaultMessage: `Chance assignment`,
                    }),
                    (0, O.jsx)(A, { color: l, direction: `right` }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-1 flex w-full flex-col gap-1`,
                  children: [
                    (0, O.jsx)(M, {
                      label: p,
                      condition: r.formatMessage({
                        id: `learningBlock.randomizedExperiment.visual.treatment`,
                        defaultMessage: `Treatment`,
                      }),
                      units: i.treatment,
                      color: c,
                      applied: a,
                      measured: o,
                      mean: i.treatmentMean,
                    }),
                    (0, O.jsx)(M, {
                      label: m,
                      condition: r.formatMessage({
                        id: `learningBlock.randomizedExperiment.visual.control`,
                        defaultMessage: `Control / placebo`,
                      }),
                      units: i.control,
                      color: l,
                      applied: a,
                      measured: o,
                      mean: i.controlMean,
                    }),
                  ],
                }),
                o
                  ? (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary mt-1 text-center text-xs leading-4 font-semibold`,
                      children: r.formatMessage({
                        id: `learningBlock.randomizedExperiment.visual.response`,
                        defaultMessage: `Same response measured in both groups`,
                      }),
                    })
                  : null,
                s
                  ? (0, O.jsx)(`span`, {
                      className: `mt-1 text-center text-xs leading-4 font-semibold`,
                      style: { color: u },
                      children: r.formatMessage(
                        {
                          id: `learningBlock.randomizedExperiment.visual.compare`,
                          defaultMessage: `Compare outcomes · difference {difference}`,
                        },
                        { difference: E(i.estimatedEffect) },
                      ),
                    })
                  : null,
              ],
            });
      }),
      (P = ({ values: e, setValues: t }) => {
        let r = n(),
          a = T(e).stage,
          o = [
            r.formatMessage({
              id: `learningBlock.randomizedExperiment.stage.assign`,
              defaultMessage: `Assign`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedExperiment.stage.apply`,
              defaultMessage: `Apply treatments`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedExperiment.stage.measure`,
              defaultMessage: `Measure outcomes`,
            }),
            r.formatMessage({
              id: `learningBlock.randomizedExperiment.stage.compare`,
              defaultMessage: `Compare outcomes`,
            }),
          ];
        return (0, O.jsxs)(c, {
          children: [
            (0, O.jsx)(d, {
              inputs: [
                {
                  min: 0,
                  max: 3,
                  step: 1,
                  value: a,
                  sliderStyle: `stepped`,
                  showValueInput: !1,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.randomizedExperiment.controls.stage`,
                    defaultMessage: `Experiment stage`,
                  }),
                  ariaValueText: o[a],
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, stage: e }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, O.jsx)(f, {
              children: (0, O.jsx)(m, {
                onClick: () =>
                  t(
                    (e) => ({
                      ...e,
                      assignment: Math.floor(Math.random() * 1e9) + 1,
                    }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                children: r.formatMessage({
                  id: `learningBlock.randomizedExperiment.controls.reassign`,
                  defaultMessage: `Randomly assign again`,
                }),
              }),
            }),
          ],
        });
      }),
      (F = ({ values: e }) => {
        let t = n(),
          r = T(e),
          i = [
            t.formatMessage({
              id: `learningBlock.randomizedExperiment.caption.assignTitle`,
              defaultMessage: `Assign by chance`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedExperiment.caption.applyTitle`,
              defaultMessage: `Apply the conditions`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedExperiment.caption.measureTitle`,
              defaultMessage: `Measure one response`,
            }),
            t.formatMessage({
              id: `learningBlock.randomizedExperiment.caption.compareTitle`,
              defaultMessage: `Estimate the treatment effect`,
            }),
          ],
          a = [
            t.formatMessage(
              {
                id: `learningBlock.randomizedExperiment.caption.assign`,
                defaultMessage: `The same {units} units split by chance; {treatmentHigh} marked units enter treatment and {controlHigh} enter control, so balance is not guaranteed.`,
              },
              {
                units: r.experimentalUnits,
                treatmentHigh: r.treatmentHigh,
                controlHigh: r.controlHigh,
              },
            ),
            t.formatMessage(
              {
                id: `learningBlock.randomizedExperiment.caption.apply`,
                defaultMessage: `Treatment and control follow parallel procedures with an illustrative {effect}-unit treatment effect.`,
              },
              { effect: E(r.treatmentEffect) },
            ),
            t.formatMessage(
              {
                id: `learningBlock.randomizedExperiment.caption.measure`,
                defaultMessage: `Both groups receive the same response measurement: treatment averages {treatment}, and control averages {control}.`,
              },
              { treatment: E(r.treatmentMean), control: E(r.controlMean) },
            ),
            t.formatMessage(
              {
                id: `learningBlock.randomizedExperiment.caption.compare`,
                defaultMessage: `The {difference}-unit difference estimates the causal effect; chance imbalance can remain, and significance is not shown.`,
              },
              { difference: E(r.estimatedEffect) },
            ),
          ];
        return (0, O.jsxs)(l, {
          children: [
            (0, O.jsx)(s, { variant: `title`, children: i[r.stage] }),
            (0, O.jsx)(s, { children: a[r.stage] }),
          ],
        });
      }));
  }))();
}
I();
export {
  F as RandomizedExperimentCaption,
  P as RandomizedExperimentControls,
  N as RandomizedExperimentVisualization,
};
//# sourceMappingURL=visualization-3b970da07365.js.map
