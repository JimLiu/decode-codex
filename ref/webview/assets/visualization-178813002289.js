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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import {
  a as b,
  c as x,
  i as S,
  l as C,
  n as w,
  o as T,
  r as E,
  s as D,
  t as O,
  u as k,
} from "./model-f0617ef38ba2.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (l(),
      (A = i()),
      n(),
      u(),
      m(),
      g(),
      o(),
      v(),
      C(),
      (j = a()),
      (M = { solid: 60, liquid: 300, gas: 540 }),
      (N = {
        solid: [
          [-18, 42],
          [-6, 42],
          [6, 42],
          [18, 42],
          [-18, 54],
          [-6, 54],
          [6, 54],
          [18, 54],
          [-18, 66],
          [-6, 66],
          [6, 66],
          [18, 66],
        ],
        liquid: [
          [-20, 39],
          [-5, 43],
          [10, 38],
          [23, 43],
          [-23, 55],
          [-9, 57],
          [6, 53],
          [21, 58],
          [-17, 69],
          [-2, 71],
          [13, 68],
          [27, 71],
        ],
        gas: [
          [-23, -21],
          [4, -25],
          [23, -8],
          [-9, -2],
          [-25, 16],
          [12, 19],
          [27, 36],
          [-10, 39],
          [-26, 59],
          [5, 56],
          [24, 72],
          [-5, 76],
        ],
      }),
      (P = {
        solid: [
          [-12, 16],
          [0, 16],
          [12, 16],
          [-12, 28],
          [0, 28],
          [12, 28],
        ],
        liquid: [
          [-15, 16],
          [-2, 20],
          [13, 15],
          [-11, 31],
          [3, 32],
          [16, 29],
        ],
        gas: [
          [-15, -23],
          [12, -17],
          [-1, -1],
          [-17, 12],
          [15, 19],
          [-3, 33],
        ],
      }),
      (F = {
        melting: { anchor: { x: 108, y: 121 }, toward: { x: 252, y: 121 } },
        freezing: { anchor: { x: 252, y: 176 }, toward: { x: 108, y: 176 } },
        vaporization: {
          anchor: { x: 348, y: 121 },
          toward: { x: 492, y: 121 },
        },
        condensation: {
          anchor: { x: 492, y: 176 },
          toward: { x: 348, y: 176 },
        },
      }),
      (I = {
        sublimation: {
          path: `M 108 82 C 168 24 432 24 492 82`,
          from: { x: 108, y: 82 },
          control1: { x: 168, y: 24 },
          control2: { x: 432, y: 24 },
          to: { x: 492, y: 82 },
          endTangent: { from: { x: 432, y: 24 }, to: { x: 492, y: 82 } },
        },
        deposition: {
          path: `M 492 216 C 432 252 168 252 108 216`,
          from: { x: 492, y: 216 },
          control1: { x: 432, y: 252 },
          control2: { x: 168, y: 252 },
          to: { x: 108, y: 216 },
          endTangent: { from: { x: 168, y: 252 }, to: { x: 108, y: 216 } },
        },
      }),
      (L = (e, t) => {
        let n = 0.04 + t * 0.9;
        if (e === `sublimation` || e === `deposition`) {
          let t = I[e],
            r = 1 - n,
            i = r * r,
            a = n * n;
          return {
            x:
              i * r * t.from.x +
              3 * i * n * t.control1.x +
              3 * r * a * t.control2.x +
              a * n * t.to.x,
            y:
              i * r * t.from.y +
              3 * i * n * t.control1.y +
              3 * r * a * t.control2.y +
              a * n * t.to.y,
          };
        }
        let r = F[e];
        return {
          x: r.anchor.x + (r.toward.x - r.anchor.x) * n,
          y: r.anchor.y + (r.toward.y - r.anchor.y) * n,
        };
      }),
      (R = {
        sublimation: { left: `50%`, top: `0%` },
        melting: { left: `30%`, top: `25%` },
        freezing: { left: `30%`, top: `68%` },
        vaporization: { left: `70%`, top: `25%` },
        condensation: { left: `70%`, top: `68%` },
        deposition: { left: `50%`, top: `94%` },
      }),
      (z = {
        melting: `freezing`,
        freezing: `melting`,
        vaporization: `condensation`,
        condensation: `vaporization`,
        sublimation: `deposition`,
        deposition: `sublimation`,
      }),
      (B = ({ state: e }) => {
        switch (e) {
          case `solid`:
            return (0, j.jsx)(t, {
              id: `learningBlock.phaseChangeCycle.node.solid`,
              defaultMessage: `Solid`,
            });
          case `liquid`:
            return (0, j.jsx)(t, {
              id: `learningBlock.phaseChangeCycle.node.liquid`,
              defaultMessage: `Liquid`,
            });
          case `gas`:
            return (0, j.jsx)(t, {
              id: `learningBlock.phaseChangeCycle.node.gas`,
              defaultMessage: `Gas`,
            });
        }
      }),
      (V = ({
        state: e,
        x: t,
        top: n,
        bottom: r,
        emphasized: i,
        isThumbnail: a,
      }) => {
        let o = i
            ? `var(--learning-block-color-primary)`
            : `var(--border-heavy)`,
          s = a ? 30 : 38,
          c = a ? P[e] : N[e],
          l = a ? r - 35 : r - 77;
        return (0, j.jsxs)(`g`, {
          opacity: i ? 1 : 0.82,
          children: [
            (0, j.jsx)(`path`, {
              d: `M ${t - s} ${n} Q ${t} ${n - 16} ${t + s} ${n} L ${t + s} ${r} Q ${t} ${r + 16} ${t - s} ${r} Z`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: o,
              strokeWidth: i ? 2.5 : 1.75,
            }),
            (0, j.jsx)(`path`, {
              d: `M ${t - s} ${n} Q ${t} ${n + 16} ${t + s} ${n}`,
              fill: `none`,
              stroke: o,
              strokeWidth: i ? 2.5 : 1.75,
            }),
            c.map(([n, r], i) =>
              (0, j.jsx)(
                `circle`,
                {
                  cx: t + n,
                  cy: l + r,
                  r: a ? 5.4 : 4.8,
                  fill: `var(--learning-block-color-primary)`,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: a ? 1 : 0.9,
                },
                `${e}-${i}`,
              ),
            ),
          ],
        });
      }),
      (H = ({ transition: e }) => {
        let t = w[e],
          n = t.absorbsHeat
            ? `var(--learning-block-accent)`
            : `var(--learning-block-color-secondary)`;
        return (0, j.jsxs)(`svg`, {
          viewBox: `0 0 220 124`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, j.jsx)(V, {
              state: t.source,
              x: 52,
              top: 26,
              bottom: 101,
              emphasized: !0,
              isThumbnail: !0,
            }),
            (0, j.jsx)(y, {
              anchor: { x: 93, y: 64 },
              toward: { x: 163, y: 64 },
              maxLength: 64,
              size: 1,
              strokeWidth: 5,
              color: n,
            }),
            (0, j.jsx)(V, {
              state: t.destination,
              x: 190,
              top: 26,
              bottom: 101,
              emphasized: !0,
              isThumbnail: !0,
            }),
          ],
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = r(),
          { initial_transition: n } = k(e);
        return (0, j.jsx)(p, {
          reserveLines: 2,
          children: (0, j.jsx)(d, { children: b(t, n) }),
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = k(e);
        return (0, j.jsx)(f, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.phaseChangeCycle.controlsDescription`,
            defaultMessage: `Choose a phase change to highlight its direction and thermal-energy transfer.`,
          }),
          children: (0, j.jsx)(`div`, {
            className: `w-full max-w-[520px] self-end`,
            children: (0, j.jsx)(h, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.phaseChangeCycle.selectorAriaLabel`,
                    defaultMessage: `Phase change`,
                  }),
                  min: E.min,
                  max: E.max,
                  step: E.step,
                  value: D(a.initial_transition),
                  options: O.map((e, t) => ({ value: t, label: x(i, e) })),
                  onChange: (e) => {
                    (0, A.startTransition)(() => {
                      n(
                        { initial_transition: T(e) },
                        c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { initial_transition: i } = k(e),
          a = w[i];
        if (t === `thumbnail`)
          return (0, j.jsx)(`div`, {
            className: `text-token-text-primary h-full w-full p-1`,
            role: `img`,
            "aria-label": S(n, i),
            children: (0, j.jsx)(H, { transition: i }),
          });
        let o = n.formatMessage({
          id: `learningBlock.phaseChangeCycle.animationAriaLabel`,
          defaultMessage: `Animated phase-change route`,
        });
        return (0, j.jsx)(s, {
          durationSeconds: 3.2,
          timeStepSeconds: 0.05,
          ariaLabel: o,
          children: ({ progress: e }) => {
            let t = L(i, e);
            return (0, j.jsx)(`div`, {
              className: `text-token-text-primary flex w-full items-center justify-center px-4 pb-4 sm:px-6`,
              style: {
                width: `max(100%, min(656px, calc(100vw - 96px)))`,
                marginInlineStart: `50%`,
                transform: `translateX(-50%)`,
              },
              role: `img`,
              "aria-label": S(n, i),
              children: (0, j.jsxs)(`div`, {
                className: `relative w-full`,
                children: [
                  (0, j.jsxs)(`svg`, {
                    viewBox: `0 0 600 270`,
                    className: `block w-full`,
                    "aria-hidden": `true`,
                    children: [
                      O.map((e) => {
                        let t = e === i,
                          n = w[e],
                          r = e === z[i],
                          a = n.absorbsHeat
                            ? `var(--learning-block-accent)`
                            : `var(--learning-block-color-secondary)`;
                        return (0, j.jsx)(
                          `g`,
                          {
                            opacity: t ? 1 : r ? 0.76 : 0.48,
                            children:
                              e === `sublimation` || e === `deposition`
                                ? (0, j.jsx)(_, {
                                    path: I[e].path,
                                    endTangent: I[e].endTangent,
                                    variant: `roundedArrowAccent`,
                                    strokeWidth: t ? 4.5 : 2.5,
                                    color: a,
                                  })
                                : (0, j.jsx)(y, {
                                    anchor: F[e].anchor,
                                    toward: F[e].toward,
                                    size: 1,
                                    maxLength: 138,
                                    strokeWidth: t ? 4.5 : 2.5,
                                    color: a,
                                  }),
                          },
                          e,
                        );
                      }),
                      [`solid`, `liquid`, `gas`].map((e) =>
                        (0, j.jsx)(
                          V,
                          {
                            state: e,
                            x: M[e],
                            top: 86,
                            bottom: 212,
                            emphasized: a.source === e || a.destination === e,
                            isThumbnail: !1,
                          },
                          e,
                        ),
                      ),
                      (0, j.jsx)(`circle`, {
                        cx: t.x,
                        cy: t.y,
                        r: 7,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      }),
                      (0, j.jsx)(`circle`, {
                        cx: t.x,
                        cy: t.y,
                        r: 4.8,
                        fill: `var(--learning-block-color-primary)`,
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`div`, {
                    className: `pointer-events-none absolute inset-0`,
                    children: [
                      O.map((e) => {
                        let t = e === i,
                          r = R[e];
                        return (0, j.jsx)(
                          `span`,
                          {
                            className: `absolute w-[30%] -translate-x-1/2 text-center text-xs leading-4 ${t ? `text-token-text-primary font-semibold` : `text-token-text-secondary font-normal`}`,
                            style: r,
                            children: x(n, e),
                          },
                          e,
                        );
                      }),
                      [`solid`, `liquid`, `gas`].map((e) =>
                        (0, j.jsx)(
                          `span`,
                          {
                            className: `text-token-text-primary absolute w-[22%] -translate-x-1/2 text-center text-xs leading-4 font-semibold`,
                            style: {
                              left: `${(M[e] / 600) * 100}%`,
                              top: `37%`,
                            },
                            children: (0, j.jsx)(B, { state: e }),
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            });
          },
        });
      }));
  }))();
}
K();
export {
  U as PhaseChangeCycleCaption,
  W as PhaseChangeCycleControls,
  G as PhaseChangeCycleVisualization,
};
//# sourceMappingURL=visualization-178813002289.js.map
