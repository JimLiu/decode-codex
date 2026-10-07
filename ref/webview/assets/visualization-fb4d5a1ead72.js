import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v, y;
function b() {
  return (b = e(() => {
    ((v = (e, t) =>
      Math.max(0, Math.min(t, Math.round(Number.isFinite(e) ? e : 0)))),
      (y = (e) => {
        let t = v(e.orientationIndex, 1);
        return {
          orientationIndex: t,
          phaseIndex: v(e.phaseIndex, 2),
          upper: t === 0 ? [`maternal`, `maternal`] : [`maternal`, `paternal`],
          lower: t === 0 ? [`paternal`, `paternal`] : [`paternal`, `maternal`],
        };
      }));
  }))();
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = `_diagram_1au84_1`),
      (S = `_standardVisualization_1au84_10`),
      (C = { diagram: x, standardVisualization: S }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      g(),
      b(),
      w(),
      (T = i()),
      (E = (e) =>
        e === `maternal`
          ? `var(--learning-block-color-primary)`
          : `var(--learning-block-color-secondary)`),
      (D = ({ x: e, y: t, pair: n, origin: r, duplicated: i }) => {
        let a = n === 1 ? 21 : 16,
          o = n === 1 ? 8 : 7,
          s = E(r),
          c = r === `paternal` ? `10 3` : void 0,
          l = r === `paternal` ? `butt` : `round`;
        return i
          ? (0, T.jsxs)(`g`, {
              "aria-hidden": `true`,
              children: [
                (0, T.jsx)(`path`, {
                  d: `M ${e - o} ${t - a} Q ${e} ${t - 2} ${e + o} ${t + a}`,
                  fill: `none`,
                  stroke: s,
                  strokeDasharray: c,
                  strokeLinecap: l,
                  strokeWidth: `5`,
                }),
                (0, T.jsx)(`path`, {
                  d: `M ${e + o} ${t - a} Q ${e} ${t - 2} ${e - o} ${t + a}`,
                  fill: `none`,
                  stroke: s,
                  strokeDasharray: c,
                  strokeLinecap: l,
                  strokeWidth: `5`,
                }),
                (0, T.jsx)(`circle`, { cx: e, cy: t, fill: s, r: `3.5` }),
              ],
            })
          : (0, T.jsxs)(`g`, {
              "aria-hidden": `true`,
              children: [
                (0, T.jsx)(`path`, {
                  d: `M ${e} ${t - a} L ${e} ${t + a}`,
                  fill: `none`,
                  stroke: s,
                  strokeDasharray: c,
                  strokeLinecap: l,
                  strokeWidth: `5`,
                }),
                (0, T.jsx)(`circle`, { cx: e, cy: t, fill: s, r: `3` }),
              ],
            });
      }),
      (O = ({ origins: e, centerX: t, centerY: n, duplicated: r }) =>
        (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(D, {
              duplicated: r,
              origin: e[0],
              pair: 1,
              x: t - 23,
              y: n,
            }),
            (0, T.jsx)(D, {
              duplicated: r,
              origin: e[1],
              pair: 2,
              x: t + 23,
              y: n,
            }),
          ],
        })),
      (k = ({ state: e }) => {
        let { phaseIndex: t, upper: n, lower: r } = e,
          i = `var(--border-heavy)`,
          a = `var(--bg-secondary)`;
        return t === 0
          ? (0, T.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 420 190`,
              children: [
                (0, T.jsx)(`ellipse`, {
                  cx: `210`,
                  cy: `95`,
                  fill: a,
                  rx: `180`,
                  ry: `82`,
                  stroke: i,
                  strokeWidth: `1.5`,
                }),
                (0, T.jsx)(h, {
                  from: { x: 54, y: 95 },
                  opacity: 0.55,
                  strokeWidth: 1.5,
                  to: { x: 366, y: 95 },
                  variant: `guideDashed`,
                }),
                (0, T.jsx)(_, {
                  anchor: { x: 210, y: 60 },
                  color: `var(--text-secondary)`,
                  size: 1,
                  strokeWidth: 2,
                  toward: { x: 210, y: 20 },
                }),
                (0, T.jsx)(_, {
                  anchor: { x: 210, y: 130 },
                  color: `var(--text-secondary)`,
                  size: 1,
                  strokeWidth: 2,
                  toward: { x: 210, y: 170 },
                }),
                (0, T.jsx)(O, {
                  centerX: 210,
                  centerY: 60,
                  duplicated: !0,
                  origins: n,
                }),
                (0, T.jsx)(O, {
                  centerX: 210,
                  centerY: 130,
                  duplicated: !0,
                  origins: r,
                }),
              ],
            })
          : t === 1
            ? (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 420 190`,
                children: [
                  (0, T.jsx)(`ellipse`, {
                    cx: `204`,
                    cy: `50`,
                    fill: a,
                    rx: `164`,
                    ry: `39`,
                    stroke: i,
                    strokeWidth: `1.5`,
                  }),
                  (0, T.jsx)(`ellipse`, {
                    cx: `204`,
                    cy: `140`,
                    fill: a,
                    rx: `164`,
                    ry: `39`,
                    stroke: i,
                    strokeWidth: `1.5`,
                  }),
                  (0, T.jsx)(O, {
                    centerX: 204,
                    centerY: 50,
                    duplicated: !0,
                    origins: n,
                  }),
                  (0, T.jsx)(O, {
                    centerX: 204,
                    centerY: 140,
                    duplicated: !0,
                    origins: r,
                  }),
                  (0, T.jsx)(_, {
                    anchor: { x: 386, y: 95 },
                    color: `var(--text-secondary)`,
                    size: 1,
                    strokeWidth: 2,
                    toward: { x: 386, y: 34 },
                  }),
                  (0, T.jsx)(_, {
                    anchor: { x: 386, y: 95 },
                    color: `var(--text-secondary)`,
                    size: 1,
                    strokeWidth: 2,
                    toward: { x: 386, y: 156 },
                  }),
                ],
              })
            : (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 420 190`,
                children: [
                  [110, 310].map((e) =>
                    (0, T.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: `50`,
                        fill: a,
                        rx: `90`,
                        ry: `39`,
                        stroke: i,
                        strokeWidth: `1.5`,
                      },
                      `upper-${e}`,
                    ),
                  ),
                  [110, 310].map((e) =>
                    (0, T.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: `140`,
                        fill: a,
                        rx: `90`,
                        ry: `39`,
                        stroke: i,
                        strokeWidth: `1.5`,
                      },
                      `lower-${e}`,
                    ),
                  ),
                  (0, T.jsx)(O, {
                    centerX: 110,
                    centerY: 50,
                    duplicated: !1,
                    origins: n,
                  }),
                  (0, T.jsx)(O, {
                    centerX: 310,
                    centerY: 50,
                    duplicated: !1,
                    origins: n,
                  }),
                  (0, T.jsx)(O, {
                    centerX: 110,
                    centerY: 140,
                    duplicated: !1,
                    origins: r,
                  }),
                  (0, T.jsx)(O, {
                    centerX: 310,
                    centerY: 140,
                    duplicated: !1,
                    origins: r,
                  }),
                ],
              });
      }),
      (A = ({ state: e }) =>
        e.phaseIndex === 0
          ? (0, T.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 80 64`,
              children: [
                (0, T.jsx)(`ellipse`, {
                  cx: `40`,
                  cy: `32`,
                  fill: `var(--bg-secondary)`,
                  rx: `35`,
                  ry: `27`,
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1.5`,
                }),
                (0, T.jsx)(h, {
                  from: { x: 10, y: 32 },
                  opacity: 0.6,
                  to: { x: 70, y: 32 },
                  variant: `guideDashed`,
                }),
                (0, T.jsxs)(`g`, {
                  transform: `translate(40 32) scale(0.38) translate(-40 -32)`,
                  children: [
                    (0, T.jsx)(D, {
                      duplicated: !0,
                      origin: e.upper[0],
                      pair: 1,
                      x: 22,
                      y: 11,
                    }),
                    (0, T.jsx)(D, {
                      duplicated: !0,
                      origin: e.upper[1],
                      pair: 2,
                      x: 58,
                      y: 11,
                    }),
                    (0, T.jsx)(D, {
                      duplicated: !0,
                      origin: e.lower[0],
                      pair: 1,
                      x: 22,
                      y: 53,
                    }),
                    (0, T.jsx)(D, {
                      duplicated: !0,
                      origin: e.lower[1],
                      pair: 2,
                      x: 58,
                      y: 53,
                    }),
                  ],
                }),
              ],
            })
          : e.phaseIndex === 1
            ? (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 80 64`,
                children: [
                  (0, T.jsx)(`ellipse`, {
                    cx: `40`,
                    cy: `17`,
                    fill: `var(--bg-secondary)`,
                    rx: `35`,
                    ry: `13`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, T.jsx)(`ellipse`, {
                    cx: `40`,
                    cy: `47`,
                    fill: `var(--bg-secondary)`,
                    rx: `35`,
                    ry: `13`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, T.jsxs)(`g`, {
                    transform: `translate(40 32) scale(0.35) translate(-40 -32)`,
                    children: [
                      (0, T.jsx)(D, {
                        duplicated: !0,
                        origin: e.upper[0],
                        pair: 1,
                        x: 22,
                        y: -11,
                      }),
                      (0, T.jsx)(D, {
                        duplicated: !0,
                        origin: e.upper[1],
                        pair: 2,
                        x: 58,
                        y: -11,
                      }),
                      (0, T.jsx)(D, {
                        duplicated: !0,
                        origin: e.lower[0],
                        pair: 1,
                        x: 22,
                        y: 75,
                      }),
                      (0, T.jsx)(D, {
                        duplicated: !0,
                        origin: e.lower[1],
                        pair: 2,
                        x: 58,
                        y: 75,
                      }),
                    ],
                  }),
                ],
              })
            : (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 80 64`,
                children: [
                  [21, 59].map((e) =>
                    (0, T.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: `17`,
                        fill: `var(--bg-secondary)`,
                        rx: `18`,
                        ry: `13`,
                        stroke: `var(--border-heavy)`,
                        strokeWidth: `1.5`,
                      },
                      `upper-${e}`,
                    ),
                  ),
                  [21, 59].map((e) =>
                    (0, T.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: `47`,
                        fill: `var(--bg-secondary)`,
                        rx: `18`,
                        ry: `13`,
                        stroke: `var(--border-heavy)`,
                        strokeWidth: `1.5`,
                      },
                      `lower-${e}`,
                    ),
                  ),
                  [
                    { origins: e.upper, x: 21, y: 17 },
                    { origins: e.upper, x: 59, y: 17 },
                    { origins: e.lower, x: 21, y: 47 },
                    { origins: e.lower, x: 59, y: 47 },
                  ].map(({ origins: e, x: t, y: n }) =>
                    (0, T.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, T.jsx)(`path`, {
                            d: `M ${t - 4} ${n - 7} V ${n + 7}`,
                            fill: `none`,
                            stroke: E(e[0]),
                            strokeDasharray:
                              e[0] === `paternal` ? `2 2` : void 0,
                            strokeLinecap: `round`,
                            strokeWidth: `2.5`,
                          }),
                          (0, T.jsx)(`path`, {
                            d: `M ${t + 4} ${n - 5} V ${n + 5}`,
                            fill: `none`,
                            stroke: E(e[1]),
                            strokeDasharray:
                              e[1] === `paternal` ? `2 2` : void 0,
                            strokeLinecap: `round`,
                            strokeWidth: `2.5`,
                          }),
                        ],
                      },
                      `${t}-${n}`,
                    ),
                  ),
                ],
              })),
      (j = (e, t) =>
        t === `maternal`
          ? e.formatMessage({
              id: `learningBlock.independentAssortment.originSymbol.maternal`,
              defaultMessage: `M`,
            })
          : e.formatMessage({
              id: `learningBlock.independentAssortment.originSymbol.paternal`,
              defaultMessage: `P`,
            })),
      (M = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.independentAssortment.outcome`,
            defaultMessage: `{pairOne}₁ + {pairTwo}₂`,
          },
          { pairOne: j(e, t[0]), pairTwo: j(e, t[1]) },
        )),
      (N = (e, t) =>
        t === `maternal`
          ? e.formatMessage({
              id: `learningBlock.independentAssortment.originWord.maternal`,
              defaultMessage: `maternal`,
            })
          : e.formatMessage({
              id: `learningBlock.independentAssortment.originWord.paternal`,
              defaultMessage: `paternal`,
            })),
      (P = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.independentAssortment.spokenOutcome`,
            defaultMessage: `{pairOne} pair 1 and {pairTwo} pair 2`,
          },
          { pairOne: N(e, t[0]), pairTwo: N(e, t[1]) },
        )),
      (F = (e) => [
        e.formatMessage({
          id: `learningBlock.independentAssortment.stage.metaphase`,
          defaultMessage: `Metaphase I`,
        }),
        e.formatMessage({
          id: `learningBlock.independentAssortment.stage.afterMeiosisOne`,
          defaultMessage: `Meiosis I`,
        }),
        e.formatMessage({
          id: `learningBlock.independentAssortment.stage.gametes`,
          defaultMessage: `Gametes`,
        }),
      ]),
      (I = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = P(i, a.upper),
          s = P(i, a.lower),
          c =
            a.phaseIndex === 0
              ? i.formatMessage(
                  {
                    id: `learningBlock.independentAssortment.visualizationAria.metaphase`,
                    defaultMessage: `Metaphase I, orientation {orientation} of 2. One pole faces {upper}; the opposite pole faces {lower}. Pair 1 is longer and pair 2 is shorter; maternal chromosomes are solid and paternal chromosomes are dashed.`,
                  },
                  { orientation: a.orientationIndex + 1, upper: o, lower: s },
                )
              : a.phaseIndex === 1
                ? i.formatMessage(
                    {
                      id: `learningBlock.independentAssortment.visualizationAria.meiosisOne`,
                      defaultMessage: `After meiosis I, orientation {orientation} of 2. One daughter cell receives {upper}; the other receives {lower}. Sister chromatids remain together; maternal chromosomes are solid and paternal chromosomes are dashed.`,
                    },
                    { orientation: a.orientationIndex + 1, upper: o, lower: s },
                  )
                : i.formatMessage(
                    {
                      id: `learningBlock.independentAssortment.visualizationAria.gametes`,
                      defaultMessage: `Haploid gametes, orientation {orientation} of 2. Two gametes receive {upper} and two receive {lower}. Each has one chromosome from each pair; maternal chromosomes are solid and paternal chromosomes are dashed.`,
                    },
                    { orientation: a.orientationIndex + 1, upper: o, lower: s },
                  );
        if (n === `thumbnail`)
          return (0, T.jsx)(`div`, {
            "aria-label": c,
            className: `h-full w-full p-1`,
            role: `img`,
            children: (0, T.jsx)(A, { state: a }),
          });
        let l = F(i);
        return (0, T.jsxs)(`div`, {
          "aria-label": c,
          "data-learning-block-wide-width": `42rem`,
          className: `${C.standardVisualization} text-token-text-primary mx-auto flex w-full max-w-[720px] flex-col px-6 pb-6`,
          role: `img`,
          children: [
            (0, T.jsx)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs`,
              children: l.map((e, t) =>
                (0, T.jsxs)(
                  `span`,
                  {
                    className: `inline-flex items-center gap-2`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className:
                          t === a.phaseIndex
                            ? `font-semibold`
                            : `text-token-text-tertiary`,
                        children: e,
                      }),
                      t < l.length - 1
                        ? (0, T.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `text-token-text-tertiary`,
                            children: `→`,
                          })
                        : null,
                    ],
                  },
                  e,
                ),
              ),
            }),
            (0, T.jsx)(`div`, {
              className: C.diagram,
              children: (0, T.jsx)(k, { state: a }),
            }),
            (0, T.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
              children: [
                (0, T.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1`,
                  children: [
                    (0, T.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `inline-block h-1 w-4 rounded-full`,
                      style: {
                        background: `var(--learning-block-color-primary)`,
                      },
                    }),
                    (0, T.jsx)(t, {
                      id: `learningBlock.independentAssortment.maternalLegend`,
                      defaultMessage: `Maternal · solid`,
                    }),
                  ],
                }),
                (0, T.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1`,
                  children: [
                    (0, T.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `inline-block h-0 w-4 border-t-2 border-dashed`,
                      style: {
                        borderColor: `var(--learning-block-color-secondary)`,
                      },
                    }),
                    (0, T.jsx)(t, {
                      id: `learningBlock.independentAssortment.paternalLegend`,
                      defaultMessage: `Paternal · dashed`,
                    }),
                  ],
                }),
                (0, T.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.pairLegend`,
                    defaultMessage: `Pair 1 long · pair 2 short`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = u([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.independentAssortment.orientationOne`,
                defaultMessage: `Orientation 1`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.independentAssortment.orientationTwo`,
                defaultMessage: `Orientation 2`,
              }),
            },
          ]),
          c = F(i)[a.phaseIndex];
        return (0, T.jsx)(s, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.independentAssortment.controlsDescription`,
            defaultMessage: `Select either equally likely metaphase-I orientation, then move the stage slider to follow homolog separation and the resulting gametes.`,
          }),
          children: (0, T.jsx)(p, {
            inputs: [
              d(`orientationIndex`, { min: 0, max: 1, step: 1 }, e, n, {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.independentAssortment.orientationControl`,
                  defaultMessage: `Metaphase-I orientation`,
                }),
                options: o,
                showValueInput: !1,
                value: a.orientationIndex,
                variable: ``,
              }),
              d(`phaseIndex`, { min: 0, max: 2, step: 1 }, e, n, {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.independentAssortment.stageControl`,
                  defaultMessage: `Meiosis stage`,
                }),
                ariaValueText: c,
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: a.phaseIndex,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = M(n, i.upper),
          s = M(n, i.lower),
          l =
            i.phaseIndex === 0
              ? (0, T.jsx)(t, {
                  id: `learningBlock.independentAssortment.caption.metaphase.title`,
                  defaultMessage: `Two equally likely orientations`,
                })
              : i.phaseIndex === 1
                ? (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.separation.title`,
                    defaultMessage: `Homologs separate in meiosis I`,
                  })
                : (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.gametes.title`,
                    defaultMessage: `Two of four possible combinations`,
                  }),
          u =
            i.phaseIndex === 0
              ? i.orientationIndex === 0
                ? (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.metaphase.aligned`,
                    defaultMessage: `Pairs orient independently; here both maternal homologs face one pole.`,
                  })
                : (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.metaphase.mixed`,
                    defaultMessage: `Pair 2 flips independently; each pole faces a maternal and a paternal homolog.`,
                  })
              : i.phaseIndex === 1
                ? (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.separation.body`,
                    defaultMessage: `One cell receives {upper}, the other {lower}; sister chromatids stay together until meiosis II.`,
                    values: { upper: a, lower: s },
                  })
                : (0, T.jsx)(t, {
                    id: `learningBlock.independentAssortment.caption.gametes.body`,
                    defaultMessage: `Two {upper} and two {lower} gametes form; unlinked genes assort without crossing over.`,
                    values: { upper: a, lower: s },
                  });
        return (0, T.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(o, { content: l, variant: `title` }),
            (0, T.jsx)(o, { content: u }),
          ],
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-fb4d5a1ead72.js.map
