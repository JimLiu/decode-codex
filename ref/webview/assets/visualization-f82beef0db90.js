import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (u(),
      (_ = a()),
      r(),
      d(),
      h(),
      s(),
      (v = o()),
      (y = { width: 400, height: 190 }),
      (b = 21),
      (x = 111),
      (S = 132),
      (C = y.width / 2),
      (w = 80),
      (T = y.width + 42),
      (E = 4.8),
      (D = Array.from({ length: 9 }, (e, t) => 24 + t * 44)),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = t({
        rest: {
          id: `learningBlock.newtonFirstLaw.rest`,
          defaultMessage: `Rest`,
        },
        motion: {
          id: `learningBlock.newtonFirstLaw.motion`,
          defaultMessage: `Motion`,
        },
        stateSelector: {
          id: `learningBlock.newtonFirstLaw.stateSelector`,
          defaultMessage: `State of motion`,
        },
        restAriaValue: {
          id: `learningBlock.newtonFirstLaw.restAriaValue`,
          defaultMessage: `Rest, zero velocity`,
        },
        motionAriaValue: {
          id: `learningBlock.newtonFirstLaw.motionAriaValue`,
          defaultMessage: `Motion, constant velocity to the right`,
        },
        restCaption: {
          id: `learningBlock.newtonFirstLaw.restCaption`,
          defaultMessage: `With no forces acting on it, the ball stays at rest`,
        },
        motionCaption: {
          id: `learningBlock.newtonFirstLaw.motionCaption`,
          defaultMessage: `With no forces acting on it, the ball keeps moving at the same speed in the same direction`,
        },
        restVisualization: {
          id: `learningBlock.newtonFirstLaw.restVisualization`,
          defaultMessage: `A ball stays at rest on a straight track.`,
        },
        motionVisualization: {
          id: `learningBlock.newtonFirstLaw.motionVisualization`,
          defaultMessage: `A ball moves right at a constant speed past fixed track markers.`,
        },
        playback: {
          id: `learningBlock.newtonFirstLaw.playback`,
          defaultMessage: `Constant-velocity motion playback`,
        },
      })),
      (j = (e) => ({
        motionState: e.motionState === `rest` ? `rest` : `motion`,
      })),
      (M = (e, t, n) => Math.min(Math.max(e, t), n)),
      (N = (e) => {
        let t = w + M(e, 0, 1) * T;
        return [t, t - T];
      }),
      (P = (e, t) =>
        t.formatMessage(e === `rest` ? A.restAriaValue : A.motionAriaValue)),
      (F = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = j(e),
          o = a.motionState === `rest` ? 0 : 1;
        return (0, v.jsx)(p, {
          screenReaderContent: (0, v.jsx)(n, {
            id: `learningBlock.newtonFirstLaw.controlsDescription`,
            defaultMessage: `Choose Rest or Motion to compare a ball that stays still with one that moves at a constant speed.`,
          }),
          children: (0, v.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o,
                ariaLabel: r.formatMessage(A.stateSelector),
                ariaValueText: P(a.motionState, r),
                options: [
                  { value: 0, label: r.formatMessage(A.rest) },
                  { value: 1, label: r.formatMessage(A.motion) },
                ],
                onChange: (e) =>
                  t(
                    { motionState: e === 0 ? `rest` : `motion` },
                    l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = i(),
          { motionState: n } = j(e);
        return (0, v.jsx)(m, {
          children: (0, v.jsx)(f, {
            content: t.formatMessage(
              n === `rest` ? A.restCaption : A.motionCaption,
            ),
          }),
        });
      }),
      (L = ({ x: e }) =>
        (0, v.jsx)(`g`, {
          transform: `translate(${e} 0)`,
          children: (0, v.jsx)(`circle`, {
            "data-newton-first-law-ball": `true`,
            cx: `0`,
            cy: x,
            r: b,
            fill: O,
            stroke: k,
            strokeWidth: `3`,
          }),
        })),
      (R = ({ motionState: e, progress: t, compact: n, ariaLabel: r }) => {
        let i = `newton-first-law-${(0, _.useId)().replaceAll(`:`, ``)}`,
          a = e === `rest` ? [C] : N(t);
        return (0, v.jsx)(`div`, {
          className: `relative flex h-full min-h-0 w-full flex-col`,
          children: (0, v.jsxs)(`svg`, {
            role: `img`,
            "aria-label": r,
            viewBox: `0 0 ${y.width} ${y.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            className: n ? `h-full w-full` : `min-h-0 w-full flex-1`,
            "data-motion-state": e,
            "data-animation-progress": t.toFixed(3),
            children: [
              (0, v.jsx)(`defs`, {
                children: (0, v.jsx)(`clipPath`, {
                  id: i,
                  children: (0, v.jsx)(`rect`, {
                    width: y.width,
                    height: y.height,
                  }),
                }),
              }),
              (0, v.jsx)(`line`, {
                x1: `24`,
                x2: y.width - 24,
                y1: S,
                y2: S,
                stroke: `var(--border-heavy)`,
                strokeWidth: `2`,
                strokeLinecap: `round`,
              }),
              D.map((e) =>
                (0, v.jsx)(
                  `line`,
                  {
                    x1: e,
                    x2: e,
                    y1: 127,
                    y2: 144,
                    stroke: `var(--text-tertiary)`,
                    strokeWidth: `2.5`,
                    strokeLinecap: `round`,
                    opacity: `0.65`,
                  },
                  e,
                ),
              ),
              (0, v.jsx)(`g`, {
                clipPath: `url(#${i})`,
                children: a.map((e, t) => (0, v.jsx)(L, { x: e }, t)),
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          { motionState: r } = j(e),
          a = t === `thumbnail`,
          o = n.formatMessage(
            r === `rest` ? A.restVisualization : A.motionVisualization,
          );
        if (a)
          return (0, v.jsx)(`div`, {
            className: `h-full w-full p-1.5`,
            children: (0, v.jsx)(R, {
              motionState: r,
              progress: r === `motion` ? 0.39 : 0,
              compact: !0,
              ariaLabel: o,
            }),
          });
        let s = (e) =>
          (0, v.jsx)(`div`, {
            className: `h-full w-full`,
            children: (0, v.jsx)(R, {
              motionState: r,
              progress: e,
              compact: !1,
              ariaLabel: o,
            }),
          });
        return (0, v.jsx)(`div`, {
          className: `learning-block-wide-safe-spacing h-full w-full p-3 sm:p-6`,
          children:
            r === `motion`
              ? (0, v.jsx)(c, {
                  durationSeconds: E,
                  timeStepSeconds: 0.025,
                  ariaLabel: n.formatMessage(A.playback),
                  children: ({ progress: e }) => s(e),
                })
              : s(0),
        });
      }));
  }))();
}
B();
export {
  I as NewtonFirstLawCaption,
  F as NewtonFirstLawControls,
  z as NewtonFirstLawVisualization,
};
//# sourceMappingURL=visualization-f82beef0db90.js.map
