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
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  n as y,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as x,
  t as S,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as C,
  i as w,
  n as T,
  r as E,
  t as D,
} from "./model-69143636c0d5.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (f(),
      s(),
      (O = i()),
      n(),
      y(),
      c(),
      m(),
      g(),
      x(),
      C(),
      (k = a()),
      (A = T),
      (j = D),
      (M = 0.5),
      (N = -(D.max + M)),
      (P = D.max + M),
      (F = 160),
      (I = 100),
      (L = 1.08),
      (R = {
        boundary: `var(--learning-block-color-primary)`,
        curve: `var(--learning-block-color-primary)`,
        fill: `var(--learning-block-color-primary)`,
        mean: `var(--text-secondary)`,
      }),
      (z = (e) => Math.exp(-0.5 * e * e)),
      (B = (e = N, t = P, n = F) =>
        Array.from({ length: n + 1 }, (r, i) => {
          let a = e + (i / n) * (t - e);
          return { x: a, y: z(a) };
        })),
      (V = B()),
      (H = 14),
      (U = 10),
      (W = (e) =>
        e <= 0
          ? []
          : [
              {
                points: [{ x: -e, y: 0 }, ...B(-e, e, I), { x: e, y: 0 }],
                fill: R.fill,
                opacity: 0.3,
              },
            ]),
      (G = ({ values: e, valuesVersion: t, setValues: n }) => {
        "use forget";
        let i = r(),
          { inputSelectorProps: a, safeValue: s } = v({
            allowed: j,
            control: A,
            onChange: (t) =>
              n({ ...e, z: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.z,
            valuesVersion: t,
          }),
          c = i.formatNumber(s, { maximumFractionDigits: 2, useGrouping: !1 });
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(`div`, {
            className: `rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--learning-block-color-accent)]`,
            children: (0, k.jsx)(h, {
              inputs: [
                {
                  variable: `z`,
                  ...a,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.commonNormalIntervals.zScoreControlLabel`,
                    defaultMessage: `Number of standard deviations from the mean`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.commonNormalIntervals.zScoreValue`,
                      defaultMessage: `z-score {z}`,
                    },
                    { z: c },
                  ),
                },
              ],
            }),
          }),
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = b({ allowed: j, control: A, value: e.z }),
          a = n.formatNumber(i, { maximumFractionDigits: 2, useGrouping: !1 }),
          o = E(i),
          s = w(o),
          c = n.formatNumber(o, {
            maximumFractionDigits: s,
            minimumFractionDigits: s,
            style: `percent`,
          }),
          u = i === 0 ? `Z=0` : `-${a}\\le Z\\le ${a}`;
        return (0, k.jsxs)(d, {
          children: [
            (0, k.jsx)(l, { content: u, format: `katex` }),
            (0, k.jsx)(l, {
              children:
                i === 0
                  ? (0, k.jsx)(t, {
                      id: `learningBlock.commonNormalIntervals.zeroIntervalExplanation`,
                      defaultMessage: `The standardized interval has zero width at the mean and contains {percentage} of values`,
                      values: { percentage: c },
                    })
                  : (0, k.jsx)(t, {
                      id: `learningBlock.commonNormalIntervals.standardizedIntervalExplanation`,
                      defaultMessage: `About {percentage} of values fall in this interval, from {z} below the mean to {z} above it`,
                      values: { percentage: c, z: a },
                    }),
            }),
          ],
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = b({ allowed: j, control: A, value: e.z }),
          a = t === `thumbnail`,
          o = a ? Math.max(2.5, i + M) : P,
          s = E(i),
          c = w(s),
          l = n.formatNumber(s, {
            maximumFractionDigits: c,
            minimumFractionDigits: c,
            style: `percent`,
          }),
          u = n.formatNumber(i, { maximumFractionDigits: 2, useGrouping: !1 }),
          d = (0, O.useMemo)(() => W(i), [i]),
          f = [
            {
              id: `normal-distribution`,
              kind: `polyline`,
              points: V,
              stroke: R.curve,
              strokeWidth: a ? 2.5 : 3,
            },
          ],
          m = [
            {
              from: { x: 0, y: 0 },
              to: { x: 0, y: 1 },
              kind: `guide`,
              stroke: R.mean,
              strokeDasharray: `4 4`,
            },
            ...(i > 0
              ? [
                  {
                    from: { x: -i, y: 0 },
                    to: { x: -i, y: z(-i) },
                    stroke: R.boundary,
                    strokeWidth: 2,
                  },
                  {
                    from: { x: i, y: 0 },
                    to: { x: i, y: z(i) },
                    stroke: R.boundary,
                    strokeWidth: 2,
                  },
                ]
              : []),
          ],
          h = {
            fill: `transparent`,
            radius: 0,
            stroke: `transparent`,
            strokeWidth: 0,
          },
          g = a
            ? i > 0
              ? [
                  {
                    x: -i,
                    y: 0,
                    label: `−${u}`,
                    labelPosition: `below`,
                    labelStyle: `foreground_text`,
                    labelFontSize: U,
                    appearance: h,
                  },
                  {
                    x: 0,
                    y: 0,
                    label: `0`,
                    labelPosition: `below`,
                    labelStyle: `foreground_text`,
                    labelFontSize: U,
                    appearance: h,
                  },
                  {
                    x: i,
                    y: 0,
                    label: u,
                    labelPosition: `below`,
                    labelStyle: `foreground_text`,
                    labelFontSize: U,
                    appearance: h,
                  },
                ]
              : [
                  {
                    x: 0,
                    y: 0,
                    label: `Z = 0`,
                    labelPosition: `below`,
                    labelStyle: `foreground_text`,
                    labelFontSize: U,
                    appearance: h,
                  },
                ]
            : [
                {
                  x: 0,
                  y: 0,
                  label: `μ`,
                  labelPosition: `below`,
                  labelStyle: `foreground_text`,
                  labelFontSize: H,
                  appearance: h,
                },
                ...(i >= 1
                  ? [
                      {
                        x: -i,
                        y: 0,
                        label: `μ−${u}σ`,
                        labelPosition: `below`,
                        labelStyle: `foreground_text`,
                        labelFontSize: H,
                        appearance: h,
                      },
                      {
                        x: i,
                        y: 0,
                        label: `μ+${u}σ`,
                        labelPosition: `below`,
                        labelStyle: `foreground_text`,
                        labelFontSize: H,
                        appearance: h,
                      },
                    ]
                  : []),
              ],
          v =
            i === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.commonNormalIntervals.zeroVisualizationDescription`,
                    defaultMessage: `Normal bell curve with an interval of zero width at the mean. The interval contains {percentage} of values.`,
                  },
                  { percentage: l },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.commonNormalIntervals.visualizationDescription`,
                    defaultMessage: `Normal bell curve with the central region from {zCount, plural, one {{z} standard deviation} other {{z} standard deviations}} below the mean to {zCount, plural, one {{z} standard deviation} other {{z} standard deviations}} above the mean shaded. The shaded region contains about {percentage} of values.`,
                  },
                  {
                    zCount: p(i, { maximumFractionDigits: 2 }),
                    percentage: l,
                    z: u,
                  },
                );
        return (0, k.jsx)(_, {
          ...S(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -o, xMax: o, yMin: 0, yMax: L },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: f,
          polygons: d,
          segments: m,
          points: g,
          ariaLabel: v,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
J();
export {
  K as CommonNormalIntervalsCaption,
  G as CommonNormalIntervalsControls,
  q as CommonNormalIntervalsVisualization,
};
//# sourceMappingURL=visualization-5b04e6314dc1.js.map
