import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as h,
  c as g,
  i as _,
  l as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-a216bd92b096.js";
var C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (r(),
      o(),
      d(),
      p(),
      g(),
      (C = a()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-accent)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = { fill: E, stroke: E, text: `var(--text-secondary)` }),
      (O = (e) => {
        switch (e) {
          case `peak`:
            return t({
              id: `learningBlock.businessCyclesV6.peakLabel`,
              defaultMessage: `Peak`,
            });
          case `trough`:
            return t({
              id: `learningBlock.businessCyclesV6.troughLabel`,
              defaultMessage: `Trough`,
            });
          case `contraction`:
            return t({
              id: `learningBlock.businessCyclesV6.contractionLabel`,
              defaultMessage: `Contraction`,
            });
          case `expansion`:
            return t({
              id: `learningBlock.businessCyclesV6.expansionLabel`,
              defaultMessage: `Expansion`,
            });
        }
      }),
      (k = (e) => {
        switch (e) {
          case `peak`:
            return t({
              id: `learningBlock.businessCyclesV6.peakCaption`,
              defaultMessage: `Peak: activity changes from rising to falling`,
            });
          case `trough`:
            return t({
              id: `learningBlock.businessCyclesV6.troughCaption`,
              defaultMessage: `Trough: activity changes from falling to rising`,
            });
          case `contraction`:
            return t({
              id: `learningBlock.businessCyclesV6.contractionCaption`,
              defaultMessage: `Contraction: activity is falling toward a trough`,
            });
          case `expansion`:
            return t({
              id: `learningBlock.businessCyclesV6.expansionCaption`,
              defaultMessage: `Expansion: activity is rising toward a peak`,
            });
        }
      }),
      (A = ({ values: e }) => {
        let t = v(e);
        return (0, C.jsx)(l, {
          reserveLines: 2,
          children: (0, C.jsx)(s, {
            content: (0, C.jsx)(n, { ...k(y(t.examinedTime)) }),
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = i(),
          a = v(e),
          o = y(a.examinedTime),
          s = r.formatMessage(O(o));
        return (0, C.jsx)(c, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.businessCyclesV6.controlsDescription`,
            defaultMessage: `Move the examined time through the business cycle to compare rising and falling activity and locate the turning points.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              u(`examinedTime`, b, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.businessCyclesV6.examinedTimeLabel`,
                  defaultMessage: `Examined time`,
                }),
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.businessCyclesV6.examinedTimeAriaLabel`,
                  defaultMessage: `Examined time in the business cycle`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.businessCyclesV6.examinedTimeAriaValue`,
                    defaultMessage: `{phase}, time position {time, number}`,
                  },
                  { phase: s, time: a.examinedTime },
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = v(e).examinedTime,
          a = h(r),
          o = y(r),
          s = n.formatMessage(O(o)),
          c = t === `thumbnail`,
          l = n.formatMessage(O(`peak`)),
          u = n.formatMessage(O(`trough`)),
          d = Math.max(b.min, r - 5),
          f = Math.min(b.max, r + 5),
          p = [
            ...(c
              ? []
              : [
                  {
                    x: _.firstTrough,
                    y: h(_.firstTrough),
                    label: u,
                    labelStyle: `background_text`,
                    labelPosition: `below`,
                    labelPillColorOverride: D,
                    appearance: { fill: w },
                    variant: `reference`,
                  },
                ]),
            {
              x: _.peak,
              y: h(_.peak),
              label: l,
              labelStyle: `background_text`,
              labelPosition: `above`,
              labelPillColorOverride: D,
              appearance: { fill: w },
              variant: `reference`,
            },
            {
              x: _.trough,
              y: h(_.trough),
              label: u,
              labelStyle: `background_text`,
              labelPosition: `below`,
              labelPillColorOverride: D,
              appearance: { fill: w },
              variant: `reference`,
            },
            { x: r, y: a, appearance: { fill: T } },
          ],
          g = {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              { id: `business-cycle`, kind: `polyline`, points: S, stroke: w },
              {
                id: `examined-activity`,
                kind: `polyline`,
                points: x(r - 8, r + 8),
                stroke: T,
              },
            ],
            segments: [
              ...(c
                ? []
                : [
                    {
                      from: { x: r, y: 0 },
                      to: { x: r, y: a },
                      kind: `guide`,
                      stroke: T,
                    },
                  ]),
              ...(o === `expansion` || o === `contraction`
                ? [
                    {
                      from: { x: d, y: h(d) },
                      to: { x: f, y: h(f) },
                      kind: `guide`,
                      stroke: T,
                      endMarker: `arrow`,
                    },
                  ]
                : []),
            ],
            points: p,
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.businessCyclesV6.visualizationDescription`,
                defaultMessage: `Business-cycle graph of broad economic activity over time. The examined position is in {phase}; the activity index is {activity, number} on a consistent illustrative scale.`,
              },
              { phase: s, activity: Math.round(a) },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: n.formatMessage({
              id: `learningBlock.businessCyclesV6.timeAxisLabel`,
              defaultMessage: `Time (illustrative)`,
            }),
            yAxisLabel: n.formatMessage({
              id: `learningBlock.businessCyclesV6.activityAxisLabel`,
              defaultMessage: `Activity`,
            }),
          },
          E = (0, C.jsx)(m, { ...g });
        return c
          ? E
          : (0, C.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `w-full`,
              children: E,
            });
      }));
  }))();
}
N();
export {
  A as BusinessCyclesCaption,
  j as BusinessCyclesControls,
  M as BusinessCyclesVisualization,
};
//# sourceMappingURL=visualization-be948b3cec65.js.map
