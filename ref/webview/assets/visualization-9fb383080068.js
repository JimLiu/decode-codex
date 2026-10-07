import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as v, i as y } from "./notation-db130bf677b5.js";
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = { defaultValue: 5.6, min: 1, max: 10.8, step: 0.1 }),
      (x = [
        { x: 0.7, y: 9.5 },
        { x: 1.4, y: 7.95 },
        { x: 2.2, y: 6.55 },
        { x: 3.1, y: 5.4 },
        { x: 4.1, y: 4.7 },
        { x: 4.9, y: 4.45 },
        { x: 6.3, y: 4.45 },
        { x: 7.1, y: 4.55 },
        { x: 8, y: 5 },
        { x: 9, y: 5.85 },
        { x: 10, y: 7.05 },
        { x: 11, y: 8.5 },
      ]),
      (S = (e) => ({
        output:
          typeof e.output == `number` && Number.isFinite(e.output)
            ? Math.min(b.max, Math.max(b.min, e.output))
            : b.defaultValue,
      })),
      (C = (e) => {
        let { output: t } = S(e),
          n = x.findIndex((e) => e.x >= t),
          r = x[Math.max(0, n - 1)],
          i = x[Math.max(1, n)],
          a = (t - r.x) / (i.x - r.x);
        return {
          scaleRegion:
            t < 4.9 ? `economies` : t <= 6.3 ? `constant` : `diseconomies`,
          selectedOutput: t,
          selectedAverageCost: r.y + a * (i.y - r.y),
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      r(),
      c(),
      m(),
      v(),
      f(),
      g(),
      w(),
      (T = a()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--text-tertiary)`),
      (O = t({
        economies: {
          id: `learningBlock.economiesOfScale.region.economies`,
          defaultMessage: `Economies of scale`,
        },
        constant: {
          id: `learningBlock.economiesOfScale.region.constant`,
          defaultMessage: `Constant returns to scale`,
        },
        diseconomies: {
          id: `learningBlock.economiesOfScale.region.diseconomies`,
          defaultMessage: `Diseconomies of scale`,
        },
        graphEconomies: {
          id: `learningBlock.economiesOfScale.graph.region.economies`,
          defaultMessage: `Economies`,
        },
        graphConstant: {
          id: `learningBlock.economiesOfScale.graph.region.constant`,
          defaultMessage: `Constant returns`,
        },
        graphDiseconomies: {
          id: `learningBlock.economiesOfScale.graph.region.diseconomies`,
          defaultMessage: `Diseconomies`,
        },
        scaleControl: {
          id: `learningBlock.economiesOfScale.control.scale`,
          defaultMessage: `Output`,
        },
        output: {
          id: `learningBlock.economiesOfScale.axis.output`,
          defaultMessage: `Output`,
        },
        averageCost: {
          id: `learningBlock.economiesOfScale.axis.averageCost`,
          defaultMessage: `Average cost`,
        },
        economiesCaption: {
          id: `learningBlock.economiesOfScale.caption.economies`,
          defaultMessage: `LRATC is falling here: expanding output lowers average cost.`,
        },
        constantCaption: {
          id: `learningBlock.economiesOfScale.caption.constant`,
          defaultMessage: `LRATC is flat here: expanding output leaves average cost unchanged.`,
        },
        diseconomiesCaption: {
          id: `learningBlock.economiesOfScale.caption.diseconomies`,
          defaultMessage: `LRATC is rising here: expanding output raises average cost.`,
        },
        controlsAria: {
          id: `learningBlock.economiesOfScale.controls.aria`,
          defaultMessage: `Choose an output scale to move the selected point along the long-run average total cost curve and classify the scale effect.`,
        },
        visualizationAria: {
          id: `learningBlock.economiesOfScale.visualization.aria`,
          defaultMessage: `Long-run average total cost graph. The selected output is in {region}. {inference}`,
        },
      })),
      (k = (e) => O[e]),
      (A = (e) => {
        switch (e) {
          case `economies`:
            return O.economiesCaption;
          case `constant`:
            return O.constantCaption;
          case `diseconomies`:
            return O.diseconomiesCaption;
        }
      }),
      (j = ({ values: e }) => {
        let t = i(),
          r = C(e);
        return (0, T.jsx)(d, {
          children: (0, T.jsx)(l, {
            children: (0, T.jsx)(n, {
              id: `learningBlock.economiesOfScale.caption.selectedScale`,
              defaultMessage: `At output {output}, average cost is {cost}: {region}`,
              values: {
                output: t.formatNumber(r.selectedOutput, {
                  maximumFractionDigits: 1,
                }),
                cost: t.formatNumber(r.selectedAverageCost, {
                  maximumFractionDigits: 2,
                }),
                region: t.formatMessage(k(r.scaleRegion)),
              },
            }),
          }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          s = C(a),
          c = p(r);
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, { ...O.controlsAria }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(O.scaleControl),
                variableFormat: `text`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.output,
                ...c,
                ariaLabel: r.formatMessage(O.scaleControl),
                ariaValueText: r.formatMessage(k(s.scaleRegion)),
                onChange: (e) => {
                  t(
                    S({ output: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = C(e),
          a = n.formatMessage(k(r.scaleRegion)),
          o = n.formatMessage(A(r.scaleRegion)),
          s = [
            {
              id: `selected-output-guide`,
              from: { x: r.selectedOutput, y: 0 },
              to: { x: r.selectedOutput, y: r.selectedAverageCost },
              kind: `guide`,
              stroke: D,
            },
          ];
        return (0, T.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `lratc`,
              kind: `polyline`,
              points: x,
              label: y(n, `longRunAverageTotalCost`),
              stroke: E,
            },
          ],
          legend: !0,
          segments: s,
          points: [
            {
              x: r.selectedOutput,
              y: r.selectedAverageCost,
              appearance: { fill: E },
            },
          ],
          ariaLabel: n.formatMessage(O.visualizationAria, {
            region: a,
            inference: o,
          }),
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage(O.output),
          yAxisLabel: n.formatMessage(O.averageCost),
        });
      }));
  }))();
}
P();
export {
  j as LongRunAtcCaption,
  M as LongRunAtcControls,
  N as LongRunAtcVisualization,
};
//# sourceMappingURL=visualization-9fb383080068.js.map
