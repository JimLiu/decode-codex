import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, r as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var _, v, y, b;
function x() {
  return (x = e(() => {
    ((_ = (e, t, n, r) =>
      Number.isFinite(e) ? Math.max(t, Math.min(n, e)) : r),
      (v = (e) => ({
        threshold: _(e.threshold, -42, -18, -24),
        ratio: _(e.ratio, 1, 40, 4),
        knee: _(e.knee, 0, 18, 6),
      })),
      (y = (e, { threshold: t, ratio: n, knee: r }) => {
        let i = t - r / 2,
          a = t + r / 2;
        if (e <= i || n === 1) return e;
        if (r > 0 && e < a) {
          let t = e - i;
          return e + ((1 / n - 1) * (t * t)) / (2 * r);
        }
        return t + (e - t) / n;
      }),
      (b = (e) => {
        let t = v(e),
          n = Array.from({ length: 61 }, (e, n) => {
            let r = -60 + n;
            return { x: r, y: y(r, t) };
          }),
          r = y(-6, t);
        return {
          ...t,
          curve: n,
          lowerKnee: t.threshold - t.knee / 2,
          upperKnee: t.threshold + t.knee / 2,
          probeInput: -6,
          probeOutput: r,
          gainReduction: -6 - r,
          postKneeOutputIncreaseForFourDb: 4 / t.ratio,
          isBypassed: t.ratio === 1,
          isLimiting: t.ratio >= 20,
        };
      }));
  }))();
}
var S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (t(),
      i(),
      d(),
      c(),
      p(),
      h(),
      x(),
      (S = r()),
      (C = (e, t, n) =>
        e.formatNumber(t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (w = (e, t) => `${C(e, t, +!Number.isInteger(t))}:1`),
      (T = ({ values: e, setValues: t }) => {
        let r = n(),
          i = b(e),
          a = l(r),
          s = r.formatMessage({
            id: `learningBlock.compressorCurve.thresholdLabel`,
            defaultMessage: `Threshold`,
          }),
          c = r.formatMessage({
            id: `learningBlock.compressorCurve.ratioLabel`,
            defaultMessage: `Ratio`,
          }),
          d = r.formatMessage({
            id: `learningBlock.compressorCurve.kneeLabel`,
            defaultMessage: `Knee`,
          });
        return (0, S.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.compressorCurve.controlsHelp`,
            defaultMessage: `Adjust threshold, ratio, and knee width to compare compressor transfer curves.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              u(
                `threshold`,
                { variable: s, min: -42, max: -18, step: 1, unit: `dB` },
                i,
                t,
                {
                  ...a,
                  ariaLabel: s,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.compressorCurve.thresholdValue`,
                      defaultMessage: `{value} decibels`,
                    },
                    { value: C(r, i.threshold, 0) },
                  ),
                },
              ),
              u(`ratio`, { variable: c, min: 1, max: 40, step: 0.1 }, i, t, {
                ...a,
                displayValue: i.ratio,
                ariaLabel: c,
                ariaValueText: i.isBypassed
                  ? r.formatMessage({
                      id: `learningBlock.compressorCurve.ratioBypassedValue`,
                      defaultMessage: `1 to 1, no compression`,
                    })
                  : i.isLimiting
                    ? r.formatMessage(
                        {
                          id: `learningBlock.compressorCurve.ratioLimitingValue`,
                          defaultMessage: `{ratio}, approaching limiting`,
                        },
                        { ratio: w(r, i.ratio) },
                      )
                    : w(r, i.ratio),
              }),
              u(
                `knee`,
                { variable: d, min: 0, max: 18, step: 1, unit: `dB` },
                i,
                t,
                {
                  ...a,
                  ariaLabel: d,
                  ariaValueText:
                    i.knee === 0
                      ? r.formatMessage({
                          id: `learningBlock.compressorCurve.kneeHardValue`,
                          defaultMessage: `0 decibels, hard knee`,
                        })
                      : r.formatMessage(
                          {
                            id: `learningBlock.compressorCurve.kneeSoftValue`,
                            defaultMessage: `{value} decibels, soft knee`,
                          },
                          { value: C(r, i.knee, 0) },
                        ),
                },
              ),
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        let t = n(),
          r = b(e);
        return (0, S.jsx)(s, {
          reserveLines: 2,
          children: (0, S.jsx)(a, {
            content: r.isBypassed
              ? t.formatMessage({
                  id: `learningBlock.compressorCurve.bypassCaption`,
                  defaultMessage: `1:1 passes every input unchanged; threshold and knee have no effect`,
                })
              : t.formatMessage(
                  {
                    id: `learningBlock.compressorCurve.activeCaption`,
                    defaultMessage: `Beyond the knee, +4 dB in adds +{output} dB out at {ratio}; {reduction} dB gain reduction at {input} dB input`,
                  },
                  {
                    ratio: w(t, r.ratio),
                    output: C(
                      t,
                      r.postKneeOutputIncreaseForFourDb,
                      r.postKneeOutputIncreaseForFourDb < 1 ? 2 : 1,
                    ),
                    reduction: C(t, r.gainReduction, 1),
                    input: C(t, r.probeInput, 0),
                  },
                ),
          }),
        });
      }),
      (D = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = b(e),
          a = t === `thumbnail`,
          o = r.formatMessage({
            id: `learningBlock.compressorCurve.thresholdLabel`,
            defaultMessage: `Threshold`,
          });
        return (0, S.jsx)(m, {
          ...g(t),
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -60, xMax: 0, yMin: -60, yMax: 0 },
            paddingUnits: 0,
            equalScale: !1,
          },
          squarePlot: a,
          xAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.compressorCurve.inputAxis`,
                defaultMessage: `Input level (dB)`,
              }),
          xAxisLabelStyle: `foreground_text`,
          xAxisLabelPlacement: `frame`,
          showCoordinateTooltip: !1,
          formatCoordinateValue: (e) => C(r, e, 0),
          annotations: a
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  label: r.formatMessage({
                    id: `learningBlock.compressorCurve.outputAxis`,
                    defaultMessage: `Output level (dB)`,
                  }),
                  anchor: `left-center`,
                  offsetPx: 12,
                  rotation: -90,
                  labelStyle: `foreground_text`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: 0,
                  label: r.formatMessage({
                    id: `learningBlock.compressorCurve.unchangedLine`,
                    defaultMessage: `1:1 unchanged`,
                  }),
                  line: `none`,
                  offsetPx: 10,
                  labelStyle: `foreground_text`,
                },
              ],
          series: [
            {
              kind: `line-segment`,
              from: { x: -60, y: -60 },
              to: { x: 0, y: 0 },
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 2.5,
              strokeDasharray: `5 4`,
              opacity: 0.9,
            },
            {
              kind: `polyline`,
              points: i.curve,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 3.5,
            },
          ],
          segments: [
            ...(i.isBypassed
              ? []
              : [
                  {
                    from: { x: i.threshold, y: -60 },
                    to: { x: i.threshold, y: i.threshold },
                    kind: `guide`,
                    stroke: `var(--learning-block-accent)`,
                    strokeDasharray: `4 4`,
                    strokeWidth: a ? 2 : 1.5,
                    opacity: 0.8,
                    ...(a
                      ? {}
                      : {
                          label: o,
                          labelStyle: `foreground_text`,
                          labelPlacement: `right`,
                        }),
                  },
                ]),
            ...(i.knee > 0 && !i.isBypassed && !a
              ? [
                  ...[i.lowerKnee, i.upperKnee].map((e) => ({
                    from: { x: e, y: -60 },
                    to: { x: e, y: y(e, i) },
                    kind: `guide`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeDasharray: `2 4`,
                    strokeWidth: 1.25,
                    opacity: 0.65,
                  })),
                  {
                    from: { x: i.lowerKnee, y: -59 },
                    to: { x: i.upperKnee, y: -59 },
                    kind: `measurement`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: 1.5,
                    label: r.formatMessage({
                      id: `learningBlock.compressorCurve.softKnee`,
                      defaultMessage: `Soft knee`,
                    }),
                    labelStyle: `foreground_text`,
                    labelPlacement: `above`,
                  },
                ]
              : []),
            ...(i.isBypassed
              ? []
              : [
                  {
                    from: { x: i.probeInput, y: i.probeOutput },
                    to: { x: i.probeInput, y: i.probeInput },
                    kind: `measurement`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 2,
                    ...(a
                      ? {}
                      : {
                          label: r.formatMessage({
                            id: `learningBlock.compressorCurve.gainReduction`,
                            defaultMessage: `Gain reduction`,
                          }),
                          labelStyle: `foreground_text`,
                          labelPlacement: `left`,
                        }),
                  },
                ]),
          ],
          points: [
            ...(i.isBypassed
              ? []
              : [
                  {
                    x: i.threshold,
                    y: y(i.threshold, i),
                    style: `dot`,
                    appearance: {
                      fill: `var(--learning-block-accent)`,
                      radius: a ? 4 : 5,
                    },
                  },
                ]),
            ...(i.isBypassed
              ? []
              : [
                  {
                    x: i.probeInput,
                    y: i.probeOutput,
                    style: `dot`,
                    appearance: {
                      fill: `var(--learning-block-color-primary)`,
                      radius: a ? 3.5 : 4,
                    },
                  },
                  {
                    x: i.probeInput,
                    y: i.probeInput,
                    style: `dot`,
                    appearance: {
                      fill: `var(--learning-block-color-companion)`,
                      radius: a ? 3.5 : 4,
                    },
                  },
                ]),
          ],
          ariaLabel: r.formatMessage(
            {
              id: `learningBlock.compressorCurve.plotAria`,
              defaultMessage: `Compressor transfer curve with threshold {threshold} decibels, ratio {ratio}, and knee width {knee} decibels. At an input of {input} decibels, output is {output} decibels with {reduction} decibels of gain reduction.`,
            },
            {
              threshold: C(r, i.threshold, 0),
              ratio: w(r, i.ratio),
              knee: C(r, i.knee, 0),
              input: C(r, i.probeInput, 0),
              output: C(r, i.probeOutput, 1),
              reduction: C(r, i.gainReduction, 1),
            },
          ),
        });
      }));
  }))();
}
O();
export { E as Caption, T as Controls, D as Visualization };
//# sourceMappingURL=visualization-3e618b9eefc8.js.map
