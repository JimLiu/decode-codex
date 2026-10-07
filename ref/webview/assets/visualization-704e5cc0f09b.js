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
import { n as m, t as h } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./learning-block-image-icon-22e99e57012f.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-leaf-tip-v1@3x-fb19225146c8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-movable-sun-v1@3x-5f94cfb8489d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-rooted-soil-v1@3x-1c979b9420eb.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (x(),
      C(),
      T(),
      (E = {
        leafTip: { colorMode: `semantic`, source: b },
        rootedSoil: { colorMode: `semantic`, source: w },
        sun: { colorMode: `semantic`, source: S },
      }));
  }))();
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = `_lightHandle_1cm4p_2`), (k = { lightHandle: O }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      f(),
      h(),
      v(),
      g(),
      D(),
      A(),
      (M = a()),
      (N = (e) => (Number.isFinite(e) ? (e < -0.5 ? -1 : +(e > 0.5)) : -1)),
      (P = (e) =>
        Number.isFinite(e) ? Math.max(0, Math.min(3, Math.round(e))) : 3),
      (F = (e) => ({ lightDirection: N(e.lightDirection), stage: P(e.stage) })),
      (I = (e, t, n) => N(((e - t) / n - 0.5) * 3)),
      (L = (e, t, n) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.phototropism.stage.initial`,
              defaultMessage: `Initial illumination`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.phototropism.stage.auxin`,
              defaultMessage: `Auxin redistribution`,
            });
          case 2:
            return n === 0
              ? t.formatMessage({
                  id: `learningBlock.phototropism.stage.equalElongation`,
                  defaultMessage: `Equal elongation`,
                })
              : t.formatMessage({
                  id: `learningBlock.phototropism.stage.elongation`,
                  defaultMessage: `Unequal elongation`,
                });
          case 3:
            return n === 0
              ? t.formatMessage({
                  id: `learningBlock.phototropism.stage.straight`,
                  defaultMessage: `Straight shoot`,
                })
              : t.formatMessage({
                  id: `learningBlock.phototropism.stage.curved`,
                  defaultMessage: `Curved shoot`,
                });
        }
      }),
      (R = (e, t) =>
        e === -1
          ? t.formatMessage({
              id: `learningBlock.phototropism.direction.left`,
              defaultMessage: `light from the left`,
            })
          : e === 1
            ? t.formatMessage({
                id: `learningBlock.phototropism.direction.right`,
                defaultMessage: `light from the right`,
              })
            : t.formatMessage({
                id: `learningBlock.phototropism.direction.overhead`,
                defaultMessage: `overhead light`,
              })),
      (z = (e, t, n) => {
        let r =
          t === -1
            ? n.formatMessage({
                id: `learningBlock.phototropism.side.right`,
                defaultMessage: `right`,
              })
            : n.formatMessage({
                id: `learningBlock.phototropism.side.left`,
                defaultMessage: `left`,
              });
        if (t === 0)
          switch (e) {
            case 0:
              return n.formatMessage({
                id: `learningBlock.phototropism.caption.overhead.initial`,
                defaultMessage: `The growing tip receives light evenly from above.`,
              });
            case 1:
              return n.formatMessage({
                id: `learningBlock.phototropism.caption.overhead.auxin`,
                defaultMessage: `Auxin stays balanced on both sides of the shoot.`,
              });
            case 2:
              return n.formatMessage({
                id: `learningBlock.phototropism.caption.overhead.elongation`,
                defaultMessage: `Cells on both sides elongate by the same amount.`,
              });
            case 3:
              return n.formatMessage({
                id: `learningBlock.phototropism.caption.overhead.straight`,
                defaultMessage: `Balanced growth keeps the shoot growing straight up.`,
              });
          }
        switch (e) {
          case 0:
            return n.formatMessage(
              {
                id: `learningBlock.phototropism.caption.side.initial`,
                defaultMessage: `The tip senses side light; the {side} side is shaded.`,
              },
              { side: r },
            );
          case 1:
            return n.formatMessage(
              {
                id: `learningBlock.phototropism.caption.side.auxin`,
                defaultMessage: `More auxin moves down the shaded {side} side.`,
              },
              { side: r },
            );
          case 2:
            return n.formatMessage(
              {
                id: `learningBlock.phototropism.caption.side.elongation`,
                defaultMessage: `Shaded-side cells on the {side} elongate more.`,
              },
              { side: r },
            );
          case 3:
            return n.formatMessage(
              {
                id: `learningBlock.phototropism.caption.side.curved`,
                defaultMessage: `The longer {side} side curves the shoot toward light.`,
              },
              { side: r },
            );
        }
      }),
      (B = ({ presentationMode: e = `standard`, setValues: n, values: i }) => {
        "use forget";
        let a = r(),
          { lightDirection: s, stage: c } = F(i),
          l = e === `thumbnail`,
          u = (0, j.useRef)(null),
          d = (e) =>
            n(
              (t) =>
                N(t.lightDirection) === e
                  ? t
                  : { ...t, lightDirection: e, stage: 0 },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            ),
          f = m({
            elementRef: u,
            disabled: l,
            onDrag: ({ bounds: e, clientX: t }) => d(I(t, e.left, e.width)),
          }),
          p = c === 3 ? s * 68 : 0,
          h = 300 + p,
          g = 300 + s * (l ? 148 : 210),
          v = s === 0 ? (l ? 40 : 24) : 65,
          b = `M 300 226 C 300 185 ${300 + p * 0.16} 142 ${h} 108`,
          x = (e) => p * Math.min(1, (226 - e) / 118) ** 2,
          S = (e) => 300 + x(e) - 36,
          C = (e) => 300 + x(e) + 36,
          w = s === 1,
          T = [115, 130, 146, 162, 179, 197],
          D = [122, 150, 178],
          O = [118, 145, 173],
          A = s === 0 ? [-34, 0, 34] : [-20, 0, 20],
          P = a.formatMessage(
            {
              id: `learningBlock.phototropism.visualDescription`,
              defaultMessage: `{stage}, with {direction}. {result}`,
            },
            { stage: L(c, a, s), direction: R(s, a), result: z(c, s, a) },
          );
        return (0, M.jsxs)(`div`, {
          "aria-label": P,
          "data-learning-block-wide-width": `full`,
          className: l
            ? `text-token-text-primary relative mx-auto h-[260px] w-full max-w-[680px] select-none sm:h-[300px]`
            : `text-token-text-primary mx-auto flex h-[260px] w-full max-w-[720px] flex-col px-5 pb-3 select-none sm:h-[300px] sm:px-8`,
          role: l ? `img` : `group`,
          children: [
            !l &&
              (0, M.jsx)(`span`, {
                className: `text-token-text-secondary mb-2 block min-h-4 max-w-full text-xs font-semibold whitespace-normal`,
                children: (0, M.jsx)(t, {
                  id: `learningBlock.phototropism.dragLight`,
                  defaultMessage: `Drag the light`,
                }),
              }),
            (0, M.jsxs)(`div`, {
              ref: u,
              className: l
                ? `relative h-full w-full`
                : `relative mx-auto min-h-0 w-full max-w-[524px] flex-1 touch-none`,
              onPointerCancel: f.handlePointerEnd,
              onPointerMove: f.handlePointerMove,
              onPointerUp: f.handlePointerEnd,
              children: [
                (0, M.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-0 size-full`,
                  preserveAspectRatio: `xMidYMid meet`,
                  viewBox: l ? `82 8 436 272` : `0 0 600 280`,
                  children: [
                    (0, M.jsx)(_, {
                      color: `var(--text-tertiary)`,
                      dashArray: `4 7`,
                      opacity: 0.6,
                      path: `M 300 224 L 300 64`,
                      strokeWidth: 2,
                      variant: `guideDashed`,
                    }),
                    l &&
                      (0, M.jsx)(`circle`, {
                        cx: g,
                        cy: v,
                        fill: `var(--learning-block-accent-surface)`,
                        r: 26,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: 4,
                      }),
                    A.map((e) => {
                      let t =
                          s === 0
                            ? { x: g + e, y: v + 28 }
                            : { x: g - s * 34, y: v + e },
                        n =
                          s === 0
                            ? { x: h + e * 0.45, y: 62 }
                            : { x: h + s * 48, y: 83 + e * 0.6 };
                      return (0, M.jsx)(
                        _,
                        {
                          endTangent: { from: t, to: n },
                          opacity: 0.95,
                          points: [t, n],
                          strokeWidth: 3,
                          variant: `roundedArrowAccent`,
                        },
                        e,
                      );
                    }),
                    l
                      ? null
                      : (0, M.jsx)(y, {
                          asset: E.rootedSoil,
                          height: 42,
                          width: 104,
                          x: 248,
                          y: 224,
                        }),
                    (0, M.jsx)(_, {
                      color: `var(--learning-block-color-secondary)`,
                      path: b,
                      strokeWidth: 102,
                      variant: `solidNeutral`,
                    }),
                    (0, M.jsx)(_, {
                      color: `var(--learning-block-accent-surface)`,
                      path: b,
                      strokeWidth: 94,
                      variant: `solidNeutral`,
                    }),
                    (0, M.jsx)(_, {
                      color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      opacity: 0.95,
                      path: b,
                      strokeWidth: 2,
                      variant: `solidNeutral`,
                    }),
                    l
                      ? null
                      : (0, M.jsx)(y, {
                          asset: E.leafTip,
                          height: 40,
                          width: 64,
                          x: h - 32,
                          y: 63,
                        }),
                    c >= 2 &&
                      (s === 0
                        ? [143, 173, 203].flatMap((e) => [
                            (0, M.jsx)(
                              _,
                              {
                                color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                points: [
                                  { x: S(e), y: e },
                                  { x: S(e) + 33, y: e },
                                ],
                                strokeWidth: 2,
                                variant: `solidNeutral`,
                              },
                              `el-${e}`,
                            ),
                            (0, M.jsx)(
                              _,
                              {
                                color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                points: [
                                  { x: C(e) - 33, y: e },
                                  { x: C(e), y: e },
                                ],
                                strokeWidth: 2,
                                variant: `solidNeutral`,
                              },
                              `er-${e}`,
                            ),
                          ])
                        : [
                            { isLeft: w, ys: [142, 174, 206] },
                            { isLeft: !w, ys: [138, 160, 182] },
                          ].flatMap(({ isLeft: e, ys: t }) =>
                            t.map((t) => {
                              let n = e ? S(t) : C(t);
                              return (0, M.jsx)(
                                _,
                                {
                                  color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                  points: [
                                    { x: e ? n : n - 33, y: t },
                                    { x: e ? n + 33 : n, y: t },
                                  ],
                                  strokeWidth: 2,
                                  variant: `solidNeutral`,
                                },
                                `${e ? `l` : `r`}-${t}`,
                              );
                            }),
                          )),
                    c >= 1 &&
                      (s === 0 ? O : T).flatMap((e, t) => {
                        let n = w ? S(e) + 7 : C(e) - 7;
                        return s === 0
                          ? [
                              (0, M.jsx)(
                                `circle`,
                                {
                                  cx: S(e) + 7,
                                  cy: e,
                                  fill: `var(--learning-block-color-primary)`,
                                  r: 5,
                                },
                                `al-${e}`,
                              ),
                              (0, M.jsx)(
                                `circle`,
                                {
                                  cx: C(e) - 7,
                                  cy: e,
                                  fill: `var(--learning-block-color-primary)`,
                                  r: 5,
                                },
                                `ar-${e}`,
                              ),
                            ]
                          : [
                              (0, M.jsx)(
                                `circle`,
                                {
                                  cx: n + (t % 2 == 0 ? -4 : 3),
                                  cy: e,
                                  fill: `var(--learning-block-color-primary)`,
                                  r: 5,
                                },
                                `a-${e}`,
                              ),
                              (0, M.jsx)(
                                `circle`,
                                {
                                  cx: n + (t % 2 == 0 ? 7 : -7),
                                  cy: e + 5,
                                  fill: `var(--learning-block-color-primary)`,
                                  r: 4,
                                },
                                `b-${e}`,
                              ),
                            ];
                      }),
                    c >= 1 &&
                      s !== 0 &&
                      D.map((e) =>
                        (0, M.jsx)(
                          `circle`,
                          {
                            cx: w ? C(e) - 7 : S(e) + 7,
                            cy: e,
                            fill: `var(--learning-block-color-primary)`,
                            opacity: 0.38,
                            r: 4,
                          },
                          `light-${e}`,
                        ),
                      ),
                    (0, M.jsx)(_, {
                      color: `var(--learning-block-color-secondary)`,
                      opacity: 0.8,
                      points: [
                        { x: 208, y: 226 },
                        { x: 392, y: 226 },
                      ],
                      strokeWidth: 4,
                      variant: `solidNeutral`,
                    }),
                  ],
                }),
                !l &&
                  (0, M.jsx)(`button`, {
                    "aria-label": a.formatMessage(
                      {
                        id: `learningBlock.phototropism.lightHandle`,
                        defaultMessage: `Move light source, currently {direction}. Use left and right arrow keys.`,
                      },
                      { direction: R(s, a) },
                    ),
                    className: `${k.lightHandle} absolute z-10 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border-2 text-lg font-semibold shadow-sm transition-[left,top] outline-none focus-visible:ring-2 focus-visible:ring-[var(--learning-block-accent)] focus-visible:ring-offset-2 active:cursor-grabbing`,
                    "data-light-direction": s,
                    onKeyDown: (e) => {
                      (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
                        (e.preventDefault(),
                        d(N(s + (e.key === `ArrowLeft` ? -1 : 1))));
                    },
                    onPointerDown: (e) => f.startDrag(`light`, e),
                    style: {
                      borderColor: `var(--learning-block-accent)`,
                      color: `var(--learning-block-accent)`,
                      background: `var(--learning-block-accent-surface)`,
                      left: `${(g / 600) * 100}%`,
                      top: `${(v / 280) * 100}%`,
                    },
                    type: `button`,
                    children: (0, M.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `size-10`,
                      viewBox: `0 0 40 40`,
                      children: (0, M.jsx)(y, { asset: E.sun, size: 40 }),
                    }),
                  }),
                !l &&
                  (0, M.jsxs)(M.Fragment, {
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `text-token-text-secondary absolute max-w-[30%] text-center text-xs font-semibold`,
                        style: { left: `2%`, top: `77%` },
                        children:
                          s === 1 && c >= 2
                            ? (0, M.jsx)(t, {
                                id: `learningBlock.phototropism.shadedLongerLeft`,
                                defaultMessage: `Shaded · longer cells`,
                              })
                            : s === 1
                              ? (0, M.jsx)(t, {
                                  id: `learningBlock.phototropism.shaded`,
                                  defaultMessage: `Shaded side`,
                                })
                              : s === -1
                                ? (0, M.jsx)(t, {
                                    id: `learningBlock.phototropism.lightFacing`,
                                    defaultMessage: `Light-facing side`,
                                  })
                                : (0, M.jsx)(t, {
                                    id: `learningBlock.phototropism.equalGrowthLeft`,
                                    defaultMessage: `Equal growth`,
                                  }),
                      }),
                      (0, M.jsx)(`span`, {
                        className: `text-token-text-secondary absolute max-w-[30%] text-center text-xs font-semibold`,
                        style: { right: `2%`, top: `77%` },
                        children:
                          s === -1 && c >= 2
                            ? (0, M.jsx)(t, {
                                id: `learningBlock.phototropism.shadedLongerRight`,
                                defaultMessage: `Shaded · longer cells`,
                              })
                            : s === -1
                              ? (0, M.jsx)(t, {
                                  id: `learningBlock.phototropism.shadedRight`,
                                  defaultMessage: `Shaded side`,
                                })
                              : s === 1
                                ? (0, M.jsx)(t, {
                                    id: `learningBlock.phototropism.lightFacingRight`,
                                    defaultMessage: `Light-facing side`,
                                  })
                                : (0, M.jsx)(t, {
                                    id: `learningBlock.phototropism.equalGrowthRight`,
                                    defaultMessage: `Equal growth`,
                                  }),
                      }),
                      (0, M.jsx)(`span`, {
                        className: `text-token-text-secondary absolute max-w-[28%] text-center text-xs font-semibold`,
                        style: {
                          left: s === 0 ? `67%` : s === -1 ? `69%` : `5%`,
                          top: `25%`,
                        },
                        children: (0, M.jsx)(t, {
                          id: `learningBlock.phototropism.growingTip`,
                          defaultMessage: `Tip senses light`,
                        }),
                      }),
                      c >= 1 &&
                        (0, M.jsx)(`span`, {
                          className: `absolute max-w-[28%] text-center text-xs font-semibold`,
                          style: {
                            color: `var(--learning-block-color-primary)`,
                            top: `42%`,
                            left: s === 0 || w ? `4%` : `70%`,
                          },
                          children:
                            s === 0
                              ? (0, M.jsx)(t, {
                                  id: `learningBlock.phototropism.auxinBalanced`,
                                  defaultMessage: `Auxin balanced`,
                                })
                              : (0, M.jsx)(t, {
                                  id: `learningBlock.phototropism.moreAuxin`,
                                  defaultMessage: `More auxin`,
                                }),
                        }),
                    ],
                  }),
              ],
            }),
          ],
        });
      }),
      (V = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          { lightDirection: a, stage: s } = F(n);
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.phototropism.controlsDescription`,
            defaultMessage: `Move the response-stage slider to step from initial illumination through auxin redistribution, unequal elongation, and the resulting shoot shape.`,
          }),
          children: (0, M.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.phototropism.stageSelector`,
                  defaultMessage: `Phototropism response stage`,
                }),
                ariaValueText: L(s, i, a),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, stage: P(t) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = r(),
          { lightDirection: n, stage: i } = F(e);
        return (0, M.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, M.jsx)(l, { content: L(i, t, n), variant: `title` }),
            (0, M.jsx)(l, { content: z(i, n, t) }),
          ],
        });
      }));
  }))();
}
U();
export { H as Caption, V as Controls, B as Visualization };
//# sourceMappingURL=visualization-704e5cc0f09b.js.map
