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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = (e, t) =>
      Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (y = (e, t, n) => Array.from({ length: n }, (n, r) => (r % 2 ? t : e))),
      (b = (e) => ({ environmentIndex: v(e, 1), stageIndex: 0 })),
      (x = (e) => {
        let t = v(e.environmentIndex, 1),
          n = v(e.stageIndex, 3),
          r = t === 0 ? `light` : `dark`,
          i = r === `light` ? `dark` : `light`;
        return {
          environmentIndex: t,
          stageIndex: n,
          favoredVariant: r,
          otherVariant: i,
          initial: y(`light`, `dark`, 12),
          parents: [r, i, r, r, i, r],
          offspring: [r, r, i, r, r, r, r, i, r, r],
          later: [r, r, i, r, r, r, r, r, r, r, i, r],
        };
      }));
  }))();
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_root_5f9qm_1`), (w = { root: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      S(),
      T(),
      (E = a()),
      (D = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.stage.selection`,
              defaultMessage: `Selection`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.stage.reproduction`,
              defaultMessage: `Reproduction`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.stage.laterPopulation`,
              defaultMessage: `Later population`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.stage.initialVariation`,
              defaultMessage: `Initial variation`,
            });
        }
      }),
      (O = (e, t) =>
        t === `light`
          ? e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.variant.light`,
              defaultMessage: `light-winged`,
            })
          : e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.variant.dark`,
              defaultMessage: `dark-winged`,
            })),
      (k = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.environment.light`,
              defaultMessage: `Light background`,
            })
          : e.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.environment.dark`,
              defaultMessage: `Dark background`,
            })),
      (A = ({ variant: e, small: t = !1, selectedAgainst: n = !1 }) => {
        let r = e === `light`,
          i = r ? `var(--gray-100)` : `var(--gray-700)`,
          a = r ? `var(--gray-600)` : `var(--gray-200)`,
          o = `var(--gray-900)`;
        return (0, E.jsxs)(`span`, {
          "aria-hidden": `true`,
          className: `relative inline-block shrink-0`,
          style: {
            width: t ? 30 : 48,
            height: t ? 21 : 35,
            opacity: n ? 0.38 : 1,
          },
          children: [
            [-1, 1].map((e) =>
              (0, E.jsx)(
                `span`,
                {
                  className: `absolute overflow-hidden rounded-full`,
                  style: {
                    width: t ? 14 : 23,
                    height: t ? 17 : 28,
                    top: t ? 1 : 2,
                    left: e < 0 ? 1 : void 0,
                    right: e > 0 ? 1 : void 0,
                    backgroundColor: i,
                    border: `1px solid ${o}`,
                    transform: `rotate(${e * 26}deg)`,
                  },
                  children: r
                    ? (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(`span`, {
                            className: `absolute block rounded-full`,
                            style: {
                              width: 3,
                              height: 3,
                              left: 3,
                              top: 5,
                              backgroundColor: a,
                            },
                          }),
                          (0, E.jsx)(`span`, {
                            className: `absolute block rounded-full`,
                            style: {
                              width: 3,
                              height: 3,
                              right: 3,
                              bottom: 4,
                              backgroundColor: a,
                            },
                          }),
                        ],
                      })
                    : (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(`span`, {
                            className: `absolute block h-px w-full`,
                            style: { top: 6, backgroundColor: a, opacity: 0.8 },
                          }),
                          (0, E.jsx)(`span`, {
                            className: `absolute block h-px w-full`,
                            style: {
                              bottom: 5,
                              backgroundColor: a,
                              opacity: 0.8,
                            },
                          }),
                        ],
                      }),
                },
                e,
              ),
            ),
            (0, E.jsx)(`span`, {
              className: `absolute block rounded-full`,
              style: {
                width: t ? 3 : 4,
                height: t ? 17 : 28,
                left: `50%`,
                top: t ? 2 : 3,
                transform: `translateX(-50%)`,
                backgroundColor: o,
              },
            }),
            n
              ? (0, E.jsx)(`span`, {
                  className: `absolute block rounded-full`,
                  style: {
                    width: 10,
                    height: 2,
                    left: `50%`,
                    bottom: -2,
                    transform: `translateX(-50%)`,
                    backgroundColor: `var(--learning-block-accent)`,
                  },
                })
              : null,
          ],
        });
      }),
      (j = ({ population: e, columns: t, selectedAgainst: n, small: r = !1 }) =>
        (0, E.jsx)(`div`, {
          className: `grid w-full place-items-center gap-y-1.5 ${t === 4 ? `grid-cols-4 sm:grid-cols-6` : `grid-cols-2`}`,
          children: e.map((e, t) =>
            (0, E.jsx)(
              A,
              { variant: e, small: r, selectedAgainst: e === n },
              `${e}-${t}`,
            ),
          ),
        })),
      (M = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = x(e),
          s = r === `thumbnail`,
          c = o.environmentIndex === 1,
          l = { backgroundColor: c ? `var(--gray-700)` : `var(--gray-200)` },
          u = c ? `var(--gray-100)` : `var(--gray-900)`,
          d = a.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.fitnessAndAdaptation.visualizationAlt.dark`,
                    defaultMessage: `{stage} against a dark background. The {favored} variant is favored; both wing colors remain present.`,
                  }
                : {
                    id: `learningBlock.fitnessAndAdaptation.visualizationAlt.light`,
                    defaultMessage: `{stage} against a light background. The {favored} variant is favored; both wing colors remain present.`,
                  },
            ),
            { stage: D(a, o.stageIndex), favored: O(a, o.favoredVariant) },
          );
        if (s) {
          let e =
            o.stageIndex === 2
              ? o.offspring.slice(0, 4)
              : o.stageIndex === 3
                ? [
                    o.favoredVariant,
                    o.favoredVariant,
                    o.otherVariant,
                    o.favoredVariant,
                  ]
                : o.initial.slice(0, 4);
          return (0, E.jsx)(`div`, {
            role: `img`,
            "aria-label": d,
            className: `flex h-full w-full items-center justify-center p-1`,
            children: (0, E.jsx)(`div`, {
              className: `flex h-full w-full flex-wrap content-center items-center justify-center gap-x-1 gap-y-1 rounded-xl p-1`,
              style: l,
              children: e.map((e, t) =>
                (0, E.jsx)(
                  A,
                  {
                    variant: e,
                    small: !0,
                    selectedAgainst: o.stageIndex === 1 && e === o.otherVariant,
                  },
                  `${e}-${t}`,
                ),
              ),
            }),
          });
        }
        return (0, E.jsxs)(`div`, {
          role: `img`,
          "aria-label": d,
          className: `${w.root} text-token-text-primary mx-auto flex w-full max-w-2xl flex-col px-6 pb-6`,
          children: [
            (0, E.jsx)(`div`, {
              className: `flex h-[188px] w-full flex-col items-center justify-center gap-2 rounded-2xl px-5 pb-4 sm:h-[204px] sm:px-8`,
              style: l,
              children:
                o.stageIndex === 2
                  ? (0, E.jsxs)(`div`, {
                      className: `grid h-full w-full items-center gap-2`,
                      style: {
                        gridTemplateColumns: `minmax(0, 1fr) 30px minmax(0, 1.2fr)`,
                      },
                      children: [
                        (0, E.jsxs)(`div`, {
                          className: `flex h-full min-w-0 flex-col items-center justify-center gap-2`,
                          children: [
                            (0, E.jsx)(`span`, {
                              className: `text-xs font-semibold`,
                              style: { color: u },
                              children: (0, E.jsx)(n, {
                                id: `learningBlock.fitnessAndAdaptation.parents`,
                                defaultMessage: `Parents`,
                              }),
                            }),
                            (0, E.jsx)(j, {
                              population: o.parents,
                              columns: 2,
                              small: !0,
                            }),
                          ],
                        }),
                        (0, E.jsx)(`svg`, {
                          "aria-hidden": `true`,
                          className: `h-6 w-full`,
                          viewBox: `0 0 30 24`,
                          children: (0, E.jsx)(_, {
                            anchor: { x: 1, y: 12 },
                            toward: { x: 30, y: 12 },
                            size: 1,
                            minLength: 28,
                            maxLength: 28,
                            strokeWidth: 2,
                            color: u,
                          }),
                        }),
                        (0, E.jsxs)(`div`, {
                          className: `flex h-full min-w-0 flex-col items-center justify-center gap-2`,
                          children: [
                            (0, E.jsx)(`span`, {
                              className: `text-xs font-semibold`,
                              style: { color: u },
                              children: (0, E.jsx)(n, {
                                id: `learningBlock.fitnessAndAdaptation.offspring`,
                                defaultMessage: `Offspring`,
                              }),
                            }),
                            (0, E.jsx)(j, {
                              population: o.offspring,
                              columns: 2,
                              small: !0,
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, E.jsxs)(E.Fragment, {
                      children: [
                        o.stageIndex === 1
                          ? (0, E.jsx)(`span`, {
                              className: `text-xs font-semibold`,
                              style: { color: u },
                              children: (0, E.jsx)(n, {
                                id: `learningBlock.fitnessAndAdaptation.predation`,
                                defaultMessage: `Predation pressure`,
                              }),
                            })
                          : null,
                        (0, E.jsx)(j, {
                          population: o.stageIndex === 3 ? o.later : o.initial,
                          columns: 4,
                          selectedAgainst:
                            o.stageIndex === 1 ? o.otherVariant : void 0,
                        }),
                      ],
                    }),
            }),
            s
              ? null
              : (0, E.jsxs)(`div`, {
                  className: `mt-3 flex items-center justify-center gap-4 sm:gap-8`,
                  children: [
                    (0, E.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-1 text-xs`,
                      children: [
                        (0, E.jsx)(`span`, {
                          className: `flex rounded-md px-1 py-0.5`,
                          style: { backgroundColor: `var(--gray-200)` },
                          children: (0, E.jsx)(A, {
                            variant: `light`,
                            small: !0,
                          }),
                        }),
                        (0, E.jsx)(n, {
                          id: `learningBlock.fitnessAndAdaptation.legend.light`,
                          defaultMessage: `Light wings · spotted ID`,
                        }),
                      ],
                    }),
                    (0, E.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-1 text-xs`,
                      children: [
                        (0, E.jsx)(`span`, {
                          className: `flex rounded-md px-1 py-0.5`,
                          style: { backgroundColor: `var(--gray-200)` },
                          children: (0, E.jsx)(A, {
                            variant: `dark`,
                            small: !0,
                          }),
                        }),
                        (0, E.jsx)(n, {
                          id: `learningBlock.fitnessAndAdaptation.legend.dark`,
                          defaultMessage: `Dark wings · banded ID`,
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = x(e),
          s = p([
            { value: 0, label: k(r, 0) },
            { value: 1, label: k(r, 1) },
          ]);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.fitnessAndAdaptation.controlsDescription`,
            defaultMessage: `Choose a selective background, then move through initial variation, selection, reproduction, and the later population.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.fitnessAndAdaptation.environmentControl`,
                  defaultMessage: `Selective environment`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a.environmentIndex,
                options: s,
                onChange: (e) =>
                  t(b(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.fitnessAndAdaptation.stageControl`,
                  defaultMessage: `Natural-selection stage`,
                }),
                ariaValueText: D(r, a.stageIndex),
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: a.stageIndex,
                onChange: (n) =>
                  t(
                    { ...e, stageIndex: Math.round(n) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = x(e),
          r = O(t, n.favoredVariant),
          a = O(t, n.otherVariant),
          o;
        switch (n.stageIndex) {
          case 1:
            o = t.formatMessage(
              {
                id: `learningBlock.fitnessAndAdaptation.caption.selection`,
                defaultMessage: `Predators spot {other} moths more easily, so more {favored} moths survive to reproduce.`,
              },
              { favored: r, other: a },
            );
            break;
          case 2:
            o = t.formatMessage(
              {
                id: `learningBlock.fitnessAndAdaptation.caption.reproduction`,
                defaultMessage: `More {favored} parents leave surviving offspring, giving that variant higher fitness.`,
              },
              { favored: r },
            );
            break;
          case 3:
            o = t.formatMessage(
              {
                id: `learningBlock.fitnessAndAdaptation.caption.laterPopulation`,
                defaultMessage: `The {favored} variant is now more common; the population, not an individual, changed.`,
              },
              { favored: r },
            );
            break;
          default:
            o = t.formatMessage({
              id: `learningBlock.fitnessAndAdaptation.caption.initialVariation`,
              defaultMessage: `Both heritable wing colors already occur; either can be passed to offspring.`,
            });
        }
        return (0, E.jsxs)(d, {
          children: [
            (0, E.jsx)(l, { content: D(t, n.stageIndex), variant: `title` }),
            (0, E.jsx)(l, { content: o }),
          ],
        });
      }));
  }))();
}
F();
export {
  P as FitnessAndAdaptationCaption,
  N as FitnessAndAdaptationControls,
  M as FitnessAndAdaptationVisualization,
};
//# sourceMappingURL=visualization-4cd641162a4d.js.map
