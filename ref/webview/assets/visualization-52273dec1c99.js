import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { a as i, r as a } from "./control-panel-8a714d48e044.js";
import { n as o, t as s } from "./learning-block-katex-c3eca68090f3.js";
import { n as c, r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { a as d, t as f } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as p,
  c as m,
  i as h,
  l as g,
  n as _,
  o as v,
  s as y,
  t as b,
  u as x,
} from "./model-7eb2f6a715c8.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (t(),
      i(),
      l(),
      o(),
      d(),
      x(),
      (S = r()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-companion)`),
      (T = `var(--learning-block-accent)`),
      (E = `var(--learning-block-color-third)`),
      (D = 4.25),
      (O = {
        mode: `bounds`,
        bounds: { xMin: v, xMax: p, yMin: 0, yMax: D },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (k = { width: 480, height: 132, padding: 0 }),
      (A = { width: 160, height: 62, padding: 0 }),
      (j = (e, t) => {
        let n = (t) =>
          e.formatNumber(t, {
            style: `percent`,
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          });
        return t < 5e-4
          ? e.formatMessage(
              {
                id: `learningBlock.typeITypeIIPower.percent.below`,
                defaultMessage: `<{value}`,
              },
              { value: n(0.001) },
            )
          : t > 0.9995
            ? e.formatMessage(
                {
                  id: `learningBlock.typeITypeIIPower.percent.above`,
                  defaultMessage: `>{value}`,
                },
                { value: n(0.999) },
              )
            : n(t);
      }),
      (M = (e, t) => {
        let n = e.formatNumberToParts(12345.6),
          r = n.find((e) => e.type === `group`)?.value ?? `,`,
          i = n.find((e) => e.type === `decimal`)?.value ?? `.`;
        return Number.parseFloat(
          t.replaceAll(r, ``).replace(i, `.`).replaceAll(`−`, `-`),
        );
      }),
      (N = (e, t, n, r) => [
        { kind: `polyline`, points: m(e, t), stroke: r, strokeWidth: 2.5 },
        {
          kind: `line-segment`,
          from: { x: e, y: 0 },
          to: { x: e, y: Math.min(D, 0.39894228 / t) },
          stroke: r,
          strokeWidth: 1,
          strokeDasharray: `2 5`,
          opacity: 0.65,
        },
        {
          kind: `line-segment`,
          from: { x: n, y: 0 },
          to: { x: n, y: D },
          stroke: `var(--text-secondary)`,
          strokeWidth: 1.5,
          strokeDasharray: `6 5`,
        },
      ]),
      (P = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = y(e),
          a = t === `thumbnail`,
          o = ((i.criticalValue - v) / (p - v)) * 100,
          c = r.formatMessage(
            {
              id: `learningBlock.typeITypeIIPower.visual.aria`,
              defaultMessage: `Right-tailed hypothesis test. With a {alpha} significance level and sample size {sampleSize}, the shared rejection cutoff gives Type I error {alpha}, Type II error {beta}, and power {power}.`,
            },
            {
              alpha: j(r, i.alpha),
              beta: j(r, i.beta),
              power: j(r, i.power),
              sampleSize: r.formatNumber(i.sampleSize),
            },
          );
        return a
          ? (0, S.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col gap-0.5`,
              role: `img`,
              "aria-label": c,
              children: [
                (0, S.jsx)(f, {
                  ariaLabel: c,
                  canvasSize: A,
                  viewport: O,
                  presentationMode: t,
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  axisStroke: `transparent`,
                  series: N(0, i.standardError, i.criticalValue, C),
                  polygons: [
                    {
                      points: g(0, i.standardError, i.criticalValue, p),
                      fill: T,
                      opacity: 0.5,
                    },
                  ],
                }),
                (0, S.jsx)(f, {
                  ariaLabel: c,
                  canvasSize: A,
                  viewport: O,
                  presentationMode: t,
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  axisStroke: `transparent`,
                  series: N(_, i.standardError, i.criticalValue, w),
                  polygons: [
                    {
                      points: g(_, i.standardError, v, i.criticalValue),
                      fill: E,
                      opacity: 0.46,
                    },
                    {
                      points: g(_, i.standardError, i.criticalValue, p),
                      fill: w,
                      opacity: 0.4,
                    },
                  ],
                }),
              ],
            })
          : (0, S.jsxs)(`div`, {
              className: `text-token-text-primary w-full`,
              "data-learning-block-type-i-type-ii-power": ``,
              role: `img`,
              "aria-label": c,
              children: [
                (0, S.jsx)(f, {
                  ariaLabel: c,
                  canvasSize: k,
                  viewport: O,
                  presentationMode: t,
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  series: N(0, i.standardError, i.criticalValue, C),
                  polygons: [
                    {
                      points: g(0, i.standardError, i.criticalValue, p),
                      fill: T,
                      opacity: 0.9,
                    },
                  ],
                  legend: [
                    {
                      label: `H₀ ${r.formatMessage({ id: `learningBlock.typeITypeIIPower.visual.nullTrue`, defaultMessage: `true` })}`,
                      stroke: C,
                    },
                    {
                      kind: `area`,
                      label: r.formatMessage({
                        id: `learningBlock.typeITypeIIPower.legend.typeI`,
                        defaultMessage: `Type I · α`,
                      }),
                      fill: T,
                      stroke: T,
                      fillOpacity: 0.9,
                    },
                  ],
                }),
                (0, S.jsx)(`div`, {
                  className: `relative mt-1 h-4 text-xs`,
                  children: (0, S.jsx)(`span`, {
                    className: `text-token-text-secondary absolute top-0 -translate-x-1/2 font-semibold whitespace-nowrap`,
                    style: { left: `${o}%` },
                    children: r.formatMessage({
                      id: `learningBlock.typeITypeIIPower.visual.cutoff`,
                      defaultMessage: `cutoff`,
                    }),
                  }),
                }),
                (0, S.jsxs)(`div`, {
                  className: `mb-1 flex min-h-5 items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-tertiary inline-flex items-center`,
                      children: r.formatMessage({
                        id: `learningBlock.typeITypeIIPower.visual.failToReject`,
                        defaultMessage: `Fail to reject`,
                      }),
                    }),
                    (0, S.jsxs)(`span`, {
                      className: `text-token-text-tertiary inline-flex items-center gap-1`,
                      children: [
                        r.formatMessage({
                          id: `learningBlock.typeITypeIIPower.visual.reject`,
                          defaultMessage: `Reject`,
                        }),
                        (0, S.jsx)(s, { latex: `H_0` }),
                        (0, S.jsx)(`span`, {
                          "aria-hidden": !0,
                          children: `→`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, S.jsx)(f, {
                  ariaLabel: c,
                  canvasSize: k,
                  viewport: O,
                  presentationMode: t,
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  series: N(_, i.standardError, i.criticalValue, w),
                  polygons: [
                    {
                      points: g(_, i.standardError, v, i.criticalValue),
                      fill: E,
                      opacity: 0.46,
                    },
                    {
                      points: g(_, i.standardError, i.criticalValue, p),
                      fill: w,
                      opacity: 0.36,
                    },
                  ],
                  legend: [
                    {
                      label: `H₁ ${r.formatMessage({ id: `learningBlock.typeITypeIIPower.visual.alternativeTrue`, defaultMessage: `true` })}`,
                      stroke: w,
                    },
                    {
                      kind: `area`,
                      label: r.formatMessage({
                        id: `learningBlock.typeITypeIIPower.legend.typeII`,
                        defaultMessage: `Type II · β`,
                      }),
                      fill: E,
                      stroke: E,
                      fillOpacity: 0.46,
                    },
                    {
                      kind: `area`,
                      label: r.formatMessage({
                        id: `learningBlock.typeITypeIIPower.legend.power`,
                        defaultMessage: `Power · 1 − β`,
                      }),
                      fill: w,
                      stroke: w,
                      fillOpacity: 0.36,
                    },
                  ],
                }),
              ],
            });
      }),
      (F = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e);
        return (0, S.jsx)(a, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.typeITypeIIPower.controls.instructions`,
            defaultMessage: `Adjust significance level to move the shared rejection cutoff. Adjust sample size to narrow both sampling distributions.`,
          }),
          children: (0, S.jsx)(u, {
            inputs: [
              c(`alphaPercent`, b, e, t, {
                value: i.alphaPercent,
                variable: r.formatMessage({
                  id: `learningBlock.typeITypeIIPower.controls.alpha`,
                  defaultMessage: `Significance α`,
                }),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.typeITypeIIPower.controls.alphaAria`,
                  defaultMessage: `Significance level`,
                }),
                ariaValueText: j(r, i.alpha),
                formatValueForInput: (e) =>
                  r.formatNumber(e, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  }),
                parseInputValue: (e) => M(r, e),
              }),
              c(`sampleSize`, h, e, t, {
                value: i.sampleSize,
                variable: r.formatMessage({
                  id: `learningBlock.typeITypeIIPower.controls.sampleSize`,
                  defaultMessage: `Sample size n`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.typeITypeIIPower.controls.sampleSizeAria`,
                  defaultMessage: `Sample size`,
                }),
                ariaValueText: r.formatNumber(i.sampleSize),
                formatValueForInput: (e) =>
                  r.formatNumber(e, { maximumFractionDigits: 0 }),
                parseInputValue: (e) => M(r, e),
              }),
            ],
          }),
        });
      }));
  }))();
}
I();
export { F as TypeITypeIIPowerControls, P as TypeITypeIIPowerVisualization };
//# sourceMappingURL=visualization-52273dec1c99.js.map
