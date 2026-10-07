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
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { r as h, t as g } from "./input-selector-group-c5ed3d8a8382.js";
import { n as _, t as v } from "./format-accessible-math-ec46e9de336d.js";
import {
  a as y,
  c as b,
  d as x,
  f as S,
  g as C,
  h as w,
  l as T,
  m as E,
  n as D,
  r as O,
  s as k,
  t as A,
  u as j,
} from "./model-56fa20e748e1.js";
var M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (c(),
      (M = a()),
      r(),
      l(),
      h(),
      _(),
      d(),
      p(),
      w(),
      b(),
      (N = o()),
      (P = {
        primary: `var(--learning-block-color-primary)`,
        secondary: `var(--learning-block-color-secondary)`,
        third: `var(--learning-block-color-third)`,
      }),
      (F = t({
        lower: {
          id: `learningBlock.polarDoubleIntegral.lowerBound`,
          defaultMessage: `Lower {axis} integration bound`,
        },
        upper: {
          id: `learningBlock.polarDoubleIntegral.upperBound`,
          defaultMessage: `Upper {axis} integration bound`,
        },
        angularValue: {
          id: `learningBlock.polarDoubleIntegral.angularValue`,
          defaultMessage: `{multiple, plural, one {# pi radian} other {# pi radians}}`,
        },
      })),
      (I = ({ values: e, setValues: t }) => {
        let r = i(),
          a = T(e),
          o = C(a.sourceContent),
          c = f(r),
          l = k(o),
          d = y(o),
          p = j.filter((e) => {
            let t = o.expressions[e];
            return (
              t.lower.dependencies.length === 0 &&
              t.upper.dependencies.length === 0
            );
          }),
          m = (e, [n, r]) =>
            t(
              (t) =>
                T({ ...t, [`${e}Lower`]: n, [`${e}Upper`]: r, activeAxis: e }),
              s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, N.jsx)(u, {
          screenReaderContent: (0, N.jsx)(n, {
            id: `learningBlock.polarDoubleIntegral.constantControlsDescription`,
            defaultMessage: `Adjust the constant radial and angular integration bounds to reshape the two-dimensional polar region.`,
          }),
          children: (0, N.jsx)(g, {
            inputs: p.map((e) => {
              let t = e === `theta`,
                n = t ? Math.PI : 1,
                i = a[`${e}Lower`],
                o = a[`${e}Upper`],
                s = i > o,
                u = r.formatMessage(F.lower, { axis: t ? `theta` : `r` }),
                f = r.formatMessage(F.upper, { axis: t ? `theta` : `r` }),
                p = (e) => (t ? S(r, e) : E(r, e)),
                h = (e) =>
                  t
                    ? r.formatMessage(F.angularValue, { multiple: e / Math.PI })
                    : E(r, e);
              return {
                ...c,
                variable: t ? `\\theta` : e,
                variableFormat: `katex`,
                min: t ? -d / Math.PI : 0,
                max: t ? d / Math.PI : l,
                step: t ? A : D,
                value: o / n,
                ariaLabel: f,
                ariaValueText: h(o),
                onChange: (t) =>
                  m(e, [s ? Math.max(i, t * n) : Math.min(i, t * n), t * n]),
                range: {
                  values: s ? [o / n, i / n] : [i / n, o / n],
                  ariaLabels: s ? [f, u] : [u, f],
                  ariaValueTexts: s ? [h(o), h(i)] : [h(i), h(o)],
                  displayValues: [p(i), p(o)],
                  onChange: (t) =>
                    m(e, s ? [t[1] * n, t[0] * n] : [t[0] * n, t[1] * n]),
                },
              };
            }),
          }),
        });
      }),
      (L = ({ content: e, values: t, presentationMode: n }) => {
        let r = i(),
          a = (0, M.useMemo)(
            () => C(e) ?? C(t.sourceContent),
            [e, t.sourceContent],
          ),
          o = (0, M.useMemo)(() => (a ? O(t) : null), [a, t]);
        if (!a || !o) return null;
        let s = (e, t) => {
            let n = a.expressions[e][t];
            if (n.dependencies.length > 0) return n.source;
            let i = o.bounds[e][t];
            return e === `theta` ? x(r, i) : E(r, i);
          },
          c = r.formatMessage(
            {
              id: `learningBlock.polarDoubleIntegral.authoredRegionAriaLabel`,
              defaultMessage: `Two-dimensional polar integration region with radius from {radialLower} to {radialUpper} and theta from {angularLower} to {angularUpper}. Its signed area is approximately {areaCount, plural, one {{area} square unit} other {{area} square units}}.`,
            },
            {
              radialLower: v(r, s(`r`, `lower`)),
              radialUpper: v(r, s(`r`, `upper`)),
              angularLower: v(r, s(`theta`, `lower`)),
              angularUpper: v(r, s(`theta`, `upper`)),
              area: E(r, o.area),
              areaCount: Math.round(o.area * 100) / 100,
            },
          ),
          l = (o.scene.curves ?? []).map((e) => ({
            kind: `polyline`,
            points: e.points,
            stroke: P[e.role] ?? P.primary,
            strokeWidth: e.width ?? 2,
          })),
          u = (o.scene.polygons ?? []).map((e) => ({
            points: e.points,
            fill: P.secondary,
            opacity: e.opacity ?? 0.24,
          }));
        return (0, N.jsx)(m, {
          ariaLabel: c,
          presentationMode: n,
          viewport: {
            mode: `bounds`,
            bounds: o.scene.bounds,
            paddingUnits: 0.12,
          },
          polygons: u,
          series: l,
          xAxisLabel: `x`,
          yAxisLabel: `y`,
        });
      }));
  }))();
}
R();
export {
  I as PolarDoubleIntegralControls,
  L as PolarDoubleIntegralVisualization,
};
//# sourceMappingURL=visualization-f888aa281ee3.js.map
