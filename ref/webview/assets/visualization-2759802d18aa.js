import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./linear-679e303fb101.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as ee } from "./math-block-graph-a434ba164e72.js";
import {
  a as _,
  n as v,
  r as te,
  t as ne,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as y, r as b } from "./tokenize-math-block-92dba400da42.js";
import { n as x, t as S } from "./null-throws-c7a886463bcb.js";
import { n as C, t as re } from "./type-ede084b98a92.js";
var w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (re(),
      (w = { min: C.parameters.p.min, max: C.parameters.p.max, step: 0.05 }),
      (T = {
        min: C.parameters.termCount.min,
        max: C.parameters.termCount.max,
        step: 1,
      }),
      (E = {
        p: C.parameters.p.defaultValue,
        termCount: C.parameters.termCount.defaultValue,
      }),
      (D = 1e-9),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e) => (Number.isFinite(e) ? O(e, w.min, w.max) : E.p)),
      (A = (e) =>
        Number.isFinite(e) ? O(Math.round(e), T.min, T.max) : E.termCount),
      (j = (e) => ({ p: k(e.p), termCount: A(e.termCount) })),
      (M = (e) =>
        Math.abs(e - 1) <= D ? `threshold` : e > 1 ? `above` : `below`),
      (N = (e, t) => 1 / e ** +t),
      (P = (e, t) => {
        let n = 0;
        for (let r = 1; r <= t; r += 1) n += N(r, e);
        return n;
      }),
      (F = (e, t) =>
        Math.abs(e - 1) <= D ? Math.log(t) : (t ** (1 - e) - 1) / (1 - e)));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      s(),
      (L = i()),
      n(),
      u(),
      m(),
      y(),
      g(),
      _(),
      S(),
      I(),
      (R = a()),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-color-companion)`),
      (H = x(b(`y = 1 / x ^ p`))),
      (U = [0, 1.12]),
      (W = (e) =>
        `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (G = (e) =>
        e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)),
      (K = (e, t) => {
        let n = v(t);
        return {
          xScale: o()
            .domain(e.xDomain)
            .range([n.padding, n.width - n.padding]),
          yScale: o()
            .domain(e.yDomain)
            .range([n.height - n.padding, n.padding]),
        };
      }),
      (q = ({ p: e, termCount: t, viewport: n, presentationMode: r }) => {
        let { xScale: i, yScale: a } = K(n, r);
        return Array.from({ length: t }, (t, n) => {
          let r = n + 1,
            o = N(r, e);
          return W([
            { x: i(r), y: a(0) },
            { x: i(r), y: a(o) },
            { x: i(r + 1), y: a(o) },
            { x: i(r + 1), y: a(0) },
          ]);
        });
      }),
      (J = ({ p: e, termCount: t, viewport: n, presentationMode: r }) => {
        let { xScale: i, yScale: a } = K(n, r),
          o = Math.max(80, t * 8),
          s = Array.from({ length: o + 1 }, (n, r) => {
            let s = 1 + (t * r) / o;
            return { x: i(s), y: a(N(s, e)) };
          });
        return {
          curvePath: G(s),
          areaPath: W([{ x: i(1), y: a(0) }, ...s, { x: i(t + 1), y: a(0) }]),
        };
      }),
      (Y = (e, t) => {
        switch (t) {
          case `below`:
            return e.formatMessage({
              id: `learningBlock.pSeriesThreshold.diverges`,
              defaultMessage: `Diverges`,
            });
          case `threshold`:
            return e.formatMessage(
              {
                id: `learningBlock.pSeriesThreshold.thresholdDiverges`,
                defaultMessage: `Diverges: {equation}`,
              },
              { equation: `p = 1` },
            );
          case `above`:
            return e.formatMessage({
              id: `learningBlock.pSeriesThreshold.converges`,
              defaultMessage: `Converges`,
            });
        }
      }),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = j(e),
          a = M(i.p),
          o = P(i.p, i.termCount),
          s = F(i.p, i.termCount + 1),
          c = {
            p: n.formatNumber(i.p, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
              useGrouping: !1,
            }),
            termCount: n.formatNumber(i.termCount, {
              maximumFractionDigits: 0,
              useGrouping: !1,
            }),
            partialSum: n.formatNumber(o, {
              maximumFractionDigits: 3,
              useGrouping: !1,
            }),
            upperBound: n.formatNumber(i.termCount + 1, {
              maximumFractionDigits: 0,
              useGrouping: !1,
            }),
            integralArea: n.formatNumber(s, {
              maximumFractionDigits: 3,
              useGrouping: !1,
            }),
          };
        return (0, R.jsx)(p, {
          children: (0, R.jsx)(d, {
            children:
              a === `above`
                ? (0, R.jsx)(t, {
                    id: `learningBlock.pSeriesThreshold.convergentCaption`,
                    defaultMessage: `The p-series converges at p = {p}; for N = {termCount}, sum ≈ {partialSum} and area through x = {upperBound} ≈ {integralArea}.`,
                    values: c,
                  })
                : (0, R.jsx)(t, {
                    id: `learningBlock.pSeriesThreshold.divergentCaption`,
                    defaultMessage: `The p-series diverges at p = {p}; for N = {termCount}, sum ≈ {partialSum} and area through x = {upperBound} ≈ {integralArea}.`,
                    values: c,
                  }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = j(e),
          o = M(a.p),
          s = (e) => {
            (0, L.startTransition)(() => {
              n(
                (t) => j({ ...t, ...e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          l = Y(i, o),
          u = i.formatNumber(a.p, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            useGrouping: !1,
          }),
          d = i.formatNumber(a.termCount, {
            maximumFractionDigits: 0,
            useGrouping: !1,
          });
        return (0, R.jsx)(f, {
          screenReaderContent: (0, R.jsx)(t, {
            id: `learningBlock.pSeriesThreshold.controlsDescription`,
            defaultMessage: `Adjust p around 1 and the number of terms N. The graph compares unit-width upper rectangles for the partial sum with the integral under f of x equals 1 over x to the p.`,
          }),
          children: (0, R.jsx)(h, {
            inputs: [
              {
                variable: `p`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: a.p,
                displayValue: a.p,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.pSeriesThreshold.pControlLabel`,
                  defaultMessage: `Exponent p`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.pSeriesThreshold.pControlValue`,
                    defaultMessage: `{variable} equals {value}; {verdict}`,
                  },
                  { variable: `p`, value: u, verdict: l },
                ),
                onChange: (e) => s({ p: e }),
              },
              {
                variable: `N`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.termCount,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.pSeriesThreshold.termCountControlLabel`,
                  defaultMessage: `Number of visible terms`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.pSeriesThreshold.termCountControlValue`,
                    defaultMessage: `{count} visible terms`,
                  },
                  { count: d },
                ),
                onChange: (e) => s({ termCount: e }),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, L.useDeferredValue)(e),
          o = j(a),
          s = M(o.p),
          c = Y(i, s),
          l = n === `thumbnail`,
          u = Math.max(0.25, o.termCount * 0.025),
          d = [1 - u, o.termCount + 1 + u],
          f = (0, L.useMemo)(
            () => ne(H, { p: o.p }, { xDomain: d, yDomain: U }, n),
            [n, o.p, o.termCount],
          ),
          p = (0, L.useMemo)(
            () => (f ? q({ ...o, viewport: f, presentationMode: n }) : []),
            [f, n, o],
          ),
          m = (0, L.useMemo)(
            () =>
              f
                ? J({ ...o, viewport: f, presentationMode: n })
                : { curvePath: ``, areaPath: `` },
            [f, n, o],
          ),
          h = P(o.p, o.termCount),
          g = F(o.p, o.termCount + 1),
          _ = i.formatNumber(o.p, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            useGrouping: !1,
          }),
          v = i.formatNumber(o.termCount, {
            maximumFractionDigits: 0,
            useGrouping: !1,
          }),
          y = i.formatNumber(o.termCount + 1, {
            maximumFractionDigits: 0,
            useGrouping: !1,
          }),
          b = i.formatNumber(h, { maximumFractionDigits: 3, useGrouping: !1 }),
          x = i.formatNumber(g, { maximumFractionDigits: 3, useGrouping: !1 }),
          S =
            s === `above`
              ? i.formatMessage({
                  id: `learningBlock.pSeriesThreshold.compactConverges`,
                  defaultMessage: `Converges`,
                })
              : i.formatMessage({
                  id: `learningBlock.pSeriesThreshold.compactDiverges`,
                  defaultMessage: `Diverges`,
                });
        if (!f) return null;
        let C = i.formatMessage(
          {
            id: `learningBlock.pSeriesThreshold.visualizationDescription`,
            defaultMessage: `P-series comparison graph for p equals {p}, showing {termCountCount, plural, one {{termCount} unit-width upper rectangle} other {{termCount} unit-width upper rectangles}} for the partial sum and the area under f of x equals 1 over x to the p from 1 to {upperBound}. Partial sum {partialSum}. Integral area {integralArea}. Verdict: {verdict}.`,
          },
          {
            termCountCount: Math.round(o.termCount),
            p: _,
            termCount: v,
            partialSum: b,
            upperBound: y,
            integralArea: x,
            verdict: c,
          },
        );
        return (0, R.jsxs)(`div`, {
          className: `flex h-full w-full min-w-0 flex-col overflow-hidden`,
          children: [
            !l &&
              (0, R.jsxs)(`div`, {
                className: `text-token-text-secondary flex min-h-8 shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-1 text-xs leading-4 max-sm:hidden`,
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `flex max-w-full min-w-0 items-center gap-2`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: `h-0.5 w-4 shrink-0 rounded-full`,
                        style: { background: z },
                      }),
                      (0, R.jsx)(`span`, {
                        className: `whitespace-nowrap`,
                        children: `y = 1/xᵖ`,
                      }),
                    ],
                  }),
                  (0, R.jsxs)(`span`, {
                    className: `flex max-w-full min-w-0 items-center gap-2`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: `h-2 w-4 shrink-0 rounded-sm border`,
                        style: {
                          borderColor: B,
                          background: `color-mix(in srgb, ${B} 20%, transparent)`,
                        },
                      }),
                      (0, R.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, R.jsx)(t, {
                          id: `learningBlock.pSeriesThreshold.rectanglesLegend`,
                          defaultMessage: `Term rectangles`,
                        }),
                      }),
                    ],
                  }),
                  (0, R.jsxs)(`span`, {
                    className: `flex max-w-full min-w-0 items-center gap-2`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: `h-2 w-4 shrink-0 rounded-sm`,
                        style: {
                          background: `color-mix(in srgb, ${V} 28%, transparent)`,
                        },
                      }),
                      (0, R.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, R.jsx)(t, {
                          id: `learningBlock.pSeriesThreshold.integralAreaLegend`,
                          defaultMessage: `Integral area`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            (0, R.jsx)(`div`, {
              className: l
                ? `min-h-0 flex-1 px-2`
                : `min-h-0 flex-1 px-6 pt-12 sm:pt-0`,
              children: (0, R.jsx)(ee, {
                ...te(n),
                viewport: f,
                series: [
                  {
                    id: `comparison-area`,
                    paths: [m.areaPath],
                    fill: V,
                    stroke: `none`,
                    opacity: 0.28,
                  },
                  {
                    id: `rectangles`,
                    paths: [p.join(` `)],
                    fill: B,
                    stroke: B,
                    strokeWidth: l ? 1.2 : 0.9,
                    opacity: 0.2,
                  },
                  {
                    id: `curve`,
                    paths: [m.curvePath],
                    stroke: z,
                    strokeWidth: l ? 2.6 : 2.2,
                    opacity: 0.98,
                  },
                ],
                points: [],
                ariaLabel: C,
                showAxisLabels: !l,
                showHoverTooltip: !1,
                seriesStrokeWidthScale: l ? 1.25 : 1,
              }),
            }),
            !l &&
              (0, R.jsxs)(`div`, {
                className: `text-token-text-secondary grid min-h-10 shrink-0 grid-cols-3 items-center gap-2 px-6 py-2 text-center text-xs leading-4 tabular-nums`,
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `min-w-0 whitespace-nowrap`,
                    children: [
                      (0, R.jsx)(t, {
                        id: `learningBlock.pSeriesThreshold.partialSumLabel`,
                        defaultMessage: `Sum`,
                      }),
                      ` `,
                      `≈`,
                      ` `,
                      (0, R.jsx)(`strong`, {
                        className: `text-token-text-primary font-semibold`,
                        children: b,
                      }),
                    ],
                  }),
                  (0, R.jsx)(`strong`, {
                    className: `text-token-text-primary min-w-0 font-semibold break-words`,
                    children: S,
                  }),
                  (0, R.jsxs)(`span`, {
                    className: `min-w-0 whitespace-nowrap`,
                    children: [
                      (0, R.jsx)(t, {
                        id: `learningBlock.pSeriesThreshold.integralAreaValueLabel`,
                        defaultMessage: `Area`,
                      }),
                      ` `,
                      `≈`,
                      ` `,
                      (0, R.jsx)(`strong`, {
                        className: `text-token-text-primary font-semibold`,
                        children: x,
                      }),
                    ],
                  }),
                ],
              }),
          ],
        });
      }));
  }))();
}
$();
export {
  X as PSeriesThresholdCaption,
  Z as PSeriesThresholdControls,
  Q as PSeriesThresholdVisualization,
};
//# sourceMappingURL=visualization-2759802d18aa.js.map
