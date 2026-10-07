import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./type-6a0aad7ace5c.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    (x(),
      (S = [
        `efficiency`,
        `renewables`,
        `fuel_switching`,
        `nuclear`,
        `carbon_capture`,
        `forests_soils`,
      ]),
      (C = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e ?? t), n), r) : t),
      (w = (e) => ({
        required_wedges: C(
          e.required_wedges,
          b.parameters.required_wedges.defaultValue,
          b.parameters.required_wedges.min,
          b.parameters.required_wedges.max,
        ),
        horizon_years: C(
          e.horizon_years,
          b.parameters.horizon_years.defaultValue,
          b.parameters.horizon_years.min,
          b.parameters.horizon_years.max,
        ),
        selected_strategy: C(e.selected_strategy, 0, 0, S.length - 1),
        efficiency: C(e.efficiency, 1, 0, 2),
        renewables: C(e.renewables, 1, 0, 2),
        fuel_switching: C(e.fuel_switching, 0, 0, 2),
        nuclear: C(e.nuclear, 0, 0, 2),
        carbon_capture: C(e.carbon_capture, 0, 0, 2),
        forests_soils: C(e.forests_soils, 0, 0, 2),
      })),
      (T = (e, t) => w({ ...e, ...t })),
      (E = (e) => {
        let t = w(e),
          n = S.reduce((e, n) => e + t[n], 0),
          r = Math.max(t.required_wedges - n, 0),
          i = Math.max(n - t.required_wedges, 0);
        return {
          ...t,
          totalWedges: n,
          remainingWedges: r,
          extraWedges: i,
          endpointReduction: n,
          cumulativeAvoided: (n * t.horizon_years) / 2,
          baselineEndpoint: 7 + t.required_wedges,
          achievedEndpoint: 7 + t.required_wedges - n,
          status:
            n < t.required_wedges
              ? `short`
              : n === t.required_wedges
                ? `filled`
                : `exceeds`,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      v(),
      D(),
      (O = a()),
      (k = 2004),
      (A = {
        efficiency: `var(--learning-block-accent)`,
        renewables: `var(--learning-block-color-primary)`,
        fuel_switching: `var(--learning-block-color-secondary)`,
        nuclear: `var(--learning-block-color-companion)`,
        carbon_capture: `var(--learning-block-color-third)`,
        forests_soils: `var(--learning-block-color-fourth)`,
      }),
      (j = `var(--text-secondary)`),
      (M = `var(--text-primary)`),
      (N = `var(--text-tertiary)`),
      (P = (e, n) =>
        n.formatMessage(
          {
            efficiency: t({
              id: `learningBlock.climateMitigationWedges.strategy.efficiency`,
              defaultMessage: `Energy efficiency`,
            }),
            renewables: t({
              id: `learningBlock.climateMitigationWedges.strategy.renewables`,
              defaultMessage: `Renewable power`,
            }),
            fuel_switching: t({
              id: `learningBlock.climateMitigationWedges.strategy.fuelSwitching`,
              defaultMessage: `Fuel & electric`,
            }),
            nuclear: t({
              id: `learningBlock.climateMitigationWedges.strategy.nuclear`,
              defaultMessage: `Nuclear power`,
            }),
            carbon_capture: t({
              id: `learningBlock.climateMitigationWedges.strategy.carbonCapture`,
              defaultMessage: `Carbon capture`,
            }),
            forests_soils: t({
              id: `learningBlock.climateMitigationWedges.strategy.forestsSoils`,
              defaultMessage: `Forests & farms`,
            }),
          }[e],
        )),
      (F = (e, n) =>
        n.formatMessage(
          {
            efficiency: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.efficiency`,
              defaultMessage: `Energy efficiency and conservation`,
            }),
            renewables: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.renewables`,
              defaultMessage: `Renewable electricity`,
            }),
            fuel_switching: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.fuelSwitching`,
              defaultMessage: `Fuel switching and electrification`,
            }),
            nuclear: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.nuclear`,
              defaultMessage: `Nuclear electricity`,
            }),
            carbon_capture: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.carbonCapture`,
              defaultMessage: `Carbon capture and storage`,
            }),
            forests_soils: t({
              id: `learningBlock.climateMitigationWedges.strategyAria.forestsSoils`,
              defaultMessage: `Forestry and agriculture`,
            }),
          }[e],
        )),
      (I = (e, n) =>
        n.formatMessage(
          {
            efficiency: t({
              id: `learningBlock.climateMitigationWedges.legend.efficiency`,
              defaultMessage: `Efficiency`,
            }),
            renewables: t({
              id: `learningBlock.climateMitigationWedges.legend.renewables`,
              defaultMessage: `Renewables`,
            }),
            fuel_switching: t({
              id: `learningBlock.climateMitigationWedges.legend.fuelSwitching`,
              defaultMessage: `Fuel/electric`,
            }),
            nuclear: t({
              id: `learningBlock.climateMitigationWedges.legend.nuclear`,
              defaultMessage: `Nuclear`,
            }),
            carbon_capture: t({
              id: `learningBlock.climateMitigationWedges.legend.carbonCapture`,
              defaultMessage: `Capture`,
            }),
            forests_soils: t({
              id: `learningBlock.climateMitigationWedges.legend.forestsSoils`,
              defaultMessage: `Forestry`,
            }),
          }[e],
        )),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = E(e),
          s = S[a.selected_strategy],
          c = p(
            S.map((e, t) => ({ value: t, label: P(e, r), ariaLabel: F(e, r) })),
          ),
          l = p(
            Array.from({ length: 3 }, (e, t) => ({
              value: t,
              label: r.formatNumber(t),
              ariaLabel: r.formatMessage(
                {
                  id: `learningBlock.climateMitigationWedges.controls.contributionOption`,
                  defaultMessage: `{count, plural, =0 {zero wedges} one {one wedge} other {# wedges}}`,
                },
                { count: t },
              ),
            })),
          );
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.climateMitigationWedges.controls.description`,
            defaultMessage: `Choose a mitigation strategy, then choose zero, one, or two wedges. The selected wedges are highlighted and other contributions remain visible.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: a.selected_strategy,
                options: c,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.climateMitigationWedges.controls.strategy`,
                  defaultMessage: `Mitigation strategy`,
                }),
                onChange: (n) =>
                  t(
                    T(e, { selected_strategy: n }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: a[s],
                options: l,
                ariaLabel: r.formatMessage(
                  {
                    id: `learningBlock.climateMitigationWedges.controls.selectedContribution`,
                    defaultMessage: `{strategy} contribution`,
                  },
                  { strategy: F(s, r) },
                ),
                onChange: (n) =>
                  t(
                    T(e, { [s]: n }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = i(),
          n = E(e),
          r =
            n.status === `short`
              ? t.formatMessage(
                  {
                    id: `learningBlock.climateMitigationWedges.caption.short`,
                    defaultMessage: `{count, plural, one {# wedge short} other {# wedges short}}`,
                  },
                  { count: n.remainingWedges },
                )
              : n.status === `filled`
                ? t.formatMessage({
                    id: `learningBlock.climateMitigationWedges.caption.filled`,
                    defaultMessage: `gap filled`,
                  })
                : t.formatMessage(
                    {
                      id: `learningBlock.climateMitigationWedges.caption.exceeds`,
                      defaultMessage: `{count, plural, one {# wedge beyond the gap} other {# wedges beyond the gap}}`,
                    },
                    { count: n.extraWedges },
                  );
        return (0, O.jsx)(d, {
          reserveLines: 3,
          children: (0, O.jsx)(l, {
            children: t.formatMessage(
              {
                id: `learningBlock.climateMitigationWedges.caption.summary`,
                defaultMessage: `{filled, number}/{required, number} wedges: {rate, number} billion tonnes C/year in {endYear}; {cumulative, number} billion tonnes C avoided — {status}`,
              },
              {
                filled: n.totalWedges,
                required: n.required_wedges,
                rate: n.endpointReduction,
                endYear: t.formatNumber(k + n.horizon_years, {
                  useGrouping: !1,
                }),
                cumulative: n.cumulativeAvoided,
                status: r,
              },
            ),
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = E(e),
          a = t === `thumbnail`,
          o = k + r.horizon_years,
          s = S[r.selected_strategy],
          c = S.flatMap((e) => Array.from({ length: r[e] }, () => e)),
          l = Math.max(r.required_wedges, r.totalWedges),
          u = Array.from({ length: l }, (e, t) => {
            let n = c[t],
              i = n === s;
            return {
              points: [
                { x: k, y: 7 },
                { x: o, y: 7 + r.required_wedges - t },
                { x: o, y: 7 + r.required_wedges - t - 1 },
              ],
              fill: n ? A[n] : `var(--learning-block-accent-surface)`,
              opacity: n ? (i ? 1 : 0.78) : 0.92,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: a ? 1.2 : 1.5,
            };
          }),
          d = n.formatMessage(
            {
              id: `learningBlock.climateMitigationWedges.visualization.aria`,
              defaultMessage: `Stabilization-wedges graph using the classic illustrative {startYear} starting point. The reference path rises from {start, number} to {baseline, number} billion tonnes of carbon per year by {endYear}, while the flat path remains at {start, number}. The portfolio supplies {filled, number} of {required, number} wedges, reaches {achieved, number} billion tonnes of carbon per year, and avoids {cumulative, number} billion tonnes of carbon over {horizon, plural, one {# year} other {# years}}. The selected strategy is {strategy}. The portfolio is {status}.`,
            },
            {
              start: 7,
              startYear: n.formatNumber(k, { useGrouping: !1 }),
              baseline: r.baselineEndpoint,
              endYear: n.formatNumber(o, { useGrouping: !1 }),
              filled: r.totalWedges,
              required: r.required_wedges,
              achieved: r.achievedEndpoint,
              cumulative: r.cumulativeAvoided,
              horizon: r.horizon_years,
              strategy: F(s, n),
              status:
                r.status === `short`
                  ? n.formatMessage({
                      id: `learningBlock.climateMitigationWedges.visualization.statusShort`,
                      defaultMessage: `short of the illustrative target`,
                    })
                  : r.status === `filled`
                    ? n.formatMessage({
                        id: `learningBlock.climateMitigationWedges.visualization.statusFilled`,
                        defaultMessage: `exactly at the illustrative target`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.climateMitigationWedges.visualization.statusExceeds`,
                        defaultMessage: `beyond the illustrative target`,
                      }),
            },
          );
        return (0, O.jsx)(_, {
          ...y(t),
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: k,
              xMax: o,
              yMin: Math.min(5, r.achievedEndpoint - 3),
              yMax: 7 + r.required_wedges + 1,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `baseline`,
              kind: `line-segment`,
              from: { x: k, y: 7 },
              to: { x: o, y: r.baselineEndpoint },
              stroke: j,
              strokeWidth: a ? 2.2 : 2.4,
              strokeDasharray: a ? `6 3` : `7 4`,
            },
            {
              id: `target`,
              kind: `line-segment`,
              from: { x: k, y: 7 },
              to: { x: o, y: 7 },
              stroke: N,
              strokeWidth: a ? 2.1 : 2.2,
            },
            {
              id: `result`,
              kind: `line-segment`,
              from: { x: k, y: 7 },
              to: { x: o, y: r.achievedEndpoint },
              stroke: M,
              strokeWidth: a ? 2.6 : 2.8,
            },
          ],
          polygons: u,
          legend: a
            ? void 0
            : [
                {
                  label: n.formatMessage({
                    id: `learningBlock.climateMitigationWedges.legend.reference`,
                    defaultMessage: `Reference`,
                  }),
                  stroke: j,
                  strokeWidth: 2.4,
                  strokeDasharray: `7 4`,
                },
                {
                  label: n.formatMessage({
                    id: `learningBlock.climateMitigationWedges.legend.result`,
                    defaultMessage: `Result`,
                  }),
                  stroke: M,
                  strokeWidth: 2.8,
                },
                {
                  label: n.formatMessage({
                    id: `learningBlock.climateMitigationWedges.legend.flatPath`,
                    defaultMessage: `Flat path`,
                  }),
                  stroke: N,
                  strokeWidth: 2.2,
                },
                ...S.map((e) => ({
                  kind: `area`,
                  label: I(e, n),
                  stroke: A[e],
                  fill: A[e],
                  active: r[e] > 0,
                })),
              ],
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.climateMitigationWedges.axis.year`,
                defaultMessage: `Year`,
              }),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.climateMitigationWedges.axis.emissions`,
                defaultMessage: `GtC/year`,
              }),
        });
      }));
  }))();
}
B();
export {
  R as ClimateMitigationWedgesCaption,
  L as ClimateMitigationWedgesControls,
  z as ClimateMitigationWedgesVisualization,
};
//# sourceMappingURL=visualization-d5e4f0347793.js.map
