import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as ee,
  t as te,
} from "./control-panel-8a714d48e044.js";
import { r as ne, t as re } from "./input-selector-group-55b516b8b3e2.js";
import { i as ie, r as d } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  c as p,
  i as ae,
  n as oe,
  o as m,
  r as se,
  s as ce,
  t as h,
} from "./model-8687364cd4af.js";
var g,
  _,
  v,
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
  le,
  ue;
function de() {
  return (de = e(() => {
    (c(),
      n(),
      l(),
      ne(),
      ie(),
      a(),
      ce(),
      (g = i()),
      (_ = 600),
      (v = `360 50 235 155`),
      (y = 103),
      (b = 139),
      (x = 220),
      (S = 402),
      (C = 520),
      (w = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (T = `var(--learning-block-color-yellow)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-purple)`),
      (A = `var(--learning-block-color-orange)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--text-secondary)`),
      (N = Array.from({ length: 24 }, (e, t) => 13 + t * 25)),
      (P = [34, 84, 148, 284, 338, 466, 568]),
      (F = [
        { x: 62, y: 34 },
        { x: 122, y: 70 },
        { x: 174, y: 34 },
        { x: 298, y: 62 },
        { x: 356, y: 30 },
        { x: 466, y: 62 },
        { x: 558, y: 34 },
      ]),
      (I = [
        { x: 58, y: 194 },
        { x: 126, y: 220 },
        { x: 178, y: 178 },
        { x: 292, y: 210 },
        { x: 350, y: 180 },
        { x: 456, y: 212 },
        { x: 554, y: 184 },
      ]),
      (L = (e, t, n) => Math.min(Math.max(e, t), n)),
      (R = (e) => {
        let t = L(e, 0, 1);
        return t * t * (3 - 2 * t);
      }),
      (z = (e, t, n) => e + (t - e) * R(n)),
      (B = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, g.jsx)(`circle`, { cx: e, cy: t, r: 6.5, fill: D, opacity: n })),
      (V = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, g.jsx)(`rect`, {
          x: e - 6,
          y: t - 6,
          width: 12,
          height: 12,
          rx: 2,
          fill: O,
          opacity: n,
          transform: `rotate(45 ${e} ${t})`,
        })),
      (H = () =>
        (0, g.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, g.jsx)(`rect`, { x: 0, y, width: _, height: 36, fill: w }),
            N.map((e) =>
              (0, g.jsxs)(
                `g`,
                {
                  children: [
                    (0, g.jsx)(`path`, {
                      d: `M ${e - 3} 108 L ${e - 3} 120 M ${e + 3} 108 L ${e + 3} 120`,
                      stroke: E,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                    }),
                    (0, g.jsx)(`circle`, { cx: e, cy: y, r: 5, fill: T }),
                    (0, g.jsx)(`path`, {
                      d: `M ${e - 3} 134 L ${e - 3} 122 M ${e + 3} 134 L ${e + 3} 122`,
                      stroke: E,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                    }),
                    (0, g.jsx)(`circle`, { cx: e, cy: b, r: 5, fill: T }),
                  ],
                },
                e,
              ),
            ),
          ],
        })),
      (U = ({ x: e, color: t, state: n, active: r }) => {
        let i = n === `opening` ? 8 : 14,
          a = n === `closed`;
        return (0, g.jsxs)(`g`, {
          "aria-hidden": `true`,
          transform: `translate(${e} 0)`,
          children: [
            (0, g.jsx)(`path`, {
              d: `M -31 76 C -42 88 -40 103 -30 121 C -40 139 -42 154 -31 166 L -10 155 C -18 143 -18 133 -8 121 C -18 109 -18 99 -10 87 Z`,
              fill: t,
              stroke: r ? j : t,
              strokeWidth: r ? 3 : 1.5,
            }),
            (0, g.jsx)(`path`, {
              d: `M 31 76 C 42 88 40 103 30 121 C 40 139 42 154 31 166 L 10 155 C 18 143 18 133 8 121 C 18 109 18 99 10 87 Z`,
              fill: t,
              stroke: r ? j : t,
              strokeWidth: r ? 3 : 1.5,
            }),
            (0, g.jsx)(`rect`, {
              x: -i / 2,
              y: 76,
              width: i,
              height: 90,
              rx: i / 2,
              fill: w,
            }),
            a
              ? (0, g.jsx)(`rect`, {
                  x: -16,
                  y: 116,
                  width: 32,
                  height: 10,
                  rx: 5,
                  fill: t,
                })
              : null,
            n === `inactivated`
              ? (0, g.jsxs)(g.Fragment, {
                  children: [
                    (0, g.jsx)(`path`, {
                      d: `M -26 168 C -18 181 -8 183 0 157`,
                      fill: `none`,
                      stroke: t,
                      strokeWidth: 5,
                      strokeLinecap: `round`,
                    }),
                    (0, g.jsx)(`circle`, { cx: 0, cy: 151, r: 12, fill: j }),
                  ],
                })
              : null,
          ],
        });
      }),
      (W = () =>
        (0, g.jsxs)(`g`, {
          "aria-hidden": `true`,
          transform: `translate(${C} 0)`,
          children: [
            (0, g.jsx)(`path`, {
              d: `M -15 96 C -23 105 -23 134 -15 145 L -5 137 L -5 104 Z M 15 96 C 23 105 23 134 15 145 L 5 137 L 5 104 Z`,
              fill: A,
            }),
            (0, g.jsx)(`rect`, {
              x: -4,
              y: 96,
              width: 8,
              height: 49,
              rx: 4,
              fill: w,
            }),
          ],
        })),
      (G = () =>
        (0, g.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, g.jsx)(`rect`, {
              x: 47,
              y: 91,
              width: 50,
              height: 60,
              rx: 14,
              fill: w,
              stroke: `var(--text-tertiary)`,
              strokeWidth: 2,
            }),
            (0, g.jsx)(d, {
              from: { x: 63, y: 145 },
              to: { x: 63, y: 97 },
              variant: `roundedArrowAccent`,
              color: D,
              strokeWidth: 2.5,
            }),
            (0, g.jsx)(d, {
              from: { x: 81, y: 97 },
              to: { x: 81, y: 145 },
              variant: `roundedArrowAccent`,
              color: O,
              strokeWidth: 2.5,
            }),
          ],
        })),
      (K = ({ polarity: e, count: t }) =>
        (0, g.jsx)(`g`, {
          "aria-hidden": `true`,
          children: P.map((n, r) => {
            let i = r < Math.min(t, P.length);
            return (0, g.jsx)(
              `g`,
              {
                opacity: i ? 0.9 : 0.12,
                children:
                  e === `positive`
                    ? (0, g.jsxs)(g.Fragment, {
                        children: [
                          (0, g.jsx)(`circle`, {
                            cx: n,
                            cy: 154,
                            r: 4,
                            fill: M,
                          }),
                          (0, g.jsx)(`rect`, {
                            x: n - 5,
                            y: 86,
                            width: 10,
                            height: 2.5,
                            rx: 1.25,
                            fill: M,
                          }),
                        ],
                      })
                    : (0, g.jsxs)(g.Fragment, {
                        children: [
                          (0, g.jsx)(`rect`, {
                            x: n - 5,
                            y: 154,
                            width: 10,
                            height: 2.5,
                            rx: 1.25,
                            fill: M,
                          }),
                          (0, g.jsx)(`circle`, {
                            cx: n,
                            cy: 86,
                            r: 4,
                            fill: M,
                          }),
                        ],
                      }),
              },
              n,
            );
          }),
        })),
      (q = ({ flow: e, intensity: t, progress: n }) => {
        let r = e === `sodiumInflux`,
          i = r ? x : e === `potassiumLeak` ? C : S,
          a = r ? 42 : 204,
          o = r ? 204 : 42,
          s = t > 0.8 ? [0, 0.28, 0.56] : t > 0.45 ? [0, 0.42] : [0];
        return (0, g.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, g.jsx)(d, {
              from: { x: i, y: r ? 76 : 166 },
              to: { x: i, y: r ? 166 : 76 },
              variant: `roundedArrowAccent`,
              color: r ? D : O,
              strokeWidth: 2.5,
              opacity: 0.7 + t * 0.3,
            }),
            s.map((e) => {
              let t = (n + e) % 1,
                s = z(a, o, t),
                c = 0.35 + 0.65 * Math.sin(Math.PI * t);
              return r
                ? (0, g.jsx)(B, { x: i, y: s, opacity: c }, e)
                : (0, g.jsx)(V, { x: i, y: s, opacity: c }, e);
            }),
          ],
        });
      }),
      (J = (e, t) => {
        switch (e) {
          case `closed`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.channel.closed`,
              defaultMessage: `Closed`,
            });
          case `opening`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.channel.opening`,
              defaultMessage: `Opening`,
            });
          case `open`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.channel.open`,
              defaultMessage: `Open`,
            });
          case `inactivated`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.channel.inactivated`,
              defaultMessage: `Inactivated`,
            });
        }
      }),
      (Y = (e, t) => {
        switch (e) {
          case `sodiumInflux`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.flow.sodiumInflux`,
              defaultMessage: `Na⁺ influx`,
            });
          case `potassiumEfflux`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.flow.potassiumEfflux`,
              defaultMessage: `K⁺ efflux`,
            });
          case `potassiumLeak`:
            return t.formatMessage({
              id: `learningBlock.actionPotentialNeuron.flow.potassiumLeak`,
              defaultMessage: `Background K⁺ leak`,
            });
        }
      }),
      (X = ({ kind: e }) =>
        e === `sodium`
          ? (0, g.jsx)(`span`, {
              className: `inline-block size-2.5 shrink-0 rounded-full`,
              style: { backgroundColor: D },
            })
          : e === `potassium`
            ? (0, g.jsx)(`span`, {
                className: `inline-block size-2.5 shrink-0 rotate-45 rounded-[2px]`,
                style: { backgroundColor: O },
              })
            : e === `pump`
              ? (0, g.jsx)(`span`, {
                  className: `inline-block h-3.5 w-4 shrink-0 rounded-md border-2`,
                  style: { borderColor: j },
                })
              : (0, g.jsx)(`span`, {
                  className: `inline-block h-3.5 w-1.5 shrink-0 rounded-full`,
                  style: {
                    backgroundColor: e === `sodiumChannel` ? k : A,
                    outline: e === `leak` ? `1px solid ${O}` : void 0,
                    outlineOffset: e === `leak` ? 1 : void 0,
                  },
                })),
      (Z = () =>
        (0, g.jsx)(`div`, {
          className: `flex shrink-0 flex-col items-center gap-1 px-1 text-xs`,
          children: (0, g.jsxs)(`div`, {
            className: `text-token-text-primary flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pe-8 sm:pe-0`,
            children: [
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `sodium` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.sodium`,
                    defaultMessage: `Na⁺`,
                  }),
                ],
              }),
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `potassium` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.potassium`,
                    defaultMessage: `K⁺`,
                  }),
                ],
              }),
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `sodiumChannel` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.sodiumChannel`,
                    defaultMessage: `VG Na⁺ channel`,
                  }),
                ],
              }),
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `potassiumChannel` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.potassiumChannel`,
                    defaultMessage: `VG K⁺ channel`,
                  }),
                ],
              }),
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `leak` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.leak`,
                    defaultMessage: `K⁺ leak`,
                  }),
                ],
              }),
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1`,
                children: [
                  (0, g.jsx)(X, { kind: `pump` }),
                  (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.key.pump`,
                    defaultMessage: `Na⁺/K⁺ pump`,
                  }),
                ],
              }),
            ],
          }),
        })),
      (Q = ({ values: e, progress: n, thumbnail: i }) => {
        let a = r(),
          o = ae(e),
          s = m(e, a),
          c = a.formatNumber(o.voltageMillivolts, {
            maximumFractionDigits: 0,
            signDisplay: o.voltageMillivolts > 0 ? `always` : `auto`,
          }),
          l = a.formatMessage(
            {
              id: `learningBlock.actionPotentialNeuron.visualizationAriaLabel`,
              defaultMessage: `{stage}, approximately {voltageValue, plural, one {# millivolt} other {# millivolts}}. Sodium channels are {sodiumState}; potassium channels are {potassiumState}. {flow} is the dominant ion movement. Sodium concentration is higher outside and potassium concentration is higher inside. The sodium-potassium pump continuously maintains those ion gradients.`,
            },
            {
              stage: s,
              voltageValue: o.voltageMillivolts,
              sodiumState: J(o.sodiumChannel, a),
              potassiumState: J(o.potassiumChannel, a),
              flow: Y(o.flow, a),
            },
          );
        return (0, g.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col ${i ? `h-full px-1 py-1` : `learning-block-wide-safe-spacing h-[250px] px-6 pt-3 pb-6 sm:pb-3`}`,
          role: `img`,
          "aria-label": l,
          "data-action-potential-stage": o.id,
          children: [
            (0, g.jsxs)(`div`, {
              className: `relative min-h-0 flex-1`,
              children: [
                (0, g.jsx)(`div`, {
                  className: `text-token-text-secondary pointer-events-none absolute start-0 z-10 text-xs`,
                  style: { top: `15%` },
                  children: (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.region.outside`,
                    defaultMessage: `Outside cell`,
                  }),
                }),
                i
                  ? null
                  : (0, g.jsx)(`div`, {
                      className: `text-token-text-secondary pointer-events-none absolute end-0 top-0 z-10 text-xs`,
                      children: f(e, a),
                    }),
                (0, g.jsxs)(`svg`, {
                  className: `h-full w-full`,
                  viewBox: i ? v : `20 20 560 205`,
                  "aria-hidden": `true`,
                  children: [
                    (0, g.jsx)(H, {}),
                    F.map((e) =>
                      (0, g.jsx)(B, { ...e, opacity: 0.82 }, `${e.x}-${e.y}`),
                    ),
                    I.map((e) =>
                      (0, g.jsx)(V, { ...e, opacity: 0.82 }, `${e.x}-${e.y}`),
                    ),
                    (0, g.jsx)(K, {
                      polarity: o.chargePolarity,
                      count: o.chargeCount,
                    }),
                    (0, g.jsx)(G, {}),
                    (0, g.jsx)(U, {
                      x,
                      color: k,
                      state: o.sodiumChannel,
                      active: o.flow === `sodiumInflux`,
                    }),
                    (0, g.jsx)(U, {
                      x: S,
                      color: A,
                      state: o.potassiumChannel,
                      active: o.flow === `potassiumEfflux`,
                    }),
                    (0, g.jsx)(W, {}),
                    (0, g.jsx)(q, {
                      flow: o.flow,
                      intensity: o.flowIntensity,
                      progress: n,
                    }),
                  ],
                }),
                (0, g.jsx)(`div`, {
                  className: `text-token-text-secondary pointer-events-none absolute start-0 text-xs`,
                  style: { bottom: `10%` },
                  children: (0, g.jsx)(t, {
                    id: `learningBlock.actionPotentialNeuron.region.inside`,
                    defaultMessage: `Inside cell`,
                  }),
                }),
                (0, g.jsx)(`div`, {
                  className: `pointer-events-none absolute end-0 text-xs`,
                  style: { top: `70%` },
                  children: (0, g.jsxs)(`div`, {
                    className: `text-token-text-primary`,
                    "data-action-potential-voltage": !0,
                    children: [c, ` mV`],
                  }),
                }),
              ],
            }),
            i ? null : (0, g.jsx)(Z, {}),
          ],
        });
      }),
      ($ = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, g.jsxs)(te, {
          children: [
            (0, g.jsx)(u, { variant: `title`, children: se(e, t) }),
            (0, g.jsx)(u, { children: oe(e, t) }),
          ],
        });
      }),
      (le = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(e),
          o = f(a, i);
        return (0, g.jsx)(ee, {
          screenReaderContent: (0, g.jsx)(t, {
            id: `learningBlock.actionPotentialNeuron.control.description`,
            defaultMessage: `Move through the stages to compare channel states, ion currents, charge separation, and membrane voltage in one fixed membrane cross-section.`,
          }),
          children: (0, g.jsx)(re, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.actionPotentialNeuron.control.label`,
                  defaultMessage: `Action potential stage`,
                }),
                ariaValueText: o,
                min: h.min,
                max: h.max,
                step: h.step,
                sliderStyle: `stepped`,
                value: a.stageIndex,
                onChange: (e) =>
                  n(
                    p({ stageIndex: e }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = p(e),
          i = t === `thumbnail`,
          a = r(),
          s = m(n, a);
        return i
          ? (0, g.jsx)(Q, { values: n, progress: 0.62, thumbnail: !0 })
          : (0, g.jsx)(
              o,
              {
                durationSeconds: 3.2,
                timeStepSeconds: 0.05,
                endPauseSeconds: 0.5,
                ariaLabel: a.formatMessage(
                  {
                    id: `learningBlock.actionPotentialNeuron.animationAriaLabel`,
                    defaultMessage: `Ion movement during {stage}`,
                  },
                  { stage: s },
                ),
                children: ({ progress: e }) =>
                  (0, g.jsx)(Q, { values: n, progress: e, thumbnail: !1 }),
              },
              n.stageIndex,
            );
      }));
  }))();
}
de();
export { $ as Caption, le as Controls, ue as Visualization };
//# sourceMappingURL=visualization-13ade25aa3e5.js.map
