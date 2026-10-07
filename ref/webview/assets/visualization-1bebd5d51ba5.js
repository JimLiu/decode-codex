import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { i as v, n as y, r as b } from "./model-485af57b772f.js";
var x, S;
function C() {
  return (C = e(() => {
    ((x = `_visualization_qe1vd_1`), (S = { visualization: x }));
  }))();
}
var w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      g(),
      v(),
      C(),
      (w = i()),
      (T = `var(--learning-block-accent)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = t({
        "no-interaction": {
          id: `learningBlock.anovaInteractionPlot.option.noInteraction`,
          defaultMessage: `No interaction`,
        },
        "non-crossover-interaction": {
          id: `learningBlock.anovaInteractionPlot.option.nonCrossover`,
          defaultMessage: `Non-crossover`,
        },
        "crossover-interaction": {
          id: `learningBlock.anovaInteractionPlot.option.crossover`,
          defaultMessage: `Crossover`,
        },
      })),
      (O = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e),
          a = u(y.map((e, t) => ({ value: t, label: n.formatMessage(D[e]) })));
        return (0, w.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.anovaInteractionPlot.controlsDescription`,
            defaultMessage: `Choose a mean pattern to compare the simple effect of factor A at each level of factor B. The response scale and factor levels stay fixed.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              d(
                `initial_pattern`,
                { min: 0, max: y.length - 1, step: 1 },
                e,
                t,
                {
                  value: y.indexOf(i.pattern),
                  mapValue: (e) => y[e] ?? y[0],
                  options: a,
                  variable: n.formatMessage({
                    id: `learningBlock.anovaInteractionPlot.patternLabel`,
                    defaultMessage: `Pattern`,
                  }),
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.anovaInteractionPlot.patternAriaLabel`,
                    defaultMessage: `Choose an interaction pattern`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = t.formatNumber(n.simpleEffectB1, { signDisplay: `always` }),
          a = t.formatNumber(n.simpleEffectB2, { signDisplay: `always` }),
          s =
            n.pattern === `no-interaction`
              ? t.formatMessage(
                  {
                    id: `learningBlock.anovaInteractionPlot.caption.noInteraction`,
                    defaultMessage: `No interaction: A changes by {effect1} at B1 and B2; parallel profiles can have main effects`,
                  },
                  { effect1: i },
                )
              : n.pattern === `non-crossover-interaction`
                ? t.formatMessage(
                    {
                      id: `learningBlock.anovaInteractionPlot.caption.nonCrossover`,
                      defaultMessage: `Non-crossover: A changes by {effect1} at B1, {effect2} at B2; significance needs an ANOVA test`,
                    },
                    { effect1: i, effect2: a },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.anovaInteractionPlot.caption.crossover`,
                      defaultMessage: `Crossover: A changes by {effect1} at B1, {effect2} at B2; significance needs an ANOVA test`,
                    },
                    { effect1: i, effect2: a },
                  );
        return (0, w.jsx)(c, { children: (0, w.jsx)(o, { content: s }) });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = (e) => n.formatNumber(e);
        return (0, w.jsx)(`div`, {
          className: a ? `h-full w-full` : S.visualization,
          children: (0, w.jsx)(h, {
            ..._(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0.72, xMax: 2.38, yMin: 0, yMax: 100 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `factor-b-level-1`,
                kind: `line-segment`,
                from: { x: 1, y: i.b1[0] },
                to: { x: 2, y: i.b1[1] },
                stroke: T,
                strokeWidth: a ? 7 : 2.8,
              },
              {
                id: `factor-b-level-2`,
                kind: `line-segment`,
                from: { x: 1, y: i.b2[0] },
                to: { x: 2, y: i.b2[1] },
                stroke: E,
                strokeWidth: a ? 7 : 2.8,
                strokeDasharray: a ? `16 8` : `7 4`,
              },
            ],
            points: [
              {
                x: 1,
                y: i.b1[0],
                label: a ? void 0 : o(i.b1[0]),
                labelPosition: `left`,
                labelStyle: `derived_pill`,
                labelPillColorOverride: { fill: T },
                appearance: { fill: T, radius: a ? 9 : 5 },
              },
              {
                x: 2,
                y: i.b1[1],
                label: a ? void 0 : o(i.b1[1]),
                labelPosition: `right`,
                labelStyle: `derived_pill`,
                labelPillColorOverride: { fill: T },
                appearance: { fill: T, radius: a ? 9 : 5 },
              },
              {
                x: 1,
                y: i.b2[0],
                label: a ? void 0 : o(i.b2[0]),
                labelPosition: `left`,
                labelStyle: `derived_pill`,
                labelPillColorOverride: { fill: E },
                appearance: { fill: E, radius: a ? 9 : 5 },
              },
              {
                x: 2,
                y: i.b2[1],
                label: a ? void 0 : o(i.b2[1]),
                labelPosition: `right`,
                labelStyle: `derived_pill`,
                labelPillColorOverride: { fill: E },
                appearance: { fill: E, radius: a ? 9 : 5 },
              },
            ],
            legend: a
              ? void 0
              : [
                  {
                    label: n.formatMessage({
                      id: `learningBlock.anovaInteractionPlot.legend.b1`,
                      defaultMessage: `B1`,
                    }),
                    stroke: T,
                    strokeWidth: 2.4,
                  },
                  {
                    label: n.formatMessage({
                      id: `learningBlock.anovaInteractionPlot.legend.b2`,
                      defaultMessage: `B2`,
                    }),
                    stroke: E,
                    strokeWidth: 2.4,
                    strokeDasharray: `7 4`,
                  },
                ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.anovaInteractionPlot.visualizationAria`,
                defaultMessage: `ANOVA interaction plot. Factor A level 1 has means {b11} at B1 and {b21} at B2. Factor A level 2 has means {b12} at B1 and {b22} at B2. The simple effects of A are {effect1} at B1 and {effect2} at B2.`,
              },
              {
                b11: o(i.b1[0]),
                b12: o(i.b1[1]),
                b21: o(i.b2[0]),
                b22: o(i.b2[1]),
                effect1: n.formatNumber(i.simpleEffectB1, {
                  signDisplay: `always`,
                }),
                effect2: n.formatNumber(i.simpleEffectB2, {
                  signDisplay: `always`,
                }),
              },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.anovaInteractionPlot.axis.factorA`,
                  defaultMessage: `Factor A level`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.anovaInteractionPlot.axis.meanResponse`,
                  defaultMessage: `Mean`,
                }),
          }),
        });
      }));
  }))();
}
j();
export { k as Caption, O as Controls, A as Visualization };
//# sourceMappingURL=visualization-1bebd5d51ba5.js.map
