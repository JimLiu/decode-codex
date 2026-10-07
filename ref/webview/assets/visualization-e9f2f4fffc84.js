import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
  r as C,
  t as w,
} from "./model-47217590078d.js";
var T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      (T = r()),
      t(),
      s(),
      p(),
      _(),
      d(),
      h(),
      x(),
      (E = i()),
      (D = `var(--text-tertiary)`),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--text-secondary)`),
      (A = 5),
      (j = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 }),
      (M = (e, t) =>
        t
          ? e.formatMessage({
              id: `learningBlock.phillipsCurveShifts.direction.up`,
              defaultMessage: `up and right`,
            })
          : e.formatMessage({
              id: `learningBlock.phillipsCurveShifts.direction.down`,
              defaultMessage: `down and left`,
            })),
      (N = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = S(e);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children:
              r.shiftAmount === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.phillipsCurveShifts.caption.unchanged`,
                      defaultMessage: `The {shortRun} is unchanged and the {longRun} stays at the natural unemployment rate`,
                    },
                    {
                      shortRun: y.shortRunPhillipsCurve,
                      longRun: y.longRunPhillipsCurve,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.phillipsCurveShifts.caption.signedShift`,
                      defaultMessage: `The {shortRun} shifts {direction} by {amount}; the {longRun} stays at the natural unemployment rate`,
                    },
                    {
                      direction: M(t, r.shiftsUp),
                      amount: t.formatNumber(Math.abs(r.shiftAmount), {
                        maximumFractionDigits: 1,
                      }),
                      shortRun: y.shortRunPhillipsCurve,
                      longRun: y.longRunPhillipsCurve,
                    },
                  ),
          }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = b(e),
          o = f(r);
        return (0, E.jsx)(l, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.phillipsCurveShifts.controls.signedShiftDescription`,
            defaultMessage: `Adjust the signed short-run Phillips curve shift to compare the initial and shifted curves while long-run unemployment stays fixed.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                variable: r.formatMessage(
                  {
                    id: `learningBlock.phillipsCurveShifts.controls.signedShift`,
                    defaultMessage: `Short-run shift ({notation})`,
                  },
                  { notation: y.shortRunPhillipsCurve },
                ),
                min: w.min,
                max: w.max,
                step: w.step,
                value: i.shift_amount,
                ...o,
                onChange: (e) =>
                  t(
                    b({ ...i, shift_amount: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = S((0, T.useDeferredValue)(e)),
          a = [
            {
              from: { x: 0, y: i.baselineInflationAtNaturalRate },
              to: { x: A, y: i.baselineInflationAtNaturalRate },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: 0, y: i.shiftedInflationAtNaturalRate },
              to: { x: A, y: i.shiftedInflationAtNaturalRate },
              kind: `guide`,
              stroke: O,
            },
          ],
          o =
            i.shiftAmount === 0
              ? r.formatMessage({
                  id: `learningBlock.phillipsCurveShifts.visualization.unchanged`,
                  defaultMessage: `Phillips curve graph with no short-run curve shift. The vertical long-run Phillips curve remains at the natural unemployment rate.`,
                })
              : r.formatMessage(
                  {
                    id: `learningBlock.phillipsCurveShifts.visualization.signedShift`,
                    defaultMessage: `Phillips curve graph with inflation rate on the vertical axis and unemployment rate on the horizontal axis. The short-run Phillips curve shifts {direction}, while the vertical long-run Phillips curve remains at the natural unemployment rate.`,
                  },
                  { direction: M(r, i.shiftsUp) },
                );
        return (0, E.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: j,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `initial-srpc`,
              kind: `line-segment`,
              variant: `reference`,
              ...C(0),
              label: r.formatMessage(
                {
                  id: `learningBlock.phillipsCurveShifts.legend.initial`,
                  defaultMessage: `Initial short-run ({notation})`,
                },
                { notation: y.shortRunPhillipsCurve },
              ),
              stroke: O,
            },
            {
              id: `shifted-srpc`,
              kind: `line-segment`,
              ...C(i.shiftAmount),
              label: r.formatMessage(
                {
                  id: `learningBlock.phillipsCurveShifts.legend.shifted`,
                  defaultMessage: `New short-run ({notation})`,
                },
                { notation: y.shortRunPhillipsCurve },
              ),
              stroke: O,
            },
            {
              id: `lrpc`,
              kind: `line-segment`,
              variant: `secondary`,
              from: { x: A, y: 0 },
              to: { x: A, y: j.yMax },
              label: v(r, `longRunPhillipsCurve`),
              stroke: k,
            },
          ],
          legend: !0,
          segments: a,
          points: [
            {
              x: A,
              y: i.baselineInflationAtNaturalRate,
              variant: `reference`,
              appearance: { fill: D },
            },
            {
              x: A,
              y: i.shiftedInflationAtNaturalRate,
              appearance: { fill: O },
            },
          ],
          xAxisLabel: r.formatMessage({
            id: `learningBlock.phillipsCurveShifts.xAxis`,
            defaultMessage: `Unemployment rate`,
          }),
          yAxisLabel: r.formatMessage({
            id: `learningBlock.phillipsCurveShifts.yAxis`,
            defaultMessage: `Inflation rate`,
          }),
          ariaLabel: o,
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
I();
export {
  N as PhillipsCurveShiftsCaption,
  P as PhillipsCurveShiftsControls,
  F as PhillipsCurveShiftsVisualization,
};
//# sourceMappingURL=visualization-e9f2f4fffc84.js.map
