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
import { d as v, i as y, t as b } from "./notation-db130bf677b5.js";
import {
  a as x,
  i as S,
  n as C,
  r as w,
  t as T,
} from "./model-369729e41a59.js";
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      m(),
      v(),
      d(),
      g(),
      S(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--text-tertiary)`),
      (j = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (M = ({ values: e }) => {
        let n = r(),
          i = w(e),
          a = j(n, i.employment),
          o = j(n, i.wage);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children: i.hasInteriorIntersection
              ? (0, E.jsx)(t, {
                  id: `learningBlock.competitiveLaborHiring.caption`,
                  defaultMessage: `Hire {laborCount, plural, one {{labor} unit of labor} other {{labor} units of labor}}: at wage {wage}, {revenueProduct} = {factorCost}.`,
                  values: {
                    laborCount: f(i.employment, { maximumFractionDigits: 1 }),
                    labor: a,
                    wage: o,
                    revenueProduct: b.marginalRevenueProduct,
                    factorCost: b.marginalFactorCost,
                  },
                })
              : (0, E.jsx)(t, {
                  id: `learningBlock.competitiveLaborHiring.noHireCaption`,
                  defaultMessage: `Hire 0 units of labor: wage {wage} is above {revenueProduct} for every worker shown.`,
                  values: { wage: o, revenueProduct: b.marginalRevenueProduct },
                }),
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          o = x(e),
          s = p(i),
          c = (e) =>
            n(
              (t) => x({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.competitiveLaborHiring.controlsDescription`,
            defaultMessage: `Adjust the market wage or output price. The graph keeps the same axes and shows how the competitive firm hires where marginal revenue product equals marginal factor cost.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                ...C,
                ...s,
                variable: i.formatMessage({
                  id: `learningBlock.competitiveLaborHiring.wageControl`,
                  defaultMessage: `Wage`,
                }),
                value: o.wage,
                onChange: (e) => c({ wage: e }),
              },
              {
                ...T,
                ...s,
                variable: i.formatMessage({
                  id: `learningBlock.competitiveLaborHiring.outputPriceControl`,
                  defaultMessage: `Output price`,
                }),
                value: o.outputPrice,
                onChange: (e) => c({ outputPrice: e }),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = j(n, i.employment),
          s = j(n, i.wage),
          c = y(n, `marginalRevenueProduct`),
          l = n.formatMessage(
            {
              id: `learningBlock.competitiveLaborHiring.wageLineLabel`,
              defaultMessage: `Wage / factor cost ({wage} = {factorCost})`,
            },
            { wage: b.wage, factorCost: b.marginalFactorCost },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.competitiveLaborHiring.visualization`,
              defaultMessage: `Competitive firm labor-hiring graph. A downward-sloping MRP curve meets a horizontal wage equals MFC line at {laborCount, plural, one {{labor} unit of labor} other {{labor} units of labor}} and wage {wage}.`,
            },
            {
              laborCount: f(i.employment, { maximumFractionDigits: 1 }),
              labor: o,
              wage: s,
            },
          );
        return (0, E.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `mrp`,
              kind: `line-segment`,
              from: { x: 0, y: i.mrpIntercept },
              to: { x: 100, y: i.mrpAtHundred },
              label: c,
              stroke: D,
            },
            {
              id: `wage-mfc`,
              kind: `line-segment`,
              from: { x: 0, y: i.wage },
              to: { x: 100, y: i.wage },
              label: l,
              stroke: O,
            },
          ],
          segments: [
            ...(a
              ? []
              : [
                  {
                    id: `employment-guide`,
                    kind: `guide`,
                    from: { x: i.employment, y: 0 },
                    to: { x: i.employment, y: i.wage },
                    stroke: A,
                  },
                  {
                    id: `wage-guide`,
                    kind: `guide`,
                    from: { x: 0, y: i.wage },
                    to: { x: i.employment, y: i.wage },
                    stroke: A,
                  },
                ]),
          ],
          legend: !0,
          points: [{ x: i.employment, y: i.wage, appearance: { fill: k } }],
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.competitiveLaborHiring.laborAxis`,
                defaultMessage: `Labor`,
              }),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.competitiveLaborHiring.wageAxis`,
                defaultMessage: `Wage / revenue product`,
              }),
        });
      }));
  }))();
}
F();
export {
  M as CompetitiveLaborHiringCaption,
  N as CompetitiveLaborHiringControls,
  P as CompetitiveLaborHiringVisualization,
};
//# sourceMappingURL=visualization-1d3ba51e9248.js.map
