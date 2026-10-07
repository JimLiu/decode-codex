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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  c as g,
  d as _,
  f as v,
  l as y,
  m as b,
  n as x,
  o as S,
  p as C,
  r as w,
  s as T,
  t as E,
  u as D,
} from "./model-f27f59868f2e.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      (O = i()),
      (k = 1),
      (A = Math.max(Math.abs(w.min - E.max), Math.abs(w.max - E.min))),
      (j = Math.max(Math.abs(w.min), Math.abs(w.max), A / k)),
      (M = h([-j, j])),
      (N = (e) => String(Math.round(e))),
      (P = (e) => e.replaceAll(`-`, `−`)),
      (F = (e) => P(S(e))),
      (I = (e) => (e < 0 ? `÷ −${Math.abs(e)}` : `÷ ${e}`)),
      (L = ({ values: e }) => {
        "use forget";
        let n = b(e);
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, {
            children:
              n.solutionSet === `ray`
                ? (0, O.jsx)(t, {
                    id: `learningBlock.linearInequalitySolutionRay.stateCaption`,
                    defaultMessage: `{original} simplifies to {solution}; dividing by {coefficient} {effect, select, reverses {reverses} keeps {keeps} other {keeps}} the inequality direction.`,
                    values: {
                      original: P(T(e)),
                      solution: P(D(e)),
                      coefficient: F(n.a),
                      effect: n.signFlips ? `reverses` : `keeps`,
                    },
                  })
                : (0, O.jsx)(t, {
                    id: `learningBlock.linearInequalitySolutionRay.constantCaption`,
                    defaultMessage: `{original} contains no x-term, so its solution is {solution}.`,
                    values: { original: P(T(e)), solution: P(D(e)) },
                  }),
          }),
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = C(e),
          o = n.formatMessage({
            id: `learningBlock.linearInequalitySolutionRay.lessThan`,
            defaultMessage: `Less than`,
          }),
          s = n.formatMessage({
            id: `learningBlock.linearInequalitySolutionRay.greaterThan`,
            defaultMessage: `Greater than`,
          }),
          c = n.formatMessage({
            id: `learningBlock.linearInequalitySolutionRay.relationControlLabel`,
            defaultMessage: `Relation`,
          }),
          u = (e) => {
            t(
              (t) => C({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, O.jsx)(l, {
          children: (0, O.jsx)(f, {
            inputs: [
              {
                variable: `a`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: i.a,
                formatValueForInput: N,
                ariaLabel: n.formatMessage(
                  {
                    id: `learningBlock.linearInequalitySolutionRay.coefficientAriaLabel`,
                    defaultMessage: `Coefficient {a}`,
                  },
                  { a: `a` },
                ),
                onChange: (e) => u({ a: e }),
              },
              {
                variable: `b`,
                min: E.min,
                max: E.max,
                step: E.step,
                value: i.b,
                formatValueForInput: N,
                ariaLabel: n.formatMessage(
                  {
                    id: `learningBlock.linearInequalitySolutionRay.constantAriaLabel`,
                    defaultMessage: `Constant {b}`,
                  },
                  { b: `b` },
                ),
                onChange: (e) => u({ b: e }),
              },
              {
                before: (0, O.jsx)(`span`, {
                  className: `max-w-40 hyphens-auto`,
                  children: c,
                }),
                min: -1,
                max: 1,
                step: 2,
                value: i.relation === `less_than` ? -1 : 1,
                options: [
                  { value: -1, label: `<`, ariaLabel: o },
                  { value: 1, label: `>`, ariaLabel: s },
                ],
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.linearInequalitySolutionRay.relationLabel`,
                  defaultMessage: `Inequality relation`,
                }),
                onChange: (e) =>
                  u({ relation: e === -1 ? `less_than` : `greater_than` }),
              },
              {
                variable: `c`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: i.c,
                formatValueForInput: N,
                ariaLabel: n.formatMessage(
                  {
                    id: `learningBlock.linearInequalitySolutionRay.comparisonAriaLabel`,
                    defaultMessage: `Comparison value {c}`,
                  },
                  { c: `c` },
                ),
                onChange: (e) => u({ c: e }),
              },
            ],
          }),
        });
      }),
      (z = 240),
      (B = 40),
      (V = 440),
      (H = { start: 88, shift: 200, solution: 312 }),
      (U = { shift: 136, division: 248 }),
      (W = 40),
      (G = 20),
      (K = ({
        axis: e,
        boundary: t,
        relation: n,
        y: r,
        label: i,
        color: a,
      }) => {
        let o = (t) => B + ((t - e.min) / (e.max - e.min)) * 400,
          s = o(t),
          c = n === `less_than` ? 42 : 438,
          l =
            e.ticks.length > 9 ? e.ticks.filter((e, t) => t % 2 == 0) : e.ticks;
        return (0, O.jsxs)(`g`, {
          children: [
            (0, O.jsx)(`text`, {
              className: `text-xs font-semibold`,
              x: z,
              y: r - W,
              fill: `var(--text-primary)`,
              textAnchor: `middle`,
              children: i,
            }),
            (0, O.jsx)(m, {
              from: { x: B, y: r },
              to: { x: V, y: r },
              variant: `solidNeutral`,
              color: `var(--border-heavy)`,
              strokeWidth: 2,
            }),
            l.map((e) => {
              let t = o(e);
              return (0, O.jsxs)(
                `g`,
                {
                  children: [
                    (0, O.jsx)(m, {
                      from: { x: t, y: r - 5 },
                      to: { x: t, y: r + 5 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 1,
                    }),
                    (0, O.jsx)(`text`, {
                      className: `text-xs`,
                      x: t,
                      y: r + G,
                      fill: `var(--text-secondary)`,
                      textAnchor: `middle`,
                      children: F(e),
                    }),
                  ],
                },
                e,
              );
            }),
            (0, O.jsx)(m, {
              from: { x: s, y: r },
              to: { x: c, y: r },
              variant: `roundedArrowAccent`,
              color: a,
              strokeWidth: 6,
              arrowHeadLength: 14,
              arrowHeadHalfWidth: 8,
            }),
            (0, O.jsx)(`circle`, { cx: s, cy: r, r: 7, fill: a }),
            (0, O.jsx)(`circle`, {
              cx: s,
              cy: r,
              r: 4,
              fill: `var(--bg-primary)`,
            }),
          ],
        });
      }),
      (q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = T(e),
          s = g(e),
          c = D(e);
        if (i.solutionSet !== `ray`) {
          let e = n.formatMessage(
            {
              id: `learningBlock.linearInequalitySolutionRay.constantVisualizationDescription`,
              defaultMessage: `The constant inequality {original} has solution {solution}. There is no boundary point because the solution is not a ray.`,
            },
            { original: o, solution: c },
          );
          return (0, O.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-6`,
            role: `img`,
            "aria-label": e,
            children: (0, O.jsxs)(`span`, {
              className: `text-center text-xs font-semibold`,
              children: [P(o), ` ⇒ `, c],
            }),
          });
        }
        let l = i.b !== 0,
          u = i.a !== 1,
          d =
            i.b > 0 ? `− ${S(i.b)}` : i.b < 0 ? `+ ${S(Math.abs(i.b))}` : null,
          f = i.signFlips
            ? `${I(i.a)}   ${_(i.relation)} → ${_(i.solutionRelation)}`
            : I(i.a),
          p = i.solutionRelation === `less_than` ? `left` : `right`,
          m =
            l && u
              ? n.formatMessage(
                  {
                    id: `learningBlock.linearInequalitySolutionRay.visualizationDescription`,
                    defaultMessage: `Number-line states for {original}, then {shifted}, and finally {solution}. The final ray extends {direction, select, left {left} right {right} other {}} from an open endpoint at {boundary}.`,
                  },
                  {
                    original: o,
                    shifted: s,
                    solution: c,
                    direction: p,
                    boundary: y(e),
                  },
                )
              : l
                ? n.formatMessage(
                    {
                      id: `learningBlock.linearInequalitySolutionRay.visualizationDescriptionShiftOnly`,
                      defaultMessage: `Number-line states for {original}, then the solution {solution} after removing the constant term. The final ray extends {direction, select, left {left} right {right} other {}} from an open endpoint at {boundary}.`,
                    },
                    { original: o, solution: c, direction: p, boundary: y(e) },
                  )
                : u
                  ? n.formatMessage(
                      {
                        id: `learningBlock.linearInequalitySolutionRay.visualizationDescriptionNoShift`,
                        defaultMessage: `Number-line states for {original} and the final solution {solution}. The final ray extends {direction, select, left {left} right {right} other {}} from an open endpoint at {boundary}.`,
                      },
                      {
                        original: o,
                        solution: c,
                        direction: p,
                        boundary: y(e),
                      },
                    )
                  : n.formatMessage(
                      {
                        id: `learningBlock.linearInequalitySolutionRay.visualizationDescriptionAlreadySolved`,
                        defaultMessage: `The inequality is already solved as {solution}. Its ray extends {direction, select, left {left} right {right} other {}} from an open endpoint at {boundary}.`,
                      },
                      { solution: c, direction: p, boundary: y(e) },
                    ),
          h = `var(--learning-block-color-primary)`,
          v = `var(--learning-block-color-secondary)`;
        return a
          ? (0, O.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-3`,
              children: (0, O.jsx)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 480 190`,
                role: `img`,
                "aria-label": m,
                className: `h-full w-full max-w-[600px]`,
                children: (0, O.jsx)(K, {
                  axis: M,
                  boundary: i.solutionBoundary,
                  relation: i.solutionRelation,
                  y: 112,
                  label: P(c),
                  color: h,
                }),
              }),
            })
          : (0, O.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-3`,
              children: (0, O.jsx)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 480 352`,
                role: `img`,
                "aria-label": m,
                className: `h-full w-full max-w-[680px]`,
                children:
                  l && u
                    ? (0, O.jsxs)(O.Fragment, {
                        children: [
                          (0, O.jsx)(K, {
                            axis: M,
                            boundary: i.c,
                            relation: i.relation,
                            y: H.start,
                            label: P(o),
                            color: h,
                          }),
                          (0, O.jsx)(`text`, {
                            className: `text-xs font-semibold`,
                            x: `240`,
                            y: U.shift,
                            fill: v,
                            textAnchor: `middle`,
                            children: d,
                          }),
                          (0, O.jsx)(K, {
                            axis: M,
                            boundary: i.shiftedBoundary,
                            relation: i.relation,
                            y: H.shift,
                            label: P(s),
                            color: h,
                          }),
                          (0, O.jsx)(`text`, {
                            className: `text-xs font-semibold`,
                            x: `240`,
                            y: U.division,
                            fill: v,
                            textAnchor: `middle`,
                            children: f,
                          }),
                          (0, O.jsx)(K, {
                            axis: M,
                            boundary: i.solutionBoundary,
                            relation: i.solutionRelation,
                            y: H.solution,
                            label: P(c),
                            color: h,
                          }),
                        ],
                      })
                    : l || u
                      ? (0, O.jsxs)(O.Fragment, {
                          children: [
                            (0, O.jsx)(K, {
                              axis: M,
                              boundary: l ? i.c : i.shiftedBoundary,
                              relation: i.relation,
                              y: H.start,
                              label: P(o),
                              color: h,
                            }),
                            (0, O.jsx)(`text`, {
                              className: `text-xs font-semibold`,
                              x: `240`,
                              y: l ? U.shift : U.division,
                              fill: v,
                              textAnchor: `middle`,
                              children: l ? d : f,
                            }),
                            (0, O.jsx)(K, {
                              axis: M,
                              boundary: i.solutionBoundary,
                              relation: i.solutionRelation,
                              y: H.solution,
                              label: P(c),
                              color: h,
                            }),
                          ],
                        })
                      : (0, O.jsx)(K, {
                          axis: M,
                          boundary: i.solutionBoundary,
                          relation: i.solutionRelation,
                          y: H.solution,
                          label: P(c),
                          color: h,
                        }),
              }),
            });
      }));
  }))();
}
J();
export {
  L as LinearInequalitySolutionRayCaption,
  R as LinearInequalitySolutionRayControls,
  q as LinearInequalitySolutionRayVisualization,
};
//# sourceMappingURL=visualization-f9d2f86c7ab3.js.map
