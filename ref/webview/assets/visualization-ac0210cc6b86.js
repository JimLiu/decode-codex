import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
var m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    ((m = [
      { x: 14, y: 24, angle: -28, resistant: !1 },
      { x: 29, y: 19, angle: 18, resistant: !1 },
      { x: 44, y: 24, angle: -10, resistant: !1 },
      { x: 60, y: 18, angle: 31, resistant: !0 },
      { x: 76, y: 24, angle: -24, resistant: !1 },
      { x: 88, y: 35, angle: 42, resistant: !1 },
      { x: 19, y: 40, angle: 38, resistant: !1 },
      { x: 37, y: 39, angle: -36, resistant: !1 },
      { x: 53, y: 39, angle: 12, resistant: !1 },
      { x: 69, y: 41, angle: -12, resistant: !1 },
      { x: 11, y: 56, angle: 10, resistant: !1 },
      { x: 27, y: 57, angle: -17, resistant: !0 },
      { x: 44, y: 55, angle: 33, resistant: !1 },
      { x: 60, y: 56, angle: -31, resistant: !1 },
      { x: 79, y: 56, angle: 8, resistant: !1, survivor: !0 },
      { x: 91, y: 66, angle: -24, resistant: !1 },
      { x: 15, y: 72, angle: -36, resistant: !1 },
      { x: 34, y: 72, angle: 29, resistant: !1 },
      { x: 51, y: 72, angle: -8, resistant: !1 },
      { x: 67, y: 72, angle: 35, resistant: !0 },
      { x: 82, y: 83, angle: -15, resistant: !1 },
      { x: 25, y: 87, angle: 4, resistant: !1 },
      { x: 44, y: 88, angle: -34, resistant: !1, survivor: !0 },
      { x: 61, y: 88, angle: 19, resistant: !1 },
    ]),
      (h = [
        { x: 14, y: 24, angle: -20, resistant: !0 },
        { x: 29, y: 18, angle: 15, resistant: !0 },
        { x: 44, y: 23, angle: -8, resistant: !0 },
        { x: 60, y: 18, angle: 31, resistant: !0 },
        { x: 75, y: 24, angle: -25, resistant: !0 },
        { x: 88, y: 36, angle: 40, resistant: !1 },
        { x: 19, y: 40, angle: 31, resistant: !0 },
        { x: 36, y: 39, angle: -32, resistant: !0 },
        { x: 52, y: 39, angle: 8, resistant: !0 },
        { x: 69, y: 42, angle: -13, resistant: !0 },
        { x: 10, y: 57, angle: 14, resistant: !0 },
        { x: 27, y: 57, angle: -17, resistant: !0 },
        { x: 44, y: 56, angle: 31, resistant: !0 },
        { x: 60, y: 57, angle: -29, resistant: !0 },
        { x: 79, y: 57, angle: 10, resistant: !1 },
        { x: 91, y: 68, angle: -24, resistant: !0 },
        { x: 16, y: 73, angle: -31, resistant: !0 },
        { x: 34, y: 73, angle: 27, resistant: !0 },
        { x: 51, y: 73, angle: -12, resistant: !0 },
        { x: 67, y: 73, angle: 35, resistant: !0 },
        { x: 83, y: 84, angle: -14, resistant: !0 },
        { x: 25, y: 88, angle: 9, resistant: !0 },
        { x: 44, y: 88, angle: -35, resistant: !1 },
        { x: 62, y: 88, angle: 18, resistant: !0 },
      ]),
      (g = [
        { x: 22, y: 34, angle: -20 },
        { x: 50, y: 34, angle: 18 },
        { x: 78, y: 34, angle: -20 },
        { x: 22, y: 68, angle: 18 },
        { x: 50, y: 68, angle: -20 },
        { x: 78, y: 68, angle: 18 },
      ]),
      (_ = (e) => {
        let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
        return { stageIndex: Math.min(3, Math.max(0, t)) };
      }),
      (v = (e) => _(e).stageIndex),
      (y = (e, t) => {
        let n = v(e);
        return t === `thumbnail`
          ? n === 2
            ? g.slice(2).map((e, t) => ({
                ...e,
                resistant: t !== 0,
                descendant: t >= 2,
              }))
            : g.map((e, t) => ({
                ...e,
                resistant: n === 3 ? t !== 0 : t === 5,
                removed: n === 1 && t < 4,
              }))
          : n === 3
            ? h
            : n === 2
              ? m
                  .filter((e) => e.resistant || e.survivor)
                  .flatMap((e) =>
                    e.resistant
                      ? [
                          e,
                          {
                            ...e,
                            x: e.x + 5,
                            y: e.y + 6,
                            angle: e.angle + 16,
                            descendant: !0,
                          },
                        ]
                      : [e],
                  )
              : m.map((e) => ({
                  ...e,
                  removed: n === 1 && !e.resistant && !e.survivor,
                }));
      }),
      (b = (e) => ({
        susceptible: e.filter((e) => !e.resistant && !e.removed).length,
        resistant: e.filter((e) => e.resistant).length,
        removed: e.filter((e) => e.removed).length,
      })));
  }))();
}
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (s(),
      r(),
      c(),
      f(),
      x(),
      (S = a()),
      (C = `var(--learning-block-color-orange)`),
      (w = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.before.title`,
                defaultMessage: `Before exposure`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.before.sentence`,
                defaultMessage: `A few bacteria already carry heritable resistance.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.exposure.title`,
                defaultMessage: `Antibiotic exposure`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.exposure.sentence`,
                defaultMessage: `Most susceptible die; resistant cells remain.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.survivors.title`,
                defaultMessage: `Resistant survivors`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.survivors.sentence`,
                defaultMessage: `Resistant survivors reproduce and pass on resistance.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.population.title`,
                defaultMessage: `Resistant population`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.antibioticResistance.stage.population.sentence`,
                defaultMessage: `Resistance dominates; this drug works less well.`,
              }),
            };
        }
      }),
      (T = ({ stage: e, bacteria: t }) =>
        (0, S.jsxs)(`div`, {
          className: `relative h-[176px] w-full`,
          children: [
            e === 1
              ? (0, S.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 top-0 flex justify-around px-4 sm:px-8`,
                  children: [0, 1, 2, 3].map((e) =>
                    (0, S.jsxs)(
                      `div`,
                      {
                        className: `flex flex-col items-center gap-1`,
                        children: [
                          (0, S.jsx)(`span`, {
                            className: `flex h-3 w-7 overflow-hidden rounded-full border-2`,
                            style: { borderColor: C },
                            children: (0, S.jsx)(`span`, {
                              className: `block h-full`,
                              style: { backgroundColor: C, width: `50%` },
                            }),
                          }),
                          (0, S.jsx)(`span`, {
                            className: `block h-4 w-px`,
                            style: { backgroundColor: C },
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                })
              : null,
            t.map((e, t) => {
              let n = e.resistant
                ? `var(--learning-block-color-secondary)`
                : `var(--learning-block-color-primary)`;
              return (0, S.jsx)(
                `div`,
                {
                  className: `absolute`,
                  style: { left: `${e.x}%`, top: `${e.y}%` },
                  children: (0, S.jsxs)(`span`, {
                    className: e.descendant
                      ? `relative block h-2.5 w-5 rounded-full border`
                      : `relative block h-3 w-6 rounded-full sm:h-4 sm:w-7`,
                    style: {
                      backgroundColor: e.removed
                        ? `color-mix(in srgb, var(--learning-block-color-primary) 18%, var(--bg-primary))`
                        : e.descendant
                          ? `color-mix(in srgb, var(--learning-block-color-secondary) 28%, var(--bg-primary))`
                          : n,
                      borderColor: e.descendant ? n : void 0,
                      transform: `translate(-50%, -50%) rotate(${e.angle}deg)`,
                    },
                    children: [
                      e.resistant && !e.descendant
                        ? (0, S.jsx)(`span`, {
                            className: `absolute top-1/2 left-1/2 block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                            style: {
                              backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            },
                          })
                        : null,
                      e.removed
                        ? (0, S.jsxs)(S.Fragment, {
                            children: [
                              (0, S.jsx)(`span`, {
                                className: `absolute top-1/2 left-1/2 block h-[2px] w-7 rounded-full`,
                                style: {
                                  backgroundColor: `var(--text-secondary)`,
                                  transform: `translate(-50%, -50%) rotate(-38deg)`,
                                },
                              }),
                              (0, S.jsx)(`span`, {
                                className: `absolute top-1/2 left-1/2 block h-[2px] w-7 rounded-full`,
                                style: {
                                  backgroundColor: `var(--text-secondary)`,
                                  transform: `translate(-50%, -50%) rotate(38deg)`,
                                },
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                },
                `${e.x}-${e.y}-${t}`,
              );
            }),
          ],
        })),
      (E = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = v(e),
          s = w(a, o),
          c = y(e, r),
          l = b(c),
          u = a.formatMessage(
            l.removed > 0
              ? t({
                  id: `learningBlock.antibioticResistance.visualization.aria.exposure`,
                  defaultMessage: `Antibiotic resistance selection diagram, {stage}. {susceptible, number} susceptible and {resistant, number} resistant bacteria remain; {removed, number} susceptible bacteria are removed. {summary}`,
                })
              : t({
                  id: `learningBlock.antibioticResistance.visualization.aria`,
                  defaultMessage: `Antibiotic resistance selection diagram, {stage}. {susceptible, number} susceptible and {resistant, number} resistant bacteria are visible. {summary}`,
                }),
            { stage: s.title, summary: s.sentence, ...l },
          );
        return r === `thumbnail`
          ? (0, S.jsx)(`div`, {
              className: `relative h-full w-full overflow-hidden`,
              role: `img`,
              "aria-label": u,
              children: c.map((e, t) =>
                (0, S.jsxs)(
                  `span`,
                  {
                    className: `absolute block h-2 w-4 rounded-full`,
                    style: {
                      left: `${e.x}%`,
                      top: `${e.y}%`,
                      backgroundColor: e.resistant
                        ? `var(--learning-block-color-secondary)`
                        : `var(--learning-block-color-primary)`,
                      opacity: e.removed ? 0.2 : 1,
                      transform: `translate(-50%, -50%) rotate(${e.angle}deg)`,
                    },
                    children: [
                      e.resistant
                        ? (0, S.jsx)(`span`, {
                            className: `absolute top-1/2 left-1/2 block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                            style: { backgroundColor: `var(--bg-primary)` },
                          })
                        : null,
                      e.removed
                        ? (0, S.jsx)(`span`, {
                            className: `absolute top-1/2 left-1/2 block h-px w-4`,
                            style: {
                              backgroundColor: `var(--text-secondary)`,
                              transform: `translate(-50%, -50%) rotate(-35deg)`,
                            },
                          })
                        : null,
                    ],
                  },
                  `${e.x}-${e.y}-${t}`,
                ),
              ),
            })
          : (0, S.jsxs)(`div`, {
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col px-6 pb-6`,
              role: `img`,
              "aria-label": u,
              children: [
                (0, S.jsx)(`div`, {
                  className: `flex min-h-7 items-center`,
                  children: (0, S.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs`,
                    children:
                      l.removed > 0
                        ? (0, S.jsx)(n, {
                            id: `learningBlock.antibioticResistance.visualization.counts.remaining`,
                            defaultMessage: `{susceptible, number} susceptible · {resistant, number} resistant remain`,
                            values: l,
                          })
                        : (0, S.jsx)(n, {
                            id: `learningBlock.antibioticResistance.visualization.counts`,
                            defaultMessage: `{susceptible, number} susceptible · {resistant, number} resistant`,
                            values: l,
                          }),
                  }),
                }),
                (0, S.jsx)(T, { stage: o, bacteria: c }),
                (0, S.jsxs)(`div`, {
                  className: `flex min-h-10 flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs`,
                  children: [
                    (0, S.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-2`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `block h-2.5 w-5 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-primary)`,
                          },
                        }),
                        (0, S.jsx)(n, {
                          id: `learningBlock.antibioticResistance.visualization.susceptible`,
                          defaultMessage: `Susceptible`,
                        }),
                      ],
                    }),
                    l.removed > 0
                      ? (0, S.jsxs)(`span`, {
                          className: `text-token-text-secondary flex items-center gap-2`,
                          children: [
                            (0, S.jsxs)(`span`, {
                              className: `relative block h-2.5 w-5 rounded-full`,
                              style: {
                                backgroundColor: `color-mix(in srgb, var(--learning-block-color-primary) 18%, var(--bg-primary))`,
                              },
                              children: [
                                (0, S.jsx)(`span`, {
                                  className: `absolute top-1/2 left-1/2 block h-px w-5`,
                                  style: {
                                    backgroundColor: `var(--text-secondary)`,
                                    transform: `translate(-50%, -50%) rotate(-35deg)`,
                                  },
                                }),
                                (0, S.jsx)(`span`, {
                                  className: `absolute top-1/2 left-1/2 block h-px w-5`,
                                  style: {
                                    backgroundColor: `var(--text-secondary)`,
                                    transform: `translate(-50%, -50%) rotate(35deg)`,
                                  },
                                }),
                              ],
                            }),
                            (0, S.jsx)(n, {
                              id: `learningBlock.antibioticResistance.visualization.removed`,
                              defaultMessage: `Removed`,
                            }),
                          ],
                        })
                      : null,
                    (0, S.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-2`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `relative block h-2.5 w-5 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-secondary)`,
                          },
                          children: (0, S.jsx)(`span`, {
                            className: `absolute top-1/2 left-1/2 block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                            style: { backgroundColor: `var(--bg-primary)` },
                          }),
                        }),
                        (0, S.jsx)(n, {
                          id: `learningBlock.antibioticResistance.visualization.resistant`,
                          defaultMessage: `Resistant`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (D = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = _(e),
          s = w(r, a.stageIndex);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, {
            id: `learningBlock.antibioticResistance.controls.description`,
            defaultMessage: `Move the stage slider to compare the starting population, antibiotic exposure, resistant survivors, and the resistant population.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.antibioticResistance.controls.stage`,
                  defaultMessage: `Antibiotic resistance stage`,
                }),
                ariaValueText: s.title,
                min: 1,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                value: a.stageIndex + 1,
                onChange: (e) =>
                  t(
                    _({ stageIndex: e - 1 }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = w(t, v(e));
        return (0, S.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, S.jsx)(l, { content: n.title, variant: `title` }),
            (0, S.jsx)(l, { content: n.sentence }),
          ],
        });
      }));
  }))();
}
k();
export { O as Caption, D as Controls, E as Visualization };
//# sourceMappingURL=visualization-ac0210cc6b86.js.map
