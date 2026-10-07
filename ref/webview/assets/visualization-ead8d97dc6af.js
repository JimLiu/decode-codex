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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as y, n as b } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as x,
  t as S,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { i as C, n as w, r as T, t as E } from "./model-9f44ebe8bcfd.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      n(),
      b(),
      s(),
      h(),
      p(),
      d(),
      _(),
      x(),
      T(),
      (D = i()),
      (O = 180),
      (k = E.process_standard_deviation.min),
      (A = E.process_standard_deviation.max),
      (j = 0.47),
      (M = -0.038),
      (N = 0.43),
      (P = 0.45),
      (F = 12),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-secondary)`),
      (R = `var(--learning-block-color-orange)`),
      (z = `var(--learning-block-accent)`),
      (B = `var(--text-secondary)`),
      (V = `var(--learning-block-accent-surface)`),
      (H = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (U = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (W = (e, t, n, r) =>
        Array.from({ length: 181 }, (i, a) => {
          let o = e + (a / O) * (t - e);
          return { x: o, y: C(o, n, r) };
        })),
      (G = (e, t, n, r, i, a) =>
        t <= e
          ? null
          : {
              points: [{ x: e, y: 0 }, ...W(e, t, n, r), { x: t, y: 0 }],
              fill: i,
              opacity: a,
            }),
      (K = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = w(e),
          c = y({
            allowed: E.process_mean,
            control: {
              baseMin: s.lower_specification_limit,
              baseMax: s.upper_specification_limit,
              step: 0.1,
            },
            onChange: (t) =>
              i(
                { ...e, process_mean: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.process_mean,
            valuesVersion: n,
          }),
          u = y({
            allowed: E.process_standard_deviation,
            control: { baseMin: k, baseMax: A, step: 0.1 },
            onChange: (t) =>
              i(
                { ...e, process_standard_deviation: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.process_standard_deviation,
            valuesVersion: n,
          }),
          d = m(o),
          f = (e) => U(o, e);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.processCapability.controlsDescription`,
            defaultMessage: `Adjust the process mean or standard deviation. The distribution, specification tails, and capability indices update together.`,
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              {
                variable: `\\mu`,
                variableFormat: `katex`,
                ...c.inputSelectorProps,
                ...d,
                displayValue: c.safeValue,
                formatValueForInput: f,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.processCapability.meanControl`,
                  defaultMessage: `Process mean`,
                }),
                ariaValueText: o.formatMessage(
                  {
                    id: `learningBlock.processCapability.meanValue`,
                    defaultMessage: `Process mean {mean}`,
                  },
                  { mean: H(o, c.safeValue) },
                ),
              },
              {
                variable: `\\sigma`,
                variableFormat: `katex`,
                ...u.inputSelectorProps,
                ...d,
                displayValue: u.safeValue,
                formatValueForInput: f,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.processCapability.sigmaControl`,
                  defaultMessage: `Process standard deviation`,
                }),
                ariaValueText: o.formatMessage(
                  {
                    id: `learningBlock.processCapability.sigmaValue`,
                    defaultMessage: `Process standard deviation {sigma}`,
                  },
                  { sigma: H(o, u.safeValue) },
                ),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          {
            lower_specification_limit: i,
            upper_specification_limit: a,
            process_mean: o,
            process_standard_deviation: s,
            naturalLower: c,
            naturalUpper: l,
            cpl: u,
            cpu: d,
            cp: p,
            cpk: m,
            nearerSide: h,
          } = w(e),
          g = t === `thumbnail`,
          _ = Math.min(i - F, o - 3 * A),
          y = Math.max(a + F, o + 3 * A),
          b = W(_, y, o, s),
          x = [
            G(_, i, o, s, R, 0.5),
            G(i, a, o, s, V, 0.95),
            G(a, y, o, s, R, 0.5),
          ].filter((e) => e !== null),
          T = [
            {
              id: `lower-out-of-spec-region`,
              kind: `line-segment`,
              from: { x: _, y: 0 },
              to: { x: i, y: 0 },
              stroke: R,
              strokeWidth: g ? 1.4 : 2,
            },
            {
              id: `upper-out-of-spec-region`,
              kind: `line-segment`,
              from: { x: a, y: 0 },
              to: { x: y, y: 0 },
              stroke: R,
              strokeWidth: g ? 1.4 : 2,
            },
            {
              id: `process-distribution`,
              kind: `polyline`,
              points: b,
              stroke: I,
              strokeWidth: g ? 2.4 : 2.6,
            },
          ],
          E = [
            {
              from: { x: i, y: 0 },
              to: { x: i, y: N },
              kind: `guide`,
              stroke: L,
              strokeWidth: g ? 1.3 : 1.8,
            },
            {
              from: { x: a, y: 0 },
              to: { x: a, y: N },
              kind: `guide`,
              stroke: L,
              strokeWidth: g ? 1.3 : 1.8,
            },
            {
              from: { x: o, y: 0 },
              to: { x: o, y: C(o, o, s) },
              kind: `guide`,
              stroke: B,
              strokeDasharray: `4 4`,
              strokeWidth: g ? 1 : 1.3,
            },
            {
              from: { x: c, y: M },
              to: { x: l, y: M },
              kind: `measurement`,
              stroke: I,
              strokeWidth: g ? 1.2 : 1.8,
            },
            {
              from: { x: c, y: -0.05 },
              to: { x: c, y: -0.026 },
              stroke: I,
              strokeWidth: g ? 1.2 : 1.8,
            },
            {
              from: { x: l, y: -0.05 },
              to: { x: l, y: -0.026 },
              stroke: I,
              strokeWidth: g ? 1.2 : 1.8,
            },
            ...(!g && Math.abs(o - i) > 2 * P
              ? [
                  {
                    from: { x: i + P, y: N },
                    to: { x: o - P, y: N },
                    kind: `measurement`,
                    stroke: h === `lower` ? z : B,
                    strokeWidth: 1.6,
                    endMarker: `arrow`,
                  },
                ]
              : []),
            ...(!g && Math.abs(o - a) > 2 * P
              ? [
                  {
                    from: { x: a - P, y: N },
                    to: { x: o + P, y: N },
                    kind: `measurement`,
                    stroke: h === `upper` ? z : B,
                    strokeWidth: 1.6,
                    endMarker: `arrow`,
                  },
                ]
              : []),
          ],
          O =
            h === `equal`
              ? n.formatMessage({
                  id: `learningBlock.processCapability.equalMargins`,
                  defaultMessage: `Equal margins`,
                })
              : h === `lower`
                ? n.formatMessage({
                    id: `learningBlock.processCapability.lowerMargin`,
                    defaultMessage: `LSL is nearer`,
                  })
                : n.formatMessage({
                    id: `learningBlock.processCapability.upperMargin`,
                    defaultMessage: `USL is nearer`,
                  }),
          k = n.formatMessage(
            {
              id: `learningBlock.processCapability.visualDescription`,
              defaultMessage: `Normal process distribution with lower specification limit {lsl}, upper specification limit {usl}, mean {mean}, and standard deviation {sigma}. The six-standard-deviation spread runs from {lower} to {upper}. Shaded tails beyond the limits are out of specification. Cp is {cp}, Cpk is {cpk}, and {near}.`,
            },
            {
              lsl: H(n, i),
              usl: H(n, a),
              mean: H(n, o),
              sigma: H(n, s),
              lower: H(n, c),
              upper: H(n, l),
              cp: H(n, p),
              cpk: H(n, m),
              near: O,
            },
          );
        return (0, D.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full flex-col`,
          children: [
            g
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `text-token-text-secondary flex w-full items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, D.jsx)(f, {
                      className:
                        h === `lower`
                          ? `font-semibold whitespace-nowrap`
                          : `whitespace-nowrap`,
                      latex: `C_{pl}=${H(n, u)}`,
                    }),
                    (0, D.jsx)(`span`, {
                      className: `text-token-text-primary text-center font-semibold`,
                      children: O,
                    }),
                    (0, D.jsx)(f, {
                      className:
                        h === `upper`
                          ? `font-semibold whitespace-nowrap`
                          : `whitespace-nowrap`,
                      latex: `C_{pu}=${H(n, d)}`,
                    }),
                  ],
                }),
            (0, D.jsx)(v, {
              ...S(t),
              ariaLabel: k,
              polygons: x,
              segments: E,
              series: T,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: _,
                  xMax: y,
                  yMin: -0.068,
                  yMax: g ? Math.max(0.14, C(o, o, s) * 1.18) : j,
                },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
            }),
            g
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `text-token-text-secondary flex w-full items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, D.jsxs)(`span`, { children: [`LSL `, H(n, i)] }),
                    (0, D.jsx)(f, {
                      className: `text-token-text-primary font-semibold`,
                      latex: `6\\sigma:${H(n, c)}\\!\\text{--}\\!${H(n, l)}`,
                    }),
                    (0, D.jsxs)(`span`, { children: [`USL `, H(n, a)] }),
                  ],
                }),
          ],
        });
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          {
            cp: n,
            cpk: i,
            cpl: a,
            cpu: o,
            nearerSide: s,
            naturalLower: l,
            naturalUpper: d,
            lower_specification_limit: f,
            upper_specification_limit: p,
          } = w(e),
          m = `C_p=${H(t, n)};\\ C_{pk}=\\min(${H(t, a)},${H(t, o)})=${H(t, i)}`,
          h =
            s === `equal`
              ? l < f || d > p
                ? t.formatMessage({
                    id: `learningBlock.processCapability.centeredWideCaption`,
                    defaultMessage: `Centered, but the shaded tails beyond both limits are out of spec`,
                  })
                : t.formatMessage({
                    id: `learningBlock.processCapability.centeredCaption`,
                    defaultMessage: `Centered: the two margins are equal`,
                  })
              : s === `lower`
                ? t.formatMessage({
                    id: `learningBlock.processCapability.lowerTailCaption`,
                    defaultMessage: `LSL is nearer; the shaded lower tail is out of spec`,
                  })
                : t.formatMessage({
                    id: `learningBlock.processCapability.upperTailCaption`,
                    defaultMessage: `USL is nearer; the shaded upper tail is out of spec`,
                  });
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: m, format: `katex` }),
            (0, D.jsx)(c, { content: h }),
          ],
        });
      }));
  }))();
}
Y();
export {
  J as ProcessCapabilityCaption,
  K as ProcessCapabilityControls,
  q as ProcessCapabilityVisualization,
};
//# sourceMappingURL=visualization-ead8d97dc6af.js.map
