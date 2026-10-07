import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { o as l, u } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as d, t as f } from "./learning-block-path-6cee608f096f.js";
import { n as p, r as m, t as h } from "./button-a9047f567576.js";
import { i as g, n as _, r as v, t as y } from "./model-e94bf9953de3.js";
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      m(),
      s(),
      u(),
      d(),
      g(),
      (b = i()),
      (x = (e, t) =>
        t === `coin`
          ? e.formatMessage({
              id: `learningBlock.finiteStateMachine.coin`,
              defaultMessage: `Coin`,
            })
          : e.formatMessage({
              id: `learningBlock.finiteStateMachine.push`,
              defaultMessage: `Push`,
            })),
      (S = (e, t) =>
        t === `locked`
          ? e.formatMessage({
              id: `learningBlock.finiteStateMachine.locked`,
              defaultMessage: `Locked`,
            })
          : e.formatMessage({
              id: `learningBlock.finiteStateMachine.unlocked`,
              defaultMessage: `Unlocked`,
            })),
      (C = (e) =>
        !e.previousState || !e.latestInput
          ? null
          : `${e.previousState}-${e.latestInput}`),
      (w = (e, t) => {
        if (!t.previousState || !t.latestInput)
          return e.formatMessage({
            id: `learningBlock.finiteStateMachine.initialAria`,
            defaultMessage: `Turnstile state diagram. Start state and current state: Locked. No inputs have been processed.`,
          });
        let n = t.history.map((t) => x(e, t)).join(`, `),
          r =
            t.omittedCount > 0
              ? e.formatMessage(
                  {
                    id: `learningBlock.finiteStateMachine.recentTraceAria`,
                    defaultMessage: `{count} earlier inputs are not shown. Most recent inputs: {sequence}.`,
                  },
                  { count: t.omittedCount, sequence: n },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.finiteStateMachine.traceAria`,
                    defaultMessage: `Input sequence: {sequence}.`,
                  },
                  { sequence: n },
                );
        return e.formatMessage(
          {
            id: `learningBlock.finiteStateMachine.activeAria`,
            defaultMessage: `Turnstile state diagram. Start state: Locked. Current state: {state}. Latest transition: {source}, then {input}, to {state}. {trace}`,
          },
          {
            input: x(e, t.latestInput),
            source: S(e, t.previousState),
            state: S(e, t.state),
            trace: r,
          },
        );
      }),
      (T = ({ active: e = !1, children: t, fill: n, left: r, top: i }) =>
        (0, b.jsx)(l, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: e
            ? `text-token-text-primary text-xs font-semibold`
            : `text-token-text-secondary text-xs font-semibold`,
          fill:
            n ??
            (e
              ? `var(--learning-block-accent-surface)`
              : `var(--learning-block-visualization-surface, var(--bg-primary))`),
          paddingX: e ? 7 : 4,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { left: r, top: i },
          children: t,
        })),
      (E = ({ lockedActive: e, latest: t }) => {
        let n = (e) =>
            e
              ? `var(--learning-block-accent)`
              : `var(--learning-block-color-primary)`,
          r = (e) => (e ? 5 : 3.5),
          i = (e) => (e ? 1 : 0.72);
        return (0, b.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 170 104`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, b.jsx)(f, {
              path: `M 8 58 L 31 58`,
              endTangent: { from: { x: 21, y: 58 }, to: { x: 31, y: 58 } },
              variant: `roundedArrowAccent`,
              color: `var(--text-secondary)`,
              strokeWidth: 3,
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, b.jsx)(f, {
              path: `M 72 47 C 84 34, 96 34, 108 47`,
              endTangent: { from: { x: 99, y: 40 }, to: { x: 108, y: 47 } },
              variant: `roundedArrowAccent`,
              color: n(t === `locked-coin`),
              strokeWidth: r(t === `locked-coin`),
              opacity: i(t === `locked-coin`),
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, b.jsx)(f, {
              path: `M 108 70 C 96 84, 84 84, 72 70`,
              endTangent: { from: { x: 81, y: 78 }, to: { x: 72, y: 70 } },
              variant: `roundedArrowAccent`,
              color: n(t === `unlocked-push`),
              strokeWidth: r(t === `unlocked-push`),
              opacity: i(t === `unlocked-push`),
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, b.jsx)(f, {
              path: `M 38 41 C 16 7, 82 7, 67 40`,
              endTangent: { from: { x: 72, y: 25 }, to: { x: 67, y: 40 } },
              variant: `roundedArrowAccent`,
              color: n(t === `locked-push`),
              strokeWidth: r(t === `locked-push`),
              opacity: i(t === `locked-push`),
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, b.jsx)(f, {
              path: `M 113 40 C 98 7, 164 7, 142 41`,
              endTangent: { from: { x: 148, y: 25 }, to: { x: 142, y: 41 } },
              variant: `roundedArrowAccent`,
              color: n(t === `unlocked-coin`),
              strokeWidth: r(t === `unlocked-coin`),
              opacity: i(t === `unlocked-coin`),
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, b.jsx)(`circle`, {
              cx: 52,
              cy: 58,
              r: 21,
              fill: e
                ? `var(--learning-block-accent-surface)`
                : `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: n(e),
              strokeWidth: e ? 5 : 3.5,
            }),
            (0, b.jsx)(`circle`, {
              cx: 128,
              cy: 58,
              r: 21,
              fill: e
                ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                : `var(--learning-block-accent-surface)`,
              stroke: n(!e),
              strokeWidth: e ? 3.5 : 5,
            }),
          ],
        });
      }),
      (D = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = C(a),
          s = a.state === `locked`;
        if (n === `thumbnail`)
          return (0, b.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": w(i, a),
            children: (0, b.jsx)(E, { lockedActive: s, latest: o }),
          });
        let c = o === `locked-coin`,
          l = o === `locked-push`,
          u = o === `unlocked-coin`,
          d = o === `unlocked-push`,
          p = (e) =>
            e
              ? `var(--learning-block-accent)`
              : `var(--learning-block-color-primary)`,
          m = (e) => (e ? 5 : 3),
          h = (e) => (e ? 1 : 0.72);
        return (0, b.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-full w-full min-w-0 flex-col items-center justify-center px-6 pb-3`,
          role: `img`,
          "aria-label": w(i, a),
          children: [
            (0, b.jsxs)(`div`, {
              className: `flex min-h-8 flex-col items-center justify-center gap-0.5 text-xs`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.finiteStateMachine.currentState`,
                        defaultMessage: `Current state`,
                      }),
                    }),
                    (0, b.jsx)(`span`, {
                      className: `rounded-full bg-[var(--learning-block-accent-surface)] px-2 py-0.5 font-semibold`,
                      children: S(i, a.state),
                    }),
                  ],
                }),
                (0, b.jsx)(`span`, {
                  className: `text-token-text-secondary min-h-4 text-center`,
                  children:
                    a.previousState && a.latestInput
                      ? (0, b.jsxs)(b.Fragment, {
                          children: [
                            S(i, a.previousState),
                            ` →`,
                            ` `,
                            x(i, a.latestInput),
                            ` →`,
                            ` `,
                            S(i, a.state),
                          ],
                        })
                      : null,
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `relative aspect-[600/270] w-full max-w-[460px] shrink-0`,
              children: [
                (0, b.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-full w-full`,
                  viewBox: `0 0 600 270`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, b.jsx)(f, {
                      path: `M 18 150 L 86 150`,
                      endTangent: {
                        from: { x: 64, y: 150 },
                        to: { x: 86, y: 150 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 3,
                      arrowHeadLength: 12,
                      arrowHeadHalfWidth: 8,
                    }),
                    (0, b.jsx)(f, {
                      path: `M 235 98 C 264 62, 336 62, 365 98`,
                      endTangent: {
                        from: { x: 347, y: 77 },
                        to: { x: 365, y: 98 },
                      },
                      variant: `roundedArrowAccent`,
                      color: p(c),
                      strokeWidth: m(c),
                      opacity: h(c),
                      arrowHeadLength: 12,
                      arrowHeadHalfWidth: 8,
                    }),
                    (0, b.jsx)(f, {
                      path: `M 365 202 C 336 238, 264 238, 235 202`,
                      endTangent: {
                        from: { x: 253, y: 223 },
                        to: { x: 235, y: 202 },
                      },
                      variant: `roundedArrowAccent`,
                      color: p(d),
                      strokeWidth: m(d),
                      opacity: h(d),
                      arrowHeadLength: 12,
                      arrowHeadHalfWidth: 8,
                    }),
                    (0, b.jsx)(f, {
                      path: `M 124 80 C 64 14, 276 14, 216 80`,
                      endTangent: {
                        from: { x: 235, y: 51 },
                        to: { x: 216, y: 80 },
                      },
                      variant: `roundedArrowAccent`,
                      color: p(l),
                      strokeWidth: m(l),
                      opacity: h(l),
                      arrowHeadLength: 12,
                      arrowHeadHalfWidth: 8,
                    }),
                    (0, b.jsx)(f, {
                      path: `M 384 80 C 324 14, 536 14, 476 80`,
                      endTangent: {
                        from: { x: 495, y: 51 },
                        to: { x: 476, y: 80 },
                      },
                      variant: `roundedArrowAccent`,
                      color: p(u),
                      strokeWidth: m(u),
                      opacity: h(u),
                      arrowHeadLength: 12,
                      arrowHeadHalfWidth: 8,
                    }),
                    (0, b.jsx)(`circle`, {
                      cx: 170,
                      cy: 150,
                      r: 84,
                      fill: s
                        ? `var(--learning-block-accent-surface)`
                        : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      stroke: p(s),
                      strokeWidth: s ? 5 : 3,
                    }),
                    (0, b.jsx)(`circle`, {
                      cx: 430,
                      cy: 150,
                      r: 84,
                      fill: s
                        ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                        : `var(--learning-block-accent-surface)`,
                      stroke: p(!s),
                      strokeWidth: s ? 3 : 5,
                    }),
                  ],
                }),
                (0, b.jsx)(T, {
                  left: `9%`,
                  top: `48%`,
                  children: i.formatMessage({
                    id: `learningBlock.finiteStateMachine.start`,
                    defaultMessage: `Start`,
                  }),
                }),
                (0, b.jsx)(T, {
                  active: c,
                  left: `50%`,
                  top: `25%`,
                  children: x(i, `coin`),
                }),
                (0, b.jsx)(T, {
                  active: d,
                  left: `50%`,
                  top: `86%`,
                  children: x(i, `push`),
                }),
                (0, b.jsx)(T, {
                  active: l,
                  left: `28.3%`,
                  top: `9%`,
                  children: x(i, `push`),
                }),
                (0, b.jsx)(T, {
                  active: u,
                  left: `71.7%`,
                  top: `9%`,
                  children: x(i, `coin`),
                }),
                (0, b.jsx)(T, {
                  fill: `transparent`,
                  left: `28.3%`,
                  top: `56%`,
                  children: S(i, `locked`),
                }),
                (0, b.jsx)(T, {
                  fill: `transparent`,
                  left: `71.7%`,
                  top: `56%`,
                  children: S(i, `unlocked`),
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `flex h-14 w-full max-w-[460px] flex-col items-center justify-center gap-1 text-xs`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `flex min-h-4 flex-wrap items-center justify-center gap-x-2 text-center`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `text-token-text-secondary font-semibold`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.finiteStateMachine.inputTrace`,
                        defaultMessage: `Input trace`,
                      }),
                    }),
                    a.omittedCount > 0
                      ? (0, b.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: (0, b.jsx)(t, {
                            id: `learningBlock.finiteStateMachine.earlierInputs`,
                            defaultMessage: `+{count} earlier`,
                            values: { count: a.omittedCount },
                          }),
                        })
                      : null,
                  ],
                }),
                a.history.length === 0
                  ? (0, b.jsx)(`div`, {
                      className: `text-token-text-tertiary flex h-8 items-start justify-center pt-0.5`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.finiteStateMachine.noInputs`,
                        defaultMessage: `No inputs yet`,
                      }),
                    })
                  : (0, b.jsx)(`ol`, {
                      className:
                        a.history.length <= 6
                          ? `flex h-8 w-full flex-wrap items-start justify-center gap-x-1 gap-y-0.5`
                          : `grid h-8 w-full grid-cols-6 content-start gap-x-1 gap-y-0.5`,
                      children: a.history.map((e, t) =>
                        (0, b.jsxs)(
                          `li`,
                          {
                            className: `flex min-w-0 items-center justify-center gap-0.5`,
                            children: [
                              t > 0 || a.omittedCount > 0
                                ? (0, b.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: `text-token-text-tertiary`,
                                    children: `›`,
                                  })
                                : null,
                              (0, b.jsx)(`span`, {
                                className: `min-w-0 rounded-full px-1.5 py-0.5 text-center ${t === a.history.length - 1 ? `bg-[var(--learning-block-accent-surface)] font-semibold` : `text-token-text-secondary`}`,
                                children: x(i, e),
                              }),
                            ],
                          },
                          `${e}-${a.processedCount - a.history.length + t}`,
                        ),
                      ),
                    }),
              ],
            }),
          ],
        });
      }),
      (O = ({ setValues: e }) => {
        "use forget";
        let n = r(),
          i = (t) => {
            e((e) => _(e, t), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED);
          };
        return (0, b.jsx)(c, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.finiteStateMachine.controlsDescription`,
            defaultMessage: `Apply Coin or Push to the current state, or reset the machine to the Locked start state.`,
          }),
          children: (0, b.jsxs)(p, {
            columns: 2,
            children: [
              (0, b.jsx)(h, {
                "aria-label": n.formatMessage({
                  id: `learningBlock.finiteStateMachine.applyCoinAria`,
                  defaultMessage: `Apply Coin to the current state`,
                }),
                onClick: () => i(`coin`),
                children: (0, b.jsx)(t, {
                  id: `learningBlock.finiteStateMachine.coin`,
                  defaultMessage: `Coin`,
                }),
              }),
              (0, b.jsx)(h, {
                "aria-label": n.formatMessage({
                  id: `learningBlock.finiteStateMachine.applyPushAria`,
                  defaultMessage: `Apply Push to the current state`,
                }),
                onClick: () => i(`push`),
                children: (0, b.jsx)(t, {
                  id: `learningBlock.finiteStateMachine.push`,
                  defaultMessage: `Push`,
                }),
              }),
              (0, b.jsx)(h, {
                "aria-label": n.formatMessage({
                  id: `learningBlock.finiteStateMachine.resetAria`,
                  defaultMessage: `Reset to the Locked start state and clear the input trace`,
                }),
                onClick: () => {
                  e(v(), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED);
                },
                children: (0, b.jsx)(t, {
                  id: `learningBlock.finiteStateMachine.reset`,
                  defaultMessage: `Reset machine`,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
k();
export {
  O as FiniteStateMachineControls,
  D as FiniteStateMachineVisualization,
};
//# sourceMappingURL=visualization-aee066bb0344.js.map
