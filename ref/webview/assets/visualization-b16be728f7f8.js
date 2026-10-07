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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, r as C } from "./tokenize-math-block-92dba400da42.js";
import { n as w, t as T } from "./null-throws-c7a886463bcb.js";
import {
  a as E,
  i as D,
  n as O,
  o as k,
  r as A,
  t as j,
} from "./model-e1970db810b5.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      m(),
      S(),
      T(),
      g(),
      v(),
      b(),
      d(),
      E(),
      (M = i()),
      (N = O.max),
      (P = A.max + 1),
      (F = `var(--icon-accent)`),
      (I = `var(--text-secondary)`),
      (L = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (R = w(C(`y = m x / (k + x)`))),
      (z = `mM/s`),
      (B = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (V = (e, t) =>
        p(e, t, { maximumFractionDigits: t >= 10 ? 1 : 2, useGrouping: !1 })),
      (H = ({ values: e }) => {
        let t = r(),
          n = D(e),
          i = `v=\\frac{${x(V(t, n.vmax))}(${x(V(t, n.substrateConcentration))})}{${x(V(t, n.km))}+${x(V(t, n.substrateConcentration))}}=${x(V(t, n.reactionVelocity))}\\,\\mathrm{${z}}`;
        return (0, M.jsx)(u, {
          children: (0, M.jsx)(c, { content: i, format: `katex` }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e);
        return (0, M.jsx)(l, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.michaelisMentenDynamics.controls`,
            defaultMessage: `Substrate concentration, Km, and Vmax sliders update a Michaelis-Menten initial-rate curve. Km is the substrate concentration where the initial rate equals one half of Vmax.`,
          }),
          children: (0, M.jsx)(h, {
            inputs: [
              {
                variable: `[S]`,
                unit: `mM`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.substrateConcentration,
                ...f(i),
                onChange: (e) =>
                  n(
                    k({ ...o, substrateConcentration: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `K_m`,
                variableFormat: `katex`,
                unit: `mM`,
                min: j.min,
                max: j.max,
                step: j.step,
                value: o.km,
                ...f(i),
                onChange: (e) =>
                  n(
                    k({ ...o, km: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `V_{max}`,
                variableFormat: `katex`,
                unit: z,
                min: A.min,
                max: A.max,
                step: A.step,
                value: o.vmax,
                ...f(i),
                onChange: (e) =>
                  n(
                    k({ ...o, vmax: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = D(e),
          o = n.formatMessage({
            id: `learningBlock.michaelisMentenDynamics.kmLabel`,
            defaultMessage: `Km`,
          }),
          s = n.formatMessage({
            id: `learningBlock.michaelisMentenDynamics.maximumRateLabel`,
            defaultMessage: `Maximum rate Vmax`,
          }),
          c = n.formatMessage({
            id: `learningBlock.michaelisMentenDynamics.halfMaxRateLabel`,
            defaultMessage: `Half-max rate`,
          }),
          l = n.formatMessage({
            id: `learningBlock.michaelisMentenDynamics.rateAxisLabel`,
            defaultMessage: `Rate`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.michaelisMentenDynamics.substratePointLabel`,
              defaultMessage: `[S] = {substrate} mM`,
            },
            { substrate: V(n, a.substrateConcentration) },
          ),
          d = [
            {
              x: a.substrateConcentration,
              y: a.reactionVelocity,
              ...(i
                ? {}
                : {
                    label: u,
                    labelPosition:
                      a.substrateConcentration >= N * 0.75 ? `left` : `right`,
                    labelStyle: `foreground_text`,
                  }),
              appearance: {
                fill: F,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 3.2 : 4.4,
              },
            },
            ...(i
              ? []
              : [
                  {
                    x: a.km,
                    y: 0,
                    label: o,
                    labelPosition: `right`,
                    labelStyle: `foreground_text`,
                    appearance: B,
                  },
                ]),
          ],
          f = [
            ...(i
              ? []
              : [
                  {
                    from: { x: a.substrateConcentration, y: 0 },
                    to: { x: a.substrateConcentration, y: a.reactionVelocity },
                    kind: `guide`,
                    stroke: F,
                    strokeDasharray: `3 3`,
                    opacity: 0.56,
                  },
                ]),
            {
              from: { x: 0, y: a.vmax },
              to: { x: N, y: a.vmax },
              kind: `guide`,
              stroke: L,
              strokeDasharray: `5 4`,
              opacity: 0.92,
            },
            {
              from: { x: 0, y: a.halfVmax },
              to: { x: a.km, y: a.halfVmax },
              kind: `guide`,
              stroke: I,
              strokeDasharray: `4 4`,
              opacity: 0.78,
            },
            {
              from: { x: a.km, y: 0 },
              to: { x: a.km, y: a.kmVelocity },
              kind: `guide`,
              stroke: I,
              strokeDasharray: `4 4`,
              opacity: 0.78,
            },
          ],
          p = i
            ? void 0
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.vmax,
                  label: s,
                  labelStyle: `foreground_text`,
                  line: `dashed`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.halfVmax,
                  label: c,
                  labelStyle: `foreground_text`,
                  anchor: `left`,
                  line: `dashed`,
                  offsetPx: -6,
                },
              ],
          m = n.formatMessage(
            {
              id: `learningBlock.michaelisMentenDynamics.visualization`,
              defaultMessage: `Michaelis-Menten initial-rate curve with substrate concentration {substrate} millimolar, Km {km} millimolar, Vmax {vmax}, and current initial reaction velocity {rate}. The Km guide reaches one half of Vmax.`,
            },
            {
              substrate: V(n, a.substrateConcentration),
              km: V(n, a.km),
              vmax: V(n, a.vmax),
              rate: `${V(n, a.reactionVelocity)} ${z}`,
            },
          );
        return (0, M.jsx)(_, {
          ...y(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: N, yMin: 0, yMax: P },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `michaelis-menten`,
              kind: `sampled-function`,
              rpn: R,
              constants: { m: a.vmax, k: a.km },
              stroke: F,
              strokeWidth: 2.2,
            },
          ],
          segments: f,
          points: d,
          annotations: p,
          ariaLabel: m,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: i ? 1.25 : 1,
          xAxisLabel: i ? void 0 : `[S] (mM)`,
          yAxisLabel: i ? void 0 : `${l} (${z})`,
        });
      }));
  }))();
}
G();
export {
  H as MichaelisMentenDynamicsCaption,
  U as MichaelisMentenDynamicsControls,
  W as MichaelisMentenDynamicsVisualization,
};
//# sourceMappingURL=visualization-b16be728f7f8.js.map
