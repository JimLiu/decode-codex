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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { n as b, t as x } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
} from "./model-5a5542c48ccf.js";
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-adrenal-v1@3x-1cbfa06c9d9a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-brain-pituitary-v1@3x-308cb03b85df.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    j =
      `` +
      new URL(
        `image-icon-thyroid-v1@3x-1b90ab071126.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var N;
function P() {
  return (P = e(() => {
    (O(),
      A(),
      M(),
      (N = {
        adrenal: { colorMode: `semantic`, source: D },
        brainPituitary: { colorMode: `semantic`, source: k },
        thyroid: { colorMode: `semantic`, source: j },
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      (F = i()),
      n(),
      c(),
      f(),
      m(),
      b(),
      v(),
      g(),
      P(),
      T(),
      (I = a()),
      (L = p([
        { value: 0, label: `Low` },
        { value: 1, label: `Normal` },
        { value: 2, label: `High` },
      ])),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--learning-block-accent)`),
      (V = `var(--learning-block-accent-surface)`),
      (H = ({ color: e, level: t }) =>
        (0, I.jsx)(`span`, {
          className: `inline-flex items-center gap-1`,
          "aria-hidden": `true`,
          children: [1, 2, 3].map((n) =>
            (0, I.jsx)(
              `span`,
              {
                className: `block h-1.5 w-1.5 rounded-full transition-opacity duration-200`,
                style: { backgroundColor: e, opacity: n <= t ? 1 : 0.2 },
              },
              n,
            ),
          ),
        })),
      (U = ({ title: e, detail: t, level: n, color: r, top: i, icon: a }) =>
        (0, I.jsxs)(`div`, {
          className: `absolute flex items-center justify-between gap-2 rounded-xl px-3 py-1`,
          style: {
            top: i,
            left: `30%`,
            width: `70%`,
            height: 58,
            backgroundColor: V,
          },
          children: [
            a
              ? (0, I.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-10 w-10 shrink-0`,
                  viewBox: `0 0 40 40`,
                  children: (0, I.jsx)(x, { asset: a, x: 2, y: 2, size: 36 }),
                })
              : null,
            (0, I.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [
                (0, I.jsx)(`div`, {
                  className: `text-token-text-primary text-xs leading-tight font-semibold`,
                  children: e,
                }),
                (0, I.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs leading-tight`,
                  children: t,
                }),
              ],
            }),
            (0, I.jsx)(H, { color: r, level: n }),
          ],
        })),
      (W = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = E(e),
          o = n === `thumbnail`,
          s =
            a.upstreamDirection === `up`
              ? `↑`
              : a.upstreamDirection === `down`
                ? `↓`
                : `↔`,
          c =
            a.feedbackDirection === `weak`
              ? i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.feedback.weak`,
                  defaultMessage: `weak feedback`,
                })
              : a.feedbackDirection === `strong`
                ? i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.feedback.strong`,
                    defaultMessage: `strong feedback`,
                  })
                : i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.feedback.normal`,
                    defaultMessage: `normal feedback`,
                  }),
          l =
            a.upstreamDirection === `up`
              ? i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.drive.increased`,
                  defaultMessage: `increased drive`,
                })
              : a.upstreamDirection === `down`
                ? i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.drive.decreased`,
                    defaultMessage: `decreased drive`,
                  })
                : i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.drive.normal`,
                    defaultMessage: `normal drive`,
                  }),
          u =
            a.hormoneState === `low`
              ? i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.state.low`,
                  defaultMessage: `low`,
                })
              : a.hormoneState === `high`
                ? i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.state.high`,
                    defaultMessage: `high`,
                  })
                : i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.state.normal`,
                    defaultMessage: `normal`,
                  }),
          d = i.formatMessage(
            {
              id: `learningBlock.endocrineFeedbackAxis.visualization.aria`,
              defaultMessage: `{axis} negative-feedback axis. The hypothalamus releases {releasing}, which stimulates the anterior pituitary to release {tropic}; {tropic} stimulates the {gland} to release {finalHormone}. {finalHormone} is {hormoneState}, so it applies {feedback} to both upstream levels, which show {drive}.`,
            },
            {
              axis:
                a.axis === `thyroid`
                  ? i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.axis.thyroid`,
                      defaultMessage: `Thyroid`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.axis.adrenal`,
                      defaultMessage: `Adrenal`,
                    }),
              releasing: a.releasingHormone,
              tropic: a.tropicHormone,
              gland:
                a.axis === `thyroid`
                  ? i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.gland.thyroid.aria`,
                      defaultMessage: `thyroid gland`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.gland.adrenal.aria`,
                      defaultMessage: `adrenal cortex`,
                    }),
              finalHormone: a.finalHormone,
              hormoneState: u,
              feedback: c,
              drive: l,
            },
          );
        if (o)
          return (0, I.jsx)(`div`, {
            "aria-label": d,
            role: `img`,
            className: `flex h-full w-full items-center justify-center`,
            style: { height: 76 },
            children: (0, I.jsxs)(`svg`, {
              "aria-hidden": `true`,
              height: 72,
              viewBox: `0 0 78 72`,
              width: 78,
              children: [
                (0, I.jsx)(`rect`, {
                  fill: V,
                  height: 11,
                  rx: 5.5,
                  width: 42,
                  x: 24,
                  y: 3,
                }),
                (0, I.jsx)(`rect`, {
                  fill: V,
                  height: 11,
                  rx: 5.5,
                  width: 42,
                  x: 24,
                  y: 29,
                }),
                (0, I.jsx)(`rect`, {
                  fill: V,
                  height: 11,
                  rx: 5.5,
                  width: 42,
                  x: 24,
                  y: 55,
                }),
                (0, I.jsx)(_, {
                  color: R,
                  from: { x: 45, y: 15 },
                  to: { x: 45, y: 28 },
                  opacity: 0.52 + a.upstreamLevel * 0.16,
                  strokeWidth: 1.4 + a.upstreamLevel * 0.45,
                  variant: `roundedArrowAccent`,
                }),
                (0, I.jsx)(_, {
                  color: R,
                  from: { x: 45, y: 41 },
                  to: { x: 45, y: 54 },
                  opacity: 0.52 + a.upstreamLevel * 0.16,
                  strokeWidth: 1.4 + a.upstreamLevel * 0.45,
                  variant: `roundedArrowAccent`,
                }),
                (0, I.jsx)(y, {
                  color: B,
                  opacity: 0.38 + a.feedbackLevel * 0.2,
                  path: `M 27 66 L 13 66 L 13 8 L 23 8`,
                  strokeWidth: 1.35 + a.feedbackLevel * 0.5,
                  variant: `solidAccent`,
                }),
                (0, I.jsx)(y, {
                  color: B,
                  opacity: 0.38 + a.feedbackLevel * 0.2,
                  path: `M 13 34 L 23 34`,
                  strokeWidth: 1.35 + a.feedbackLevel * 0.5,
                  variant: `solidAccent`,
                }),
                (0, I.jsx)(_, {
                  color: B,
                  from: { x: 23, y: 3 },
                  to: { x: 23, y: 13 },
                  opacity: 0.38 + a.feedbackLevel * 0.2,
                  strokeWidth: 1.35 + a.feedbackLevel * 0.5,
                  variant: `solidAccent`,
                }),
                (0, I.jsx)(_, {
                  color: B,
                  from: { x: 23, y: 29 },
                  to: { x: 23, y: 39 },
                  opacity: 0.38 + a.feedbackLevel * 0.2,
                  strokeWidth: 1.35 + a.feedbackLevel * 0.5,
                  variant: `solidAccent`,
                }),
              ],
            }),
          });
        let f = 1.25 + a.upstreamLevel * 0.8,
          p = 1.1 + a.feedbackLevel * 0.9,
          m = 0.36 + a.feedbackLevel * 0.2;
        return (0, I.jsx)(`div`, {
          "aria-label": d,
          role: `img`,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
          style: { height: 302 },
          children: (0, I.jsxs)(`div`, {
            className: `relative h-full w-full`,
            style: { maxWidth: 720 },
            children: [
              (0, I.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                preserveAspectRatio: `none`,
                viewBox: `0 0 640 278`,
                children: [
                  (0, I.jsx)(_, {
                    color: R,
                    from: { x: 416, y: 58 },
                    to: { x: 416, y: 93 },
                    opacity: 0.52 + a.upstreamLevel * 0.16,
                    strokeWidth: f,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, I.jsx)(_, {
                    color: R,
                    from: { x: 416, y: 152 },
                    to: { x: 416, y: 187 },
                    opacity: 0.52 + a.upstreamLevel * 0.16,
                    strokeWidth: f,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, I.jsx)(_, {
                    color: z,
                    from: { x: 416, y: 246 },
                    to: { x: 416, y: 260 },
                    opacity: m,
                    strokeWidth: p,
                    variant: `roundedArrowAccent`,
                  }),
                  (0, I.jsx)(y, {
                    color: B,
                    opacity: m,
                    path: `M 416 260 L 32 260 L 32 29 L 184 29`,
                    strokeWidth: p,
                    variant: `solidAccent`,
                  }),
                  (0, I.jsx)(y, {
                    color: B,
                    opacity: m,
                    path: `M 32 123 L 184 123`,
                    strokeWidth: p,
                    variant: `solidAccent`,
                  }),
                  (0, I.jsx)(_, {
                    color: B,
                    from: { x: 184, y: 21 },
                    to: { x: 184, y: 37 },
                    opacity: m,
                    strokeWidth: p,
                    variant: `solidAccent`,
                  }),
                  (0, I.jsx)(_, {
                    color: B,
                    from: { x: 184, y: 115 },
                    to: { x: 184, y: 131 },
                    opacity: m,
                    strokeWidth: p,
                    variant: `solidAccent`,
                  }),
                ],
              }),
              (0, I.jsx)(U, {
                color: R,
                detail: `${s} ${l}`,
                icon: N.brainPituitary,
                level: a.upstreamLevel,
                title: i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.node.hypothalamus`,
                  defaultMessage: `Hypothalamus`,
                }),
                top: 0,
              }),
              (0, I.jsx)(U, {
                color: R,
                detail: `${s} ${l}`,
                icon: N.brainPituitary,
                level: a.upstreamLevel,
                title: i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.node.pituitary`,
                  defaultMessage: `Anterior pituitary`,
                }),
                top: 94,
              }),
              (0, I.jsx)(U, {
                color: z,
                icon: a.axis === `thyroid` ? N.thyroid : N.adrenal,
                detail: i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.node.target`,
                  defaultMessage: `target gland`,
                }),
                level: a.feedbackLevel,
                title:
                  a.axis === `thyroid`
                    ? i.formatMessage({
                        id: `learningBlock.endocrineFeedbackAxis.gland.thyroid`,
                        defaultMessage: `Thyroid gland`,
                      })
                    : i.formatMessage({
                        id: `learningBlock.endocrineFeedbackAxis.gland.adrenal`,
                        defaultMessage: `Adrenal cortex`,
                      }),
                top: 188,
              }),
              (0, I.jsxs)(`div`, {
                className: `absolute flex flex-wrap items-center gap-x-1 text-xs leading-tight`,
                style: { top: 63, left: `68%`, width: `32%` },
                children: [
                  (0, I.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: R },
                    children: a.releasingHormone,
                  }),
                  (0, I.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: (0, I.jsx)(t, {
                      id: `learningBlock.endocrineFeedbackAxis.label.releasing`,
                      defaultMessage: `releasing`,
                    }),
                  }),
                ],
              }),
              (0, I.jsxs)(`div`, {
                className: `absolute flex flex-wrap items-center gap-x-1 text-xs leading-tight`,
                style: { top: 157, left: `68%`, width: `32%` },
                children: [
                  (0, I.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: R },
                    children: a.tropicHormone,
                  }),
                  (0, I.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: (0, I.jsx)(t, {
                      id: `learningBlock.endocrineFeedbackAxis.label.tropic`,
                      defaultMessage: `tropic`,
                    }),
                  }),
                ],
              }),
              (0, I.jsx)(`span`, {
                className: `absolute text-xs font-semibold`,
                style: { top: 66, left: `61%`, color: R },
                children: `+`,
              }),
              (0, I.jsx)(`span`, {
                className: `absolute text-xs font-semibold`,
                style: { top: 160, left: `61%`, color: R },
                children: `+`,
              }),
              (0, I.jsx)(`div`, {
                className: `absolute text-center text-xs leading-tight font-semibold`,
                style: { top: 155, left: `8%`, width: `20%`, color: B },
                children: (0, I.jsx)(`span`, {
                  className: `leading-tight`,
                  children: c,
                }),
              }),
              (0, I.jsx)(`span`, {
                className: `absolute text-xs font-semibold`,
                style: { top: 18, left: `26%`, color: B },
                children: `−`,
              }),
              (0, I.jsx)(`span`, {
                className: `absolute text-xs font-semibold`,
                style: { top: 112, left: `26%`, color: B },
                children: `−`,
              }),
              (0, I.jsxs)(`div`, {
                className: `absolute flex flex-wrap items-center justify-center gap-x-1 text-center text-xs leading-tight`,
                style: { top: 263, left: `8%`, width: `92%` },
                children: [
                  (0, I.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: z },
                    children: a.finalHormone,
                  }),
                  (0, I.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: (0, I.jsx)(t, {
                      id: `learningBlock.endocrineFeedbackAxis.label.final`,
                      defaultMessage: `to body tissues`,
                    }),
                  }),
                  (0, I.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: B },
                    children: u,
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          a = E(e),
          s = L.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? i.formatMessage({
                    id: `learningBlock.endocrineFeedbackAxis.control.low`,
                    defaultMessage: `Low`,
                  })
                : e.value === 2
                  ? i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.control.high`,
                      defaultMessage: `High`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.endocrineFeedbackAxis.control.normal`,
                      defaultMessage: `Normal`,
                    }),
          }));
        return (0, I.jsx)(u, {
          screenReaderContent: (0, I.jsx)(t, {
            id: `learningBlock.endocrineFeedbackAxis.controls.description`,
            defaultMessage: `Set the peripheral-hormone state and observe the inverse change in hypothalamic and pituitary drive.`,
          }),
          children: (0, I.jsx)(h, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.endocrineFeedbackAxis.controls.aria`,
                  defaultMessage: `Peripheral-hormone state`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: S(a.hormoneState),
                options: s,
                onChange: (e) => {
                  (0, F.startTransition)(() => {
                    n(
                      { axis: a.axis, hormoneState: C(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i =
            n.hormoneState === `low`
              ? t.formatMessage(
                  {
                    id: `learningBlock.endocrineFeedbackAxis.caption.low`,
                    defaultMessage: `Low {finalHormone} weakens inhibition, so {releasing} and {tropic} rise`,
                  },
                  {
                    finalHormone: n.finalHormone,
                    releasing: n.releasingHormone,
                    tropic: n.tropicHormone,
                  },
                )
              : n.hormoneState === `high`
                ? t.formatMessage(
                    {
                      id: `learningBlock.endocrineFeedbackAxis.caption.high`,
                      defaultMessage: `High {finalHormone} strengthens inhibition, so {releasing} and {tropic} fall`,
                    },
                    {
                      finalHormone: n.finalHormone,
                      releasing: n.releasingHormone,
                      tropic: n.tropicHormone,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.endocrineFeedbackAxis.caption.normal`,
                      defaultMessage: `Normal {finalHormone} keeps feedback steady; {releasing} and {tropic} balance`,
                    },
                    {
                      finalHormone: n.finalHormone,
                      releasing: n.releasingHormone,
                      tropic: n.tropicHormone,
                    },
                  );
        return (0, I.jsx)(d, {
          reserveLines: 2,
          children: (0, I.jsx)(l, { children: i }),
        });
      }));
  }))();
}
q();
export { K as Caption, G as Controls, W as Visualization };
//# sourceMappingURL=visualization-d0bd4cd8108b.js.map
