import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { n as b, r as x, t as S } from "./model-3074940ffbb8.js";
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_diagram_inv50_1`), (w = { diagram: C }));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      v(),
      g(),
      b(),
      T(),
      (E = i()),
      (D = f([
        { value: 0, label: `Aldehyde` },
        { value: 1, label: `Ketone` },
      ])),
      (O = t({
        aldehyde: {
          id: `learningBlocks.carbonylAddition.substrate.aldehyde`,
          defaultMessage: `Aldehyde`,
        },
        ketone: {
          id: `learningBlocks.carbonylAddition.substrate.ketone`,
          defaultMessage: `Ketone`,
        },
      })),
      (k = ({ color: e, latex: t, opacity: n = 1, x: r, y: i }) =>
        (0, E.jsx)(`div`, {
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-lg`,
          style: {
            color: e ?? `var(--text-primary)`,
            left: `${(r / 400) * 100}%`,
            opacity: n,
            top: `${(i / 186) * 100}%`,
          },
          children: (0, E.jsx)(u, { latex: t }),
        })),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { substrateClass: i, stage: a } = x(e),
          o = i === `ketone`,
          s = t === `thumbnail`,
          c = a === 1,
          l = a === 3,
          u = l,
          d = l,
          f = a === 2 ? 0.56 : 1,
          p = a === 0 ? 0.38 : a === 1 ? 0.68 : 1,
          m = `var(--learning-block-accent)`,
          h = `var(--learning-block-color-primary)`,
          g = `var(--learning-block-color-companion)`,
          v = o ? `R'` : `H`,
          b = n.formatMessage(O[i]),
          S = [
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.visual.reactants`,
              defaultMessage: `The planar carbonyl is polarized: oxygen is delta minus and carbon is delta plus; the separate nucleophile approaches carbon.`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.visual.attack`,
              defaultMessage: `The nucleophile lone pair moves to carbon while the carbon-oxygen pi pair moves onto oxygen, forming the carbon-nucleophile bond.`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.visual.alkoxide`,
              defaultMessage: `The tetrahedral alkoxide has a carbon-oxygen single bond, negative oxygen, and a new carbon-nucleophile bond.`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.visual.product`,
              defaultMessage: `The tetrahedral alkoxide is protonated at oxygen to give OH; the carbon-nucleophile and carbon-oxygen single bonds remain in the neutral alcohol.`,
            }),
          ][a],
          C = n.formatMessage(
            {
              id: `learningBlocks.carbonylAddition.visual.aria`,
              defaultMessage: `Nucleophilic addition to the {substrate}. {stage}`,
            },
            { substrate: b, stage: S },
          );
        if (s) {
          let e = a >= 2;
          return (0, E.jsx)(`div`, {
            "aria-label": C,
            className: `text-token-text-primary relative mx-auto w-full`,
            role: `img`,
            style: { height: 76, maxWidth: 80 },
            children: (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 80 76`,
              children: [
                (0, E.jsx)(_, {
                  color: h,
                  from: { x: 42, y: 37 },
                  to: { x: 42, y: 20 },
                }),
                e
                  ? null
                  : (0, E.jsx)(_, {
                      color: h,
                      from: { x: 46, y: 37 },
                      to: { x: 46, y: 20 },
                    }),
                (0, E.jsx)(_, {
                  from: { x: 40, y: 42 },
                  to: { x: 27, y: 57 },
                  variant: `solidNeutral`,
                }),
                (0, E.jsx)(_, {
                  from: { x: 47, y: 42 },
                  to: { x: 61, y: 56 },
                  variant: `solidNeutral`,
                }),
                (0, E.jsx)(`circle`, { cx: `44`, cy: `15`, fill: h, r: `3` }),
                (0, E.jsx)(`circle`, { cx: `14`, cy: `39`, fill: g, r: `2.5` }),
                (0, E.jsx)(`circle`, { cx: `20`, cy: `39`, fill: g, r: `1.5` }),
                (0, E.jsx)(`circle`, {
                  cx: `63`,
                  cy: `59`,
                  fill: `var(--text-secondary)`,
                  r: o ? 2.5 : 1.5,
                }),
                e
                  ? (0, E.jsx)(_, {
                      color: g,
                      from: { x: 39, y: 40 },
                      to: { x: 23, y: 39 },
                    })
                  : (0, E.jsx)(_, {
                      color: g,
                      dashArray: `2 3`,
                      from: { x: 24, y: 39 },
                      opacity: 0.85,
                      to: { x: 34, y: 39 },
                      variant: `guideDashed`,
                    }),
                c
                  ? (0, E.jsx)(y, {
                      color: m,
                      endTangent: {
                        from: { x: 31, y: 30 },
                        to: { x: 38, y: 35 },
                      },
                      path: `M 20 33 C 25 23, 32 25, 38 35`,
                      variant: `roundedArrowAccent`,
                    })
                  : null,
              ],
            }),
          });
        }
        let T = u
            ? n.formatMessage({
                id: `learningBlocks.carbonylAddition.visual.leftAlkoxide`,
                defaultMessage: `Tetrahedral alkoxide`,
              })
            : n.formatMessage({
                id: `learningBlocks.carbonylAddition.visual.leftTitle`,
                defaultMessage: `Planar carbonyl`,
              }),
          D = d
            ? n.formatMessage({
                id: `learningBlocks.carbonylAddition.visual.rightAlcohol`,
                defaultMessage: `Alcohol product`,
              })
            : n.formatMessage({
                id: `learningBlocks.carbonylAddition.visual.rightTitle`,
                defaultMessage: `Tetrahedral alkoxide`,
              });
        return (0, E.jsx)(`div`, {
          "aria-label": C,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-5`,
          role: `img`,
          children: (0, E.jsxs)(`div`, {
            className: `w-full`,
            style: { maxWidth: 620 },
            children: [
              (0, E.jsxs)(`div`, {
                className: `text-token-text-secondary grid min-h-6 grid-cols-2 items-start text-center text-xs font-semibold`,
                children: [
                  (0, E.jsx)(`div`, { style: { opacity: f }, children: T }),
                  (0, E.jsx)(`div`, { style: { opacity: p }, children: D }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `${w.diagram} relative w-full`,
                children: [
                  (0, E.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 400 186`,
                    children: [
                      u
                        ? (0, E.jsxs)(E.Fragment, {
                            children: [
                              (0, E.jsx)(_, {
                                color: h,
                                from: { x: 108, y: 86 },
                                opacity: f,
                                to: { x: 108, y: 53 },
                              }),
                              (0, E.jsx)(_, {
                                color: g,
                                from: { x: 99, y: 103 },
                                opacity: f,
                                to: { x: 66, y: 121 },
                              }),
                              (0, E.jsx)(_, {
                                color: `var(--text-secondary)`,
                                dashArray: `3 3`,
                                from: { x: 116, y: 101 },
                                opacity: 0.78,
                                strokeWidth: 1.5,
                                to: { x: 145, y: 121 },
                                variant: `guideDashed`,
                              }),
                              (0, E.jsx)(`path`, {
                                d: `M 106 111 L 115 151 L 106 151 Z`,
                                fill: `var(--text-primary)`,
                                opacity: f,
                              }),
                            ],
                          })
                        : (0, E.jsxs)(E.Fragment, {
                            children: [
                              (0, E.jsx)(_, {
                                color: h,
                                from: { x: 104, y: 86 },
                                opacity: f,
                                to: { x: 104, y: 52 },
                              }),
                              (0, E.jsx)(_, {
                                color: h,
                                from: { x: 111, y: 86 },
                                opacity: f,
                                to: { x: 111, y: 52 },
                              }),
                              (0, E.jsx)(_, {
                                from: { x: 100, y: 109 },
                                opacity: f,
                                to: { x: 69, y: 146 },
                                variant: `solidNeutral`,
                              }),
                              (0, E.jsx)(_, {
                                from: { x: 115, y: 109 },
                                opacity: f,
                                to: { x: 146, y: 146 },
                                variant: `solidNeutral`,
                              }),
                              (0, E.jsx)(_, {
                                color: g,
                                dashArray: `3 4`,
                                from: { x: 59, y: 99 },
                                opacity: o ? 0.64 : 0.9,
                                strokeWidth: 1.5,
                                to: { x: 87, y: 99 },
                                variant: `guideDashed`,
                              }),
                              o
                                ? (0, E.jsxs)(E.Fragment, {
                                    children: [
                                      (0, E.jsx)(y, {
                                        color: m,
                                        opacity: 0.72,
                                        path: `M 71 78 C 79 80, 84 84, 88 90`,
                                      }),
                                      (0, E.jsx)(y, {
                                        color: m,
                                        opacity: 0.72,
                                        path: `M 71 120 C 79 117, 84 113, 88 108`,
                                      }),
                                    ],
                                  })
                                : null,
                              c
                                ? (0, E.jsxs)(E.Fragment, {
                                    children: [
                                      (0, E.jsx)(y, {
                                        arrowHeadHalfWidth: 4,
                                        arrowHeadLength: 6,
                                        color: m,
                                        endTangent: {
                                          from: { x: 89, y: 76 },
                                          to: { x: 99, y: 87 },
                                        },
                                        path: `M 59 88 C 70 60, 88 65, 99 87`,
                                        variant: `roundedArrowAccent`,
                                      }),
                                      (0, E.jsx)(y, {
                                        arrowHeadHalfWidth: 4,
                                        arrowHeadLength: 6,
                                        color: m,
                                        endTangent: {
                                          from: { x: 132, y: 44 },
                                          to: { x: 121, y: 40 },
                                        },
                                        path: `M 111 68 C 143 68, 146 42, 121 40`,
                                        variant: `roundedArrowAccent`,
                                      }),
                                    ],
                                  })
                                : null,
                            ],
                          }),
                      (0, E.jsx)(_, {
                        color: a === 0 ? `var(--text-tertiary)` : m,
                        from: { x: 185, y: 98 },
                        opacity: a === 0 ? 0.58 : 1,
                        to: { x: 215, y: 98 },
                        variant: `roundedArrowAccent`,
                      }),
                      (0, E.jsx)(_, {
                        color: h,
                        from: { x: 292, y: 86 },
                        opacity: p,
                        to: { x: 292, y: 53 },
                      }),
                      (0, E.jsx)(_, {
                        color: g,
                        from: { x: 283, y: 103 },
                        opacity: p,
                        to: { x: 250, y: 121 },
                      }),
                      (0, E.jsx)(_, {
                        color: `var(--text-secondary)`,
                        dashArray: `3 3`,
                        from: { x: 301, y: 101 },
                        opacity: Math.max(0.46, p * 0.82),
                        strokeWidth: 1.5,
                        to: { x: 331, y: 121 },
                        variant: `guideDashed`,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 290 111 L 299 151 L 290 151 Z`,
                        fill: `var(--text-primary)`,
                        opacity: p,
                      }),
                    ],
                  }),
                  (0, E.jsx)(k, {
                    color: h,
                    latex: u ? `\\mathrm{O^-}` : `\\mathrm{O}^{\\delta-}`,
                    opacity: f,
                    x: 108,
                    y: 35,
                  }),
                  (0, E.jsx)(k, {
                    latex: u ? `\\mathrm{C}` : `\\mathrm{C}^{\\delta+}`,
                    opacity: f,
                    x: 108,
                    y: 99,
                  }),
                  u
                    ? (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(k, {
                            color: g,
                            latex: `\\mathrm{Nu}`,
                            x: 47,
                            y: 135,
                          }),
                          (0, E.jsx)(k, {
                            latex: `\\mathrm{R}`,
                            x: 159,
                            y: 135,
                          }),
                          (0, E.jsx)(k, {
                            latex: `\\mathrm{${v}}`,
                            x: 110,
                            y: 170,
                          }),
                        ],
                      })
                    : (0, E.jsxs)(E.Fragment, {
                        children: [
                          (0, E.jsx)(k, {
                            color: g,
                            latex: `{:}\\mathrm{Nu^-}`,
                            opacity: f,
                            x: 31,
                            y: 99,
                          }),
                          (0, E.jsx)(k, {
                            latex: `\\mathrm{R}`,
                            opacity: f,
                            x: 60,
                            y: 164,
                          }),
                          (0, E.jsx)(k, {
                            latex: `\\mathrm{${v}}`,
                            opacity: f,
                            x: 156,
                            y: 164,
                          }),
                        ],
                      }),
                  (0, E.jsx)(k, {
                    color: h,
                    latex: d ? `\\mathrm{OH}` : `\\mathrm{O^-}`,
                    opacity: p,
                    x: 292,
                    y: 35,
                  }),
                  (0, E.jsx)(k, {
                    latex: `\\mathrm{C}`,
                    opacity: p,
                    x: 292,
                    y: 99,
                  }),
                  (0, E.jsx)(k, {
                    color: g,
                    latex: `\\mathrm{Nu}`,
                    opacity: p,
                    x: 231,
                    y: 135,
                  }),
                  (0, E.jsx)(k, {
                    latex: `\\mathrm{R}`,
                    opacity: p,
                    x: 345,
                    y: 135,
                  }),
                  (0, E.jsx)(k, {
                    latex: `\\mathrm{${v}}`,
                    opacity: p,
                    x: 294,
                    y: 170,
                  }),
                  l
                    ? (0, E.jsx)(k, {
                        color: h,
                        latex: `+\\,\\mathrm{H^+}`,
                        x: 200,
                        y: 68,
                      })
                    : null,
                ],
              }),
              o
                ? (0, E.jsxs)(`div`, {
                    className: `text-token-text-secondary grid min-h-4 grid-cols-2 text-center text-xs font-semibold`,
                    children: [
                      (0, E.jsx)(`div`, {
                        children: l
                          ? null
                          : n.formatMessage({
                              id: `learningBlocks.carbonylAddition.visual.crowding`,
                              defaultMessage: `Crowded approach`,
                            }),
                      }),
                      (0, E.jsx)(`div`, {}),
                    ],
                  })
                : null,
            ],
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          { substrateClass: i, stage: a } = x(e),
          o = D.map((e, t) => ({
            ...e,
            label: n.formatMessage(t === 0 ? O.aldehyde : O.ketone),
          })),
          c = [
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.stage.reactants`,
              defaultMessage: `Carbonyl and nucleophile`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.stage.attack`,
              defaultMessage: `Nucleophilic attack`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.stage.alkoxide`,
              defaultMessage: `Tetrahedral alkoxide`,
            }),
            n.formatMessage({
              id: `learningBlocks.carbonylAddition.stage.product`,
              defaultMessage: `Protonated addition product`,
            }),
          ];
        return (0, E.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.carbonylAddition.controls.help`,
            defaultMessage: `Choose an aldehyde or ketone, then step from the polarized carbonyl through nucleophilic attack, tetrahedral alkoxide, and protonated addition product.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              p(`substrate_class`, { min: 0, max: 1, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.carbonylAddition.controls.substrate`,
                  defaultMessage: `Carbonyl substrate`,
                }),
                mapValue: (e) => S[Math.round(e)],
                options: o,
                value: S.indexOf(i),
                variable: ``,
              }),
              p(`stage`, { min: 0, max: 3, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.carbonylAddition.controls.stage`,
                  defaultMessage: `Nucleophilic-addition step`,
                }),
                ariaValueText: c[a],
                sliderStyle: `stepped`,
                value: a,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          { substrateClass: n, stage: i } = x(e),
          a = [
            t.formatMessage({
              id: `learningBlocks.carbonylAddition.caption.reactants.title`,
              defaultMessage: `Polarized carbonyl`,
            }),
            t.formatMessage({
              id: `learningBlocks.carbonylAddition.caption.attack.title`,
              defaultMessage: `Two electron pairs move`,
            }),
            t.formatMessage({
              id: `learningBlocks.carbonylAddition.caption.alkoxide.title`,
              defaultMessage: `Tetrahedral alkoxide`,
            }),
            t.formatMessage({
              id: `learningBlocks.carbonylAddition.caption.product.title`,
              defaultMessage: `Alkoxide protonation`,
            }),
          ][i],
          s =
            i === 0
              ? n === `ketone`
                ? t.formatMessage({
                    id: `learningBlocks.carbonylAddition.caption.reactants.ketone`,
                    defaultMessage: `Two carbon substituents crowd Nu- as it approaches the electrophilic ketone carbon.`,
                  })
                : t.formatMessage({
                    id: `learningBlocks.carbonylAddition.caption.reactants.aldehyde`,
                    defaultMessage: `Nu- approaches the electrophilic aldehyde carbon; H leaves more room.`,
                  })
              : i === 1
                ? t.formatMessage({
                    id: `learningBlocks.carbonylAddition.caption.attack.body`,
                    defaultMessage: `Nu- bonds to C as the C=O pi pair moves to O; the C-O bond stays intact.`,
                  })
                : i === 2
                  ? t.formatMessage({
                      id: `learningBlocks.carbonylAddition.caption.alkoxide.body`,
                      defaultMessage: `C-Nu and C-O are single bonds; the carbon is tetrahedral and oxygen is negative.`,
                    })
                  : t.formatMessage({
                      id: `learningBlocks.carbonylAddition.caption.product.body`,
                      defaultMessage: `The alkoxide gains H to give OH; C-Nu and C-O remain single bonds.`,
                    });
        return (0, E.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(o, { content: a, variant: `title` }),
            (0, E.jsx)(o, { content: s }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-f43eb6ca92b6.js.map
