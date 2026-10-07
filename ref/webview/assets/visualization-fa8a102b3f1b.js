import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  c as b,
  i as x,
  n as S,
  o as C,
  s as w,
  t as T,
} from "./model-e9d53ce0f19d.js";
var E, D;
function O() {
  return (O = e(() => {
    ((E = `_desktopLane_144fh_1`), (D = { desktopLane: E }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (c(),
      (k = a()),
      r(),
      l(),
      p(),
      h(),
      _(),
      y(),
      O(),
      (A = o()),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-secondary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = t({
        stretchHigh: {
          id: `learningBlock.bloodPressure.visual.stretchHigh`,
          defaultMessage: `stretch ↑ • firing ↑`,
        },
        stretchLow: {
          id: `learningBlock.bloodPressure.visual.stretchLow`,
          defaultMessage: `stretch ↓ • firing ↓`,
        },
        stretchNormal: {
          id: `learningBlock.bloodPressure.visual.stretchNormal`,
          defaultMessage: `stretch ↔ • tonic firing`,
        },
        autonomicHigh: {
          id: `learningBlock.bloodPressure.visual.autonomicHigh`,
          defaultMessage: `parasympathetic ↑ • sympathetic ↓`,
        },
        autonomicLow: {
          id: `learningBlock.bloodPressure.visual.autonomicLow`,
          defaultMessage: `parasympathetic ↓ • sympathetic ↑`,
        },
        autonomicNormal: {
          id: `learningBlock.bloodPressure.visual.autonomicNormal`,
          defaultMessage: `balanced autonomic output`,
        },
        heartHigh: {
          id: `learningBlock.bloodPressure.visual.heartHigh`,
          defaultMessage: `HR + force ↓`,
        },
        heartLow: {
          id: `learningBlock.bloodPressure.visual.heartLow`,
          defaultMessage: `HR + force ↑`,
        },
        heartNormal: {
          id: `learningBlock.bloodPressure.visual.heartNormal`,
          defaultMessage: `HR + force ↔`,
        },
        coHigh: {
          id: `learningBlock.bloodPressure.visual.coHigh`,
          defaultMessage: `CO ↓`,
        },
        coLow: {
          id: `learningBlock.bloodPressure.visual.coLow`,
          defaultMessage: `CO ↑`,
        },
        coNormal: {
          id: `learningBlock.bloodPressure.visual.coNormal`,
          defaultMessage: `CO ↔`,
        },
        arterioleHigh: {
          id: `learningBlock.bloodPressure.visual.arterioleHigh`,
          defaultMessage: `tone ↓`,
        },
        arterioleLow: {
          id: `learningBlock.bloodPressure.visual.arterioleLow`,
          defaultMessage: `tone ↑`,
        },
        arterioleNormal: {
          id: `learningBlock.bloodPressure.visual.arterioleNormal`,
          defaultMessage: `tone ↔`,
        },
        tprHigh: {
          id: `learningBlock.bloodPressure.visual.tprHigh`,
          defaultMessage: `TPR ↓`,
        },
        tprLow: {
          id: `learningBlock.bloodPressure.visual.tprLow`,
          defaultMessage: `TPR ↑`,
        },
        tprNormal: {
          id: `learningBlock.bloodPressure.visual.tprNormal`,
          defaultMessage: `TPR ↔`,
        },
        maintainNormal: {
          id: `learningBlock.bloodPressure.visual.maintainNormal`,
          defaultMessage: `Stays normal`,
        },
        towardNormal: {
          id: `learningBlock.bloodPressure.visual.towardNormal`,
          defaultMessage: `Normal range`,
        },
      })),
      (I = (e, t) => {
        switch (t) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.condition.low`,
              defaultMessage: `Low pressure`,
            });
          case `normal`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.condition.normal`,
              defaultMessage: `Normal pressure`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.condition.high`,
              defaultMessage: `High pressure`,
            });
        }
      }),
      (L = (e, t, n) => {
        if (t === `high`)
          switch (n) {
            case `disturbance`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.highDisturbance`,
                defaultMessage: `Start: pressure rises`,
              });
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.highSensing`,
                defaultMessage: `Sense: firing increases`,
              });
            case `integration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.highIntegration`,
                defaultMessage: `Integrate: autonomic signals shift`,
              });
            case `effector response`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.highEffectors`,
                defaultMessage: `Respond: heart slows, arterioles dilate`,
              });
            case `restoration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.highRestoration`,
                defaultMessage: `Restore: pressure falls`,
              });
          }
        if (t === `low`)
          switch (n) {
            case `disturbance`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.lowDisturbance`,
                defaultMessage: `Start: pressure falls`,
              });
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.lowSensing`,
                defaultMessage: `Sense: firing decreases`,
              });
            case `integration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.lowIntegration`,
                defaultMessage: `Integrate: autonomic signals shift`,
              });
            case `effector response`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.lowEffectors`,
                defaultMessage: `Respond: heart speeds, arterioles constrict`,
              });
            case `restoration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.stage.lowRestoration`,
                defaultMessage: `Restore: pressure rises`,
              });
          }
        switch (n) {
          case `disturbance`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.stage.normalDisturbance`,
              defaultMessage: `Start: pressure is normal`,
            });
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.stage.normalSensing`,
              defaultMessage: `Sense: baroreceptors fire tonically`,
            });
          case `integration`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.stage.normalIntegration`,
              defaultMessage: `Integrate: autonomic output is balanced`,
            });
          case `effector response`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.stage.normalEffectors`,
              defaultMessage: `Respond: heart and arterioles stay steady`,
            });
          case `restoration`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.stage.normalRestoration`,
              defaultMessage: `Maintain: pressure stays normal`,
            });
        }
      }),
      (R = (e, t, n) => {
        if (t === `high`)
          switch (n) {
            case `disturbance`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.highDisturbance`,
                defaultMessage: `An acute pressure rise stretches arterial walls.`,
              });
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.highSensing`,
                defaultMessage: `Greater carotid-sinus and aortic-arch stretch increases firing.`,
              });
            case `integration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.highIntegration`,
                defaultMessage: `Parasympathetic outflow to the heart rises; sympathetic outflow to the heart and arterioles falls.`,
              });
            case `effector response`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.highEffectors`,
                defaultMessage: `Heart rate, contractility, and arteriolar tone fall, lowering output and resistance.`,
              });
            case `restoration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.highRestoration`,
                defaultMessage: `Lower output and resistance oppose the pressure rise.`,
              });
          }
        if (t === `low`)
          switch (n) {
            case `disturbance`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.lowDisturbance`,
                defaultMessage: `An acute pressure fall reduces arterial stretch.`,
              });
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.lowSensing`,
                defaultMessage: `Less carotid-sinus and aortic-arch stretch decreases firing.`,
              });
            case `integration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.lowIntegration`,
                defaultMessage: `Parasympathetic outflow to the heart falls; sympathetic outflow to the heart and arterioles rises.`,
              });
            case `effector response`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.lowEffectors`,
                defaultMessage: `Heart rate, contractility, and arteriolar tone rise, increasing output and resistance.`,
              });
            case `restoration`:
              return e.formatMessage({
                id: `learningBlock.bloodPressure.caption.lowRestoration`,
                defaultMessage: `Higher output and resistance oppose the pressure fall.`,
              });
          }
        switch (n) {
          case `disturbance`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.caption.normalDisturbance`,
              defaultMessage: `Arterial pressure begins in its normal range.`,
            });
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.caption.normalSensing`,
              defaultMessage: `Carotid-sinus and aortic-arch baroreceptors fire tonically.`,
            });
          case `integration`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.caption.normalIntegration`,
              defaultMessage: `The medulla keeps autonomic outflow to heart and arterioles balanced.`,
            });
          case `effector response`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.caption.normalEffectors`,
              defaultMessage: `Heart rate, contractility, and arteriolar tone stay steady.`,
            });
          case `restoration`:
            return e.formatMessage({
              id: `learningBlock.bloodPressure.caption.normalRestoration`,
              defaultMessage: `Balanced output and resistance keep pressure normal.`,
            });
        }
      }),
      (z = ({ active: e, color: t, split: n = !1 }) =>
        (0, A.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-2 w-full shrink-0`,
          viewBox: `0 0 120 10`,
          children: n
            ? (0, A.jsxs)(A.Fragment, {
                children: [
                  (0, A.jsx)(v, {
                    color: t,
                    from: { x: 60, y: 0 },
                    opacity: e ? 1 : 0.78,
                    strokeWidth: e ? 2.5 : 1.5,
                    to: { x: 32, y: 9 },
                    variant: `roundedArrowAccent`,
                  }),
                  (0, A.jsx)(v, {
                    color: t,
                    from: { x: 60, y: 0 },
                    opacity: e ? 1 : 0.78,
                    strokeWidth: e ? 2.5 : 1.5,
                    to: { x: 88, y: 9 },
                    variant: `roundedArrowAccent`,
                  }),
                ],
              })
            : (0, A.jsx)(v, {
                color: t,
                from: { x: 60, y: 0 },
                opacity: e ? 1 : 0.78,
                strokeWidth: e ? 2.5 : 1.5,
                to: { x: 60, y: 9 },
                variant: `roundedArrowAccent`,
              }),
        })),
      (B = ({ active: e, color: t, shape: n = `straight` }) => {
        let r = e ? 1 : 0.78,
          i = e ? 2.5 : 1.5;
        return (0, A.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-12 w-full`,
          viewBox: `0 0 24 48`,
          children:
            n === `split`
              ? (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(v, {
                      color: t,
                      from: { x: 2, y: 24 },
                      opacity: r,
                      strokeWidth: i,
                      to: { x: 21, y: 11 },
                      variant: `roundedArrowAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: t,
                      from: { x: 2, y: 24 },
                      opacity: r,
                      strokeWidth: i,
                      to: { x: 21, y: 37 },
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                })
              : n === `merge`
                ? (0, A.jsxs)(A.Fragment, {
                    children: [
                      (0, A.jsx)(v, {
                        color: t,
                        from: { x: 2, y: 11 },
                        opacity: r,
                        strokeWidth: i,
                        to: { x: 14, y: 24 },
                        variant: `solidAccent`,
                      }),
                      (0, A.jsx)(v, {
                        color: t,
                        from: { x: 2, y: 37 },
                        opacity: r,
                        strokeWidth: i,
                        to: { x: 14, y: 24 },
                        variant: `solidAccent`,
                      }),
                      (0, A.jsx)(v, {
                        color: t,
                        from: { x: 14, y: 24 },
                        opacity: r,
                        strokeWidth: i,
                        to: { x: 21, y: 24 },
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : (0, A.jsx)(v, {
                    color: t,
                    from: { x: 2, y: 24 },
                    opacity: r,
                    strokeWidth: i,
                    to: { x: 21, y: 24 },
                    variant: `roundedArrowAccent`,
                  }),
        });
      }),
      (V = ({ active: e, children: t, className: n = `` }) =>
        (0, A.jsx)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center rounded-lg border px-2 py-0.5 text-center text-xs leading-4 [overflow-wrap:anywhere] break-words ${n}`,
          style: {
            background: e
              ? `var(--learning-block-accent-surface)`
              : `var(--learning-block-visualization-surface, var(--bg-primary))`,
            borderColor: e ? j : `var(--border-light)`,
            color: `var(--text-primary)`,
          },
          children: t,
        })),
      (H = ({ color: e, children: t }) =>
        (0, A.jsx)(`span`, { style: { color: e }, children: t })),
      (U = ({ condition: e, layout: t, selected: r, stageIndex: i }) => {
        let a = e === `high`,
          o = e === `low`,
          s = e === `normal`,
          c = a ? M : o ? N : P,
          l = (e) => r && i === e,
          u = a ? `↑` : o ? `↓` : `↔`,
          d = a ? `↓` : o ? `↑` : `↔`,
          f = (0, A.jsx)(V, {
            active: l(0),
            className: `min-h-7`,
            children: (0, A.jsxs)(`span`, {
              className: `font-semibold`,
              style: { color: c },
              children: [
                u,
                ` `,
                (0, A.jsx)(n, {
                  id: `learningBlock.bloodPressure.visual.arterialPressure`,
                  defaultMessage: `Pressure`,
                }),
              ],
            }),
          }),
          p = (0, A.jsxs)(V, {
            active: l(1),
            className: `min-h-9`,
            children: [
              (0, A.jsx)(`span`, {
                className: l(1) ? `font-semibold` : ``,
                children: (0, A.jsx)(n, {
                  id: `learningBlock.bloodPressure.visual.sensors`,
                  defaultMessage: `Carotid + aortic`,
                }),
              }),
              (0, A.jsx)(H, {
                color: c,
                children: (0, A.jsx)(n, {
                  ...F[a ? `stretchHigh` : o ? `stretchLow` : `stretchNormal`],
                }),
              }),
            ],
          }),
          m = (0, A.jsxs)(V, {
            active: l(2),
            className: `min-h-9`,
            children: [
              (0, A.jsx)(`span`, {
                className: l(2) ? `font-semibold` : ``,
                children: (0, A.jsx)(n, {
                  id: `learningBlock.bloodPressure.visual.medulla`,
                  defaultMessage: `Medulla`,
                }),
              }),
              (0, A.jsx)(H, {
                color: P,
                children: (0, A.jsx)(n, {
                  ...F[
                    a ? `autonomicHigh` : o ? `autonomicLow` : `autonomicNormal`
                  ],
                }),
              }),
            ],
          }),
          h = (0, A.jsxs)(V, {
            active: l(3),
            className: `min-h-14`,
            children: [
              (0, A.jsx)(`span`, {
                className: l(3) ? `font-semibold` : ``,
                children: (0, A.jsx)(n, {
                  id: `learningBlock.bloodPressure.visual.heart`,
                  defaultMessage: `Heart`,
                }),
              }),
              (0, A.jsx)(H, {
                color: c,
                children: (0, A.jsx)(n, {
                  ...F[a ? `heartHigh` : o ? `heartLow` : `heartNormal`],
                }),
              }),
              (0, A.jsx)(`span`, {
                style: { color: `var(--text-secondary)` },
                children: (0, A.jsx)(n, {
                  ...F[a ? `coHigh` : o ? `coLow` : `coNormal`],
                }),
              }),
            ],
          }),
          g = (0, A.jsxs)(V, {
            active: l(3),
            className: `min-h-14`,
            children: [
              (0, A.jsx)(`span`, {
                className: l(3) ? `font-semibold` : ``,
                children: (0, A.jsx)(n, {
                  id: `learningBlock.bloodPressure.visual.arterioles`,
                  defaultMessage: `Arterioles`,
                }),
              }),
              (0, A.jsx)(H, {
                color: c,
                children: (0, A.jsx)(n, {
                  ...F[
                    a ? `arterioleHigh` : o ? `arterioleLow` : `arterioleNormal`
                  ],
                }),
              }),
              (0, A.jsx)(`span`, {
                style: { color: `var(--text-secondary)` },
                children: (0, A.jsx)(n, {
                  ...F[a ? `tprHigh` : o ? `tprLow` : `tprNormal`],
                }),
              }),
            ],
          }),
          _ = (0, A.jsx)(V, {
            active: l(4),
            className: `min-h-7`,
            children: (0, A.jsxs)(`span`, {
              className: `font-semibold`,
              style: { color: c },
              children: [
                d,
                ` `,
                (0, A.jsx)(n, { ...F[s ? `maintainNormal` : `towardNormal`] }),
              ],
            }),
          });
        return t === `desktop`
          ? (0, A.jsxs)(`div`, {
              className: `${D.desktopLane} grid min-w-0 items-center`,
              style: { opacity: r ? 1 : 0.9 },
              children: [
                f,
                (0, A.jsx)(B, { active: l(1), color: c }),
                p,
                (0, A.jsx)(B, { active: l(2), color: c }),
                m,
                (0, A.jsx)(B, { active: l(3), color: c, shape: `split` }),
                (0, A.jsxs)(`div`, {
                  className: `grid min-w-0 gap-1`,
                  children: [h, g],
                }),
                (0, A.jsx)(B, { active: l(4), color: c, shape: `merge` }),
                _,
              ],
            })
          : (0, A.jsxs)(`div`, {
              className: `flex min-w-0 flex-1 flex-col`,
              children: [
                f,
                (0, A.jsx)(z, { active: l(1), color: c }),
                p,
                (0, A.jsx)(z, { active: l(2), color: c }),
                m,
                (0, A.jsx)(z, { active: l(3), color: c, split: !0 }),
                (0, A.jsxs)(`div`, {
                  className: `grid min-w-0 grid-cols-2 gap-1`,
                  children: [h, g],
                }),
                (0, A.jsx)(z, { active: l(4), color: c }),
                _,
              ],
            });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = T[a.stageIndex],
          s = a.initial_pressure_condition === `normal`,
          c = t === `thumbnail`,
          l = r.formatMessage(
            {
              id: `learningBlock.bloodPressure.visual.aria`,
              defaultMessage: `Arterial baroreflex flowchart. Selected condition: {condition}. Selected stage: {stage}. {sentence}`,
            },
            {
              condition: I(r, a.initial_pressure_condition),
              stage: L(r, a.initial_pressure_condition, o),
              sentence: R(r, a.initial_pressure_condition, o),
            },
          );
        if (c) {
          let e =
              a.initial_pressure_condition === `high`
                ? M
                : a.initial_pressure_condition === `low`
                  ? N
                  : P,
            t = s ? `↔` : a.initial_pressure_condition === `high` ? `↑` : `↓`,
            r = s ? `↔` : a.initial_pressure_condition === `high` ? `↓` : `↑`;
          return (0, A.jsx)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            children: (0, A.jsxs)(`div`, {
              className: `relative flex size-16 items-center justify-center`,
              children: [
                (0, A.jsxs)(`span`, {
                  className: `sr-only`,
                  children: [
                    t,
                    ` `,
                    (0, A.jsx)(n, {
                      id: `learningBlock.bloodPressure.visual.thumbnailPressure`,
                      defaultMessage: `Pressure`,
                    }),
                  ],
                }),
                (0, A.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `size-16`,
                  viewBox: `0 0 64 64`,
                  children: [
                    (0, A.jsx)(`rect`, {
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      height: 14,
                      rx: 7,
                      stroke: e,
                      strokeWidth: 1.5,
                      width: 32,
                      x: 16,
                      y: 1,
                    }),
                    t === `↔`
                      ? (0, A.jsxs)(A.Fragment, {
                          children: [
                            (0, A.jsx)(v, {
                              color: e,
                              from: { x: 32, y: 8 },
                              to: { x: 23, y: 8 },
                              variant: `roundedArrowAccent`,
                            }),
                            (0, A.jsx)(v, {
                              color: e,
                              from: { x: 32, y: 8 },
                              to: { x: 41, y: 8 },
                              variant: `roundedArrowAccent`,
                            }),
                          ],
                        })
                      : (0, A.jsx)(v, {
                          color: e,
                          from: { x: 32, y: t === `↑` ? 12 : 4 },
                          to: { x: 32, y: t === `↑` ? 4 : 12 },
                          variant: `roundedArrowAccent`,
                        }),
                    (0, A.jsx)(v, {
                      color: P,
                      from: { x: 32, y: 17 },
                      to: { x: 19, y: 27 },
                      variant: `roundedArrowAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: P,
                      from: { x: 32, y: 17 },
                      to: { x: 45, y: 27 },
                      variant: `roundedArrowAccent`,
                    }),
                    (0, A.jsx)(`path`, {
                      d: `M 19 39 C 13 35 12 31 15 29 C 17 27 19 29 19 30 C 20 29 22 27 24 29 C 27 31 25 35 19 39 Z`,
                      fill: e,
                    }),
                    (0, A.jsx)(v, {
                      color: e,
                      from: { x: 39, y: 29 },
                      strokeWidth: 2.5,
                      to: { x: 43, y: 39 },
                      variant: `solidAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: e,
                      from: { x: 51, y: 29 },
                      strokeWidth: 2.5,
                      to: { x: 47, y: 39 },
                      variant: `solidAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: e,
                      from: { x: 20, y: 41 },
                      to: { x: 29, y: 47 },
                      variant: `solidAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: e,
                      from: { x: 44, y: 41 },
                      to: { x: 35, y: 47 },
                      variant: `solidAccent`,
                    }),
                    (0, A.jsx)(v, {
                      color: e,
                      from: { x: 32, y: 46 },
                      to: { x: 32, y: 53 },
                      variant: `roundedArrowAccent`,
                    }),
                    (0, A.jsx)(`rect`, {
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      height: 10,
                      rx: 5,
                      stroke: e,
                      strokeWidth: 1.5,
                      width: 32,
                      x: 16,
                      y: 53,
                    }),
                  ],
                }),
                (0, A.jsxs)(`span`, {
                  className: `sr-only`,
                  children: [
                    r,
                    ` `,
                    (0, A.jsx)(n, {
                      id: `learningBlock.bloodPressure.visual.thumbnailPressure`,
                      defaultMessage: `Pressure`,
                    }),
                  ],
                }),
              ],
            }),
          });
        }
        return (0, A.jsxs)(`div`, {
          "aria-label": l,
          "data-learning-block-wide-width": `full`,
          className: `text-token-text-primary mx-auto flex h-full min-h-0 w-full min-w-0 flex-col justify-center px-6 pb-6`,
          role: `img`,
          children: [
            (0, A.jsx)(`div`, {
              className: `hidden min-w-0 flex-col gap-4 sm:flex`,
              children: s
                ? (0, A.jsx)(U, {
                    condition: `normal`,
                    layout: `desktop`,
                    selected: !0,
                    stageIndex: a.stageIndex,
                  })
                : (0, A.jsxs)(A.Fragment, {
                    children: [
                      (0, A.jsx)(U, {
                        condition: `high`,
                        layout: `desktop`,
                        selected: a.initial_pressure_condition === `high`,
                        stageIndex: a.stageIndex,
                      }),
                      (0, A.jsx)(U, {
                        condition: `low`,
                        layout: `desktop`,
                        selected: a.initial_pressure_condition === `low`,
                        stageIndex: a.stageIndex,
                      }),
                    ],
                  }),
            }),
            (0, A.jsx)(`div`, {
              className: `flex min-w-0 sm:hidden`,
              children: (0, A.jsx)(U, {
                condition: a.initial_pressure_condition,
                layout: `mobile`,
                selected: !0,
                stageIndex: a.stageIndex,
              }),
            }),
          ],
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = C(e),
          r = T[n.stageIndex];
        return (0, A.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(u, {
              content: L(t, n.initial_pressure_condition, r),
              variant: `title`,
            }),
            (0, A.jsx)(u, { content: R(t, n.initial_pressure_condition, r) }),
          ],
        });
      }),
      (K = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = r.formatMessage({
            id: `learningBlock.bloodPressure.controls.condition`,
            defaultMessage: `Starting pressure`,
          }),
          c = r.formatMessage({
            id: `learningBlock.bloodPressure.controls.stage`,
            defaultMessage: `Baroreceptor reflex stage`,
          }),
          l = (0, k.useMemo)(
            () =>
              m([
                {
                  value: 0,
                  label: r.formatMessage({
                    id: `learningBlock.bloodPressure.controls.low`,
                    defaultMessage: `Low`,
                  }),
                },
                {
                  value: 1,
                  label: r.formatMessage({
                    id: `learningBlock.bloodPressure.controls.normal`,
                    defaultMessage: `Normal`,
                  }),
                },
                {
                  value: 2,
                  label: r.formatMessage({
                    id: `learningBlock.bloodPressure.controls.high`,
                    defaultMessage: `High`,
                  }),
                },
              ]),
            [r],
          );
        return (0, A.jsx)(d, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.bloodPressure.controls.instructions`,
            defaultMessage: `Choose low, normal, or high arterial pressure, then use the five-step reflex control to trace the pathway.`,
          }),
          children: (0, A.jsx)(g, {
            inputs: [
              {
                ariaLabel: o,
                max: x.length - 1,
                min: 0,
                onChange: (e) => {
                  let n = x[e];
                  n &&
                    (0, k.startTransition)(() => {
                      t(b(a, n), s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                    });
                },
                options: l,
                step: 1,
                value: x.indexOf(a.initial_pressure_condition),
                variable: o,
                variableFormat: `text`,
              },
              {
                ariaLabel: c,
                ariaValueText: L(
                  r,
                  a.initial_pressure_condition,
                  T[a.stageIndex],
                ),
                formatValueForInput: () => ``,
                max: S.max + 1,
                min: S.min + 1,
                onChange: (e) => {
                  (0, k.startTransition)(() => {
                    t(
                      w(a, e - 1),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
                sliderStyle: `stepped`,
                step: S.step,
                value: a.stageIndex + 1,
              },
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  G as BloodPressureCaption,
  K as BloodPressureControls,
  W as BloodPressureVisualization,
};
//# sourceMappingURL=visualization-fa8a102b3f1b.js.map
