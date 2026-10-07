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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as b,
  c as x,
  n as S,
  o as C,
  r as w,
  s as T,
  t as E,
} from "./model-5e134de0146d.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      g(),
      v(),
      T(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--text-secondary)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = 1e3),
      (N = Math.log10(E.min)),
      (P = Math.log10(E.max)),
      (F = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 3, useGrouping: !1 })),
      (I = (e, t) => {
        let n = (t) =>
          e.formatNumber(t / 100, {
            style: `percent`,
            maximumFractionDigits: 0,
          });
        return t < 1
          ? e.formatMessage(
              {
                id: `learningBlock.ld50DoseResponseCurve.lessThanOnePercent`,
                defaultMessage: `<{value}`,
              },
              { value: n(1) },
            )
          : t > 99
            ? e.formatMessage(
                {
                  id: `learningBlock.ld50DoseResponseCurve.greaterThanNinetyNinePercent`,
                  defaultMessage: `>{value}`,
                },
                { value: n(99) },
              )
            : n(t);
      }),
      (L = (e, t, n) => Math.min(n, Math.max(t, e))),
      (R = (e, t, n, r, i) =>
        L(t === `slider` ? Number((10 ** (n + e / M)).toFixed(3)) : e, r, i)),
      (z = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i =
            n.moreToxic === `equal`
              ? t.formatMessage({
                  id: `learningBlock.ld50DoseResponseCurve.equalToxicity`,
                  defaultMessage: `Same LD50: equal acute toxicity`,
                })
              : n.moreToxic === `comparison`
                ? t.formatMessage({
                    id: `learningBlock.ld50DoseResponseCurve.comparisonMoreToxic`,
                    defaultMessage: `Comparison has the lower LD50 and greater acute toxicity`,
                  })
                : t.formatMessage({
                    id: `learningBlock.ld50DoseResponseCurve.referenceMoreToxic`,
                    defaultMessage: `Reference has the lower LD50 and greater acute toxicity`,
                  }),
          a = t.formatMessage(
            {
              id: `learningBlock.ld50DoseResponseCurve.caption`,
              defaultMessage: `At {dose} mg/kg: reference {reference}, comparison {comparison} mortality. {relationship}`,
            },
            {
              dose: F(t, n.administeredDoseMgPerKg),
              reference: I(t, n.referenceMortalityPercent),
              comparison: I(t, n.comparisonMortalityPercent),
              relationship: i,
            },
          );
        return (0, D.jsx)(u, { children: (0, D.jsx)(c, { content: a }) });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e),
          s = {
            ...p(i),
            formatValueForInput: (e) =>
              i.formatNumber(e, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 3,
                useGrouping: !1,
              }),
          };
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.ld50DoseResponseCurve.controls`,
            defaultMessage: `The administered-dose slider moves the mortality markers on both curves. The comparison-LD50 slider shifts only the comparison curve; both substances use the same acute endpoint, population, route, and observation assumptions.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.ld50DoseResponseCurve.doseControl`,
                  defaultMessage: `Dose`,
                }),
                unit: `mg/kg`,
                ...s,
                min: 0,
                max: 3 * M,
                step: w * M,
                value: (Math.log10(o.administeredDoseMgPerKg) - 0) * M,
                displayValue: o.administeredDoseMgPerKg,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.ld50DoseResponseCurve.doseControlAria`,
                  defaultMessage: `Administered dose in milligrams per kilogram`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.ld50DoseResponseCurve.doseControlValue`,
                    defaultMessage: `{doseCount, plural, one {{dose} milligram per kilogram} other {{dose} milligrams per kilogram}}`,
                  },
                  {
                    doseCount: f(o.administeredDoseMgPerKg, {
                      maximumFractionDigits: 3,
                    }),
                    dose: F(i, o.administeredDoseMgPerKg),
                  },
                ),
                normalizeCommittedValue: (e) => L(e, S.min, S.max),
                onChange: (e, t) =>
                  n(
                    x({
                      ...o,
                      administeredDoseMgPerKg: R(e, t, 0, S.min, S.max),
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.ld50DoseResponseCurve.comparisonControl`,
                  defaultMessage: `Comparison LD50`,
                }),
                unit: `mg/kg`,
                ...s,
                min: 0,
                max: (P - N) * M,
                step: w * M,
                value: (Math.log10(o.comparison_ld50_mg_per_kg) - N) * M,
                displayValue: o.comparison_ld50_mg_per_kg,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.ld50DoseResponseCurve.comparisonControlAria`,
                  defaultMessage: `Comparison LD50 in milligrams per kilogram`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.ld50DoseResponseCurve.comparisonControlValue`,
                    defaultMessage: `{doseCount, plural, one {{dose} milligram per kilogram} other {{dose} milligrams per kilogram}}`,
                  },
                  {
                    doseCount: f(o.comparison_ld50_mg_per_kg, {
                      maximumFractionDigits: 3,
                    }),
                    dose: F(i, o.comparison_ld50_mg_per_kg),
                  },
                ),
                normalizeCommittedValue: (e) => L(e, E.min, E.max),
                onChange: (e, t) =>
                  n(
                    x({
                      ...o,
                      comparison_ld50_mg_per_kg: R(e, t, N, E.min, E.max),
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = b(e),
          o = Math.log10(a.reference_ld50_mg_per_kg),
          s = Math.log10(a.comparison_ld50_mg_per_kg),
          c = Math.log10(a.administeredDoseMgPerKg),
          l = n.formatMessage(
            {
              id: `learningBlock.ld50DoseResponseCurve.referenceLd50Label`,
              defaultMessage: `Ref LD50 {value}`,
            },
            { value: F(n, a.reference_ld50_mg_per_kg) },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.ld50DoseResponseCurve.comparisonLd50Label`,
              defaultMessage: `Comp LD50 {value}`,
            },
            { value: F(n, a.comparison_ld50_mg_per_kg) },
          ),
          d = n.formatMessage(
            {
              id: `learningBlock.ld50DoseResponseCurve.equalLd50Label`,
              defaultMessage: `Both LD50 {value}`,
            },
            { value: F(n, a.reference_ld50_mg_per_kg) },
          ),
          p = [
            ...(i
              ? [
                  {
                    x: o,
                    y: 50,
                    appearance: {
                      fill: O,
                      stroke: j,
                      strokeWidth: 1.5,
                      radius: 4.5,
                    },
                  },
                  {
                    x: s,
                    y: 50,
                    appearance: {
                      fill: k,
                      stroke: j,
                      strokeWidth: 1.5,
                      radius: 4.5,
                    },
                  },
                ]
              : [
                  {
                    x: c,
                    y: a.referenceMortalityPercent,
                    appearance: {
                      fill: O,
                      stroke: j,
                      strokeWidth: 1.5,
                      radius: 4.5,
                    },
                  },
                  {
                    x: c,
                    y: a.comparisonMortalityPercent,
                    appearance: {
                      fill: k,
                      stroke: j,
                      strokeWidth: 1.5,
                      radius: 4.5,
                    },
                  },
                ]),
            ...(i
              ? []
              : a.moreToxic === `equal`
                ? [
                    {
                      x: o,
                      y: 50,
                      label: d,
                      labelPosition: `above`,
                      labelStyle: `derived_pill`,
                      labelPillColorOverride: { fill: j, stroke: O, text: O },
                      appearance: z,
                    },
                  ]
                : [
                    {
                      x: o,
                      y: 50,
                      label: l,
                      labelPosition: `above`,
                      labelStyle: `derived_pill`,
                      labelPillColorOverride: { fill: j, stroke: O, text: O },
                      appearance: z,
                    },
                    {
                      x: s,
                      y: 50,
                      label: u,
                      labelPosition: `below`,
                      labelStyle: `derived_pill`,
                      labelPillColorOverride: { fill: j, stroke: k, text: k },
                      appearance: z,
                    },
                  ]),
          ],
          m = [
            {
              from: { x: 0, y: 50 },
              to: { x: 3, y: 50 },
              kind: `guide`,
              stroke: A,
              strokeDasharray: `5 4`,
              opacity: 0.82,
            },
            {
              from: { x: o, y: 0 },
              to: { x: o, y: 50 },
              kind: `guide`,
              stroke: O,
              strokeDasharray: `4 4`,
              opacity: 0.82,
            },
            {
              from: { x: s, y: 0 },
              to: { x: s, y: 50 },
              kind: `guide`,
              stroke: k,
              strokeDasharray: `4 4`,
              opacity: 0.82,
            },
            ...(i
              ? []
              : [
                  {
                    from: { x: c, y: 0 },
                    to: {
                      x: c,
                      y: Math.max(
                        a.referenceMortalityPercent,
                        a.comparisonMortalityPercent,
                      ),
                    },
                    kind: `guide`,
                    stroke: A,
                    strokeDasharray: `2 4`,
                    opacity: 0.56,
                  },
                ]),
          ],
          h = i
            ? void 0
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: 50,
                  label: n.formatMessage({
                    id: `learningBlock.ld50DoseResponseCurve.fiftyPercentGuide`,
                    defaultMessage: `50% mortality`,
                  }),
                  labelStyle: `background_text`,
                  anchor: `left`,
                  line: `none`,
                  offsetPx: -7,
                },
              ],
          g = n.formatMessage(
            {
              id: `learningBlock.ld50DoseResponseCurve.visualizationAria`,
              defaultMessage: `Quantal dose-response plot on a logarithmic dose axis. Reference LD50 is {referenceLd50Count, plural, one {{referenceLd50} milligram per kilogram} other {{referenceLd50} milligrams per kilogram}} and comparison LD50 is {comparisonLd50Count, plural, one {{comparisonLd50} milligram per kilogram} other {{comparisonLd50} milligrams per kilogram}}. At {doseCount, plural, one {{dose} milligram per kilogram} other {{dose} milligrams per kilogram}}, predicted cumulative population mortality is {referenceMortality} for the reference and {comparisonMortality} for the comparison. The fifty-percent guide marks each median lethal dose; doses below LD50 can still cause deaths.`,
            },
            {
              referenceLd50Count: f(a.reference_ld50_mg_per_kg, {
                maximumFractionDigits: 3,
              }),
              comparisonLd50Count: f(a.comparison_ld50_mg_per_kg, {
                maximumFractionDigits: 3,
              }),
              doseCount: f(a.administeredDoseMgPerKg, {
                maximumFractionDigits: 3,
              }),
              referenceLd50: F(n, a.reference_ld50_mg_per_kg),
              comparisonLd50: F(n, a.comparison_ld50_mg_per_kg),
              dose: F(n, a.administeredDoseMgPerKg),
              referenceMortality: I(n, a.referenceMortalityPercent),
              comparisonMortality: I(n, a.comparisonMortalityPercent),
            },
          );
        return (0, D.jsx)(_, {
          ...y(t),
          wideLayoutWidth: i ? void 0 : `full`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 3, yMin: 0, yMax: 118 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `reference-dose-response`,
              kind: `polyline`,
              points: C(a.reference_ld50_mg_per_kg),
              stroke: O,
              strokeWidth: i ? 3.2 : 2.4,
            },
            {
              id: `comparison-dose-response`,
              kind: `polyline`,
              points: C(a.comparison_ld50_mg_per_kg),
              stroke: k,
              strokeWidth: i ? 3.2 : 2.4,
            },
          ],
          segments: m,
          points: p,
          annotations: h,
          ariaLabel: g,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: i ? 1.1 : 1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ld50DoseResponseCurve.xAxis`,
                defaultMessage: `Dose (10ˣ mg/kg)`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ld50DoseResponseCurve.yAxis`,
                defaultMessage: `Cumulative mortality (%)`,
              }),
        });
      }));
  }))();
}
U();
export { B as Caption, V as Controls, H as Visualization };
//# sourceMappingURL=visualization-ed240058cb10.js.map
