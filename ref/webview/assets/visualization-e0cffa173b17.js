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
import { i as ee, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as te, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as ne, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import { a as y, i as re, n as b, r as x } from "./model-106204ffd60a.js";
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-animal-cell-v1@3x-1a6775f81768.webp?as=url`,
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
        `image-icon-liver-v1@3x-2cb02b750c95.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-pancreas-v1@3x-f6afb5d037a8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (C(),
      T(),
      D(),
      (O = {
        animalCell: { colorMode: `semantic`, source: S },
        liver: { colorMode: `semantic`, source: w },
        pancreas: { colorMode: `semantic`, source: E },
      }));
  }))();
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = `_branchNode_mjbyq_1`),
      (j = `_normalNode_mjbyq_5`),
      (M = { branchNode: A, normalNode: j }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (P = i()),
      n(),
      c(),
      f(),
      m(),
      ne(),
      te(),
      ee(),
      k(),
      re(),
      N(),
      (F = a()),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-secondary)`),
      (R = `var(--learning-block-color-companion)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = `var(--border-heavy)`),
      (V = `var(--text-secondary)`),
      (H = 0.72),
      (U = 0.82),
      (W = (e, t, n) => {
        if (t === `high`)
          switch (n) {
            case 0:
              return {
                title: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.highChange.title`,
                  defaultMessage: `Glucose rises`,
                }),
                sentence: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.highChange.sentence`,
                  defaultMessage: `After a meal, glucose is above the normal range.`,
                }),
              };
            case 1:
              return {
                title: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.insulin.title`,
                  defaultMessage: `Insulin release`,
                }),
                sentence: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.insulin.sentence`,
                  defaultMessage: `Rising glucose makes beta cells release insulin.`,
                }),
              };
            case 2:
              return {
                title: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.insulinTargets.title`,
                  defaultMessage: `Uptake + storage`,
                }),
                sentence: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.insulinTargets.sentence`,
                  defaultMessage: `Insulin increases cell uptake and liver glycogen formation.`,
                }),
              };
            default:
              return {
                title: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.highReturn.title`,
                  defaultMessage: `Glucose falls`,
                }),
                sentence: e.formatMessage({
                  id: `learningBlock.bloodGlucose.stage.highReturn.sentence`,
                  defaultMessage: `As glucose falls, the stimulus for insulin eases.`,
                }),
              };
          }
        switch (n) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.lowChange.title`,
                defaultMessage: `Glucose falls`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.lowChange.sentence`,
                defaultMessage: `Between meals, glucose is below the normal range.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.glucagon.title`,
                defaultMessage: `Glucagon release`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.glucagon.sentence`,
                defaultMessage: `Falling glucose makes alpha cells release glucagon.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.glucagonTargets.title`,
                defaultMessage: `Breakdown + release`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.glucagonTargets.sentence`,
                defaultMessage: `Glucagon breaks down liver glycogen, releasing glucose.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.lowReturn.title`,
                defaultMessage: `Glucose rises`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bloodGlucose.stage.lowReturn.sentence`,
                defaultMessage: `As glucose rises, the stimulus for glucagon eases.`,
              }),
            };
        }
      }),
      (G = (e, t, n) => (e ? (n === t ? 1 : n > t ? U : H) : H)),
      (K = ({ high: e, color: t, x: n = 0, y: r = 0 }) => {
        let i = e
          ? [
              { x: 8, y: 7 },
              { x: 18, y: 6 },
              { x: 28, y: 7 },
              { x: 13, y: 16 },
              { x: 23, y: 16 },
            ]
          : [
              { x: 12, y: 8 },
              { x: 25, y: 15 },
            ];
        return (0, F.jsxs)(`g`, {
          transform: `translate(${n} ${r})`,
          "aria-hidden": `true`,
          children: [
            (0, F.jsx)(`rect`, {
              x: 1,
              y: 1,
              width: 36,
              height: 21,
              rx: 10.5,
              fill: z,
              stroke: t,
              strokeWidth: 1.5,
            }),
            i.map((e) =>
              (0, F.jsx)(
                `circle`,
                { cx: e.x, cy: e.y, r: 2.5, fill: t },
                `${e.x}-${e.y}`,
              ),
            ),
          ],
        });
      }),
      (q = ({ color: e, illustrated: t = !1, x: n = 0, y: r = 0 }) =>
        (0, F.jsx)(`g`, {
          transform: `translate(${n} ${r})`,
          "aria-hidden": `true`,
          children: t
            ? (0, F.jsx)(v, {
                asset: O.pancreas,
                x: 0,
                y: 0,
                width: 42,
                height: 22,
              })
            : (0, F.jsxs)(F.Fragment, {
                children: [
                  (0, F.jsx)(`path`, {
                    d: `M2 11 C6 4 13 7 18 4 C23 1 28 7 33 5 C38 3 41 6 39 11 C37 15 31 13 26 16 C21 19 15 15 10 17 C5 19 0 16 2 11 Z`,
                    fill: z,
                    stroke: e,
                    strokeWidth: 1.7,
                    strokeLinejoin: `round`,
                  }),
                  (0, F.jsx)(`circle`, { cx: 14, cy: 10, r: 1.8, fill: e }),
                  (0, F.jsx)(`circle`, { cx: 24, cy: 10, r: 1.8, fill: e }),
                  (0, F.jsx)(`circle`, { cx: 32, cy: 9, r: 1.8, fill: e }),
                ],
              }),
        })),
      (J = ({
        high: e,
        color: t,
        active: n,
        illustrated: r = !1,
        x: i = 0,
        y: a = 0,
      }) =>
        (0, F.jsxs)(`g`, {
          transform: `translate(${i} ${a})`,
          "aria-hidden": `true`,
          children: [
            r
              ? (0, F.jsx)(v, {
                  asset: e ? O.animalCell : O.liver,
                  x: e ? 8 : 0,
                  y: 0,
                  width: e ? 24 : 35,
                  height: e ? 24 : 21,
                })
              : (0, F.jsx)(`path`, {
                  d: `M2 10 C6 4 16 2 22 6 C27 5 31 8 33 13 C28 13 27 18 19 18 C10 18 4 17 2 13 Z`,
                  fill: z,
                  stroke: t,
                  strokeWidth: 1.6,
                  strokeLinejoin: `round`,
                }),
            e
              ? (0, F.jsx)(F.Fragment, {
                  children: r
                    ? (0, F.jsxs)(F.Fragment, {
                        children: [
                          (0, F.jsx)(`circle`, {
                            cx: 50,
                            cy: 7,
                            r: 2.2,
                            fill: t,
                          }),
                          (0, F.jsx)(`circle`, {
                            cx: 57,
                            cy: 16,
                            r: 2.2,
                            fill: t,
                          }),
                          (0, F.jsx)(g, {
                            from: { x: 45, y: 12 },
                            to: { x: 35, y: 12 },
                            variant: `roundedArrowAccent`,
                            color: t,
                            strokeWidth: n ? 2 : 1.5,
                          }),
                        ],
                      })
                    : (0, F.jsxs)(F.Fragment, {
                        children: [
                          (0, F.jsx)(`circle`, {
                            cx: 51,
                            cy: 7,
                            r: 4.5,
                            fill: z,
                            stroke: t,
                          }),
                          (0, F.jsx)(`circle`, {
                            cx: 57,
                            cy: 16,
                            r: 4.5,
                            fill: z,
                            stroke: t,
                          }),
                          (0, F.jsx)(g, {
                            from: { x: 38, y: 12 },
                            to: { x: 45, y: 12 },
                            variant: `roundedArrowAccent`,
                            color: t,
                            strokeWidth: n ? 2 : 1.5,
                          }),
                          (0, F.jsx)(`circle`, {
                            cx: 16,
                            cy: 11,
                            r: 2.2,
                            fill: t,
                          }),
                        ],
                      }),
                })
              : (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`circle`, { cx: 45, cy: 6, r: 2.2, fill: t }),
                    (0, F.jsx)(`circle`, { cx: 54, cy: 12, r: 2.2, fill: t }),
                    (0, F.jsx)(`circle`, { cx: 44, cy: 18, r: 2.2, fill: t }),
                    (0, F.jsx)(g, {
                      from: { x: 33, y: 12 },
                      to: { x: 40, y: 12 },
                      variant: `roundedArrowAccent`,
                      color: t,
                      strokeWidth: n ? 2 : 1.5,
                    }),
                  ],
                }),
          ],
        })),
      (Y = ({
        className: e,
        label: t,
        active: n,
        selected: r,
        color: i,
        icon: a,
      }) =>
        (0, F.jsxs)(`div`, {
          className: `absolute flex min-w-0 flex-col items-center justify-center rounded-xl border px-1.5 py-0.5 text-center ${e}`,
          style: {
            backgroundColor: z,
            borderColor: n ? i : B,
            borderWidth: n ? 2.5 : 1.5,
          },
          "data-blood-glucose-node-active": n ? `true` : `false`,
          children: [
            (0, F.jsx)(`svg`, {
              viewBox: `0 0 64 24`,
              "aria-hidden": `true`,
              className: `h-6 w-16 shrink-0`,
              children: a,
            }),
            (0, F.jsx)(`span`, {
              dir: `auto`,
              className: `block max-w-full text-xs ${n ? `font-semibold` : ``}`,
              style: { color: n || r ? i : V, overflowWrap: `anywhere` },
              children: t,
            }),
          ],
        })),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e),
          i = W(t, n.initial_condition, n.stageIndex);
        return (0, F.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, F.jsx)(l, { variant: `title`, content: i.title }),
            (0, F.jsx)(l, { content: i.sentence }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          s = i.formatMessage({
            id: `learningBlock.bloodGlucose.controls.condition`,
            defaultMessage: `Glucose state`,
          }),
          c = i.formatMessage({
            id: `learningBlock.bloodGlucose.controls.conditionAria`,
            defaultMessage: `Starting blood glucose`,
          }),
          l = i.formatMessage({
            id: `learningBlock.bloodGlucose.controls.stage`,
            defaultMessage: `Blood glucose feedback stage`,
          }),
          d = (0, P.useMemo)(
            () =>
              p([
                {
                  value: 0,
                  label: i.formatMessage({
                    id: `learningBlock.bloodGlucose.controls.high`,
                    defaultMessage: `High`,
                  }),
                },
                {
                  value: 1,
                  label: i.formatMessage({
                    id: `learningBlock.bloodGlucose.controls.low`,
                    defaultMessage: `Low`,
                  }),
                },
              ]),
            [i],
          );
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.bloodGlucose.controls.instructions`,
            defaultMessage: `Choose high or low blood glucose, then move through the four stages to trace the pancreatic hormone, target action, and return toward normal.`,
          }),
          children: (0, F.jsx)(h, {
            inputs: [
              {
                ariaLabel: c,
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(a.initial_condition),
                options: d,
                variable: s,
                variableFormat: `text`,
                onChange: (e) => {
                  let t = b[e];
                  t &&
                    (0, P.startTransition)(() => {
                      n(
                        { initial_condition: t, stageIndex: x.defaultValue },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                },
              },
              {
                ariaLabel: l,
                ariaValueText: W(i, a.initial_condition, a.stageIndex).title,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.stageIndex,
                sliderStyle: `stepped`,
                formatValueForInput: () => ``,
                onChange: (e) => {
                  (0, P.startTransition)(() => {
                    n(
                      { ...a, stageIndex: e },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = i.initial_condition === `high`,
          o = i.stageIndex,
          s = W(n, i.initial_condition, o),
          c = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.high`,
            defaultMessage: `High · fed`,
          }),
          l = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.low`,
            defaultMessage: `Low · fasting`,
          }),
          u = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.insulin`,
            defaultMessage: `β · insulin`,
          }),
          d = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.glucagon`,
            defaultMessage: `α · glucagon`,
          }),
          f = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.uptake`,
            defaultMessage: `Uptake + store`,
          }),
          p = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.breakdown`,
            defaultMessage: `Liver releases`,
          }),
          m = n.formatMessage({
            id: `learningBlock.bloodGlucose.diagram.normal`,
            defaultMessage: `Normal range`,
          }),
          h = n.formatMessage(
            {
              id: `learningBlock.bloodGlucose.diagram.aria`,
              defaultMessage: `Blood glucose feedback diagram. Selected stage: {stage}. High glucose after a meal leads to beta cells, insulin, glucose uptake and liver glycogen formation, then glucose falls toward normal. Low glucose between meals leads to alpha cells, glucagon, liver glycogen breakdown and glucose release, then glucose rises toward normal. {sentence}`,
            },
            { stage: s.title, sentence: s.sentence },
          );
        if (t === `thumbnail`) {
          let e = a ? I : L;
          return (0, F.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            children: (0, F.jsxs)(`svg`, {
              viewBox: `0 0 100 100`,
              role: `img`,
              "aria-label": h,
              className: `h-full w-full`,
              children: [
                (0, F.jsx)(K, { high: a, color: e, x: 4, y: 5 }),
                (0, F.jsx)(g, {
                  from: { x: 45, y: 16 },
                  to: { x: 55, y: 16 },
                  variant: `roundedArrowAccent`,
                  color: e,
                  strokeWidth: o === 1 ? 2.5 : 1.7,
                }),
                (0, F.jsx)(q, { color: e, x: 57, y: 4 }),
                (0, F.jsx)(_, {
                  path: `M 82 29 C 92 32 91 37 82 42`,
                  endTangent: { from: { x: 89, y: 37 }, to: { x: 82, y: 42 } },
                  variant: `roundedArrowAccent`,
                  color: e,
                  strokeWidth: o === 2 ? 2.5 : 1.7,
                }),
                (0, F.jsx)(J, {
                  high: a,
                  color: e,
                  active: o === 2,
                  x: 36,
                  y: 43,
                }),
                (0, F.jsx)(_, {
                  path: `M 62 66 C 60 93 20 91 21 32`,
                  endTangent: { from: { x: 20, y: 45 }, to: { x: 21, y: 32 } },
                  variant: `roundedArrowAccent`,
                  color: e,
                  strokeWidth: o === 3 ? 2.5 : 1.7,
                }),
                (0, F.jsx)(`rect`, {
                  x: 32,
                  y: 73,
                  width: 36,
                  height: 19,
                  rx: 9.5,
                  fill: z,
                  stroke: R,
                  strokeWidth: o === 3 ? 2.5 : 1.5,
                }),
                [40, 50, 60].map((e) =>
                  (0, F.jsx)(`circle`, { cx: e, cy: 82.5, r: 2.1, fill: R }, e),
                ),
              ],
            }),
          });
        }
        return (0, F.jsx)(`div`, {
          role: `img`,
          "aria-label": h,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
          "data-blood-glucose-condition": i.initial_condition,
          "data-blood-glucose-stage": o,
          children: (0, F.jsxs)(`div`, {
            className: `relative h-full min-h-[216px] w-full max-w-[720px]`,
            children: [
              (0, F.jsxs)(`svg`, {
                viewBox: `0 0 720 252`,
                preserveAspectRatio: `none`,
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  (0, F.jsx)(_, {
                    path: `M 252 105 C 206 97 157 92 108 83`,
                    endTangent: {
                      from: { x: 126, y: 86 },
                      to: { x: 108, y: 83 },
                    },
                    variant: `roundedArrowAccent`,
                    color: I,
                    strokeWidth: a && o === 0 ? 4 : 2.5,
                    opacity: G(a, 0, o),
                  }),
                  (0, F.jsx)(g, {
                    from: { x: 222, y: 39 },
                    to: { x: 252, y: 39 },
                    variant: `roundedArrowAccent`,
                    color: I,
                    strokeWidth: a && o === 1 ? 4 : 2.5,
                    opacity: G(a, 1, o),
                  }),
                  (0, F.jsx)(g, {
                    from: { x: 481, y: 39 },
                    to: { x: 498, y: 39 },
                    variant: `roundedArrowAccent`,
                    color: I,
                    strokeWidth: a && o === 2 ? 4 : 2.5,
                    opacity: G(a, 2, o),
                  }),
                  (0, F.jsx)(_, {
                    path: `M 618 83 C 601 101 558 110 468 114`,
                    endTangent: {
                      from: { x: 487, y: 113 },
                      to: { x: 468, y: 114 },
                    },
                    variant: `roundedArrowAccent`,
                    color: I,
                    strokeWidth: a && o === 3 ? 4 : 2.5,
                    opacity: G(a, 3, o),
                  }),
                  (0, F.jsx)(_, {
                    path: `M 252 147 C 206 155 157 160 108 169`,
                    endTangent: {
                      from: { x: 126, y: 166 },
                      to: { x: 108, y: 169 },
                    },
                    variant: `roundedArrowAccent`,
                    color: L,
                    strokeWidth: !a && o === 0 ? 4 : 2.5,
                    opacity: G(!a, 0, o),
                  }),
                  (0, F.jsx)(g, {
                    from: { x: 222, y: 213 },
                    to: { x: 252, y: 213 },
                    variant: `roundedArrowAccent`,
                    color: L,
                    strokeWidth: !a && o === 1 ? 4 : 2.5,
                    opacity: G(!a, 1, o),
                  }),
                  (0, F.jsx)(g, {
                    from: { x: 481, y: 213 },
                    to: { x: 498, y: 213 },
                    variant: `roundedArrowAccent`,
                    color: L,
                    strokeWidth: !a && o === 2 ? 4 : 2.5,
                    opacity: G(!a, 2, o),
                  }),
                  (0, F.jsx)(_, {
                    path: `M 618 169 C 601 151 558 142 468 138`,
                    endTangent: {
                      from: { x: 487, y: 139 },
                      to: { x: 468, y: 138 },
                    },
                    variant: `roundedArrowAccent`,
                    color: L,
                    strokeWidth: !a && o === 3 ? 4 : 2.5,
                    opacity: G(!a, 3, o),
                  }),
                ],
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} top-0 left-0 w-[30%]`,
                label: c,
                active: a && o === 0,
                selected: a,
                color: I,
                icon: (0, F.jsx)(K, { high: !0, color: I, x: 13 }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} top-0 left-1/2 w-[30%] -translate-x-1/2`,
                label: u,
                active: a && o === 1,
                selected: a,
                color: I,
                icon: (0, F.jsx)(q, { color: I, illustrated: !0, x: 12 }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} top-0 right-0 w-[30%]`,
                label: f,
                active: a && o === 2,
                selected: a,
                color: I,
                icon: (0, F.jsx)(J, {
                  high: !0,
                  color: I,
                  active: a && o === 2,
                  illustrated: !0,
                  x: 1,
                }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.normalNode} top-1/2 left-1/2 w-[32%] -translate-x-1/2 -translate-y-1/2`,
                label: m,
                active: o === 3,
                selected: !0,
                color: R,
                icon: (0, F.jsx)(K, { high: !1, color: R, x: 13 }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} bottom-0 left-0 w-[30%]`,
                label: l,
                active: !a && o === 0,
                selected: !a,
                color: L,
                icon: (0, F.jsx)(K, { high: !1, color: L, x: 13 }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} bottom-0 left-1/2 w-[30%] -translate-x-1/2`,
                label: d,
                active: !a && o === 1,
                selected: !a,
                color: L,
                icon: (0, F.jsx)(q, { color: L, illustrated: !0, x: 12 }),
              }),
              (0, F.jsx)(Y, {
                className: `${M.branchNode} right-0 bottom-0 w-[30%]`,
                label: p,
                active: !a && o === 2,
                selected: !a,
                color: L,
                icon: (0, F.jsx)(J, {
                  high: !1,
                  color: L,
                  active: !a && o === 2,
                  illustrated: !0,
                  x: 1,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  X as BloodGlucoseCaption,
  Z as BloodGlucoseControls,
  Q as BloodGlucoseVisualization,
};
//# sourceMappingURL=visualization-e0cffa173b17.js.map
