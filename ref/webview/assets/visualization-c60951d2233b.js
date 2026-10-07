import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as p,
  n as m,
  t as h,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
var g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((g = 1.96),
      (_ = 0.48),
      (v = (e, t, n) => Math.min(n, Math.max(t, e))),
      (y = [
        { name: `Study A`, effect: -0.3, standardError: 0.32 },
        { name: `Study B`, effect: 0.08, standardError: 0.2 },
        { name: `Study C`, effect: 0.42, standardError: 0.26 },
        { name: `Study D`, effect: -0.05, standardError: 0.28 },
      ]),
      (b = (e) => (e !== 0 && Math.abs(e) < 0.005 ? 4 : 2)),
      (x = (e, t) => Math.sqrt(e) * t),
      (S = (e) => {
        let t = e.map((e) => e * 100),
          n = t.map(Math.floor),
          r = 100 - n.reduce((e, t) => e + t, 0);
        return (
          t
            .map((e, t) => ({ index: t, fraction: e - n[t] }))
            .sort((e, t) => t.fraction - e.fraction || e.index - t.index)
            .slice(0, r)
            .forEach(({ index: e }) => {
              n[e] += 1;
            }),
          n
        );
      }),
      (C = (e) => ({
        focalEffect: Number.isFinite(e.focalEffect)
          ? v(e.focalEffect, -0.65, 0.65)
          : 0.55,
        focalPrecision: Number.isFinite(e.focalPrecision)
          ? v(e.focalPrecision, 1, 9)
          : 4,
      })),
      (w = (e) => {
        let { focalEffect: t, focalPrecision: n } = C(e),
          r = _ / Math.sqrt(n),
          i = [
            ...y.map((e) => ({ ...e, focal: !1 })),
            { name: `Focal study`, effect: t, standardError: r, focal: !0 },
          ],
          a = i.reduce((e, t) => e + 1 / t.standardError ** 2, 0),
          o = i.map((e) => {
            let t = 1 / e.standardError ** 2;
            return {
              ...e,
              lower: e.effect - g * e.standardError,
              upper: e.effect + g * e.standardError,
              weight: t,
              weightShare: t / a,
            };
          }),
          s = S(o.map((e) => e.weightShare)),
          c = o.map((e, t) => ({ ...e, displayWeightPercent: s[t] })),
          l = c.reduce((e, t) => e + t.weight * t.effect, 0) / a,
          u = 1 / Math.sqrt(a),
          d = l - g * u,
          f = l + g * u;
        return {
          focalEffect: t,
          focalPrecision: n,
          studies: c,
          pooledEffect: l,
          pooledStandardError: u,
          pooledLower: d,
          pooledUpper: f,
          pooledIncludesZero: d <= 0 && f >= 0,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((E = i()),
      n(),
      o(),
      d(),
      p(),
      T(),
      (D = a()),
      (O = -1.7),
      (k = 1.7),
      (A = 28),
      (j = 72),
      (M = 36),
      (N = 14),
      (P = `minmax(72px,96px) minmax(0,1fr) minmax(48px,56px)`),
      (F = (e, t) => {
        let n = Object.is(t, -0) ? 0 : t,
          r = b(n);
        return e.formatNumber(n, {
          minimumFractionDigits: r,
          maximumFractionDigits: r,
          signDisplay: `exceptZero`,
          useGrouping: !1,
        });
      }),
      (I = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 0,
        })),
      (L = (e, t, n) => {
        let r = n < 0.1 ? 2 : 1;
        return e.formatNumber(t, {
          minimumFractionDigits: r,
          maximumFractionDigits: r,
          useGrouping: !1,
        });
      }),
      (R = (e, t) => {
        let n = new Intl.NumberFormat(e.locale).formatToParts(-1234.5),
          r = n.find((e) => e.type === `decimal`)?.value ?? `.`,
          i = n.find((e) => e.type === `group`)?.value,
          a = n.find((e) => e.type === `minusSign`)?.value ?? `-`,
          o = t
            .replaceAll(i ?? `\0`, ``)
            .replaceAll(r, `.`)
            .replaceAll(a, `-`)
            .replaceAll(`−`, `-`)
            .replaceAll(/\s/gu, ``);
        return Number(o);
      }),
      (z = (e, t) =>
        e.map((e, n) => ({
          id: `interval-${e.name}`,
          kind: `line-segment`,
          from: { x: e.lower, y: t - n - 0.5 },
          to: { x: e.upper, y: t - n - 0.5 },
          stroke: e.focal
            ? `var(--learning-block-accent)`
            : `var(--learning-block-color-primary)`,
          strokeWidth: e.focal ? 2.5 : 2,
        }))),
      (B = ({
        plotWidth: e,
        plotHeight: t,
        rowCount: n,
        squareScale: r,
        state: i,
        studies: a,
      }) => {
        let o = 3.4 / e,
          s = n / t,
          c = a.map((e, t) => {
            let i = x(e.weightShare, r),
              a = (i * o) / 2,
              c = (i * s) / 2,
              l = n - t - 0.5;
            return {
              points: [
                { x: e.effect - a, y: l - c },
                { x: e.effect + a, y: l - c },
                { x: e.effect + a, y: l + c },
                { x: e.effect - a, y: l + c },
              ],
              fill: e.focal
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`,
            };
          }),
          l = 0.5,
          u = Math.min(0.28, 10 * s);
        return [
          ...c,
          {
            points: [
              { x: i.pooledLower, y: l },
              { x: i.pooledEffect, y: l + u },
              { x: i.pooledUpper, y: l },
              { x: i.pooledEffect, y: l - u },
            ],
            fill: `var(--learning-block-color-secondary)`,
          },
        ];
      }),
      (V = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = w(e),
          o = n === `thumbnail`,
          s = a.studies[a.studies.length - 1],
          c = (0, E.useRef)(null),
          [l, u] = (0, E.useState)(180);
        (0, E.useLayoutEffect)(() => {
          let e = c.current;
          if (!e) return;
          let t = new ResizeObserver(([e]) => {
            let t = Math.max(1, Math.round(e.contentRect.width));
            u((e) => (e === t ? e : t));
          });
          return (t.observe(e), () => t.disconnect());
        }, []);
        let d = a.pooledIncludesZero
            ? i.formatMessage({
                id: `learningBlock.metaAnalysis.includes`,
                defaultMessage: `includes`,
              })
            : i.formatMessage({
                id: `learningBlock.metaAnalysis.excludes`,
                defaultMessage: `does not include`,
              }),
          f = i.formatMessage(
            t(
              o
                ? {
                    id: `learningBlock.metaAnalysis.thumbnailAria`,
                    defaultMessage: `Compact forest plot showing the focal study, two comparison studies, the no-effect line, and the pooled diamond. The focal study has {weight} of the inverse-variance weight. The pooled 95 percent confidence interval runs from {pooledLower} to {pooledUpper} and {relation} zero.`,
                  }
                : {
                    id: `learningBlock.metaAnalysis.plotAria`,
                    defaultMessage: `Forest plot of five comparable studies. The focal study estimate is {focalEffect}, with a 95 percent confidence interval from {focalLower} to {focalUpper} and {weight} of the inverse-variance weight. The pooled estimate is {pooledEffect}, with a 95 percent confidence interval from {pooledLower} to {pooledUpper}; this interval {relation} the no-effect value zero. The other study estimates remain visible for comparison.`,
                  },
            ),
            {
              focalEffect: F(i, s.effect),
              focalLower: F(i, s.lower),
              focalUpper: F(i, s.upper),
              weight: I(i, s.displayWeightPercent),
              pooledEffect: F(i, a.pooledEffect),
              pooledLower: F(i, a.pooledLower),
              pooledUpper: F(i, a.pooledUpper),
              relation: d,
            },
          );
        if (o) {
          let e = [a.studies[0], a.studies[2], s],
            t = e.length + 1;
          return (0, D.jsx)(`div`, {
            className: `h-full w-full`,
            children: (0, D.jsx)(h, {
              ariaLabel: f,
              canvasSize: { width: j, height: j, padding: 0 },
              viewport: {
                mode: `bounds`,
                bounds: { xMin: O, xMax: k, yMin: 0, yMax: t },
                paddingUnits: 0,
                equalScale: !1,
              },
              series: z(e, t),
              polygons: B({
                plotWidth: j,
                plotHeight: j,
                rowCount: t,
                squareScale: N,
                state: a,
                studies: e,
              }),
              segments: [
                {
                  kind: `guide`,
                  from: { x: 0, y: 0 },
                  to: { x: 0, y: t },
                  strokeDasharray: `3 3`,
                },
              ],
              axisStroke: `transparent`,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              targetGridSpacingPx: 999,
              presentationMode: `thumbnail`,
              svgStyle: { height: `100%`, width: `100%` },
            }),
          });
        }
        let p = a.studies.length + 1,
          g = p * A;
        return (0, D.jsx)(`div`, {
          "data-learning-block-time-loop": !0,
          className: `text-token-text-primary w-full`,
          children: (0, D.jsxs)(m, {
            children: [
              (0, D.jsxs)(`div`, {
                className: `grid items-end gap-x-2 text-xs`,
                style: { gridTemplateColumns: P },
                children: [
                  (0, D.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: i.formatMessage({
                      id: `learningBlock.metaAnalysis.studyHeader`,
                      defaultMessage: `Study`,
                    }),
                  }),
                  (0, D.jsx)(`span`, {
                    className: `text-token-text-secondary text-center font-semibold`,
                    children: i.formatMessage({
                      id: `learningBlock.metaAnalysis.effectHeader`,
                      defaultMessage: `95% CI`,
                    }),
                  }),
                  (0, D.jsx)(`span`, {
                    className: `text-token-text-secondary text-right font-semibold`,
                    children: i.formatMessage({
                      id: `learningBlock.metaAnalysis.weightHeader`,
                      defaultMessage: `Weight`,
                    }),
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: `mt-1 grid gap-x-2`,
                style: { gridTemplateColumns: P },
                children: [
                  (0, D.jsxs)(`div`, {
                    className: `grid grid-rows-6`,
                    children: [
                      a.studies.map((e) =>
                        (0, D.jsx)(
                          `span`,
                          {
                            className: e.focal
                              ? `flex items-center text-xs font-semibold text-[var(--learning-block-accent)]`
                              : `text-token-text-secondary flex items-center text-xs`,
                            children: e.focal
                              ? i.formatMessage({
                                  id: `learningBlock.metaAnalysis.focalStudy`,
                                  defaultMessage: `Focal`,
                                })
                              : i.formatMessage(
                                  {
                                    id: `learningBlock.metaAnalysis.studyName`,
                                    defaultMessage: `Study {letter}`,
                                  },
                                  { letter: e.name.slice(-1) },
                                ),
                          },
                          e.name,
                        ),
                      ),
                      (0, D.jsx)(`span`, {
                        className: `border-token-border-light flex items-center border-t text-xs font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.metaAnalysis.pooled`,
                          defaultMessage: `Pooled`,
                        }),
                      }),
                    ],
                  }),
                  (0, D.jsx)(`div`, {
                    ref: c,
                    className: `min-w-0`,
                    children: (0, D.jsx)(h, {
                      ariaLabel: f,
                      canvasSize: { width: l, height: g, padding: 0 },
                      viewport: {
                        mode: `bounds`,
                        bounds: { xMin: O, xMax: k, yMin: 0, yMax: p },
                        paddingUnits: 0,
                        equalScale: !1,
                      },
                      series: z(a.studies, p),
                      polygons: B({
                        plotWidth: l,
                        plotHeight: g,
                        rowCount: p,
                        squareScale: M,
                        state: a,
                        studies: a.studies,
                      }),
                      segments: [
                        {
                          kind: `guide`,
                          from: { x: 0, y: 0 },
                          to: { x: 0, y: p },
                          strokeDasharray: `4 4`,
                        },
                      ],
                      axisStroke: `transparent`,
                      showAxisLabels: !1,
                      showCoordinateTooltip: !1,
                      targetGridSpacingPx: 999,
                      svgStyle: { height: g, width: `100%` },
                    }),
                  }),
                  (0, D.jsxs)(`div`, {
                    className: `grid grid-rows-6`,
                    children: [
                      a.studies.map((e) =>
                        (0, D.jsx)(
                          `span`,
                          {
                            className: e.focal
                              ? `flex items-center justify-end text-xs font-semibold text-[var(--learning-block-accent)]`
                              : `text-token-text-secondary flex items-center justify-end text-xs`,
                            children: I(i, e.displayWeightPercent),
                          },
                          e.name,
                        ),
                      ),
                      (0, D.jsx)(`span`, {
                        className: `border-token-border-light text-token-text-secondary flex items-center justify-end border-t text-xs font-semibold`,
                        children: I(i, 100),
                      }),
                    ],
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: `mt-1 grid gap-x-2`,
                style: { gridTemplateColumns: P },
                children: [
                  (0, D.jsx)(`span`, {}),
                  (0, D.jsxs)(`div`, {
                    className: `text-token-text-tertiary flex items-center justify-between gap-0 text-xs`,
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `whitespace-nowrap`,
                        children: i.formatMessage(
                          {
                            id: `learningBlock.metaAnalysis.leftDirection`,
                            defaultMessage: `←{value}`,
                          },
                          { value: i.formatNumber(O, { useGrouping: !1 }) },
                        ),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `font-semibold`,
                        children: i.formatNumber(0, { useGrouping: !1 }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `text-right whitespace-nowrap`,
                        children: i.formatMessage(
                          {
                            id: `learningBlock.metaAnalysis.rightDirection`,
                            defaultMessage: `{value}→`,
                          },
                          {
                            value: i.formatNumber(k, {
                              signDisplay: `exceptZero`,
                              useGrouping: !1,
                            }),
                          },
                        ),
                      }),
                    ],
                  }),
                  (0, D.jsx)(`span`, {}),
                ],
              }),
            ],
          }),
        });
      }),
      (H = ({ values: e, setValues: t }) => {
        let n = r(),
          i = C(e),
          a = (e, t) => L(n, e, t),
          o = (e) => R(n, e);
        return (0, D.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.metaAnalysis.controlsHelp`,
            defaultMessage: `Adjust the focal study's effect and precision. Its confidence interval, square size, relative weight, and the pooled diamond update while the other study estimates and intervals remain fixed.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              u(`focalEffect`, { min: -0.65, max: 0.65, step: 0.05 }, i, t, {
                variable: n.formatMessage({
                  id: `learningBlock.metaAnalysis.effectVariable`,
                  defaultMessage: `Focal effect`,
                }),
                formatValueForInput: a,
                parseInputValue: o,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.metaAnalysis.effectControl`,
                  defaultMessage: `Focal study effect estimate`,
                }),
              }),
              u(`focalPrecision`, { min: 1, max: 9, step: 0.1 }, i, t, {
                variable: n.formatMessage({
                  id: `learningBlock.metaAnalysis.precisionVariable`,
                  defaultMessage: `Precision`,
                }),
                formatValueForInput: a,
                parseInputValue: o,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.metaAnalysis.precisionControl`,
                  defaultMessage: `Focal study precision`,
                }),
              }),
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let t = r(),
          n = w(e),
          i = n.studies[n.studies.length - 1];
        return (0, D.jsx)(l, {
          children: (0, D.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.metaAnalysis.caption`,
                defaultMessage: `Focal: {weight} weight, 95% CI {focalLower} to {focalUpper}; pooled: {effect}, 95% CI {lower} to {upper} ({relation} 0)`,
              },
              {
                weight: I(t, i.displayWeightPercent),
                focalLower: F(t, i.lower),
                focalUpper: F(t, i.upper),
                effect: F(t, n.pooledEffect),
                lower: F(t, n.pooledLower),
                upper: F(t, n.pooledUpper),
                relation: n.pooledIncludesZero
                  ? t.formatMessage({
                      id: `learningBlock.metaAnalysis.captionIncludes`,
                      defaultMessage: `includes`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.metaAnalysis.captionExcludes`,
                      defaultMessage: `excludes`,
                    }),
              },
            ),
          }),
        });
      }));
  }))();
}
W();
export {
  U as MetaAnalysisCaption,
  H as MetaAnalysisControls,
  V as MetaAnalysisVisualization,
};
//# sourceMappingURL=visualization-c60951d2233b.js.map
