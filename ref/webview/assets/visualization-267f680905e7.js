import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((y = `_wideArcs_1shoz_1`),
      (b = `_phosphate_1shoz_6`),
      (x = `_connector_1shoz_11`),
      (S = `_compactArcs_1shoz_15`),
      (C = { wideArcs: y, phosphate: b, connector: x, compactArcs: S }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (c(),
      (T = a()),
      r(),
      l(),
      p(),
      h(),
      _(),
      w(),
      (E = o()),
      (D = m([
        { value: 0, label: `Hydrolysis` },
        { value: 1, label: `Synthesis` },
      ])),
      (O = `var(--learning-block-accent)`),
      (k = `var(--text-secondary)`),
      (A = `var(--learning-block-color-primary)`),
      (j = (e) => ({
        phase: e.phase === `regeneration` ? `regeneration` : `hydrolysis`,
      })),
      (M = ({ phosphates: e, detached: t }) =>
        (0, E.jsxs)(`div`, {
          className: `flex w-full min-w-0 items-center justify-center gap-1`,
          children: [
            (0, E.jsx)(`span`, {
              className: `border-token-border-default text-token-text-primary max-w-[42%] rounded-full border px-2 py-1 text-center text-xs leading-4 font-semibold`,
              children: (0, E.jsx)(n, {
                id: `learningBlock.atpCycle.adenosine`,
                defaultMessage: `Adenosine`,
              }),
            }),
            (0, E.jsx)(`span`, {
              className: `bg-token-border-heavy h-px w-1.5 shrink-0 ${C.connector}`,
            }),
            Array.from({ length: e }, (t, n) =>
              (0, E.jsxs)(
                `span`,
                {
                  className: `flex shrink-0 items-center gap-1`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-primary flex size-7 items-center justify-center rounded-full text-xs font-semibold ${C.phosphate}`,
                      style: {
                        backgroundColor: `var(--learning-block-accent-surface)`,
                        boxShadow: `inset 0 0 0 1.5px ${A}`,
                      },
                      children: `P`,
                    }),
                    n < e - 1
                      ? (0, E.jsx)(`span`, {
                          className: `bg-token-border-heavy h-px w-1.5 shrink-0 ${C.connector}`,
                        })
                      : null,
                  ],
                },
                n,
              ),
            ),
            t
              ? (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-secondary shrink-0 px-0.5 text-xs font-semibold`,
                      children: `+`,
                    }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-primary flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${C.phosphate}`,
                      style: {
                        backgroundColor: `var(--learning-block-accent-surface)`,
                        boxShadow: `inset 0 0 0 1.5px ${A}`,
                      },
                      children: `Pi`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (N = ({ phosphates: e, detached: t = !1 }) =>
        (0, E.jsxs)(`div`, {
          className: `flex items-center justify-center gap-0.5`,
          children: [
            (0, E.jsx)(`span`, {
              className: `h-2 w-4 rounded-full`,
              style: { backgroundColor: k, opacity: 0.65 },
            }),
            Array.from({ length: e }, (e, t) =>
              (0, E.jsx)(
                `span`,
                {
                  className: `size-2 rounded-full`,
                  style: { backgroundColor: A },
                },
                t,
              ),
            ),
            t
              ? (0, E.jsx)(`span`, {
                  className: `ml-1 size-2 rounded-full`,
                  style: { backgroundColor: A },
                })
              : null,
          ],
        })),
      (P = ({ hydrolysis: e, ariaLabel: t }) =>
        (0, E.jsxs)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary relative flex size-full items-center justify-center p-1`,
          children: [
            (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 100 100`,
              preserveAspectRatio: `xMidYMid meet`,
              className: `absolute inset-1 size-[calc(100%-8px)]`,
              children: [
                (0, E.jsx)(v, {
                  path: `M 70 22 C 96 30, 96 70, 70 78`,
                  endTangent: { from: { x: 84, y: 74 }, to: { x: 70, y: 78 } },
                  variant: `roundedArrowAccent`,
                  color: e ? O : k,
                  opacity: e ? 1 : 0.65,
                  strokeWidth: e ? 5 : 3.5,
                  arrowHeadLength: 10,
                  arrowHeadHalfWidth: 5,
                }),
                (0, E.jsx)(v, {
                  path: `M 30 78 C 4 70, 4 30, 30 22`,
                  endTangent: { from: { x: 16, y: 26 }, to: { x: 30, y: 22 } },
                  variant: `roundedArrowAccent`,
                  color: e ? k : O,
                  opacity: e ? 0.65 : 1,
                  strokeWidth: e ? 3.5 : 5,
                  arrowHeadLength: 10,
                  arrowHeadHalfWidth: 5,
                }),
              ],
            }),
            (0, E.jsx)(`div`, {
              className: `absolute inset-x-1 top-3 z-10 flex justify-center`,
              children: (0, E.jsx)(N, { phosphates: 3 }),
            }),
            (0, E.jsx)(`div`, {
              className: `absolute inset-x-1 bottom-3 z-10 flex justify-center`,
              children: (0, E.jsx)(N, { phosphates: 2, detached: !0 }),
            }),
          ],
        })),
      (F = ({ values: e, presentationMode: r = `standard` }) => {
        let a = i(),
          { phase: o } = j(e),
          s = o === `hydrolysis`,
          c = a.formatMessage(
            t(
              s
                ? {
                    id: `learningBlock.atpCycle.visualizationAria.hydrolysis`,
                    defaultMessage: `ATP hydrolysis is highlighted. ATP with three phosphate groups becomes ADP with two phosphate groups plus a separate inorganic phosphate, and energy flows out to cellular work such as active transport. The return path shows metabolic energy regenerating ATP.`,
                  }
                : {
                    id: `learningBlock.atpCycle.visualizationAria.regeneration`,
                    defaultMessage: `ATP regeneration is highlighted. Metabolic energy drives ADP with two phosphate groups and a separate inorganic phosphate to become ATP with three phosphate groups. The return path shows ATP hydrolysis transferring energy to cellular work.`,
                  },
            ),
          );
        return r === `thumbnail`
          ? (0, E.jsx)(P, { hydrolysis: s, ariaLabel: c })
          : (0, E.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `flex h-[270px] w-full items-center justify-center px-6 pb-6`,
              children: (0, E.jsxs)(`div`, {
                role: `img`,
                "aria-label": c,
                className: `text-token-text-primary relative h-full w-full max-w-[620px]`,
                children: [
                  (0, E.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 520 222`,
                    preserveAspectRatio: `none`,
                    className: `absolute inset-0 size-full`,
                    children: [
                      (0, E.jsxs)(`g`, {
                        className: C.compactArcs,
                        children: [
                          (0, E.jsx)(v, {
                            path: `M 490 42 C 518 70, 518 152, 490 180`,
                            endTangent: {
                              from: { x: 508, y: 162 },
                              to: { x: 490, y: 180 },
                            },
                            variant: `roundedArrowAccent`,
                            color: s ? O : k,
                            opacity: s ? 1 : 0.58,
                            strokeWidth: s ? 6 : 4,
                            arrowHeadLength: 15,
                            arrowHeadHalfWidth: 8,
                          }),
                          (0, E.jsx)(v, {
                            path: `M 30 180 C 2 152, 2 70, 30 42`,
                            endTangent: {
                              from: { x: 12, y: 60 },
                              to: { x: 30, y: 42 },
                            },
                            variant: `roundedArrowAccent`,
                            color: s ? k : O,
                            opacity: s ? 0.58 : 1,
                            strokeWidth: s ? 4 : 6,
                            arrowHeadLength: 15,
                            arrowHeadHalfWidth: 8,
                          }),
                        ],
                      }),
                      (0, E.jsxs)(`g`, {
                        className: C.wideArcs,
                        children: [
                          (0, E.jsx)(v, {
                            path: `M 360 42 C 518 54, 518 168, 360 180`,
                            endTangent: {
                              from: { x: 430, y: 174 },
                              to: { x: 360, y: 180 },
                            },
                            variant: `roundedArrowAccent`,
                            color: s ? O : k,
                            opacity: s ? 1 : 0.58,
                            strokeWidth: s ? 6 : 4,
                            arrowHeadLength: 15,
                            arrowHeadHalfWidth: 8,
                          }),
                          (0, E.jsx)(v, {
                            path: `M 160 180 C 2 168, 2 54, 160 42`,
                            endTangent: {
                              from: { x: 90, y: 48 },
                              to: { x: 160, y: 42 },
                            },
                            variant: `roundedArrowAccent`,
                            color: s ? k : O,
                            opacity: s ? 0.58 : 1,
                            strokeWidth: s ? 4 : 6,
                            arrowHeadLength: 15,
                            arrowHeadHalfWidth: 8,
                          }),
                        ],
                      }),
                      (0, E.jsx)(v, {
                        path: `M 0 111 L 40 111`,
                        endTangent: {
                          from: { x: 22, y: 111 },
                          to: { x: 40, y: 111 },
                        },
                        variant: `roundedArrowAccent`,
                        color: s ? k : O,
                        opacity: s ? 0.58 : 1,
                        strokeWidth: s ? 3 : 4,
                      }),
                      (0, E.jsx)(v, {
                        path: `M 480 111 L 520 111`,
                        endTangent: {
                          from: { x: 502, y: 111 },
                          to: { x: 520, y: 111 },
                        },
                        variant: `roundedArrowAccent`,
                        color: s ? O : k,
                        opacity: s ? 1 : 0.58,
                        strokeWidth: s ? 4 : 3,
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-0 flex flex-col items-center gap-1`,
                    children: [
                      (0, E.jsx)(`span`, {
                        className: `text-lg font-semibold`,
                        children: `ATP`,
                      }),
                      (0, E.jsx)(M, { phosphates: 3, detached: !1 }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `absolute inset-x-0 bottom-0 flex flex-col items-center gap-1`,
                    children: [
                      (0, E.jsx)(M, { phosphates: 2, detached: !0 }),
                      (0, E.jsx)(`span`, {
                        className: `text-lg font-semibold`,
                        children: `ADP + Pi`,
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-16 text-center`,
                    children: [
                      (0, E.jsx)(`div`, {
                        className: `text-xs font-semibold`,
                        style: { color: O },
                        children: s
                          ? (0, E.jsx)(n, {
                              id: `learningBlock.atpCycle.hydrolysis`,
                              defaultMessage: `Hydrolysis`,
                            })
                          : (0, E.jsx)(n, {
                              id: `learningBlock.atpCycle.synthesis`,
                              defaultMessage: `ATP synthesis`,
                            }),
                      }),
                      (0, E.jsx)(`div`, {
                        className: `text-token-text-secondary text-xs`,
                        children: s
                          ? (0, E.jsx)(n, {
                              id: `learningBlock.atpCycle.cellularWork`,
                              defaultMessage: `Energy → work`,
                            })
                          : (0, E.jsx)(n, {
                              id: `learningBlock.atpCycle.metabolicEnergy`,
                              defaultMessage: `Metabolic energy → ATP`,
                            }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (I = ({ values: e, setValues: n }) => {
        let r = i(),
          { phase: a } = j(e),
          o = D.map((e) => ({
            ...e,
            label: r.formatMessage(
              e.value === 0
                ? t({
                    id: `learningBlock.atpCycle.control.hydrolysis`,
                    defaultMessage: `Hydrolysis`,
                  })
                : t({
                    id: `learningBlock.atpCycle.control.regeneration`,
                    defaultMessage: `Synthesis`,
                  }),
            ),
          }));
        return (0, E.jsx)(d, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.atpCycle.controlsDescription`,
            defaultMessage: `Choose which ATP-cycle conversion to highlight.`,
          }),
          children: (0, E.jsx)(g, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.atpCycle.phaseAriaLabel`,
                  defaultMessage: `ATP cycle phase`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a === `hydrolysis` ? 0 : 1,
                options: o,
                showValueInput: !1,
                onChange: (e) => {
                  (0, T.startTransition)(() => {
                    n(
                      { phase: e === 0 ? `hydrolysis` : `regeneration` },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let { phase: t } = j(e),
          r = t === `hydrolysis`;
        return (0, E.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(u, {
              variant: `title`,
              children: r
                ? (0, E.jsx)(n, {
                    id: `learningBlock.atpCycle.caption.hydrolysisTitle`,
                    defaultMessage: `Hydrolysis powers work`,
                  })
                : (0, E.jsx)(n, {
                    id: `learningBlock.atpCycle.caption.regenerationTitle`,
                    defaultMessage: `ATP is regenerated`,
                  }),
            }),
            (0, E.jsx)(u, {
              children: r
                ? (0, E.jsx)(n, {
                    id: `learningBlock.atpCycle.caption.hydrolysis`,
                    defaultMessage: `ATP becomes ADP and Pi; energy drives active transport.`,
                  })
                : (0, E.jsx)(n, {
                    id: `learningBlock.atpCycle.caption.regeneration`,
                    defaultMessage: `Metabolic energy rejoins ADP and Pi; matter cycles.`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
R();
export {
  L as AtpCycleCaption,
  I as AtpCycleControls,
  F as AtpCycleVisualization,
};
//# sourceMappingURL=visualization-267f680905e7.js.map
