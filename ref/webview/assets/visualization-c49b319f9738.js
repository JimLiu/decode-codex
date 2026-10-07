import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as x } from "./type-1e1a69bc5852.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    (x(),
      (S = (e, t, n) => Math.min(n, Math.max(t, e))),
      (C = (e, t) => (Number.isFinite(e) ? e : t)),
      (w = (e) => {
        let t = S(e, 1e-12, 1 - 1e-12),
          n = [
            -39.69683028665376, 220.9460984245205, -275.9285104469687,
            138.357751867269, -30.66479806614716, 2.506628277459239,
          ],
          r = [
            -54.47609879822406, 161.5858368580409, -155.6989798598866,
            66.80131188771972, -13.28068155288572,
          ],
          i = [
            -0.007784894002430293, -0.3223964580411365, -2.400758277161838,
            -2.549732539343734, 4.374664141464968, 2.938163982698783,
          ],
          a = [
            0.007784695709041462, 0.3224671290700398, 2.445134137142996,
            3.754408661907416,
          ];
        if (t < 0.02425) {
          let e = Math.sqrt(-2 * Math.log(t));
          return (
            (((((i[0] * e + i[1]) * e + i[2]) * e + i[3]) * e + i[4]) * e +
              i[5]) /
            ((((a[0] * e + a[1]) * e + a[2]) * e + a[3]) * e + 1)
          );
        }
        if (t > 0.97575) {
          let e = Math.sqrt(-2 * Math.log(1 - t));
          return -(
            (((((i[0] * e + i[1]) * e + i[2]) * e + i[3]) * e + i[4]) * e +
              i[5]) /
            ((((a[0] * e + a[1]) * e + a[2]) * e + a[3]) * e + 1)
          );
        }
        let o = t - 0.5,
          s = o * o;
        return (
          ((((((n[0] * s + n[1]) * s + n[2]) * s + n[3]) * s + n[4]) * s +
            n[5]) *
            o) /
          (((((r[0] * s + r[1]) * s + r[2]) * s + r[3]) * s + r[4]) * s + 1)
        );
      }),
      (T = (e) => {
        let t = S(
            Math.round(C(e.sample_size, b.parameters.sample_size.defaultValue)),
            b.parameters.sample_size.min,
            b.parameters.sample_size.max,
          ),
          n = S(
            C(e.sample_proportion, b.parameters.sample_proportion.defaultValue),
            b.parameters.sample_proportion.min,
            b.parameters.sample_proportion.max,
          ),
          r = S(
            C(e.confidence_level, b.parameters.confidence_level.defaultValue),
            b.parameters.confidence_level.min,
            b.parameters.confidence_level.max,
          ),
          i = n * t,
          a = t - i,
          o = Math.sqrt((n * (1 - n)) / t),
          s = w((1 + r) / 2),
          c = s * o;
        return {
          successes: i,
          failures: a,
          sampleSize: t,
          confidenceLevel: r,
          tailProbability: (1 - r) / 2,
          pHat: n,
          standardError: o,
          criticalValue: s,
          marginOfError: c,
          lower: n - c,
          upper: n + c,
          conditionsMet: i >= 10 && a >= 10,
        };
      }),
      (E = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (u(),
      a(),
      t(),
      o(),
      f(),
      m(),
      v(),
      g(),
      x(),
      D(),
      (O = r()),
      (k = [0.9, 0.95, 0.99]),
      (A = 200),
      (j = 100),
      (M = 0.26),
      (N = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (P = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (F = (e, t) =>
        e.formatNumber(t, {
          style: `percent`,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (I = (e, t, n, r) => {
        if (t <= e) return [];
        let i = Array.from({ length: 101 }, (i, a) => {
          let o = e + ((t - e) * a) / j;
          return { x: o, y: E(o, n, r) };
        });
        return [{ x: e, y: 0 }, ...i, { x: t, y: 0 }];
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = T(e),
          a = t === `thumbnail`,
          o = i.pHat - M,
          s = i.pHat + M,
          c = Math.sqrt((i.pHat * (1 - i.pHat)) / b.parameters.sample_size.max),
          l = E(i.pHat, i.pHat, c) * 1.18;
        E(i.pHat, i.pHat, i.standardError);
        let u = -l * 0.14,
          d = Array.from({ length: 201 }, (e, t) => {
            let n = o + ((s - o) * t) / A;
            return { x: n, y: E(n, i.pHat, i.standardError) };
          }),
          f = E(i.lower, i.pHat, i.standardError),
          p = F(r, i.confidenceLevel),
          m = F(r, i.tailProbability),
          h = r.formatMessage({
            id: `learningBlock.confidenceIntervalProportion.samplingLabel`,
            defaultMessage: `Sampling distribution of p̂`,
          }),
          g = r.formatMessage(
            {
              id: `learningBlock.confidenceIntervalProportion.centralArea`,
              defaultMessage: `{confidence} central area`,
            },
            { confidence: p },
          ),
          v = r.formatMessage(
            {
              id: `learningBlock.confidenceIntervalProportion.tailLabel`,
              defaultMessage: `α/2 = {tail}`,
            },
            { tail: m },
          ),
          y = r.formatMessage({
            id: `learningBlock.confidenceIntervalProportion.axisLabel`,
            defaultMessage: `Sample proportion`,
          });
        return (0, O.jsx)(`div`, {
          className: `text-token-text-primary w-full min-w-0`,
          children: (0, O.jsx)(_, {
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.confidenceIntervalProportion.visualAria`,
                defaultMessage: `Sampling distribution of the observed sample proportion {estimate}. The {confidence} interval for the unknown population proportion runs from {lower} to {upper}, with margin of error {margin}. The central area is {confidence} and each tail is {tail}. {condition}`,
              },
              {
                estimate: N(r, i.pHat),
                confidence: p,
                lower: N(r, i.lower),
                upper: N(r, i.upper),
                margin: N(r, i.marginOfError),
                tail: m,
                condition: i.conditionsMet
                  ? r.formatMessage({
                      id: `learningBlock.confidenceIntervalProportion.conditionMetAria`,
                      defaultMessage: `For an independent random sample, there are at least ten observed successes and failures.`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.confidenceIntervalProportion.conditionUnmetAria`,
                      defaultMessage: `Fewer than ten observed successes or failures makes the normal approximation unreliable, even for an independent random sample.`,
                    }),
              },
            ),
            annotations: a
              ? void 0
              : [
                  {
                    kind: `frameLabel`,
                    anchor: `top-center`,
                    label: h,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: l * 0.62,
                    anchor: `center`,
                    line: `none`,
                    offsetPx: 0,
                    label: g,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: l * 0.22,
                    anchor: `left`,
                    line: `none`,
                    offsetPx: 0,
                    label: v,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: l * 0.22,
                    line: `none`,
                    offsetPx: 0,
                    label: v,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                  },
                  {
                    kind: `frameLabel`,
                    anchor: `bottom-center`,
                    label: y,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                  },
                ],
            points: [
              {
                x: i.pHat,
                y: 0,
                label: a ? `p̂` : `p̂ = ${N(r, i.pHat)}`,
                labelPosition: `above`,
                labelStyle: `foreground_text`,
                appearance: {
                  fill: `var(--learning-block-accent)`,
                  radius: a ? 3 : 4,
                },
              },
              {
                x: i.lower,
                y: 0,
                label: a ? void 0 : N(r, i.lower),
                labelPosition: `left`,
                labelStyle: `background_text`,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  radius: a ? 2.5 : 3.5,
                },
              },
              {
                x: i.upper,
                y: 0,
                label: a ? void 0 : N(r, i.upper),
                labelPosition: `right`,
                labelStyle: `background_text`,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  radius: a ? 2.5 : 3.5,
                },
              },
            ],
            polygons: [
              {
                kind: `highlight`,
                points: I(o, i.lower, i.pHat, i.standardError),
                fill: `var(--learning-block-color-companion)`,
                opacity: 0.88,
              },
              {
                kind: `highlight`,
                points: I(i.lower, i.upper, i.pHat, i.standardError),
                fill: `var(--learning-block-accent-surface)`,
                opacity: 1,
              },
              {
                kind: `highlight`,
                points: I(i.upper, s, i.pHat, i.standardError),
                fill: `var(--learning-block-color-companion)`,
                opacity: 0.88,
              },
            ],
            presentationMode: t,
            segments: [
              {
                from: { x: i.lower, y: u },
                to: { x: i.lower, y: f },
                kind: `guide`,
                stroke: `var(--learning-block-color-companion)`,
              },
              {
                from: { x: i.upper, y: u },
                to: { x: i.upper, y: f },
                kind: `guide`,
                stroke: `var(--learning-block-color-companion)`,
              },
              {
                from: { x: i.lower, y: u },
                to: { x: i.pHat, y: u },
                kind: `measurement`,
                stroke: `var(--learning-block-color-primary)`,
              },
              {
                from: { x: i.pHat, y: u },
                to: { x: i.upper, y: u },
                kind: `measurement`,
                stroke: `var(--learning-block-color-primary)`,
              },
            ],
            series: [
              {
                kind: `polyline`,
                points: d,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: a ? 2.4 : 2.5,
              },
            ],
            showAxisLabels: !1,
            showCoordinateTooltip: !1,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: o, xMax: s, yMin: -l * 0.38, yMax: l },
              equalScale: !1,
              paddingUnits: 0,
            },
          }),
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          a = T(e),
          o = k.some((e) => e === a.confidenceLevel)
            ? k
            : [...k, a.confidenceLevel].sort((e, t) => e - t),
          s = p(o.map((e) => ({ value: e, label: F(r, e) })));
        return (0, O.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.confidenceIntervalProportion.controlsHelp`,
            defaultMessage: `Change sample size to compare precision at the same observed proportion, or choose a confidence level to compare interval width.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                min: b.parameters.sample_size.min,
                max: b.parameters.sample_size.max,
                step: 100,
                sliderStyle: `stepped`,
                value: a.sampleSize,
                variable: r.formatMessage({
                  id: `learningBlock.confidenceIntervalProportion.sampleSizeControl`,
                  defaultMessage: `Sample size`,
                }),
                variableFormat: `text`,
                formatValueForInput: (e) => P(r, e),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.confidenceIntervalProportion.sampleSizeAria`,
                  defaultMessage: `Sample size`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.confidenceIntervalProportion.sampleSizeValue`,
                    defaultMessage: `{sampleSizeCount, plural, one {{sampleSize} observation} other {{sampleSize} observations}}; sample proportion held at {estimate}`,
                  },
                  {
                    sampleSize: P(r, a.sampleSize),
                    sampleSizeCount: a.sampleSize,
                    estimate: N(r, a.pHat),
                  },
                ),
                onChange: (e) => {
                  t(
                    (t) => ({ ...t, sample_size: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: b.parameters.confidence_level.min,
                max: b.parameters.confidence_level.max,
                step: 0.01,
                value: a.confidenceLevel,
                variable: r.formatMessage({
                  id: `learningBlock.confidenceIntervalProportion.confidenceControl`,
                  defaultMessage: `Confidence`,
                }),
                variableFormat: `text`,
                options: s,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.confidenceIntervalProportion.confidenceAria`,
                  defaultMessage: `Confidence level`,
                }),
                onChange: (e) => {
                  t(
                    (t) => ({ ...t, confidence_level: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          r = T(e),
          i = F(t, r.confidenceLevel);
        return (0, O.jsxs)(l, {
          reserveLines: 2,
          children: [
            (0, O.jsx)(s, {
              content: `${y(N(t, r.lower))}\\le p\\le${y(N(t, r.upper))},\\quad z^*=${y(N(t, r.criticalValue))},\\;\\mathrm{ME}=${y(N(t, r.marginOfError))}`,
              format: `katex`,
            }),
            (0, O.jsx)(s, {
              content: r.conditionsMet
                ? t.formatMessage(
                    {
                      id: `learningBlock.confidenceIntervalProportion.coverageCaption`,
                      defaultMessage: `About {confidence} of intervals from random samples capture the population proportion; both counts are at least 10`,
                    },
                    { confidence: i },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.confidenceIntervalProportion.warningCaption`,
                      defaultMessage: `{successesCount, plural, one {{successes} success} other {{successes} successes}} and {failuresCount, plural, one {{failures} failure} other {{failures} failures}}: the normal approximation is unreliable; the interval may extend beyond 0–1`,
                    },
                    {
                      successesCount: d(r.successes, {
                        maximumFractionDigits: 2,
                      }),
                      failuresCount: d(r.failures, {
                        maximumFractionDigits: 2,
                      }),
                      successes: P(t, r.successes),
                      failures: P(t, r.failures),
                    },
                  ),
            }),
          ],
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-c49b319f9738.js.map
