import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g;
function _() {
  return (_ = e(() => {
    g = (e) => ({
      stage: Number.isFinite(e.stage)
        ? Math.max(0, Math.min(3, Math.round(e.stage)))
        : 0,
    });
  }))();
}
var v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      _(),
      (v = i()),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--text-secondary)`),
      (x = `var(--text-primary)`),
      (S = t({
        favored: {
          id: `learningBlocks.markovnikovAlkeneAddition.lane.favored`,
          defaultMessage: `Favored pathway`,
        },
        alternative: {
          id: `learningBlocks.markovnikovAlkeneAddition.lane.alternative`,
          defaultMessage: `Alternative pathway`,
        },
        protonationTerminal: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.protonationTerminal`,
          defaultMessage: `H → terminal CH₂`,
        },
        protonationInternal: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.protonationInternal`,
          defaultMessage: `H → internal CH`,
        },
        secondary: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.secondary`,
          defaultMessage: `2° carbocation · more stable`,
        },
        primary: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.primary`,
          defaultMessage: `1° carbocation · less stable`,
        },
        major: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.major`,
          defaultMessage: `2-bromopropane · major`,
        },
        minor: {
          id: `learningBlocks.markovnikovAlkeneAddition.note.minor`,
          defaultMessage: `1-bromopropane · minor`,
        },
      })),
      (C = ({ latex: e, color: t }) =>
        (0, v.jsx)(u, {
          className: `text-lg`,
          latex: e,
          style: t ? { color: t } : void 0,
        })),
      (w = ({ color: e, latex: t, left: n, top: r }) =>
        (0, v.jsx)(`div`, {
          className: `absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap`,
          style: { left: `${n}%`, top: r },
          children: (0, v.jsx)(C, { color: e, latex: t }),
        })),
      (T = ({ favored: e, stage: t }) => {
        let n = e ? y : b,
          r = e ? 252 : 147,
          i = e ? 147 : 252,
          a = r,
          o = e ? 392 : 292,
          s = t === 2 && e ? `\\mathrm{CH^+}` : `\\mathrm{CH}`,
          c = t === 2 && !e ? `\\mathrm{CH_2^+}` : `\\mathrm{CH_2}`;
        return (0, v.jsxs)(`div`, {
          className: `relative mx-auto h-[84px] w-full max-w-[420px]`,
          children: [
            (0, v.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 420 84`,
              children: [
                (0, v.jsx)(h, {
                  color: x,
                  path: `M 70 48 L 124 48`,
                  variant: `solidNeutral`,
                }),
                t === 1
                  ? (0, v.jsxs)(v.Fragment, {
                      children: [
                        (0, v.jsx)(h, {
                          color: x,
                          path: `M 170 46 L 227 46`,
                          variant: `solidNeutral`,
                        }),
                        (0, v.jsx)(h, {
                          color: x,
                          path: `M 170 51 L 227 51`,
                          variant: `solidNeutral`,
                        }),
                        (0, v.jsx)(h, {
                          color: x,
                          path: `M ${a + 25} 19 L ${o - 32} 19`,
                          variant: `solidNeutral`,
                        }),
                        (0, v.jsx)(h, {
                          color: n,
                          endTangent: e
                            ? { from: { x: 237, y: 30 }, to: { x: 249, y: 27 } }
                            : {
                                from: { x: 161, y: 29 },
                                to: { x: 151, y: 27 },
                              },
                          path: e
                            ? `M 199 44 C 201 30, 225 29, 249 27`
                            : `M 199 44 C 192 28, 171 28, 151 27`,
                          variant: `roundedArrowAccent`,
                        }),
                        (0, v.jsx)(h, {
                          color: n,
                          endTangent: e
                            ? { from: { x: 378, y: 5 }, to: { x: 389, y: 12 } }
                            : { from: { x: 278, y: 5 }, to: { x: 289, y: 12 } },
                          path: e
                            ? `M 327 18 C 343 2, 369 1, 389 12`
                            : `M 226 18 C 243 2, 269 1, 289 12`,
                          variant: `roundedArrowAccent`,
                        }),
                      ],
                    })
                  : (0, v.jsx)(h, {
                      color: x,
                      path: `M 170 48 L 227 48`,
                      variant: `solidNeutral`,
                    }),
                t >= 2
                  ? (0, v.jsx)(h, {
                      color: x,
                      path: `M ${r} 58 L ${r} 67`,
                      variant: `solidNeutral`,
                    })
                  : null,
                t === 2
                  ? (0, v.jsx)(h, {
                      color: n,
                      endTangent: e
                        ? { from: { x: 159, y: 32 }, to: { x: 151, y: 39 } }
                        : { from: { x: 265, y: 32 }, to: { x: 256, y: 39 } },
                      path: e
                        ? `M 335 18 C 289 -2, 197 2, 151 39`
                        : `M 335 18 C 316 5, 282 7, 256 39`,
                      variant: `roundedArrowAccent`,
                    })
                  : null,
                t === 3
                  ? (0, v.jsx)(h, {
                      color: x,
                      path: `M ${i} 23 L ${i} 39`,
                      variant: `solidNeutral`,
                    })
                  : null,
              ],
            }),
            (0, v.jsx)(w, { latex: `\\mathrm{CH_3}`, left: 10, top: 48 }),
            (0, v.jsx)(w, {
              color: t === 2 && e ? n : void 0,
              latex: s,
              left: 35,
              top: 48,
            }),
            (0, v.jsx)(w, {
              color: t === 2 && !e ? n : void 0,
              latex: c,
              left: 60,
              top: 48,
            }),
            t === 1
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(w, {
                      color: n,
                      latex: `\\mathrm H^{\\delta+}`,
                      left: e ? 60 : 35,
                      top: 17,
                    }),
                    (0, v.jsx)(w, {
                      latex: `\\mathrm{Br}^{\\delta-}`,
                      left: e ? 93 : 70,
                      top: 17,
                    }),
                  ],
                })
              : null,
            t === 2
              ? (0, v.jsx)(w, {
                  color: n,
                  latex: `{:}\\mathrm{Br^-}`,
                  left: 87,
                  top: 15,
                })
              : null,
            t >= 2
              ? (0, v.jsx)(w, {
                  color: n,
                  latex: `\\mathrm H`,
                  left: e ? 60 : 35,
                  top: 72,
                })
              : null,
            t === 3
              ? (0, v.jsx)(w, {
                  color: n,
                  latex: `\\mathrm{Br}`,
                  left: e ? 35 : 60,
                  top: 16,
                })
              : null,
          ],
        });
      }),
      (E = ({ favored: e, stage: t }) => {
        let n = r(),
          i = e ? y : b,
          a = n.formatMessage(e ? S.favored : S.alternative),
          o =
            t === 1
              ? n.formatMessage(
                  e ? S.protonationTerminal : S.protonationInternal,
                )
              : t === 2
                ? n.formatMessage(e ? S.secondary : S.primary)
                : n.formatMessage(e ? S.major : S.minor);
        return (0, v.jsxs)(`div`, {
          className: `flex min-h-0 w-full flex-col`,
          children: [
            (0, v.jsx)(`div`, {
              className: `text-xs font-semibold`,
              style: { color: i },
              children: a,
            }),
            (0, v.jsx)(T, { favored: e, stage: t }),
            (0, v.jsx)(`div`, {
              className: `text-center text-xs font-semibold`,
              style: { color: i },
              children: o,
            }),
          ],
        });
      }),
      (D = () => {
        let e = r();
        return (0, v.jsxs)(`div`, {
          className: `relative mx-auto h-[146px] w-full max-w-[420px]`,
          children: [
            (0, v.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 420 146`,
              children: [
                (0, v.jsx)(h, {
                  color: x,
                  path: `M 62 42 L 116 42`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: x,
                  path: `M 160 39 L 213 39`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: x,
                  path: `M 160 44 L 213 44`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: x,
                  path: `M 344 42 L 366 42`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: `var(--text-tertiary)`,
                  path: `M 137 60 L 109 83`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: `var(--text-tertiary)`,
                  path: `M 234 60 L 281 83`,
                  variant: `solidNeutral`,
                }),
                (0, v.jsx)(h, {
                  color: y,
                  path: `M 210 112 L 210 122 L 166 141`,
                  variant: `solidAccent`,
                }),
                (0, v.jsx)(h, {
                  color: b,
                  path: `M 210 122 L 254 141`,
                  variant: `solidAccent`,
                }),
              ],
            }),
            (0, v.jsx)(w, { latex: `\\mathrm{CH_3}`, left: 8, top: 42 }),
            (0, v.jsx)(w, { latex: `\\mathrm{CH}`, left: 33, top: 42 }),
            (0, v.jsx)(w, { latex: `\\mathrm{CH_2}`, left: 56, top: 42 }),
            (0, v.jsx)(w, { latex: `+`, left: 70, top: 42 }),
            (0, v.jsx)(w, {
              latex: `\\mathrm H^{\\delta+}`,
              left: 78,
              top: 42,
            }),
            (0, v.jsx)(w, {
              latex: `\\mathrm{Br}^{\\delta-}`,
              left: 94,
              top: 42,
            }),
            (0, v.jsxs)(`div`, {
              className: `text-token-text-secondary absolute -translate-x-1/2 text-center text-xs font-semibold`,
              style: { left: `25%`, top: 82 },
              children: [
                (0, v.jsx)(`div`, {
                  children: e.formatMessage({
                    id: `learningBlocks.markovnikovAlkeneAddition.reactants.internal`,
                    defaultMessage: `internal CH`,
                  }),
                }),
                (0, v.jsx)(`div`, { children: `1 H` }),
              ],
            }),
            (0, v.jsxs)(`div`, {
              className: `text-token-text-secondary absolute -translate-x-1/2 text-center text-xs font-semibold`,
              style: { left: `72%`, top: 82 },
              children: [
                (0, v.jsx)(`div`, {
                  children: e.formatMessage({
                    id: `learningBlocks.markovnikovAlkeneAddition.reactants.terminal`,
                    defaultMessage: `terminal CH₂`,
                  }),
                }),
                (0, v.jsx)(`div`, { children: `2 H` }),
              ],
            }),
          ],
        });
      }),
      (O = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { stage: i } = g(e),
          a = [
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.aria.reactants`,
              defaultMessage: `Propene has an internal alkene carbon with one hydrogen and a terminal alkene carbon with two hydrogens, ready to react with hydrogen bromide.`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.aria.protonation`,
              defaultMessage: `The pi electron pair can form a bond to hydrogen at either alkene carbon while the H-Br bond pair moves to bromine. Protonation at the terminal carbon is the favored orientation.`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.aria.carbocation`,
              defaultMessage: `Terminal protonation forms the more-stable secondary carbocation; internal protonation forms a less-stable primary carbocation. Bromide attacks each positive carbon.`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.aria.products`,
              defaultMessage: `The favored secondary-carbocation pathway gives 2-bromopropane as the major product. The primary-carbocation pathway gives 1-bromopropane as the minor product.`,
            }),
          ][i];
        return t === `thumbnail`
          ? (0, v.jsx)(`div`, {
              "aria-label": a,
              className: `text-token-text-primary flex h-[76px] w-full items-center justify-center`,
              role: `img`,
              children: (0, v.jsx)(`div`, {
                className: `relative h-[68px] w-[78px]`,
                children: (0, v.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 78 68`,
                  children: [
                    (0, v.jsx)(h, {
                      color: x,
                      path: `M 10 40 L 33 40 L 61 40`,
                      variant: `solidNeutral`,
                    }),
                    i < 2
                      ? (0, v.jsx)(h, {
                          color: x,
                          path: `M 33 44 L 61 44`,
                          variant: `solidNeutral`,
                        })
                      : null,
                    i === 0
                      ? (0, v.jsxs)(v.Fragment, {
                          children: [
                            (0, v.jsx)(h, {
                              color: x,
                              path: `M 51 18 L 66 18`,
                              variant: `solidNeutral`,
                            }),
                            (0, v.jsx)(h, {
                              color: y,
                              path: `M 38 49 L 38 54 L 29 61`,
                              variant: `solidAccent`,
                            }),
                            (0, v.jsx)(h, {
                              color: b,
                              path: `M 38 54 L 47 61`,
                              variant: `solidAccent`,
                            }),
                          ],
                        })
                      : i === 1
                        ? (0, v.jsx)(h, {
                            color: y,
                            path: `M 46 38 C 45 25, 55 20, 60 20`,
                            variant: `roundedArrowAccent`,
                            endTangent: {
                              from: { x: 56, y: 20 },
                              to: { x: 60, y: 20 },
                            },
                          })
                        : i === 2
                          ? (0, v.jsx)(h, {
                              color: y,
                              path: `M 67 17 C 58 8, 43 17, 35 35`,
                              variant: `roundedArrowAccent`,
                              endTangent: {
                                from: { x: 39, y: 26 },
                                to: { x: 35, y: 35 },
                              },
                            })
                          : (0, v.jsx)(h, {
                              color: y,
                              path: `M 33 35 L 33 18`,
                              variant: `solidNeutral`,
                            }),
                    (0, v.jsx)(`circle`, {
                      cx: `10`,
                      cy: `40`,
                      fill: x,
                      r: `3`,
                    }),
                    (0, v.jsx)(`circle`, {
                      cx: `33`,
                      cy: `40`,
                      fill: x,
                      r: `3`,
                    }),
                    (0, v.jsx)(`circle`, {
                      cx: `61`,
                      cy: `40`,
                      fill: x,
                      r: `3`,
                    }),
                    i === 2
                      ? (0, v.jsx)(`circle`, {
                          cx: `68`,
                          cy: `17`,
                          fill: y,
                          r: `4`,
                        })
                      : null,
                    i === 3
                      ? (0, v.jsx)(`circle`, {
                          cx: `33`,
                          cy: `16`,
                          fill: y,
                          r: `4`,
                        })
                      : null,
                  ],
                }),
              }),
            })
          : (0, v.jsx)(`div`, {
              "aria-label": a,
              className: `text-token-text-primary mx-auto flex w-full max-w-[760px] items-center justify-center px-6 pb-6`,
              role: `img`,
              style: { height: 288 },
              children:
                i === 0
                  ? (0, v.jsx)(D, {})
                  : (0, v.jsxs)(`div`, {
                      className: `flex h-full min-h-0 w-full flex-col justify-between gap-1`,
                      children: [
                        (0, v.jsx)(E, { favored: !0, stage: i }),
                        (0, v.jsx)(E, { favored: !1, stage: i }),
                      ],
                    }),
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          { stage: i } = g(e),
          a = [
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.stage.reactants`,
              defaultMessage: `Reactants`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.stage.protonation`,
              defaultMessage: `Protonation pathways`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.stage.carbocation`,
              defaultMessage: `Carbocation comparison`,
            }),
            n.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.stage.products`,
              defaultMessage: `Products`,
            }),
          ];
        return (0, v.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.markovnikovAlkeneAddition.controls.help`,
            defaultMessage: `Move through reactants, the two protonation pathways, carbocation comparison, and products.`,
          }),
          children: (0, v.jsx)(p, {
            inputs: [
              d(`stage`, { min: 0, max: 3, step: 1 }, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.markovnikovAlkeneAddition.controls.stage`,
                  defaultMessage: `HBr-addition step`,
                }),
                ariaValueText: a[i],
                sliderStyle: `stepped`,
                value: i,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          { stage: n } = g(e),
          i = [
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.reactants.title`,
              defaultMessage: `Alkene carbons`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.protonation.title`,
              defaultMessage: `Protonation paths`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.carbocation.title`,
              defaultMessage: `Carbocation check`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.products.title`,
              defaultMessage: `Major and minor`,
            }),
          ][n],
          a = [
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.reactants.body`,
              defaultMessage: `Terminal CH₂ has 2 H; internal CH has 1 H.`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.protonation.body`,
              defaultMessage: `The pi pair bonds to H as the H-Br pair moves to Br.`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.carbocation.body`,
              defaultMessage: `Terminal protonation gives the more-stable 2° carbocation.`,
            }),
            t.formatMessage({
              id: `learningBlocks.markovnikovAlkeneAddition.caption.products.body`,
              defaultMessage: `Br captures the 2° carbocation: major product.`,
            }),
          ][n];
        return (0, v.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, v.jsx)(o, { content: i, variant: `title` }),
            (0, v.jsx)(o, { content: a }),
          ],
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-af9c01d75620.js.map
