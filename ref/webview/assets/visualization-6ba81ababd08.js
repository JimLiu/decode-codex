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
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
} from "./model-17f916a4e975.js";
var D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      y(),
      w(),
      (D = i()),
      (O = {
        "potassium nitrate": `var(--learning-block-color-primary)`,
        "sodium chloride": `var(--learning-block-color-secondary)`,
        "cerium(III) sulfate": `var(--learning-block-color-third)`,
      }),
      (k = {
        "potassium nitrate": `KNO₃`,
        "sodium chloride": `NaCl`,
        "cerium(III) sulfate": `Ce₂(SO₄)₃`,
      }),
      (A = `color-mix(in srgb, var(--text-secondary) 70%, transparent)`),
      (j = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: Math.abs(t) < 1 ? 2 : +(Math.abs(t) < 10),
        })),
      (M = (e, t) =>
        t === `unsaturated`
          ? e.formatMessage({
              id: `learningBlock.solubilityCurve.state.unsaturated`,
              defaultMessage: `Unsaturated`,
            })
          : t === `saturated`
            ? e.formatMessage({
                id: `learningBlock.solubilityCurve.state.saturated`,
                defaultMessage: `Saturated`,
              })
            : e.formatMessage({
                id: `learningBlock.solubilityCurve.state.supersaturated`,
                defaultMessage: `Supersaturated`,
              })),
      (N = (e) =>
        m([
          {
            value: 0,
            label: `KNO₃`,
            ariaLabel: e.formatMessage({
              id: `learningBlock.solubilityCurve.solute.potassiumNitrate`,
              defaultMessage: `Potassium nitrate`,
            }),
          },
          {
            value: 1,
            label: `NaCl`,
            ariaLabel: e.formatMessage({
              id: `learningBlock.solubilityCurve.solute.sodiumChloride`,
              defaultMessage: `Sodium chloride`,
            }),
          },
          {
            value: 2,
            label: `Ce₂(SO₄)₃`,
            ariaLabel: e.formatMessage({
              id: `learningBlock.solubilityCurve.solute.ceriumSulfate`,
              defaultMessage: `Cerium(III) sulfate`,
            }),
          },
        ])),
      (P = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = M(t, n.state),
          a = j(t, Math.abs(n.differenceGrams)),
          o = j(t, n.saturationGrams),
          s =
            n.state === `saturated`
              ? t.formatMessage(
                  {
                    id: `learningBlock.solubilityCurve.caption.saturated`,
                    defaultMessage: `{state} · {saturation} g limit · cool {warm} → {cold} °C: {crystals} g crystals`,
                  },
                  {
                    state: i,
                    saturation: o,
                    warm: j(t, n.warmTemperatureC),
                    cold: j(t, n.coldTemperatureC),
                    crystals: j(t, n.crystallizedGrams),
                  },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.solubilityCurve.caption.comparison`,
                    defaultMessage: `{state} · {difference} g {relation} {saturation} g limit · cool {warm} → {cold} °C: {crystals} g crystals`,
                  },
                  {
                    state: i,
                    saturation: o,
                    difference: a,
                    relation:
                      n.state === `unsaturated`
                        ? t.formatMessage({
                            id: `learningBlock.solubilityCurve.caption.moreCanDissolve`,
                            defaultMessage: `short of`,
                          })
                        : t.formatMessage({
                            id: `learningBlock.solubilityCurve.caption.aboveLimit`,
                            defaultMessage: `above`,
                          }),
                    warm: j(t, n.warmTemperatureC),
                    cold: j(t, n.coldTemperatureC),
                    crystals: j(t, n.crystallizedGrams),
                  },
                );
        return (0, D.jsx)(u, {
          reserveLines: 2,
          children: (0, D.jsx)(c, { content: s }),
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = f(i);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.solubilityCurve.controls`,
            defaultMessage: `Choose a solid solute, temperature, and dissolved amount. The point and its reading guides show whether the solution is below, on, or above the saturation curve. The dashed path compares a saturated sample at the warmer of the selected temperature and 80 degrees Celsius with the colder endpoint.`,
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: C.allowedValues.length - 1,
                step: 1,
                value: C.allowedValues.indexOf(o.solute),
                options: N(i),
                variable: i.formatMessage({
                  id: `learningBlock.solubilityCurve.controls.soluteVisible`,
                  defaultMessage: `Solute`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.solubilityCurve.controls.solute`,
                  defaultMessage: `Solid solute`,
                }),
                onChange: (e) => {
                  let t = C.allowedValues[e];
                  t &&
                    n(
                      {
                        solute: t,
                        temperatureC: o.temperatureC,
                        dissolvedGrams: o.dissolvedGrams,
                      },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.solubilityCurve.controls.temperature`,
                  defaultMessage: `Temp.`,
                }),
                unit: `°C`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.temperatureC,
                ...s,
                onChange: (e) =>
                  n(
                    {
                      solute: o.solute,
                      temperatureC: e,
                      dissolvedGrams: o.dissolvedGrams,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.solubilityCurve.controls.dissolved`,
                  defaultMessage: `Amount`,
                }),
                unit: `g / 100 g H₂O`,
                min: E.min,
                max: E.max,
                step: E.step,
                value: o.dissolvedGrams,
                ...s,
                onChange: (e) =>
                  n(
                    {
                      solute: o.solute,
                      temperatureC: o.temperatureC,
                      dissolvedGrams: e,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = O[i.solute],
          s = i.temperatureC !== 80,
          c = i.crystallizedGrams > 0,
          l = M(n, i.state),
          u = [
            {
              from: { x: i.temperatureC, y: 0 },
              to: { x: i.temperatureC, y: i.dissolvedGrams },
              kind: `guide`,
              stroke: A,
              strokeDasharray: `4 4`,
              strokeWidth: a ? 1 : 1.2,
            },
            {
              from: { x: 0, y: i.dissolvedGrams },
              to: { x: i.temperatureC, y: i.dissolvedGrams },
              kind: `guide`,
              stroke: A,
              strokeDasharray: `4 4`,
              strokeWidth: a ? 1 : 1.2,
            },
            ...(s
              ? [
                  {
                    from: { x: i.warmTemperatureC, y: i.warmSaturationGrams },
                    to: { x: i.coldTemperatureC, y: i.warmSaturationGrams },
                    kind: `guide`,
                    stroke: o,
                    strokeDasharray: `5 4`,
                    strokeWidth: a ? 1 : 1.35,
                    endMarker: `arrow`,
                  },
                  ...(c
                    ? [
                        {
                          from: {
                            x: i.coldTemperatureC,
                            y: i.warmSaturationGrams,
                          },
                          to: {
                            x: i.coldTemperatureC,
                            y: i.coldSaturationGrams,
                          },
                          kind: `guide`,
                          stroke: o,
                          strokeWidth: a ? 1.5 : 2,
                        },
                      ]
                    : []),
                ]
              : []),
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.solubilityCurve.visualization`,
              defaultMessage: `Solubility graph for {solute} at {temperature} degrees Celsius. The selected solution contains {dissolved} grams per 100 grams of water, the saturation limit is {limit} grams, and the solution is {state}. A separate saturated sample cooled from {warm} degrees Celsius, with a limit of {warmLimit} grams, to {cold} degrees Celsius can crystallize {crystals} grams.`,
            },
            {
              solute: k[i.solute],
              temperature: j(n, i.temperatureC),
              dissolved: j(n, i.dissolvedGrams),
              limit: j(n, i.saturationGrams),
              state: l,
              warm: j(n, i.warmTemperatureC),
              warmLimit: j(n, i.warmSaturationGrams),
              cold: j(n, i.coldTemperatureC),
              crystals: j(n, i.crystallizedGrams),
            },
          ),
          f = () =>
            (0, D.jsx)(v, {
              ...b(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 260 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: C.allowedValues.map((e) => ({
                id: e,
                kind: `polyline`,
                points: x(e),
                stroke: O[e],
                strokeWidth: e === i.solute ? 2.4 : 1.65,
                opacity: e === i.solute ? 1 : 0.78,
              })),
              segments: u,
              points: [
                {
                  x: i.temperatureC,
                  y: i.dissolvedGrams,
                  appearance: {
                    fill: `var(--learning-block-accent)`,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: a ? 1.2 : 1.5,
                    radius: a ? 5 : 4.4,
                  },
                },
                {
                  x: i.temperatureC,
                  y: i.saturationGrams,
                  appearance: {
                    fill: o,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: a ? 1.1 : 1.3,
                    radius: a ? 4.4 : 3.7,
                  },
                },
                ...(s
                  ? [
                      {
                        x: 80,
                        y:
                          i.warmTemperatureC === 80
                            ? i.warmSaturationGrams
                            : i.coldSaturationGrams,
                        appearance: {
                          fill: o,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: a ? 1.1 : 1.3,
                          radius: a ? 4.4 : 3.7,
                        },
                      },
                    ]
                  : []),
              ],
              legend: a
                ? void 0
                : C.allowedValues.map((e) => ({
                    label: k[e],
                    stroke: O[e],
                    active: e === i.solute,
                  })),
              ariaLabel: d,
              showCoordinateTooltip: !1,
              seriesStrokeWidthScale: a ? 2 : 1,
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.solubilityCurve.axis.temperature`,
                    defaultMessage: `Temperature (°C)`,
                  }),
              yAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.solubilityCurve.axis.solubility`,
                    defaultMessage: `g / 100 g H₂O`,
                  }),
            });
        return a
          ? f()
          : (0, D.jsx)(`div`, {
              "data-learning-block-wide-width": `46rem`,
              className: `text-token-text-primary w-full`,
              children: f(),
            });
      }));
  }))();
}
L();
export {
  P as SolubilityCurveCaption,
  F as SolubilityCurveControls,
  I as SolubilityCurveVisualization,
};
//# sourceMappingURL=visualization-6ba81ababd08.js.map
