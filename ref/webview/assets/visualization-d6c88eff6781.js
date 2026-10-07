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
  d as _,
  i as v,
  l as y,
  o as b,
  s as x,
  t as S,
} from "./notation-db130bf677b5.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k,
} from "./model-390bb6a6bec8.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      C(),
      (A = i()),
      (j = 10),
      (M = 6.5),
      (N = `var(--text-secondary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--text-tertiary)`),
      (L = { fill: F }),
      (R = { fill: I }),
      (z = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: t % 1 == 0 ? 0 : 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (B = (e, t, n, r) => {
        let i = [];
        for (let a = t; a <= n; a += r) i.push({ x: a, y: e(a) });
        return i;
      }),
      (V = B(w, 0.5, 10, 0.25)),
      (H = [
        { x: 0.5, y: 1.8 },
        { x: 1, y: 1.4 },
        { x: 1.5, y: 1.25 },
        { x: 2, y: 1.3 },
        { x: 2.5, y: 1.45 },
        { x: 3, y: 1.8 },
        { x: 3.5, y: 2.15 },
        ...B(E, 4, 9.5, 0.25),
      ]),
      (U = ({ values: e }) => {
        let n = r(),
          i = D(O(e)),
          a = z(n, i.outputQuantity);
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            children:
              i.decision === `shutdown`
                ? (0, A.jsx)(t, {
                    id: `learningBlock.shutdownDecision.caption.shutdown`,
                    defaultMessage: `Shut down: {price} < minimum {averageVariableCost}, so {quantity} = 0.`,
                    values: {
                      price: S.price,
                      averageVariableCost: S.averageVariableCost,
                      quantity: S.quantity,
                    },
                  })
                : i.decision === `threshold`
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.shutdownDecision.caption.threshold`,
                      defaultMessage: `At the shutdown point: {price} = minimum {averageVariableCost}.`,
                      values: {
                        price: S.price,
                        averageVariableCost: S.averageVariableCost,
                      },
                    })
                  : (0, A.jsx)(t, {
                      id: `learningBlock.shutdownDecision.caption.produce`,
                      defaultMessage: `Produce {optimalQuantity} = {quantity}: {price} > minimum {averageVariableCost}.`,
                      values: {
                        quantity: a,
                        optimalQuantity: S.optimalQuantity,
                        price: S.price,
                        averageVariableCost: S.averageVariableCost,
                      },
                    }),
          }),
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = O(e),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.shutdownDecision.controls.marketPrice`,
            defaultMessage: `Market price`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.shutdownDecision.controls.marketPriceValue`,
              defaultMessage: `Market price {price}`,
            },
            { price: z(i, o.marketPrice) },
          );
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.shutdownDecision.controls.description`,
            defaultMessage: `Move market price to compare P with minimum AVC and update the firm's short-run decision.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              {
                variable: S.price,
                variableFormat: `katex`,
                min: k.min,
                max: k.max,
                step: k.step,
                value: o.marketPrice,
                minSliderWidthPx: 110,
                ariaLabel: c,
                ariaValueText: u,
                ...s,
                onChange: (e) => {
                  n(
                    { ...o, marketPrice: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(O(e)),
          a = x(n),
          o = y(n),
          s = b(n),
          c =
            i.decision === `shutdown`
              ? n.formatMessage(
                  {
                    id: `learningBlock.shutdownDecision.graph.ariaShutdown`,
                    defaultMessage: `Firm cost graph. Market price {price} is below minimum AVC {shutdownPrice}, so the firm shuts down at zero output.`,
                  },
                  { price: z(n, i.marketPrice), shutdownPrice: z(n, T) },
                )
              : i.decision === `threshold`
                ? n.formatMessage(
                    {
                      id: `learningBlock.shutdownDecision.graph.ariaThreshold`,
                      defaultMessage: `Firm cost graph. Market price {price} equals minimum AVC at the shutdown point.`,
                    },
                    { price: z(n, i.marketPrice) },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.shutdownDecision.graph.ariaProduce`,
                      defaultMessage: `Firm cost graph. Market price {price} is above minimum AVC, so the firm produces output {quantity} where P equals marginal cost.`,
                    },
                    {
                      price: z(n, i.marketPrice),
                      quantity: z(n, i.outputQuantity),
                    },
                  ),
          l = [
            {
              id: `avc`,
              kind: `polyline`,
              points: V,
              label: v(n, `averageVariableCost`),
              stroke: N,
            },
            {
              id: `mc`,
              kind: `polyline`,
              points: H,
              label: v(n, `marginalCost`),
              stroke: P,
            },
            {
              id: `price`,
              kind: `line-segment`,
              from: { x: 0, y: i.marketPrice },
              to: { x: j, y: i.marketPrice },
              label: a,
              stroke: F,
            },
          ],
          u = [
            {
              x: 4,
              y: T,
              variant: i.decision === `threshold` ? void 0 : `reference`,
              appearance: i.decision === `threshold` ? L : R,
            },
            ...(i.decision === `produce`
              ? [{ x: i.outputQuantity, y: i.marketPrice, appearance: L }]
              : i.decision === `shutdown`
                ? [{ x: 0, y: 0, appearance: L }]
                : []),
          ],
          d = [
            {
              from: { x: 0, y: T },
              to: { x: 4, y: T },
              kind: `guide`,
              variant: i.decision === `threshold` ? void 0 : `reference`,
              stroke: I,
            },
            ...(i.decision === `produce`
              ? [
                  {
                    from: { x: i.outputQuantity, y: 0 },
                    to: { x: i.outputQuantity, y: i.marketPrice },
                    kind: `guide`,
                    stroke: F,
                  },
                ]
              : []),
          ];
        return (0, A.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: j, yMin: 0, yMax: M },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: l,
          points: u,
          segments: d,
          legend: !0,
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: o,
          yAxisLabel: s,
        });
      }));
  }))();
}
K();
export {
  U as ShutdownDecisionCaption,
  W as ShutdownDecisionControls,
  G as ShutdownDecisionVisualization,
};
//# sourceMappingURL=visualization-d6c88eff6781.js.map
