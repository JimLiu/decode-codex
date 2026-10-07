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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as _,
  i as v,
  n as y,
  r as b,
  t as x,
} from "./model-dc2578e96987.js";
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      v(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-companion)`),
      (T = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (E = y.map((e, t) => ({ x: t, y: e }))),
      (D = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (O = ({ values: e }) => {
        let n = r(),
          i = b(e);
        return i.laborInput === 0
          ? (0, S.jsx)(u, {
              children: (0, S.jsx)(c, {
                children: (0, S.jsx)(t, {
                  id: `learningBlock.productionFunction.caption.zero`,
                  defaultMessage: `With no workers, total output is 0`,
                }),
              }),
            })
          : (0, S.jsx)(u, {
              children: (0, S.jsx)(c, {
                children: i.isDiminishing
                  ? (0, S.jsx)(t, {
                      id: `learningBlock.productionFunction.caption.diminishing`,
                      defaultMessage: `{workersCount, plural, one {{workers} worker produces} other {{workers} workers produce}} {outputCount, plural, one {{output} unit} other {{output} units}}; the latest adds {gainCount, plural, one {{gain} unit} other {{gain} units}}, so total product is flattening`,
                      values: {
                        workersCount: Math.round(i.laborInput),
                        outputCount: Math.round(i.totalProduct),
                        gainCount: Math.round(i.addedOutput),
                        workers: D(n, i.laborInput),
                        output: D(n, i.totalProduct),
                        gain: D(n, i.addedOutput),
                      },
                    })
                  : (0, S.jsx)(t, {
                      id: `learningBlock.productionFunction.caption.rising`,
                      defaultMessage: `{workersCount, plural, one {{workers} worker produces} other {{workers} workers produce}} {outputCount, plural, one {{output} unit} other {{output} units}}; the latest adds {gainCount, plural, one {{gain} unit} other {{gain} units}}, so total product is getting steeper`,
                      values: {
                        workersCount: Math.round(i.laborInput),
                        outputCount: Math.round(i.totalProduct),
                        gainCount: Math.round(i.addedOutput),
                        workers: D(n, i.laborInput),
                        output: D(n, i.totalProduct),
                        gain: D(n, i.addedOutput),
                      },
                    }),
              }),
            });
      }),
      (k = ({ values: e, setValues: n }) => {
        let i = r(),
          o = _(e),
          s = f(i);
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.productionFunction.controls.description`,
            defaultMessage: `Select the number of workers. The point and guides move along a fixed total-product curve to show total output and the gain from the latest worker.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.productionFunction.controls.workers`,
                  defaultMessage: `Workers`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.laborInput,
                ...s,
                onChange: (e) => {
                  n(
                    { laborInput: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = { x: i.laborInput, y: i.totalProduct, appearance: { fill: w } },
          o = [
            {
              from: { x: i.laborInput, y: 0 },
              to: { x: i.laborInput, y: i.totalProduct },
              kind: `guide`,
              stroke: T,
            },
            {
              from: { x: 0, y: i.totalProduct },
              to: { x: i.laborInput, y: i.totalProduct },
              kind: `guide`,
              stroke: T,
            },
          ];
        i.laborInput > 0 &&
          o.push({
            from: { x: i.laborInput - 1, y: i.previousTotalProduct },
            to: { x: i.laborInput, y: i.totalProduct },
            kind: `transition`,
            stroke: w,
            endMarker: `arrow`,
          });
        let s = n.formatMessage(
          {
            id: `learningBlock.productionFunction.visualization.ariaLabel`,
            defaultMessage: `Total product graph with workers on the horizontal axis and total output on the vertical axis. At {workersCount, plural, one {{workers} worker} other {{workers} workers}}, total output is {outputCount, plural, one {{output} unit} other {{output} units}}; the latest worker adds {gainCount, plural, one {{gain} unit} other {{gain} units}}.`,
          },
          {
            workersCount: Math.round(i.laborInput),
            outputCount: Math.round(i.totalProduct),
            gainCount: Math.round(i.addedOutput),
            workers: D(n, i.laborInput),
            output: D(n, i.totalProduct),
            gain: D(n, i.addedOutput),
          },
        );
        return (0, S.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 8.5, yMin: 0, yMax: 64 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `total-product`,
              kind: `polyline`,
              points: E,
              label: n.formatMessage({
                id: `learningBlock.productionFunction.legend.totalProduct`,
                defaultMessage: `Total product`,
              }),
              stroke: C,
            },
          ],
          segments: o,
          points: [a],
          legend: !0,
          ariaLabel: s,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.productionFunction.axis.workers`,
            defaultMessage: `Workers`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.productionFunction.axis.totalOutput`,
            defaultMessage: `Total output`,
          }),
        });
      }));
  }))();
}
j();
export {
  O as ProductionFunctionCaption,
  k as ProductionFunctionControls,
  A as ProductionFunctionVisualization,
};
//# sourceMappingURL=visualization-9d6c31453401.js.map
