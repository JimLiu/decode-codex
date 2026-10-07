import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, r as ee } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as te } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  c as _,
  i as v,
  m as y,
  u as b,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as ne, t as re } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./learning-block-image-icon-22e99e57012f.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-anatomy-resting-v1@2x-7319da6beec9.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-anatomy-withdrawn-v1@2x-7abd813d56ff.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-heat-flame-v1@3x-accf66acf75a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (w(),
      E(),
      O(),
      (k = {
        anatomyResting: { colorMode: `semantic`, source: C },
        anatomyWithdrawn: { colorMode: `semantic`, source: T },
        heatFlame: { colorMode: `semantic`, source: D },
      }));
  }))();
}
var j,
  M,
  N,
  ie,
  ae,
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
  oe,
  Y,
  X,
  se,
  ce,
  le,
  Z,
  Q,
  $,
  ue,
  de;
function fe() {
  return (fe = e(() => {
    (c(),
      (j = i()),
      n(),
      l(),
      p(),
      b(),
      x(),
      ne(),
      h(),
      o(),
      A(),
      (M = a()),
      (N = { min: 0, max: 4, step: 1, defaultValue: 0 }),
      (ie = `M314 216 C290 202 262 174 235 153 C211 135 182 127 159 135 C145 143 138 159 132 169 C127 174 122 176 118 174`),
      (ae = `M118 174 C125 185 135 191 145 191 C162 181 176 151 193 133`),
      (P = `M118 174 C111 145 111 108 114 74`),
      (F = `M323 266 C321 249 318 231 314 216`),
      (I = `M310 224 C290 222 271 215 251 208 C225 199 205 188 188 178 C166 166 141 166 118 174`),
      (L = `M266 158 C255 168 244 183 232 194 C221 204 215 210 208 208 C188 204 166 187 148 180 C137 175 127 172 118 174`),
      (R = `M118 174 C128 183 139 187 150 184 C161 181 171 174 181 168`),
      (z = `M323 266 C320 249 316 235 310 224`),
      (B = `M323 266 C312 237 289 192 266 158`),
      (V = `M235 150 C260 166 281 185 299 204`),
      (H = `M235 150 C263 141 291 151 315 172`),
      (U = `translate(-20 -12)`),
      (W = `translate(16 -33)`),
      (G = `var(--orange-400)`),
      (K = `var(--learning-block-color-primary)`),
      (q = `var(--learning-block-color-companion)`),
      (J = `var(--learning-block-accent)`),
      (oe = (e, t, n) => Math.min(Math.max(e, t), n)),
      (Y = (e) => {
        let t = e.stage,
          n = Number.isFinite(t)
            ? Math.round(t ?? N.defaultValue)
            : N.defaultValue;
        return { stage: oe(n, N.min, N.max) };
      }),
      (X = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.stage.detect`,
              defaultMessage: `Detect heat`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.stage.sensory`,
              defaultMessage: `Reach interneuron`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.stage.branch`,
              defaultMessage: `Signal flexor`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.stage.motor`,
              defaultMessage: `Withdraw hand`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.stage.withdraw`,
              defaultMessage: `Signal brain`,
            });
        }
      }),
      (se = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.caption.detect`,
              defaultMessage: `Noxious (harmful) heat activates a nociceptor, a pain-sensing receptor in the skin.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.caption.sensory`,
              defaultMessage: `The sensory neuron carries one signal all the way to a spinal interneuron.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.caption.branch`,
              defaultMessage: `The interneuron relays the signal to the flexor, the muscle that bends the arm.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.caption.motor`,
              defaultMessage: `The flexor contracts, bending the arm to pull the hand away from the heat.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.withdrawalReflex.caption.withdraw`,
              defaultMessage: `A separate signal ascends to the brain after the flexor has begun withdrawing the hand.`,
            });
        }
      }),
      (ce = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stage: n } = Y(e),
          i = X(t, n);
        return (0, M.jsxs)(f, {
          children: [
            (0, M.jsx)(u, { content: i, variant: `title` }),
            (0, M.jsx)(u, { content: se(t, n) }),
          ],
        });
      }),
      (le = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stage: a } = Y(e);
        return (0, M.jsx)(d, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.withdrawalReflex.controlsDescription`,
            defaultMessage: `Step through the withdrawal reflex from harmful-heat detection to the spinal response and the later signal to the brain.`,
          }),
          children: (0, M.jsx)(m, {
            inputs: [
              {
                min: N.min,
                max: N.max,
                step: N.step,
                sliderStyle: `stepped`,
                value: a,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.withdrawalReflex.sliderLabel`,
                  defaultMessage: `Withdrawal reflex stage`,
                }),
                ariaValueText: X(i, a),
                onChange: (e) => {
                  (0, j.startTransition)(() => {
                    n(
                      Y({ stage: e }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Z = ({
        centerX: e,
        label: t,
        paddingX: n = 12,
        rightX: r,
        x: i = 0,
        y: a,
      }) => {
        let o = y(t) - (12 - n) * 2,
          ee = e == null ? (r == null ? i : r - o) : e - o / 2;
        return (0, M.jsx)(`g`, {
          "data-stage-label": ``,
          children: (0, M.jsx)(_, {
            x: ee,
            y: a,
            width: o,
            height: 24,
            ...g,
            fill: v,
            children: (0, M.jsx)(`text`, {
              x: o / 2,
              y: 12,
              textAnchor: `middle`,
              dominantBaseline: `central`,
              fontSize: 13,
              fontWeight: 600,
              fill: `var(--learning-block-tooltip-text)`,
              children: t,
            }),
          }),
        });
      }),
      (Q = ({ active: e, color: t, endTangent: n, path: r, testId: i }) =>
        (0, M.jsx)(`g`, {
          "data-route": i,
          "data-active": e ? `true` : `false`,
          children: (0, M.jsx)(re, {
            path: r,
            endTangent: n,
            variant: `roundedArrowAccent`,
            color: t,
            strokeWidth: e ? 4 : 2.2,
            style: { opacity: e ? 1 : 0.22, transition: `opacity 180ms ease` },
          }),
        })),
      ($ = ({ begin: e = `0s`, color: t, path: n }) =>
        (0, M.jsxs)(`g`, {
          className: `withdrawal-reflex-motion`,
          children: [
            (0, M.jsx)(`circle`, {
              r: 6,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            }),
            (0, M.jsx)(`circle`, { r: 4, fill: t }),
            (0, M.jsx)(`animateMotion`, {
              path: n,
              dur: `1.35s`,
              begin: e,
              repeatCount: `indefinite`,
              calcMode: `linear`,
            }),
          ],
        })),
      (ue = () =>
        (0, M.jsxs)(`g`, {
          transform: U,
          "data-anatomy": `hand`,
          children: [
            (0, M.jsx)(`path`, {
              d: `M310 211 C319 207 328 210 334 218 L343 230 C347 237 340 245 332 241 L320 234 C314 230 307 220 310 211 Z`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--text-secondary)`,
              strokeWidth: 2,
            }),
            (0, M.jsx)(`path`, {
              d: `M336 224 L350 230 C356 233 354 240 348 240 L336 237`,
              fill: `none`,
              stroke: `var(--text-secondary)`,
              strokeWidth: 4,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (de = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { stage: i } = Y(e),
          a = t === `thumbnail`,
          { animationTargetRef: o, animationsEnabled: s } = ee({ enabled: !a }),
          c = i === 1,
          l = i === 2,
          u = i >= 3,
          d = i === 4,
          f = a ? ie : u ? L : I,
          p = a ? ae : R,
          m = a ? F : u ? B : z,
          h = a
            ? { x: 192, y: 133, rotation: 23 }
            : { x: 181, y: 166, rotation: 26 },
          g = a
            ? { x: 314, y: 216 }
            : u
              ? { x: 266, y: 158 }
              : { x: 310, y: 224 },
          _ = a ? { x: 145, y: 191 } : { x: 150, y: 184 },
          v = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.brain`,
            defaultMessage: `Brain`,
          }),
          y = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.spinalCord`,
            defaultMessage: `Spinal cord`,
          }),
          b = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.sensoryNeuron`,
            defaultMessage: `Sensory neuron`,
          }),
          ne = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.motorNeuron`,
            defaultMessage: `Motor neuron`,
          }),
          re = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.interneuron`,
            defaultMessage: `Interneuron`,
          }),
          x = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.flexor`,
            defaultMessage: `Flexor muscle`,
          }),
          C = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.nociceptor`,
            defaultMessage: `Nociceptor`,
          }),
          w = n.formatMessage({
            id: `learningBlock.withdrawalReflex.label.heat`,
            defaultMessage: `Noxious heat`,
          }),
          T = X(n, i),
          E = n.formatMessage(
            {
              id: `learningBlock.withdrawalReflex.visualizationAriaLabel`,
              defaultMessage: `Withdrawal reflex pathway. Current stage: {stage}. Noxious heat activates a skin nociceptor. One sensory signal reaches a spinal interneuron. The interneuron can relay a motor signal to the flexor muscle or an ascending signal to the brain. {response}`,
            },
            {
              stage: T,
              response: u
                ? n.formatMessage({
                    id: `learningBlock.withdrawalReflex.visualizationAriaResponse.active`,
                    defaultMessage: `The flexor is shortened and the hand has moved away from the heat.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.withdrawalReflex.visualizationAriaResponse.inactive`,
                    defaultMessage: `The hand remains near the heat source.`,
                  }),
            },
          );
        return (0, M.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${a ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, M.jsxs)(`svg`, {
            ref: o,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 384 320`,
            role: `img`,
            "aria-label": E,
            className: `h-full max-h-[300px] w-full max-w-[440px]`,
            "data-stage": i,
            children: [
              (0, M.jsx)(`style`, {
                children: `@media (prefers-reduced-motion: reduce) { .withdrawal-reflex-motion { display: none; } }`,
              }),
              a
                ? (0, M.jsxs)(M.Fragment, {
                    children: [
                      (0, M.jsx)(`path`, {
                        d: `M88 53 C78 43 82 29 96 26 C103 15 119 17 123 28 C138 27 144 43 134 53 C141 65 128 76 116 70 C105 78 89 68 88 53 Z`,
                        fill: `var(--bg-secondary)`,
                        stroke: d ? J : K,
                        strokeWidth: d ? 3 : 2,
                        "data-anatomy": `brain`,
                      }),
                      (0, M.jsx)(`rect`, {
                        x: 98,
                        y: 73,
                        width: 32,
                        height: 165,
                        rx: 16,
                        fill: `var(--bg-secondary)`,
                        stroke: K,
                        strokeOpacity: 0.7,
                        strokeWidth: 2,
                        "data-anatomy": `spinal-cord`,
                      }),
                      (0, M.jsx)(`path`, {
                        d: `M114 82 C106 99 122 115 114 132 C106 149 122 165 114 182 C106 199 122 215 114 230`,
                        fill: `none`,
                        stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        strokeWidth: 1.5,
                        strokeDasharray: `5 5`,
                      }),
                      (0, M.jsx)(`path`, {
                        d: `M129 96 C140 101 151 110 159 120`,
                        fill: `none`,
                        stroke: `var(--text-secondary)`,
                        strokeWidth: 20,
                        strokeLinecap: `round`,
                        opacity: 0.28,
                        "data-anatomy": `shoulder`,
                      }),
                      (0, M.jsx)(`path`, {
                        d: `M159 120 C184 123 214 136 235 150`,
                        fill: `none`,
                        stroke: `var(--text-secondary)`,
                        strokeWidth: 18,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        opacity: 0.42,
                        "data-anatomy": `upper-arm`,
                      }),
                      (0, M.jsx)(`path`, {
                        d: u ? H : V,
                        fill: `none`,
                        stroke: `var(--text-secondary)`,
                        strokeWidth: 18,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        opacity: 0.42,
                        "data-anatomy": `forearm`,
                        "data-response": u ? `withdrawn-forearm` : void 0,
                        children:
                          s && i === 3
                            ? (0, M.jsx)(`animate`, {
                                attributeName: `d`,
                                values: `${V};${H}`,
                                dur: `750ms`,
                                fill: `freeze`,
                                calcMode: `spline`,
                                keySplines: `0.2 0.8 0.2 1`,
                              })
                            : null,
                      }),
                      (0, M.jsx)(`circle`, {
                        cx: 235,
                        cy: 150,
                        r: 8,
                        fill: `var(--bg-secondary)`,
                        stroke: `var(--text-secondary)`,
                        strokeWidth: 2,
                        opacity: 0.72,
                        "data-anatomy": `elbow`,
                      }),
                    ],
                  })
                : (0, M.jsxs)(M.Fragment, {
                    children: [
                      (0, M.jsx)(`g`, {
                        "data-anatomy": `resting-pose`,
                        className: `motion-safe:transition-opacity motion-safe:duration-500 motion-reduce:transition-none`,
                        opacity: +!u,
                        children: (0, M.jsx)(S, {
                          asset: k.anatomyResting,
                          height: 252,
                          width: 280,
                          x: 67,
                          y: 10,
                        }),
                      }),
                      (0, M.jsx)(`g`, {
                        "data-anatomy": `withdrawn-pose`,
                        "data-response": u ? `withdrawn-anatomy` : void 0,
                        className: `motion-safe:transition-opacity motion-safe:duration-500 motion-reduce:transition-none`,
                        opacity: +!!u,
                        children: (0, M.jsx)(S, {
                          asset: k.anatomyWithdrawn,
                          height: 252,
                          width: 280,
                          x: 67,
                          y: 10,
                        }),
                      }),
                      d
                        ? (0, M.jsx)(`ellipse`, {
                            cx: 146,
                            cy: 43,
                            rx: 42,
                            ry: 31,
                            fill: J,
                            fillOpacity: 0.08,
                            stroke: J,
                            strokeWidth: 2.5,
                            "data-anatomy": `brain`,
                            "data-active": `true`,
                          })
                        : null,
                    ],
                  }),
              (0, M.jsx)(`ellipse`, {
                cx: h.x,
                cy: h.y,
                rx: u ? 20 : 27,
                ry: u ? 11 : 8,
                transform: `rotate(${h.rotation} ${h.x} ${h.y})`,
                fill: q,
                fillOpacity: l || u ? 0.86 : 0.34,
                stroke: l || i === 3 ? J : q,
                strokeWidth: l || i === 3 ? 3 : 2,
                "data-muscle-state": u ? `contracted` : `resting`,
                children:
                  s && i === 3
                    ? (0, M.jsxs)(M.Fragment, {
                        children: [
                          (0, M.jsx)(`animate`, {
                            attributeName: `rx`,
                            values: `27;20`,
                            dur: `650ms`,
                            fill: `freeze`,
                          }),
                          (0, M.jsx)(`animate`, {
                            attributeName: `ry`,
                            values: `8;11`,
                            dur: `650ms`,
                            fill: `freeze`,
                          }),
                        ],
                      })
                    : null,
              }),
              a
                ? (0, M.jsxs)(`g`, {
                    transform: u && (!s || i !== 3) ? W : void 0,
                    "data-response": u ? `withdrawn-hand` : void 0,
                    children: [
                      (0, M.jsx)(ue, {}),
                      s && i === 3
                        ? (0, M.jsx)(`animateTransform`, {
                            attributeName: `transform`,
                            type: `translate`,
                            values: `0 0;16 -33`,
                            dur: `750ms`,
                            fill: `freeze`,
                            calcMode: `spline`,
                            keySplines: `0.2 0.8 0.2 1`,
                          })
                        : null,
                    ],
                  })
                : null,
              a
                ? (0, M.jsx)(`path`, {
                    d: `M351 280 C342 270 348 261 354 255 C354 265 364 268 363 279 C362 288 354 292 347 287 C341 283 341 276 346 271 C345 278 349 282 351 280 Z`,
                    transform: `translate(-28 -12)`,
                    fill: G,
                    fillOpacity: 0.24,
                    stroke: G,
                    strokeWidth: 2,
                    "data-stimulus": `noxious-heat`,
                  })
                : (0, M.jsx)(`g`, {
                    "data-stimulus": `noxious-heat`,
                    children: (0, M.jsx)(S, {
                      asset: k.heatFlame,
                      height: 48,
                      width: 36,
                      x: 306,
                      y: 236,
                    }),
                  }),
              (0, M.jsx)(Q, {
                path: m,
                endTangent: {
                  from: a
                    ? { x: 319, y: 231 }
                    : u
                      ? { x: 289, y: 192 }
                      : { x: 316, y: 235 },
                  to: g,
                },
                active: i === 0,
                color: G,
                testId: `heat-to-nociceptor`,
              }),
              (0, M.jsx)(Q, {
                path: f,
                endTangent: {
                  from: { x: 127, y: 174 },
                  to: { x: 118, y: 174 },
                },
                active: c,
                color: K,
                testId: `sensory`,
              }),
              (0, M.jsx)(Q, {
                path: p,
                endTangent: {
                  from: a ? { x: 176, y: 151 } : { x: 171, y: 174 },
                  to: a ? { x: 193, y: 133 } : { x: 181, y: 168 },
                },
                active: l,
                color: K,
                testId: `motor`,
              }),
              (0, M.jsx)(Q, {
                path: P,
                endTangent: { from: { x: 111, y: 108 }, to: { x: 114, y: 74 } },
                active: d,
                color: K,
                testId: `ascending`,
              }),
              (0, M.jsx)(`circle`, {
                cx: g.x,
                cy: g.y,
                r: i === 0 ? 7 : 5,
                fill: K,
                opacity: i === 0 ? 1 : 0.55,
                stroke:
                  i === 0
                    ? J
                    : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: i === 0 ? 3 : 2,
                "data-anatomy": `nociceptor`,
              }),
              (0, M.jsx)(`circle`, {
                cx: 118,
                cy: 174,
                r: c ? 6 : 4,
                fill: K,
                opacity: c || l || d ? 1 : 0.4,
                stroke: c ? J : `none`,
                strokeWidth: c ? 2 : 0,
                "data-anatomy": `spinal-interneuron`,
              }),
              (0, M.jsx)(`circle`, {
                cx: _.x,
                cy: _.y,
                r: l ? 6 : 4,
                fill: K,
                opacity: l ? 1 : 0.4,
                stroke: l ? J : `none`,
                strokeWidth: l ? 2 : 0,
                "data-anatomy": `motor-neuron`,
              }),
              s && i === 0 ? (0, M.jsx)($, { path: m, color: G }) : null,
              s && i === 1 ? (0, M.jsx)($, { path: f, color: J }) : null,
              s && i === 2 ? (0, M.jsx)($, { path: p, color: J }) : null,
              s && i === 4 ? (0, M.jsx)($, { path: P, color: J }) : null,
              a
                ? null
                : (0, M.jsxs)(M.Fragment, {
                    children: [
                      (0, M.jsx)(Z, { centerX: 114, y: 244, label: y }),
                      i === 1
                        ? (0, M.jsxs)(M.Fragment, {
                            children: [
                              (0, M.jsx)(Z, { centerX: 235, y: 220, label: b }),
                              (0, M.jsx)(Z, {
                                paddingX: 5,
                                centerX: 80,
                                y: 162,
                                label: re,
                              }),
                            ],
                          })
                        : null,
                      i === 2
                        ? (0, M.jsxs)(M.Fragment, {
                            children: [
                              (0, M.jsx)(Z, {
                                paddingX: 5,
                                centerX: 80,
                                y: 179,
                                label: ne,
                              }),
                              (0, M.jsx)(Z, { centerX: 198, y: 132, label: x }),
                            ],
                          })
                        : null,
                      i === 0
                        ? (0, M.jsxs)(M.Fragment, {
                            children: [
                              (0, M.jsx)(Z, { rightX: 298, y: 236, label: C }),
                              (0, M.jsx)(Z, { centerX: 323, y: 294, label: w }),
                            ],
                          })
                        : null,
                      i === 3
                        ? (0, M.jsx)(Z, { centerX: 198, y: 132, label: x })
                        : null,
                      i === 4
                        ? (0, M.jsx)(Z, { rightX: 76, y: 34, label: v })
                        : null,
                      i === 3
                        ? (0, M.jsx)(te, {
                            from: { x: 309, y: 204 },
                            to: { x: 329, y: 181 },
                            variant: `roundedArrowAccent`,
                            color: J,
                            strokeWidth: 3,
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
fe();
export {
  ce as WithdrawalReflexCaption,
  le as WithdrawalReflexControls,
  de as WithdrawalReflexVisualization,
};
//# sourceMappingURL=visualization-3ab39de716bb.js.map
