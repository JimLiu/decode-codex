import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as f,
  i as p,
  t as m,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as h, t as g, u as _ } from "./notation-db130bf677b5.js";
import {
  a as v,
  i as y,
  n as b,
} from "./production-possibilities-ac07e1edadc7.js";
var x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (n(),
      a(),
      u(),
      h(),
      v(),
      f(),
      (x = i()),
      (S = t({
        lrasPanel: {
          id: `learningBlock.longRunGrowth.lrasPanel`,
          defaultMessage: `Long-run aggregate supply`,
        },
        ppcPanel: {
          id: `learningBlock.longRunGrowth.ppcPanel`,
          defaultMessage: `Production possibilities`,
        },
        priceLevel: {
          id: `learningBlock.longRunGrowth.priceLevel`,
          defaultMessage: `Price level`,
        },
        capitalGoods: {
          id: `learningBlock.longRunGrowth.axis.capitalGoods`,
          defaultMessage: `Capital goods`,
        },
        consumerGoods: {
          id: `learningBlock.longRunGrowth.axis.consumerGoods`,
          defaultMessage: `Consumer goods`,
        },
        growthControl: {
          id: `learningBlock.longRunGrowth.growthControl`,
          defaultMessage: `Productivity / resources`,
        },
        growthControlAria: {
          id: `learningBlock.longRunGrowth.growthControlAria`,
          defaultMessage: `Productivity or resource growth`,
        },
        growthControlValue: {
          id: `learningBlock.longRunGrowth.growthControlValue`,
          defaultMessage: `{growth}% growth`,
        },
        noGrowthCaption: {
          id: `learningBlock.longRunGrowth.noGrowthCaption`,
          defaultMessage: `At 0% growth, potential output and the production possibilities curve ({ppc}) stay at their original capacity.`,
        },
        growthCaption: {
          id: `learningBlock.longRunGrowth.growthCaption`,
          defaultMessage: `{growth}% growth raises potential output: long-run supply ({lras}) shifts right and the production possibilities curve ({ppc}) shifts outward.`,
        },
        lrasAria: {
          id: `learningBlock.longRunGrowth.lrasAria`,
          defaultMessage: `LRAS graph showing potential real GDP shifting right by {growth, plural, one {# percent} other {# percent}}.`,
        },
        ppcAria: {
          id: `learningBlock.longRunGrowth.ppcAria`,
          defaultMessage: `Production possibilities graph showing the frontier shifting outward by {growth, plural, one {# percent} other {# percent}}.`,
        },
      })),
      (C = 4.6),
      (w = 7),
      (T = b(w)),
      (E = y(w, Math.SQRT1_2)),
      (D = (e) => Math.min(45, Math.max(0, e))),
      (O = (e) => Math.round(D(e))),
      (k = (e) => {
        let t = 1 + D(e) / 100;
        return b(w * t);
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = O(e.growthPercent);
        return (0, x.jsx)(s, {
          children: (0, x.jsx)(d, {
            inputs: [
              l(`growthPercent`, { min: 0, max: 45, step: 1 }, e, t, {
                variable: n.formatMessage(S.growthControl),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: n.formatMessage(S.growthControlAria),
                ariaValueText: n.formatMessage(S.growthControlValue, {
                  growth: i,
                }),
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(e.growthPercent);
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, {
            content: t.formatMessage(
              n === 0 ? S.noGrowthCaption : S.growthCaption,
              {
                growth: n,
                lras: g.longRunAggregateSupply,
                ppc: g.productionPossibilitiesCurve,
              },
            ),
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = O(e.growthPercent),
          a = 1 + i / 100,
          o = C * a,
          s = k(i),
          c = `var(--learning-block-color-primary)`;
        return (0, x.jsx)(p, {
          presentationMode: t,
          panels: [
            {
              title: n.formatMessage(S.lrasPanel),
              visualization: (0, x.jsx)(m, {
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: 0, xMax: 9, yMin: 0, yMax: 9 },
                  equalScale: !1,
                  paddingUnits: 0,
                },
                xAxisLabel: _(n),
                yAxisLabel: n.formatMessage(S.priceLevel),
                showCoordinateTooltip: !1,
                series: [
                  {
                    id: `lras-original`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: C, y: 0 },
                    to: { x: C, y: 8.5 },
                    stroke: c,
                  },
                  {
                    id: `lras-current`,
                    kind: `line-segment`,
                    from: { x: o, y: 0 },
                    to: { x: o, y: 8.5 },
                    stroke: c,
                  },
                ],
                segments:
                  i > 0
                    ? [
                        {
                          from: { x: C, y: 7.2 },
                          to: { x: o, y: 7.2 },
                          kind: `shift`,
                          stroke: c,
                          endMarker: `arrow`,
                        },
                      ]
                    : [],
                presentationMode: t,
                ariaLabel: n.formatMessage(S.lrasAria, { growth: i }),
              }),
            },
            {
              title: n.formatMessage(S.ppcPanel),
              visualization: (0, x.jsx)(m, {
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: 0, xMax: 10.5, yMin: 0, yMax: 10.5 },
                  equalScale: !1,
                  paddingUnits: 0,
                },
                xAxisLabel: n.formatMessage(S.consumerGoods),
                yAxisLabel: n.formatMessage(S.capitalGoods),
                showCoordinateTooltip: !1,
                series: [
                  {
                    id: `ppc-original`,
                    kind: `polyline`,
                    variant: `reference`,
                    points: T,
                    stroke: c,
                  },
                  { id: `ppc-current`, kind: `polyline`, points: s, stroke: c },
                ],
                segments:
                  i > 0
                    ? [
                        {
                          from: E,
                          to: { x: E.x * a, y: E.y * a },
                          kind: `shift`,
                          stroke: c,
                          endMarker: `arrow`,
                        },
                      ]
                    : [],
                presentationMode: t,
                ariaLabel: n.formatMessage(S.ppcAria, { growth: i }),
              }),
            },
          ],
        });
      }));
  }))();
}
N();
export {
  j as LongRunGrowthCaption,
  A as LongRunGrowthControls,
  M as LongRunGrowthVisualization,
};
//# sourceMappingURL=visualization-c719347ca0f2.js.map
