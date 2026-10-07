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
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./svg-arrow-110061980a04.js";
var y, b;
function x() {
  return (x = e(() => {
    ((y = (e) => ({
      initial_fuel_pathway:
        e.initial_fuel_pathway === `oil-and-natural-gas`
          ? `oil-and-natural-gas`
          : `coal`,
      stageIndex: Number.isFinite(e.stageIndex)
        ? Math.min(3, Math.max(0, Math.round(e.stageIndex)))
        : 0,
    })),
      (b = (e) => {
        let t = y(e);
        return {
          ...t,
          sourceY: [126, 151, 174, 186][t.stageIndex] ?? 126,
          overlyingLayers: [0, 2, 3, 4][t.stageIndex] ?? 0,
          transformed: t.stageIndex >= 2,
          finalDeposit: t.stageIndex === 3,
        };
      }));
  }))();
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = `_wideScene_ktzus_1`),
      (C = `_compactScene_ktzus_6`),
      (w = { wideScene: S, compactScene: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      _(),
      x(),
      T(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = `var(--gray-900)`),
      (N = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.stage.burial`,
              defaultMessage: `Burial under sediment`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.stage.heatPressure`,
              defaultMessage: `Heat and pressure over millions of years`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.stage.deposit`,
              defaultMessage: `Fossil-fuel deposit`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.stage.organisms`,
              defaultMessage: `Ancient organisms accumulate`,
            });
        }
      }),
      (P = (e, t) =>
        t === `coal`
          ? e.formatMessage({
              id: `learningBlock.fossilFuelFormation.pathway.coal`,
              defaultMessage: `Coal`,
            })
          : e.formatMessage({
              id: `learningBlock.fossilFuelFormation.pathway.oilGas`,
              defaultMessage: `Oil and natural gas`,
            })),
      (F = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.caption.burial`,
              defaultMessage: `Burial`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.caption.heatPressure`,
              defaultMessage: `Heat + pressure`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.caption.deposit`,
              defaultMessage: `Fossil-fuel deposit`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.caption.organisms`,
              defaultMessage: `Ancient organisms`,
            });
        }
      }),
      (I = (e, t, n) => {
        if (t === `coal`)
          switch (n) {
            case 1:
              return e.formatMessage({
                id: `learningBlock.fossilFuelFormation.summary.coal.burial`,
                defaultMessage: `Water and sediment bury the plant layer before it fully decays.`,
              });
            case 2:
              return e.formatMessage({
                id: `learningBlock.fossilFuelFormation.summary.coal.heatPressure`,
                defaultMessage: `Heat and pressure slowly change buried plant material over millions of years.`,
              });
            case 3:
              return e.formatMessage({
                id: `learningBlock.fossilFuelFormation.summary.coal.deposit`,
                defaultMessage: `A coal seam remains; replacing it would take millions of years.`,
              });
            default:
              return e.formatMessage({
                id: `learningBlock.fossilFuelFormation.summary.coal.organisms`,
                defaultMessage: `Swamp plants collect in oxygen-poor water and can become coal.`,
              });
          }
        switch (n) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.summary.oilGas.burial`,
              defaultMessage: `Sand and silt bury the marine remains as layers build above them.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.summary.oilGas.heatPressure`,
              defaultMessage: `Heat and pressure slowly turn buried marine remains into oil and gas.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.summary.oilGas.deposit`,
              defaultMessage: `Oil and gas fill pores in rock; replacing them takes millions of years.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.fossilFuelFormation.summary.oilGas.organisms`,
              defaultMessage: `Remains of tiny sea plants and animals settle on an ancient seafloor.`,
            });
        }
      }),
      (L = ({
        canvasWidth: e,
        className: t,
        pathway: n,
        stageIndex: r,
        sourceY: i,
        overlyingLayers: a,
        transformed: o,
        finalDeposit: s,
        isThumbnail: c,
      }) => {
        let l = n === `coal`,
          u = Math.max(0, i - 86 - 10),
          d = [k, O, k, O],
          f = l ? M : D,
          p = l ? 8 : 12,
          m = i + (s ? 22 : 13),
          h = Math.max(0, 220 - m),
          g = [0.28, 0.48, 0.68].map((t) => e * t);
        return (0, E.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `${t} h-full w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 ${e} 220`,
          children: [
            (0, E.jsx)(`rect`, {
              fill: `var(--bg-secondary)`,
              height: `220`,
              width: e,
            }),
            (0, E.jsx)(`rect`, {
              fill: l ? O : k,
              height: `86`,
              opacity: l ? 0.13 : 0.22,
              width: e,
            }),
            l
              ? null
              : (0, E.jsx)(`g`, {
                  fill: `none`,
                  opacity: `0.75`,
                  stroke: k,
                  strokeWidth: `2`,
                  children: Array.from(
                    { length: 5 },
                    (t, n) => 32 + (n * (e - 64)) / 4,
                  ).map((e) =>
                    (0, E.jsx)(
                      `path`,
                      { d: `M ${e} 43 q 8 -6 16 0 q 8 6 16 0` },
                      e,
                    ),
                  ),
                }),
            (0, E.jsx)(`rect`, {
              fill: `var(--bg-tertiary, var(--bg-secondary))`,
              height: `134`,
              width: e,
              y: `86`,
            }),
            Array.from({ length: a }, (t, n) => {
              let r = Math.max(1, a),
                i = 86 + (u / r) * n,
                o = u / r;
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    (0, E.jsx)(`rect`, {
                      fill: d[n] ?? O,
                      height: o,
                      opacity: 0.1 + n * 0.045,
                      width: e,
                      y: i,
                    }),
                    (0, E.jsx)(`path`, {
                      d: `M 0 ${i + o} H ${e}`,
                      stroke: j,
                      strokeWidth: `2`,
                    }),
                  ],
                },
                n,
              );
            }),
            h > 8
              ? (0, E.jsxs)(`g`, {
                  children: [
                    (0, E.jsx)(`rect`, {
                      fill: k,
                      height: h / 2,
                      opacity: `0.08`,
                      width: e,
                      y: m,
                    }),
                    (0, E.jsx)(`rect`, {
                      fill: O,
                      height: h / 2,
                      opacity: `0.1`,
                      width: e,
                      y: m + h / 2,
                    }),
                    (0, E.jsx)(`path`, {
                      d: `M 0 ${m + h / 2} H ${e}`,
                      stroke: j,
                      strokeWidth: `2`,
                    }),
                  ],
                })
              : null,
            l
              ? (0, E.jsxs)(`g`, {
                  children: [
                    r === 0
                      ? Array.from(
                          { length: 6 },
                          (t, n) => 42 + (n * (e - 84)) / 5,
                        ).map((e, t) =>
                          (0, E.jsxs)(
                            `g`,
                            {
                              transform: `translate(${e} 115)`,
                              children: [
                                (0, E.jsx)(`path`, {
                                  d: `M 0 0 V -50`,
                                  fill: `none`,
                                  stroke: O,
                                  strokeWidth: `4`,
                                }),
                                (0, E.jsx)(`path`, {
                                  d: `M 0 -38 C -18 -51 -25 -43 -22 -34 C -14 -30 -7 -31 0 -34 C 8 -47 17 -47 23 -39 C 17 -31 9 -30 0 -33`,
                                  fill: t % 2 == 0 ? O : k,
                                  opacity: `0.9`,
                                }),
                                (0, E.jsx)(`path`, {
                                  d: `M 0 -20 C -14 -31 -20 -25 -18 -18 C -11 -15 -5 -15 0 -17 C 7 -28 15 -28 19 -22 C 14 -16 7 -15 0 -17`,
                                  fill: O,
                                  opacity: `0.86`,
                                }),
                              ],
                            },
                            e,
                          ),
                        )
                      : null,
                    r === 0
                      ? (0, E.jsx)(`g`, {
                          fill: M,
                          opacity: `0.58`,
                          children: Array.from(
                            { length: 7 },
                            (t, n) => 28 + (n * (e - 56)) / 6,
                          ).map((e, t) =>
                            (0, E.jsx)(
                              `path`,
                              {
                                d: `M ${e} ${i} q 10 ${t % 2 == 0 ? -6 : 5} 22 0 q -10 8 -22 0 Z`,
                              },
                              e,
                            ),
                          ),
                        })
                      : null,
                  ],
                })
              : (0, E.jsx)(`g`, {
                  children:
                    r === 0
                      ? Array.from({ length: 14 }, (t, n) => {
                          let r = 28 + (n * (e - 56)) / 13,
                            i = 63 + (n % 3) * 14;
                          return (0, E.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, E.jsx)(`circle`, {
                                  cx: r,
                                  cy: i,
                                  fill: n % 2 == 0 ? D : O,
                                  opacity: `0.9`,
                                  r: `3.5`,
                                }),
                                (0, E.jsx)(`path`, {
                                  d: `M ${r + 5} ${i} q 5 -5 10 0 q -5 5 -10 0`,
                                  fill: k,
                                  opacity: `0.8`,
                                }),
                              ],
                            },
                            n,
                          );
                        })
                      : null,
                }),
            r === 1
              ? (0, E.jsx)(`g`, {
                  fill: f,
                  opacity: l ? 0.6 : 0.68,
                  children: Array.from({ length: p }, (t, n) => {
                    let r = l ? 22 + (n % 3) * 5 : 10 + (n % 2) * 5,
                      a = 22 + (n * (e - r - 44)) / (p - 1);
                    return (0, E.jsx)(
                      `path`,
                      {
                        d: `M ${a} ${i + (n % 2) * 3} q ${r / 2} -8 ${r} 0 q ${-r / 2} 8 ${-r} 0 Z`,
                      },
                      n,
                    );
                  }),
                })
              : null,
            r === 2
              ? (0, E.jsx)(`g`, {
                  fill: f,
                  opacity: l ? 0.78 : 0.8,
                  children: Array.from({ length: l ? 6 : 8 }, (t, n) => {
                    let r = l ? 45 : 31,
                      a = l ? 6 : 8,
                      o = 20 + (n * (e - r - 40)) / (a - 1);
                    return (0, E.jsx)(
                      `path`,
                      {
                        d: `M ${o} ${i} q ${r * 0.25} -7 ${r * 0.48} -2 q ${r * 0.25} 3 ${r * 0.52} -1 v 7 q ${-r * 0.28} 4 ${-r * 0.56} 0 q ${-r * 0.24} 2 ${-r * 0.44} -1 Z`,
                      },
                      n,
                    );
                  }),
                })
              : null,
            s && l
              ? (0, E.jsxs)(`g`, {
                  transform: `scale(${e / 360} 1)`,
                  children: [
                    (0, E.jsx)(`path`, {
                      d: `M 18 ${i + 3} q 31 -6 63 0 q 29 4 58 -1 q 34 -4 67 2 q 26 3 52 -1 q 34 -4 84 0 v 15 H 18 Z`,
                      fill: M,
                      opacity: `0.94`,
                      stroke: j,
                      strokeWidth: `1.5`,
                    }),
                    (0, E.jsx)(`path`, {
                      d: `M 20 ${i + 10} q 40 5 80 0 q 40 -4 80 1 q 40 4 80 -1 q 38 -4 78 1`,
                      fill: `none`,
                      opacity: `0.3`,
                      stroke: j,
                      strokeWidth: `1.5`,
                    }),
                  ],
                })
              : null,
            s && !l
              ? (0, E.jsxs)(`g`, {
                  children: [
                    (0, E.jsx)(`rect`, {
                      fill: k,
                      height: `20`,
                      opacity: `0.32`,
                      width: e,
                      y: i,
                    }),
                    Array.from({ length: 19 }, (t, n) => {
                      let r = 16 + (n * (e - 32)) / 18,
                        a = i + 7 + (n % 2) * 7;
                      return (0, E.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, E.jsx)(`ellipse`, {
                              cx: r,
                              cy: a,
                              fill: n % 3 == 0 ? k : A,
                              rx: n % 3 == 0 ? 3 : 2.5,
                              ry: n % 3 == 0 ? 2 : 3.5,
                            }),
                            n % 4 == 0
                              ? (0, E.jsx)(`path`, {
                                  d: `M ${r + 4} ${i + 2} l 3 4 l -2 4`,
                                  fill: `none`,
                                  stroke: j,
                                  strokeWidth: `1.5`,
                                })
                              : null,
                          ],
                        },
                        n,
                      );
                    }),
                    (0, E.jsx)(`path`, {
                      d: `M 0 ${i + 20} H ${e}`,
                      stroke: j,
                      strokeWidth: `2`,
                    }),
                  ],
                })
              : null,
            o && !c
              ? (0, E.jsxs)(`g`, {
                  children: [
                    g.map((e) =>
                      (0, E.jsx)(
                        v,
                        {
                          anchor: { x: e, y: 94 },
                          color: O,
                          maxLength: 58,
                          minLength: 28,
                          size: 1,
                          strokeWidth: 2.5,
                          toward: { x: e, y: i - 13 },
                        },
                        e,
                      ),
                    ),
                    g.map((e) =>
                      (0, E.jsx)(
                        v,
                        {
                          anchor: { x: e, y: 217 },
                          color: A,
                          maxLength: 42,
                          minLength: 14,
                          size: 1,
                          strokeWidth: 2.5,
                          toward: { x: e, y: i + (s ? 8 : 5) },
                        },
                        e,
                      ),
                    ),
                  ],
                })
              : null,
          ],
        });
      }),
      (R = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = b(e),
          o = a.initial_fuel_pathway === `coal`,
          s = o
            ? a.stageIndex === 0
              ? i.formatMessage({
                  id: `learningBlock.fossilFuelFormation.visual.ancientPlants`,
                  defaultMessage: `Ancient plants`,
                })
              : a.finalDeposit
                ? i.formatMessage({
                    id: `learningBlock.fossilFuelFormation.visual.coalSeam`,
                    defaultMessage: `Coal seam`,
                  })
                : i.formatMessage({
                    id: `learningBlock.fossilFuelFormation.visual.plantRemains`,
                    defaultMessage: `Plant remains`,
                  })
            : a.stageIndex === 0
              ? i.formatMessage({
                  id: `learningBlock.fossilFuelFormation.visual.tinyMarineOrganisms`,
                  defaultMessage: `Tiny marine organisms`,
                })
              : a.finalDeposit
                ? i.formatMessage({
                    id: `learningBlock.fossilFuelFormation.visual.oilGasRock`,
                    defaultMessage: `Oil + gas in rock`,
                  })
                : i.formatMessage({
                    id: `learningBlock.fossilFuelFormation.visual.marineRemains`,
                    defaultMessage: `Marine remains`,
                  }),
          c = i.formatMessage(
            {
              id: `learningBlock.fossilFuelFormation.visual.aria`,
              defaultMessage: `{pathway} formation, {stage}. {summary}`,
            },
            {
              pathway: P(i, a.initial_fuel_pathway),
              stage: N(i, a.stageIndex),
              summary: I(i, a.initial_fuel_pathway, a.stageIndex),
            },
          ),
          l = n === `thumbnail`;
        return (0, E.jsx)(`div`, {
          "aria-label": c,
          "data-learning-block-wide-width": `full`,
          className: `text-token-text-primary relative mx-auto h-full w-full max-w-[720px]`,
          role: `img`,
          style: { height: l ? `100%` : 264 },
          children: (0, E.jsx)(`div`, {
            className: l ? `h-full w-full` : `h-full w-full px-6 pb-6`,
            children: (0, E.jsxs)(`div`, {
              className: `relative h-full w-full`,
              children: [
                (0, E.jsx)(L, {
                  canvasWidth: 360,
                  className: w.compactScene,
                  finalDeposit: a.finalDeposit,
                  isThumbnail: l,
                  overlyingLayers: a.overlyingLayers,
                  pathway: a.initial_fuel_pathway,
                  sourceY: a.sourceY,
                  stageIndex: a.stageIndex,
                  transformed: a.transformed,
                }),
                (0, E.jsx)(L, {
                  canvasWidth: 680,
                  className: w.wideScene,
                  finalDeposit: a.finalDeposit,
                  isThumbnail: l,
                  overlyingLayers: a.overlyingLayers,
                  pathway: a.initial_fuel_pathway,
                  sourceY: a.sourceY,
                  stageIndex: a.stageIndex,
                  transformed: a.transformed,
                }),
                l
                  ? null
                  : (0, E.jsxs)(E.Fragment, {
                      children: [
                        (0, E.jsxs)(`div`, {
                          className: `pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2`,
                          children: [
                            (0, E.jsx)(`span`, {
                              className: `text-token-text-primary text-xs font-semibold`,
                              children: o
                                ? (0, E.jsx)(t, {
                                    id: `learningBlock.fossilFuelFormation.visual.swamp`,
                                    defaultMessage: `Ancient swamp`,
                                  })
                                : (0, E.jsx)(t, {
                                    id: `learningBlock.fossilFuelFormation.visual.ocean`,
                                    defaultMessage: `Ancient ocean`,
                                  }),
                            }),
                            a.transformed
                              ? (0, E.jsx)(`span`, {
                                  className: `text-token-text-primary text-right text-xs font-semibold`,
                                  children: (0, E.jsx)(t, {
                                    id: `learningBlock.fossilFuelFormation.visual.time`,
                                    defaultMessage: `Millions of years`,
                                  }),
                                })
                              : null,
                          ],
                        }),
                        a.overlyingLayers > 0
                          ? (0, E.jsx)(h, {
                              "aria-hidden": !0,
                              className: `pointer-events-none absolute right-0 z-10`,
                              contentClassName: `text-token-text-secondary text-xs font-semibold`,
                              fill: j,
                              pointerSide: `bottom`,
                              style: { top: `39%` },
                              children: o
                                ? (0, E.jsx)(t, {
                                    id: `learningBlock.fossilFuelFormation.visual.sedimentRock`,
                                    defaultMessage: `Sediment + rock`,
                                  })
                                : (0, E.jsx)(t, {
                                    id: `learningBlock.fossilFuelFormation.visual.sandSiltRock`,
                                    defaultMessage: `Sand, silt + rock`,
                                  }),
                            })
                          : null,
                        (0, E.jsx)(h, {
                          "aria-hidden": !0,
                          className: `pointer-events-none absolute left-0 z-10`,
                          contentClassName: `text-token-text-primary text-xs font-semibold`,
                          fill: j,
                          pointerSide: `bottom`,
                          style: {
                            top: `${(a.sourceY / 220) * 100}%`,
                            transform: `translateY(-100%)`,
                          },
                          children: s,
                        }),
                        a.transformed
                          ? (0, E.jsx)(h, {
                              "aria-hidden": !0,
                              className: `pointer-events-none absolute right-0 bottom-0 z-10`,
                              contentClassName: `text-token-text-primary text-xs font-semibold`,
                              fill: j,
                              pointerSide: `left`,
                              children: (0, E.jsx)(t, {
                                id: `learningBlock.fossilFuelFormation.visual.heatPressure`,
                                defaultMessage: `Heat + pressure`,
                              }),
                            })
                          : null,
                      ],
                    }),
              ],
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = y(e),
          s = f([
            { value: 0, label: P(i, `coal`) },
            { value: 1, label: P(i, `oil-and-natural-gas`) },
          ]);
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.fossilFuelFormation.controls.description`,
            defaultMessage: `Choose a fuel pathway, then move the formation slider to follow the source organisms through burial and transformation.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.fossilFuelFormation.controls.pathway`,
                  defaultMessage: `Fuel pathway`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: o.initial_fuel_pathway === `coal` ? 0 : 1,
                options: s,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      initial_fuel_pathway:
                        e === 1 ? `oil-and-natural-gas` : `coal`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.fossilFuelFormation.controls.stage`,
                  defaultMessage: `Formation stage`,
                }),
                ariaValueText: N(i, o.stageIndex),
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stageIndex: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e);
        return (0, E.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(c, { content: F(t, n.stageIndex), variant: `title` }),
            (0, E.jsx)(c, {
              content: I(t, n.initial_fuel_pathway, n.stageIndex),
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  B as FossilFuelFormationCaption,
  z as FossilFuelFormationControls,
  R as FossilFuelFormationVisualization,
};
//# sourceMappingURL=visualization-f29f05ff1b03.js.map
