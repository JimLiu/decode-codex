import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { n as h, r as g, t as _ } from "./button-a9047f567576.js";
import { n as v, t as y } from "./multivariable-scene-91f13d9a2cdf.js";
import { r as b, t as x } from "./input-selector-group-c5ed3d8a8382.js";
import {
  a as S,
  c as C,
  i as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k,
} from "./model-b583204f43e9.js";
var A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (c(),
      (A = a()),
      r(),
      l(),
      g(),
      b(),
      p(),
      v(),
      O(),
      (j = o()),
      (M = t({
        example: {
          id: `learningBlock.lagrangeGradientParallelism.example`,
          defaultMessage: `Objective function example`,
        },
        linearExample: {
          id: `learningBlock.lagrangeGradientParallelism.linearExample`,
          defaultMessage: `Linear objective on a circle`,
        },
        productExample: {
          id: `learningBlock.lagrangeGradientParallelism.productExample`,
          defaultMessage: `Product objective on a circle`,
        },
        ellipseExample: {
          id: `learningBlock.lagrangeGradientParallelism.ellipseExample`,
          defaultMessage: `Quadratic objective on an ellipse`,
        },
        position: {
          id: `learningBlock.lagrangeGradientParallelism.positionAriaLabel`,
          defaultMessage: `Point position on the constraint`,
        },
        minimum: {
          id: `learningBlock.lagrangeGradientParallelism.minimumButton`,
          defaultMessage: `Minimum`,
        },
        maximum: {
          id: `learningBlock.lagrangeGradientParallelism.maximumButton`,
          defaultMessage: `Maximum`,
        },
        extremumActions: {
          id: `learningBlock.lagrangeGradientParallelism.extremumActionsLabel`,
          defaultMessage: `Jump to a constrained extremum`,
        },
        objectiveLegend: {
          id: `learningBlock.lagrangeGradientParallelism.objectiveLegend`,
          defaultMessage: `Objective`,
        },
        constraintLegend: {
          id: `learningBlock.lagrangeGradientParallelism.constraintLegend`,
          defaultMessage: `Constraint`,
        },
        minimumStatus: {
          id: `learningBlock.lagrangeGradientParallelism.minimumStatus`,
          defaultMessage: `Minimum · antiparallel`,
        },
        maximumStatus: {
          id: `learningBlock.lagrangeGradientParallelism.maximumStatus`,
          defaultMessage: `Maximum · parallel`,
        },
        description: {
          id: `learningBlock.lagrangeGradientParallelism.visualizationDescription`,
          defaultMessage: `The three-dimensional objective surface z equals {objective} is restricted by {constraint}. At the point ({x}, {y}, {value}) on the lifted constraint, the objective level is {level}, and the gradient angle is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}; {status}.`,
        },
        notExtremum: {
          id: `learningBlock.lagrangeGradientParallelism.notExtremum`,
          defaultMessage: `the gradients are not parallel`,
        },
      })),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = (e, t, n = 2) =>
        e.formatNumber(Math.abs(t) < 5e-4 ? 0 : t, {
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (I = (e, t, n = 2) => F(e, t, n).replaceAll(`,`, `{,}`)),
      (L = ({ color: e, label: t, symbol: n }) =>
        (0, j.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-1.5 whitespace-nowrap`,
          children: [
            (0, j.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `shrink-0`,
              width: `22`,
              height: `10`,
              viewBox: `0 0 22 10`,
              fill: `none`,
              style: { color: e },
              children: (0, j.jsx)(`path`, {
                d: `M1 5h19m-4-4 4 4-4 4`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
              }),
            }),
            (0, j.jsx)(`span`, { children: t }),
            (0, j.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `font-medium`,
              children: n,
            }),
          ],
        })),
      (R = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = C(e),
          r = w(n.angleDegrees, n.example),
          a = `f(x,y)=${I(t, E(r, n.example))}`;
        return (0, j.jsx)(f, {
          reserveLines: 1,
          children: (0, j.jsx)(u, {
            className: `text-base leading-6`,
            format: `katex`,
            content: a,
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = S(a.example),
          c = m(r),
          l = [M.linearExample, M.productExample, M.ellipseExample],
          u = (e) => {
            t((t) => {
              let n = C(t);
              return {
                ...n,
                angleDegrees: e,
                objectiveLevel: E(w(e, n.example), n.example),
              };
            }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, j.jsxs)(d, {
          children: [
            (0, j.jsx)(x, {
              inputs: [
                {
                  variable: `f`,
                  variableFormat: `katex`,
                  ariaLabel: r.formatMessage(M.example),
                  min: 0,
                  max: T.length - 1,
                  step: 1,
                  value: T.findIndex((e) => e.id === a.example),
                  optionLabelFormat: `katex`,
                  options: T.map((e, t) => ({
                    value: t,
                    label: e.objectiveLatex,
                    ariaLabel: r.formatMessage(l[t]),
                  })),
                  onChange: (e) => {
                    let n = T[Math.round(e)]?.id ?? T[0].id;
                    t((e) => {
                      let t = C(e);
                      return {
                        ...t,
                        example: n,
                        objectiveLevel: E(w(t.angleDegrees, n), n),
                      };
                    }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                  },
                },
                {
                  ...c,
                  variable: `\\theta`,
                  variableFormat: `katex`,
                  unit: `°`,
                  inlineUnit: !0,
                  ariaLabel: r.formatMessage(M.position),
                  min: k.min,
                  max: k.max,
                  step: k.step,
                  value: a.angleDegrees,
                  formatValueForInput: (e) => F(r, e, 0),
                  onChange: u,
                },
              ],
            }),
            (0, j.jsxs)(h, {
              columns: 2,
              role: `group`,
              "aria-label": r.formatMessage(M.extremumActions),
              children: [
                (0, j.jsx)(_, {
                  dir: `auto`,
                  onClick: () => u(o.minimumAngles[0]),
                  children: (0, j.jsx)(n, { ...M.minimum }),
                }),
                (0, j.jsx)(_, {
                  dir: `auto`,
                  onClick: () => u(o.maximumAngles[0]),
                  children: (0, j.jsx)(n, { ...M.maximum }),
                }),
              ],
            }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = i(),
          r = C(e),
          a = (0, A.useMemo)(
            () => D(r),
            [r.angleDegrees, r.example, r.objectiveLevel],
          ),
          o = S(r.example),
          s = t === `thumbnail`,
          c =
            a.extremum === `minimum`
              ? n.formatMessage(M.minimumStatus)
              : a.extremum === `maximum`
                ? n.formatMessage(M.maximumStatus)
                : n.formatMessage(M.notExtremum),
          l = n.formatMessage(M.description, {
            objective: o.objectiveLatex,
            constraint: o.constraintLatex,
            x: F(n, a.point.x),
            y: F(n, a.point.y),
            value: F(n, a.objectiveValue),
            level: F(n, r.objectiveLevel),
            angle: F(n, a.gradientAngle, 1),
            angleCount: Math.round(a.gradientAngle * 10) / 10,
            status: c,
          });
        return (0, j.jsxs)(`div`, {
          className: `relative size-full`,
          children: [
            s
              ? null
              : (0, j.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center px-3`,
                  children: (0, j.jsxs)(`div`, {
                    className: `bg-token-main-surface-primary text-token-text-secondary flex max-w-full items-center gap-4 rounded-full px-3 py-1 text-xs`,
                    children: [
                      (0, j.jsx)(L, {
                        color: N,
                        label: n.formatMessage(M.objectiveLegend),
                        symbol: `∇f`,
                      }),
                      (0, j.jsx)(L, {
                        color: P,
                        label: n.formatMessage(M.constraintLegend),
                        symbol: `∇g`,
                      }),
                    ],
                  }),
                }),
            (0, j.jsx)(`div`, {
              className: `flex size-full items-center justify-center`,
              children: (0, j.jsx)(y, {
                ariaLabel: l,
                scene: a.scene,
                presentationMode: t,
              }),
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  R as LagrangeGradientParallelismCaption,
  z as LagrangeGradientParallelismControls,
  B as LagrangeGradientParallelismVisualization,
};
//# sourceMappingURL=visualization-718eac8608b6.js.map
