import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as b,
  c as ee,
  i as x,
  l as S,
  n as C,
  o as w,
  s as te,
  t as T,
} from "./model-16f4c8a6ad63.js";
var E,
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
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ne;
function re() {
  return (re = e(() => {
    (l(),
      (E = i()),
      n(),
      u(),
      m(),
      g(),
      v(),
      o(),
      te(),
      (D = a()),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-accent-surface)`),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-secondary)`),
      (M = `var(--learning-block-color-companion)`),
      (N = `var(--learning-block-color-third)`),
      (P = `var(--text-primary)`),
      (F = `var(--text-secondary)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = 720),
      (R = 190),
      (z = (e) => Math.min(Math.max(e, 0), 1)),
      (B = (e) => {
        let t = z(e);
        return t * t * (3 - 2 * t);
      }),
      (V = (e, t, n) => e + (t - e) * B(n)),
      (H = (e, t) => {
        switch (t) {
          case `normal`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.control.normal`,
              defaultMessage: `Normal`,
            });
          case `deficiency`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.control.deficiency`,
              defaultMessage: `Deficiency`,
            });
          case `resistance`:
            return e.formatMessage({
              id: `learningBlock.insulinDeficiencyVsResistance.control.resistance`,
              defaultMessage: `Resistance`,
            });
        }
      }),
      (U = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.insulinDeficiencyVsResistance.visualizationAria`,
            defaultMessage: `{condition}. Active checkpoint: {checkpoint}. {explanation}`,
          },
          { condition: w(e, t), checkpoint: b(e, n), explanation: x(e, t, n) },
        )),
      (W = (e) => {
        switch (e) {
          case 0:
            return { x: 28, y: 50, width: 128, height: 114 };
          case 1:
            return { x: 154, y: 64, width: 250, height: 86 };
          case 2:
            return { x: 392, y: 62, width: 136, height: 94 };
          case 3:
            return { x: 502, y: 46, width: 158, height: 142 };
          case 4:
            return { x: 328, y: 128, width: 180, height: 70 };
        }
      }),
      (G = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, D.jsx)(`path`, {
          d: `M ${e} ${t - 7} L ${e + 7} ${t} L ${e} ${t + 7} L ${e - 7} ${t} Z`,
          fill: j,
          opacity: n,
        })),
      (K = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, D.jsx)(`circle`, { cx: e, cy: t, r: 6, fill: A, opacity: n })),
      (q = ({ y: e, opacity: t = 1 }) =>
        (0, D.jsxs)(`g`, {
          opacity: t,
          children: [
            (0, D.jsx)(`path`, {
              d: `M390 ${e - 12} C404 ${e - 9} 404 ${e + 9} 390 ${e + 12} L410 ${e + 12} C396 ${e + 9} 396 ${e - 9} 410 ${e - 12} Z`,
              fill: N,
            }),
            (0, D.jsx)(`rect`, {
              x: 398,
              y: e - 5,
              width: 4,
              height: 10,
              rx: 2,
              fill: I,
            }),
          ],
        })),
      (J = ({ opacity: e = 1 }) =>
        (0, D.jsxs)(`g`, {
          opacity: e,
          children: [
            (0, D.jsx)(`circle`, {
              cx: 554,
              cy: 156,
              r: 29,
              fill: N,
              fillOpacity: 0.16,
              stroke: N,
              strokeWidth: 2,
            }),
            [0, 90, 180, 270].map((e) =>
              (0, D.jsx)(
                `g`,
                {
                  transform: `rotate(${e} 554 156)`,
                  children: (0, D.jsx)(`ellipse`, {
                    cx: 554,
                    cy: 128,
                    rx: 8,
                    ry: 4,
                    fill: N,
                  }),
                },
                e,
              ),
            ),
          ],
        })),
      (Y = ({ thumbnail: e }) =>
        e
          ? null
          : (0, D.jsxs)(`div`, {
              className: `text-token-text-secondary pointer-events-none absolute inset-x-0 top-0 flex text-center text-xs font-semibold`,
              children: [
                (0, D.jsx)(`div`, {
                  className: `px-1`,
                  style: { width: `22%` },
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.insulinDeficiencyVsResistance.region.pancreas`,
                    defaultMessage: `Pancreas`,
                  }),
                }),
                (0, D.jsx)(`div`, {
                  className: `px-1`,
                  style: { width: `33%` },
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.insulinDeficiencyVsResistance.region.bloodstream`,
                    defaultMessage: `Bloodstream`,
                  }),
                }),
                (0, D.jsxs)(`div`, {
                  className: `px-1`,
                  style: { width: `45%` },
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `sm:hidden`,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.insulinDeficiencyVsResistance.region.muscleCellCompact`,
                        defaultMessage: `Muscle cell`,
                      }),
                    }),
                    (0, D.jsx)(`span`, {
                      className: `hidden sm:inline`,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.insulinDeficiencyVsResistance.region.muscleCell`,
                        defaultMessage: `Skeletal muscle cell`,
                      }),
                    }),
                  ],
                }),
              ],
            })),
      (X = ({ checkpoint: e }) =>
        (0, D.jsxs)(`div`, {
          className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-1 text-center text-xs`,
          children: [
            e <= 2
              ? (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-center gap-1`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `h-2.5 w-2.5 shrink-0 rotate-45`,
                      style: { backgroundColor: j },
                      "aria-hidden": `true`,
                    }),
                    (0, D.jsx)(t, {
                      id: `learningBlock.insulinDeficiencyVsResistance.legend.insulin`,
                      defaultMessage: `Insulin`,
                    }),
                  ],
                })
              : null,
            e === 2 || e === 3
              ? (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-center gap-1`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `h-2.5 w-2.5 shrink-0 rounded-full`,
                      style: { backgroundColor: M },
                      "aria-hidden": `true`,
                    }),
                    (0, D.jsx)(t, {
                      id: `learningBlock.insulinDeficiencyVsResistance.legend.signal`,
                      defaultMessage: `Cell signal`,
                    }),
                  ],
                })
              : null,
            e >= 3
              ? (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-center gap-1`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `h-2.5 w-2.5 shrink-0 rounded-sm`,
                      style: { backgroundColor: N },
                      "aria-hidden": `true`,
                    }),
                    (0, D.jsx)(t, {
                      id: `learningBlock.insulinDeficiencyVsResistance.legend.glut4`,
                      defaultMessage: `GLUT4`,
                    }),
                  ],
                })
              : null,
            e === 0 || e === 4
              ? (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-center gap-1`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `h-2.5 w-2.5 shrink-0 rounded-full`,
                      style: { backgroundColor: A },
                      "aria-hidden": `true`,
                    }),
                    (0, D.jsx)(t, {
                      id: `learningBlock.insulinDeficiencyVsResistance.legend.glucose`,
                      defaultMessage: `Glucose`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (Z = ({ condition: e, checkpoint: t, progress: n, thumbnail: i }) => {
        let a = r(),
          o = ee(e),
          s = W(t),
          c = B(z(n / 0.82)),
          l = o.firstDivergence === t,
          u = t === 0 ? 116 : 176,
          d = t === 0 ? 222 : 384,
          f = [204, 260, 316, 368],
          p = Math.max(1, Math.round(o.signalStrength * 4)),
          m = [132, 150, 168, 186],
          h = t === 0 ? 5 : o.bloodGlucoseCount,
          g = t === 0 || t === 4,
          _ = t <= 2,
          v = t === 2 || t === 3,
          b = t === 3 || t === 4,
          x = t === 4,
          S = t !== 3;
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary relative mx-auto max-w-full min-w-0 overflow-hidden ${i ? `h-full min-h-[150px]` : `h-full`}`,
          role: `img`,
          "aria-label": U(a, e, t),
          "data-condition": e,
          "data-checkpoint": t,
          children: [
            (0, D.jsx)(Y, { thumbnail: i }),
            (0, D.jsx)(`svg`, {
              className: `block h-full w-full max-w-full`,
              viewBox: `0 0 ${L} ${R}`,
              preserveAspectRatio: `xMidYMid meet`,
              "aria-hidden": `true`,
              children: (0, D.jsxs)(`g`, {
                transform: `translate(0 -26)`,
                children: [
                  (0, D.jsx)(`rect`, {
                    x: s.x,
                    y: s.y,
                    width: s.width,
                    height: s.height,
                    rx: 18,
                    fill: k,
                    fillOpacity: l ? 0.9 : 0.55,
                  }),
                  (0, D.jsx)(`rect`, {
                    x: 150,
                    y: 72,
                    width: 252,
                    height: 82,
                    rx: 41,
                    fill: I,
                    stroke: F,
                    strokeWidth: 2,
                    opacity: 0.86,
                  }),
                  (0, D.jsx)(`path`, {
                    d: `M54 102 C45 75 69 62 89 78 C105 55 145 71 137 104 C132 126 109 144 82 148 C62 143 47 126 54 102 Z`,
                    fill: j,
                    fillOpacity: 0.25,
                    stroke: j,
                    strokeWidth: 3,
                  }),
                  (0, D.jsx)(`path`, {
                    d: `M74 101 C88 88 103 88 119 99 C105 111 90 116 74 101 Z`,
                    fill: j,
                    fillOpacity: 0.7,
                  }),
                  (0, D.jsx)(`rect`, {
                    x: 398,
                    y: 42,
                    width: 284,
                    height: 166,
                    rx: 72,
                    fill: I,
                    stroke: P,
                    strokeWidth: 4,
                  }),
                  (0, D.jsx)(`path`, {
                    d: `M390 89 C412 92 414 113 397 120 C414 126 411 147 390 151 L405 151 C425 145 426 126 411 120 C426 113 424 94 405 89 Z`,
                    fill: M,
                  }),
                  (0, D.jsx)(`circle`, { cx: 411, cy: 120, r: 5, fill: I }),
                  S ? (0, D.jsx)(J, { opacity: 0.58 }) : null,
                  t <= 1
                    ? (0, D.jsx)(y, {
                        from: { x: 122, y: 112 },
                        to: { x: 386, y: 112 },
                        variant: `roundedArrowAccent`,
                        color: j,
                        strokeWidth: 3,
                      })
                    : null,
                  t === 2
                    ? (0, D.jsx)(y, {
                        from: { x: 418, y: 120 },
                        to: { x: 515, y: 120 },
                        variant: `roundedArrowAccent`,
                        color: M,
                        strokeWidth: Math.max(2, o.signalStrength * 5),
                      })
                    : null,
                  t === 3
                    ? (0, D.jsx)(y, {
                        from: { x: 545, y: 163 },
                        to: { x: 421, y: 170 },
                        variant: `roundedArrowAccent`,
                        color: N,
                        strokeWidth: 3,
                      })
                    : null,
                  t === 4
                    ? (0, D.jsx)(y, {
                        from: { x: 350, y: 170 },
                        to: { x: 472, y: 170 },
                        variant: `roundedArrowAccent`,
                        color: A,
                        strokeWidth: 3,
                      })
                    : null,
                  g
                    ? [
                        [178, 90],
                        [214, 128],
                        [252, 93],
                        [288, 130],
                        [326, 94],
                      ]
                        .slice(0, h)
                        .map(([e, t], n) =>
                          (0, D.jsx)(K, { x: e, y: t }, `blood-glucose-${n}`),
                        )
                    : null,
                  _
                    ? Array.from({ length: o.insulinCount }, (e, n) => {
                        let r = z(
                            (c - n * 0.11) / Math.max(0.35, 1 - n * 0.11),
                          ),
                          i = t === 0 || t === 1,
                          a = i ? V(u, d, r) : (f[n] ?? 368),
                          o = 112 + (n % 2 == 0 ? -14 : 14);
                        return (0, D.jsx)(
                          G,
                          { x: a, y: o, opacity: i && r === 0 ? 0.35 : 1 },
                          `insulin-${n}`,
                        );
                      })
                    : null,
                  v
                    ? Array.from({ length: p }, (e, n) => {
                        let r = t === 2 ? c : 0.78;
                        return (0, D.jsx)(
                          `circle`,
                          {
                            cx: V(430 + n * 13, 474 + n * 9, r),
                            cy: 102 + n * 12,
                            r: 5,
                            fill: M,
                            opacity: 0.45 + o.signalStrength * 0.55,
                          },
                          `signal-${n}`,
                        );
                      })
                    : null,
                  t === 3 ? (0, D.jsx)(J, {}) : null,
                  b
                    ? Array.from({ length: o.membraneGlut4Count }, (e, n) => {
                        let r = m[n] ?? 186;
                        return t === 3
                          ? (0, D.jsx)(
                              `g`,
                              {
                                transform: `translate(${V(138 - n * 5, 0, z((c - n * 0.08) / 0.75))} ${V(28 - n * 16, 0, z((c - n * 0.08) / 0.75))})`,
                                children: (0, D.jsx)(q, { y: r }),
                              },
                              `moving-glut4-${n}`,
                            )
                          : (0, D.jsx)(q, { y: r }, `glut4-${n}`);
                      })
                    : null,
                  x
                    ? Array.from({ length: o.uptakeCount }, (e, n) => {
                        let r = z((c - n * 0.1) / Math.max(0.45, 1 - n * 0.1));
                        return (0, D.jsx)(
                          K,
                          {
                            x: t === 4 ? V(350, 478, r) : 466 + n * 22,
                            y: 170 + (n % 2 == 0 ? -10 : 10),
                            opacity: t === 4 && r === 0 ? 0.35 : 0.85,
                          },
                          `uptake-${n}`,
                        );
                      })
                    : null,
                  x
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(`circle`, {
                            cx: 640,
                            cy: 92,
                            r: 7,
                            fill: A,
                            opacity: 0.68,
                          }),
                          (0, D.jsx)(`circle`, {
                            cx: 610,
                            cy: 116,
                            r: 7,
                            fill: A,
                            opacity: 0.68,
                          }),
                        ],
                      })
                    : null,
                  (0, D.jsx)(`rect`, {
                    x: s.x,
                    y: s.y,
                    width: s.width,
                    height: s.height,
                    rx: 18,
                    fill: `none`,
                    stroke: O,
                    strokeWidth: l ? 4 : 3,
                    strokeDasharray: l ? `7 5` : void 0,
                    pointerEvents: `none`,
                    "data-active-checkpoint": !0,
                  }),
                ],
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e);
        return (0, D.jsxs)(p, {
          reserveLines: 2,
          children: [
            (0, D.jsx)(d, { variant: `title`, children: b(t, n.checkpoint) }),
            (0, D.jsx)(d, { children: x(t, n.condition, n.checkpoint) }),
          ],
        });
      }),
      ($ = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = S(e),
          o = (0, E.useMemo)(
            () =>
              h(
                C.map((e, t) => ({
                  value: t,
                  label: H(i, e),
                  ariaLabel: w(i, e),
                })),
              ),
            [i],
          ),
          s = i.formatMessage({
            id: `learningBlock.insulinDeficiencyVsResistance.control.conditionLabel`,
            defaultMessage: `Condition`,
          }),
          l = i.formatMessage({
            id: `learningBlock.insulinDeficiencyVsResistance.control.checkpointLabel`,
            defaultMessage: `Checkpoint`,
          });
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.insulinDeficiencyVsResistance.controlsDescription`,
            defaultMessage: `Choose a condition, then move through the five pathway checkpoints to locate where it first differs from normal.`,
          }),
          children: (0, D.jsx)(_, {
            inputs: [
              {
                variable: s,
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(a.condition),
                options: o,
                ariaLabel: s,
                onChange: (e) => {
                  let t = C[Math.round(e)];
                  t &&
                    n(
                      (e) => ({ ...S(e), condition: t }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                min: T[0],
                max: T[T.length - 1],
                step: 1,
                value: a.checkpoint,
                sliderStyle: `stepped`,
                ariaLabel: l,
                ariaValueText: b(i, a.checkpoint),
                formatValueForInput: () => ``,
                onChange: (e) => {
                  let t = T.find((t) => t === Math.round(e));
                  t !== void 0 &&
                    n(
                      (e) => ({ ...S(e), checkpoint: t }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = U(n, i.condition, i.checkpoint);
        return a
          ? (0, D.jsx)(Z, {
              condition: i.condition,
              checkpoint: i.checkpoint,
              progress: 0.78,
              thumbnail: !0,
            })
          : (0, D.jsx)(
              s,
              {
                durationSeconds: 3.4,
                timeStepSeconds: 0.05,
                endPauseSeconds: 0.8,
                ariaLabel: o,
                children: ({ progress: e }) =>
                  (0, D.jsxs)(`div`, {
                    className: `flex h-[188px] w-full min-w-0 flex-col overflow-hidden sm:h-[236px]`,
                    children: [
                      (0, D.jsx)(`div`, {
                        className: `min-h-0 w-full min-w-0 flex-1`,
                        children: (0, D.jsx)(Z, {
                          condition: i.condition,
                          checkpoint: i.checkpoint,
                          progress: e,
                          thumbnail: !1,
                        }),
                      }),
                      (0, D.jsx)(`div`, {
                        className: `flex h-8 shrink-0 items-center justify-center px-6`,
                        children: (0, D.jsx)(X, { checkpoint: i.checkpoint }),
                      }),
                    ],
                  }),
              },
              `${i.condition}-${i.checkpoint}`,
            );
      }));
  }))();
}
re();
export { Q as Caption, $ as Controls, ne as Visualization };
//# sourceMappingURL=visualization-10e0b97c7955.js.map
