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
import { n as w, t as T } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as E,
  i as D,
  n as O,
  o as k,
  r as A,
} from "./model-586cf7d3fcc3.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      m(),
      w(),
      v(),
      f(),
      g(),
      S(),
      A(),
      E(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-color-accent)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = {
        xMin: 0,
        xMax: k.parameters.usefulLifeYears.max,
        yMin: 0,
        yMax: k.parameters.costUsd.max,
      }),
      (R = { ...k.parameters.costUsd, step: 5e3 }),
      (z = { min: 0, step: 1e3 }),
      (B = (e, t) =>
        x(e, t, {
          currencyCode: b(e),
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        })),
      (V = (e, t) =>
        Math.abs(t) >= 1e3
          ? x(e, t, {
              currencyCode: b(e),
              notation: `compact`,
              maximumFractionDigits: 1,
            })
          : x(e, t, { currencyCode: b(e), maximumFractionDigits: 0 })),
      (H = (e, t, n) => Math.min(Math.max(e, t), n)),
      (U = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(e),
          i = t.formatMessage({
            id: `learningBlock.straightLineDepreciation.captionYearUnit`,
            defaultMessage: `year`,
          }),
          a = `D=\\frac{${T(B(t, n.costUsd))}-${T(B(t, n.salvageValue))}}{${n.usefulLifeYears}}=${T(B(t, n.annualDepreciationExpense))}/\\text{${T(i)}}`;
        return (0, M.jsx)(d, {
          children: (0, M.jsx)(l, { content: a, format: `katex` }),
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = D(e),
          s = O(a),
          c = p(i),
          l = y(i, b(i)),
          d = i.formatMessage({
            id: `learningBlock.straightLineDepreciation.controlYearUnit`,
            defaultMessage: `yr`,
          }),
          f = i.formatMessage({
            id: `learningBlock.straightLineDepreciation.costControl`,
            defaultMessage: `Asset cost`,
          }),
          m = i.formatMessage({
            id: `learningBlock.straightLineDepreciation.salvageControl`,
            defaultMessage: `Salvage value`,
          }),
          g = i.formatMessage({
            id: `learningBlock.straightLineDepreciation.usefulLifeControl`,
            defaultMessage: `Useful life`,
          }),
          _ = i.formatMessage({
            id: `learningBlock.straightLineDepreciation.completedYearControl`,
            defaultMessage: `Years elapsed`,
          }),
          v = (e) => {
            (0, j.startTransition)(() => {
              n(
                (t) => D({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.straightLineDepreciation.controlsDescription`,
            defaultMessage: `Adjust the asset cost, salvage value, useful life, and years elapsed. The book-value line and annual depreciation calculation update together.`,
          }),
          children: (0, M.jsx)(h, {
            inputs: [
              {
                variable: f,
                variableFormat: `text`,
                ariaLabel: f,
                unit: l,
                min: R.min,
                max: R.max,
                step: R.step,
                value: a.costUsd,
                displayValue: a.costUsd,
                ariaValueText: B(i, a.costUsd),
                ...c,
                normalizeCommittedValue: (e) => H(e, R.min, R.max),
                onChange: (e) => v({ costUsd: e }),
              },
              {
                variable: m,
                variableFormat: `text`,
                ariaLabel: m,
                unit: l,
                min: z.min,
                max: a.costUsd * k.parameters.salvageFraction.max,
                step: z.step,
                value: s.salvageValue,
                displayValue: s.salvageValue,
                ariaValueText: B(i, s.salvageValue),
                ...c,
                normalizeCommittedValue: (e) =>
                  H(e, z.min, a.costUsd * k.parameters.salvageFraction.max),
                onChange: (e) => v({ salvageFraction: e / a.costUsd }),
              },
              {
                variable: g,
                variableFormat: `text`,
                ariaLabel: g,
                unit: d,
                min: k.parameters.usefulLifeYears.min,
                max: k.parameters.usefulLifeYears.max,
                step: 1,
                value: a.usefulLifeYears,
                displayValue: a.usefulLifeYears,
                sliderStyle: `stepped`,
                ...c,
                onChange: (e) => {
                  let t = Math.min(s.selectedYear, e);
                  v({ usefulLifeYears: e, ageFraction: t / e });
                },
              },
              {
                variable: _,
                variableFormat: `text`,
                ariaLabel: _,
                unit: d,
                min: 0,
                max: a.usefulLifeYears,
                step: 1,
                value: s.selectedYear,
                displayValue: s.selectedYear,
                sliderStyle: `stepped`,
                ...c,
                onChange: (e) => v({ ageFraction: e / a.usefulLifeYears }),
              },
            ],
          }),
        });
      }),
      (G = ({ analysis: e, isThumbnail: t, selectedBookValueLabel: n }) => {
        let r = t
            ? {}
            : { active: !0, label: n, labelStyle: `background_text` },
          i = { stroke: I, strokeWidth: 1.5, radius: t ? 3 : 4 };
        return [
          {
            x: 0,
            y: e.costUsd,
            ...(e.selectedYear === 0 ? r : {}),
            appearance: { ...i, fill: e.selectedYear === 0 ? F : N },
          },
          ...(e.selectedYear > 0 && e.selectedYear < e.usefulLifeYears
            ? [
                {
                  x: e.selectedYear,
                  y: e.bookValue,
                  ...r,
                  appearance: { ...i, fill: F, radius: t ? 3.5 : 5 },
                },
              ]
            : []),
          {
            x: e.usefulLifeYears,
            y: e.salvageValue,
            ...(e.selectedYear === e.usefulLifeYears ? r : {}),
            appearance: {
              ...i,
              fill: e.selectedYear === e.usefulLifeYears ? F : P,
            },
          },
        ];
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = O(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.straightLineDepreciation.xAxisLabel`,
            defaultMessage: `Years elapsed`,
          }),
          s = n.formatMessage(
            {
              id: `learningBlock.straightLineDepreciation.yAxisLabel`,
              defaultMessage: `Book value ({currency})`,
            },
            { currency: y(n, b(n)) },
          ),
          c = n.formatMessage(
            {
              id: `learningBlock.straightLineDepreciation.selectedBookValueLabel`,
              defaultMessage: `Book value {value}`,
            },
            { value: B(n, i.bookValue) },
          ),
          l = n.formatMessage(
            {
              id: `learningBlock.straightLineDepreciation.graphAriaLabel`,
              defaultMessage: `Straight-line depreciation chart. Book value falls evenly from asset cost {cost} at year zero to salvage value {salvage} after {usefulLife, plural, one {# year} other {# years}}. At year {selectedYear}, book value is {bookValue}. Annual depreciation is {annualDepreciation} per year.`,
            },
            {
              cost: B(n, i.costUsd),
              salvage: B(n, i.salvageValue),
              usefulLife: i.usefulLifeYears,
              selectedYear: i.selectedYear,
              bookValue: B(n, i.bookValue),
              annualDepreciation: B(n, i.annualDepreciationExpense),
            },
          ),
          u = [
            {
              id: `book-value`,
              kind: `line-segment`,
              from: { x: 0, y: i.costUsd },
              to: { x: i.usefulLifeYears, y: i.salvageValue },
              stroke: N,
              strokeWidth: a ? 3 : 2.6,
            },
          ],
          d =
            a || i.salvageValue <= 0 || i.salvageValue >= i.costUsd
              ? []
              : [
                  {
                    id: `salvage-guide`,
                    from: { x: 0, y: i.salvageValue },
                    to: { x: i.usefulLifeYears, y: i.salvageValue },
                    kind: `guide`,
                    stroke: P,
                    strokeWidth: 1.2,
                    strokeDasharray: `5 4`,
                    opacity: 0.72,
                  },
                ],
          f = G({ analysis: i, isThumbnail: a, selectedBookValueLabel: c });
        return (0, M.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          "data-selected-year": i.selectedYear,
          "data-visual-style": `graph-first`,
          children: (0, M.jsx)(_, {
            ...C(t),
            viewport: {
              mode: `bounds`,
              bounds: L,
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: u,
            segments: d,
            points: f,
            ariaLabel: l,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 1.2 : 1,
            formatCoordinateValue: (e) => V(n, e),
            xAxisLabel: a ? void 0 : o,
            yAxisLabel: a ? void 0 : s,
            yAxisLabelRotation: a ? void 0 : -90,
          }),
        });
      }));
  }))();
}
q();
export {
  U as StraightLineDepreciationCaption,
  W as StraightLineDepreciationControls,
  K as StraightLineDepreciationVisualization,
};
//# sourceMappingURL=visualization-cf98a7aa7532.js.map
