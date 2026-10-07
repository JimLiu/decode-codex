import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b,
} from "./model-7f6fce9d5547.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      _(),
      (x = i()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (T = `var(--learning-block-color-companion)`),
      (E = ({ values: e, setValues: t }) => {
        let n = r().formatMessage({
          id: `learningBlock.ppcOpportunityCost.control.additionalGood1Aria`,
          defaultMessage: `Additional Good 1`,
        });
        return (0, x.jsx)(s, {
          screenReaderContent: n,
          children: (0, x.jsx)(p, {
            inputs: [
              d(
                `extraWheat`,
                {
                  min: b.min,
                  max: b.max,
                  step: b.step,
                  variable: n,
                  variableFormat: `text`,
                },
                e,
                t,
                { ariaLabel: n, value: g(e.extraWheat) },
              ),
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let n = r(),
          i = y(e);
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.ppcOpportunityCost.caption.good1AndGood2`,
              defaultMessage: `Gain {gainedCount, plural, one {{gained} unit of Good 1} other {{gained} units of Good 1}}; give up {forgoneCount, plural, one {{forgone} unit of Good 2} other {{forgone} units of Good 2}}. Opportunity cost: {costCount, plural, one {{cost} unit of Good 2 per unit of Good 1} other {{cost} units of Good 2 per unit of Good 1}}.`,
              values: {
                gainedCount: u(i.gained, { maximumFractionDigits: 2 }),
                gained: n.formatNumber(i.gained, { maximumFractionDigits: 2 }),
                forgoneCount: u(i.forgone, { maximumFractionDigits: 2 }),
                forgone: n.formatNumber(i.forgone, {
                  maximumFractionDigits: 2,
                }),
                costCount: u(i.opportunityCostPerUnit, {
                  maximumFractionDigits: 2,
                }),
                cost: n.formatNumber(i.opportunityCostPerUnit, {
                  maximumFractionDigits: 2,
                }),
              },
            }),
          }),
        });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = y(e),
          o = (e) => ({ fill: e }),
          s = [
            { x: a.start.x, y: a.start.y, appearance: o(T) },
            { x: a.end.x, y: a.end.y, appearance: o(C) },
          ],
          c = (e, t) => ({ from: e, to: t, kind: `guide`, stroke: w }),
          l = [
            a.start,
            ...v.filter((e) => e.x > a.start.x && e.x < a.end.x),
            a.end,
          ],
          d = [
            c({ x: a.start.x, y: 0 }, a.start),
            c({ x: 0, y: a.start.y }, a.start),
            c({ x: a.end.x, y: 0 }, a.end),
            c({ x: 0, y: a.end.y }, a.end),
          ],
          f = n.formatMessage(
            {
              id: `learningBlock.ppcOpportunityCost.visualizationAria.good1AndGood2`,
              defaultMessage: `Production possibilities curve with a movement from point A at {startGood1Count, plural, one {{startGood1} unit of Good 1} other {{startGood1} units of Good 1}} and {startGood2Count, plural, one {{startGood2} unit of Good 2} other {{startGood2} units of Good 2}} to point {point} at {good1Count, plural, one {{good1} unit of Good 1} other {{good1} units of Good 1}} and {good2Count, plural, one {{good2} unit of Good 2} other {{good2} units of Good 2}}. The move gains {gainedCount, plural, one {{gained} unit of Good 1} other {{gained} units of Good 1}} and gives up {forgoneCount, plural, one {{forgone} unit of Good 2} other {{forgone} units of Good 2}}.`,
            },
            {
              startGood1Count: u(a.start.x, { maximumFractionDigits: 2 }),
              startGood1: n.formatNumber(a.start.x, {
                maximumFractionDigits: 2,
              }),
              startGood2Count: u(a.start.y, { maximumFractionDigits: 2 }),
              startGood2: n.formatNumber(a.start.y, {
                maximumFractionDigits: 2,
              }),
              point: a.end.label,
              good1Count: u(a.end.x, { maximumFractionDigits: 2 }),
              good1: n.formatNumber(a.end.x, { maximumFractionDigits: 2 }),
              good2Count: u(a.end.y, { maximumFractionDigits: 2 }),
              good2: n.formatNumber(a.end.y, { maximumFractionDigits: 2 }),
              gainedCount: u(a.gained, { maximumFractionDigits: 2 }),
              gained: n.formatNumber(a.gained, { maximumFractionDigits: 2 }),
              forgoneCount: u(a.forgone, { maximumFractionDigits: 2 }),
              forgone: n.formatNumber(a.forgone, { maximumFractionDigits: 2 }),
            },
          );
        return (0, x.jsx)(h, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            { id: `ppc`, kind: `polyline`, points: v, stroke: S },
            {
              id: `production-movement`,
              kind: `polyline`,
              points: l,
              stroke: C,
            },
          ],
          points: s,
          segments: d,
          ariaLabel: f,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ppcOpportunityCost.axis.good1`,
                defaultMessage: `Good 1`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ppcOpportunityCost.axis.good2`,
                defaultMessage: `Good 2`,
              }),
        });
      }));
  }))();
}
k();
export { D as Caption, E as Controls, O as Visualization };
//# sourceMappingURL=visualization-5e54cc1fb731.js.map
