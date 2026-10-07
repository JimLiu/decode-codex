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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { n as b, t as x } from "./type-448ce06dc011.js";
var S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (x(),
      (S = b.parameters.cell_pair.allowedValues),
      (C = b.parameters.cell_pair.defaultValue),
      (w = {
        "zinc-copper": {
          anode: `Zn`,
          cathode: `Cu`,
          anodeIon: `Zn^{2+}`,
          cathodeIon: `Cu^{2+}`,
          oxidation: `\\mathrm{Zn(s)\\rightarrow Zn^{2+}(aq)+2e^-}`,
          reduction: `\\mathrm{Cu^{2+}(aq)+2e^-\\rightarrow Cu(s)}`,
          overall: `\\mathrm{Zn(s)+Cu^{2+}(aq)\\rightarrow Zn^{2+}(aq)+Cu(s)}`,
        },
        "copper-silver": {
          anode: `Cu`,
          cathode: `Ag`,
          anodeIon: `Cu^{2+}`,
          cathodeIon: `Ag^+`,
          oxidation: `\\mathrm{Cu(s)\\rightarrow Cu^{2+}(aq)+2e^-}`,
          reduction: `\\mathrm{2Ag^+(aq)+2e^-\\rightarrow 2Ag(s)}`,
          overall: `\\mathrm{Cu(s)+2Ag^+(aq)\\rightarrow Cu^{2+}(aq)+2Ag(s)}`,
        },
      }),
      (T = { min: 0, max: 2, step: 1 }),
      (E = (e) => ({
        cell_pair: S.includes(e.cell_pair ?? ``) ? e.cell_pair : C,
        stage: Number.isFinite(e.stage)
          ? Math.min(2, Math.max(0, Math.round(e.stage ?? 0)))
          : 0,
      })),
      (D = (e) => {
        let t = E(e),
          n = w[t.cell_pair],
          r = t.stage > 0,
          i = t.stage === 2,
          a = t.cell_pair === `copper-silver`;
        return {
          ...t,
          ...n,
          running: r,
          progressed: i,
          anodeWidth: i ? 17 : 29,
          cathodeWidth: i ? 33 : 21,
          anodeIonCount: i ? (a ? 6 : 7) : 4,
          cathodeIonCount: i ? 2 : a ? 6 : 5,
        };
      }));
  }))();
}
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      g(),
      v(),
      O(),
      (k = i()),
      (A = [
        [61, 153],
        [252, 157],
        [66, 193],
        [248, 198],
        [82, 221],
        [232, 222],
        [184, 187],
      ]),
      (j = ({ count: e, offset: t, color: n }) =>
        (0, k.jsx)(k.Fragment, {
          children: A.slice(0, e).map(([e, r], i) =>
            (0, k.jsxs)(
              `g`,
              {
                children: [
                  (0, k.jsx)(`circle`, {
                    cx: e + t,
                    cy: r,
                    r: 8,
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    stroke: n,
                    strokeWidth: 1.4,
                  }),
                  (0, k.jsx)(`path`, {
                    d: `M${e + t - 3} ${r}h6M${e + t} ${r - 3}v6`,
                    fill: `none`,
                    stroke: n,
                    strokeLinecap: `round`,
                    strokeWidth: 1.4,
                  }),
                ],
              },
              i,
            ),
          ),
        })),
      (M = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = D(e),
          o = i.formatMessage(
            {
              id: `learningBlock.galvanicCell.visualizationAria`,
              defaultMessage: `{anode} is the negative anode where oxidation occurs and {cathode} is the positive cathode where reduction occurs. {flow} {change}`,
            },
            {
              anode: a.anode,
              cathode: a.cathode,
              flow: a.running
                ? i.formatMessage({
                    id: `learningBlock.galvanicCell.ariaFlowClosed`,
                    defaultMessage: `Electrons travel through the external circuit from anode to cathode; salt-bridge anions enter the anode solution and cations enter the cathode solution.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.galvanicCell.ariaFlowOpen`,
                    defaultMessage: `The external circuit is open, so sustained electron and ion flow cannot occur.`,
                  }),
              change: a.progressed
                ? i.formatMessage({
                    id: `learningBlock.galvanicCell.ariaLater`,
                    defaultMessage: `The anode has lost metal and gained metal ions, while the cathode has gained metal and lost metal ions.`,
                  })
                : ``,
            },
          );
        if (n === `thumbnail`) {
          let e = a.progressed ? 7 : 11,
            t = a.progressed ? 13 : 8;
          return (0, k.jsx)(`div`, {
            role: `img`,
            "aria-label": o,
            className: `flex h-full w-full items-center justify-center`,
            children: (0, k.jsxs)(`svg`, {
              viewBox: `0 0 160 104`,
              className: `h-full w-full`,
              "aria-hidden": `true`,
              children: [
                (0, k.jsx)(`path`, {
                  d: `M43 57V20h29M88 20h29v37`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeLinecap: `round`,
                  strokeWidth: 3,
                }),
                a.running
                  ? (0, k.jsxs)(k.Fragment, {
                      children: [
                        (0, k.jsx)(`path`, {
                          d: `M72 20h16`,
                          fill: `none`,
                          stroke: `var(--text-secondary)`,
                          strokeWidth: 3,
                        }),
                        (0, k.jsx)(y, {
                          anchor: { x: 60, y: 20 },
                          toward: { x: 108, y: 20 },
                          size: 1,
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth: 2.5,
                        }),
                      ],
                    })
                  : (0, k.jsx)(`path`, {
                      d: `M88 20 78 13`,
                      fill: `none`,
                      stroke: `var(--learning-block-accent)`,
                      strokeLinecap: `round`,
                      strokeWidth: 3,
                    }),
                (0, k.jsx)(_, {
                  path: `M65 69V44q0-8 8-8h14q8 0 8 8v25`,
                  variant: `solidAccent`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 10,
                }),
                (0, k.jsx)(_, {
                  path: `M65 69V44q0-8 8-8h14q8 0 8 8v25`,
                  variant: `solidAccent`,
                  color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 6,
                }),
                (0, k.jsx)(`path`, {
                  d: `M13 57v32q0 5 5 5h50q5 0 5-5V57`,
                  fill: `color-mix(in srgb, var(--learning-block-color-companion) 18%, transparent)`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 2,
                }),
                (0, k.jsx)(`path`, {
                  d: `M87 57v32q0 5 5 5h50q5 0 5-5V57`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, transparent)`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 2,
                }),
                (0, k.jsx)(`rect`, {
                  x: 43 - e / 2,
                  y: 53,
                  width: e,
                  height: 35,
                  rx: 2,
                  fill: `var(--learning-block-color-companion)`,
                }),
                (0, k.jsx)(`rect`, {
                  x: 117 - t / 2,
                  y: 53,
                  width: t,
                  height: 35,
                  rx: 2,
                  fill: `var(--learning-block-color-secondary)`,
                }),
              ],
            }),
          });
        }
        return (0, k.jsxs)(`div`, {
          role: `img`,
          "aria-label": o,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[640px] flex-col px-6 pb-6`,
          children: [
            (0, k.jsx)(`div`, {
              className: `text-token-text-secondary flex min-h-5 items-center justify-center text-center text-xs font-semibold`,
              children: a.running
                ? (0, k.jsx)(t, {
                    id: `learningBlock.galvanicCell.electronFlow`,
                    defaultMessage: `e− → external circuit`,
                  })
                : (0, k.jsx)(t, {
                    id: `learningBlock.galvanicCell.openWire`,
                    defaultMessage: `open circuit`,
                  }),
            }),
            (0, k.jsxs)(`div`, {
              className: `text-token-text-secondary grid min-h-6 grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-semibold`,
              children: [
                (0, k.jsx)(`span`, {
                  className: `text-end`,
                  children: a.running
                    ? (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.anions`,
                        defaultMessage: `← anions`,
                      })
                    : null,
                }),
                (0, k.jsx)(`span`, {
                  className: `text-center`,
                  children: (0, k.jsx)(t, {
                    id: `learningBlock.galvanicCell.saltBridge`,
                    defaultMessage: `salt bridge`,
                  }),
                }),
                (0, k.jsx)(`span`, {
                  children: a.running
                    ? (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.cations`,
                        defaultMessage: `cations →`,
                      })
                    : null,
                }),
              ],
            }),
            (0, k.jsxs)(`svg`, {
              viewBox: `0 0 600 250`,
              className: `block h-auto max-h-[230px] w-full`,
              "aria-hidden": `true`,
              children: [
                (0, k.jsx)(`path`, {
                  d: `M124 114V25h144M332 25h144v89`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeLinecap: `round`,
                  strokeWidth: 3,
                }),
                a.running
                  ? (0, k.jsxs)(k.Fragment, {
                      children: [
                        (0, k.jsx)(`path`, {
                          d: `M268 25h64`,
                          fill: `none`,
                          stroke: `var(--text-secondary)`,
                          strokeWidth: 3,
                        }),
                        (0, k.jsx)(y, {
                          anchor: { x: 208, y: 25 },
                          toward: { x: 410, y: 25 },
                          size: 1,
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth: 3,
                        }),
                      ],
                    })
                  : (0, k.jsxs)(k.Fragment, {
                      children: [
                        (0, k.jsx)(`circle`, {
                          cx: 268,
                          cy: 25,
                          r: 4,
                          fill: `var(--learning-block-accent)`,
                        }),
                        (0, k.jsx)(`path`, {
                          d: `M332 25 295 7`,
                          fill: `none`,
                          stroke: `var(--learning-block-accent)`,
                          strokeLinecap: `round`,
                          strokeWidth: 4,
                        }),
                      ],
                    }),
                (0, k.jsx)(_, {
                  path: `M221 145V70q0-18 18-18h122q18 0 18 18v75`,
                  variant: `solidAccent`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 15,
                }),
                (0, k.jsx)(_, {
                  path: `M221 145V70q0-18 18-18h122q18 0 18 18v75`,
                  variant: `solidAccent`,
                  color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 10,
                }),
                a.running
                  ? (0, k.jsxs)(k.Fragment, {
                      children: [
                        (0, k.jsx)(_, {
                          path: `M294 52h-55q-18 0-18 18v89`,
                          endTangent: {
                            from: { x: 221, y: 133 },
                            to: { x: 221, y: 159 },
                          },
                          variant: `roundedArrowAccent`,
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth: 2.5,
                        }),
                        (0, k.jsx)(_, {
                          path: `M306 52h55q18 0 18 18v89`,
                          endTangent: {
                            from: { x: 379, y: 133 },
                            to: { x: 379, y: 159 },
                          },
                          variant: `roundedArrowAccent`,
                          color: `var(--learning-block-color-secondary)`,
                          strokeWidth: 2.5,
                        }),
                      ],
                    })
                  : null,
                (0, k.jsx)(`path`, {
                  d: `M24 132v97q0 10 10 10h240q10 0 10-10v-97`,
                  fill: `color-mix(in srgb, var(--learning-block-color-companion) 15%, transparent)`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 2,
                }),
                (0, k.jsx)(`path`, {
                  d: `M316 132v97q0 10 10 10h240q10 0 10-10v-97`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 15%, transparent)`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 2,
                }),
                (0, k.jsx)(`path`, {
                  d: `M24 143h260M316 143h260`,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 2,
                }),
                (0, k.jsx)(`rect`, {
                  x: 124 - a.anodeWidth / 2,
                  y: 113,
                  width: a.anodeWidth,
                  height: 113,
                  rx: 5,
                  fill: `var(--learning-block-color-companion)`,
                }),
                (0, k.jsx)(`rect`, {
                  x: 476 - a.cathodeWidth / 2,
                  y: 113,
                  width: a.cathodeWidth,
                  height: 113,
                  rx: 5,
                  fill: `var(--learning-block-color-secondary)`,
                }),
                (0, k.jsx)(j, {
                  count: a.anodeIonCount,
                  offset: 0,
                  color: `var(--learning-block-color-companion)`,
                }),
                (0, k.jsx)(j, {
                  count: a.cathodeIonCount,
                  offset: 292,
                  color: `var(--learning-block-color-secondary)`,
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-4 text-center text-xs`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.anode`,
                        defaultMessage: `anode (−) · oxidation`,
                      }),
                    }),
                    (0, k.jsx)(f, {
                      latex: `${a.anode}(s)\\,|\\,${a.anodeIon}(aq)`,
                    }),
                  ],
                }),
                (0, k.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.cathode`,
                        defaultMessage: `cathode (+) · reduction`,
                      }),
                    }),
                    (0, k.jsx)(f, {
                      latex: `${a.cathodeIon}(aq)\\,|\\,${a.cathode}(s)`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = r(),
          i = D(e),
          o =
            i.stage === 0
              ? n.formatMessage({
                  id: `learningBlock.galvanicCell.stage.open`,
                  defaultMessage: `Open circuit`,
                })
              : i.stage === 1
                ? n.formatMessage({
                    id: `learningBlock.galvanicCell.stage.closed`,
                    defaultMessage: `Circuit closed`,
                  })
                : n.formatMessage({
                    id: `learningBlock.galvanicCell.stage.later`,
                    defaultMessage: `After running`,
                  });
        return (0, k.jsx)(l, {
          children: (0, k.jsx)(h, {
            inputs: [
              p(`stage`, T, i, t, {
                variable: ``,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.galvanicCell.stageAria`,
                  defaultMessage: `Galvanic-cell state`,
                }),
                ariaValueText: o,
                editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let n = D(e);
        return (0, k.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(c, {
              format: `katex`,
              content: `\\begin{gathered}${n.oxidation}\\\\${n.reduction}\\end{gathered}`,
            }),
            (0, k.jsx)(c, {
              variant: `title`,
              children:
                n.stage === 0
                  ? (0, k.jsx)(t, {
                      id: `learningBlock.galvanicCell.caption.openTitle`,
                      defaultMessage: `Open circuit`,
                    })
                  : n.stage === 1
                    ? (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.caption.closedTitle`,
                        defaultMessage: `Circuit closed`,
                      })
                    : (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.caption.laterTitle`,
                        defaultMessage: `After running`,
                      }),
            }),
            (0, k.jsx)(c, {
              children:
                n.stage === 0
                  ? (0, k.jsx)(t, {
                      id: `learningBlock.galvanicCell.caption.open`,
                      defaultMessage: `The broken wire stops sustained charge flow.`,
                    })
                  : n.stage === 1
                    ? (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.caption.closed`,
                        defaultMessage: `Electrons reach the cathode; bridge ions balance both sides.`,
                      })
                    : (0, k.jsx)(t, {
                        id: `learningBlock.galvanicCell.caption.later`,
                        defaultMessage: `The anode dissolves as metal deposits at the cathode.`,
                      }),
            }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-51339bcf87b0.js.map
