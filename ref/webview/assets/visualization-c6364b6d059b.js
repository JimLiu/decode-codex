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
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  t as x,
} from "./model-1d9447e10398.js";
var S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      (C = a()),
      (w = (e, t) =>
        t === `childbirth`
          ? [
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.stretch`,
                defaultMessage: `Cervix stretches`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.oxytocin`,
                defaultMessage: `Oxytocin released`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.contractions`,
                defaultMessage: `Contractions strengthen`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.pressure`,
                defaultMessage: `Baby presses cervix`,
              }),
            ]
          : [
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.warming`,
                defaultMessage: `Warming increases`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.ice`,
                defaultMessage: `Reflective ice decreases`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.albedo`,
                defaultMessage: `Albedo decreases`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.node.absorption`,
                defaultMessage: `Heat absorption increases`,
              }),
            ]),
      (T = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.positiveFeedback.step.initial`,
            defaultMessage: `Initial change`,
          }),
          e.formatMessage({
            id: `learningBlock.positiveFeedback.step.first`,
            defaultMessage: `First pass`,
          }),
          e.formatMessage({
            id: `learningBlock.positiveFeedback.step.repeated`,
            defaultMessage: `Repeated passes`,
          }),
          e.formatMessage({
            id: `learningBlock.positiveFeedback.step.limit`,
            defaultMessage: `Endpoint or limit`,
          }),
        ][t]),
      (E = (e, t, n) =>
        t === `childbirth`
          ? [
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.childbirth.initial`,
                defaultMessage: `The baby's head begins cervical stretch.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.childbirth.first`,
                defaultMessage: `Oxytocin makes contractions stronger.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.childbirth.repeated`,
                defaultMessage: `Each return increases cervical stretch.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.childbirth.limit`,
                defaultMessage: `Delivery removes the cervical stimulus.`,
              }),
            ][n]
          : [
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.ice.initial`,
                defaultMessage: `Initial warming melts reflective ice.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.ice.first`,
                defaultMessage: `Less reflective ice absorbs more heat.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.ice.repeated`,
                defaultMessage: `Each warmer pass removes more ice.`,
              }),
              e.formatMessage({
                id: `learningBlock.positiveFeedback.caption.ice.limit`,
                defaultMessage: `Finite ice limits further reinforcement.`,
              }),
            ][n]),
      (D = ({ values: e }) => {
        "use forget";
        let t = r(),
          { example: n, step: i } = y(e);
        return (0, C.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(l, { variant: `title`, children: T(t, i) }),
            (0, C.jsx)(l, { children: E(t, n, i) }),
          ],
        });
      }),
      (O = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e);
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.positiveFeedback.controlsDescription`,
            defaultMessage: `Choose a reinforcing process, then advance through the feedback loop.`,
          }),
          children: (0, C.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.positiveFeedback.exampleAriaLabel`,
                  defaultMessage: `Feedback example`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: _(a.example),
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.positiveFeedback.example.childbirth`,
                      defaultMessage: `Childbirth`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.positiveFeedback.example.ice`,
                      defaultMessage: `Ice-albedo`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, S.startTransition)(() => {
                    n(
                      (t) => ({ ...y(t), example: b(e) }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.positiveFeedback.stepAriaLabel`,
                  defaultMessage: `Feedback stage`,
                }),
                ariaValueText: T(i, a.step),
                min: v.min,
                max: v.max,
                step: v.step,
                value: a.step,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) => {
                  (0, S.startTransition)(() => {
                    n(
                      (t) => y({ ...t, step: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (k = [
        {
          path: `M 338 38 Q 478 40 508 82`,
          from: { x: 478, y: 40 },
          to: { x: 508, y: 82 },
        },
        {
          path: `M 510 126 Q 486 194 340 198`,
          from: { x: 486, y: 194 },
          to: { x: 340, y: 198 },
        },
        {
          path: `M 260 198 Q 112 196 88 152`,
          from: { x: 112, y: 196 },
          to: { x: 88, y: 152 },
        },
        {
          path: `M 86 108 Q 100 42 262 38`,
          from: { x: 100, y: 42 },
          to: { x: 262, y: 38 },
        },
      ]),
      (A = [
        {
          path: `M 86 108 Q 92 77 136 57`,
          from: { x: 92, y: 77 },
          to: { x: 136, y: 57 },
        },
        {
          path: `M 202 43 Q 226 39 262 38`,
          from: { x: 226, y: 39 },
          to: { x: 262, y: 38 },
        },
      ]),
      (j = [
        { left: `50%`, top: `0`, width: `66%`, transform: `translateX(-50%)` },
        { right: `0`, top: `43%`, width: `42%`, transform: `translateY(-50%)` },
        {
          bottom: `0`,
          left: `50%`,
          width: `66%`,
          transform: `translateX(-50%)`,
        },
        { left: `0`, top: `57%`, width: `42%`, transform: `translateY(-50%)` },
      ]),
      (M = (e) =>
        e === `childbirth` ? [`↑`, `↑`, `↑`, `↑`] : [`↑`, `↓`, `↓`, `↑`]),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { example: i, step: a } = y(e),
          o = w(n, i),
          s = t === `thumbnail`,
          c = a === 3,
          l = c && i === `childbirth`,
          u = a === 2,
          d = a === 1 || u,
          f = M(i),
          p = l
            ? n.formatMessage({
                id: `learningBlock.positiveFeedback.aria.relationship.stopped`,
                defaultMessage: `Delivery interrupts the return to cervical stretch.`,
              })
            : c
              ? n.formatMessage({
                  id: `learningBlock.positiveFeedback.aria.relationship.limited`,
                  defaultMessage: `Finite ice constrains the reinforcing return.`,
                })
              : a === 0
                ? n.formatMessage({
                    id: `learningBlock.positiveFeedback.aria.relationship.initial`,
                    defaultMessage: `The final response can return to reinforce the original change.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.positiveFeedback.aria.relationship.active`,
                    defaultMessage: `The final response returns to reinforce the original change.`,
                  }),
          m = n.formatMessage(
            {
              id: `learningBlock.positiveFeedback.visualizationAriaLabel`,
              defaultMessage: `{example}, {stage}. The causal order is {first}, then {second}, then {third}, then {fourth}. {relationship} {outcome}`,
            },
            {
              example:
                i === `childbirth`
                  ? n.formatMessage({
                      id: `learningBlock.positiveFeedback.aria.childbirth`,
                      defaultMessage: `Childbirth feedback`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.positiveFeedback.aria.ice`,
                      defaultMessage: `Ice-albedo feedback`,
                    }),
              stage: T(n, a),
              first: o[0],
              second: o[1],
              third: o[2],
              fourth: o[3],
              relationship: p,
              outcome: E(n, i, a),
            },
          );
        if (s) {
          let e = [
              {
                path: `M 39 15 Q 61 15 66 31`,
                from: { x: 61, y: 15 },
                to: { x: 66, y: 31 },
              },
              {
                path: `M 66 41 Q 63 61 47 65`,
                from: { x: 63, y: 61 },
                to: { x: 47, y: 65 },
              },
              {
                path: `M 37 65 Q 17 63 14 48`,
                from: { x: 17, y: 63 },
                to: { x: 14, y: 48 },
              },
              {
                path: `M 14 37 Q 17 18 31 15`,
                from: { x: 17, y: 18 },
                to: { x: 31, y: 15 },
              },
            ],
            t = [
              {
                path: `M 14 37 Q 15 26 21 21`,
                from: { x: 15, y: 26 },
                to: { x: 21, y: 21 },
              },
              {
                path: `M 28 17 Q 30 16 31 15`,
                from: { x: 30, y: 16 },
                to: { x: 31, y: 15 },
              },
            ],
            n = d ? `var(--learning-block-accent)` : `var(--text-tertiary)`;
          return (0, C.jsxs)(`div`, {
            role: `img`,
            "aria-label": m,
            className: `text-token-text-primary relative h-full w-full`,
            children: [
              (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 80 80`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  e
                    .filter((e, t) => !l || t !== 3)
                    .map((e) =>
                      (0, C.jsx)(
                        h,
                        {
                          path: e.path,
                          endTangent: { from: e.from, to: e.to },
                          variant: `roundedArrowAccent`,
                          color: n,
                          strokeWidth: u ? 4 : 3,
                          dashArray: c ? `4 4` : void 0,
                        },
                        e.path,
                      ),
                    ),
                  l
                    ? t.map((e) =>
                        (0, C.jsx)(
                          h,
                          {
                            path: e.path,
                            endTangent: { from: e.from, to: e.to },
                            variant: `roundedArrowAccent`,
                            color: n,
                            strokeWidth: 3,
                            dashArray: `4 4`,
                          },
                          e.path,
                        ),
                      )
                    : null,
                  (0, C.jsx)(`circle`, {
                    cx: 40,
                    cy: 40,
                    r: 11,
                    fill: c
                      ? `var(--bg-secondary)`
                      : `var(--learning-block-accent-surface)`,
                  }),
                  (0, C.jsx)(h, {
                    path: c
                      ? `M 35 40 L 45 40`
                      : `M 35 40 L 45 40 M 40 35 L 40 45`,
                    variant: `solidAccent`,
                    color: n,
                    strokeWidth: 2.5,
                  }),
                  u
                    ? (0, C.jsx)(h, {
                        path: `M 36 31 L 44 31`,
                        variant: `solidAccent`,
                        color: n,
                        strokeWidth: 2.5,
                      })
                    : null,
                ],
              }),
              (0, C.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `absolute top-0 left-1/2 -translate-x-1/2 text-xs font-semibold`,
                style: { color: `var(--learning-block-accent)` },
                children: f[0],
              }),
              (0, C.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `absolute top-1/2 right-0 -translate-y-1/2 text-xs font-semibold`,
                style: { color: `var(--learning-block-accent)` },
                children: f[1],
              }),
              (0, C.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-semibold`,
                style: { color: `var(--learning-block-accent)` },
                children: f[2],
              }),
              (0, C.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `absolute top-1/2 left-0 -translate-y-1/2 text-xs font-semibold`,
                style: { color: `var(--learning-block-accent)` },
                children: f[3],
              }),
            ],
          });
        }
        return (0, C.jsx)(`div`, {
          role: `img`,
          "aria-label": m,
          "data-learning-block-wide-width": `44rem`,
          "data-positive-feedback-visualization": !0,
          className: `text-token-text-primary flex h-[276px] w-full items-center justify-center px-6 pb-6`,
          children: (0, C.jsxs)(`div`, {
            className: `relative h-full w-full max-w-[680px]`,
            children: [
              (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 600 232`,
                preserveAspectRatio: `none`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  k
                    .filter((e, t) => !l || t !== 3)
                    .map((e) =>
                      (0, C.jsx)(
                        h,
                        {
                          path: e.path,
                          endTangent: { from: e.from, to: e.to },
                          variant: `roundedArrowAccent`,
                          color: d
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                          strokeWidth: u ? 5 : 3.5,
                          opacity: d ? 1 : 0.9,
                          dashArray: c ? `7 7` : void 0,
                        },
                        e.path,
                      ),
                    ),
                  l
                    ? A.map((e) =>
                        (0, C.jsx)(
                          h,
                          {
                            path: e.path,
                            endTangent: { from: e.from, to: e.to },
                            variant: `roundedArrowAccent`,
                            color: `var(--text-tertiary)`,
                            strokeWidth: 3.5,
                            opacity: 0.9,
                            dashArray: `7 7`,
                          },
                          e.path,
                        ),
                      )
                    : null,
                ],
              }),
              o.map((e, t) => {
                let n = d || (a === 0 && t === 0),
                  r = c ? `—` : u ? f[t].repeat(2) : f[t];
                return (0, C.jsxs)(
                  `div`,
                  {
                    className: `absolute flex min-w-0 items-center justify-center gap-1.5`,
                    style: j[t],
                    children: [
                      (0, C.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `flex h-6 min-w-6 items-center justify-center rounded-full text-xs font-semibold`,
                        style: {
                          color: n
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                          backgroundColor: n
                            ? `var(--learning-block-accent-surface)`
                            : `var(--bg-secondary)`,
                        },
                        children: t + 1,
                      }),
                      (0, C.jsxs)(`span`, {
                        className: `text-token-text-primary min-w-0 text-center text-xs leading-4 font-semibold`,
                        children: [
                          e,
                          (0, C.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `ms-1 inline-block`,
                            style: {
                              color: n
                                ? `var(--learning-block-accent)`
                                : `var(--text-tertiary)`,
                            },
                            children: r,
                          }),
                        ],
                      }),
                    ],
                  },
                  e,
                );
              }),
              (0, C.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-lg font-semibold`,
                style: {
                  color: d
                    ? `var(--learning-block-accent)`
                    : `var(--text-secondary)`,
                  backgroundColor: d
                    ? `var(--learning-block-accent-surface)`
                    : `var(--bg-secondary)`,
                },
                children: c ? `∥` : u ? `++` : `+`,
              }),
            ],
          }),
        });
      }));
  }))();
}
P();
export {
  D as PositiveFeedbackCaption,
  O as PositiveFeedbackControls,
  N as PositiveFeedbackVisualization,
};
//# sourceMappingURL=visualization-c6364b6d059b.js.map
