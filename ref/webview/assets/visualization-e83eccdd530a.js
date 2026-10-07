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
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, i as y, n as b, r as x } from "./model-c57d1e222f54.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      y(),
      (S = s()),
      (C = t({
        natural: {
          id: `learningBlock.activeVsPassiveImmunity.natural`,
          defaultMessage: `Natural`,
        },
        artificial: {
          id: `learningBlock.activeVsPassiveImmunity.artificial`,
          defaultMessage: `Artificial`,
        },
        active: {
          id: `learningBlock.activeVsPassiveImmunity.active`,
          defaultMessage: `Active`,
        },
        passive: {
          id: `learningBlock.activeVsPassiveImmunity.passive`,
          defaultMessage: `Passive`,
        },
        activeMechanism: {
          id: `learningBlock.activeVsPassiveImmunity.activeMechanism`,
          defaultMessage: `antigen · delayed · memory · lasts longer`,
        },
        passiveMechanism: {
          id: `learningBlock.activeVsPassiveImmunity.passiveMechanism`,
          defaultMessage: `antibodies · immediate · no memory · wanes`,
        },
        stageDescriptor: {
          id: `learningBlock.activeVsPassiveImmunity.stageDescriptor`,
          defaultMessage: `Protection · {stage}`,
        },
        infection: {
          id: `learningBlock.activeVsPassiveImmunity.infection`,
          defaultMessage: `Illness & recovery`,
        },
        vaccination: {
          id: `learningBlock.activeVsPassiveImmunity.vaccination`,
          defaultMessage: `Vaccination`,
        },
        maternal: {
          id: `learningBlock.activeVsPassiveImmunity.maternal`,
          defaultMessage: `Maternal antibodies`,
        },
        globulin: {
          id: `learningBlock.activeVsPassiveImmunity.globulin`,
          defaultMessage: `Immune globulin`,
        },
        infectionInput: {
          id: `learningBlock.activeVsPassiveImmunity.infectionInput`,
          defaultMessage: `infection antigen`,
        },
        vaccineInput: {
          id: `learningBlock.activeVsPassiveImmunity.vaccineInput`,
          defaultMessage: `vaccine antigen`,
        },
        maternalInput: {
          id: `learningBlock.activeVsPassiveImmunity.maternalInput`,
          defaultMessage: `placenta / breast milk`,
        },
        globulinInput: {
          id: `learningBlock.activeVsPassiveImmunity.globulinInput`,
          defaultMessage: `antibody product`,
        },
        stageImmediate: {
          id: `learningBlock.activeVsPassiveImmunity.stageImmediate`,
          defaultMessage: `Immediately`,
        },
        stageWeeks: {
          id: `learningBlock.activeVsPassiveImmunity.stageWeeks`,
          defaultMessage: `After several weeks`,
        },
        stageWaned: {
          id: `learningBlock.activeVsPassiveImmunity.stageWaned`,
          defaultMessage: `After antibodies wane`,
        },
        stageReExposure: {
          id: `learningBlock.activeVsPassiveImmunity.stageReExposure`,
          defaultMessage: `Re-exposure`,
        },
        exampleSelector: {
          id: `learningBlock.activeVsPassiveImmunity.exampleSelector`,
          defaultMessage: `Example`,
        },
        timeSelector: {
          id: `learningBlock.activeVsPassiveImmunity.timeSelector`,
          defaultMessage: `Time after acquisition`,
        },
        visualAria: {
          id: `learningBlock.activeVsPassiveImmunity.visualAria`,
          defaultMessage: `Acquisition of immunity matrix at {stage}. {example} is {acquisition} {response} immunity. Input: {input}. {mechanism}. Active protection is {active}; passive protection is {passive}.`,
        },
        high: {
          id: `learningBlock.activeVsPassiveImmunity.high`,
          defaultMessage: `high`,
        },
        moderate: {
          id: `learningBlock.activeVsPassiveImmunity.moderate`,
          defaultMessage: `moderate`,
        },
        low: {
          id: `learningBlock.activeVsPassiveImmunity.low`,
          defaultMessage: `low`,
        },
        captionActiveImmediate: {
          id: `learningBlock.activeVsPassiveImmunity.captionActiveImmediate`,
          defaultMessage: `Antigen starts a delayed immune response.`,
        },
        captionActiveWeeks: {
          id: `learningBlock.activeVsPassiveImmunity.captionActiveWeeks`,
          defaultMessage: `Specific antibodies and immune memory develop.`,
        },
        captionActiveWaned: {
          id: `learningBlock.activeVsPassiveImmunity.captionActiveWaned`,
          defaultMessage: `Immune memory supports longer-lasting protection.`,
        },
        captionActiveReExposure: {
          id: `learningBlock.activeVsPassiveImmunity.captionActiveReExposure`,
          defaultMessage: `Memory responds faster to the same antigen.`,
        },
        captionPassiveImmediate: {
          id: `learningBlock.activeVsPassiveImmunity.captionPassiveImmediate`,
          defaultMessage: `Ready-made, specific antibodies protect immediately.`,
        },
        captionPassiveWeeks: {
          id: `learningBlock.activeVsPassiveImmunity.captionPassiveWeeks`,
          defaultMessage: `Transferred antibodies still protect as they wane.`,
        },
        captionPassiveWaned: {
          id: `learningBlock.activeVsPassiveImmunity.captionPassiveWaned`,
          defaultMessage: `Transferred antibodies are gone; no memory formed.`,
        },
        captionPassiveReExposure: {
          id: `learningBlock.activeVsPassiveImmunity.captionPassiveReExposure`,
          defaultMessage: `No memory speeds a response to the same antigen.`,
        },
      })),
      (w = (e) => {
        switch (e) {
          case `infection-and-recovery`:
            return C.infection;
          case `vaccination`:
            return C.vaccination;
          case `maternal-antibodies`:
            return C.maternal;
          case `immune-globulin`:
            return C.globulin;
        }
      }),
      (T = (e) => {
        switch (e) {
          case `infection-and-recovery`:
            return C.infectionInput;
          case `vaccination`:
            return C.vaccineInput;
          case `maternal-antibodies`:
            return C.maternalInput;
          case `immune-globulin`:
            return C.globulinInput;
        }
      }),
      (E = (e) =>
        [C.stageImmediate, C.stageWeeks, C.stageWaned, C.stageReExposure][e]),
      (D = (e, t) =>
        e === `active`
          ? [
              C.captionActiveImmediate,
              C.captionActiveWeeks,
              C.captionActiveWaned,
              C.captionActiveReExposure,
            ][t]
          : [
              C.captionPassiveImmediate,
              C.captionPassiveWeeks,
              C.captionPassiveWaned,
              C.captionPassiveReExposure,
            ][t]),
      (O = (e) => (e > 0.8 ? C.high : e > 0.3 ? C.moderate : C.low)),
      (k = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = v(e);
        return (0, S.jsxs)(p, {
          reserveLines: 2,
          children: [
            (0, S.jsx)(d, {
              variant: `title`,
              content: t.formatMessage(C.stageDescriptor, {
                stage: t.formatMessage(E(n.stage)),
              }),
            }),
            (0, S.jsx)(d, {
              content: t.formatMessage(D(n.selected.response, n.stage)),
            }),
          ],
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = v(e),
          o = h(x.map((e, t) => ({ value: t, label: n.formatMessage(w(e)) }))),
          s = (e) =>
            t(
              { initial_example: i.initial_example, stage: i.stage, ...e },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, S.jsx)(f, {
          screenReaderContent: (0, S.jsx)(r, {
            id: `learningBlock.activeVsPassiveImmunity.controlsDescription`,
            defaultMessage: `Choose an immunity example, then move through time to compare immediate passive protection, delayed active protection, waning, and the response on re-exposure.`,
          }),
          children: (0, S.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: x.length - 1,
                step: 1,
                value: x.indexOf(i.initial_example),
                options: o,
                ariaLabel: n.formatMessage(C.exampleSelector),
                ariaValueText: n.formatMessage(w(i.initial_example)),
                onChange: (e) => {
                  let t = x[e];
                  t && s({ initial_example: t });
                },
              },
              {
                min: 0,
                max: 3,
                step: 1,
                value: i.stage,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage(C.timeSelector),
                ariaValueText: n.formatMessage(E(i.stage)),
                onChange: (e) => s({ stage: e }),
              },
            ],
          }),
        });
      }),
      (j = ({ value: e, active: t }) =>
        (0, S.jsx)(`div`, {
          className: `h-2 w-full shrink-0 overflow-hidden rounded-full bg-[var(--border-light)]`,
          children: (0, S.jsx)(`div`, {
            className: `h-full rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none`,
            style: {
              width: `${e * 100}%`,
              backgroundColor: t
                ? `var(--learning-block-color-primary)`
                : `var(--learning-block-color-secondary)`,
            },
          }),
        })),
      (M = ({ active: e }) => {
        let t = e
          ? `var(--learning-block-color-primary)`
          : `var(--learning-block-color-secondary)`;
        return (0, S.jsx)(`span`, {
          "aria-hidden": `true`,
          style: {
            display: `block`,
            flexShrink: 0,
            height: 18,
            position: `relative`,
            width: 18,
          },
          children: e
            ? (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(`span`, {
                    style: {
                      border: `2px solid ${t}`,
                      borderRadius: `999px`,
                      inset: 2,
                      position: `absolute`,
                    },
                  }),
                  (0, S.jsx)(`span`, {
                    style: {
                      backgroundColor: t,
                      borderRadius: `999px`,
                      height: 4,
                      left: 7,
                      position: `absolute`,
                      top: 7,
                      width: 4,
                    },
                  }),
                ],
              })
            : (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(`span`, {
                    style: {
                      backgroundColor: t,
                      borderRadius: `999px`,
                      height: 9,
                      left: 8,
                      position: `absolute`,
                      top: 8,
                      width: 2,
                    },
                  }),
                  (0, S.jsx)(`span`, {
                    style: {
                      backgroundColor: t,
                      borderRadius: `999px`,
                      height: 9,
                      left: 5,
                      position: `absolute`,
                      top: 2,
                      transform: `rotate(-45deg)`,
                      width: 2,
                    },
                  }),
                  (0, S.jsx)(`span`, {
                    style: {
                      backgroundColor: t,
                      borderRadius: `999px`,
                      height: 9,
                      left: 11,
                      position: `absolute`,
                      top: 2,
                      transform: `rotate(45deg)`,
                      width: 2,
                    },
                  }),
                ],
              }),
        });
      }),
      (N = ({ item: e, selected: t, protection: r }) => {
        let i = a(),
          o = e.response === `active`;
        return (0, S.jsxs)(`div`, {
          className: n(
            `flex min-h-0 min-w-0 flex-col justify-between gap-1.5 border border-[var(--border-light)] px-2 py-2 transition-colors duration-200 motion-reduce:transition-none @md:px-3`,
            t &&
              `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] shadow-[inset_0_0_0_1px_var(--learning-block-accent)]`,
          ),
          children: [
            (0, S.jsxs)(`div`, {
              className: `flex min-w-0 items-start gap-1.5`,
              children: [
                (0, S.jsx)(M, { active: o }),
                (0, S.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-0.5`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-primary min-w-0 text-xs font-semibold [overflow-wrap:anywhere] break-words`,
                      children: i.formatMessage(w(e.example)),
                    }),
                    t
                      ? (0, S.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-xs [overflow-wrap:anywhere] break-words`,
                          children: i.formatMessage(T(e.example)),
                        })
                      : null,
                  ],
                }),
              ],
            }),
            (0, S.jsx)(j, { value: r, active: o }),
          ],
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = v(e),
          o = t === `thumbnail`,
          s = r.formatMessage(
            i.selected.response === `active` ? C.active : C.passive,
          ),
          c = r.formatMessage(
            i.selected.acquisition === `natural` ? C.natural : C.artificial,
          ),
          l = r.formatMessage(
            i.selected.response === `active`
              ? C.activeMechanism
              : C.passiveMechanism,
          ),
          u = r.formatMessage(C.visualAria, {
            stage: r.formatMessage(E(i.stage)),
            example: r.formatMessage(w(i.initial_example)),
            acquisition: c,
            response: s,
            input: r.formatMessage(T(i.initial_example)),
            mechanism: l,
            active: r.formatMessage(O(i.activeProtection)),
            passive: r.formatMessage(O(i.passiveProtection)),
          });
        return o
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary h-full min-h-0 w-full p-1`,
              children: (0, S.jsx)(`div`, {
                className: `grid h-full min-h-0 w-full grid-cols-2 grid-rows-2 gap-px overflow-hidden rounded-md bg-[var(--border-light)]`,
                children: [`passive`, `active`].flatMap((e) =>
                  b
                    .filter((t) => t.response === e)
                    .map((e) => {
                      let t = e.response === `active`;
                      return (0, S.jsxs)(
                        `div`,
                        {
                          className: n(
                            `flex min-h-0 min-w-0 flex-col items-center justify-center gap-0.5 bg-[var(--bg-primary)] px-1 py-0.5`,
                            e.example === i.initial_example &&
                              `shadow-[inset_0_0_0_1px_var(--border-heavy)]`,
                          ),
                          children: [
                            (0, S.jsx)(M, { active: t }),
                            (0, S.jsx)(j, {
                              value: t
                                ? i.activeProtection
                                : i.passiveProtection,
                              active: t,
                            }),
                          ],
                        },
                        e.example,
                      );
                    }),
                ),
              }),
            })
          : (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              "data-learning-block-wide-width": `44rem`,
              "data-active-vs-passive-immunity-visualization": ``,
              className: `text-token-text-primary @container mx-auto flex h-[288px] w-full max-w-[720px] flex-col px-6 pb-6`,
              children: (0, S.jsxs)(`div`, {
                "data-immunity-matrix": ``,
                className: `grid h-full min-h-0 w-full grid-cols-2 grid-rows-[24px_auto_minmax(58px,1fr)_auto_minmax(58px,1fr)]`,
                children: [
                  (0, S.jsx)(`div`, {
                    "data-immunity-corner": ``,
                    className: `hidden border-b border-[var(--border-heavy)]`,
                  }),
                  (0, S.jsx)(`div`, {
                    className: `text-token-text-secondary flex min-w-0 items-center justify-center border-b border-[var(--border-heavy)] px-2 text-xs font-semibold`,
                    children: r.formatMessage(C.natural),
                  }),
                  (0, S.jsx)(`div`, {
                    className: `text-token-text-secondary flex min-w-0 items-center justify-center border-b border-[var(--border-heavy)] px-2 text-xs font-semibold`,
                    children: r.formatMessage(C.artificial),
                  }),
                  [`passive`, `active`].map((e) => {
                    let t = e === `active`;
                    return (0, S.jsxs)(
                      `div`,
                      {
                        className: `contents`,
                        children: [
                          (0, S.jsxs)(`div`, {
                            "data-immunity-row-heading": ``,
                            className: n(
                              `col-span-2 flex min-w-0 flex-wrap items-center gap-x-1.5 border-b border-[var(--border-light)] py-1`,
                              t
                                ? `text-[var(--learning-block-color-primary)]`
                                : `text-[var(--learning-block-color-secondary)]`,
                            ),
                            children: [
                              (0, S.jsx)(`span`, {
                                className: `text-xs font-semibold`,
                                children: r.formatMessage(
                                  t ? C.active : C.passive,
                                ),
                              }),
                              (0, S.jsx)(`span`, {
                                className: `text-token-text-secondary min-w-0 text-xs break-words`,
                                children: r.formatMessage(
                                  t ? C.activeMechanism : C.passiveMechanism,
                                ),
                              }),
                            ],
                          }),
                          b
                            .filter((t) => t.response === e)
                            .map((e) =>
                              (0, S.jsx)(
                                N,
                                {
                                  item: e,
                                  selected: e.example === i.initial_example,
                                  protection: t
                                    ? i.activeProtection
                                    : i.passiveProtection,
                                },
                                e.example,
                              ),
                            ),
                        ],
                      },
                      e,
                    );
                  }),
                ],
              }),
            });
      }));
  }))();
}
F();
export { k as Caption, A as Controls, P as Visualization };
//# sourceMappingURL=visualization-e83eccdd530a.js.map
