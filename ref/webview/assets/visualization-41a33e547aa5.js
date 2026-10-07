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
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-f675b47b1a69.js";
var T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      x(),
      (E = a()),
      (D = { xMin: 0, xMax: 8.5, yMin: 0, yMax: 10 }),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--text-primary)`),
      (j = 6.7),
      (M = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            children: (0, E.jsx)(t, {
              id: `learningBlock.shadowPrice.stateCaption`,
              defaultMessage: `b={resourceLimit}: optimum ({x},{y}), P={profit}, shadow={shadowPrice}.`,
              values: {
                resourceLimit: n.formatNumber(i.resourceLimit, {
                  maximumFractionDigits: 1,
                }),
                x: n.formatNumber(i.optimum.x, { maximumFractionDigits: 2 }),
                y: n.formatNumber(i.optimum.y, { maximumFractionDigits: 2 }),
                profit: n.formatNumber(i.maximumProfit, {
                  maximumFractionDigits: 2,
                }),
                shadowPrice: n.formatNumber(i.shadowPrice, {
                  maximumFractionDigits: 2,
                }),
              },
            }),
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          s = p(i),
          c = (e) => {
            (0, T.startTransition)(() => {
              n(
                C({ resourceLimit: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.shadowPrice.controlsDescription`,
            defaultMessage: `Move the resource limit slider or drag the handle on the movable resource constraint. The feasible region, optimal production point, and maximum profit update together.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                variable: `b`,
                variableFormat: `katex`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.resourceLimit,
                ...s,
                onChange: c,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.shadowPrice.resourceLimitLabel`,
                    defaultMessage: `Resource limit {variable}`,
                  },
                  { variable: `b` },
                ),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.shadowPrice.resourceLimitValue`,
                    defaultMessage: `{value} resource units`,
                  },
                  {
                    value: i.formatNumber(a.resourceLimit, {
                      maximumFractionDigits: 1,
                    }),
                  },
                ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, T.useDeferredValue)(e),
          s = y(a),
          c = (0, T.useRef)({
            rawLimit: s.resourceLimit,
            committedLimit: s.resourceLimit,
          }),
          l = n === `thumbnail`,
          u = v(w, D),
          d = v({ a: 1, b: 2, c: s.resourceLimit }, D),
          f = v({ a: b.x, b: b.y, c: s.maximumProfit }, D),
          p = i.formatMessage({
            id: `learningBlock.shadowPrice.dragHandleLabel`,
            defaultMessage: `Drag`,
          }),
          m = [{ kind: `highlight`, points: s.feasibleVertices, fill: O }],
          h = [
            ...(u
              ? [
                  {
                    ...u,
                    kind: `line-segment`,
                    label: `2x + y ≤ 12`,
                    stroke: k,
                  },
                ]
              : []),
            ...(d
              ? [{ ...d, kind: `line-segment`, label: `x + 2y ≤ b`, stroke: O }]
              : []),
            ...(f
              ? [
                  {
                    ...f,
                    kind: `line-segment`,
                    label: `3x + 4y = P`,
                    stroke: A,
                    variant: `baseline`,
                  },
                ]
              : []),
          ],
          g = [
            { x: s.optimum.x, y: s.optimum.y, appearance: { fill: O } },
            ...(l
              ? []
              : [
                  {
                    x: j,
                    y: (s.resourceLimit - j) / 2,
                    label: p,
                    labelPosition: `right`,
                    labelStyle: `interactive_pill`,
                    draggable: !0,
                    style: `handle`,
                    appearance: { fill: `var(--bg-primary)`, stroke: O },
                  },
                ]),
          ],
          x = (e, n) => {
            e === 1 &&
              t((e) => {
                let t = C(e).resourceLimit;
                t !== c.current.committedLimit &&
                  (c.current = { rawLimit: t, committedLimit: t });
                let r = c.current.rawLimit + n.dx + 2 * n.dy,
                  i = Math.round(r / S.step) * S.step,
                  a = C({ resourceLimit: i });
                return (
                  (c.current = {
                    rawLimit: r,
                    committedLimit: a.resourceLimit,
                  }),
                  a
                );
              }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          M = i.formatMessage(
            {
              id: `learningBlock.shadowPrice.visualizationDescription`,
              defaultMessage: `Linear programming graph for maximizing {objective}. The shaded feasible region satisfies {fixedConstraint} and the movable resource constraint {resourceConstraint}. Both constraints bind at the optimum ({x}, {y}). Maximum profit is {profit}, and the shadow price of resource {resourceVariable} is {shadowPrice} profit units per resource unit.`,
            },
            {
              objective: `P = 3x + 4y`,
              fixedConstraint: `2x + y ≤ 12`,
              resourceConstraint: `x + 2y ≤ ${i.formatNumber(s.resourceLimit, { maximumFractionDigits: 1 })}`,
              resourceVariable: `b`,
              x: i.formatNumber(s.optimum.x, { maximumFractionDigits: 2 }),
              y: i.formatNumber(s.optimum.y, { maximumFractionDigits: 2 }),
              profit: i.formatNumber(s.maximumProfit, {
                maximumFractionDigits: 2,
              }),
              shadowPrice: i.formatNumber(s.shadowPrice, {
                maximumFractionDigits: 2,
              }),
            },
          );
        return (0, E.jsx)(_, {
          presentationMode: n,
          viewport: {
            mode: `bounds`,
            bounds: D,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: m,
          series: h,
          points: g,
          legend: [
            { label: `2x + y ≤ 12`, stroke: k, active: u != null },
            { label: `x + 2y ≤ b`, stroke: O, active: d != null },
            {
              label: `3x + 4y = P`,
              stroke: A,
              variant: `baseline`,
              active: f != null,
            },
          ],
          legendAreas: [
            {
              label: i.formatMessage({
                id: `learningBlock.shadowPrice.legend.feasibleRegion`,
                defaultMessage: `Feasible region`,
              }),
              stroke: O,
              fill: O,
            },
          ],
          onDragPoint: l ? void 0 : x,
          ariaLabel: M,
          showCoordinateTooltip: !1,
          xAxisLabel: `x`,
          yAxisLabel: `y`,
        });
      }));
  }))();
}
F();
export {
  M as ShadowPriceCaption,
  N as ShadowPriceControls,
  P as ShadowPriceVisualization,
};
//# sourceMappingURL=visualization-41a33e547aa5.js.map
