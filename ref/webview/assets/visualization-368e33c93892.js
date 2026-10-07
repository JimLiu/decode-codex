import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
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
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./type-4aeefa8d363c.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    (v(),
      (y = (e, t, n) => Math.min(n, Math.max(t, e))),
      (b = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? y(e, t.min, t.max)
          : t.defaultValue),
      (x = (e) => ({
        pKa: b(e.pKa, _.parameters.pKa),
        baseToAcidRatio: b(e.baseToAcidRatio, _.parameters.baseToAcidRatio),
      })),
      (S = (e) => {
        let t = x(e),
          n = Math.log10(t.baseToAcidRatio),
          r = t.baseToAcidRatio / (1 + t.baseToAcidRatio),
          i = 1 - r;
        return {
          safeValues: t,
          logRatio: n,
          ph: t.pKa + n,
          acidFraction: i,
          baseFraction: r,
          withinUsefulRange: Math.abs(n) <= 1 + 2 ** -52,
          scarcePartner: n > 1 ? `acid` : n < -1 ? `base` : `neither`,
        };
      }),
      (C = (e, t) => {
        let n = 10 ** (e - t),
          r = n / (1 + n);
        return { acidFraction: 1 - r, baseFraction: r };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      w(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-accent)`),
      (k = 2.5),
      (A = 101),
      (j = 1.3),
      (M = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.bufferComposition.formattedRatio`,
            defaultMessage: `{base}:{acid}`,
          },
          {
            base: e.formatNumber(t >= 1 ? t : 1, {
              maximumFractionDigits: +(t >= 1 && t < 10),
            }),
            acid: e.formatNumber(t < 1 ? 1 / t : 1, {
              maximumFractionDigits: +(t < 1 && t > 0.1),
            }),
          },
        )),
      (N = (e) => Math.round(e * 100)),
      (P = ({ values: e, setValues: n }) => {
        let i = r(),
          o = S(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.bufferComposition.controlsHelp`,
            defaultMessage: `Adjust the conjugate-base-to-weak-acid ratio. The composition marker, species fractions, and pH update together.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.bufferComposition.ratioLabel`,
                  defaultMessage: `A⁻:HA ratio`,
                }),
                variableFormat: `text`,
                min: -2,
                max: 2,
                step: 0.05,
                value: o.logRatio,
                displayValue: o.safeValues.baseToAcidRatio,
                formatValueForInput: () => M(i, o.safeValues.baseToAcidRatio),
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bufferComposition.ratioAriaLabel`,
                  defaultMessage: `Conjugate-base-to-weak-acid ratio`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.bufferComposition.ratioAriaValue`,
                    defaultMessage: `A minus to H A ratio {ratio}; pH {ph}`,
                  },
                  {
                    ratio: M(i, o.safeValues.baseToAcidRatio),
                    ph: i.formatNumber(o.ph, { maximumFractionDigits: 2 }),
                  },
                ),
                onChange: (e) => {
                  n(
                    { ...o.safeValues, baseToAcidRatio: 10 ** e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let n = r(),
          i = S(e),
          a = M(n, i.safeValues.baseToAcidRatio),
          o = n.formatNumber(i.ph, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          s = n.formatNumber(N(i.acidFraction)),
          l = n.formatNumber(N(i.baseFraction));
        return (0, T.jsx)(u, {
          reserveLines: 3,
          children: (0, T.jsx)(c, {
            children:
              i.scarcePartner === `base`
                ? (0, T.jsx)(t, {
                    id: `learningBlock.bufferComposition.captionBaseScarce`,
                    defaultMessage: `A⁻:HA {ratio} · HA {acidPercent}% · A⁻ {basePercent}% · pH {ph} · little A⁻ remains for added acid`,
                    values: { ratio: a, ph: o, acidPercent: s, basePercent: l },
                  })
                : i.scarcePartner === `acid`
                  ? (0, T.jsx)(t, {
                      id: `learningBlock.bufferComposition.captionAcidScarce`,
                      defaultMessage: `A⁻:HA {ratio} · HA {acidPercent}% · A⁻ {basePercent}% · pH {ph} · little HA remains for added base`,
                      values: {
                        ratio: a,
                        ph: o,
                        acidPercent: s,
                        basePercent: l,
                      },
                    })
                  : (0, T.jsx)(t, {
                      id: `learningBlock.bufferComposition.captionUseful`,
                      defaultMessage: `A⁻:HA {ratio} · HA {acidPercent}% · A⁻ {basePercent}% · pH {ph}`,
                      values: {
                        ratio: a,
                        ph: o,
                        acidPercent: s,
                        basePercent: l,
                      },
                    }),
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          { pKa: a } = i.safeValues,
          o = t === `thumbnail`,
          s = Math.max(0, a - k),
          c = a + k,
          l = Array.from({ length: A }, (e, t) => {
            let n = s + ((c - s) * t) / 100;
            return { x: n, y: C(n, a).acidFraction };
          }),
          u = l.map(({ x: e }) => ({ x: e, y: C(e, a).baseFraction })),
          d = [
            {
              points: [
                { x: a - 1, y: 0 },
                { x: a + 1, y: 0 },
                { x: a + 1, y: 1 },
                { x: a - 1, y: 1 },
              ],
              fill: D,
              opacity: o ? 0.16 : 0.09,
            },
          ],
          f = [
            {
              from: { x: a, y: 0 },
              to: { x: a, y: 1 },
              kind: `guide`,
              stroke: `var(--text-tertiary)`,
              strokeWidth: o ? 1.6 : 1,
              strokeDasharray: `3 4`,
            },
            {
              from: { x: i.ph, y: 0 },
              to: { x: i.ph, y: 1 },
              kind: `guide`,
              stroke: O,
              strokeWidth: o ? 2.2 : 1.5,
            },
            ...(o
              ? []
              : [
                  {
                    from: { x: a, y: 1.02 },
                    to: { x: a, y: 1.02 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `pKa`,
                    labelStyle: `foreground_text`,
                    labelPlacement: `above`,
                    labelOffsetPx: 0,
                  },
                ]),
            ...(o
              ? []
              : [
                  {
                    from: { x: s, y: i.acidFraction },
                    to: { x: i.ph, y: i.acidFraction },
                    kind: `guide`,
                    stroke: E,
                    strokeWidth: 1,
                    strokeDasharray: `3 3`,
                    opacity: 0.6,
                  },
                  {
                    from: { x: s, y: i.baseFraction },
                    to: { x: i.ph, y: i.baseFraction },
                    kind: `guide`,
                    stroke: D,
                    strokeWidth: 1,
                    strokeDasharray: `3 3`,
                    opacity: 0.6,
                  },
                ]),
          ],
          p = [
            {
              x: i.ph,
              y: i.acidFraction,
              appearance: {
                fill: E,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: o ? 6 : 4.5,
              },
            },
            {
              x: i.ph,
              y: i.baseFraction,
              appearance: {
                fill: D,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: o ? 6 : 4.5,
              },
            },
          ];
        return (0, T.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: s, xMax: c, yMin: 0, yMax: o ? 1.08 : j },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `weak-acid`,
              kind: `polyline`,
              points: l,
              stroke: E,
              strokeWidth: o ? 4 : 2.5,
            },
            {
              id: `conjugate-base`,
              kind: `polyline`,
              points: u,
              stroke: D,
              strokeWidth: o ? 4 : 2.5,
            },
          ],
          polygons: d,
          segments: f,
          points: p,
          legend: o
            ? void 0
            : [
                { label: `HA`, stroke: E },
                { label: `A⁻`, stroke: D },
              ],
          annotations: o
            ? void 0
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: 1.16,
                  label: n.formatMessage({
                    id: `learningBlock.bufferComposition.usefulRange`,
                    defaultMessage: `buffer ≈ pKa ± 1`,
                  }),
                  anchor: `center`,
                  line: `none`,
                  offsetPx: 0,
                },
              ],
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.bufferComposition.visualAria`,
              defaultMessage: `Buffer species-distribution plot. At pH {ph}, HA is {acidPercent, plural, one {# percent} other {# percent}} and A minus is {basePercent, plural, one {# percent} other {# percent}}. The pKa is {pKa}; {reserve}.`,
            },
            {
              ph: n.formatNumber(i.ph, { maximumFractionDigits: 2 }),
              pKa: n.formatNumber(a, { maximumFractionDigits: 2 }),
              acidPercent: N(i.acidFraction),
              basePercent: N(i.baseFraction),
              reserve:
                i.scarcePartner === `base`
                  ? n.formatMessage({
                      id: `learningBlock.bufferComposition.reserveBaseScarce`,
                      defaultMessage: `little A minus remains to neutralize added acid`,
                    })
                  : i.scarcePartner === `acid`
                    ? n.formatMessage({
                        id: `learningBlock.bufferComposition.reserveAcidScarce`,
                        defaultMessage: `little H A remains to neutralize added base`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.bufferComposition.reserveUseful`,
                        defaultMessage: `both partners remain available to buffer`,
                      }),
            },
          ),
          showCoordinateTooltip: !1,
          xAxisLabel: o ? void 0 : `pH`,
          xAxisLabelStyle: `foreground_text`,
          yAxisLabel: o
            ? void 0
            : n.formatMessage({
                id: `learningBlock.bufferComposition.yAxis`,
                defaultMessage: `Fraction`,
              }),
          yAxisLabelStyle: `foreground_text`,
        });
      }));
  }))();
}
L();
export {
  F as BufferCompositionCaption,
  P as BufferCompositionControls,
  I as BufferCompositionVisualization,
};
//# sourceMappingURL=visualization-368e33c93892.js.map
