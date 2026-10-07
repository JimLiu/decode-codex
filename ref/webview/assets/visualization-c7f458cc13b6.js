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
import { a as l, r as u } from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-c5ed3d8a8382.js";
import { n as h, t as g } from "./format-accessible-math-ec46e9de336d.js";
import {
  a as _,
  f as v,
  m as y,
  o as b,
  t as x,
  u as S,
} from "./model-f88a2dfbf407.js";
import { i as C, t as w } from "./visualization-1187a04e005d.js";
import {
  c as T,
  i as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./model-49c5a4b4e4b7.js";
var j, M, N, P, F;
function I() {
  return (I = e(() => {
    (c(),
      (j = a()),
      r(),
      l(),
      p(),
      h(),
      d(),
      v(),
      b(),
      C(),
      k(),
      O(),
      (M = o()),
      (N = t({
        lower: {
          id: `learningBlock.cartesianDoubleIntegral.lowerBound`,
          defaultMessage: `Lower {axis} integration bound`,
        },
        upper: {
          id: `learningBlock.cartesianDoubleIntegral.upperBound`,
          defaultMessage: `Upper {axis} integration bound`,
        },
      })),
      (P = ({ values: e, setValues: t }) => {
        let r = i(),
          a = E(e),
          o = D(a.activeAxis),
          c = y(a.sourceContent),
          l = o.filter((e) => {
            let t = c?.expressions[e];
            return (
              t?.lower.dependencies.length === 0 &&
              t.upper.dependencies.length === 0
            );
          }),
          d = c ? _(c) : 2,
          p = f(r),
          h = (e) =>
            r.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }),
          g = (e, [n, r]) => {
            t(
              (t) => ({
                ...t,
                [`${e}Lower`]: n,
                [`${e}Upper`]: r,
                activeAxis: a.activeAxis,
              }),
              s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(n, {
            id: `learningBlock.cartesianDoubleIntegral.constantControlsDescription`,
            defaultMessage: `Adjust the constant integration bounds to reshape the region below the integrand surface.`,
          }),
          children: (0, M.jsx)(m, {
            inputs: l.map((e) => {
              let t = a[`${e}Lower`],
                n = a[`${e}Upper`],
                i = r.formatMessage(N.lower, { axis: e }),
                o = r.formatMessage(N.upper, { axis: e }),
                s = t > n;
              return {
                ...p,
                variable: e,
                variableFormat: `katex`,
                min: -d,
                max: d,
                step: x,
                value: n,
                ariaLabel: o,
                ariaValueText: h(n),
                onChange: (n) => g(e, [s ? Math.max(t, n) : Math.min(t, n), n]),
                range: {
                  values: s ? [n, t] : [t, n],
                  ariaLabels: s ? [o, i] : [i, o],
                  ariaValueTexts: s ? [h(n), h(t)] : [h(t), h(n)],
                  displayValues: [h(t), h(n)],
                  onChange: (t) => g(e, s ? [t[1], t[0]] : t),
                },
              };
            }),
          }),
        });
      }),
      (F = ({ content: e, values: t, presentationMode: n }) => {
        let r = i(),
          a = (0, j.useMemo)(() => T(e), [e]),
          o = (0, j.useMemo)(() => (a ? A(a, t) : null), [a, t]);
        if (!a || !o) return null;
        let s = (e) =>
            r.formatNumber(Math.abs(e) < 1e-9 ? 0 : e, {
              maximumFractionDigits: 2,
              useGrouping: !1,
            }),
          c = (e, t) =>
            S(
              a.solid.expressions[e][t],
              a.solid.bounds[e][t],
              o.bounds[e][t],
              s,
            )
              .replaceAll(`\\left`, ``)
              .replaceAll(`\\right`, ``),
          [l, u] = a.axisOrder,
          d = r.formatMessage(
            {
              id: `learningBlock.cartesianDoubleIntegral.generalizedVisualizationDescription`,
              defaultMessage: `Cartesian double integral of {integrand}. The clipped surface {surfaceAxis} equals {integrand} extends over {outerAxis} from {outerLower} to {outerUpper} and {innerAxis} from {innerLower} to {innerUpper}. Its signed integral is approximately {integral}.`,
            },
            {
              integrand: g(r, a.integrand),
              surfaceAxis: a.surfaceAxis,
              outerAxis: l,
              outerLower: g(r, c(l, `lower`)),
              outerUpper: g(r, c(l, `upper`)),
              innerAxis: u,
              innerLower: g(r, c(u, `lower`)),
              innerUpper: g(r, c(u, `upper`)),
              integral: s(o.volume),
            },
          );
        return (0, M.jsx)(w, {
          analysis: o,
          ariaLabel: d,
          groundAxis: a.surfaceAxis,
          presentationMode: n,
        });
      }));
  }))();
}
I();
export {
  P as CartesianDoubleIntegralControls,
  F as CartesianDoubleIntegralVisualization,
};
//# sourceMappingURL=visualization-c7f458cc13b6.js.map
