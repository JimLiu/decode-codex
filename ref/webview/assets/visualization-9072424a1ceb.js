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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as _, i as v, t as y } from "./notation-db130bf677b5.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  s as T,
} from "./model-476d453587d5.js";
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      C(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--text-secondary)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--text-secondary)`),
      (j = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 1 })),
      (M = ({ values: e }) => {
        "use forget";
        let n = b(e),
          i = r(),
          a = j(i, n.inflationRate / 100),
          o = j(i, n.unemploymentRate / 100);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children:
              n.condition === `stronger`
                ? (0, E.jsx)(t, {
                    id: `learningBlock.phillipsCurve.strongerCaption`,
                    defaultMessage: `Stronger demand moves the economy up and left along {notation}: inflation is {inflation}, unemployment is {unemployment}`,
                    values: {
                      inflation: a,
                      unemployment: o,
                      notation: y.shortRunPhillipsCurve,
                    },
                  })
                : n.condition === `weaker`
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.phillipsCurve.weakerCaption`,
                      defaultMessage: `Weaker demand moves the economy down and right along {notation}: inflation is {inflation}, unemployment is {unemployment}`,
                      values: {
                        inflation: a,
                        unemployment: o,
                        notation: y.shortRunPhillipsCurve,
                      },
                    })
                  : (0, E.jsx)(t, {
                      id: `learningBlock.phillipsCurve.balancedCaption`,
                      defaultMessage: `At the natural-rate reference, inflation is {inflation} and unemployment is {unemployment} on the same {notation}`,
                      values: {
                        inflation: a,
                        unemployment: o,
                        notation: y.shortRunPhillipsCurve,
                      },
                    }),
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e),
          s = f(i);
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.phillipsCurve.controlsDescription`,
            defaultMessage: `Adjust aggregate demand to move the outcome continuously along the fixed short-run Phillips curve.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.phillipsCurve.conditionAriaLabel`,
                  defaultMessage: `Aggregate demand strength`,
                }),
                variable: i.formatMessage({
                  id: `learningBlock.phillipsCurve.demandPressureLabel`,
                  defaultMessage: `Aggregate demand`,
                }),
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.demand_pressure,
                ...s,
                onChange: (e) => {
                  n(
                    T({ ...o, demand_pressure: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = j(n, i.inflationRate / 100),
          o = j(n, i.unemploymentRate / 100),
          s = n.formatMessage({
            id: `learningBlock.phillipsCurve.inflationAxisLabel`,
            defaultMessage: `Inflation rate`,
          }),
          c = n.formatMessage({
            id: `learningBlock.phillipsCurve.unemploymentAxisLabel`,
            defaultMessage: `Unemployment rate`,
          }),
          l = v(n, `shortRunPhillipsCurve`),
          u = v(n, `longRunPhillipsCurve`),
          d = n.formatMessage(
            {
              id: `learningBlock.phillipsCurve.visualizationDescription`,
              defaultMessage: `Phillips curve graph with inflation rate on the vertical axis and unemployment rate on the horizontal axis. The fixed SRPC slopes downward and the LRPC is vertical at the natural unemployment rate. The current outcome is {inflation} inflation and {unemployment} unemployment.`,
            },
            { inflation: a, unemployment: o },
          );
        return (0, E.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: w,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `lrpc`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 5, y: 0 },
              to: { x: 5, y: 9.2 },
              label: u,
              stroke: O,
            },
            { id: `srpc`, kind: `polyline`, points: x, label: l, stroke: D },
          ],
          legend: !0,
          segments: [
            {
              from: { x: 0, y: i.inflationRate },
              to: { x: i.unemploymentRate, y: i.inflationRate },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: i.unemploymentRate, y: 0 },
              to: { x: i.unemploymentRate, y: i.inflationRate },
              kind: `guide`,
              stroke: A,
            },
          ],
          points: [
            {
              x: i.unemploymentRate,
              y: i.inflationRate,
              appearance: { fill: k },
            },
          ],
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabel: c,
          yAxisLabel: s,
        });
      }));
  }))();
}
F();
export {
  M as PhillipsCurveCaption,
  N as PhillipsCurveControls,
  P as PhillipsCurveVisualization,
};
//# sourceMappingURL=visualization-9072424a1ceb.js.map
