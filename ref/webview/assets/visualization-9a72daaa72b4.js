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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      (g = i()),
      n(),
      c(),
      f(),
      m(),
      (_ = a()),
      (v = (e) =>
        Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--learning-block-color-secondary)`),
      (x = `var(--learning-block-color-companion)`),
      (S = `var(--learning-block-accent, var(--learning-block-color-primary))`),
      (C = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (w = ({ count: e }) =>
        (0, _.jsx)(`span`, {
          className: `mt-0.5 flex items-center justify-center gap-0.5`,
          "aria-hidden": !0,
          children: Array.from({ length: e }, (e, t) =>
            (0, _.jsx)(
              `span`,
              {
                className: `h-1.5 w-1.5 rounded-full`,
                style: { backgroundColor: y },
              },
              t,
            ),
          ),
        })),
      (T = ({
        children: e,
        className: t = ``,
        focused: n = !1,
        opacity: r = 1,
        style: i,
      }) =>
        (0, _.jsx)(`div`, {
          className: `absolute text-center text-xs ${n ? `font-semibold` : ``} ${t}`,
          style: { opacity: r, ...i },
          children: (0, _.jsx)(`div`, {
            className: `inline-flex max-w-full flex-col items-center rounded px-1`,
            style: { backgroundColor: C },
            children: e,
          }),
        })),
      (E = ({ children: e, color: t, focused: n, opacity: r }) =>
        (0, _.jsx)(`div`, {
          className: `max-w-full rounded-full px-2 text-center text-xs leading-4 font-semibold`,
          style: {
            color: t,
            backgroundColor: n ? `var(--learning-block-accent-surface)` : C,
            opacity: r,
          },
          children: e,
        })),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          a = v(e.phase);
        return (0, _.jsx)(u, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.calvinCycle.controlsDescription`,
            defaultMessage: `Choose a Calvin-cycle phase to emphasize its connected carbon path and energy inputs.`,
          }),
          children: (0, _.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.calvinCycle.phaseSelector`,
                  defaultMessage: `Calvin-cycle phase`,
                }),
                min: 0,
                max: 3,
                step: 1,
                value: a,
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.calvinCycle.overview`,
                      defaultMessage: `Overview`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.calvinCycle.fixation`,
                      defaultMessage: `Carbon fixation`,
                    }),
                  },
                  {
                    value: 2,
                    label: i.formatMessage({
                      id: `learningBlock.calvinCycle.reduction`,
                      defaultMessage: `Reduction`,
                    }),
                  },
                  {
                    value: 3,
                    label: i.formatMessage({
                      id: `learningBlock.calvinCycle.regeneration`,
                      defaultMessage: `RuBP regeneration`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, g.startTransition)(() => {
                    n(
                      { phase: v(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (O = (e) => {
        switch (e) {
          case 1:
            return (0, _.jsx)(t, {
              id: `learningBlock.calvinCycle.caption.fixation`,
              defaultMessage: `Rubisco fixes 3 CO₂ to 3 RuBP, forming 6 3-PGA; all 18 carbons are conserved`,
            });
          case 2:
            return (0, _.jsx)(t, {
              id: `learningBlock.calvinCycle.caption.reduction`,
              defaultMessage: `Reduction uses 6 ATP and 6 NADPH to form 6 G3P; 1 exits and 5 remain`,
            });
          case 3:
            return (0, _.jsx)(t, {
              id: `learningBlock.calvinCycle.caption.regeneration`,
              defaultMessage: `Five G3P retain 15 carbons; 3 ATP regenerate the 3 five-carbon RuBP acceptors`,
            });
          default:
            return (0, _.jsx)(t, {
              id: `learningBlock.calvinCycle.caption.overview`,
              defaultMessage: `Three turns use 3 CO₂, 9 ATP, and 6 NADPH to export 1 G3P and regenerate RuBP`,
            });
        }
      }),
      (k = ({ values: e }) =>
        (0, _.jsx)(d, {
          children: (0, _.jsx)(l, { children: O(v(e.phase)) }),
        })),
      (A = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = v(e.phase),
          o = a === 0,
          s = o || a === 1,
          c = o || a === 2,
          l = o || a === 3,
          u = (e) => (e ? 1 : 0.56),
          d = (e) => (e ? 1 : 0.72),
          f = (() => {
            switch (a) {
              case 1:
                return i.formatMessage({
                  id: `learningBlock.calvinCycle.visualizationAria.fixation`,
                  defaultMessage: `Carbon fixation is emphasized. Rubisco combines three carbon dioxide with three five-carbon RuBP to form six three-carbon 3-PGA, conserving eighteen carbons. The reduction, G3P split, and regeneration paths remain visible.`,
                });
              case 2:
                return i.formatMessage({
                  id: `learningBlock.calvinCycle.visualizationAria.reduction`,
                  defaultMessage: `Reduction is emphasized. Six ATP and six NADPH convert six 3-PGA into six G3P. One G3P exits as the net product and five G3P remain for regeneration. The complete cycle remains visible.`,
                });
              case 3:
                return i.formatMessage({
                  id: `learningBlock.calvinCycle.visualizationAria.regeneration`,
                  defaultMessage: `RuBP regeneration is emphasized. Five G3P retain fifteen carbons, and three ATP regenerate three five-carbon RuBP acceptors so carbon fixation can continue. The complete cycle remains visible.`,
                });
              default:
                return i.formatMessage({
                  id: `learningBlock.calvinCycle.visualizationAria.overview`,
                  defaultMessage: `Calvin-cycle overview. Three carbon dioxide and three five-carbon RuBP form six three-carbon 3-PGA at Rubisco. Reduction uses six ATP and six NADPH to form six G3P; one exits and five regenerate RuBP using three ATP. The net cost per exported G3P is three carbon dioxide, nine ATP, and six NADPH.`,
                });
            }
          })();
        return n === `thumbnail`
          ? (0, _.jsxs)(`div`, {
              className: `text-token-text-primary relative h-full w-full`,
              role: `img`,
              "aria-label": f,
              "data-calvin-cycle-phase": a,
              children: [
                (0, _.jsxs)(`svg`, {
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 100 100`,
                  preserveAspectRatio: `xMidYMid meet`,
                  "aria-hidden": !0,
                  children: [
                    (0, _.jsx)(h, {
                      variant: `roundedArrowAccent`,
                      path: `M 22 42 C 29 22, 63 20, 77 38`,
                      endTangent: {
                        from: { x: 70, y: 30 },
                        to: { x: 77, y: 38 },
                      },
                      color: b,
                      strokeWidth: s ? 6 : 4.5,
                      opacity: u(s),
                    }),
                    (0, _.jsx)(h, {
                      variant: `roundedArrowAccent`,
                      path: `M 80 46 C 84 63, 74 75, 60 77`,
                      endTangent: {
                        from: { x: 68, y: 75 },
                        to: { x: 60, y: 77 },
                      },
                      color: x,
                      strokeWidth: c ? 6 : 4.5,
                      opacity: u(c),
                    }),
                    (0, _.jsx)(h, {
                      variant: `roundedArrowAccent`,
                      path: `M 54 78 C 34 79, 20 66, 20 48`,
                      endTangent: {
                        from: { x: 20, y: 58 },
                        to: { x: 20, y: 48 },
                      },
                      color: y,
                      strokeWidth: l ? 6 : 4.5,
                      opacity: u(l),
                    }),
                    (0, _.jsx)(h, {
                      variant: `roundedArrowAccent`,
                      path: `M 48 13 C 50 17, 53 20, 56 23`,
                      endTangent: {
                        from: { x: 53, y: 20 },
                        to: { x: 56, y: 23 },
                      },
                      color: b,
                      strokeWidth: 2.5,
                      opacity: u(s),
                    }),
                    (0, _.jsx)(h, {
                      variant: `roundedArrowAccent`,
                      path: `M 58 78 L 58 93`,
                      endTangent: {
                        from: { x: 58, y: 87 },
                        to: { x: 58, y: 93 },
                      },
                      color: S,
                      strokeWidth: 3,
                      opacity: u(c),
                    }),
                    [42, 48, 54].map((e) =>
                      (0, _.jsx)(
                        `circle`,
                        { cx: e, cy: 16, r: 2.5, fill: b },
                        e,
                      ),
                    ),
                    [28, 34, 40, 46, 52].map((e) =>
                      (0, _.jsx)(`circle`, { cx: e, cy: 73, r: 2, fill: y }, e),
                    ),
                    (0, _.jsx)(`circle`, { cx: 58, cy: 88, r: 3, fill: S }),
                  ],
                }),
                (0, _.jsx)(`span`, {
                  className: `absolute top-0 left-1/2 -translate-x-1/2 text-lg leading-none font-semibold`,
                  children: `CO₂`,
                }),
                (0, _.jsx)(`span`, {
                  className: `absolute bottom-0 left-[55%] rounded px-1 text-lg leading-none font-semibold`,
                  style: { color: S, backgroundColor: C },
                  children: `G3P`,
                }),
              ],
            })
          : (0, _.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex h-[300px] w-full min-w-0 items-center justify-center px-6 pb-6 sm:h-[340px]`,
              role: `img`,
              "aria-label": f,
              "data-calvin-cycle-phase": a,
              children: (0, _.jsxs)(`div`, {
                className: `relative h-full w-full max-w-[700px]`,
                children: [
                  (0, _.jsxs)(`svg`, {
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 720 300`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": !0,
                    children: [
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 166 103 C 232 37, 464 35, 553 102`,
                        endTangent: {
                          from: { x: 517, y: 75 },
                          to: { x: 553, y: 102 },
                        },
                        color: b,
                        strokeWidth: s ? 10 : 7,
                        opacity: u(s),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 568 121 C 610 185, 553 242, 441 249`,
                        endTangent: {
                          from: { x: 483, y: 246 },
                          to: { x: 441, y: 249 },
                        },
                        color: x,
                        strokeWidth: c ? 10 : 7,
                        opacity: u(c),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 408 250 C 295 257, 159 213, 152 124`,
                        endTangent: {
                          from: { x: 154, y: 163 },
                          to: { x: 152, y: 124 },
                        },
                        color: y,
                        strokeWidth: l ? 10 : 7,
                        opacity: u(l),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 356 24 C 372 37, 392 48, 410 58`,
                        endTangent: {
                          from: { x: 394, y: 49 },
                          to: { x: 410, y: 58 },
                        },
                        color: b,
                        strokeWidth: s ? 4 : 3,
                        opacity: u(s),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 667 191 C 644 195, 617 194, 594 188`,
                        endTangent: {
                          from: { x: 617, y: 194 },
                          to: { x: 594, y: 188 },
                        },
                        color: S,
                        strokeWidth: c ? 4 : 3,
                        opacity: u(c),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 50 202 C 80 204, 111 205, 140 205`,
                        endTangent: {
                          from: { x: 110, y: 205 },
                          to: { x: 140, y: 205 },
                        },
                        color: S,
                        strokeWidth: l ? 4 : 3,
                        opacity: u(l),
                      }),
                      (0, _.jsx)(h, {
                        variant: `roundedArrowAccent`,
                        path: `M 437 252 C 439 267, 439 279, 438 291`,
                        endTangent: {
                          from: { x: 439, y: 281 },
                          to: { x: 438, y: 291 },
                        },
                        color: S,
                        strokeWidth: c ? 5 : 4,
                        opacity: u(c),
                      }),
                    ],
                  }),
                  (0, _.jsx)(T, {
                    style: { top: 0, left: `24%`, width: `52%` },
                    focused: a === 1,
                    opacity: d(s),
                    children: (0, _.jsx)(t, {
                      id: `learningBlock.calvinCycle.co2`,
                      defaultMessage: `3 CO₂ · 3 C`,
                    }),
                  }),
                  (0, _.jsx)(T, {
                    style: { top: `13%`, left: `33%`, width: `34%` },
                    focused: a === 1,
                    opacity: d(s),
                    children: (0, _.jsx)(`span`, {
                      style: { color: b },
                      children: (0, _.jsx)(t, {
                        id: `learningBlock.calvinCycle.rubisco`,
                        defaultMessage: `Rubisco`,
                      }),
                    }),
                  }),
                  o
                    ? (0, _.jsxs)(`div`, {
                        className: `absolute flex items-center justify-center gap-1 rounded-full px-2 text-xs leading-4 font-semibold sm:hidden`,
                        style: {
                          top: `30%`,
                          right: `28%`,
                          left: `28%`,
                          backgroundColor: C,
                        },
                        children: [
                          (0, _.jsx)(`span`, {
                            style: { color: b },
                            children: `1`,
                          }),
                          (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: `→`,
                          }),
                          (0, _.jsx)(`span`, {
                            style: { color: x },
                            children: `2`,
                          }),
                          (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: `→`,
                          }),
                          (0, _.jsx)(`span`, {
                            style: { color: y },
                            children: `3`,
                          }),
                        ],
                      })
                    : null,
                  (0, _.jsxs)(`div`, {
                    className: o
                      ? `absolute hidden flex-col items-center sm:flex`
                      : `absolute flex flex-col items-center`,
                    style: {
                      top: o ? `24%` : `30%`,
                      right: `15%`,
                      left: `15%`,
                    },
                    children: [
                      o || a === 1
                        ? (0, _.jsx)(E, {
                            color: b,
                            focused: a === 1,
                            opacity: d(s),
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.phaseOne`,
                              defaultMessage: `1 · Fixation`,
                            }),
                          })
                        : null,
                      o || a === 2
                        ? (0, _.jsx)(E, {
                            color: x,
                            focused: a === 2,
                            opacity: d(c),
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.phaseTwo`,
                              defaultMessage: `2 · Reduction`,
                            }),
                          })
                        : null,
                      o || a === 3
                        ? (0, _.jsx)(E, {
                            color: y,
                            focused: a === 3,
                            opacity: d(l),
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.phaseThree`,
                              defaultMessage: `3 · Regeneration`,
                            }),
                          })
                        : null,
                    ],
                  }),
                  (0, _.jsxs)(T, {
                    style: { top: `17%`, left: 0, width: `40%` },
                    focused: a === 1 || a === 3,
                    opacity: d(s || l),
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.calvinCycle.rubp`,
                          defaultMessage: `3 RuBP · 15 C`,
                        }),
                      }),
                      (0, _.jsx)(w, { count: 5 }),
                    ],
                  }),
                  (0, _.jsxs)(T, {
                    style: { top: `17%`, right: 0, width: `40%` },
                    focused: a === 1 || a === 2,
                    opacity: d(s || c),
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.calvinCycle.pga`,
                          defaultMessage: `6 3-PGA · 18 C`,
                        }),
                      }),
                      (0, _.jsx)(w, { count: 3 }),
                    ],
                  }),
                  (0, _.jsxs)(T, {
                    style: { top: `70%`, left: `8%`, width: `39%` },
                    focused: a === 3,
                    opacity: d(l),
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.calvinCycle.fiveG3p`,
                          defaultMessage: `5 G3P · 15 C`,
                        }),
                      }),
                      (0, _.jsx)(w, { count: 3 }),
                    ],
                  }),
                  (0, _.jsxs)(T, {
                    style: { top: `70%`, right: `8%`, width: `39%` },
                    focused: a === 2,
                    opacity: d(c),
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.calvinCycle.sixG3p`,
                          defaultMessage: `6 G3P · 18 C`,
                        }),
                      }),
                      (0, _.jsx)(w, { count: 3 }),
                    ],
                  }),
                  c
                    ? (0, _.jsxs)(T, {
                        className: `whitespace-nowrap`,
                        style: { top: `39%`, right: 0, width: `46%` },
                        focused: a === 2,
                        opacity: d(c),
                        children: [
                          (0, _.jsx)(`span`, {
                            style: { color: S },
                            className: `font-semibold`,
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.reductionEnergy`,
                              defaultMessage: `6 ATP + 6 NADPH`,
                            }),
                          }),
                          (0, _.jsx)(`div`, {
                            className: `text-token-text-secondary hidden sm:block`,
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.reductionReturns`,
                              defaultMessage: `→ 6 ADP + 6 NADP⁺`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  l
                    ? (0, _.jsxs)(T, {
                        style: { top: `43%`, left: 0, width: `31%` },
                        focused: a === 3,
                        opacity: d(l),
                        children: [
                          (0, _.jsx)(`span`, {
                            style: { color: S },
                            className: `font-semibold`,
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.regenerationEnergy`,
                              defaultMessage: `3 ATP`,
                            }),
                          }),
                          (0, _.jsx)(`div`, {
                            className: `text-token-text-secondary`,
                            children: (0, _.jsx)(t, {
                              id: `learningBlock.calvinCycle.regenerationReturns`,
                              defaultMessage: `→ 3 ADP`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, _.jsx)(T, {
                    style: { bottom: 0, left: `19%`, width: `62%` },
                    focused: a === 2,
                    opacity: d(c),
                    children: (0, _.jsx)(`span`, {
                      className: `rounded-full px-2 py-0.5 font-semibold`,
                      style: {
                        color: S,
                        backgroundColor: `var(--learning-block-accent-surface)`,
                      },
                      children: (0, _.jsx)(t, {
                        id: `learningBlock.calvinCycle.netG3p`,
                        defaultMessage: `1 G3P · 3 C net`,
                      }),
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
j();
export {
  k as CalvinCycleCaption,
  D as CalvinCycleControls,
  A as CalvinCycleVisualization,
};
//# sourceMappingURL=visualization-9a72daaa72b4.js.map
