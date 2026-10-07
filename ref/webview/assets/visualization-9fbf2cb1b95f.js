import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y;
function b() {
  return (b = e(() => {
    ((v = (e) =>
      Number.isFinite(e) ? Math.max(0, Math.min(6, Math.round(e))) : 0),
      (y = (e) => {
        let t = v(e.stage),
          n = Math.min(t, 2),
          r = t >= 6 ? 4 : t >= 5 ? 2 : 0;
        return {
          stage: t,
          invested: n,
          produced: r,
          netAtp: r - n,
          nadh: t >= 4 ? 2 : 0,
          split: t >= 3,
          pyruvate: t >= 6 ? 2 : 0,
        };
      }));
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      i(),
      n(),
      c(),
      f(),
      h(),
      g(),
      b(),
      (x = a()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--text-secondary)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = (e, t) => ({ left: e, top: t, transform: `translate(-50%, -50%)` })),
      (O = ({ carbons: e, active: n, left: r, top: i }) =>
        (0, x.jsx)(`span`, {
          "aria-hidden": `true`,
          className: t(
            `absolute grid grid-cols-3 gap-0.5 rounded-full border p-1 transition-colors`,
            n ? `opacity-100` : `opacity-80`,
          ),
          style: {
            ...D(r, i),
            borderColor: n ? S : T,
            backgroundColor: n ? `var(--learning-block-accent-surface)` : E,
          },
          children: Array.from({ length: e }, (e, t) =>
            (0, x.jsx)(
              `span`,
              {
                className: `h-1.5 w-1.5 rounded-full`,
                style: { backgroundColor: n ? S : T },
              },
              t,
            ),
          ),
        })),
      (k = ({ path: e, from: t, to: n, complete: r, active: i }) =>
        (0, x.jsx)(_, {
          path: e,
          endTangent: { from: t, to: n },
          variant: `roundedArrowAccent`,
          color: i ? C : r ? S : T,
          strokeWidth: i ? 4 : 3,
          opacity: i ? 1 : r ? 0.92 : 0.66,
        })),
      (A = ({ active: e, complete: n, left: r, top: i, tone: a }) => {
        let o = a === `nadh` ? w : a === `investment` ? C : S;
        return (0, x.jsx)(`span`, {
          "aria-hidden": `true`,
          className: t(
            `absolute h-3 w-3 border-2 transition-colors`,
            a === `nadh`
              ? `rounded-full`
              : a === `investment`
                ? `rotate-45 rounded-sm`
                : `rounded-sm`,
          ),
          style: {
            ...D(r, i),
            borderColor: e || n ? o : T,
            backgroundColor: e || n ? o : E,
            opacity: e ? 1 : n ? 0.9 : 0.78,
          },
        });
      }),
      (j = ({ children: e, color: t, left: n, top: r, pointerSide: i }) =>
        (0, x.jsx)(m, {
          "aria-hidden": `true`,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: t },
          fill: E,
          stroke: t,
          strokeWidth: 1,
          pointerSide: i,
          bodyHeight: 22,
          paddingX: 8,
          style: { left: n, top: r },
          children: e,
        })),
      (M = (e) => [
        e.formatMessage({
          id: `learning-block.glycolysis.stage.glucose`,
          defaultMessage: `Glucose`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.first-investment`,
          defaultMessage: `First ATP invested`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.second-investment`,
          defaultMessage: `Second ATP invested`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.split`,
          defaultMessage: `Carbon split`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.nadh`,
          defaultMessage: `NADH produced`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.first-payoff`,
          defaultMessage: `First ATP payoff`,
        }),
        e.formatMessage({
          id: `learning-block.glycolysis.stage.second-payoff`,
          defaultMessage: `Second ATP payoff and pyruvate`,
        }),
      ]),
      (N = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = y(e),
          a = M(n),
          o = i.stage,
          s = t === `thumbnail`,
          c = i.split
            ? n.formatMessage({
                id: `learning-block.glycolysis.aria.split-intermediate`,
                defaultMessage: `the six-carbon intermediate has split into two three-carbon paths`,
              })
            : n.formatMessage({
                id: `learning-block.glycolysis.aria.unsplit-intermediate`,
                defaultMessage: `one six-carbon molecule is still on the single path`,
              }),
          l = n.formatMessage(
            {
              id: `learning-block.glycolysis.aria`,
              defaultMessage: `Glycolysis at {stage}: {substrate}. ATP invested {invested}, ATP produced {produced}, net ATP {net}, NADH {nadh}, pyruvate {pyruvate}.`,
            },
            {
              stage: a[o],
              substrate: c,
              invested: i.invested,
              produced: i.produced,
              net: i.netAtp,
              nadh: i.nadh,
              pyruvate: i.pyruvate,
            },
          );
        if (s)
          return (0, x.jsx)(`div`, {
            role: `img`,
            "aria-label": l,
            className: `flex h-full w-full items-center justify-center`,
            children: (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 100 76`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, x.jsx)(k, {
                  path: `M 23 38 L 48 38`,
                  from: { x: 42, y: 38 },
                  to: { x: 48, y: 38 },
                  active: o > 0 && o < 3,
                  complete: o >= 1,
                }),
                (0, x.jsx)(k, {
                  path: `M 48 38 C 58 38 56 20 68 20 L 77 20`,
                  from: { x: 71, y: 20 },
                  to: { x: 77, y: 20 },
                  active: o === 3,
                  complete: o >= 3,
                }),
                (0, x.jsx)(k, {
                  path: `M 48 38 C 58 38 56 56 68 56 L 77 56`,
                  from: { x: 71, y: 56 },
                  to: { x: 77, y: 56 },
                  active: o === 3,
                  complete: o >= 3,
                }),
                [0, 1, 2, 3, 4, 5].map((e) =>
                  (0, x.jsx)(
                    `circle`,
                    {
                      cx: 8 + (e % 2) * 6,
                      cy: 31 + Math.floor(e / 2) * 7,
                      r: 2.3,
                      fill: o === 0 ? S : T,
                    },
                    `glucose-${e}`,
                  ),
                ),
                [20, 56].map((e) =>
                  [0, 1, 2].map((t) =>
                    (0, x.jsx)(
                      `circle`,
                      { cx: 83 + t * 6, cy: e, r: 2.3, fill: o >= 3 ? S : T },
                      `branch-${e}-${t}`,
                    ),
                  ),
                ),
              ],
            }),
          });
        let u = [`8%`, `25%`, `40%`, `50%`, `64%`, `79%`, `93%`],
          d = n.formatMessage({
            id: `learning-block.glycolysis.event.investment`,
            defaultMessage: `2 ATP invested`,
          }),
          f =
            o === 4
              ? n.formatMessage({
                  id: `learning-block.glycolysis.event.nadh`,
                  defaultMessage: `NAD⁺ → NADH`,
                })
              : o >= 5
                ? n.formatMessage({
                    id: `learning-block.glycolysis.event.atp`,
                    defaultMessage: `ADP → ATP`,
                  })
                : n.formatMessage({
                    id: `learning-block.glycolysis.event.payoff`,
                    defaultMessage: `NADH + 2 ATP`,
                  }),
          p = o === 4 ? w : o >= 5 ? S : T,
          m = o === 4 ? `57%` : o === 5 ? `72%` : o === 6 ? `82%` : `76%`;
        return (0, x.jsx)(`div`, {
          role: `img`,
          "aria-label": l,
          "data-learning-block-wide-width": `44rem`,
          "data-glycolysis-visualization": !0,
          className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
          style: { height: 272 },
          children: (0, x.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full max-w-[720px] flex-col`,
            children: [
              (0, x.jsxs)(`div`, {
                className: `text-token-text-secondary flex items-center justify-between gap-3 text-xs font-semibold`,
                children: [
                  (0, x.jsx)(`span`, {
                    children: n.formatMessage({
                      id: `learning-block.glycolysis.investment`,
                      defaultMessage: `ATP investment`,
                    }),
                  }),
                  (0, x.jsx)(`span`, {
                    children: n.formatMessage({
                      id: `learning-block.glycolysis.payoff`,
                      defaultMessage: `Payoff ×2`,
                    }),
                  }),
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `relative min-h-0 w-full flex-1`,
                children: [
                  (0, x.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 600 152`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, x.jsx)(k, {
                        path: `M 56 76 L 150 76`,
                        from: { x: 135, y: 76 },
                        to: { x: 150, y: 76 },
                        active: o === 1,
                        complete: o >= 1,
                      }),
                      (0, x.jsx)(k, {
                        path: `M 150 76 L 240 76`,
                        from: { x: 225, y: 76 },
                        to: { x: 240, y: 76 },
                        active: o === 2,
                        complete: o >= 2,
                      }),
                      (0, x.jsx)(k, {
                        path: `M 240 76 C 267 76 262 38 300 38`,
                        from: { x: 285, y: 38 },
                        to: { x: 300, y: 38 },
                        active: o === 3,
                        complete: o >= 3,
                      }),
                      (0, x.jsx)(k, {
                        path: `M 240 76 C 267 76 262 114 300 114`,
                        from: { x: 285, y: 114 },
                        to: { x: 300, y: 114 },
                        active: o === 3,
                        complete: o >= 3,
                      }),
                      [38, 114].map((e) =>
                        (0, x.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, x.jsx)(k, {
                                path: `M 300 ${e} L 384 ${e}`,
                                from: { x: 369, y: e },
                                to: { x: 384, y: e },
                                active: o === 4,
                                complete: o >= 4,
                              }),
                              (0, x.jsx)(k, {
                                path: `M 384 ${e} L 474 ${e}`,
                                from: { x: 459, y: e },
                                to: { x: 474, y: e },
                                active: o === 5,
                                complete: o >= 5,
                              }),
                              (0, x.jsx)(k, {
                                path: `M 474 ${e} L 558 ${e}`,
                                from: { x: 543, y: e },
                                to: { x: 558, y: e },
                                active: o === 6,
                                complete: o >= 6,
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                  (0, x.jsx)(A, {
                    tone: `investment`,
                    left: `18%`,
                    top: `50%`,
                    active: o === 1,
                    complete: o > 1,
                  }),
                  (0, x.jsx)(A, {
                    tone: `investment`,
                    left: `33%`,
                    top: `50%`,
                    active: o === 2,
                    complete: o > 2,
                  }),
                  [25, 75].map((e) =>
                    (0, x.jsxs)(
                      `span`,
                      {
                        children: [
                          (0, x.jsx)(A, {
                            tone: `nadh`,
                            left: `57%`,
                            top: `${e}%`,
                            active: o === 4,
                            complete: o > 4,
                          }),
                          (0, x.jsx)(A, {
                            tone: `payoff`,
                            left: `72%`,
                            top: `${e}%`,
                            active: o === 5,
                            complete: o > 5,
                          }),
                          (0, x.jsx)(A, {
                            tone: `payoff`,
                            left: `87%`,
                            top: `${e}%`,
                            active: o === 6,
                            complete: !1,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                  (0, x.jsx)(j, {
                    color: o > 0 ? C : T,
                    left: `27%`,
                    top: `81%`,
                    pointerSide: `top`,
                    children: d,
                  }),
                  (0, x.jsx)(j, {
                    color: p,
                    left: m,
                    top: `7%`,
                    pointerSide: `bottom`,
                    children: f,
                  }),
                  (0, x.jsx)(j, {
                    color: p,
                    left: m,
                    top: `93%`,
                    pointerSide: `top`,
                    children: f,
                  }),
                  o > 0
                    ? (0, x.jsx)(O, {
                        carbons: 6,
                        active: !1,
                        left: `8%`,
                        top: `50%`,
                      })
                    : null,
                  o < 6
                    ? (0, x.jsxs)(x.Fragment, {
                        children: [
                          (0, x.jsx)(O, {
                            carbons: 3,
                            active: !1,
                            left: `93%`,
                            top: `25%`,
                          }),
                          (0, x.jsx)(O, {
                            carbons: 3,
                            active: !1,
                            left: `93%`,
                            top: `75%`,
                          }),
                        ],
                      })
                    : null,
                  o < 3
                    ? (0, x.jsx)(O, {
                        carbons: 6,
                        active: !0,
                        left: u[o] ?? `8%`,
                        top: `50%`,
                      })
                    : (0, x.jsxs)(x.Fragment, {
                        children: [
                          (0, x.jsx)(O, {
                            carbons: 3,
                            active: !0,
                            left: u[o] ?? `50%`,
                            top: `25%`,
                          }),
                          (0, x.jsx)(O, {
                            carbons: 3,
                            active: !0,
                            left: u[o] ?? `50%`,
                            top: `75%`,
                          }),
                        ],
                      }),
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `flex items-end justify-between gap-3 text-xs font-semibold`,
                children: [
                  (0, x.jsx)(`span`, {
                    style: { color: o === 0 ? S : T },
                    children: n.formatMessage({
                      id: `learning-block.glycolysis.glucose-six`,
                      defaultMessage: `Glucose · 6C`,
                    }),
                  }),
                  (0, x.jsx)(`span`, {
                    className: `text-right`,
                    style: { color: o === 6 ? S : T },
                    children: n.formatMessage({
                      id: `learning-block.glycolysis.pyruvate-three`,
                      defaultMessage: `2 pyruvate · 3C`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = r(),
          { stage: n } = y(e),
          i =
            n === 6
              ? t.formatMessage({
                  id: `learning-block.glycolysis.caption.final-title`,
                  defaultMessage: `Pyruvate and ATP payoff`,
                })
              : M(t)[n],
          a = [
            t.formatMessage({
              id: `learning-block.glycolysis.caption.glucose`,
              defaultMessage: `One 6C glucose enters glycolysis in the cytosol.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.first-investment`,
              defaultMessage: `ATP phosphorylates the 6C sugar; running ATP: −1.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.second-investment`,
              defaultMessage: `Second ATP invested; running ATP: −2.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.split`,
              defaultMessage: `One 6C intermediate splits into two 3C paths.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.nadh`,
              defaultMessage: `Two 3C intermediates reduce NAD⁺: 2 NADH, no ATP.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.first-payoff`,
              defaultMessage: `Phosphate transfer to ADP makes 2 ATP.`,
            }),
            t.formatMessage({
              id: `learning-block.glycolysis.caption.second-payoff`,
              defaultMessage: `4 ATP made − 2 invested = 2 net ATP; 2 NADH; 2 pyruvate.`,
            }),
          ][n];
        return (0, x.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(l, { variant: `title`, children: i }),
            (0, x.jsx)(l, { children: a }),
          ],
        });
      }),
      (F = ({ values: e, setValues: t }) => {
        let n = r(),
          { stage: i } = y(e),
          a = M(n);
        return (0, x.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learning-block.glycolysis.control.instructions`,
            defaultMessage: `Move through the seven glycolysis stages.`,
          }),
          children: (0, x.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 6,
                step: 1,
                value: i,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage({
                  id: `learning-block.glycolysis.control`,
                  defaultMessage: `Glycolysis stage`,
                }),
                ariaValueText: a[i],
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, stage: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
I();
export {
  P as GlycolysisCaption,
  F as GlycolysisControls,
  N as GlycolysisVisualization,
};
//# sourceMappingURL=visualization-9fbf2cb1b95f.js.map
