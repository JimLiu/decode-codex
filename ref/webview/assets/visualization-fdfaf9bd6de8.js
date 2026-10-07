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
  a as h,
  i as g,
  n as _,
} from "./production-possibilities-ac07e1edadc7.js";
import { n as v, t as y } from "./type-358342ea04f6.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (h(),
      y(),
      (b = 7.4),
      (x = 0.14),
      (S = { ...v.parameters.capacity_change_percent, step: 1 }),
      (C = { capacity_change_percent: S.defaultValue }),
      (w = (e) => ({
        capacity_change_percent:
          typeof e.capacity_change_percent == `number` &&
          Number.isFinite(e.capacity_change_percent)
            ? Math.min(S.max, Math.max(S.min, e.capacity_change_percent))
            : C.capacity_change_percent,
      })),
      (T = (e) => {
        let t = w(e),
          n = b * (1 + t.capacity_change_percent / 100),
          r = n > b ? `outward` : n < b ? `inward` : `unchanged`,
          i = Math.SQRT1_2,
          a = n - b,
          o = b + a * x,
          s = n - a * x;
        return {
          ...t,
          direction: r,
          initialCurve: _(b),
          changedCurve: _(n),
          initialScale: b,
          changedScale: n,
          arrowFrom: g(o, i),
          arrowTo: g(s, i),
        };
      }));
  }))();
}
var D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      p(),
      E(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = ({ values: e }) => {
        let n = T(e),
          r = `(PPC)`;
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, {
            children:
              n.direction === `unchanged`
                ? (0, D.jsx)(t, {
                    id: `learningBlock.ppcGrowth.caption.unchanged`,
                    defaultMessage: `No growth: the production possibilities curve {notation} stays fixed`,
                    values: { notation: r },
                  })
                : n.direction === `outward`
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.ppcGrowth.caption.outward`,
                      defaultMessage: `{percent}% growth shifts the production possibilities curve {notation} outward`,
                      values: {
                        percent: n.capacity_change_percent,
                        notation: r,
                      },
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.ppcGrowth.caption.inward`,
                      defaultMessage: `{percent}% decline shifts the production possibilities curve {notation} inward`,
                      values: {
                        percent: Math.abs(n.capacity_change_percent),
                        notation: r,
                      },
                    }),
          }),
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = i.formatMessage({
            id: `learningBlock.ppcGrowth.control.ariaLabel`,
            defaultMessage: `Capacity change`,
          });
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.ppcGrowth.controls`,
            defaultMessage: `Adjust productive capacity to move the new production possibilities curve outward or inward while the initial curve stays fixed.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                unit: `%`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.capacity_change_percent,
                ariaLabel: s,
                onChange: (e) => {
                  n(
                    { ...o, capacity_change_percent: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = n.formatMessage(
            {
              id: `learningBlock.ppcGrowth.graph.initialPpc`,
              defaultMessage: `Initial {notation}`,
            },
            { notation: `PPC` },
          ),
          o = n.formatMessage(
            {
              id: `learningBlock.ppcGrowth.graph.newPpc`,
              defaultMessage: `New {notation}`,
            },
            { notation: `PPC` },
          ),
          s = n.formatMessage({
            id: `learningBlock.ppcGrowth.graph.good1`,
            defaultMessage: `Good 1`,
          }),
          c = n.formatMessage({
            id: `learningBlock.ppcGrowth.graph.good2`,
            defaultMessage: `Good 2`,
          }),
          l = n.formatMessage(
            i.direction === `outward`
              ? {
                  id: `learningBlock.ppcGrowth.graph.outwardAria`,
                  defaultMessage: `outward`,
                  description: `Accessible direction word describing a production possibilities curve shift away from the origin.`,
                }
              : i.direction === `inward`
                ? {
                    id: `learningBlock.ppcGrowth.graph.inwardAria`,
                    defaultMessage: `inward`,
                    description: `Accessible direction word describing a production possibilities curve shift toward the origin.`,
                  }
                : {
                    id: `learningBlock.ppcGrowth.graph.unchangedAria`,
                    defaultMessage: `nowhere`,
                    description: `Accessible direction word when the production possibilities curve does not move.`,
                  },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.ppcGrowth.graph.ariaGood1Good2`,
              defaultMessage: `Production possibilities curve graph with Good 1 on the horizontal axis and Good 2 on the vertical axis. The initial {notation} stays fixed while the new {notation} shifts {direction}, showing {capacity}.`,
            },
            {
              notation: `PPC`,
              direction: l,
              capacity: n.formatMessage(
                i.direction === `outward`
                  ? {
                      id: `learningBlock.ppcGrowth.graph.expandedCapacityAria`,
                      defaultMessage: `expanded productive capacity`,
                      description: `Accessible outcome phrase for an outward PPC shift.`,
                    }
                  : i.direction === `inward`
                    ? {
                        id: `learningBlock.ppcGrowth.graph.contractedCapacityAria`,
                        defaultMessage: `contracted productive capacity`,
                        description: `Accessible outcome phrase for an inward PPC shift.`,
                      }
                    : {
                        id: `learningBlock.ppcGrowth.graph.unchangedCapacityAria`,
                        defaultMessage: `unchanged productive capacity`,
                        description: `Accessible outcome phrase when productive capacity is unchanged.`,
                      },
              ),
            },
          ),
          d = i.direction !== `unchanged`,
          f = d
            ? [
                {
                  id: `shift-arrow`,
                  from: i.arrowFrom,
                  to: i.arrowTo,
                  kind: `shift`,
                  stroke: O,
                  endMarker: `arrow`,
                },
              ]
            : [];
        return (0, D.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `initial-ppc`,
              kind: `polyline`,
              variant: `reference`,
              points: i.initialCurve,
              label: a,
              stroke: O,
            },
            {
              id: `changed-ppc`,
              kind: `polyline`,
              points: i.changedCurve,
              label: o,
              stroke: O,
            },
          ],
          segments: f,
          legend: [
            { label: a, stroke: O, variant: `reference`, active: d },
            { label: o, stroke: O },
          ],
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: s,
          yAxisLabel: c,
        });
      }));
  }))();
}
M();
export {
  k as PpcGrowthCaption,
  A as PpcGrowthControls,
  j as PpcGrowthVisualization,
};
//# sourceMappingURL=visualization-fdfaf9bd6de8.js.map
