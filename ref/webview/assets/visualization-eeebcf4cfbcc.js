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
import { i as b, n as x, r as S, t as C } from "./model-99225b8da6ab.js";
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      S(),
      (w = i()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-third)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (k = `var(--red-500)`),
      (A = ({ values: e }) => {
        let n = r(),
          i = x(e);
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.positiveExternality.caption`,
              defaultMessage: `The market stops at {marketSymbol} = 5, but the socially efficient quantity {efficientSymbol} rises to {socialQuantity}; the shaded triangle is lost welfare from underproduction`,
              values: {
                socialQuantity: n.formatNumber(i.socialQuantity, {
                  maximumFractionDigits: 1,
                }),
                marketSymbol: y.marketQuantity,
                efficientSymbol: y.efficientQuantity,
              },
            }),
          }),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = f(i);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.positiveExternality.controls.description`,
            defaultMessage: `Changing the marginal external benefit moves the MSB curve and the socially efficient quantity while the private market curves stay fixed.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage(
                  {
                    id: `learningBlock.positiveExternality.controls.externalBenefitWithNotation`,
                    defaultMessage: `External benefit ({notation})`,
                  },
                  { notation: y.marginalExternalBenefit },
                ),
                variableFormat: `text`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.externalBenefit,
                ...s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.positiveExternality.controls.externalBenefit`,
                  defaultMessage: `Marginal external benefit`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.positiveExternality.controls.externalBenefitValue`,
                    defaultMessage: `Marginal external benefit {value}`,
                  },
                  {
                    value: i.formatNumber(o.externalBenefit, {
                      maximumFractionDigits: 1,
                    }),
                  },
                ),
                onChange: (e) => {
                  n(
                    { ...o, externalBenefit: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = x(e),
          o = {
            kind: `highlight`,
            points: [
              { x: a.marketQuantity, y: a.marketPrice },
              { x: a.marketQuantity, y: a.marketPrice + a.externalBenefit },
              { x: a.socialQuantity, y: a.socialPrice },
            ],
            fill: k,
          },
          s = [
            {
              from: { x: a.marketQuantity, y: 0 },
              to: { x: a.marketQuantity, y: a.marketPrice },
              kind: `guide`,
              stroke: O,
            },
            {
              from: { x: a.socialQuantity, y: 0 },
              to: { x: a.socialQuantity, y: a.socialPrice },
              kind: `guide`,
              stroke: O,
            },
            {
              from: { x: a.marketQuantity, y: a.marketPrice },
              to: { x: a.marketQuantity, y: a.marketPrice + a.externalBenefit },
              kind: `measurement`,
              stroke: E,
            },
          ],
          c = n.formatMessage(
            {
              id: `learningBlock.positiveExternality.visualization`,
              defaultMessage: `Positive externality graph. Marginal social benefit lies above marginal private benefit by {externalBenefit}. The private market quantity is 5, while the socially efficient quantity is {socialQuantity}. The shaded triangle shows lost welfare from underproduction.`,
            },
            {
              externalBenefit: n.formatNumber(a.externalBenefit, {
                maximumFractionDigits: 1,
              }),
              socialQuantity: n.formatNumber(a.socialQuantity, {
                maximumFractionDigits: 1,
              }),
            },
          );
        return (0, w.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `mpb`,
              kind: `line-segment`,
              from: { x: 0.7, y: 7.58 },
              to: { x: 9.4, y: 2.36 },
              label: v(n, `marginalPrivateBenefit`),
              stroke: T,
            },
            {
              id: `msb`,
              kind: `line-segment`,
              from: { x: 0.7, y: 7.58 + a.externalBenefit },
              to: { x: 9.4, y: 2.36 + a.externalBenefit },
              label: v(n, `marginalSocialBenefit`),
              stroke: E,
            },
            {
              id: `msc`,
              kind: `line-segment`,
              from: { x: 0.7, y: 2.42 },
              to: { x: 9.4, y: 7.64 },
              label: v(n, `marginalCost`),
              stroke: D,
            },
          ],
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.positiveExternality.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: k,
              fill: k,
              active: a.externalBenefit > 0,
            },
          ],
          polygons: [o],
          segments: s,
          points: [
            { x: a.marketQuantity, y: a.marketPrice, appearance: { fill: T } },
            { x: a.socialQuantity, y: a.socialPrice, appearance: { fill: E } },
          ],
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.positiveExternality.axis.quantity`,
                defaultMessage: `Quantity`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.positiveExternality.axis.benefitCost`,
                defaultMessage: `Benefit / cost`,
              }),
        });
      }));
  }))();
}
N();
export {
  A as PositiveExternalityCaption,
  j as PositiveExternalityControls,
  M as PositiveExternalityVisualization,
};
//# sourceMappingURL=visualization-eeebcf4cfbcc.js.map
