import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as f,
  i as p,
  n as m,
  t as h,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as v,
  c as y,
  d as b,
  f as x,
  i as S,
  l as C,
  n as w,
  r as T,
  s as E,
  u as D,
} from "./model-a8a79b39391c.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (n(),
      a(),
      u(),
      f(),
      _(),
      D(),
      (O = i()),
      (k = -5.5),
      (A = 5.5),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--text-tertiary)`),
      (F = `color-mix(in srgb, var(--learning-block-accent) 28%, transparent)`),
      (I = (e, t, n = 2) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (L = (e, t) => (t < 0.001 ? `<${I(e, 0.001, 3)}` : `=${I(e, t, 3)}`)),
      (R = (e, t) =>
        t < 0.001
          ? e.formatMessage(
              {
                id: `learningBlock.pairedTTest.pBelowThresholdAccessible`,
                defaultMessage: `less than {threshold}`,
              },
              { threshold: I(e, 0.001, 3) },
            )
          : I(e, t, 3)),
      (z = ({ values: e, setValues: n }) => {
        let i = r(),
          a = E(e),
          o = i.formatMessage({
            id: `learningBlock.pairedTTest.changeLabel`,
            defaultMessage: `Change`,
          }),
          c = i.formatMessage({
            id: `learningBlock.pairedTTest.spreadLabel`,
            defaultMessage: `Spread`,
          });
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.pairedTTest.controlsDescription`,
            defaultMessage: `Adjust the common after-minus-before change and the spread of the paired differences. The number and identity of pairs stay fixed.`,
          }),
          children: (0, O.jsx)(d, {
            inputs: [
              l(
                `commonChange`,
                { ...w, variable: o, variableFormat: `text` },
                a,
                n,
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.pairedTTest.changeAriaLabel`,
                    defaultMessage: `Common after-minus-before change`,
                  }),
                },
              ),
              l(
                `differenceSpread`,
                { ...S, variable: c, variableFormat: `text` },
                a,
                n,
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.pairedTTest.spreadAriaLabel`,
                    defaultMessage: `Spread of paired differences`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i =
            n.alternative === `greater`
              ? `> 0`
              : n.alternative === `less`
                ? `< 0`
                : `\\ne 0`;
        return (0, O.jsxs)(c, {
          reserveLines: 2,
          children: [
            (0, O.jsx)(o, {
              format: `katex`,
              content: `\\bar d=${I(t, n.meanDifference)},\\quad s_d=${I(t, n.differenceSpread)},\\quad SE=${I(t, n.standardError)}`,
            }),
            (0, O.jsx)(o, {
              format: `katex`,
              content: `t_{${n.degreesOfFreedom}}=${I(t, n.tStatistic)},\\quad p${L(t, n.pValue)}\\;(H_A:\\mu_d${i})`,
            }),
            n.number_of_pairs <= 6
              ? (0, O.jsx)(o, {
                  content: t.formatMessage(
                    {
                      id: `learningBlock.pairedTTest.smallSampleCondition`,
                      defaultMessage: `{pairs, plural, one {# pair} other {# pairs}}: roughly normal, independent differences`,
                    },
                    { pairs: n.number_of_pairs },
                  ),
                })
              : null,
          ],
        });
      }),
      (V = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = E(e),
          o = n === `thumbnail`,
          { isWideLayout: s, visualizationRef: c } = g({
            disabled: o,
            minWidth: 520,
          }),
          l = Math.max(k, Math.min(A, a.tStatistic)),
          u = Math.abs(a.tStatistic) > A,
          d = Math.abs(l),
          f = (
            a.alternative === `greater`
              ? [[l, A]]
              : a.alternative === `less`
                ? [[k, l]]
                : [
                    [k, -d],
                    [d, A],
                  ]
          ).map(([e, t]) => ({
            points: C(a.degreesOfFreedom, e, t),
            fill: F,
            opacity: 1,
          })),
          _ = a.pairs.map((e) => ({
            from: { x: 0, y: e.before },
            to: { x: 1, y: e.after },
            stroke: P,
            strokeWidth: o ? 1.5 : 1.2,
            opacity: o ? 0.85 : 0.65,
          })),
          S = [
            {
              from: { x: l, y: 0 },
              to: { x: l, y: x(l, a.degreesOfFreedom) },
              stroke: N,
              strokeWidth: 2,
            },
            ...(a.alternative === `two-sided` && d > 0
              ? [
                  {
                    from: { x: -l, y: 0 },
                    to: { x: -l, y: x(l, a.degreesOfFreedom) },
                    stroke: P,
                    strokeWidth: 1.5,
                    strokeDasharray: `3 3`,
                  },
                ]
              : []),
            ...(u
              ? [
                  {
                    from: { x: Math.sign(a.tStatistic) * 4.3, y: 0.1 },
                    to: { x: Math.sign(a.tStatistic) * 5.25, y: 0.1 },
                    stroke: N,
                    strokeWidth: 1.8,
                    endMarker: `arrow`,
                  },
                  ...(a.alternative === `two-sided`
                    ? [
                        {
                          from: { x: -Math.sign(a.tStatistic) * 4.3, y: 0.1 },
                          to: { x: -Math.sign(a.tStatistic) * 5.25, y: 0.1 },
                          stroke: P,
                          strokeWidth: 1.4,
                          strokeDasharray: `3 3`,
                          endMarker: `arrow`,
                        },
                      ]
                    : []),
                ]
              : []),
          ],
          w =
            a.alternative === `two-sided`
              ? i.formatMessage({
                  id: `learningBlock.pairedTTest.bothTails`,
                  defaultMessage: `both tails`,
                })
              : a.alternative === `greater`
                ? i.formatMessage({
                    id: `learningBlock.pairedTTest.rightTail`,
                    defaultMessage: `the right tail`,
                  })
                : i.formatMessage({
                    id: `learningBlock.pairedTTest.leftTail`,
                    defaultMessage: `the left tail`,
                  }),
          D = i.formatMessage(
            {
              id: `learningBlock.pairedTTest.visualizationDescription`,
              defaultMessage: `Paired before-and-after plot for {pairs, plural, one {# pair} other {# pairs}}. The mean after-minus-before difference is {mean}, the difference spread is {spread}, and t with {degrees, plural, one {# degree of freedom} other {# degrees of freedom}} is {t}. The null curve shades {tail}, giving p {p}. {scale} Independent pairs are assumed; the distributional condition applies to the paired differences.`,
            },
            {
              pairs: a.number_of_pairs,
              mean: I(i, a.meanDifference),
              spread: I(i, a.differenceSpread),
              degrees: a.degreesOfFreedom,
              t: I(i, a.tStatistic),
              tail: w,
              p: R(i, a.pValue),
              scale: u
                ? i.formatMessage({
                    id: `learningBlock.pairedTTest.offScaleAccessible`,
                    defaultMessage: `The observed statistic lies beyond the displayed axis in the indicated direction.`,
                  })
                : ``,
            },
          );
        return o
          ? (0, O.jsx)(`div`, {
              className: `text-token-text-primary h-full w-full`,
              role: `img`,
              "aria-label": D,
              children: (0, O.jsx)(h, {
                className: `h-full`,
                preserveAspectRatio: `none`,
                presentationMode: `thumbnail`,
                canvasSize: { width: 360, height: 136, padding: 0 },
                svgStyle: { width: `100%`, height: `100%` },
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: -0.2, xMax: 1.2, yMin: v.min, yMax: v.max },
                  equalScale: !1,
                  paddingUnits: 0,
                },
                series: [
                  {
                    kind: `point-collection`,
                    points: a.pairs.map((e) => ({ x: 0, y: e.before })),
                    fill: j,
                    stroke: j,
                    radius: 3.2,
                  },
                  {
                    kind: `point-collection`,
                    points: a.pairs.map((e) => ({ x: 1, y: e.after })),
                    fill: M,
                    stroke: M,
                    radius: 3.2,
                  },
                ],
                segments: _,
                showAxisLabels: !1,
                showCoordinateTooltip: !1,
                targetGridSpacingPx: 160,
                ariaLabel: D,
              }),
            })
          : (0, O.jsxs)(`div`, {
              ref: c,
              className: `text-token-text-primary flex w-full flex-col gap-1`,
              "data-learning-block-wide-width": `full`,
              "data-learning-block-paired-t-test": ``,
              role: `img`,
              "aria-label": D,
              children: [
                (0, O.jsxs)(m, {
                  className: `text-token-text-secondary flex items-center justify-between text-xs font-semibold`,
                  children: [
                    (0, O.jsx)(`span`, {
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.pairedTTest.beforeLabel`,
                        defaultMessage: `Before`,
                      }),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `font-normal`,
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.pairedTTest.pairsLabel`,
                        defaultMessage: `Measurement · {pairs, plural, one {# pair} other {# pairs}}`,
                        values: { pairs: a.number_of_pairs },
                      }),
                    }),
                    (0, O.jsx)(`span`, {
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.pairedTTest.afterLabel`,
                        defaultMessage: `After`,
                      }),
                    }),
                  ],
                }),
                (0, O.jsx)(`div`, {
                  className: `w-full`,
                  children: (0, O.jsx)(h, {
                    canvasSize: s
                      ? { width: 720, height: 136, padding: 0 }
                      : { width: 360, height: 112, padding: 0 },
                    viewport: {
                      mode: `bounds`,
                      bounds: {
                        xMin: -0.16,
                        xMax: 1.16,
                        yMin: v.min,
                        yMax: v.max,
                      },
                      equalScale: !1,
                      paddingUnits: 0,
                    },
                    series: [
                      {
                        kind: `point-collection`,
                        points: a.pairs.map((e) => ({ x: 0, y: e.before })),
                        fill: j,
                        stroke: j,
                        radius: 3.5,
                      },
                      {
                        kind: `point-collection`,
                        points: a.pairs.map((e) => ({ x: 1, y: e.after })),
                        fill: M,
                        stroke: M,
                        radius: 3.5,
                      },
                    ],
                    segments: _,
                    showCoordinateTooltip: !1,
                    targetGridSpacingPx: 110,
                    ariaLabel: D,
                  }),
                }),
                (0, O.jsx)(p, {
                  panels: [
                    {
                      title: i.formatMessage({
                        id: `learningBlock.pairedTTest.differencesTitle`,
                        defaultMessage: `After − before`,
                      }),
                      visualization: (0, O.jsx)(h, {
                        canvasSize: s
                          ? { width: 360, height: 144, padding: 0 }
                          : void 0,
                        viewport: {
                          mode: `bounds`,
                          bounds: {
                            xMin: T.min,
                            xMax: T.max,
                            yMin: -0.72,
                            yMax: 1.02,
                          },
                          equalScale: !1,
                          paddingUnits: 0,
                        },
                        series: [
                          {
                            kind: `point-collection`,
                            points: b(a.differences),
                            fill: N,
                            stroke: N,
                            radius: 3.1,
                          },
                        ],
                        segments: [
                          {
                            from: { x: 0, y: -0.56 },
                            to: { x: 0, y: 0.86 },
                            stroke: P,
                            strokeWidth: 1.4,
                            strokeDasharray: `3 3`,
                          },
                          {
                            from: { x: a.meanDifference, y: -0.55 },
                            to: { x: a.meanDifference, y: 0.82 },
                            stroke: N,
                            strokeWidth: 2,
                          },
                        ],
                        points: [
                          {
                            x: a.meanDifference,
                            y: 0.78,
                            label: I(i, a.meanDifference),
                            variableName: i.formatMessage({
                              id: `learningBlock.pairedTTest.meanDifferencePill`,
                              defaultMessage: `Mean`,
                            }),
                            labelStyle: `derived_pill`,
                          },
                        ],
                        showCoordinateTooltip: !1,
                        ariaLabel: D,
                      }),
                    },
                    {
                      title: i.formatMessage(
                        {
                          id: `learningBlock.pairedTTest.nullTitle`,
                          defaultMessage: `t null · df {degrees}`,
                        },
                        { degrees: a.degreesOfFreedom },
                      ),
                      visualization: (0, O.jsx)(h, {
                        canvasSize: s
                          ? { width: 360, height: 144, padding: 0 }
                          : void 0,
                        viewport: {
                          mode: `bounds`,
                          bounds: { xMin: k, xMax: A, yMin: 0, yMax: 0.45 },
                          equalScale: !1,
                          paddingUnits: 0,
                        },
                        series: [
                          {
                            kind: `polyline`,
                            points: y(a.degreesOfFreedom, k, A),
                            stroke: M,
                            strokeWidth: 2,
                          },
                        ],
                        polygons: f,
                        segments: S,
                        points: [
                          {
                            x: l,
                            y: x(l, a.degreesOfFreedom),
                            label: u
                              ? `t ${a.tStatistic > 0 ? `>` : `<`} ${I(i, a.tStatistic > 0 ? A : k, 1)}`
                              : I(i, a.tStatistic),
                            variableName: u ? void 0 : `t`,
                            ...(Math.abs(l) > 2
                              ? { labelPosition: `above` }
                              : {}),
                            labelStyle: `derived_pill`,
                          },
                        ],
                        showCoordinateTooltip: !1,
                        ariaLabel: D,
                      }),
                    },
                  ],
                }),
              ],
            });
      }));
  }))();
}
H();
export {
  B as PairedTTestCaption,
  z as PairedTTestControls,
  V as PairedTTestVisualization,
};
//# sourceMappingURL=visualization-de5154362025.js.map
