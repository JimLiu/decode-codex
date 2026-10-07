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
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as b, i as x, t as S } from "./notation-db130bf677b5.js";
import {
  a as C,
  c as w,
  i as T,
  l as E,
  o as D,
  r as O,
  s as k,
  t as A,
  u as j,
} from "./model-8e03f56687a2.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      b(),
      f(),
      v(),
      E(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--text-secondary)`),
      (I = `var(--learning-block-color-third)`),
      (L = `var(--red-500)`),
      (R = `var(--text-tertiary)`),
      (z = t({
        negative: {
          id: `learningBlock.correctivePolicy.negative`,
          defaultMessage: `Negative externality`,
        },
        positive: {
          id: `learningBlock.correctivePolicy.positive`,
          defaultMessage: `Positive externality`,
        },
        policySize: {
          id: `learningBlock.correctivePolicy.policySize`,
          defaultMessage: `Policy size`,
        },
        tax: {
          id: `learningBlock.correctivePolicy.tax`,
          defaultMessage: `tax`,
        },
        subsidy: {
          id: `learningBlock.correctivePolicy.subsidy`,
          defaultMessage: `subsidy`,
        },
        shortTax: {
          id: `learningBlock.correctivePolicy.caption.shortTax`,
          defaultMessage: `The tax is too small, so output remains above the socially efficient quantity ({notation})`,
        },
        exactTax: {
          id: `learningBlock.correctivePolicy.caption.exactTax`,
          defaultMessage: `The tax closes the gap: output reaches the socially efficient quantity ({notation})`,
        },
        overshootTax: {
          id: `learningBlock.correctivePolicy.caption.overshootTax`,
          defaultMessage: `The tax is too large, so output falls below the socially efficient quantity ({notation})`,
        },
        shortSubsidy: {
          id: `learningBlock.correctivePolicy.caption.shortSubsidy`,
          defaultMessage: `The subsidy is too small, so output remains below the socially efficient quantity ({notation})`,
        },
        exactSubsidy: {
          id: `learningBlock.correctivePolicy.caption.exactSubsidy`,
          defaultMessage: `The subsidy closes the gap: output reaches the socially efficient quantity ({notation})`,
        },
        overshootSubsidy: {
          id: `learningBlock.correctivePolicy.caption.overshootSubsidy`,
          defaultMessage: `The subsidy is too large, so output rises above the socially efficient quantity ({notation})`,
        },
      })),
      (B = h([
        { value: 0, label: `Negative externality` },
        { value: 1, label: `Positive externality` },
      ])),
      (V = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (H = (e) => {
        let t = T(e);
        return t.type === `negative`
          ? t.status === `exact`
            ? z.exactTax
            : t.status === `short`
              ? z.shortTax
              : z.overshootTax
          : t.status === `exact`
            ? z.exactSubsidy
            : t.status === `short`
              ? z.shortSubsidy
              : z.overshootSubsidy;
      }),
      (U = ({ values: e }) =>
        (0, M.jsx)(d, {
          children: (0, M.jsx)(l, {
            content: (0, M.jsx)(n, {
              ...H(e),
              values: { notation: S.efficientQuantity },
            }),
          }),
        })),
      (W = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = j(e),
          s = p(r),
          c = B.map((e) => ({
            ...e,
            label: r.formatMessage(e.value === 0 ? z.negative : z.positive),
          }));
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(n, {
            id: `learningBlock.correctivePolicy.controlsDescription`,
            defaultMessage: `Choose the externality type and adjust the corrective policy size to compare market output with the social optimum.`,
          }),
          children: (0, M.jsx)(_, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.correctivePolicy.externalityType`,
                  defaultMessage: `Externality`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a.externalityType === `negative` ? 0 : 1,
                options: c,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      externalityType: e === 1 ? `positive` : `negative`,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage(z.policySize),
                unit: r.formatMessage(
                  a.externalityType === `negative` ? z.tax : z.subsidy,
                ),
                min: O.min,
                max: O.max,
                step: O.step,
                value: a.policySize,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, policySize: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = j(e),
          a = T(r),
          o = a.type === `negative`,
          s = x(n, `marginalPrivateBenefit`),
          c = x(n, `marginalSocialBenefit`),
          l = x(n, `marginalPrivateCost`),
          u = x(n, `marginalSocialCost`),
          d = n.formatMessage(
            {
              id: `learningBlock.correctivePolicy.taxCurve`,
              defaultMessage: `{notation} + tax`,
            },
            { notation: S.marginalPrivateCost },
          ),
          f = n.formatMessage(
            {
              id: `learningBlock.correctivePolicy.subsidyCurve`,
              defaultMessage: `{notation} + subsidy`,
            },
            { notation: S.marginalPrivateBenefit },
          ),
          p = o ? d : f,
          m = o ? 82 : 64,
          h = o ? m : m + r.policySize,
          g = o ? 36 : 18,
          _ = o ? 18 + r.policySize : 18,
          v = [
            {
              kind: `line-segment`,
              from: { x: 0, y: m },
              to: { x: 86, y: C(86, r.externalityType) },
              label: s,
              stroke: N,
            },
            {
              kind: `line-segment`,
              from: { x: 0, y: 18 },
              to: { x: 86, y: D(86) },
              label: l,
              stroke: P,
            },
            {
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: o ? g : 82 },
              to: {
                x: 86,
                y: o ? w(86, r.externalityType) : k(86, r.externalityType),
              },
              label: o ? u : c,
              stroke: I,
            },
            {
              kind: `line-segment`,
              from: { x: 0, y: o ? _ : h },
              to: {
                x: 86,
                y: o
                  ? D(86) + r.policySize
                  : C(86, r.externalityType) + r.policySize,
              },
              label: p,
              stroke: F,
            },
          ],
          b =
            a.status === `exact`
              ? []
              : [
                  {
                    kind: `highlight`,
                    points: o
                      ? [
                          {
                            x: a.policyQuantity,
                            y: w(a.policyQuantity, r.externalityType),
                          },
                          {
                            x: a.policyQuantity,
                            y: C(a.policyQuantity, r.externalityType),
                          },
                          { x: a.socialQuantity, y: a.socialValue },
                        ]
                      : [
                          {
                            x: a.policyQuantity,
                            y: k(a.policyQuantity, r.externalityType),
                          },
                          { x: a.policyQuantity, y: D(a.policyQuantity) },
                          { x: a.socialQuantity, y: a.socialValue },
                        ],
                    fill: L,
                  },
                ],
          E = [
            {
              from: { x: a.policyQuantity, y: 0 },
              to: { x: a.policyQuantity, y: a.policyValue },
              kind: `guide`,
              stroke: F,
            },
            ...(a.status === `exact`
              ? []
              : [
                  {
                    from: { x: a.socialQuantity, y: 0 },
                    to: { x: a.socialQuantity, y: a.socialValue },
                    kind: `guide`,
                    stroke: R,
                  },
                ]),
          ],
          O = [
            { x: a.policyQuantity, y: a.policyValue, appearance: { fill: F } },
            ...(a.status === `exact`
              ? []
              : [
                  {
                    x: a.socialQuantity,
                    y: a.socialValue,
                    appearance: { fill: I },
                  },
                ]),
          ],
          B = n.formatMessage(
            {
              id: `learningBlock.correctivePolicy.visualizationDescription`,
              defaultMessage: `{type} graph with policy size {policySize}. Current output is {policyQuantity}; social optimum is {socialQuantity}.`,
            },
            {
              type: n.formatMessage(o ? z.negative : z.positive),
              policySize: V(n, r.policySize),
              policyQuantity: V(n, a.policyQuantity),
              socialQuantity: V(n, a.socialQuantity),
            },
          );
        return (0, M.jsx)(y, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: A.quantityMin,
              xMax: A.quantityMax,
              yMin: A.valueMin,
              yMax: A.valueMax,
            },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: v,
          polygons: b,
          segments: E,
          points: O,
          legend: [
            { label: s, stroke: N },
            { label: l, stroke: P },
            { label: u, stroke: I, variant: `baseline`, active: o },
            { label: c, stroke: I, variant: `baseline`, active: !o },
            { label: d, stroke: F, active: o },
            { label: f, stroke: F, active: !o },
          ],
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.correctivePolicy.legend.remainingDeadweightLoss`,
                defaultMessage: `Remaining deadweight loss`,
              }),
              stroke: L,
              fill: L,
              active: a.status !== `exact`,
            },
          ],
          xAxisLabel: n.formatMessage({
            id: `learningBlock.correctivePolicy.axis.quantity`,
            defaultMessage: `Quantity`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.correctivePolicy.axis.value`,
            defaultMessage: `Price / cost / benefit`,
          }),
          ariaLabel: B,
        });
      }));
  }))();
}
K();
export {
  U as CorrectivePolicyCaption,
  W as CorrectivePolicyControls,
  G as CorrectivePolicyVisualization,
};
//# sourceMappingURL=visualization-25eb4943b5a9.js.map
