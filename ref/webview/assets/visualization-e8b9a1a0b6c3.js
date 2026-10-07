import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as h, t as g } from "./math-block-graph-a434ba164e72.js";
import { n as _, r as v } from "./tokenize-math-block-92dba400da42.js";
import {
  a as y,
  c as b,
  i as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  u as D,
} from "./model-65944a036c44.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      (O = r()),
      t(),
      s(),
      d(),
      _(),
      h(),
      p(),
      S(),
      y(),
      (k = i()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = 2.25),
      (N = 1.5),
      (P = `5 4`),
      (F = 4 / 3),
      (I = { width: 320, height: 132, padding: 8 }),
      (L = (e, t) => e.reduceRight((e, n) => e * t + n, 0)),
      (R = (e, t, n) => {
        let { width: r, height: i, padding: a } = I,
          o = [],
          s = !1;
        for (let c = 0; c <= 220; c += 1) {
          let l = -8 + (16 * c) / 220,
            u = e(l);
          if (!(Number.isFinite(u) && u >= t - (n - t) && u <= n + (n - t))) {
            s = !1;
            continue;
          }
          let d = a + ((l + 8) / 16) * (r - a * 2),
            f = i - a - ((u - t) / (n - t)) * (i - a * 2);
          (o.push(`${s ? `L` : `M`} ${d} ${f}`), (s = !0));
        }
        return o.join(` `);
      }),
      (z = (e, t, n) => {
        if (e === `zero`) return { min: -4, max: 4 };
        if (e === `ratio`)
          return { min: Math.min(-2, t - 4), max: Math.max(4, t + 4) };
        let r = [-6, 0, 6].map((e) => L(n, e)),
          i = Math.min(0, ...r),
          a = Math.max(0, ...r),
          o = Math.max(2, (a - i) * 0.12);
        return { min: i - o, max: a + o };
      }),
      (B = (e, t) =>
        t === `zero`
          ? {
              detail: e.formatMessage(
                {
                  id: `learningBlock.rationalLimits.zero.detail`,
                  defaultMessage: `The denominator degree is greater, so the graph approaches zero and {equation} is the horizontal asymptote.`,
                },
                { equation: `y = 0` },
              ),
            }
          : t === `ratio`
            ? {
                detail: e.formatMessage(
                  {
                    id: `learningBlock.rationalLimits.ratio.detail`,
                    defaultMessage: `The degrees match, so the graph approaches the leading-coefficient ratio and {equation} is the horizontal asymptote.`,
                  },
                  { equation: `y = a/b` },
                ),
              }
            : t === `slant`
              ? {
                  detail: e.formatMessage({
                    id: `learningBlock.rationalLimits.slant.detail`,
                    defaultMessage: `The numerator degree is one greater, so the graph follows a slant asymptote.`,
                  }),
                }
              : {
                  detail: e.formatMessage({
                    id: `learningBlock.rationalLimits.unbounded.detail`,
                    defaultMessage: `The numerator degree is more than one greater, so the graph follows a higher-degree polynomial asymptote.`,
                  }),
                }),
      (V = (e, t, n, r, i) => ({
        variable: e,
        min: r[0] ?? 0,
        max: r[r.length - 1] ?? 0,
        step: 1,
        value: n,
        sliderStyle: `stepped`,
        options: r.map((e) => ({ value: e, label: e.toString() })),
        ariaLabel: t,
        onChange: i,
      })),
      (H = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          { safeValues: i } = E(e),
          o = (e) => {
            (0, O.startTransition)(() => {
              t(
                (t) => b({ ...t, ...e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, k.jsx)(l, {
          children: (0, k.jsx)(f, {
            inputs: [
              V(
                `n`,
                r.formatMessage(
                  {
                    id: `learningBlock.rationalLimits.numeratorDegree`,
                    defaultMessage: `Numerator degree {variable}`,
                  },
                  { variable: `n` },
                ),
                i.numeratorDegree,
                x,
                (e) => o({ numeratorDegree: e }),
              ),
              V(
                `m`,
                r.formatMessage(
                  {
                    id: `learningBlock.rationalLimits.denominatorDegree`,
                    defaultMessage: `Denominator degree {variable}`,
                  },
                  { variable: `m` },
                ),
                i.denominatorDegree,
                C,
                (e) => o({ denominatorDegree: e }),
              ),
              {
                variable: `a`,
                min: D.parameters.numeratorLeadingCoefficient.min,
                max: D.parameters.numeratorLeadingCoefficient.max,
                step: T,
                value: i.numeratorLeadingCoefficient,
                ariaLabel: r.formatMessage(
                  {
                    id: `learningBlock.rationalLimits.numeratorCoefficient`,
                    defaultMessage: `Numerator leading coefficient {variable}`,
                  },
                  { variable: `a` },
                ),
                onChange: (e) => o({ numeratorLeadingCoefficient: e }),
              },
              {
                variable: `b`,
                min: D.parameters.denominatorLeadingCoefficient.min,
                max: D.parameters.denominatorLeadingCoefficient.max,
                step: T,
                value: i.denominatorLeadingCoefficient,
                ariaLabel: r.formatMessage(
                  {
                    id: `learningBlock.rationalLimits.denominatorCoefficient`,
                    defaultMessage: `Denominator leading coefficient {variable}`,
                  },
                  { variable: `b` },
                ),
                onChange: (e) => o({ denominatorLeadingCoefficient: e }),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = E(e),
          n = w(t.quotient);
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(c, {
            format: `katex`,
            content: `\\lim_{x\\to\\pm\\infty}\\left[f(x)-\\left(${n}\\right)\\right]=0`,
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, O.useDeferredValue)(e),
          a = E(i),
          o = t === `thumbnail`,
          s = B(r, a.limitCase),
          c = (0, O.useMemo)(
            () => v(a.functionExpression),
            [a.functionExpression],
          ),
          l = (0, O.useMemo)(
            () => v(a.quotientExpression),
            [a.quotientExpression],
          ),
          u = `f(x)`,
          d = r.formatMessage({
            id: `learningBlock.rationalLimits.horizontalAsymptoteLegend`,
            defaultMessage: `Horizontal asymptote`,
          }),
          f = r.formatMessage({
            id: `learningBlock.rationalLimits.slantAsymptoteLegend`,
            defaultMessage: `Slant asymptote`,
          }),
          p = r.formatMessage({
            id: `learningBlock.rationalLimits.polynomialAsymptoteLegend`,
            defaultMessage: `Polynomial asymptote`,
          }),
          h =
            a.limitCase === `zero` || a.limitCase === `ratio`
              ? d
              : a.limitCase === `slant`
                ? f
                : p,
          _ = z(a.limitCase, a.ratio, a.quotient),
          y = r.formatMessage(
            {
              id: `learningBlock.rationalLimits.visualizationDescription`,
              defaultMessage: `Graph of {function}. The numerator degree is {n}, and the denominator degree is {m}. {result} The dashed guide is {guide}.`,
            },
            {
              function: a.functionLatex,
              n: a.safeValues.numeratorDegree,
              m: a.safeValues.denominatorDegree,
              result: s.detail,
              guide:
                a.limitCase === `zero`
                  ? `y = 0`
                  : a.limitCase === `ratio`
                    ? `y = a/b`
                    : h,
            },
          );
        if (o) {
          let e = R(
              (e) => {
                let t = L(a.denominator, e);
                return Math.abs(t) < 1e-6 ? NaN : L(a.numerator, e) / t;
              },
              _.min,
              _.max,
            ),
            t = R((e) => L(a.quotient, e), _.min, _.max);
          return (0, k.jsx)(`div`, {
            className: `h-full w-full overflow-hidden`,
            children: (0, k.jsx)(g, {
              canvasSize: I,
              viewport: { xDomain: [-8, 8], yDomain: [_.min, _.max] },
              series: [
                {
                  id: `guide`,
                  paths: [t],
                  stroke: j,
                  strokeWidth: N * F,
                  strokeDasharray: P,
                  opacity: 1,
                },
                {
                  id: `function`,
                  paths: [e],
                  stroke: A,
                  strokeWidth: M * F,
                  opacity: 1,
                },
              ],
              points: [],
              className: `h-full w-full [&>svg]:h-full [&>svg]:w-full`,
              svgStyle: { height: `100%`, width: `100%` },
              showAxisLabels: !1,
              showHoverTooltip: !1,
              ariaLabel: y,
              preserveAspectRatio: `none`,
            }),
          });
        }
        return (0, k.jsx)(m, {
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -8, xMax: 8, yMin: _.min, yMax: _.max },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          series: [
            ...(l
              ? [
                  {
                    id: `guide`,
                    label: h,
                    kind: `sampled-function`,
                    rpn: l,
                    stroke: j,
                    strokeWidth: N,
                    strokeDasharray: P,
                    opacity: 1,
                  },
                ]
              : []),
            ...(c
              ? [
                  {
                    id: `function`,
                    label: u,
                    kind: `sampled-function`,
                    rpn: c,
                    stroke: A,
                    strokeWidth: M,
                    opacity: 1,
                  },
                ]
              : []),
          ],
          legend: [
            { label: u, stroke: A, strokeWidth: M, active: c != null },
            {
              label: d,
              stroke: j,
              strokeWidth: N,
              strokeDasharray: P,
              active:
                l != null &&
                (a.limitCase === `zero` || a.limitCase === `ratio`),
            },
            {
              label: f,
              stroke: j,
              strokeWidth: N,
              strokeDasharray: P,
              active: l != null && a.limitCase === `slant`,
            },
            {
              label: p,
              stroke: j,
              strokeWidth: N,
              strokeDasharray: P,
              active:
                l != null &&
                a.limitCase !== `zero` &&
                a.limitCase !== `ratio` &&
                a.limitCase !== `slant`,
            },
          ],
          presentationMode: t,
          showCoordinateTooltip: !1,
          xAxisLabel: `x`,
          yAxisLabel: `f(x)`,
          ariaLabel: y,
        });
      }));
  }))();
}
G();
export {
  U as RationalLimitsAtInfinityCaption,
  H as RationalLimitsAtInfinityControls,
  W as RationalLimitsAtInfinityVisualization,
};
//# sourceMappingURL=visualization-e8b9a1a0b6c3.js.map
