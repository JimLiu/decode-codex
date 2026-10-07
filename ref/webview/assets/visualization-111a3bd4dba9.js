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
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-118608aa6017.js";
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      C(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-accent)`),
      (O = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = (e) => `${e < 0 ? `−` : e > 0 ? `+` : ``}${Math.abs(e)}`),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          { activeStage: n } = S(e),
          i = _(n, t);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { variant: `title`, children: i }),
            (0, T.jsx)(c, { children: y(n, t) }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o, activeStage: s } = S(e),
          c = _(s, i),
          u = i.formatMessage({
            id: `learningBlock.actionPotentialVoltage.control.stage`,
            defaultMessage: `Action-potential stage`,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.actionPotentialVoltage.control.description`,
            defaultMessage: `Move through the stages of one neuronal action potential. The highlighted part of the voltage trace and the explanation update together.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: u,
                ariaValueText: c,
                min: w.min,
                max: w.max,
                step: w.step,
                sliderStyle: `stepped`,
                value: o.stage,
                onChange: (e) =>
                  n(
                    v({ stage: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { activeStage: a, activeTrace: o } = S(e),
          s = _(a, n),
          c = x(a, n),
          l = n.formatMessage({
            id: `learningBlock.actionPotentialVoltage.graph.restingGuide`,
            defaultMessage: `Rest −70`,
          }),
          u = n.formatMessage({
            id: `learningBlock.actionPotentialVoltage.graph.thresholdGuide`,
            defaultMessage: `Threshold −55`,
          }),
          d = n.formatMessage({
            id: `learningBlock.actionPotentialVoltage.graph.timeAxis`,
            defaultMessage: `Time`,
          }),
          f = n.formatMessage({
            id: `learningBlock.actionPotentialVoltage.graph.voltageAxis`,
            defaultMessage: `Membrane voltage (mV)`,
          }),
          p = n.formatMessage(
            {
              id: `learningBlock.actionPotentialVoltage.graph.ariaLabel`,
              defaultMessage: `Complete neuronal action-potential trace from resting potential through threshold, depolarization, peak, repolarization, hyperpolarization, and return to rest. {stage} is selected at approximately {voltage} millivolts; voltage is {status}.`,
            },
            { stage: s, voltage: A(a.representativeVoltage), status: c },
          ),
          h = i
            ? []
            : [
                {
                  ...a.point,
                  active: !0,
                  appearance: {
                    fill: k,
                    stroke: D,
                    strokeWidth: 2.5,
                    radius: 4.5,
                  },
                },
              ],
          v = i
            ? void 0
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: -70,
                  label: l,
                  labelStyle: `background_text`,
                  anchor: `left`,
                  line: `none`,
                  offsetPx: 8,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: -55,
                  label: u,
                  labelStyle: `background_text`,
                  anchor: `center`,
                  line: `none`,
                  offsetPx: -8,
                },
              ];
        return (0, T.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: -90, yMax: 50 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `action-potential-complete-trace`,
              kind: `polyline`,
              points: b,
              stroke: E,
              strokeWidth: i ? 3.2 : 2.2,
              opacity: 0.42,
            },
            {
              id: `action-potential-selected-stage`,
              kind: `polyline`,
              points: o,
              stroke: D,
              strokeWidth: i ? 5.5 : 5,
            },
          ],
          segments: [
            {
              from: { x: 0, y: -70 },
              to: { x: 10, y: -70 },
              kind: `guide`,
              stroke: O,
              strokeWidth: i ? 1 : 1.25,
              strokeDasharray: `5 4`,
            },
            {
              from: { x: 0, y: -55 },
              to: { x: 10, y: -55 },
              kind: `guide`,
              stroke: O,
              strokeWidth: i ? 1 : 1.25,
              strokeDasharray: `5 4`,
            },
          ],
          points: h,
          annotations: v,
          ariaLabel: p,
          showCoordinateTooltip: !1,
          xAxisLabel: i ? void 0 : d,
          yAxisLabel: i ? void 0 : f,
        });
      }));
  }))();
}
P();
export {
  j as ActionPotentialVoltageCaption,
  M as ActionPotentialVoltageControls,
  N as ActionPotentialVoltageVisualization,
};
//# sourceMappingURL=visualization-111a3bd4dba9.js.map
