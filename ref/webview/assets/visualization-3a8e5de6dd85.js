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
import { d as _, i as v, t as y } from "./notation-db130bf677b5.js";
var b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((b = { min: 4, max: 40, step: 1, defaultValue: 18 }),
      (x = 86),
      (S = 0.65),
      (C = 18),
      (w = 0.45),
      (T = 1.1),
      (E = (e, t, n) => Math.min(Math.max(e, t), n)),
      (D = (e) => ({
        externalCost: Number.isFinite(e.externalCost)
          ? E(e.externalCost ?? b.defaultValue, b.min, b.max)
          : b.defaultValue,
      })),
      (O = (e) => x - S * e),
      (k = (e) => C + w * e),
      (A = (e, t) => k(e) + t),
      (j = (e) => {
        let t = D(e),
          n = 68 / T,
          r = O(n),
          i = (68 - t.externalCost) / T,
          a = O(i),
          o = n - i,
          s = 0.5 * o * t.externalCost;
        return {
          ...t,
          marketQuantity: n,
          marketPrice: r,
          socialQuantity: i,
          socialPrice: a,
          overproduction: o,
          deadweightLoss: s,
        };
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      M(),
      (N = i()),
      (P = 100),
      (F = 100),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--learning-block-color-third)`),
      (z = `var(--red-500)`),
      (B = `var(--text-tertiary)`),
      (V = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = ({ values: e }) => {
        let n = r(),
          i = j(e);
        return (0, N.jsx)(u, {
          children: (0, N.jsx)(c, {
            children: (0, N.jsx)(t, {
              id: `learningBlock.economicExternalities.caption`,
              defaultMessage: `External cost of {cost} puts {socialCost} above {privateCost}. {marketSymbol} ({marketQuantity}) exceeds the socially efficient quantity {efficientSymbol} ({socialQuantity}), creating deadweight loss.`,
              values: {
                cost: V(n, i.externalCost),
                marketQuantity: V(n, i.marketQuantity),
                socialQuantity: V(n, i.socialQuantity),
                socialCost: y.marginalSocialCost,
                privateCost: y.marginalPrivateCost,
                marketSymbol: y.marketQuantity,
                efficientSymbol: y.efficientQuantity,
              },
            }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e),
          s = f(i);
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.economicExternalities.controlsDescription`,
            defaultMessage: `External cost slider changes the distance between marginal private cost and marginal social cost, then updates the social optimum, overproduction gap, and deadweight loss.`,
          }),
          children: (0, N.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.economicExternalities.externalCost`,
                  defaultMessage: `External cost`,
                }),
                min: b.min,
                max: b.max,
                step: b.step,
                value: o.externalCost,
                ...s,
                onChange: (e) =>
                  n(
                    { ...o, externalCost: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = j(e),
          a = { x: i.socialQuantity, y: i.socialPrice },
          o = { x: i.marketQuantity, y: i.marketPrice },
          s = A(i.marketQuantity, i.externalCost),
          c = [
            { ...a, appearance: { fill: R } },
            { ...o, appearance: { fill: L } },
          ],
          l = [
            {
              from: { x: i.socialQuantity, y: 0 },
              to: a,
              kind: `guide`,
              stroke: B,
            },
            {
              from: { x: i.marketQuantity, y: 0 },
              to: o,
              kind: `guide`,
              stroke: B,
            },
            {
              from: { x: i.marketQuantity, y: o.y },
              to: { x: i.marketQuantity, y: s },
              kind: `guide`,
              stroke: z,
            },
          ],
          u = [
            {
              kind: `highlight`,
              points: [a, o, { x: i.marketQuantity, y: s }],
              fill: z,
            },
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.economicExternalities.visualization`,
              defaultMessage: `Negative production externality graph. Marginal social cost is {externalCost} above marginal private cost. Private-market quantity is {marketQuantity}, socially efficient quantity is {socialQuantity}, and the difference is overproduction with deadweight loss.`,
            },
            {
              externalCost: V(n, i.externalCost),
              marketQuantity: V(n, i.marketQuantity),
              socialQuantity: V(n, i.socialQuantity),
            },
          );
        return (0, N.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: P, yMin: 0, yMax: F },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `marginal-benefit`,
              kind: `line-segment`,
              from: { x: 0, y: O(0) },
              to: { x: P, y: O(P) },
              label: v(n, `marginalBenefit`),
              stroke: I,
            },
            {
              id: `marginal-private-cost`,
              kind: `line-segment`,
              from: { x: 0, y: k(0) },
              to: { x: P, y: k(P) },
              label: v(n, `marginalPrivateCost`),
              stroke: L,
            },
            {
              id: `marginal-social-cost`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: A(0, i.externalCost) },
              to: { x: P, y: A(P, i.externalCost) },
              label: v(n, `marginalSocialCost`),
              stroke: R,
            },
          ],
          polygons: u,
          segments: l,
          points: c,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.economicExternalities.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: z,
              fill: z,
              active: i.externalCost > 0,
            },
          ],
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.economicExternalities.axis.quantity`,
            defaultMessage: `Quantity`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.economicExternalities.axis.value`,
            defaultMessage: `Cost / benefit`,
          }),
        });
      }));
  }))();
}
G();
export {
  H as NegativeExternalityCaption,
  U as NegativeExternalityControls,
  W as NegativeExternalityVisualization,
};
//# sourceMappingURL=visualization-3a8e5de6dd85.js.map
