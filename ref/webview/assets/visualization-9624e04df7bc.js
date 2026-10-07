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
  c as _,
  d as v,
  i as y,
  o as b,
  t as x,
} from "./notation-db130bf677b5.js";
import {
  a as S,
  c as C,
  i as w,
  l as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./model-9aa3d5862615.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      p(),
      v(),
      d(),
      h(),
      k(),
      (j = i()),
      (M = `var(--learning-block-color-third)`),
      (N = `var(--text-secondary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--red-500)`),
      (L = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (R = 8),
      (z = 10),
      (B = (e) =>
        [...Array.from({ length: 61 }, (e, t) => 0.8 + (7 * t) / 60), O, E]
          .sort((e, t) => e - t)
          .map((t) => ({ x: t, y: e(t) }))),
      (V = (e, t) =>
        t.formatNumber(e, {
          maximumFractionDigits: 1,
          minimumFractionDigits: e % 1 == 0 ? 0 : 1,
          useGrouping: !1,
        })),
      (H = ({ values: e }) => {
        let n = r(),
          i = w(T(e));
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.competitiveFirmLoss.caption`,
              defaultMessage: `Loss = {loss}; because {price} > {averageVariableCost}, the firm keeps producing`,
              values: {
                loss: V(i.totalLoss, n),
                price: x.price,
                averageVariableCost: x.averageVariableCost,
              },
            }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e),
          s = f(i);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.competitiveFirmLoss.controls`,
            defaultMessage: `Change market price to move the horizontal price line and the firm's chosen output along marginal cost. Every supported price stays below ATC and above AVC.`,
          }),
          children: (0, j.jsx)(m, {
            inputs: [
              {
                variable: x.price,
                variableFormat: `katex`,
                min: A.min,
                max: A.max,
                step: A.step,
                value: o.marketPrice,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.competitiveFirmLoss.marketPriceAria`,
                  defaultMessage: `Market price`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.competitiveFirmLoss.marketPriceValue`,
                    defaultMessage: `Price {price}`,
                  },
                  { price: V(o.marketPrice, i) },
                ),
                ...s,
                onChange: (e) =>
                  n(
                    { ...o, marketPrice: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = w(T(e)),
          o = B(S),
          s = B(D),
          c = B(C),
          l = {
            kind: `highlight`,
            points: [
              { x: 0, y: a.marketPrice },
              { x: a.output, y: a.marketPrice },
              { x: a.output, y: a.atc },
              { x: 0, y: a.atc },
            ],
            fill: I,
          },
          u = [
            {
              from: { x: a.output, y: 0 },
              to: { x: a.output, y: a.marketPrice },
              kind: `guide`,
              stroke: L,
            },
          ],
          d = i
            ? void 0
            : [
                { label: y(n, `averageTotalCost`), stroke: M },
                { label: y(n, `averageVariableCost`), stroke: N },
                { label: y(n, `marginalCost`), stroke: P },
                { label: _(n), stroke: F },
              ],
          f = n.formatMessage(
            {
              id: `learningBlock.competitiveFirmLoss.visualization`,
              defaultMessage: `Perfectly competitive firm graph. Price {price} equals marginal revenue and average revenue and intersects marginal cost at output {output}. At that output, average total cost {atc} is above price and average variable cost {avc} is below price. The shaded rectangle shows economic loss {loss}, so the firm continues producing in the short run.`,
            },
            {
              price: V(a.marketPrice, n),
              output: V(a.output, n),
              atc: V(a.atc, n),
              avc: V(a.avc, n),
              loss: V(a.totalLoss, n),
            },
          );
        return (0, j.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: R, yMin: 0, yMax: z },
            paddingUnits: 0,
            equalScale: !1,
            refreshOnDataChange: !1,
          },
          polygons: [l],
          series: [
            { id: `atc`, kind: `polyline`, points: o, stroke: M },
            { id: `avc`, kind: `polyline`, points: s, stroke: N },
            { id: `mc`, kind: `polyline`, points: c, stroke: P },
            {
              id: `market-price`,
              kind: `line-segment`,
              from: { x: 0, y: a.marketPrice },
              to: { x: R, y: a.marketPrice },
              stroke: F,
            },
          ],
          segments: u,
          points: [{ x: a.output, y: a.marketPrice, appearance: { fill: F } }],
          legend: d,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.competitiveFirmLoss.legend.loss`,
                defaultMessage: `Loss`,
              }),
              stroke: I,
              fill: I,
              active: a.totalLoss > 0,
            },
          ],
          ariaLabel: f,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.competitiveFirmLoss.outputAxis`,
                defaultMessage: `Firm output`,
              }),
          yAxisLabel: i ? void 0 : b(n),
        });
      }));
  }))();
}
G();
export {
  H as CompetitiveFirmLossCaption,
  U as CompetitiveFirmLossControls,
  W as CompetitiveFirmLossVisualization,
};
//# sourceMappingURL=visualization-9624e04df7bc.js.map
