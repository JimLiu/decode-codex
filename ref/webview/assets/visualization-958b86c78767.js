import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W;
function G() {
  return (G = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      _(),
      m(),
      (v = r()),
      (y = `var(--learning-block-accent)`),
      (b = `var(--learning-block-color-primary)`),
      (x = `var(--learning-block-color-secondary)`),
      (S = `var(--learning-block-color-companion)`),
      (C = `var(--learning-block-accent-surface)`),
      (w = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (T = (e) => ({
        stage: Math.min(
          4,
          Math.max(1, Number.isFinite(e.stage) ? Math.round(e.stage ?? 3) : 3),
        ),
        laterAntigen: +(e.laterAntigen === 1),
      })),
      (E = (e, t) => {
        switch (e) {
          case 2:
            return t.formatMessage({
              id: `learningBlock.clonalSelection.stage.firstExposure`,
              defaultMessage: `First exposure and selection`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.clonalSelection.stage.expansion`,
              defaultMessage: `Expansion and differentiation`,
            });
          case 4:
            return t.formatMessage({
              id: `learningBlock.clonalSelection.stage.laterExposure`,
              defaultMessage: `Later exposure and response`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.clonalSelection.stage.naive`,
              defaultMessage: `Naive repertoire`,
            });
        }
      }),
      (D = ({ children: e, left: t, top: n, secondary: r = !1 }) =>
        (0, v.jsx)(g, {
          "aria-hidden": !0,
          bodyHeight: 20,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: r
            ? `text-xs text-token-text-secondary`
            : `text-xs font-semibold text-token-text-primary`,
          fill: w,
          paddingX: 4,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { left: t, top: n },
          children: e,
        })),
      (O = ({ specificity: e, angle: t, color: n }) =>
        (0, v.jsxs)(`g`, {
          transform: `rotate(${t})`,
          fill: `none`,
          stroke: n,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: 2.6,
          children: [
            (0, v.jsx)(`path`, { d: `M 0 -20 L 0 -26` }),
            e === `triangle`
              ? (0, v.jsx)(`path`, { d: `M 0 -26 L -5 -32 M 0 -26 L 5 -32` })
              : null,
            e === `square`
              ? (0, v.jsx)(`path`, {
                  d: `M 0 -26 L -6 -26 L -6 -31 M 0 -26 L 6 -26 L 6 -31`,
                })
              : null,
            e === `round`
              ? (0, v.jsx)(`path`, { d: `M -6 -29 Q 0 -22 6 -29` })
              : null,
            e === `hook`
              ? (0, v.jsx)(`path`, { d: `M -5 -31 Q 2 -24 7 -31` })
              : null,
          ],
        })),
      (k = ({
        x: e,
        y: t,
        kind: n,
        specificity: r,
        color: i,
        faded: a = !1,
      }) => {
        let o = n === `plasma`,
          s = n === `memory`;
        return (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          opacity: a ? 0.26 : 1,
          children: [
            o
              ? (0, v.jsx)(`ellipse`, {
                  cx: 0,
                  cy: 0,
                  fill: C,
                  rx: 24,
                  ry: 17,
                  stroke: i,
                  strokeWidth: 2.4,
                  transform: `rotate(-12)`,
                })
              : (0, v.jsx)(`circle`, {
                  cx: 0,
                  cy: 0,
                  fill: C,
                  r: 20,
                  stroke: i,
                  strokeWidth: 2.4,
                }),
            (0, v.jsx)(`circle`, {
              cx: o ? -8 : -5,
              cy: 5,
              fill: i,
              opacity: 0.62,
              r: 6,
            }),
            s
              ? (0, v.jsx)(`circle`, {
                  cx: 0,
                  cy: 0,
                  fill: `none`,
                  r: 15,
                  stroke: i,
                  strokeWidth: 1.4,
                })
              : null,
            o
              ? null
              : (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(O, { specificity: r, angle: -44, color: i }),
                    (0, v.jsx)(O, { specificity: r, angle: 44, color: i }),
                  ],
                }),
            n === `clone`
              ? (0, v.jsx)(O, { specificity: r, angle: 140, color: i })
              : null,
          ],
        });
      }),
      (A = ({ x: e, y: t, specificity: n, color: r }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          fill: r,
          stroke: r,
          children: [
            n === `triangle`
              ? (0, v.jsx)(`path`, { d: `M -6 5 L 0 -6 L 6 5 Z` })
              : null,
            n === `square`
              ? (0, v.jsx)(`rect`, {
                  height: 11,
                  rx: 1.2,
                  width: 11,
                  x: -5.5,
                  y: -5.5,
                })
              : null,
            n === `round`
              ? (0, v.jsx)(`circle`, { cx: 0, cy: 0, r: 5.5 })
              : null,
            n === `hook`
              ? (0, v.jsx)(`path`, { d: `M -5 -5 L 6 0 L -5 5 Z` })
              : null,
          ],
        })),
      (j = ({ x: e, y: t, specificity: n, color: r, scale: i = 1 }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${i})`,
          fill: `none`,
          stroke: r,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: 2.5,
          children: [
            (0, v.jsx)(`path`, { d: `M 0 8 L 0 1 L -6 -6 M 0 1 L 6 -6` }),
            n === `triangle`
              ? (0, v.jsx)(`path`, { d: `M -8 -8 L -5 -10 M 5 -10 L 8 -8` })
              : null,
            n === `square`
              ? (0, v.jsx)(`path`, { d: `M -10 -6 L -4 -6 M 4 -6 L 10 -6` })
              : null,
            n === `round`
              ? (0, v.jsx)(`path`, {
                  d: `M -8 -8 Q -6 -5 -4 -8 M 4 -8 Q 6 -5 8 -8`,
                })
              : null,
            n === `hook`
              ? (0, v.jsx)(`path`, {
                  d: `M -9 -5 Q -7 -11 -4 -8 M 4 -8 Q 7 -11 9 -5`,
                })
              : null,
          ],
        })),
      (M = ({ from: e, to: t, color: n = y }) =>
        (0, v.jsx)(h, {
          arrowHeadHalfWidth: 3.5,
          arrowHeadLength: 6,
          color: n,
          from: e,
          strokeWidth: 2,
          to: t,
          variant: `roundedArrowAccent`,
        })),
      (N = [
        [`square`, x, 60],
        [`triangle`, y, 112],
        [`round`, S, 164],
        [`hook`, b, 216],
      ]),
      (P = ({ selected: e }) =>
        (0, v.jsx)(v.Fragment, {
          children: N.map(([t, n, r]) =>
            (0, v.jsx)(
              k,
              {
                color: n,
                faded: e && t !== `triangle`,
                kind: `naive`,
                specificity: t,
                x: 62,
                y: r,
              },
              t,
            ),
          ),
        })),
      (F = () =>
        (0, v.jsx)(v.Fragment, {
          children: [101, 112, 123].map((e) =>
            (0, v.jsx)(
              A,
              { color: y, specificity: `triangle`, x: 24, y: e },
              e,
            ),
          ),
        })),
      (I = ({ differentiated: e }) =>
        (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(P, { selected: !0 }),
            (0, v.jsx)(F, {}),
            (0, v.jsx)(M, { from: { x: 84, y: 112 }, to: { x: 144, y: 136 } }),
            (0, v.jsx)(k, {
              color: y,
              kind: `clone`,
              specificity: `triangle`,
              x: 166,
              y: 136,
            }),
            e
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(M, {
                      from: { x: 188, y: 125 },
                      to: { x: 223, y: 85 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 190, y: 136 },
                      to: { x: 222, y: 136 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 188, y: 149 },
                      to: { x: 223, y: 190 },
                    }),
                    [84, 136, 190].map((e) =>
                      (0, v.jsx)(
                        k,
                        {
                          color: y,
                          kind: `clone`,
                          specificity: `triangle`,
                          x: 244,
                          y: e,
                        },
                        e,
                      ),
                    ),
                    (0, v.jsx)(M, {
                      from: { x: 267, y: 84 },
                      to: { x: 295, y: 69 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 266, y: 139 },
                      to: { x: 296, y: 117 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 267, y: 192 },
                      to: { x: 296, y: 192 },
                    }),
                    (0, v.jsx)(k, {
                      color: y,
                      kind: `plasma`,
                      specificity: `triangle`,
                      x: 321,
                      y: 67,
                    }),
                    (0, v.jsx)(k, {
                      color: y,
                      kind: `plasma`,
                      specificity: `triangle`,
                      x: 321,
                      y: 117,
                    }),
                    (0, v.jsx)(k, {
                      color: y,
                      kind: `memory`,
                      specificity: `triangle`,
                      x: 318,
                      y: 193,
                    }),
                    (0, v.jsx)(k, {
                      color: y,
                      kind: `memory`,
                      specificity: `triangle`,
                      x: 363,
                      y: 193,
                    }),
                    [57, 86, 114, 141].map((e, t) =>
                      (0, v.jsx)(
                        j,
                        {
                          color: y,
                          scale: t % 2 == 0 ? 1.1 : 1,
                          specificity: `triangle`,
                          x: 373,
                          y: e,
                        },
                        e,
                      ),
                    ),
                  ],
                })
              : null,
          ],
        })),
      (L = ({ fast: e, color: t, specificity: n }) => {
        let r = e ? 254 : 300;
        return (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(`circle`, {
              cx: 189,
              cy: 222,
              fill: `none`,
              r: 8,
              stroke: t,
              strokeWidth: 2,
            }),
            (0, v.jsx)(`path`, {
              d: e
                ? `M 189 222 L 189 217 M 189 222 L 194 223`
                : `M 189 222 L 189 217 M 189 222 L 184 224`,
              fill: `none`,
              stroke: t,
              strokeLinecap: `round`,
              strokeWidth: 2,
            }),
            (0, v.jsx)(h, {
              color: t,
              dashArray: `4 4`,
              from: { x: 204, y: 222 },
              opacity: 0.65,
              strokeWidth: 1.8,
              to: { x: r - 16, y: 222 },
              variant: `guideDashed`,
            }),
            (0, v.jsx)(j, {
              color: t,
              scale: 0.9,
              specificity: n,
              x: r,
              y: 220,
            }),
            (0, v.jsx)(j, {
              color: t,
              scale: 0.9,
              specificity: n,
              x: r + 20,
              y: 220,
            }),
            e
              ? (0, v.jsx)(j, {
                  color: t,
                  scale: 0.9,
                  specificity: n,
                  x: r + 40,
                  y: 220,
                })
              : null,
          ],
        });
      }),
      (R = ({ different: e }) => {
        let t = e ? `square` : `triangle`,
          n = e ? x : y,
          r = e ? [92, 150] : [58, 102, 146, 190],
          i = e
            ? [
                [367, 88],
                [387, 109],
                [369, 147],
                [388, 167],
              ]
            : [
                [367, 53],
                [389, 74],
                [367, 97],
                [389, 119],
                [368, 141],
                [389, 163],
                [367, 184],
                [389, 205],
              ];
        return (0, v.jsxs)(v.Fragment, {
          children: [
            [63, 115, 167].map((t) =>
              (0, v.jsx)(
                k,
                {
                  color: y,
                  faded: e,
                  kind: `memory`,
                  specificity: `triangle`,
                  x: 70,
                  y: t,
                },
                t,
              ),
            ),
            [101, 115, 129].map((e) =>
              (0, v.jsx)(A, { color: n, specificity: t, x: 25, y: e }, e),
            ),
            e
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(h, {
                      color: x,
                      from: { x: 31, y: 136 },
                      strokeWidth: 2,
                      to: { x: 31, y: 190 },
                      variant: `solidAccent`,
                    }),
                    (0, v.jsx)(M, {
                      color: x,
                      from: { x: 31, y: 190 },
                      to: { x: 142, y: 190 },
                    }),
                    (0, v.jsx)(k, {
                      color: x,
                      kind: `naive`,
                      specificity: `square`,
                      x: 166,
                      y: 190,
                    }),
                    (0, v.jsx)(M, {
                      color: x,
                      from: { x: 189, y: 178 },
                      to: { x: 227, y: 116 },
                    }),
                    (0, v.jsx)(M, {
                      color: x,
                      from: { x: 190, y: 194 },
                      to: { x: 228, y: 165 },
                    }),
                    (0, v.jsx)(k, {
                      color: x,
                      kind: `clone`,
                      specificity: `square`,
                      x: 249,
                      y: 110,
                    }),
                    (0, v.jsx)(k, {
                      color: x,
                      kind: `clone`,
                      specificity: `square`,
                      x: 251,
                      y: 165,
                    }),
                  ],
                })
              : (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(M, {
                      from: { x: 92, y: 67 },
                      to: { x: 142, y: 99 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 95, y: 115 },
                      to: { x: 142, y: 125 },
                    }),
                    (0, v.jsx)(M, {
                      from: { x: 92, y: 166 },
                      to: { x: 142, y: 151 },
                    }),
                    [98, 128, 158].map((e, t) =>
                      (0, v.jsx)(
                        k,
                        {
                          color: y,
                          kind: `clone`,
                          specificity: `triangle`,
                          x: 166 + (t % 2) * 23,
                          y: e,
                        },
                        e,
                      ),
                    ),
                    (0, v.jsx)(M, {
                      from: { x: 211, y: 128 },
                      to: { x: 247, y: 128 },
                    }),
                  ],
                }),
            r.map((r, i) =>
              (0, v.jsxs)(
                `g`,
                {
                  children: [
                    (0, v.jsx)(M, {
                      color: n,
                      from: {
                        x: e ? 272 : 247,
                        y: e ? (i === 0 ? 110 : 165) : 128,
                      },
                      to: { x: 292, y: r },
                    }),
                    (0, v.jsx)(k, {
                      color: n,
                      kind: `plasma`,
                      specificity: t,
                      x: 317,
                      y: r,
                    }),
                  ],
                },
                r,
              ),
            ),
            i.map(([e, r], i) =>
              (0, v.jsx)(
                j,
                {
                  color: n,
                  scale: i % 3 == 0 ? 1.08 : 1,
                  specificity: t,
                  x: e,
                  y: r,
                },
                `${e}-${r}`,
              ),
            ),
            (0, v.jsx)(L, { color: n, fast: !e, specificity: t }),
          ],
        });
      }),
      (z = ({ stage: e, different: t }) => {
        if (e === 1)
          return (0, v.jsxs)(v.Fragment, {
            children: [
              (0, v.jsx)(k, {
                color: x,
                kind: `naive`,
                specificity: `square`,
                x: 28,
                y: 48,
              }),
              (0, v.jsx)(k, {
                color: y,
                kind: `naive`,
                specificity: `triangle`,
                x: 78,
                y: 48,
              }),
              (0, v.jsx)(k, {
                color: S,
                kind: `naive`,
                specificity: `round`,
                x: 128,
                y: 48,
              }),
            ],
          });
        if (e === 2)
          return (0, v.jsxs)(v.Fragment, {
            children: [
              (0, v.jsx)(A, {
                color: y,
                specificity: `triangle`,
                x: 14,
                y: 50,
              }),
              (0, v.jsx)(k, {
                color: y,
                kind: `naive`,
                specificity: `triangle`,
                x: 45,
                y: 50,
              }),
              (0, v.jsx)(M, { from: { x: 68, y: 50 }, to: { x: 91, y: 50 } }),
              (0, v.jsx)(k, {
                color: y,
                kind: `clone`,
                specificity: `triangle`,
                x: 114,
                y: 50,
              }),
            ],
          });
        let n = e === 4 && t ? x : y,
          r = e === 4 && t ? `square` : `triangle`;
        return (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(k, {
              color: e === 4 && t ? x : y,
              kind: e === 4 && !t ? `memory` : `clone`,
              specificity: r,
              x: 38,
              y: 51,
            }),
            (0, v.jsx)(M, {
              color: n,
              from: { x: 61, y: 45 },
              to: { x: 84, y: 29 },
            }),
            (0, v.jsx)(M, {
              color: n,
              from: { x: 61, y: 58 },
              to: { x: 84, y: 73 },
            }),
            (0, v.jsx)(k, {
              color: n,
              kind: `plasma`,
              specificity: r,
              x: 109,
              y: 27,
            }),
            (0, v.jsx)(k, {
              color: n,
              kind: e === 3 ? `memory` : `plasma`,
              specificity: r,
              x: 107,
              y: 74,
            }),
            (0, v.jsx)(j, { color: n, specificity: r, x: 141, y: 25 }),
            e === 4 && !t
              ? (0, v.jsx)(j, { color: n, specificity: r, x: 144, y: 54 })
              : null,
          ],
        });
      }),
      (B = (e) => ({
        naive: e.formatMessage({
          id: `learningBlock.clonalSelection.label.naive`,
          defaultMessage: `Naive B cells`,
        }),
        selected: e.formatMessage({
          id: `learningBlock.clonalSelection.label.selected`,
          defaultMessage: `Selected clone`,
        }),
        plasma: e.formatMessage({
          id: `learningBlock.clonalSelection.label.plasma`,
          defaultMessage: `Plasma cells`,
        }),
        memory: e.formatMessage({
          id: `learningBlock.clonalSelection.label.memory`,
          defaultMessage: `Memory B cells`,
        }),
      })),
      (V = (e, t, n) =>
        e === 1
          ? n.formatMessage({
              id: `learningBlock.clonalSelection.visualSummary.naive`,
              defaultMessage: `Naive repertoire: four B-cell clones display different receptor specificities before antigen exposure.`,
            })
          : e === 2
            ? n.formatMessage({
                id: `learningBlock.clonalSelection.visualSummary.selection`,
                defaultMessage: `First exposure: antigen matches one pre-existing B cell, which is selected with the usual activation help.`,
              })
            : e === 3
              ? n.formatMessage({
                  id: `learningBlock.clonalSelection.visualSummary.expansion`,
                  defaultMessage: `Primary response: the selected B-cell clone expands and differentiates into antibody-secreting plasma cells and persistent memory B cells.`,
                })
              : t
                ? n.formatMessage({
                    id: `learningBlock.clonalSelection.visualSummary.different`,
                    defaultMessage: `Later exposure to a different antigen: the original memory clone remains unmatched while a different naive clone starts a slower, smaller primary response.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.clonalSelection.visualSummary.same`,
                    defaultMessage: `Later exposure to the same antigen: memory B cells rapidly expand into more plasma cells, producing earlier and greater antibody output.`,
                  })),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          { stage: i, laterAntigen: a } = T(e),
          o = a === 1,
          s = B(r),
          c = t === `thumbnail`,
          l = V(i, o, r);
        return c
          ? (0, v.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, v.jsx)(`svg`, {
                "aria-hidden": !0,
                className: `h-full w-full`,
                lang: r.locale,
                preserveAspectRatio: `xMidYMid meet`,
                viewBox: `0 0 164 102`,
                children: (0, v.jsx)(z, { different: o, stage: i }),
              }),
            })
          : (0, v.jsx)(`div`, {
              className: `text-token-text-primary flex h-[246px] w-full items-center justify-center px-6 pb-6 md:h-[312px]`,
              children: (0, v.jsxs)(`div`, {
                "aria-label": l,
                className: `relative aspect-[5/3] w-full max-w-[440px]`,
                role: `img`,
                children: [
                  (0, v.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `h-full w-full overflow-visible`,
                    lang: r.locale,
                    preserveAspectRatio: `xMidYMid meet`,
                    viewBox: `0 0 410 246`,
                    children: [
                      i === 1 ? (0, v.jsx)(P, { selected: !1 }) : null,
                      i === 2 ? (0, v.jsx)(I, { differentiated: !1 }) : null,
                      i === 3 ? (0, v.jsx)(I, { differentiated: !0 }) : null,
                      i === 4 ? (0, v.jsx)(R, { different: o }) : null,
                    ],
                  }),
                  i <= 3
                    ? (0, v.jsx)(D, {
                        left: `28%`,
                        top: `3%`,
                        children: s.naive,
                      })
                    : null,
                  i === 2
                    ? (0, v.jsx)(D, {
                        left: `60%`,
                        top: `80%`,
                        children: s.selected,
                      })
                    : null,
                  i === 3
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(D, {
                            left: `78%`,
                            top: `3%`,
                            children: s.plasma,
                          }),
                          (0, v.jsx)(D, {
                            left: `75%`,
                            top: `95%`,
                            children: s.memory,
                          }),
                        ],
                      })
                    : null,
                  i === 4
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(D, {
                            left: `25%`,
                            top: `3%`,
                            secondary: o,
                            children: s.memory,
                          }),
                          (0, v.jsx)(D, {
                            left: `78%`,
                            top: `3%`,
                            children: s.plasma,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
            });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = T(e),
          o = d([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.clonalSelection.option.same`,
                defaultMessage: `Same antigen`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.clonalSelection.option.different`,
                defaultMessage: `Different antigen`,
              }),
            },
          ]);
        return (0, v.jsx)(c, {
          children: (0, v.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.clonalSelection.control.stage`,
                  defaultMessage: `Clonal-selection stage`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.clonalSelection.control.stageValue`,
                    defaultMessage: `Stage {stage} of 4: {label}`,
                  },
                  { stage: a.stage, label: E(a.stage, r) },
                ),
                min: 1,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                value: a.stage,
                onChange: (e) =>
                  t(
                    { ...a, stage: e },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              ...(a.stage === 4
                ? [
                    {
                      ariaLabel: r.formatMessage({
                        id: `learningBlock.clonalSelection.control.laterAntigen`,
                        defaultMessage: `Later antigen`,
                      }),
                      min: 0,
                      max: 1,
                      step: 1,
                      options: o,
                      value: a.laterAntigen,
                      onChange: (e) =>
                        t(
                          { ...a, laterAntigen: e },
                          i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        ),
                    },
                  ]
                : []),
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let t = n(),
          { stage: r, laterAntigen: i } = T(e),
          a = E(r, t),
          o;
        return (
          (o =
            r === 1
              ? t.formatMessage({
                  id: `learningBlock.clonalSelection.caption.naive`,
                  defaultMessage: `Each naive B cell already bears one receptor specificity; no antigen is present.`,
                })
              : r === 2
                ? t.formatMessage({
                    id: `learningBlock.clonalSelection.caption.selection`,
                    defaultMessage: `With the usual activation help, only the B cell matching the antigen is selected.`,
                  })
                : r === 3
                  ? t.formatMessage({
                      id: `learningBlock.clonalSelection.caption.expansion`,
                      defaultMessage: `The selected clone expands into antibody-secreting plasma cells and persistent memory B cells.`,
                    })
                  : i === 1
                    ? t.formatMessage({
                        id: `learningBlock.clonalSelection.caption.different`,
                        defaultMessage: `The original memory clone stays unmatched; a different naive clone starts a slower, smaller primary response.`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.clonalSelection.caption.same`,
                        defaultMessage: `Memory B cells rapidly yield more plasma cells and earlier, greater antibody output.`,
                      })),
          (0, v.jsxs)(l, {
            reserveLines: 3,
            children: [
              (0, v.jsx)(s, { variant: `title`, children: a }),
              (0, v.jsx)(s, { children: o }),
            ],
          })
        );
      }));
  }))();
}
G();
export {
  W as ClonalSelectionCaption,
  U as ClonalSelectionControls,
  H as ClonalSelectionVisualization,
};
//# sourceMappingURL=visualization-958b86c78767.js.map
