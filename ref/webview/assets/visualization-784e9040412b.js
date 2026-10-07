import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  t as E,
} from "./model-37f1f0ea4383.js";
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (l(),
      n(),
      a(),
      d(),
      m(),
      b(),
      g(),
      v(),
      T(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-accent)`),
      (A = `color-mix(in srgb, var(--text-secondary) 65%, transparent)`),
      (j = f([
        { value: 1, label: `1` },
        { value: 2, label: `2` },
        { value: 3, label: `3` },
        { value: 4, label: `4` },
      ])),
      (M = (e) => (Object.is(e, -0) ? 0 : e)),
      (N = (e, t) =>
        e.formatNumber(M(t), { maximumFractionDigits: 1, useGrouping: !1 })),
      (P = (e, t) =>
        e.formatNumber(M(t), {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (F = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 4,
          maximumFractionDigits: 4,
          useGrouping: !1,
        })),
      (I = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = F(t, n.voltsPerDecade),
          a = n.atEquilibrium
            ? t.formatMessage({
                id: `learningBlock.nernstEquation.equilibrium`,
                defaultMessage: `At equilibrium: no net forward driving force`,
              })
            : n.beyondEquilibrium
              ? t.formatMessage({
                  id: `learningBlock.nernstEquation.beyondEquilibrium`,
                  defaultMessage: `Past equilibrium: no forward galvanic driving force`,
                })
              : n.region === `standard`
                ? t.formatMessage({
                    id: `learningBlock.nernstEquation.standard`,
                    defaultMessage: `Standard state: the reference, not equilibrium`,
                  })
                : n.region === `reactant-rich`
                  ? t.formatMessage({
                      id: `learningBlock.nernstEquation.reactantRich`,
                      defaultMessage: `Reactant-rich: potential lies above standard`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.nernstEquation.productRich`,
                      defaultMessage: `Product-rich: potential falls toward equilibrium`,
                    });
        return (0, D.jsxs)(c, {
          children: [
            (0, D.jsx)(o, {
              format: `katex`,
              content: `Q=10^{${x(N(t, n.log10_q))}},\\quad n=${x(t.formatNumber(n.transferred_electrons))},\\quad E_{\\mathrm{cell}}=${x(P(t, n.cellPotentialV))}\\,\\mathrm{V}`,
            }),
            (0, D.jsx)(o, {
              content: t.formatMessage(
                {
                  id: `learningBlock.nernstEquation.interpretation`,
                  defaultMessage: `{relation} · {slope} V drop per 10× rise in Q`,
                },
                { relation: a, slope: i },
              ),
            }),
          ],
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          a = S(e);
        return (0, D.jsx)(s, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.nernstEquation.controls`,
            defaultMessage: `Change log ten Q to move along the Nernst line, then select the number of transferred electrons to compare the voltage change per tenfold increase in Q.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              p(`log10_q`, E, a, n, {
                variable: `\\log_{10}Q`,
                variableFormat: `katex`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.nernstEquation.logQControl`,
                  defaultMessage: `log ten Q`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.nernstEquation.logQValue`,
                    defaultMessage: `log ten Q is {value}`,
                  },
                  { value: N(i, a.log10_q) },
                ),
              }),
              p(`transferred_electrons`, C, a, n, {
                variable: `n`,
                options: j,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.nernstEquation.electronControl`,
                  defaultMessage: `Transferred electrons`,
                }),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = i.cellPotentialV,
          s =
            i.transferred_electrons === 2
              ? n.formatMessage({
                  id: `learningBlock.nernstEquation.zincCopperLabel`,
                  defaultMessage: `Q = [Zn²⁺]/[Cu²⁺] · discharge →`,
                })
              : n.formatMessage({
                  id: `learningBlock.nernstEquation.genericReactionLabel`,
                  defaultMessage: `Q = products/reactants →`,
                }),
          c = a
            ? {
                xMin: w.xMin,
                xMax: Math.min(w.xMax, Math.max(i.log10K, i.log10_q) + 6),
                yMin: Math.min(0, o) - 0.18,
                yMax: Math.max(i.standard_cell_potential_v, o) + 0.2,
              }
            : {
                ...w,
                yMin: Math.min(-0.55, o - 0.15),
                yMax: Math.max(1.65, o + 0.15),
              },
          l = [
            {
              from: { x: c.xMin, y: i.standard_cell_potential_v },
              to: { x: c.xMax, y: i.standard_cell_potential_v },
              kind: `guide`,
              stroke: A,
              strokeWidth: 1,
              strokeDasharray: `5 4`,
              opacity: 0.75,
            },
            {
              from: { x: i.log10_q, y: 0 },
              to: { x: i.log10_q, y: o },
              kind: `guide`,
              stroke: k,
              strokeWidth: a ? 1 : 1.25,
              strokeDasharray: `3 3`,
              opacity: 0.85,
            },
            {
              from: { x: c.xMin, y: o },
              to: { x: i.log10_q, y: o },
              kind: `guide`,
              stroke: k,
              strokeWidth: a ? 1 : 1.25,
              strokeDasharray: `3 3`,
              opacity: 0.85,
            },
          ];
        return (0, D.jsx)(_, {
          ...y(t),
          viewport: {
            mode: `bounds`,
            bounds: c,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          series: [
            {
              id: `nernst-line`,
              kind: `line-segment`,
              from: {
                x: c.xMin,
                y: i.standard_cell_potential_v - i.voltsPerDecade * c.xMin,
              },
              to: {
                x: c.xMax,
                y: i.standard_cell_potential_v - i.voltsPerDecade * c.xMax,
              },
              stroke: O,
              strokeWidth: 2.5,
            },
          ],
          segments: l,
          points: [
            {
              x: 0,
              y: i.standard_cell_potential_v,
              label: a ? `1` : `Q = 1`,
              labelStyle: `derived_pill`,
              appearance: {
                fill: `var(--bg-primary)`,
                stroke: O,
                strokeWidth: 1.5,
                radius: a ? 4.2 : 3.6,
              },
            },
            {
              x: i.log10K,
              y: 0,
              label: a ? `K` : `Q = K`,
              labelStyle: `derived_pill`,
              appearance: {
                fill: `var(--bg-primary)`,
                stroke: O,
                strokeWidth: 1.5,
                radius: a ? 4.2 : 3.6,
              },
            },
            {
              x: i.log10_q,
              y: o,
              active: !0,
              appearance: {
                fill: k,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: a ? 5 : 4.8,
              },
            },
          ],
          annotations: a
            ? [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  label: `E_{\\mathrm{cell}}\\searrow\\log_{10}Q`,
                  labelFormat: `katex`,
                  labelStyle: `foreground_text`,
                },
              ]
            : [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  label: s,
                  offsetPx: 30,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: i.standard_cell_potential_v,
                  line: `none`,
                  anchor: `left`,
                  label: `E^\\circ_{\\mathrm{cell}}`,
                  labelFormat: `katex`,
                  labelStyle: `foreground_text`,
                  offsetPx: -9,
                },
              ],
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.nernstEquation.visualization`,
              defaultMessage: `Cell-potential versus log ten Q plot. The Nernst line falls by {slopeCount, plural, one {{slope} volt per decade} other {{slope} volts per decade}}, passes through {standardCount, plural, one {{standard} volt} other {{standard} volts}} at Q equals one, and reaches zero at log ten K {logK}. The selected log ten Q is {logQ}, giving {potentialCount, plural, one {{potential} volt} other {{potential} volts}}.`,
            },
            {
              slopeCount: u(i.voltsPerDecade, { maximumFractionDigits: 4 }),
              standardCount: u(i.standard_cell_potential_v, {
                maximumFractionDigits: 3,
              }),
              potentialCount: u(i.cellPotentialV, { maximumFractionDigits: 3 }),
              slope: F(n, i.voltsPerDecade),
              standard: P(n, i.standard_cell_potential_v),
              logK: N(n, i.log10K),
              logQ: N(n, i.log10_q),
              potential: P(n, i.cellPotentialV),
            },
          ),
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: a ? 1.9 : 1,
          xAxisLabel: a ? void 0 : `log₁₀ Q`,
          xAxisLabelFormat: `text`,
          xAxisLabelPlacement: `frame`,
          yAxisLabel: a ? void 0 : `E (V)`,
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
z();
export {
  I as NernstEquationCaption,
  L as NernstEquationControls,
  R as NernstEquationVisualization,
};
//# sourceMappingURL=visualization-784e9040412b.js.map
