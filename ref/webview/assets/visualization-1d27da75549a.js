import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import {
  a as b,
  c as x,
  i as S,
  l as C,
  o as w,
  r as T,
  s as E,
} from "./model-66d4b6ae060b.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (D = i()),
      n(),
      c(),
      f(),
      m(),
      v(),
      g(),
      w(),
      (O = a()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-accent-surface)`),
      (P = `var(--border-heavy)`),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = (e, t, n) => {
        let r = n === `above`;
        return t === `blood_glucose`
          ? {
              variable: e.formatMessage({
                id: `learningBlock.negativeFeedback.variable.glucose`,
                defaultMessage: `Blood glucose`,
              }),
              setPoint: e.formatMessage({
                id: `learningBlock.negativeFeedback.setPoint.glucose`,
                defaultMessage: `normal range`,
              }),
              sensor: e.formatMessage({
                id: `learningBlock.negativeFeedback.sensor.glucose`,
                defaultMessage: `Pancreatic cells`,
              }),
              center: e.formatMessage({
                id: `learningBlock.negativeFeedback.center.glucose`,
                defaultMessage: `Pancreas`,
              }),
              effector: r
                ? e.formatMessage({
                    id: `learningBlock.negativeFeedback.effector.glucoseAbove`,
                    defaultMessage: `Liver + body cells`,
                  })
                : e.formatMessage({
                    id: `learningBlock.negativeFeedback.effector.glucoseBelow`,
                    defaultMessage: `Liver`,
                  }),
              action: r
                ? e.formatMessage({
                    id: `learningBlock.negativeFeedback.action.glucoseAbove`,
                    defaultMessage: `Insulin promotes uptake`,
                  })
                : e.formatMessage({
                    id: `learningBlock.negativeFeedback.action.glucoseBelow`,
                    defaultMessage: `Glucagon signals release`,
                  }),
            }
          : t === `thermostat`
            ? {
                variable: e.formatMessage({
                  id: `learningBlock.negativeFeedback.variable.room`,
                  defaultMessage: `Room temperature`,
                }),
                setPoint: e.formatMessage({
                  id: `learningBlock.negativeFeedback.setPoint.room`,
                  defaultMessage: `set point`,
                }),
                sensor: e.formatMessage({
                  id: `learningBlock.negativeFeedback.sensor.room`,
                  defaultMessage: `Temperature sensor`,
                }),
                center: e.formatMessage({
                  id: `learningBlock.negativeFeedback.center.room`,
                  defaultMessage: `Thermostat`,
                }),
                effector: r
                  ? e.formatMessage({
                      id: `learningBlock.negativeFeedback.effector.roomAbove`,
                      defaultMessage: `Air conditioner`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.negativeFeedback.effector.roomBelow`,
                      defaultMessage: `Heater`,
                    }),
                action: r
                  ? e.formatMessage({
                      id: `learningBlock.negativeFeedback.action.roomAbove`,
                      defaultMessage: `Cooling turns on`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.negativeFeedback.action.roomBelow`,
                      defaultMessage: `Heating turns on`,
                    }),
              }
            : {
                variable: e.formatMessage({
                  id: `learningBlock.negativeFeedback.variable.body`,
                  defaultMessage: `Body temperature`,
                }),
                setPoint: e.formatMessage({
                  id: `learningBlock.negativeFeedback.setPoint.body`,
                  defaultMessage: `normal range`,
                }),
                sensor: e.formatMessage({
                  id: `learningBlock.negativeFeedback.sensor.body`,
                  defaultMessage: `Thermoreceptors`,
                }),
                center: e.formatMessage({
                  id: `learningBlock.negativeFeedback.center.body`,
                  defaultMessage: `Hypothalamus`,
                }),
                effector: r
                  ? e.formatMessage({
                      id: `learningBlock.negativeFeedback.effector.bodyAbove`,
                      defaultMessage: `Glands + vessels`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.negativeFeedback.effector.bodyBelow`,
                      defaultMessage: `Muscles + vessels`,
                    }),
                action: r
                  ? e.formatMessage({
                      id: `learningBlock.negativeFeedback.action.bodyAbove`,
                      defaultMessage: `Sweating + heat loss`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.negativeFeedback.action.bodyBelow`,
                      defaultMessage: `Shivering + heat retention`,
                    }),
              };
      }),
      (L = (e, t, n) => {
        let r = t === `above`;
        switch (n) {
          case `sensing`:
            return r
              ? e.formatMessage({
                  id: `learningBlock.negativeFeedback.stage.aboveSensing`,
                  defaultMessage: `Above range sensed`,
                })
              : e.formatMessage({
                  id: `learningBlock.negativeFeedback.stage.belowSensing`,
                  defaultMessage: `Below range sensed`,
                });
          case `response`:
            return r
              ? e.formatMessage({
                  id: `learningBlock.negativeFeedback.stage.aboveResponse`,
                  defaultMessage: `Lowering response`,
                })
              : e.formatMessage({
                  id: `learningBlock.negativeFeedback.stage.belowResponse`,
                  defaultMessage: `Raising response`,
                });
          case `return`:
            return e.formatMessage({
              id: `learningBlock.negativeFeedback.stage.return`,
              defaultMessage: `Returning toward normal`,
            });
        }
      }),
      (R = (e, t, n, r) =>
        r === `sensing`
          ? n === `above`
            ? e.formatMessage(
                {
                  id: `learningBlock.negativeFeedback.caption.sensingAbove`,
                  defaultMessage: `The sensor detects that {variable} is above its {setPoint}.`,
                },
                { variable: t.variable, setPoint: t.setPoint },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.negativeFeedback.caption.sensingBelow`,
                  defaultMessage: `The sensor detects that {variable} is below its {setPoint}.`,
                },
                { variable: t.variable, setPoint: t.setPoint },
              )
          : r === `response`
            ? n === `above`
              ? e.formatMessage(
                  {
                    id: `learningBlock.negativeFeedback.caption.responseAbove`,
                    defaultMessage: `The effector moves {variable} down toward normal.`,
                  },
                  { variable: t.variable },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.negativeFeedback.caption.responseBelow`,
                    defaultMessage: `The effector moves {variable} up toward normal.`,
                  },
                  { variable: t.variable },
                )
            : e.formatMessage(
                {
                  id: `learningBlock.negativeFeedback.caption.return`,
                  defaultMessage: `{variable} nears its {setPoint}; the corrective response eases.`,
                },
                { variable: t.variable, setPoint: t.setPoint },
              )),
      (z = ({ role: e, label: t, active: n }) =>
        (0, O.jsxs)(`div`, {
          className: `relative z-10 flex h-[72px] min-w-0 flex-col items-center justify-center rounded-xl border px-2 py-1 text-center text-xs`,
          style: {
            backgroundColor: n ? N : F,
            borderColor: n ? M : P,
            borderWidth: n ? 2 : 1,
          },
          children: [
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary block w-full font-semibold`,
              children: e,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary block w-full break-words`,
              children: t,
            }),
          ],
        })),
      (B = ({ above: e, returning: t, responseActive: n }) => {
        let r = t ? (e ? 65 : 31) : n ? (e ? 72 : 24) : e ? 78 : 18,
          i = n ? (t ? 0.74 : 1) : 0.64,
          a = n && !t ? 4 : 3;
        return (0, O.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-2`,
          children: (0, O.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `block h-full w-full`,
            viewBox: `0 0 96 96`,
            children: [
              (0, O.jsx)(`rect`, {
                x: 13,
                y: 8,
                width: 70,
                height: 8,
                rx: 4,
                fill: F,
                stroke: P,
                strokeWidth: 1.5,
              }),
              (0, O.jsx)(`rect`, {
                x: 38,
                y: 9,
                width: 20,
                height: 6,
                rx: 3,
                fill: j,
                opacity: 0.8,
              }),
              (0, O.jsx)(`circle`, {
                cx: r,
                cy: 12,
                r: 4.5,
                fill: M,
                stroke: F,
                strokeWidth: 1.5,
              }),
              (0, O.jsx)(y, {
                color: k,
                endTangent: { from: { x: 41, y: 22 }, to: { x: 31, y: 26 } },
                opacity: 0.92,
                path: `M 48 17 C 43 19 37 21 31 26`,
                strokeWidth: 3,
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsx)(_, {
                color: k,
                from: { x: 37, y: 35 },
                opacity: 0.82,
                strokeWidth: 3,
                to: { x: 60, y: 35 },
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsx)(_, {
                color: A,
                from: { x: 71, y: 43 },
                opacity: i,
                strokeWidth: a,
                to: { x: 71, y: 58 },
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsx)(_, {
                color: A,
                from: { x: 60, y: 67 },
                opacity: i,
                strokeWidth: a,
                to: { x: 37, y: 67 },
                variant: `roundedArrowAccent`,
              }),
              (0, O.jsx)(y, {
                color: M,
                endTangent: { from: { x: 10, y: 19 }, to: { x: 15, y: 15 } },
                opacity: i,
                path: `M 14 67 C 2 61 2 31 8 21 C 10 18 12 16 15 15`,
                strokeWidth: a,
                variant: `roundedArrowAccent`,
              }),
              [
                { x: 14, y: 27, active: !n },
                { x: 61, y: 27, active: n && !t },
                { x: 61, y: 59, active: n && !t },
                { x: 14, y: 59, active: n && !t },
              ].map((e) =>
                (0, O.jsx)(
                  `rect`,
                  {
                    x: e.x,
                    y: e.y,
                    width: 23,
                    height: 16,
                    rx: 5,
                    fill: e.active ? N : F,
                    stroke: e.active ? M : P,
                    strokeWidth: e.active ? 2 : 1.5,
                  },
                  `${e.x}-${e.y}`,
                ),
              ),
            ],
          }),
        });
      }),
      (V = (e, t) => {
        switch (t) {
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.negativeFeedback.visual.stageSensing`,
              defaultMessage: `Sense`,
            });
          case `response`:
            return e.formatMessage({
              id: `learningBlock.negativeFeedback.visual.stageResponse`,
              defaultMessage: `Respond`,
            });
          case `return`:
            return e.formatMessage({
              id: `learningBlock.negativeFeedback.visual.stageReturn`,
              defaultMessage: `Return`,
            });
        }
      }),
      (H = (e, t, n, r) =>
        n === `above`
          ? e.formatMessage(
              {
                id: `learningBlock.negativeFeedback.visual.ariaAbove`,
                defaultMessage: `Negative feedback diagram for {variable}. The variable begins above its {setPoint}. Sensor: {sensor}. Control center: {center}. Effector: {effector}. Response: {action}, which lowers the variable toward normal. Selected stage: {stage}. {takeaway}`,
              },
              {
                variable: t.variable,
                setPoint: t.setPoint,
                sensor: t.sensor,
                center: t.center,
                effector: t.effector,
                action: t.action,
                stage: L(e, n, r),
                takeaway: R(e, t, n, r),
              },
            )
          : e.formatMessage(
              {
                id: `learningBlock.negativeFeedback.visual.ariaBelow`,
                defaultMessage: `Negative feedback diagram for {variable}. The variable begins below its {setPoint}. Sensor: {sensor}. Control center: {center}. Effector: {effector}. Response: {action}, which raises the variable toward normal. Selected stage: {stage}. {takeaway}`,
              },
              {
                variable: t.variable,
                setPoint: t.setPoint,
                sensor: t.sensor,
                center: t.center,
                effector: t.effector,
                action: t.action,
                stage: L(e, n, r),
                takeaway: R(e, t, n, r),
              },
            )),
      (U = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = S[i.stageIndex],
          o = I(n, i.example, i.initial_deviation),
          s = i.initial_deviation === `above`,
          c = a === `return`,
          l = a === `response` || c,
          u = a === `response`,
          d = u ? 1 : c ? 0.68 : 0.46,
          f = u ? 3.5 : c ? 2.5 : 2,
          p = c ? (s ? 69 : 31) : u ? (s ? 77 : 23) : s ? 86 : 14,
          m = c
            ? n.formatMessage({
                id: `learningBlock.negativeFeedback.visual.shrinking`,
                defaultMessage: `deviation shrinks`,
              })
            : s
              ? n.formatMessage({
                  id: `learningBlock.negativeFeedback.visual.above`,
                  defaultMessage: `above range`,
                })
              : n.formatMessage({
                  id: `learningBlock.negativeFeedback.visual.below`,
                  defaultMessage: `below range`,
                }),
          h = c
            ? n.formatMessage({
                id: `learningBlock.negativeFeedback.visual.eases`,
                defaultMessage: `response eases ↺`,
              })
            : l
              ? s
                ? n.formatMessage({
                    id: `learningBlock.negativeFeedback.visual.lower`,
                    defaultMessage: `lowers ↺`,
                  })
                : n.formatMessage({
                    id: `learningBlock.negativeFeedback.visual.raise`,
                    defaultMessage: `raises ↺`,
                  })
              : null,
          g = H(n, o, i.initial_deviation, a);
        return t === `thumbnail`
          ? (0, O.jsx)(`div`, {
              "aria-label": g,
              className: `h-full w-full`,
              role: `img`,
              children: (0, O.jsx)(B, {
                above: s,
                responseActive: l,
                returning: c,
              }),
            })
          : (0, O.jsx)(`div`, {
              "aria-label": g,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, O.jsxs)(`div`, {
                className: `min-h-0 w-full max-w-[680px]`,
                children: [
                  (0, O.jsxs)(`div`, {
                    className: `mx-auto w-full max-w-[520px]`,
                    children: [
                      (0, O.jsxs)(`div`, {
                        className: `mb-1 flex items-start justify-between gap-3 text-xs`,
                        children: [
                          (0, O.jsx)(`span`, {
                            className: `text-token-text-primary min-w-0 font-semibold break-words`,
                            children: o.variable,
                          }),
                          (0, O.jsx)(`span`, {
                            className: `text-token-text-secondary min-w-0 text-right break-words`,
                            children: o.setPoint,
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        className: `relative mx-auto h-4 w-full max-w-[440px] rounded-full border`,
                        style: { backgroundColor: F, borderColor: P },
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `absolute inset-y-[2px] left-[36%] w-[28%] rounded-full`,
                            style: { backgroundColor: j, opacity: 0.72 },
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute top-[-4px] h-6 w-0.5 -translate-x-1/2`,
                            style: { backgroundColor: k, left: `50%` },
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2`,
                            style: {
                              backgroundColor: M,
                              borderColor: F,
                              left: `${p}%`,
                            },
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        className: `mt-1 grid min-h-8 grid-cols-2 items-start gap-x-2 text-xs`,
                        children: [
                          (0, O.jsx)(`span`, {
                            className: `min-w-0 text-left font-semibold break-words`,
                            style: { color: s ? `transparent` : M },
                            children: s ? `\xA0` : m,
                          }),
                          (0, O.jsx)(`span`, {
                            className: `min-w-0 text-right font-semibold break-words`,
                            style: { color: s ? M : `transparent` },
                            children: s ? m : `\xA0`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, O.jsxs)(`div`, {
                    className: `relative mt-2`,
                    children: [
                      (0, O.jsxs)(`svg`, {
                        "aria-hidden": `true`,
                        className: `pointer-events-none absolute inset-0 h-full w-full overflow-visible`,
                        preserveAspectRatio: `none`,
                        viewBox: `0 0 480 168`,
                        children: [
                          (0, O.jsx)(y, {
                            color: k,
                            endTangent: {
                              from: { x: 180, y: 5 },
                              to: { x: 156, y: 16 },
                            },
                            opacity: a === `sensing` ? 1 : 0.62,
                            path: `M 240 -46 C 235 -26 201 -5 156 16`,
                            strokeWidth: a === `sensing` ? 3.5 : 2.5,
                            variant: `roundedArrowAccent`,
                          }),
                          (0, O.jsx)(_, {
                            color: k,
                            from: { x: 224, y: 48 },
                            opacity: l ? (c ? 0.68 : 0.88) : 0.58,
                            strokeWidth: u ? 3 : 2.5,
                            to: { x: 274, y: 48 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, O.jsx)(_, {
                            color: A,
                            from: { x: 377, y: 84 },
                            opacity: d,
                            strokeWidth: f,
                            to: { x: 377, y: 96 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, O.jsx)(_, {
                            color: A,
                            from: { x: 274, y: 132 },
                            opacity: d,
                            strokeWidth: f,
                            to: { x: 224, y: 132 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, O.jsx)(y, {
                            color: M,
                            endTangent: {
                              from: { x: 86, y: -50 },
                              to: { x: 116, y: -50 },
                            },
                            opacity: d,
                            path: `M 22 132 C 3 126 -8 102 -8 82 L -8 -22 C -8 -43 34 -50 116 -50`,
                            strokeWidth: f,
                            variant: `roundedArrowAccent`,
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        className: `grid grid-cols-2 grid-rows-[72px_72px] gap-x-8 gap-y-3 ps-4 pt-3`,
                        children: [
                          (0, O.jsx)(z, {
                            active: a === `sensing`,
                            label: o.sensor,
                            role: n.formatMessage({
                              id: `learningBlock.negativeFeedback.role.sensor`,
                              defaultMessage: `SENSOR`,
                            }),
                          }),
                          (0, O.jsx)(z, {
                            active: u,
                            label: o.center,
                            role: n.formatMessage({
                              id: `learningBlock.negativeFeedback.role.center`,
                              defaultMessage: `CONTROL CENTER`,
                            }),
                          }),
                          (0, O.jsx)(z, {
                            active: u,
                            label: o.action,
                            role: n.formatMessage({
                              id: `learningBlock.negativeFeedback.role.response`,
                              defaultMessage: `RESPONSE`,
                            }),
                          }),
                          (0, O.jsx)(z, {
                            active: u,
                            label: o.effector,
                            role: n.formatMessage({
                              id: `learningBlock.negativeFeedback.role.effector`,
                              defaultMessage: `EFFECTOR`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, O.jsx)(`div`, {
                    className: `mt-1 min-h-4 text-center text-xs font-semibold`,
                    style: {
                      color: l ? M : `var(--text-tertiary)`,
                      opacity: c ? 0.78 : 1,
                    },
                    children: h,
                  }),
                  (0, O.jsx)(`div`, {
                    className: `mt-1 grid grid-cols-3 gap-x-2 text-center text-xs`,
                    children: S.map((e) =>
                      (0, O.jsx)(
                        `span`,
                        {
                          className: `min-w-0 break-words ${a === e ? `font-semibold` : ``}`,
                          style: {
                            color: a === e ? M : `var(--text-tertiary)`,
                          },
                          children: V(n, e),
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e),
          i = S[n.stageIndex],
          a = I(t, n.example, n.initial_deviation);
        return (0, O.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, O.jsx)(l, {
              content: L(t, n.initial_deviation, i),
              variant: `title`,
            }),
            (0, O.jsx)(l, { content: R(t, a, n.initial_deviation, i) }),
          ],
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = E(e),
          s = (0, D.useMemo)(
            () =>
              p([
                {
                  value: 0,
                  label: i.formatMessage({
                    id: `learningBlock.negativeFeedback.controls.above`,
                    defaultMessage: `Above range`,
                  }),
                },
                {
                  value: 1,
                  label: i.formatMessage({
                    id: `learningBlock.negativeFeedback.controls.below`,
                    defaultMessage: `Below range`,
                  }),
                },
              ]),
            [i],
          ),
          c = S[a.stageIndex],
          l = i.formatMessage({
            id: `learningBlock.negativeFeedback.controls.branch`,
            defaultMessage: `Disturbance`,
          });
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.negativeFeedback.controls.instructions`,
            defaultMessage: `Choose an above- or below-range disturbance, then move through the stages to trace sensing, the opposing response, and the return toward normal.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                ariaLabel: l,
                max: T.length - 1,
                min: 0,
                onChange: (e) => {
                  let t = T[e];
                  t &&
                    (0, D.startTransition)(() => {
                      n(
                        (e) => x(e, t),
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                },
                options: s,
                step: 1,
                value: T.indexOf(a.initial_deviation),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.negativeFeedback.controls.stage`,
                  defaultMessage: `Negative-feedback stage`,
                }),
                ariaValueText: L(i, a.initial_deviation, c),
                formatValueForInput: () => ``,
                max: b.max + 1,
                min: b.min + 1,
                onChange: (e) => {
                  (0, D.startTransition)(() => {
                    n(
                      (t) => C(t, e - 1),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
                sliderStyle: `stepped`,
                step: b.step,
                value: a.stageIndex + 1,
              },
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  W as NegativeFeedbackCaption,
  G as NegativeFeedbackControls,
  U as NegativeFeedbackVisualization,
};
//# sourceMappingURL=visualization-1d27da75549a.js.map
