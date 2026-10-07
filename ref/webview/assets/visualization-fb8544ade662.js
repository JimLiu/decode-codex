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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  n as v,
  t as y,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as b,
  c as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-7ecafb9fbe11.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      y(),
      E(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--text-secondary)`),
      (N = `var(--learning-block-accent-surface)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-accent)`),
      (I = 100),
      (L = 0.9),
      (R = 0.68),
      (z = (e, t) => {
        switch (t) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.enzymeInhibition.inhibitor.none`,
              defaultMessage: `Off`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.enzymeInhibition.inhibitor.high`,
              defaultMessage: `High`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.enzymeInhibition.inhibitor.low`,
              defaultMessage: `Low`,
            });
        }
      }),
      (B = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = n.formatNumber(i.safeValues.relativeSubstrateConcentration, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          o = (e) =>
            n.formatNumber(e, { style: `percent`, maximumFractionDigits: 0 });
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            children:
              i.safeValues.inhibitorLevel === `none`
                ? (0, k.jsx)(t, {
                    id: `learningBlock.enzymeInhibition.caption.noInhibitor`,
                    defaultMessage: `At substrate concentration {substrate}, both models follow the no-inhibitor curve at {rate} of maximum`,
                    values: { substrate: a, rate: o(i.competitiveRate) },
                  })
                : (0, k.jsx)(t, {
                    id: `learningBlock.enzymeInhibition.caption.inhibited`,
                    defaultMessage: `At substrate {substrate}, competitive reaches {competitiveRate} of maximum; noncompetitive reaches {noncompetitiveRate}`,
                    values: {
                      substrate: a,
                      competitiveRate: o(i.competitiveRate),
                      noncompetitiveRate: o(i.noncompetitiveRate),
                    },
                  }),
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = x(e),
          s = (e) => {
            (0, O.startTransition)(() => {
              n(
                (t) => x({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.enzymeInhibition.controlsDescription`,
            defaultMessage: `Use the same substrate concentration and inhibitor level to compare competitive inhibition at the active site with pure noncompetitive inhibition at an allosteric site.`,
          }),
          children: (0, k.jsx)(p, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.enzymeInhibition.substrateVariable`,
                  defaultMessage: `Substrate`,
                }),
                variableFormat: `text`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.relativeSubstrateConcentration,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.enzymeInhibition.substrateControl`,
                  defaultMessage: `Relative substrate concentration`,
                }),
                onChange: (e) => s({ relativeSubstrateConcentration: e }),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.enzymeInhibition.inhibitorVariable`,
                  defaultMessage: `Inhibitor`,
                }),
                variableFormat: `text`,
                min: 0,
                max: C.length - 1,
                step: 1,
                value: w(a.inhibitorLevel),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.enzymeInhibition.inhibitorControl`,
                  defaultMessage: `Inhibitor level`,
                }),
                options: C.map((e, t) => ({ value: t, label: z(i, e) })),
                onChange: (e) => s({ inhibitorLevel: C[Math.round(e)] ?? D }),
              },
            ],
          }),
        });
      }),
      (H = (e, t) =>
        Array.from({ length: 71 }, (n, r) => {
          let i = (r / 70) * 14;
          return { x: i, y: b(i, t, e) * I };
        })),
      (U = ({ centerX: e, centerY: t, element: n }) =>
        (0, k.jsx)(`path`, {
          "data-enzyme-element": n,
          d: [
            `M ${e - 48} ${t + 31}`,
            `C ${e - 62} ${t + 12}, ${e - 55} ${t - 23}, ${e - 28} ${t - 31}`,
            `C ${e - 18} ${t - 34}, ${e - 18} ${t - 12}, ${e} ${t - 12}`,
            `C ${e + 18} ${t - 12}, ${e + 18} ${t - 34}, ${e + 28} ${t - 31}`,
            `C ${e + 58} ${t - 20}, ${e + 61} ${t + 15}, ${e + 45} ${t + 34}`,
            `C ${e + 23} ${t + 51}, ${e - 27} ${t + 51}, ${e - 48} ${t + 31} Z`,
          ].join(` `),
          fill: N,
        })),
      (W = ({ element: e, x: t, y: n, opacity: r = 1 }) =>
        (0, k.jsx)(`path`, {
          "data-enzyme-element": e,
          d: `M ${t - 8} ${n + 7} V ${n - 2} A 8 8 0 0 1 ${t + 8} ${n - 2} V ${n + 7} Z`,
          fill: P,
          opacity: r,
        })),
      (G = ({ element: e, x: t, y: n, opacity: r = 1 }) =>
        (0, k.jsx)(`path`, {
          "data-enzyme-element": e,
          d: `M ${t} ${n - 9} L ${t + 8} ${n - 4} L ${t + 8} ${n + 5} L ${t} ${n + 10} L ${t - 8} ${n + 5} L ${t - 8} ${n - 4} Z`,
          fill: F,
          opacity: r,
        })),
      (K = ({ children: e, color: t, subtitle: n, title: r }) =>
        (0, k.jsxs)(`section`, {
          className: `flex min-w-0 flex-col items-center text-center`,
          children: [
            (0, k.jsxs)(`div`, {
              className: `min-h-8`,
              children: [
                (0, k.jsx)(`p`, {
                  className: `text-xs font-semibold`,
                  style: { color: t },
                  children: r,
                }),
                (0, k.jsx)(`p`, {
                  className: `text-token-text-secondary text-xs`,
                  children: n,
                }),
              ],
            }),
            (0, k.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-12 w-full overflow-visible`,
              viewBox: `0 0 160 104`,
              children: e,
            }),
          ],
        })),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, O.useDeferredValue)(e),
          a = (0, O.useMemo)(
            () => S(i),
            [i.inhibitorLevel, i.relativeSubstrateConcentration],
          ),
          o = t === `thumbnail`,
          { isWideLayout: s, visualizationRef: c } = v({
            disabled: o,
            minWidth: 640,
          }),
          { inhibitorLevel: l, relativeSubstrateConcentration: u } =
            a.safeValues,
          d = l !== `none`,
          f = u > 0,
          p = w(l),
          m = f ? Math.min(4, Math.ceil(u / 2.5)) : 0,
          g = f && (!d || u >= 1.4 + p * 1.2),
          y = H(`competitive`, l),
          b = H(`noncompetitive`, l),
          x = H(`uninhibited`, `none`),
          C = (e) =>
            n.formatNumber(e, { style: `percent`, maximumFractionDigits: 0 }),
          T = (e) =>
            n.formatNumber(e, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            }),
          E = C(a.competitiveRate),
          D = C(a.noncompetitiveRate),
          N = Math.abs(a.competitiveRate - a.noncompetitiveRate) < 1e-4,
          P = d
            ? n.formatMessage(
                {
                  id: `learningBlock.enzymeInhibition.visualizationDescription`,
                  defaultMessage: `At substrate level {substrate} with a {inhibitorLevel, select, high {high} low {low} other {low}} inhibitor level, competitive inhibition binds at the active site and gives a {competitiveRate} reaction rate, while pure noncompetitive inhibition binds at an allosteric site and gives a {noncompetitiveRate} reaction rate. Raising substrate can overcome competitive inhibition but cannot restore the maximum rate under noncompetitive inhibition.`,
                },
                {
                  substrate: T(u),
                  inhibitorLevel: l,
                  competitiveRate: E,
                  noncompetitiveRate: D,
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.enzymeInhibition.visualizationDescription.noInhibitor`,
                  defaultMessage: `No inhibitor is present at substrate level {substrate}, so both inhibition models match the no-inhibitor curve at a {rate} reaction rate. Raising substrate increases the reaction rate toward its maximum.`,
                },
                { substrate: T(u), rate: E },
              ),
          F = n.formatMessage({
            id: `learningBlock.enzymeInhibition.competitive`,
            defaultMessage: `Competitive`,
          }),
          z = n.formatMessage({
            id: `learningBlock.enzymeInhibition.noncompetitive`,
            defaultMessage: `Noncompetitive`,
          }),
          B = n.formatMessage({
            id: `learningBlock.enzymeInhibition.activeSiteBinding`,
            defaultMessage: `Binds at active site`,
          }),
          V = n.formatMessage({
            id: `learningBlock.enzymeInhibition.allostericSiteBinding`,
            defaultMessage: `Binds at allosteric site`,
          }),
          q = n.formatMessage({
            id: `learningBlock.enzymeInhibition.noInhibitor`,
            defaultMessage: `No inhibitor`,
          }),
          J = n.formatMessage({
            id: `learningBlock.enzymeInhibition.substrateAxis`,
            defaultMessage: `Substrate concentration`,
          }),
          Y = n.formatMessage({
            id: `learningBlock.enzymeInhibition.rateAxis`,
            defaultMessage: `Reaction rate (%)`,
          }),
          X = [
            {
              id: `uninhibited-rate-curve`,
              kind: `polyline`,
              points: x,
              stroke: M,
              strokeWidth: 2.6,
              opacity: d ? 0.72 : 1,
            },
            ...(d
              ? [
                  {
                    id: `competitive-rate-curve`,
                    kind: `polyline`,
                    points: y,
                    stroke: A,
                    strokeWidth: 2.8,
                  },
                  {
                    id: `noncompetitive-rate-curve`,
                    kind: `polyline`,
                    points: b,
                    stroke: j,
                    strokeWidth: 2.8,
                  },
                ]
              : []),
          ],
          Z = N
            ? [
                {
                  x: u,
                  y: a.competitiveRate * I,
                  appearance: {
                    fill: M,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1.5,
                    radius: 4.2,
                  },
                },
              ]
            : [
                {
                  x: u,
                  y: a.competitiveRate * I,
                  appearance: {
                    fill: A,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1.5,
                    radius: 4.2,
                  },
                },
                {
                  x: u,
                  y: a.noncompetitiveRate * I,
                  appearance: {
                    fill: j,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1.5,
                    radius: 4.2,
                  },
                },
              ],
          Q = f
            ? [
                {
                  from: { x: u, y: 0 },
                  to: { x: u, y: I },
                  kind: `guide`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 1.2,
                  strokeDasharray: `4 4`,
                  opacity: 0.38,
                },
              ]
            : [],
          ee = o
            ? void 0
            : [
                { label: q, stroke: M },
                { label: F, stroke: A, active: d },
                { label: z, stroke: j, active: d },
              ],
          $ = (0, k.jsx)(h, {
            ..._(t),
            canvasSize: o
              ? void 0
              : { width: s ? 720 : 360, height: s ? 120 : 145, padding: 0 },
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 14, yMin: 0, yMax: I },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: X,
            segments: Q,
            points: Z,
            legend: ee,
            ariaLabel: P,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: o ? 1.25 : 1,
            xAxisLabel: o ? void 0 : J,
            yAxisLabel: o ? void 0 : Y,
            formatCoordinateValue: (e) =>
              n.formatNumber(e, { maximumFractionDigits: 1, useGrouping: !1 }),
          });
        return o
          ? (0, k.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center overflow-hidden`,
              children: (0, k.jsx)(`div`, {
                "data-enzyme-element": `rate-plot`,
                "data-enzyme-series-count": X.length,
                "data-enzyme-rate-marker-count": Z.length,
                className: `h-full w-full`,
                children: $,
              }),
            })
          : (0, k.jsxs)(`div`, {
              ref: c,
              className: `text-token-text-primary flex w-full flex-col gap-1`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `grid shrink-0 grid-cols-2 gap-4`,
                  children: [
                    (0, k.jsxs)(K, {
                      color: A,
                      subtitle: B,
                      title: F,
                      children: [
                        (0, k.jsx)(U, {
                          centerX: 80,
                          centerY: 48,
                          element: `competitive-enzyme`,
                        }),
                        Array.from({ length: m }, (e, t) =>
                          (0, k.jsx)(
                            W,
                            {
                              element: `competitive-free-substrate-${t + 1}`,
                              x: 32 + t * 28,
                              y: 14 - (t % 2) * 6,
                              opacity: t === 0 && !g ? R : L,
                            },
                            `competitive-substrate-${t}`,
                          ),
                        ),
                        g
                          ? (0, k.jsx)(W, {
                              element: `competitive-active-site-substrate`,
                              x: 80,
                              y: 28,
                            })
                          : null,
                        d
                          ? (0, k.jsx)(G, {
                              element: g
                                ? `competitive-free-inhibitor`
                                : `competitive-active-site-inhibitor`,
                              x: g ? 136 : 80,
                              y: g ? 20 : 28,
                              opacity: g ? 0.72 : 1,
                            })
                          : null,
                      ],
                    }),
                    (0, k.jsxs)(K, {
                      color: j,
                      subtitle: V,
                      title: z,
                      children: [
                        (0, k.jsx)(U, {
                          centerX: 80,
                          centerY: 48,
                          element: `noncompetitive-enzyme`,
                        }),
                        Array.from({ length: m }, (e, t) =>
                          (0, k.jsx)(
                            W,
                            {
                              element: `noncompetitive-free-substrate-${t + 1}`,
                              x: 32 + t * 28,
                              y: 14 - (t % 2) * 6,
                              opacity: L,
                            },
                            `noncompetitive-substrate-${t}`,
                          ),
                        ),
                        f
                          ? (0, k.jsx)(W, {
                              element: `noncompetitive-active-site-substrate`,
                              x: 80,
                              y: 28,
                            })
                          : null,
                        d
                          ? (0, k.jsx)(G, {
                              element: `noncompetitive-allosteric-site-inhibitor`,
                              x: 136,
                              y: 56,
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, k.jsx)(`div`, {
                  "data-enzyme-element": `rate-plot`,
                  "data-enzyme-series-count": X.length,
                  "data-enzyme-rate-marker-count": Z.length,
                  className: `min-h-0 flex-1`,
                  children: $,
                }),
              ],
            });
      }));
  }))();
}
J();
export {
  B as EnzymeInhibitionRateEffectsCaption,
  V as EnzymeInhibitionRateEffectsControls,
  q as EnzymeInhibitionRateEffectsVisualization,
};
//# sourceMappingURL=visualization-fb8544ade662.js.map
