import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  o as v,
  u as y,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
var S, C;
function w() {
  return (w = e(() => {
    ((S = {
      glyceraldehyde: {
        groups: [`OH`, `CHO`, `CH₂OH`, `H`],
        tieBreak: `OH > CHO [O,O,H] > CH₂OH [O,H,H] > H`,
        lowest: `away`,
        apparent: `clockwise`,
        configuration: `R`,
        mirrorConfiguration: `S`,
      },
      "lactic acid": {
        groups: [`OH`, `CO₂H`, `CH₃`, `H`],
        tieBreak: `OH > CO₂H [O,O,O] > CH₃ [H,H,H] > H`,
        lowest: `toward`,
        apparent: `clockwise`,
        configuration: `S`,
        mirrorConfiguration: `R`,
      },
    }),
      (C = (e) => {
        let t =
            e.initial_example === `lactic acid`
              ? `lactic acid`
              : `glyceraldehyde`,
          n = Number.isFinite(e.step) ? e.step : 0;
        return {
          example: t,
          step: Math.min(3, Math.max(0, Math.round(n))),
          ...S[t],
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      y(),
      b(),
      h(),
      w(),
      (T = i()),
      (E = (e, t) =>
        t === `glyceraldehyde`
          ? e.formatMessage({
              id: `learningBlock.chiralityRS.example.glyceraldehyde`,
              defaultMessage: `Glyceraldehyde`,
            })
          : e.formatMessage({
              id: `learningBlock.chiralityRS.example.lacticAcid`,
              defaultMessage: `Lactic acid`,
            })),
      (D = (e, t) =>
        t === `glyceraldehyde`
          ? e.formatMessage({
              id: `learningBlock.chiralityRS.example.glyceraldehydeShort`,
              defaultMessage: `Glycerald.`,
            })
          : E(e, t)),
      (O = (e, t) =>
        t === `clockwise`
          ? e.formatMessage({
              id: `learningBlock.chiralityRS.direction.clockwise`,
              defaultMessage: `clockwise`,
            })
          : e.formatMessage({
              id: `learningBlock.chiralityRS.direction.counterclockwise`,
              defaultMessage: `counterclockwise`,
            })),
      (k = (e, t) =>
        t === `away`
          ? e.formatMessage({
              id: `learningBlock.chiralityRS.orientation.away`,
              defaultMessage: `away on a dashed bond`,
            })
          : e.formatMessage({
              id: `learningBlock.chiralityRS.orientation.toward`,
              defaultMessage: `toward you on a solid wedge`,
            })),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.chiralityRS.step.rank`,
              defaultMessage: `Rank substituents`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.chiralityRS.step.orient`,
              defaultMessage: `Orient priority 4`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.chiralityRS.step.trace`,
              defaultMessage: `Trace 1 to 2 to 3`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.chiralityRS.step.mirror`,
              defaultMessage: `Compare mirror image`,
            });
        }
      }),
      (j = ({ active: e, compact: t, group: n, priority: r, x: i, y: a }) =>
        (0, T.jsxs)(v, {
          "aria-hidden": !0,
          bodyHeight: t ? 18 : 20,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold`,
          fill: e
            ? `var(--learning-block-accent-surface)`
            : `var(--bg-primary)`,
          paddingX: t ? 3 : 6,
          radius: 10,
          stroke: e ? `var(--learning-block-accent)` : `var(--border-light)`,
          strokeWidth: 1,
          style: { left: `${(i / 280) * 100}%`, top: `${(a / 214) * 100}%` },
          ..._,
          children: [
            (0, T.jsx)(`span`, {
              className: `me-1`,
              style: {
                color: e
                  ? `var(--learning-block-accent)`
                  : `var(--text-secondary)`,
              },
              children: r,
            }),
            (0, T.jsx)(`span`, {
              className: `text-token-text-primary`,
              children: n,
            }),
          ],
        })),
      (M = ({ compact: e, mirror: t = !1, state: n }) => {
        let r = { x: 140, y: 99 },
          i = e ? 76 : 83,
          a = t
            ? [
                { x: 140, y: 17 },
                { x: 140 - i, y: 144 },
                { x: 140 + i, y: 144 },
                { x: 140, y: 184 },
              ]
            : [
                { x: 140, y: 17 },
                { x: 140 + i, y: 144 },
                { x: 140 - i, y: 144 },
                { x: 140, y: 184 },
              ],
          o = n.step >= 1,
          s = n.step >= 2,
          c = t
            ? `M 121 48 C 69 57, 43 100, 58 138 C 74 180, 106 207, 140 208 C 176 207, 205 184, 220 160`
            : `M 159 48 C 211 57, 237 100, 222 138 C 206 180, 174 207, 140 208 C 104 207, 75 184, 60 160`,
          l = t
            ? { from: { x: 208, y: 178 }, to: { x: 220, y: 160 } }
            : { from: { x: 72, y: 178 }, to: { x: 60, y: 160 } },
          u = s
            ? `var(--learning-block-color-companion)`
            : o
              ? `var(--learning-block-color-primary)`
              : `var(--text-tertiary)`;
        return (0, T.jsxs)(`div`, {
          className: `relative mx-auto w-full max-w-[260px]`,
          style: { aspectRatio: `280 / 214` },
          children: [
            (0, T.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 280 214`,
              children: [
                (0, T.jsx)(g, {
                  color: `var(--text-secondary)`,
                  from: r,
                  strokeWidth: 2.6,
                  to: { x: a[0].x, y: a[0].y + 16 },
                  variant: `solidNeutral`,
                }),
                (0, T.jsx)(g, {
                  color: `var(--text-secondary)`,
                  from: r,
                  strokeWidth: 2.6,
                  to: { x: a[1].x + (a[1].x < r.x ? 22 : -22), y: a[1].y - 7 },
                  variant: `solidNeutral`,
                }),
                (0, T.jsx)(g, {
                  color: `var(--text-secondary)`,
                  from: r,
                  strokeWidth: 2.6,
                  to: { x: a[2].x + (a[2].x < r.x ? 22 : -22), y: a[2].y - 7 },
                  variant: `solidNeutral`,
                }),
                n.lowest === `toward`
                  ? (0, T.jsx)(`path`, {
                      d: `M ${r.x} ${r.y + 4} L 129 162 L 151 162 Z`,
                      fill: u,
                      opacity: o ? 0.9 : 0.68,
                    })
                  : (0, T.jsx)(g, {
                      color: u,
                      dashArray: `2 5`,
                      from: { x: r.x, y: r.y + 6 },
                      opacity: o ? 1 : 0.75,
                      strokeWidth: 2.4,
                      to: { x: 140, y: 164 },
                      variant: `guideDashed`,
                    }),
                s
                  ? (0, T.jsx)(x, {
                      color: `var(--learning-block-accent)`,
                      endTangent: l,
                      path: c,
                      strokeWidth: 2.4,
                      variant: `roundedArrowAccent`,
                    })
                  : null,
              ],
            }),
            (0, T.jsx)(v, {
              "aria-hidden": !0,
              bodyHeight: 26,
              bodyWidth: 32,
              className: `pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2`,
              contentClassName: `text-token-text-primary text-xs font-semibold`,
              fill: `var(--bg-primary)`,
              paddingX: 0,
              radius: 13,
              stroke: `var(--border-light)`,
              strokeWidth: 1,
              style: { top: `${(r.y / 214) * 100}%` },
              ..._,
              children: `C*`,
            }),
            n.groups.map((r, i) =>
              (0, T.jsx)(
                j,
                {
                  active:
                    n.step === 0 ||
                    (n.step === 1 && i === 3) ||
                    (n.step >= 2 && i < 3),
                  compact: e,
                  group: r,
                  priority: i + 1,
                  x: a[i].x,
                  y: a[i].y,
                },
                `${t ? `mirror` : `main`}-${r}`,
              ),
            ),
          ],
        });
      }),
      (N = ({ state: e }) =>
        (0, T.jsx)(`div`, {
          className: `relative mx-auto size-16`,
          children: (0, T.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `absolute inset-0 size-full`,
            viewBox: `0 0 64 64`,
            children: [
              [17, 47].map((t) =>
                (0, T.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, T.jsx)(g, {
                        color: `var(--text-secondary)`,
                        from: { x: t, y: 27 },
                        strokeWidth: 1.7,
                        to: { x: t, y: 12 },
                        variant: `solidNeutral`,
                      }),
                      (0, T.jsx)(g, {
                        color: `var(--text-secondary)`,
                        from: { x: t, y: 27 },
                        strokeWidth: 1.7,
                        to: { x: t + 11, y: 36 },
                        variant: `solidNeutral`,
                      }),
                      (0, T.jsx)(g, {
                        color: `var(--text-secondary)`,
                        from: { x: t, y: 27 },
                        strokeWidth: 1.7,
                        to: { x: t - 11, y: 36 },
                        variant: `solidNeutral`,
                      }),
                      e.lowest === `toward`
                        ? (0, T.jsx)(`path`, {
                            d: `M ${t} 29 L ${t - 3.5} 47 L ${t + 3.5} 47 Z`,
                            fill: `var(--learning-block-color-companion)`,
                          })
                        : (0, T.jsx)(g, {
                            color: `var(--learning-block-color-companion)`,
                            dashArray: `1.5 2.5`,
                            from: { x: t, y: 30 },
                            opacity: 1,
                            strokeWidth: 1.7,
                            to: { x: t, y: 47 },
                            variant: `guideDashed`,
                          }),
                      (0, T.jsx)(`circle`, {
                        cx: t,
                        cy: 27,
                        fill: `var(--bg-primary)`,
                        r: 4,
                        stroke: `var(--border-light)`,
                        strokeWidth: 1,
                      }),
                    ],
                  },
                  t,
                ),
              ),
              (0, T.jsx)(x, {
                color: `var(--learning-block-accent)`,
                endTangent: { from: { x: 11, y: 48 }, to: { x: 6, y: 42 } },
                path: `M 22 14 C 33 17, 36 28, 30 38 C 24 49, 12 50, 6 42`,
                strokeWidth: 1.7,
                variant: `roundedArrowAccent`,
              }),
              (0, T.jsx)(x, {
                color: `var(--learning-block-accent)`,
                endTangent: { from: { x: 53, y: 48 }, to: { x: 58, y: 42 } },
                path: `M 42 14 C 31 17, 28 28, 34 38 C 40 49, 52 50, 58 42`,
                strokeWidth: 1.7,
                variant: `roundedArrowAccent`,
              }),
            ],
          }),
        })),
      (P = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = C(e),
          o = n === `thumbnail`,
          s = a.step === 3 && !o,
          c = O(i, a.apparent),
          l = i.formatMessage(
            {
              id: `learningBlock.chiralityRS.aria`,
              defaultMessage: `{example}: priorities are 1 {one}, 2 {two}, 3 {three}, and 4 {four}. Priority 4 points {orientation}. The apparent 1-to-2-to-3 direction is {direction}, giving {configuration}; the mirror image is {mirror}.`,
            },
            {
              configuration: a.configuration,
              direction: c,
              example: E(i, a.example),
              four: a.groups[3],
              mirror: a.mirrorConfiguration,
              one: a.groups[0],
              orientation: k(i, a.lowest),
              three: a.groups[2],
              two: a.groups[1],
            },
          );
        return o
          ? (0, T.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              role: `img`,
              children: (0, T.jsx)(N, { state: a }),
            })
          : (0, T.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary flex h-[268px] w-full min-w-0 items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, T.jsxs)(`div`, {
                className: `w-full min-w-0`,
                children: [
                  s
                    ? (0, T.jsxs)(`div`, {
                        className: `flex min-w-0 items-center justify-center gap-2 sm:gap-4`,
                        children: [
                          (0, T.jsxs)(`section`, {
                            className: `min-w-0 flex-1`,
                            children: [
                              (0, T.jsx)(M, { compact: !0, state: a }),
                              (0, T.jsx)(`div`, {
                                className: `text-center text-lg font-semibold`,
                                style: {
                                  color: `var(--learning-block-color-primary)`,
                                },
                                children: a.configuration,
                              }),
                            ],
                          }),
                          (0, T.jsx)(`div`, {
                            className: `h-32 w-px shrink-0 border-s border-dashed border-[var(--border-light)]`,
                          }),
                          (0, T.jsxs)(`section`, {
                            className: `min-w-0 flex-1`,
                            children: [
                              (0, T.jsx)(M, {
                                compact: !0,
                                mirror: !0,
                                state: a,
                              }),
                              (0, T.jsx)(`div`, {
                                className: `text-center text-lg font-semibold`,
                                style: {
                                  color: `var(--learning-block-color-primary)`,
                                },
                                children: a.mirrorConfiguration,
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, T.jsx)(M, { compact: !1, state: a }),
                  a.step === 0
                    ? (0, T.jsx)(`div`, {
                        className: `text-token-text-secondary mt-2 text-center text-xs font-semibold`,
                        children: a.tieBreak,
                      })
                    : null,
                  a.step === 2
                    ? (0, T.jsx)(`div`, {
                        className: `mt-2 text-center text-xs font-semibold`,
                        style: { color: `var(--learning-block-accent)` },
                        children:
                          a.lowest === `away`
                            ? (0, T.jsx)(t, {
                                id: `learningBlock.chiralityRS.traceAwayCue`,
                                defaultMessage: `{direction} · 4 away → {configuration}`,
                                values: {
                                  configuration: a.configuration,
                                  direction: c,
                                },
                              })
                            : (0, T.jsx)(t, {
                                id: `learningBlock.chiralityRS.traceTowardCue`,
                                defaultMessage: `{direction} · 4 toward → invert → {configuration}`,
                                values: {
                                  configuration: a.configuration,
                                  direction: c,
                                },
                              }),
                      })
                    : null,
                ],
              }),
            });
      }),
      (F = ({ values: e, setValues: n }) => {
        let i = r(),
          o = C(e),
          s = f([
            {
              value: 0,
              label: D(i, `glyceraldehyde`),
              ariaLabel: E(i, `glyceraldehyde`),
            },
            {
              value: 1,
              label: E(i, `lactic acid`),
              ariaLabel: E(i, `lactic acid`),
            },
          ]);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.chiralityRS.controlsDescription`,
            defaultMessage: `Choose a stereochemistry example, then move through ranking, orienting priority 4, tracing priorities 1 to 3, and comparing the mirror image.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.chiralityRS.exampleSelector`,
                  defaultMessage: `Choose a stereochemistry example`,
                }),
                ariaValueText: E(i, o.example),
                max: 1,
                min: 0,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      initial_example:
                        e === 1 ? `lactic acid` : `glyceraldehyde`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                optionLabelFormat: `text`,
                options: s,
                step: 1,
                value: +(o.example === `lactic acid`),
                variable: ``,
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.chiralityRS.stepSelector`,
                  defaultMessage: `R or S assignment step`,
                }),
                ariaValueText: A(i, o.step),
                max: 3,
                min: 0,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, step: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: o.step,
                variable: ``,
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = r(),
          n = C(e),
          i = A(t, n.step),
          a;
        return (
          (a =
            n.step === 0
              ? t.formatMessage({
                  id: `learningBlock.chiralityRS.caption.rank`,
                  defaultMessage: `Brackets list atoms on each tied carbon; a double bond counts O twice.`,
                })
              : n.step === 1
                ? n.lowest === `away`
                  ? t.formatMessage({
                      id: `learningBlock.chiralityRS.caption.away`,
                      defaultMessage: `The dashed H bond points away, so read priorities 1 to 3 directly.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.chiralityRS.caption.toward`,
                      defaultMessage: `The solid H wedge points toward you, so reverse the apparent direction.`,
                    })
                : n.step === 2
                  ? n.lowest === `away`
                    ? t.formatMessage(
                        {
                          id: `learningBlock.chiralityRS.caption.traceAway`,
                          defaultMessage: `Clockwise with H away gives {configuration}.`,
                        },
                        { configuration: n.configuration },
                      )
                    : t.formatMessage(
                        {
                          id: `learningBlock.chiralityRS.caption.traceToward`,
                          defaultMessage: `Clockwise with H toward must be inverted, giving {configuration}.`,
                        },
                        { configuration: n.configuration },
                      )
                  : t.formatMessage(
                      {
                        id: `learningBlock.chiralityRS.caption.mirror`,
                        defaultMessage: `Reflection keeps all four priorities but reverses the configuration: {left} and {right}.`,
                      },
                      { left: n.configuration, right: n.mirrorConfiguration },
                    )),
          (0, T.jsxs)(u, {
            reserveLines: 3,
            children: [
              (0, T.jsx)(c, { content: i, variant: `title` }),
              (0, T.jsx)(c, { content: a }),
            ],
          })
        );
      }));
  }))();
}
L();
export { I as Caption, F as Controls, P as Visualization };
//# sourceMappingURL=visualization-26ae525d25ab.js.map
