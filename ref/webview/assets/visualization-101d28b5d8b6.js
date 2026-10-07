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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = (e, t) =>
      Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (x = (e) => ({
        exampleIndex: b(e.exampleIndex, 1),
        stageIndex: b(e.stageIndex, 1),
      })),
      (S = [
        {
          physicalBefore: [
            { kind: `water`, x: 72, y: 18 },
            { kind: `water`, x: 116, y: 18 },
            { kind: `water`, x: 80, y: 45 },
            { kind: `water`, x: 124, y: 45 },
          ],
          physicalAfter: [
            { kind: `water`, x: 82, y: 20 },
            { kind: `water`, x: 108, y: 18 },
            { kind: `water`, x: 92, y: 43 },
            { kind: `water`, x: 120, y: 42 },
          ],
          chemicalBefore: [
            { kind: `hydrogen`, x: 76, y: 20 },
            { kind: `hydrogen`, x: 76, y: 46 },
            { kind: `oxygen`, x: 125, y: 33 },
          ],
          chemicalAfter: [
            { kind: `water`, x: 84, y: 30 },
            { kind: `water`, x: 123, y: 37 },
          ],
        },
        {
          physicalBefore: [
            { kind: `sugar`, x: 92, y: 20 },
            { kind: `sugar`, x: 112, y: 20 },
            { kind: `sugar`, x: 92, y: 45 },
            { kind: `sugar`, x: 112, y: 45 },
          ],
          physicalAfter: [
            { kind: `sugar`, x: 70, y: 18 },
            { kind: `sugar`, x: 126, y: 18 },
            { kind: `sugar`, x: 88, y: 47 },
            { kind: `sugar`, x: 137, y: 46 },
          ],
          chemicalBefore: [
            { kind: `iron`, x: 67, y: 18 },
            { kind: `iron`, x: 91, y: 43 },
            { kind: `iron`, x: 110, y: 17 },
            { kind: `iron`, x: 127, y: 44 },
            { kind: `oxygen`, x: 143, y: 16 },
            { kind: `oxygen`, x: 143, y: 33 },
            { kind: `oxygen`, x: 143, y: 51 },
          ],
          chemicalAfter: [
            { kind: `iron-oxide`, x: 87, y: 33 },
            { kind: `iron-oxide`, x: 127, y: 33 },
          ],
        },
      ]),
      (C = (e) => S[b(e, S.length - 1)]));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      v(),
      w(),
      (T = a()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-color-third)`),
      (k = `var(--learning-block-color-fourth)`),
      (A = `var(--learning-block-accent, var(--icon-accent))`),
      (j = `var(--text-tertiary)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = ({ x: e, y: t, color: n, radius: r = 5 }) =>
        (0, T.jsx)(`circle`, {
          cx: e,
          cy: t,
          r,
          fill: n,
          stroke: M,
          strokeWidth: 1.2,
        })),
      (P = ({ x1: e, y1: t, x2: n, y2: r }) =>
        (0, T.jsx)(_, {
          from: { x: e, y: t },
          to: { x: n, y: r },
          variant: `solidNeutral`,
          color: j,
          strokeWidth: 2.4,
        })),
      (F = ({ x: e, y: t }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(P, { x1: e - 6, y1: t + 5, x2: e, y2: t }),
            (0, T.jsx)(P, { x1: e, y1: t, x2: e + 6, y2: t + 5 }),
            (0, T.jsx)(N, { x: e, y: t, color: D, radius: 6 }),
            (0, T.jsx)(N, { x: e - 6, y: t + 5, color: E, radius: 4 }),
            (0, T.jsx)(N, { x: e + 6, y: t + 5, color: E, radius: 4 }),
          ],
        })),
      (I = ({ x: e, y: t, color: n, radius: r }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(P, { x1: e - 5, y1: t, x2: e + 5, y2: t }),
            (0, T.jsx)(N, { x: e - 5, y: t, color: n, radius: r }),
            (0, T.jsx)(N, { x: e + 5, y: t, color: n, radius: r }),
          ],
        })),
      (L = ({ x: e, y: t }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(`path`, {
              d: `M ${e} ${t - 8} L ${e + 7} ${t - 3} L ${e + 5} ${t + 7} L ${e - 5} ${t + 7} L ${e - 7} ${t - 3} Z`,
              fill: k,
              stroke: M,
              strokeWidth: 1.4,
            }),
            (0, T.jsx)(`circle`, { cx: e, cy: t, r: 1.8, fill: M }),
          ],
        })),
      (R = ({ x: e, y: t }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(P, { x1: e - 9, y1: t, x2: e, y2: t - 8 }),
            (0, T.jsx)(P, { x1: e, y1: t - 8, x2: e + 9, y2: t }),
            (0, T.jsx)(P, { x1: e - 9, y1: t, x2: e, y2: t + 8 }),
            (0, T.jsx)(P, { x1: e, y1: t + 8, x2: e + 9, y2: t }),
            (0, T.jsx)(N, { x: e - 9, y: t, color: O, radius: 5.7 }),
            (0, T.jsx)(N, { x: e + 9, y: t, color: O, radius: 5.7 }),
            (0, T.jsx)(N, { x: e, y: t - 8, color: D, radius: 4.7 }),
            (0, T.jsx)(N, { x: e, y: t + 8, color: D, radius: 4.7 }),
            (0, T.jsx)(N, { x: e, y: t, color: D, radius: 4.7 }),
          ],
        })),
      (z = ({ kind: e, x: t, y: n }) => {
        switch (e) {
          case `water`:
            return (0, T.jsx)(F, { x: t, y: n });
          case `hydrogen`:
            return (0, T.jsx)(I, { x: t, y: n, color: E, radius: 4.5 });
          case `oxygen`:
            return (0, T.jsx)(I, { x: t, y: n, color: D, radius: 5 });
          case `iron`:
            return (0, T.jsx)(N, { x: t, y: n, color: O, radius: 5.7 });
          case `iron-oxide`:
            return (0, T.jsx)(R, { x: t, y: n });
          case `sugar`:
            return (0, T.jsx)(L, { x: t, y: n });
        }
      }),
      (B = ({ kind: e }) => {
        switch (e) {
          case `ice`:
            return (0, T.jsxs)(`g`, {
              children: [
                (0, T.jsx)(`path`, {
                  d: `M 8 25 L 21 17 L 35 23 L 22 31 Z M 8 25 L 8 43 L 22 51 L 22 31 Z M 22 31 L 35 23 L 35 41 L 22 51 Z`,
                  fill: `none`,
                  stroke: E,
                  strokeLinejoin: `round`,
                  strokeWidth: 2,
                }),
                (0, T.jsx)(`path`, {
                  d: `M 13 29 L 30 38 M 16 22 L 16 46`,
                  stroke: E,
                  opacity: 0.55,
                }),
              ],
            });
          case `liquid-water`:
          case `formed-water`:
            return (0, T.jsxs)(`g`, {
              children: [
                (0, T.jsx)(`path`, {
                  d: `M 22 16 C 17 25 12 30 12 37 A 10 10 0 0 0 32 37 C 32 30 27 25 22 16 Z`,
                  fill: E,
                  opacity: 0.85,
                }),
                (0, T.jsx)(`path`, {
                  d: `M 10 51 Q 22 47 34 51`,
                  fill: `none`,
                  stroke: E,
                  strokeLinecap: `round`,
                  strokeWidth: 2,
                }),
              ],
            });
          case `gases`:
            return (0, T.jsxs)(`g`, {
              fill: `none`,
              strokeWidth: 2,
              children: [
                (0, T.jsx)(`circle`, { cx: 15, cy: 25, r: 7, stroke: E }),
                (0, T.jsx)(`circle`, { cx: 27, cy: 41, r: 9, stroke: D }),
                (0, T.jsx)(`path`, {
                  d: `M 8 45 Q 13 43 17 47 M 26 18 Q 30 15 34 19`,
                  stroke: j,
                }),
              ],
            });
          case `sugar-crystal`:
            return (0, T.jsxs)(`g`, {
              fill: k,
              stroke: M,
              strokeWidth: 1.2,
              children: [
                (0, T.jsx)(`path`, { d: `M 8 28 L 18 19 L 26 27 L 16 38 Z` }),
                (0, T.jsx)(`path`, { d: `M 18 37 L 28 27 L 36 36 L 25 47 Z` }),
                (0, T.jsx)(`path`, { d: `M 9 44 L 16 36 L 23 43 L 15 51 Z` }),
              ],
            });
          case `sugar-solution`:
            return (0, T.jsxs)(`g`, {
              children: [
                (0, T.jsx)(`path`, {
                  d: `M 10 18 L 12 49 Q 22 55 32 49 L 34 18`,
                  fill: `none`,
                  stroke: E,
                  strokeLinejoin: `round`,
                  strokeWidth: 2,
                }),
                (0, T.jsx)(`path`, {
                  d: `M 12 32 Q 22 29 33 32`,
                  fill: `none`,
                  stroke: E,
                  strokeWidth: 1.6,
                }),
                (0, T.jsx)(`circle`, { cx: 17, cy: 40, r: 2.5, fill: k }),
                (0, T.jsx)(`circle`, { cx: 26, cy: 45, r: 2.5, fill: k }),
              ],
            });
          case `iron`:
            return (0, T.jsxs)(`g`, {
              children: [
                (0, T.jsx)(`rect`, {
                  x: 8,
                  y: 25,
                  width: 28,
                  height: 19,
                  rx: 3,
                  fill: O,
                  opacity: 0.8,
                }),
                (0, T.jsx)(`path`, {
                  d: `M 12 30 L 30 30 M 12 36 L 25 36`,
                  stroke: M,
                  strokeWidth: 1.8,
                }),
              ],
            });
          case `rust`:
            return (0, T.jsxs)(`g`, {
              children: [
                (0, T.jsx)(`path`, {
                  d: `M 9 25 L 34 24 L 36 43 L 8 45 Z`,
                  fill: O,
                  opacity: 0.62,
                  stroke: O,
                  strokeLinejoin: `round`,
                  strokeWidth: 1.5,
                }),
                (0, T.jsx)(`circle`, { cx: 16, cy: 31, r: 3, fill: D }),
                (0, T.jsx)(`circle`, { cx: 27, cy: 37, r: 4, fill: D }),
                (0, T.jsx)(`circle`, { cx: 16, cy: 40, r: 2.5, fill: D }),
              ],
            });
        }
      }),
      (V = ({ active: e, macro: t, particles: n, revealParticles: r }) =>
        (0, T.jsx)(`div`, {
          className: `h-[60px] overflow-hidden rounded-xl transition-opacity duration-150`,
          style: {
            background: `var(--bg-secondary)`,
            opacity: e ? 1 : 0.86,
            outline: e
              ? `1px solid var(--border-heavy)`
              : `1px solid var(--border-light)`,
          },
          children: (0, T.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 156 68`,
            children: [
              (0, T.jsx)(B, { kind: t }),
              (0, T.jsx)(`path`, {
                d: `M 45 10 L 45 58`,
                stroke: M,
                strokeWidth: 1.5,
              }),
              r
                ? n.map((e, t) =>
                    (0, T.jsx)(z, { ...e }, `${e.kind}-${e.x}-${e.y}-${t}`),
                  )
                : null,
            ],
          }),
        })),
      (H = (e, t) =>
        t === 0
          ? {
              physicalBefore: e.formatMessage({
                id: `learningBlock.physicalChemical.iceBefore`,
                defaultMessage: `Ice`,
              }),
              physicalAfter: e.formatMessage({
                id: `learningBlock.physicalChemical.iceAfter`,
                defaultMessage: `Liquid water`,
              }),
              chemicalBefore: `2H₂ + O₂`,
              chemicalAfter: `2H₂O`,
              chemicalBeforeLatex: `2\\mathrm{H}_2 + \\mathrm{O}_2`,
              chemicalAfterLatex: `2\\mathrm{H}_2\\mathrm{O}`,
            }
          : (() => {
              let t = e.formatMessage({
                id: `learningBlock.physicalChemical.rustLabel`,
                defaultMessage: `rust`,
              });
              return {
                physicalBefore: e.formatMessage({
                  id: `learningBlock.physicalChemical.sugarBefore`,
                  defaultMessage: `Sugar crystal`,
                }),
                physicalAfter: e.formatMessage({
                  id: `learningBlock.physicalChemical.sugarAfter`,
                  defaultMessage: `Sugar in water`,
                }),
                chemicalBefore: `4Fe + 3O₂`,
                chemicalAfter: `2Fe₂O₃ (${t})`,
                chemicalBeforeLatex: `4\\mathrm{Fe} + 3\\mathrm{O}_2`,
                chemicalAfterLatex: `2\\mathrm{Fe}_2\\mathrm{O}_3`,
                chemicalAfterSuffix: `(${t})`,
              };
            })()),
      (U = ({
        title: e,
        beforeLabel: t,
        afterLabel: n,
        beforeMacro: r,
        afterMacro: i,
        before: a,
        after: o,
        stageIndex: s,
        color: c,
      }) =>
        (0, T.jsxs)(`section`, {
          className: `min-w-0`,
          children: [
            (0, T.jsx)(`div`, {
              className: `mb-1 text-xs font-semibold`,
              style: { color: c },
              children: e,
            }),
            (0, T.jsxs)(`div`, {
              className: `grid min-w-0 items-center gap-2`,
              style: {
                gridTemplateColumns: `minmax(0,1fr) 24px minmax(0,1fr)`,
              },
              children: [
                (0, T.jsx)(V, {
                  active: s === 0,
                  macro: r,
                  particles: a,
                  revealParticles: !0,
                }),
                (0, T.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-6 w-full`,
                  viewBox: `0 0 24 24`,
                  children: (0, T.jsx)(y, {
                    anchor: { x: 1, y: 12 },
                    toward: { x: 23, y: 12 },
                    size: 1,
                    strokeWidth: 2,
                    color: c,
                  }),
                }),
                (0, T.jsx)(V, {
                  active: s === 1,
                  macro: i,
                  particles: o,
                  revealParticles: s === 1,
                }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `mt-1 grid min-w-0 gap-2`,
              style: {
                gridTemplateColumns: `minmax(0,1fr) 24px minmax(0,1fr)`,
              },
              children: [
                (0, T.jsx)(`span`, {
                  className: `text-token-text-secondary min-h-4 text-xs leading-4 break-words`,
                  children: t,
                }),
                (0, T.jsx)(`span`, {}),
                (0, T.jsx)(`span`, {
                  className: `text-token-text-secondary min-h-4 text-right text-xs leading-4 break-words`,
                  children: n,
                }),
              ],
            }),
          ],
        })),
      (W = ({ aria: e, exampleIndex: t, stageIndex: n }) => {
        let r = n === 0 ? 1 : 0.55,
          i = n === 1 ? 1 : 0.7;
        return (0, T.jsx)(`div`, {
          role: `img`,
          "aria-label": e,
          className: `h-full w-full`,
          children: (0, T.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 108 82`,
            children: [
              t === 0
                ? (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsxs)(`g`, {
                        opacity: r,
                        children: [
                          (0, T.jsx)(F, { x: 17, y: 15 }),
                          (0, T.jsx)(F, { x: 36, y: 27 }),
                          (0, T.jsx)(I, {
                            x: 15,
                            y: 54,
                            color: E,
                            radius: 4.5,
                          }),
                          (0, T.jsx)(I, {
                            x: 15,
                            y: 70,
                            color: E,
                            radius: 4.5,
                          }),
                          (0, T.jsx)(I, { x: 38, y: 62, color: D, radius: 5 }),
                        ],
                      }),
                      (0, T.jsxs)(`g`, {
                        opacity: i,
                        children: [
                          (0, T.jsx)(F, { x: 76, y: 16 }),
                          (0, T.jsx)(F, { x: 93, y: 26 }),
                          (0, T.jsx)(F, { x: 76, y: 53 }),
                          (0, T.jsx)(F, { x: 95, y: 65 }),
                        ],
                      }),
                    ],
                  })
                : (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsxs)(`g`, {
                        opacity: r,
                        children: [
                          (0, T.jsx)(L, { x: 17, y: 15 }),
                          (0, T.jsx)(L, { x: 33, y: 15 }),
                          (0, T.jsx)(L, { x: 17, y: 31 }),
                          (0, T.jsx)(L, { x: 33, y: 31 }),
                          (0, T.jsx)(N, {
                            x: 12,
                            y: 54,
                            color: O,
                            radius: 5.7,
                          }),
                          (0, T.jsx)(N, {
                            x: 27,
                            y: 70,
                            color: O,
                            radius: 5.7,
                          }),
                          (0, T.jsx)(N, {
                            x: 31,
                            y: 53,
                            color: D,
                            radius: 4.7,
                          }),
                          (0, T.jsx)(N, {
                            x: 43,
                            y: 62,
                            color: D,
                            radius: 4.7,
                          }),
                          (0, T.jsx)(N, {
                            x: 41,
                            y: 73,
                            color: D,
                            radius: 4.7,
                          }),
                        ],
                      }),
                      (0, T.jsxs)(`g`, {
                        opacity: i,
                        children: [
                          (0, T.jsx)(L, { x: 71, y: 14 }),
                          (0, T.jsx)(L, { x: 96, y: 15 }),
                          (0, T.jsx)(L, { x: 80, y: 33 }),
                          (0, T.jsx)(L, { x: 99, y: 35 }),
                          (0, T.jsx)(R, { x: 84, y: 61 }),
                        ],
                      }),
                    ],
                  }),
              (0, T.jsx)(y, {
                anchor: { x: 49, y: 22 },
                toward: { x: 65, y: 22 },
                size: 1,
                strokeWidth: 1.8,
                color: E,
              }),
              (0, T.jsx)(y, {
                anchor: { x: 49, y: 60 },
                toward: { x: 65, y: 60 },
                size: 1,
                strokeWidth: 1.8,
                color: D,
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          { exampleIndex: a, stageIndex: o } = x(e),
          s = H(r, a),
          c = C(a),
          l = r.formatMessage(
            o === 0
              ? {
                  id: `learningBlock.physicalChemical.stage.before`,
                  defaultMessage: `Before`,
                  description: `Before stage label.`,
                }
              : {
                  id: `learningBlock.physicalChemical.stage.after`,
                  defaultMessage: `After`,
                  description: `After stage label.`,
                },
          ),
          u = r.formatMessage(
            {
              id: `learningBlock.physicalChemical.visualizationAria`,
              defaultMessage: `{stage}. Physical process: {physicalBefore} changes to {physicalAfter}, with the same particles. Chemical process: {chemicalBefore} changes to {chemicalAfter}, with the same atoms regrouped into different particles.`,
            },
            { stage: l, ...s },
          );
        return t === `thumbnail`
          ? (0, T.jsx)(W, { aria: u, exampleIndex: a, stageIndex: o })
          : (0, T.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary mx-auto flex w-full max-w-[620px] flex-col justify-center gap-2 px-6 pb-6`,
              children: [
                (0, T.jsxs)(`div`, {
                  className: `text-token-text-secondary grid min-w-0 gap-2 text-xs font-semibold`,
                  style: {
                    gridTemplateColumns: `minmax(0,1fr) 24px minmax(0,1fr)`,
                  },
                  children: [
                    (0, T.jsx)(`span`, {
                      style: { color: o === 0 ? A : void 0 },
                      children: (0, T.jsx)(n, {
                        id: `learningBlock.physicalChemical.stage.before`,
                        defaultMessage: `Before`,
                      }),
                    }),
                    (0, T.jsx)(`span`, {}),
                    (0, T.jsx)(`span`, {
                      className: `text-right`,
                      style: { color: o === 1 ? A : void 0 },
                      children: (0, T.jsx)(n, {
                        id: `learningBlock.physicalChemical.stage.after`,
                        defaultMessage: `After`,
                      }),
                    }),
                  ],
                }),
                (0, T.jsx)(U, {
                  title: r.formatMessage({
                    id: `learningBlock.physicalChemical.physicalTitle`,
                    defaultMessage: `Physical · same particles`,
                  }),
                  beforeLabel: s.physicalBefore,
                  afterLabel: s.physicalAfter,
                  beforeMacro: a === 0 ? `ice` : `sugar-crystal`,
                  afterMacro: a === 0 ? `liquid-water` : `sugar-solution`,
                  before: c.physicalBefore,
                  after: c.physicalAfter,
                  stageIndex: o,
                  color: E,
                }),
                (0, T.jsx)(U, {
                  title: r.formatMessage({
                    id: `learningBlock.physicalChemical.chemicalTitle`,
                    defaultMessage: `Chemical · atoms regroup`,
                  }),
                  beforeLabel: (0, T.jsx)(p, { latex: s.chemicalBeforeLatex }),
                  afterLabel: (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsx)(p, { latex: s.chemicalAfterLatex }),
                      s.chemicalAfterSuffix
                        ? ` ${s.chemicalAfterSuffix}`
                        : null,
                    ],
                  }),
                  beforeMacro: a === 0 ? `gases` : `iron`,
                  afterMacro: a === 0 ? `formed-water` : `rust`,
                  before: c.chemicalBefore,
                  after: c.chemicalAfter,
                  stageIndex: o,
                  color: D,
                }),
              ],
            });
      }),
      (K = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          s = x(e),
          c = a.formatMessage({
            id: `learningBlock.physicalChemical.stageSelector`,
            defaultMessage: `Before or after`,
          }),
          l = a.formatMessage(
            s.stageIndex === 0
              ? t({
                  id: `learningBlock.physicalChemical.stageValue.before`,
                  defaultMessage: `Before`,
                })
              : t({
                  id: `learningBlock.physicalChemical.stageValue.after`,
                  defaultMessage: `After`,
                }),
          );
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.physicalChemical.controlsDescription`,
            defaultMessage: `Choose a pair, then move from before to after to reveal how the particles change.`,
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: s.exampleIndex,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.physicalChemical.exampleSelector`,
                  defaultMessage: `Examples`,
                }),
                options: [
                  {
                    value: 0,
                    label: a.formatMessage({
                      id: `learningBlock.physicalChemical.option.iceWater`,
                      defaultMessage: `Melt + water`,
                    }),
                  },
                  {
                    value: 1,
                    label: a.formatMessage({
                      id: `learningBlock.physicalChemical.option.sugarRust`,
                      defaultMessage: `Sugar + rust`,
                    }),
                  },
                ],
                onChange: (e) =>
                  r(
                    (t) => ({ ...t, exampleIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: s.stageIndex,
                sliderStyle: `stepped`,
                ariaLabel: c,
                ariaValueText: l,
                onChange: (e) =>
                  r(
                    (t) => ({ ...t, stageIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        "use forget";
        let n = i(),
          { exampleIndex: r, stageIndex: a } = x(e),
          o = n.formatMessage(
            t(
              a === 0
                ? {
                    id: `learningBlock.physicalChemical.caption.beforeTitle`,
                    defaultMessage: `Before the change`,
                  }
                : {
                    id: `learningBlock.physicalChemical.caption.afterTitle`,
                    defaultMessage: `After the change`,
                  },
            ),
          ),
          s =
            a === 0
              ? r === 0
                ? n.formatMessage({
                    id: `learningBlock.physicalChemical.caption.iceBefore`,
                    defaultMessage: `Ice: open lattice. Reactants: hydrogen + oxygen.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.physicalChemical.caption.sugarBefore`,
                    defaultMessage: `Sugar: clustered particles. Reactants: iron + oxygen.`,
                  })
              : r === 0
                ? n.formatMessage({
                    id: `learningBlock.physicalChemical.caption.iceAfter`,
                    defaultMessage: `Molecules move closer; atoms form water.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.physicalChemical.caption.sugarAfter`,
                    defaultMessage: `Sugar spreads; atoms form rust.`,
                  });
        return (0, T.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(l, { content: o, variant: `title` }),
            (0, T.jsx)(l, { content: s }),
          ],
        });
      }));
  }))();
}
J();
export { q as Caption, K as Controls, G as Visualization };
//# sourceMappingURL=visualization-101d28b5d8b6.js.map
