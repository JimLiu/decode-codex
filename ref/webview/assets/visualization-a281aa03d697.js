import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, r as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  o as y,
  u as b,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as x, t as S } from "./learning-block-path-6cee608f096f.js";
var C,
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
  Y;
function X() {
  return (X = e(() => {
    (l(),
      (C = i()),
      n(),
      u(),
      m(),
      b(),
      x(),
      g(),
      o(),
      (w = a()),
      (T = { min: 0, max: 5, step: 1, defaultValue: 0 }),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = 0.18),
      (M = 0.5),
      (N = `M321 181 C311 189 301 197 291 204`),
      (P = `M252 111 C211 84 169 101 142 128 C133 137 128 146 121 150 C115 154 107 155 99 154`),
      (F = `M99 154 C99 165 100 175 103 184`),
      (I = `M103 184 C144 180 190 139 238 100`),
      (L = `M99 154 C88 171 86 190 91 202`),
      (R = `M108 231 C143 222 176 190 210 161`),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e) => {
        let t = e.stage,
          n = Number.isFinite(t)
            ? Math.round(t ?? T.defaultValue)
            : T.defaultValue;
        return { stage: z(n, T.min, T.max) };
      }),
      (V = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.tap`,
              defaultMessage: `Tendon tap`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.sensory`,
              defaultMessage: `Sensory input`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.monosynaptic`,
              defaultMessage: `Monosynaptic excitation`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.inhibition`,
              defaultMessage: `Reciprocal inhibition`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.muscles`,
              defaultMessage: `Opposing muscle response`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.stage.extension`,
              defaultMessage: `Knee extension`,
            });
        }
      }),
      (H = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.tap`,
              defaultMessage: `A tap on the patellar tendon stretches the quadriceps muscle spindle.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.sensory`,
              defaultMessage: `The muscle spindle sends an Ia sensory signal through the dorsal root into the spinal cord.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.monosynaptic`,
              defaultMessage: `The Ia afferent directly excites the quadriceps alpha motor neuron through one synapse.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.inhibition`,
              defaultMessage: `An Ia collateral activates an inhibitory interneuron, which inhibits the hamstring alpha motor neuron.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.muscles`,
              defaultMessage: `The quadriceps contracts while reduced hamstring motor activity lets the hamstrings relax.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.tendonReflex.caption.extension`,
              defaultMessage: `Quadriceps contraction with hamstring relaxation extends the lower leg at the knee.`,
            });
        }
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stage: n } = B(e);
        return (0, w.jsxs)(p, {
          children: [
            (0, w.jsx)(d, { content: V(t, n), variant: `title` }),
            (0, w.jsx)(d, { content: H(t, n) }),
          ],
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stage: a } = B(e);
        return (0, w.jsx)(f, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.tendonReflex.controlsDescription`,
            defaultMessage: `Step through the patellar tendon reflex from the tendon tap to knee extension.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                min: T.min,
                max: T.max,
                step: T.step,
                sliderStyle: `stepped`,
                value: a,
                formatValueForInput: () => ``,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.tendonReflex.stageSliderLabel`,
                  defaultMessage: `Patellar tendon reflex step`,
                }),
                ariaValueText: V(i, a),
                onChange: (e) => {
                  (0, C.startTransition)(() => {
                    n(
                      B({ stage: e }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (G = ({
        active: e,
        color: t,
        endTangent: n,
        opacity: r,
        path: i,
        route: a,
      }) =>
        (0, w.jsx)(`g`, {
          "data-route": a,
          "data-active": e ? `true` : `false`,
          children: (0, w.jsx)(S, {
            path: i,
            endTangent: n,
            variant: `roundedArrowAccent`,
            color: t,
            strokeWidth: e ? 4 : 2.2,
            opacity: r,
            style: { transition: `opacity 180ms ease` },
          }),
        })),
      (K = ({ color: e, path: t }) =>
        (0, w.jsxs)(`g`, {
          "data-signal-pulse": ``,
          children: [
            (0, w.jsx)(`circle`, { r: 6, fill: A }),
            (0, w.jsx)(`circle`, { r: 4, fill: e }),
            (0, w.jsx)(`animateMotion`, {
              path: t,
              dur: `1.35s`,
              repeatCount: `indefinite`,
              calcMode: `linear`,
            }),
          ],
        })),
      (q = ({ label: e, width: t, x: n, y: r }) =>
        (0, w.jsx)(`foreignObject`, {
          x: n,
          y: r,
          width: t,
          height: 34,
          overflow: `visible`,
          "data-stage-label": ``,
          children: (0, w.jsx)(y, {
            "aria-hidden": !0,
            bodyWidth: t,
            contentClassName: `text-xs font-semibold`,
            contentStyle: { color: `var(--learning-block-tooltip-text)` },
            fill: `var(--learning-block-accent)`,
            paddingX: 8,
            ...v,
            children: e,
          }),
        })),
      (J = (e, t) => (e === t ? 1 : e > t ? M : j)),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { stage: i } = B(e),
          a = t === `thumbnail`,
          { animationTargetRef: o, animationsEnabled: c } = s({ enabled: !a }),
          l = i >= 4,
          u = i >= 4,
          d = i === 5,
          f = {
            dorsalRoot: n.formatMessage({
              id: `learningBlock.tendonReflex.label.dorsalRoot`,
              defaultMessage: `Dorsal root`,
            }),
            hamstrings: n.formatMessage({
              id: `learningBlock.tendonReflex.label.hamstrings`,
              defaultMessage: `Hamstrings`,
            }),
            hamstringMotorNeuron: n.formatMessage({
              id: `learningBlock.tendonReflex.label.hamstringMotorNeuron`,
              defaultMessage: `Hamstring motor neuron`,
            }),
            inhibitoryInterneuron: n.formatMessage({
              id: `learningBlock.tendonReflex.label.inhibitoryInterneuron`,
              defaultMessage: `Inhibitory interneuron`,
            }),
            iaAfferent: n.formatMessage({
              id: `learningBlock.tendonReflex.label.iaAfferent`,
              defaultMessage: `Ia sensory afferent`,
            }),
            knee: n.formatMessage({
              id: `learningBlock.tendonReflex.label.knee`,
              defaultMessage: `Knee joint`,
            }),
            muscleSpindle: n.formatMessage({
              id: `learningBlock.tendonReflex.label.muscleSpindle`,
              defaultMessage: `Muscle spindle`,
            }),
            patellarTendon: n.formatMessage({
              id: `learningBlock.tendonReflex.label.patellarTendon`,
              defaultMessage: `Patellar tendon`,
            }),
            quadriceps: n.formatMessage({
              id: `learningBlock.tendonReflex.label.quadriceps`,
              defaultMessage: `Quadriceps`,
            }),
            quadricepsMotorNeuron: n.formatMessage({
              id: `learningBlock.tendonReflex.label.quadricepsMotorNeuron`,
              defaultMessage: `Quadriceps motor neuron`,
            }),
            spinalCord: n.formatMessage({
              id: `learningBlock.tendonReflex.label.spinalCord`,
              defaultMessage: `Spinal cord`,
            }),
          },
          p = V(n, i),
          m = n.formatMessage(
            {
              id: `learningBlock.tendonReflex.visualizationAriaLabel`,
              defaultMessage: `Patellar tendon reflex. Current focus: {stage}. A tendon tap stretches the quadriceps muscle spindle. Its Ia afferent enters the spinal cord through the dorsal root and directly excites the quadriceps alpha motor neuron. A separate collateral activates an inhibitory interneuron that inhibits the hamstring alpha motor neuron. {outcome}`,
            },
            {
              stage: p,
              outcome: d
                ? n.formatMessage({
                    id: `learningBlock.tendonReflex.visualizationOutcome.extended`,
                    defaultMessage: `The quadriceps is contracted, the hamstrings are relaxed, and the lower leg is extended.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.tendonReflex.visualizationOutcome.resting`,
                    defaultMessage: `The lower leg remains in its resting position.`,
                  }),
            },
          ),
          h = J(i, 0),
          g = J(i, 1),
          v = J(i, 2),
          y = J(i, 3);
        return (0, w.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${a ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, w.jsx)(`svg`, {
            ref: o,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 384 320`,
            role: `img`,
            "aria-label": m,
            className: `h-full w-full max-w-[520px]`,
            "data-stage": i,
            "data-presentation-mode": t,
            children: (0, w.jsxs)(`g`, {
              "aria-hidden": `true`,
              children: [
                (0, w.jsx)(`rect`, {
                  x: 72,
                  y: 46,
                  width: 52,
                  height: 220,
                  rx: 26,
                  fill: `var(--bg-secondary)`,
                  stroke: D,
                  strokeOpacity: 0.72,
                  strokeWidth: 2,
                  "data-anatomy": `spinal-cord`,
                }),
                (0, w.jsx)(`path`, {
                  d: `M98 57 C88 77 108 96 98 116 C88 136 108 155 98 175 C88 195 108 214 98 254`,
                  fill: `none`,
                  stroke: A,
                  strokeWidth: 1.5,
                  strokeDasharray: `5 5`,
                }),
                (0, w.jsx)(`path`, {
                  d: `M124 137 C135 137 143 141 150 149`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 14,
                  strokeLinecap: `round`,
                  opacity: 0.24,
                  "data-anatomy": `dorsal-root`,
                }),
                (0, w.jsx)(`ellipse`, {
                  cx: 226,
                  cy: 150,
                  rx: u ? 34 : 29,
                  ry: u ? 7 : 9,
                  transform: `rotate(48 226 150)`,
                  fill: O,
                  fillOpacity: i === 3 || i >= 4 ? 0.48 : 0.2,
                  stroke: i === 3 || i >= 4 ? k : O,
                  strokeWidth: i === 3 || i >= 4 ? 3 : 2,
                  "data-anatomy": `hamstrings`,
                  "data-anatomy-layer": `posterior-muscle`,
                  "data-muscle-state": u ? `relaxed` : `resting`,
                }),
                (0, w.jsx)(`path`, {
                  d: `M205 72 C230 98 256 146 283 195`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 16,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  opacity: 0.36,
                  "data-anatomy": `femur`,
                  "data-anatomy-layer": `limb`,
                }),
                (0, w.jsx)(`ellipse`, {
                  cx: 253,
                  cy: 118,
                  rx: l ? 27 : 34,
                  ry: l ? 12 : 9,
                  transform: `rotate(55 253 118)`,
                  fill: D,
                  fillOpacity: i === 0 || i === 2 || i >= 4 ? 0.82 : 0.3,
                  stroke: i === 0 || i === 2 || i >= 4 ? k : D,
                  strokeWidth: i === 0 || i === 2 || i >= 4 ? 3 : 2,
                  "data-anatomy": `quadriceps`,
                  "data-anatomy-layer": `anterior-muscle`,
                  "data-muscle-state": l ? `contracted` : `resting`,
                }),
                (0, w.jsx)(`ellipse`, {
                  cx: 252,
                  cy: 111,
                  rx: 13,
                  ry: 5,
                  transform: `rotate(55 252 111)`,
                  fill: A,
                  stroke: E,
                  strokeWidth: i <= 1 ? 3 : 1.5,
                  "data-anatomy": `muscle-spindle`,
                }),
                (0, w.jsx)(`circle`, {
                  cx: 285,
                  cy: 203,
                  r: 10,
                  fill: `var(--bg-secondary)`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 2,
                  opacity: 0.78,
                  "data-anatomy": `knee`,
                }),
                (0, w.jsxs)(`g`, {
                  transform: d ? `rotate(-70 286 205)` : void 0,
                  "data-anatomy": `lower-leg`,
                  "data-joint-state": d ? `extended` : `resting`,
                  children: [
                    (0, w.jsx)(`path`, {
                      d: `M286 207 C288 235 288 269 291 294`,
                      fill: `none`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: 15,
                      strokeLinecap: `round`,
                      opacity: 0.42,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 291, y: 294 },
                      to: { x: 317, y: 294 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 12,
                      opacity: 0.42,
                    }),
                    c && i === 5
                      ? (0, w.jsx)(`animateTransform`, {
                          attributeName: `transform`,
                          type: `rotate`,
                          values: `0 286 205;-70 286 205`,
                          dur: `750ms`,
                          fill: `freeze`,
                          calcMode: `spline`,
                          keySplines: `0.2 0.8 0.2 1`,
                        })
                      : null,
                  ],
                }),
                (0, w.jsx)(_, {
                  from: { x: 275, y: 177 },
                  to: { x: 292, y: 203 },
                  variant: `solidAccent`,
                  color: D,
                  strokeWidth: 5,
                  opacity: i === 0 ? 1 : 0.45,
                  "data-anatomy": `patellar-tendon`,
                }),
                (0, w.jsx)(`g`, {
                  opacity: h,
                  "data-stimulus": `reflex-hammer`,
                  children: (0, w.jsxs)(`g`, {
                    transform: `rotate(-28 324 176)`,
                    children: [
                      (0, w.jsx)(_, {
                        from: { x: 325, y: 176 },
                        to: { x: 355, y: 142 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 6,
                      }),
                      (0, w.jsx)(`rect`, {
                        x: 310,
                        y: 168,
                        width: 29,
                        height: 17,
                        rx: 6,
                        fill: k,
                      }),
                      c && i === 0
                        ? (0, w.jsx)(`animateTransform`, {
                            attributeName: `transform`,
                            type: `translate`,
                            values: `0 0;-9 12;0 0`,
                            dur: `1.35s`,
                            repeatCount: `indefinite`,
                          })
                        : null,
                    ],
                  }),
                }),
                (0, w.jsx)(G, {
                  route: `tendon-to-spindle`,
                  path: N,
                  endTangent: {
                    from: { x: 301, y: 197 },
                    to: { x: 291, y: 204 },
                  },
                  color: k,
                  active: i === 0,
                  opacity: h,
                }),
                (0, w.jsx)(`g`, {
                  "data-entry": `dorsal-root`,
                  "data-continuity": `muscle-spindle-to-spinal-cord`,
                  children: (0, w.jsx)(G, {
                    route: `ia-sensory-afferent`,
                    path: P,
                    endTangent: {
                      from: { x: 107, y: 155 },
                      to: { x: 99, y: 154 },
                    },
                    color: E,
                    active: i === 1,
                    opacity: g,
                  }),
                }),
                (0, w.jsx)(`circle`, {
                  cx: 99,
                  cy: 154,
                  r: i === 1 || i === 2 || i === 3 ? 6 : 4,
                  fill: E,
                  stroke: i === 1 ? k : A,
                  strokeWidth: i === 1 ? 3 : 2,
                  opacity: i >= 1 ? 1 : 0.45,
                  "data-anatomy": `ia-afferent-terminal`,
                }),
                (0, w.jsxs)(`g`, {
                  "data-synapse": `monosynaptic-excitation`,
                  "data-interneuron": `false`,
                  children: [
                    (0, w.jsx)(G, {
                      route: `direct-monosynaptic-excitation`,
                      path: F,
                      endTangent: {
                        from: { x: 100, y: 175 },
                        to: { x: 103, y: 184 },
                      },
                      color: E,
                      active: i === 2,
                      opacity: v,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 108, y: 173 },
                      to: { x: 108, y: 181 },
                      variant: `solidAccent`,
                      color: E,
                      strokeWidth: 2.2,
                      opacity: v,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 104, y: 177 },
                      to: { x: 112, y: 177 },
                      variant: `solidAccent`,
                      color: E,
                      strokeWidth: 2.2,
                      opacity: v,
                      "data-symbol": `excitation-plus`,
                    }),
                  ],
                }),
                (0, w.jsx)(`circle`, {
                  cx: 103,
                  cy: 184,
                  r: i === 2 ? 7 : 5,
                  fill: D,
                  stroke: i === 2 ? k : A,
                  strokeWidth: i === 2 ? 3 : 2,
                  "data-anatomy": `quadriceps-alpha-motor-neuron`,
                }),
                (0, w.jsx)(G, {
                  route: `quadriceps-motor-output`,
                  path: I,
                  endTangent: {
                    from: { x: 190, y: 139 },
                    to: { x: 238, y: 100 },
                  },
                  color: D,
                  active: i === 2 || i >= 4,
                  opacity: i === 2 || i >= 4 ? 1 : i > 2 ? M : j,
                }),
                (0, w.jsx)(`g`, {
                  "data-route": `inhibitory-interneuron-branch`,
                  "data-active": i === 3 ? `true` : `false`,
                  children: (0, w.jsx)(S, {
                    path: L,
                    endTangent: {
                      from: { x: 86, y: 190 },
                      to: { x: 91, y: 202 },
                    },
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: i === 3 ? 4 : 2.2,
                    opacity: y,
                  }),
                }),
                (0, w.jsx)(`circle`, {
                  cx: 91,
                  cy: 207,
                  r: i === 3 ? 7 : 5,
                  fill: O,
                  stroke: i === 3 ? k : A,
                  strokeWidth: i === 3 ? 3 : 2,
                  "data-anatomy": `inhibitory-interneuron`,
                }),
                (0, w.jsxs)(`g`, {
                  "data-route": `inhibitory-synapse`,
                  "data-active": i === 3 ? `true` : `false`,
                  "data-inhibition-target": `hamstring-alpha-motor-neuron`,
                  opacity: y,
                  children: [
                    (0, w.jsx)(_, {
                      from: { x: 95, y: 212 },
                      to: { x: 105, y: 225 },
                      variant: `solidAccent`,
                      color: O,
                      strokeWidth: i === 3 ? 4 : 2.2,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 100, y: 229 },
                      to: { x: 110, y: 221 },
                      variant: `solidAccent`,
                      color: O,
                      strokeWidth: i === 3 ? 4 : 2.2,
                      "data-symbol": `inhibition-t-bar`,
                    }),
                  ],
                }),
                (0, w.jsx)(`circle`, {
                  cx: 108,
                  cy: 231,
                  r: 5,
                  fill: A,
                  stroke: O,
                  strokeWidth: i === 3 ? 3 : 2,
                  "data-anatomy": `hamstring-alpha-motor-neuron`,
                  "data-neuron-state": i >= 3 ? `inhibited` : `resting`,
                }),
                (0, w.jsx)(`g`, {
                  "data-route": `hamstring-motor-output`,
                  "data-active": `false`,
                  "data-inhibited": i >= 3 ? `true` : `false`,
                  children: (0, w.jsx)(S, {
                    path: R,
                    endTangent: {
                      from: { x: 176, y: 190 },
                      to: { x: 210, y: 161 },
                    },
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 2.2,
                    dashArray: `6 5`,
                    opacity: i >= 3 ? 0.12 : j,
                  }),
                }),
                c && i === 0 ? (0, w.jsx)(K, { path: N, color: k }) : null,
                c && i === 1 ? (0, w.jsx)(K, { path: P, color: E }) : null,
                c && i === 2
                  ? (0, w.jsxs)(w.Fragment, {
                      children: [
                        (0, w.jsx)(K, { path: F, color: E }),
                        (0, w.jsx)(K, { path: I, color: D }),
                      ],
                    })
                  : null,
                c && i === 3 ? (0, w.jsx)(K, { path: L, color: O }) : null,
                a
                  ? null
                  : (0, w.jsxs)(w.Fragment, {
                      children: [
                        i === 0
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(q, {
                                  x: 244,
                                  y: 57,
                                  width: 132,
                                  label: f.muscleSpindle,
                                }),
                                (0, w.jsx)(q, {
                                  x: 130,
                                  y: 245,
                                  width: 132,
                                  label: f.patellarTendon,
                                }),
                              ],
                            })
                          : null,
                        i === 1
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(q, {
                                  x: 166,
                                  y: 42,
                                  width: 140,
                                  label: f.iaAfferent,
                                }),
                                (0, w.jsx)(q, {
                                  x: 8,
                                  y: 10,
                                  width: 110,
                                  label: f.dorsalRoot,
                                }),
                                (0, w.jsx)(q, {
                                  x: 12,
                                  y: 276,
                                  width: 100,
                                  label: f.spinalCord,
                                }),
                              ],
                            })
                          : null,
                        i === 2
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(q, {
                                  x: 8,
                                  y: 20,
                                  width: 190,
                                  label: f.quadricepsMotorNeuron,
                                }),
                                (0, w.jsx)(q, {
                                  x: 266,
                                  y: 84,
                                  width: 110,
                                  label: f.quadriceps,
                                }),
                              ],
                            })
                          : null,
                        i === 3
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(q, {
                                  x: 8,
                                  y: 20,
                                  width: 168,
                                  label: f.inhibitoryInterneuron,
                                }),
                                (0, w.jsx)(q, {
                                  x: 100,
                                  y: 274,
                                  width: 168,
                                  label: f.hamstringMotorNeuron,
                                }),
                              ],
                            })
                          : null,
                        i === 4
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(q, {
                                  x: 266,
                                  y: 80,
                                  width: 110,
                                  label: f.quadriceps,
                                }),
                                (0, w.jsx)(q, {
                                  x: 130,
                                  y: 208,
                                  width: 110,
                                  label: f.hamstrings,
                                }),
                              ],
                            })
                          : null,
                        i === 5
                          ? (0, w.jsx)(q, {
                              x: 292,
                              y: 155,
                              width: 84,
                              label: f.knee,
                            })
                          : null,
                      ],
                    }),
              ],
            }),
          }),
        });
      }));
  }))();
}
export { X as a, Y as i, U as n, B as o, W as r, T as t };
//# sourceMappingURL=visualization-a281aa03d697.js.map
