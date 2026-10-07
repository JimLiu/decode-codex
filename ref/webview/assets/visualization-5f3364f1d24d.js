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
import {
  a as h,
  o as g,
  u as _,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { n as b, t as x } from "./type-81172b31949f.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    (x(),
      (S = b.parameters.initial_mechanism.allowedValues),
      (C = b.parameters.initial_change.allowedValues),
      (w = { min: 0, max: 4, step: 1 }),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e) => {
        let t = S.includes(e.initial_mechanism)
            ? e.initial_mechanism
            : b.parameters.initial_mechanism.defaultValue,
          n = C.includes(e.initial_change)
            ? e.initial_change
            : b.parameters.initial_change.defaultValue,
          r = T(
            Math.round(
              typeof e.stepIndex == `number` && Number.isFinite(e.stepIndex)
                ? e.stepIndex
                : w.max,
            ),
            w.min,
            w.max,
          ),
          i = t !== `radiative-response`;
        return {
          initial_mechanism: t,
          initial_change: n,
          stepIndex: r,
          reinforcing: i,
          returnedChange: i ? n : n === `warming` ? `cooling` : `warming`,
        };
      }));
  }))();
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = `_loopSign_134g0_1`), (k = { loopSign: O }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      v(),
      D(),
      A(),
      (j = i()),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-accent-surface)`),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--text-primary)`),
      (R = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (z = (e, t) => {
        switch (t.initial_mechanism) {
          case `ice-albedo`:
            return e.formatMessage({
              id: `learningBlock.climateFeedbackLoops.mechanism.iceAlbedo`,
              defaultMessage: `Ice-albedo`,
            });
          case `water-vapor`:
            return e.formatMessage({
              id: `learningBlock.climateFeedbackLoops.mechanism.waterVapor`,
              defaultMessage: `Water vapor`,
            });
          case `radiative-response`:
            return e.formatMessage({
              id: `learningBlock.climateFeedbackLoops.mechanism.radiativeResponse`,
              defaultMessage: `Radiative response`,
            });
        }
      }),
      (B = (e, t) =>
        t === `warming`
          ? e.formatMessage({
              id: `learningBlock.climateFeedbackLoops.change.warming`,
              defaultMessage: `Warming`,
            })
          : e.formatMessage({
              id: `learningBlock.climateFeedbackLoops.change.cooling`,
              defaultMessage: `Cooling`,
            })),
      (V = (e, t) => {
        let n = t.initial_change === `warming`,
          r = B(e, t.initial_change);
        return t.initial_mechanism === `ice-albedo`
          ? [
              r,
              n
                ? e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.lessIce`,
                    defaultMessage: `Less snow & ice`,
                  })
                : e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.moreIce`,
                    defaultMessage: `More snow & ice`,
                  }),
              n
                ? e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.lowerReflectivity`,
                    defaultMessage: `Lower albedo`,
                  })
                : e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.higherReflectivity`,
                    defaultMessage: `Higher albedo`,
                  }),
              n
                ? e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.moreSunlight`,
                    defaultMessage: `More sunlight absorbed`,
                  })
                : e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.node.lessSunlight`,
                    defaultMessage: `Less sunlight absorbed`,
                  }),
            ]
          : t.initial_mechanism === `water-vapor`
            ? [
                r,
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.moreVapor`,
                      defaultMessage: `More water vapor`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.lessVapor`,
                      defaultMessage: `Less water vapor`,
                    }),
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.moreIrRetained`,
                      defaultMessage: `More infrared trapped`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.lessIrRetained`,
                      defaultMessage: `Less infrared trapped`,
                    }),
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.strongerGreenhouse`,
                      defaultMessage: `Stronger greenhouse`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.weakerGreenhouse`,
                      defaultMessage: `Weaker greenhouse`,
                    }),
              ]
            : [
                r,
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.moreIrEmitted`,
                      defaultMessage: `More infrared emitted`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.lessIrEmitted`,
                      defaultMessage: `Less infrared emitted`,
                    }),
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.moreEnergyLost`,
                      defaultMessage: `More energy to space`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.lessEnergyLost`,
                      defaultMessage: `Less energy to space`,
                    }),
                n
                  ? e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.coolingTendency`,
                      defaultMessage: `Cooling tendency`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.climateFeedbackLoops.node.warmingTendency`,
                      defaultMessage: `Warming tendency`,
                    }),
              ];
      }),
      (H = (e, t) => {
        let n = V(e, t);
        return t.stepIndex === 0
          ? t.initial_change === `warming`
            ? e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.stage.initialWarming`,
                defaultMessage: `Initial warming`,
              })
            : e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.stage.initialCooling`,
                defaultMessage: `Initial cooling`,
              })
          : t.stepIndex < 4
            ? n[t.stepIndex]
            : t.reinforcing
              ? e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.stage.reinforcing`,
                  defaultMessage: `Reinforcing feedback`,
                })
              : e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.stage.balancing`,
                  defaultMessage: `Balancing response`,
                });
      }),
      (U = (e, t) => {
        if (t.stepIndex === 0)
          return t.initial_change === `warming`
            ? e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.initialWarming`,
                defaultMessage: `Warming starts the loop.`,
              })
            : e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.initialCooling`,
                defaultMessage: `Cooling starts the loop.`,
              });
        if (t.stepIndex < 4) {
          if (t.initial_mechanism === `ice-albedo`) {
            if (t.initial_change === `warming`)
              switch (t.stepIndex) {
                case 1:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.iceWarmingOne`,
                    defaultMessage: `Warming reduces snow and sea ice.`,
                  });
                case 2:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.iceWarmingTwo`,
                    defaultMessage: `Less ice lowers reflectivity.`,
                  });
                case 3:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.iceWarmingThree`,
                    defaultMessage: `Lower albedo absorbs more sunlight.`,
                  });
              }
            switch (t.stepIndex) {
              case 1:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.iceCoolingOne`,
                  defaultMessage: `Cooling expands snow and sea ice.`,
                });
              case 2:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.iceCoolingTwo`,
                  defaultMessage: `More ice raises reflectivity.`,
                });
              case 3:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.iceCoolingThree`,
                  defaultMessage: `Higher albedo absorbs less sunlight.`,
                });
            }
          }
          if (t.initial_mechanism === `water-vapor`) {
            if (t.initial_change === `warming`)
              switch (t.stepIndex) {
                case 1:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.vaporWarmingOne`,
                    defaultMessage: `Warming increases water vapor.`,
                  });
                case 2:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.vaporWarmingTwo`,
                    defaultMessage: `More vapor traps more infrared.`,
                  });
                case 3:
                  return e.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.caption.vaporWarmingThree`,
                    defaultMessage: `Trapped infrared adds warming.`,
                  });
              }
            switch (t.stepIndex) {
              case 1:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.vaporCoolingOne`,
                  defaultMessage: `Cooling reduces water vapor.`,
                });
              case 2:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.vaporCoolingTwo`,
                  defaultMessage: `Less vapor traps less infrared.`,
                });
              case 3:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.vaporCoolingThree`,
                  defaultMessage: `Less trapped infrared weakens warming.`,
                });
            }
          }
          if (t.initial_change === `warming`)
            switch (t.stepIndex) {
              case 1:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.radiativeWarmingOne`,
                  defaultMessage: `Warming increases infrared emission.`,
                });
              case 2:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.radiativeWarmingTwo`,
                  defaultMessage: `More infrared escapes to space.`,
                });
              case 3:
                return e.formatMessage({
                  id: `learningBlock.climateFeedbackLoops.caption.radiativeWarmingThree`,
                  defaultMessage: `Energy loss creates a cooling tendency.`,
                });
            }
          switch (t.stepIndex) {
            case 1:
              return e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.radiativeCoolingOne`,
                defaultMessage: `Cooling reduces infrared emission.`,
              });
            case 2:
              return e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.radiativeCoolingTwo`,
                defaultMessage: `Less infrared escapes to space.`,
              });
            case 3:
              return e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.radiativeCoolingThree`,
                defaultMessage: `Reduced energy loss creates a warming tendency.`,
              });
          }
        }
        return t.reinforcing
          ? t.returnedChange === `warming`
            ? e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.closedReinforcingWarming`,
                defaultMessage: `Further warming reinforces it.`,
              })
            : e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.closedReinforcingCooling`,
                defaultMessage: `Further cooling reinforces it.`,
              })
          : t.returnedChange === `cooling`
            ? e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.closedBalancingCooling`,
                defaultMessage: `Cooling opposes warming.`,
              })
            : e.formatMessage({
                id: `learningBlock.climateFeedbackLoops.caption.closedBalancingWarming`,
                defaultMessage: `Warming opposes cooling.`,
              });
      }),
      (W = ({
        className: e,
        width: t,
        height: n,
        text: r,
        active: i,
        revealed: a,
        color: o,
      }) =>
        (0, j.jsx)(`div`, {
          className: `absolute z-10 ${e}`,
          style: { opacity: a ? 1 : 0.62 },
          children: (0, j.jsx)(g, {
            "aria-hidden": !0,
            bodyHeight: n,
            bodyWidth: t,
            contentClassName: `text-xs ${i ? `font-semibold` : ``}`,
            contentStyle: { color: i ? M : L },
            fill: i ? N : R,
            paddingX: 6,
            radius: 12,
            stroke: i ? M : o,
            strokeWidth: i ? 2 : 1,
            ...h,
            children: (0, j.jsx)(`span`, {
              className: `inline-flex min-w-0 items-center justify-center text-center whitespace-normal`,
              style: { width: t - 12, overflowWrap: `anywhere` },
              children: r,
            }),
          }),
        })),
      (G = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = V(n, i),
          o = t === `thumbnail`,
          s = o ? 4 : i.stepIndex,
          c = (e) => s === e,
          l = (e) => o || s >= e,
          u = (e) => (o || s >= e ? (c(e) ? 1 : 0.82) : 0.62),
          d = i.reinforcing
            ? n.formatMessage({
                id: `learningBlock.climateFeedbackLoops.loop.reinforcing`,
                defaultMessage: `Reinforcing (+)`,
              })
            : n.formatMessage({
                id: `learningBlock.climateFeedbackLoops.loop.balancing`,
                defaultMessage: `Balancing (−)`,
              }),
          f = {
            mechanism: z(n, i),
            initial: a[0],
            first: a[1],
            second: a[2],
            third: a[3],
            returned: B(n, i.returnedChange),
            classification: d,
          },
          p = o
            ? n.formatMessage(
                {
                  id: `learningBlock.climateFeedbackLoops.thumbnailAriaLabel`,
                  defaultMessage: `{mechanism} climate loop: {initial} to {first}, {second}, {third}, and back to {returned}. {classification}.`,
                },
                f,
              )
            : n.formatMessage(
                {
                  id: `learningBlock.climateFeedbackLoops.visualizationAriaLabel`,
                  defaultMessage: `{mechanism} climate loop: {initial} to {first}, {second}, {third}, and back to {returned}. {classification}. Selected step: {step}.`,
                },
                { ...f, step: H(n, i) },
              );
        return o
          ? (0, j.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, j.jsxs)(`svg`, {
                viewBox: `0 0 120 120`,
                role: `img`,
                "aria-label": p,
                className: `h-full w-full`,
                "data-climate-feedback-stage": s,
                children: [
                  (0, j.jsx)(y, {
                    path: `M 58 18 C 88 17 106 36 103 58`,
                    endTangent: {
                      from: { x: 104, y: 49 },
                      to: { x: 103, y: 58 },
                    },
                    variant: `roundedArrowAccent`,
                    color: P,
                    strokeWidth: 4,
                    arrowHeadLength: 9,
                    arrowHeadHalfWidth: 4,
                  }),
                  (0, j.jsx)(y, {
                    path: `M 101 68 C 94 98 68 107 48 100`,
                    endTangent: {
                      from: { x: 57, y: 103 },
                      to: { x: 48, y: 100 },
                    },
                    variant: `roundedArrowAccent`,
                    color: F,
                    strokeWidth: 4,
                    arrowHeadLength: 9,
                    arrowHeadHalfWidth: 4,
                  }),
                  (0, j.jsx)(y, {
                    path: `M 39 95 C 14 84 10 54 21 38`,
                    endTangent: {
                      from: { x: 17, y: 46 },
                      to: { x: 21, y: 38 },
                    },
                    variant: `roundedArrowAccent`,
                    color: I,
                    strokeWidth: 4,
                    arrowHeadLength: 9,
                    arrowHeadHalfWidth: 4,
                  }),
                  (0, j.jsx)(`circle`, {
                    cx: 60,
                    cy: 60,
                    r: 23,
                    fill: N,
                    stroke: M,
                  }),
                  (0, j.jsx)(y, {
                    path: i.reinforcing
                      ? `M 49 62 L 71 62 M 60 51 L 60 73`
                      : `M 49 62 L 71 62`,
                    variant: `solidAccent`,
                    color: M,
                    strokeWidth: 4,
                  }),
                ],
              }),
            })
          : (0, j.jsx)(`div`, {
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-5`,
              children: (0, j.jsxs)(`div`, {
                role: `img`,
                "aria-label": p,
                className: `relative h-[220px] w-full max-w-[560px] sm:h-[236px]`,
                "data-climate-feedback-stage": s,
                children: [
                  (0, j.jsxs)(`svg`, {
                    viewBox: `0 0 440 250`,
                    "aria-hidden": `true`,
                    preserveAspectRatio: `none`,
                    className: `absolute inset-0 hidden h-full w-full sm:block`,
                    children: [
                      (0, j.jsx)(y, {
                        path: `M 290 40 C 328 44 352 60 365 84`,
                        endTangent: {
                          from: { x: 360, y: 74 },
                          to: { x: 365, y: 84 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(1) ? M : P,
                        opacity: u(1),
                        strokeWidth: c(1) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 367 166 C 352 193 329 207 300 209`,
                        endTangent: {
                          from: { x: 311, y: 209 },
                          to: { x: 300, y: 209 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(2) ? M : F,
                        opacity: u(2),
                        strokeWidth: c(2) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 140 209 C 111 206 88 193 73 166`,
                        endTangent: {
                          from: { x: 78, y: 176 },
                          to: { x: 73, y: 166 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(3) ? M : I,
                        opacity: u(3),
                        strokeWidth: c(3) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 75 84 C 89 59 112 44 150 40`,
                        endTangent: {
                          from: { x: 138, y: 41 },
                          to: { x: 150, y: 40 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(4) ? M : P,
                        opacity: u(4),
                        strokeWidth: c(4) ? 4.5 : 3,
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`svg`, {
                    viewBox: `0 0 440 250`,
                    "aria-hidden": `true`,
                    preserveAspectRatio: `none`,
                    className: `absolute inset-0 h-full w-full sm:hidden`,
                    children: [
                      (0, j.jsx)(y, {
                        path: `M 336 41 C 369 44 388 61 392 86`,
                        endTangent: {
                          from: { x: 391, y: 76 },
                          to: { x: 392, y: 86 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(1) ? M : P,
                        opacity: u(1),
                        strokeWidth: c(1) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 392 164 C 387 190 369 205 348 208`,
                        endTangent: {
                          from: { x: 358, y: 207 },
                          to: { x: 348, y: 208 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(2) ? M : F,
                        opacity: u(2),
                        strokeWidth: c(2) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 92 208 C 70 204 53 189 48 164`,
                        endTangent: {
                          from: { x: 49, y: 175 },
                          to: { x: 48, y: 164 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(3) ? M : I,
                        opacity: u(3),
                        strokeWidth: c(3) ? 4.5 : 3,
                      }),
                      (0, j.jsx)(y, {
                        path: `M 48 86 C 52 61 71 44 104 41`,
                        endTangent: {
                          from: { x: 93, y: 42 },
                          to: { x: 104, y: 41 },
                        },
                        variant: `roundedArrowAccent`,
                        color: c(4) ? M : P,
                        opacity: u(4),
                        strokeWidth: c(4) ? 4.5 : 3,
                      }),
                    ],
                  }),
                  (0, j.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `${k.loopSign} absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center`,
                    style: {
                      background: N,
                      border: `2px solid ${s === 4 ? M : R}`,
                    },
                    children: (0, j.jsx)(`span`, {
                      className: `text-lg font-semibold`,
                      style: { color: M },
                      children: i.reinforcing ? `+` : `−`,
                    }),
                  }),
                  (0, j.jsx)(W, {
                    className: `top-0 left-1/2 -translate-x-1/2`,
                    width: 148,
                    height: 34,
                    text: a[0],
                    active: c(0) || c(4),
                    revealed: !0,
                    color: P,
                  }),
                  (0, j.jsx)(W, {
                    className: `top-1/2 right-0 -translate-y-1/2`,
                    width: 108,
                    height: 56,
                    text: a[1],
                    active: c(1),
                    revealed: l(1),
                    color: F,
                  }),
                  (0, j.jsx)(W, {
                    className: `bottom-0 left-1/2 -translate-x-1/2`,
                    width: 168,
                    height: 46,
                    text: a[2],
                    active: c(2),
                    revealed: l(2),
                    color: I,
                  }),
                  (0, j.jsx)(W, {
                    className: `top-1/2 left-0 -translate-y-1/2`,
                    width: 108,
                    height: 56,
                    text: a[3],
                    active: c(3),
                    revealed: l(3),
                    color: P,
                  }),
                ],
              }),
            });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(e),
          s = f(
            S.map((e, t) => ({
              value: t,
              label: z(i, { ...o, initial_mechanism: e }),
            })),
          ),
          c = f(C.map((e, t) => ({ value: t, label: B(i, e) }))),
          u = (e) => {
            n((t) => {
              let n = E({ ...t, ...e });
              return {
                initial_mechanism: n.initial_mechanism,
                initial_change: n.initial_change,
                stepIndex: n.stepIndex,
              };
            }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.climateFeedbackLoops.control.description`,
            defaultMessage: `Choose a climate mechanism and an initial warming or cooling, then move through the stages to trace each response back to temperature.`,
          }),
          children: (0, j.jsx)(`div`, {
            children: (0, j.jsx)(m, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.control.mechanism`,
                    defaultMessage: `Climate mechanism`,
                  }),
                  min: 0,
                  max: s.length - 1,
                  step: 1,
                  value: S.indexOf(o.initial_mechanism),
                  options: s,
                  onChange: (e) => u({ initial_mechanism: S[e] }),
                },
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.control.initialChange`,
                    defaultMessage: `Initial temperature change`,
                  }),
                  min: 0,
                  max: c.length - 1,
                  step: 1,
                  value: C.indexOf(o.initial_change),
                  options: c,
                  onChange: (e) => u({ initial_change: C[e] }),
                },
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.climateFeedbackLoops.control.stage`,
                    defaultMessage: `Causal-loop stage`,
                  }),
                  ariaValueText: H(i, o),
                  min: w.min,
                  max: w.max,
                  step: w.step,
                  value: o.stepIndex,
                  sliderStyle: `stepped`,
                  formatValueForInput: () => ``,
                  onChange: (e) => u({ stepIndex: e }),
                },
              ],
            }),
          }),
        });
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e);
        return (0, j.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, j.jsx)(c, { content: H(t, n), variant: `title` }),
            (0, j.jsx)(c, { content: U(t, n) }),
          ],
        });
      }));
  }))();
}
J();
export {
  q as ClimateFeedbackLoopsCaption,
  K as ClimateFeedbackLoopsControls,
  G as ClimateFeedbackLoopsVisualization,
};
//# sourceMappingURL=visualization-5f3364f1d24d.js.map
