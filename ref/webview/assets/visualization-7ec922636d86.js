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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  i as v,
  n as y,
  r as b,
  t as x,
} from "./format-currency-eb8e6670acd3.js";
import {
  n as S,
  t as C,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as w,
  i as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./model-40afec118948.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      m(),
      v(),
      f(),
      g(),
      S(),
      D(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-accent)`),
      (I = A.map((e, t) => ({ x: e, y: E[t] }))),
      (L = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (R = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (z = (e, t) =>
        x(e, t, {
          currencyCode: b(e),
          minimumFractionDigits: +!Number.isInteger(t),
          maximumFractionDigits: 1,
        })),
      (B = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: +!Number.isInteger(t),
        })),
      (V = (e, t) =>
        t === 25
          ? e.formatMessage({
              id: `learningBlock.ogive.firstQuartile`,
              defaultMessage: `Q1`,
            })
          : t === 50
            ? e.formatMessage({
                id: `learningBlock.ogive.median`,
                defaultMessage: `Median`,
              })
            : t === 75
              ? e.formatMessage({
                  id: `learningBlock.ogive.thirdQuartile`,
                  defaultMessage: `Q3`,
                })
              : null),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = k(e),
          s = p(i);
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.ogive.controls.description`,
            defaultMessage: `The threshold slider reads upward from a rent value to the cumulative frequency curve. The percentile slider reads across from a percentage of observations to the estimated rent value.`,
          }),
          children: (0, M.jsx)(h, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.ogive.controls.threshold`,
                  defaultMessage: `Threshold`,
                }),
                unit: y(i, b(i)),
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.threshold,
                ...s,
                onChange: (e) =>
                  n(
                    { ...a, threshold: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.ogive.controls.percentile`,
                  defaultMessage: `Percentile`,
                }),
                unit: `%`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: a.percentile,
                ...s,
                onChange: (e) =>
                  n(
                    { ...a, percentile: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let n = r(),
          i = w(e),
          a = V(n, i.percentile),
          o = a
            ? n.formatMessage(
                {
                  id: `learningBlock.ogive.quartileSuffix`,
                  defaultMessage: `· {quartile}`,
                },
                { quartile: a },
              )
            : ``;
        return (0, M.jsx)(d, {
          reserveLines: 3,
          children: (0, M.jsx)(l, {
            children: (0, M.jsx)(t, {
              id: `learningBlock.ogive.caption`,
              defaultMessage: `{classLower}–{classUpper}: +{frequency}; below {threshold} ≈ {count} of {total} ({percent}). {percentile} below ≈ {value}{quartile}`,
              values: {
                classLower: z(n, i.classLower),
                classUpper: z(n, i.classUpper),
                frequency: L(n, i.classFrequency),
                threshold: z(n, i.threshold),
                count: R(n, i.thresholdCount),
                total: L(n, 24),
                percent: B(n, i.thresholdPercent),
                percentile: B(n, i.percentile),
                value: z(n, i.percentileValue),
                quartile: o,
              },
            }),
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = w(e),
          o = (0, j.useRef)(null),
          [s, c] = (0, j.useState)(!1);
        (0, j.useEffect)(() => {
          let e = o.current;
          if (i || e == null) {
            c(!1);
            return;
          }
          let t = () => c(e.clientWidth >= 448);
          if ((t(), typeof ResizeObserver > `u`)) return;
          let n = new ResizeObserver(t);
          return (n.observe(e), () => n.disconnect());
        }, [i]);
        let l = [
          {
            from: { x: a.threshold, y: 0 },
            to: { x: a.threshold, y: a.thresholdCount },
            kind: `guide`,
            stroke: P,
            strokeWidth: i ? 3 : 1.5,
            strokeDasharray: i ? `7 4` : `4 4`,
          },
          {
            from: { x: T.min, y: a.thresholdCount },
            to: { x: a.threshold, y: a.thresholdCount },
            kind: `guide`,
            stroke: P,
            strokeWidth: i ? 3 : 1.5,
            strokeDasharray: i ? `7 4` : `4 4`,
          },
          {
            from: { x: T.min, y: a.percentileCount },
            to: { x: a.percentileValue, y: a.percentileCount },
            kind: `guide`,
            stroke: F,
            strokeWidth: i ? 3 : 1.5,
            strokeDasharray: i ? `3 4` : `2 3`,
          },
          {
            from: { x: a.percentileValue, y: 0 },
            to: { x: a.percentileValue, y: a.percentileCount },
            kind: `guide`,
            stroke: F,
            strokeWidth: i ? 3 : 1.5,
            strokeDasharray: i ? `3 4` : `2 3`,
          },
        ];
        return (0, M.jsx)(`div`, {
          ref: o,
          className: `text-token-text-primary w-full`,
          "data-learning-block-wide-width": `full`,
          children: (0, M.jsx)(_, {
            ...C(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: T.min, xMax: T.max, yMin: 0, yMax: 28 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `ogive`,
                kind: `polyline`,
                points: I,
                stroke: N,
                strokeWidth: i ? 4 : 2.2,
              },
              {
                id: `current-class`,
                kind: `line-segment`,
                from: { x: a.classLower, y: E[A.indexOf(a.classLower)] },
                to: { x: a.classUpper, y: E[A.indexOf(a.classUpper)] },
                stroke: P,
                strokeWidth: i ? 4.5 : 3,
              },
              {
                id: `boundaries`,
                kind: `point-collection`,
                points: I,
                stroke: N,
                fill: N,
                radius: i ? 4 : 2.8,
              },
            ],
            points: [
              {
                x: a.threshold,
                y: a.thresholdCount,
                appearance: {
                  fill: P,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: i ? 5.5 : 4.5,
                },
              },
              {
                x: a.percentileValue,
                y: a.percentileCount,
                appearance: {
                  fill: F,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: i ? 5.5 : 4.5,
                },
              },
            ],
            segments: l,
            annotations:
              i || !s
                ? []
                : [25, 50, 75].map((e) => ({
                    kind: `horizontalLineWithLabel`,
                    y: (24 * e) / 100,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.ogive.quartileLevel`,
                        defaultMessage: `{percent} · {count}`,
                      },
                      { percent: B(n, e), count: L(n, (24 * e) / 100) },
                    ),
                    line: `none`,
                    offsetPx: 0,
                    labelStyle: `background_text`,
                  })),
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.ogive.visualization.aria`,
                defaultMessage: `Cumulative-frequency graph for {total} grouped rent observations. The current class from {classLower} to {classUpper} adds {frequencyCount, plural, one {{frequency} observation} other {{frequency} observations}}, so the curve {slope}. Below {threshold}, about {countCount, plural, one {{count} observation} other {{count} observations}} or {percent} accumulate. At {percentile}, the estimated rent is {value}. Two empty classes keep the curve level near the top.`,
              },
              {
                total: L(n, 24),
                classLower: z(n, a.classLower),
                classUpper: z(n, a.classUpper),
                threshold: z(n, a.threshold),
                count: R(n, a.thresholdCount),
                countCount: a.thresholdCount,
                percent: B(n, a.thresholdPercent),
                percentile: B(n, a.percentile),
                value: z(n, a.percentileValue),
                frequency: L(n, a.classFrequency),
                frequencyCount: a.classFrequency,
                slope:
                  a.classFrequency === 0
                    ? n.formatMessage({
                        id: `learningBlock.ogive.visualization.flat`,
                        defaultMessage: `stays level`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.ogive.visualization.rises`,
                        defaultMessage: `rises`,
                      }),
              },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: i
              ? void 0
              : n.formatMessage(
                  {
                    id: `learningBlock.ogive.axis.rent`,
                    defaultMessage: `Monthly rent ({currency})`,
                  },
                  { currency: y(n, b(n)) },
                ),
            yAxisLabel: i
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.ogive.axis.cumulative`,
                  defaultMessage: `Cumulative count`,
                }),
          }),
        });
      }));
  }))();
}
G();
export { U as OgiveCaption, H as OgiveControls, W as OgiveVisualization };
//# sourceMappingURL=visualization-7ec922636d86.js.map
