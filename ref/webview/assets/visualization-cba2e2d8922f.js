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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as y, i as b, r as x } from "./model-0b71968a76c7.js";
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      b(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--text-secondary)`),
      (E = ({ values: e, setValues: n }) => {
        let i = r(),
          o = y(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.equilibriumConcentrationGraph.addReactant`,
                defaultMessage: `Add reactant A`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.equilibriumConcentrationGraph.addProduct`,
                defaultMessage: `Add product B`,
              }),
            },
          ]);
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.equilibriumConcentrationGraph.controls`,
            defaultMessage: `Choose whether reactant A or product B is added after equilibrium is reached. The graph shows the immediate concentration step and the direction of the response.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.addition,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.equilibriumConcentrationGraph.additionChoice`,
                  defaultMessage: `Species added at equilibrium`,
                }),
                onChange: (e) => {
                  n(
                    { ...o, addition: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = r(),
          n = x(e),
          i =
            n.addition === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.equilibriumConcentrationGraph.captionForward`,
                    defaultMessage: `Reactant A added: net forward; A falls, B rises, and K stays {constant}`,
                  },
                  { constant: t.formatNumber(n.equilibriumConstant) },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.equilibriumConcentrationGraph.captionReverse`,
                    defaultMessage: `Product B added: net reverse; B falls, A rises, and K stays {constant}`,
                  },
                  { constant: t.formatNumber(n.equilibriumConstant) },
                );
        return (0, S.jsx)(u, { children: (0, S.jsx)(c, { content: i }) });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = i.initialTotal * 1.65,
          s =
            i.addition === 0
              ? n.formatMessage({
                  id: `learningBlock.equilibriumConcentrationGraph.aAdded`,
                  defaultMessage: `A added`,
                })
              : n.formatMessage({
                  id: `learningBlock.equilibriumConcentrationGraph.bAdded`,
                  defaultMessage: `B added`,
                }),
          c = [
            {
              from: { x: 58, y: 0 },
              to: { x: 58, y: o },
              kind: `guide`,
              stroke: T,
              strokeWidth: a ? 1 : 1.2,
              strokeDasharray: `5 4`,
            },
            {
              from: { x: 102, y: i.finalA },
              to: { x: 102, y: i.finalA },
              stroke: `transparent`,
              strokeWidth: 0,
              label: `A`,
              labelStyle: `foreground_text`,
              labelPlacement: i.finalA <= i.finalB ? `below` : `above`,
              labelOffsetPx: a ? 1 : 3,
            },
            {
              from: { x: 102, y: i.finalB },
              to: { x: 102, y: i.finalB },
              stroke: `transparent`,
              strokeWidth: 0,
              label: `B`,
              labelStyle: `foreground_text`,
              labelPlacement: i.finalB >= i.finalA ? `above` : `below`,
              labelOffsetPx: a ? 1 : 3,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: 58, y: o * 0.9 },
                    to: { x: 58, y: o * 0.9 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: s,
                    labelPlacement: `right`,
                    labelOffsetPx: 4,
                  },
                ]),
          ],
          l = n.formatMessage(
            {
              id: `learningBlock.equilibriumConcentrationGraph.visualization`,
              defaultMessage: `Concentration versus time for A reversibly forming B. A starts high and falls while B rises, then both are constant at equilibrium. {species} is added: only its concentration jumps immediately, then the reaction shifts {direction} until both reach new plateaus. At each plateau the forward and reverse reactions continue at equal rates. The equilibrium constant remains {constant}.`,
            },
            {
              species: i.addition === 0 ? `A` : `B`,
              direction:
                i.addition === 0
                  ? n.formatMessage({
                      id: `learningBlock.equilibriumConcentrationGraph.forward`,
                      defaultMessage: `forward`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.equilibriumConcentrationGraph.reverse`,
                      defaultMessage: `in reverse`,
                    }),
              constant: n.formatNumber(i.equilibriumConstant),
            },
          );
        return (0, S.jsx)(`div`, {
          className: `w-full`,
          "data-learning-block-wide-width": `42rem`,
          "data-equilibrium-concentration-graph-visualization": !0,
          children: (0, S.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 110, yMin: 0, yMax: o },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `reactant-a`,
                kind: `polyline`,
                points: i.reactantCurve,
                stroke: C,
                strokeWidth: 2.4,
              },
              {
                id: `product-b`,
                kind: `polyline`,
                points: i.productCurve,
                stroke: w,
                strokeWidth: 2.4,
                strokeDasharray: a ? `9 3` : void 0,
              },
            ],
            segments: c,
            ariaLabel: l,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.equilibriumConcentrationGraph.timeAxis`,
                  defaultMessage: `Time`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.equilibriumConcentrationGraph.concentrationAxis`,
                  defaultMessage: `Concentration (M)`,
                }),
            xAxisLabelStyle: `foreground_text`,
            yAxisLabelStyle: `foreground_text`,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 2.4 : 1,
          }),
        });
      }));
  }))();
}
k();
export {
  D as EquilibriumConcentrationCaption,
  E as EquilibriumConcentrationControls,
  O as EquilibriumConcentrationVisualization,
};
//# sourceMappingURL=visualization-cba2e2d8922f.js.map
