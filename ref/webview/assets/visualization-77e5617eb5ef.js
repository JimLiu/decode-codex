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
  c as S,
  i as C,
  l as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k,
  u as A,
} from "./model-b09e8c8b101b.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      y(),
      A(),
      (j = i()),
      (M = 4400),
      (N = 2.9),
      (P = 0.12),
      (F = 0.3),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-color-companion)`),
      (z = `var(--learning-block-color-secondary)`),
      (B = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (V = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = i.allowableCumulativeEmissions,
          s = Math.min(i.cumulativeEmissions, o),
          c = D - k / S,
          l = k + (M - D) * S,
          u = {
            points: [
              { x: 0, y: 0 },
              { x: M, y: M * C },
              { x: M, y: M * x },
            ],
            fill: R,
            opacity: a ? 0.23 : 0.2,
          },
          d =
            i.status === `beyond`
              ? n.formatMessage(
                  {
                    id: `learningBlock.carbonBudget.budgetCueBeyond`,
                    defaultMessage: `+{future} · {overshoot} over`,
                  },
                  {
                    future: B(n, i.futureEmissions),
                    overshoot: B(n, i.overshoot),
                  },
                )
              : i.status === `at`
                ? n.formatMessage(
                    {
                      id: `learningBlock.carbonBudget.budgetCueAt`,
                      defaultMessage: `+{future} · limit reached`,
                    },
                    { future: B(n, i.futureEmissions) },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.carbonBudget.budgetCueWithin`,
                      defaultMessage: `+{future} · {remaining} left`,
                    },
                    {
                      future: B(n, i.futureEmissions),
                      remaining: B(n, i.remainingBudget),
                    },
                  ),
          f = [
            {
              from: { x: 0, y: P },
              to: { x: D, y: P },
              label: a
                ? void 0
                : n.formatMessage(
                    {
                      id: `learningBlock.carbonBudget.historical`,
                      defaultMessage: `{historical} historical`,
                    },
                    { historical: B(n, D) },
                  ),
              labelStyle: `background_text`,
              labelPlacement: `above`,
              labelOffsetPx: 5,
              stroke: R,
              strokeWidth: a ? 4 : 5,
            },
            {
              from: { x: D, y: F },
              to: { x: s, y: F },
              stroke: L,
              strokeWidth: a ? 4 : 5,
            },
            ...(s < o
              ? [
                  {
                    from: { x: s, y: F },
                    to: { x: o, y: F },
                    stroke: z,
                    strokeWidth: a ? 4 : 5,
                    strokeDasharray: a ? void 0 : `6 3`,
                  },
                ]
              : []),
            ...(i.cumulativeEmissions > o
              ? [
                  {
                    from: { x: o, y: F },
                    to: { x: i.cumulativeEmissions, y: F },
                    stroke: L,
                    strokeWidth: a ? 4 : 5,
                    strokeDasharray: a ? void 0 : `3 3`,
                  },
                ]
              : []),
          ];
        a ||
          f.push(
            {
              from: { x: D, y: F },
              to: { x: Math.max(o, i.cumulativeEmissions), y: F },
              label: d,
              labelStyle: `background_text`,
              labelPlacement: `above`,
              labelOffsetPx: 7,
              stroke: `transparent`,
              strokeWidth: 0,
            },
            {
              from: { x: o, y: F },
              to: { x: o, y: i.warmingLimit },
              kind: `guide`,
              stroke: z,
              strokeWidth: 1.4,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: i.cumulativeEmissions, y: F },
              to: { x: i.cumulativeEmissions, y: i.impliedWarming },
              kind: `guide`,
              stroke: L,
              strokeWidth: 1.2,
              strokeDasharray: `3 3`,
            },
          );
        let p = [
            {
              x: D,
              y: k,
              appearance: {
                fill: R,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: a ? 3 : 4,
              },
            },
            {
              x: o,
              y: i.warmingLimit,
              appearance: {
                fill: z,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: a ? 3.2 : 4.5,
              },
            },
            {
              x: i.cumulativeEmissions,
              y: i.impliedWarming,
              appearance: {
                fill: L,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: a ? 3.4 : 5,
              },
            },
          ],
          m = n.formatMessage(
            {
              id: `learningBlock.carbonBudget.visualization`,
              defaultMessage: `Carbon-budget graph from January 2026 at 50 percent likelihood. {historical} gigatonnes of carbon dioxide were already emitted and {future} more are selected, giving about {warmingCount, plural, one {{warming} degree Celsius} other {{warming} degrees Celsius}} of warming. The warming limit of {limitCount, plural, one {{limit} degree Celsius} other {{limit} degrees Celsius}} leaves {remaining} gigatonnes remaining and {overshoot} gigatonnes beyond the allowance. The shaded band shows the assessed climate-response range.`,
            },
            {
              historical: B(n, i.historicalEmissions),
              future: B(n, i.futureEmissions),
              warming: V(n, i.impliedWarming),
              warmingCount: i.impliedWarming,
              limit: V(n, i.warmingLimit),
              limitCount: i.warmingLimit,
              remaining: B(n, i.remainingBudget),
              overshoot: B(n, i.overshoot),
            },
          );
        return (0, j.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          "data-learning-block-wide-width": `full`,
          "data-carbon-budget-visualization": !0,
          children: (0, j.jsx)(v, {
            ...b(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: M, yMin: 0, yMax: N },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                kind: `line-segment`,
                from: { x: c, y: 0 },
                to: { x: M, y: l },
                stroke: I,
                strokeWidth: a ? 3 : 2.5,
              },
              {
                kind: `line-segment`,
                from: { x: 0, y: i.warmingLimit },
                to: { x: M, y: i.warmingLimit },
                stroke: z,
                strokeWidth: a ? 2 : 1.8,
                strokeDasharray: a ? `4 2` : `7 4`,
              },
            ],
            polygons: [u],
            segments: f,
            points: p,
            annotations: a
              ? void 0
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: i.warmingLimit,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.carbonBudget.warmingLimit`,
                        defaultMessage: `{limit} °C limit`,
                      },
                      { limit: V(n, i.warmingLimit) },
                    ),
                    labelStyle: `background_text`,
                    line: `none`,
                    anchor: `center`,
                    offsetPx: -8,
                  },
                ],
            ariaLabel: m,
            presentationMode: t,
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.carbonBudget.xAxis`,
                  defaultMessage: `Cumulative CO2 (GtCO2)`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.carbonBudget.yAxis`,
                  defaultMessage: `Warming (°C)`,
                }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = f(i),
          c = m([
            {
              value: 0,
              label: i.formatMessage(
                {
                  id: `learningBlock.carbonBudget.limitOption`,
                  defaultMessage: `{limit} °C`,
                },
                { limit: V(i, E[0]) },
              ),
            },
            {
              value: 1,
              label: i.formatMessage(
                {
                  id: `learningBlock.carbonBudget.limitOption`,
                  defaultMessage: `{limit} °C`,
                },
                { limit: V(i, E[1]) },
              ),
            },
          ]);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.carbonBudget.controlsDescription`,
            defaultMessage: `Choose a warming limit and adjust cumulative future net carbon dioxide emissions. Positive emissions consume the remaining budget; sustained net-zero stops further budget use.`,
          }),
          children: (0, j.jsx)(g, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.carbonBudget.limitControl`,
                  defaultMessage: `Global-warming limit`,
                }),
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.warmingLimitIndex,
                options: c,
                optionLabelFormat: `text`,
                onChange: (e) =>
                  n(
                    {
                      warmingLimitIndex: Math.round(e),
                      futureEmissions: o.futureEmissions,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.carbonBudget.futureControl`,
                  defaultMessage: `Future net CO2`,
                }),
                unit: `GtCO2`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.carbonBudget.futureControlAria`,
                  defaultMessage: `Cumulative future net carbon dioxide emissions`,
                }),
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.futureEmissions,
                ...s,
                onChange: (e) =>
                  n(
                    {
                      warmingLimitIndex: o.warmingLimitIndex,
                      futureEmissions: e,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        let n = r(),
          i = w(e);
        return (0, j.jsx)(u, {
          reserveLines: 2,
          children: (0, j.jsx)(c, {
            children:
              i.futureEmissions === 0
                ? (0, j.jsx)(t, {
                    id: `learningBlock.carbonBudget.captionZero`,
                    defaultMessage: `Net-zero: about {budget} GtCO2 remains for {limit} °C (50%, Jan 2026)`,
                    values: {
                      budget: B(n, i.remainingBudget),
                      limit: V(n, i.warmingLimit),
                    },
                  })
                : i.status === `within`
                  ? (0, j.jsx)(t, {
                      id: `learningBlock.carbonBudget.captionWithin`,
                      defaultMessage: `+{future} GtCO2 leaves about {remaining} for {limit} °C (50%, Jan 2026)`,
                      values: {
                        future: B(n, i.futureEmissions),
                        remaining: B(n, i.remainingBudget),
                        limit: V(n, i.warmingLimit),
                      },
                    })
                  : i.status === `at`
                    ? (0, j.jsx)(t, {
                        id: `learningBlock.carbonBudget.captionAt`,
                        defaultMessage: `+{future} GtCO2 reaches the {limit} °C budget (50%, Jan 2026)`,
                        values: {
                          future: B(n, i.futureEmissions),
                          limit: V(n, i.warmingLimit),
                        },
                      })
                    : (0, j.jsx)(t, {
                        id: `learningBlock.carbonBudget.captionBeyond`,
                        defaultMessage: `+{future} GtCO2 is about {overshoot} over the {limit} °C budget (50%, Jan 2026)`,
                        values: {
                          future: B(n, i.futureEmissions),
                          limit: V(n, i.warmingLimit),
                          overshoot: B(n, i.overshoot),
                        },
                      }),
          }),
        });
      }));
  }))();
}
G();
export { W as Caption, U as Controls, H as Visualization, H as default };
//# sourceMappingURL=visualization-77e5617eb5ef.js.map
