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
import { d as v, i as y, u as b } from "./notation-db130bf677b5.js";
var x, S, C, w;
function T() {
  return (T = e(() => {
    ((x = { defaultValue: 0, min: -24, max: 24, step: 0.5 }),
      (S = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(x.max, Math.max(x.min, e))
          : x.defaultValue),
      (C = (e) => ({ ad_shift: S(e.ad_shift), sras_shift: S(e.sras_shift) })),
      (w = (e) => {
        let t = C(e),
          n = t.ad_shift,
          r = t.sras_shift,
          i = (100 + n + r) / 2,
          a = (100 + n - r) / 2,
          o = i < 50 ? `below` : i > 50 ? `above` : `at`;
        return {
          ...t,
          adOffset: n,
          srasOffset: r,
          output: i,
          priceLevel: a,
          outputRelation: o,
          ad: { from: { x: 12 + n, y: 88 }, to: { x: 82 + n, y: 18 } },
          sras: { from: { x: 12 + r, y: 12 }, to: { x: 82 + r, y: 82 } },
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      m(),
      v(),
      f(),
      g(),
      T(),
      (E = a()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (k = `var(--text-primary)`),
      (A = `var(--text-tertiary)`),
      (j = D),
      (M = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (N = t({
        below: {
          id: `learningBlock.aggregateDemandAndSupply.belowPotential`,
          defaultMessage: `below potential`,
        },
        at: {
          id: `learningBlock.aggregateDemandAndSupply.atPotential`,
          defaultMessage: `at potential`,
        },
        above: {
          id: `learningBlock.aggregateDemandAndSupply.abovePotential`,
          defaultMessage: `above potential`,
        },
      })),
      (P = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (F = (e, t) => e.formatMessage(N[t])),
      (I = ({ values: e }) => {
        let t = i(),
          r = w(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            content: (0, E.jsx)(n, {
              id: `learningBlock.aggregateDemandAndSupply.caption`,
              defaultMessage: `Price level {priceLevel}; output {output} — {relation}`,
              values: {
                priceLevel: P(t, r.priceLevel),
                output: P(t, r.output),
                relation: F(t, r.outputRelation),
              },
            }),
          }),
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = p(r),
          c = (e, n) => {
            t(
              (t) => ({ ...C(t), [e]: n }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.aggregateDemandAndSupply.controlsDescription`,
            defaultMessage: `Adjust aggregate demand and short-run aggregate supply continuously. The graph updates equilibrium while long-run aggregate supply remains fixed.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                variable: y(r, `aggregateDemand`),
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.ad_shift,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.aggregateDemandAndSupply.adPosition`,
                  defaultMessage: `Aggregate demand position`,
                }),
                onChange: (e) => c(`ad_shift`, e),
              },
              {
                variable: y(r, `shortRunAggregateSupply`),
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.sras_shift,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.aggregateDemandAndSupply.srasPosition`,
                  defaultMessage: `Short-run aggregate supply position`,
                }),
                onChange: (e) => c(`sras_shift`, e),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = w(e),
          a = F(n, r.outputRelation),
          o = n.formatMessage(
            {
              id: `learningBlock.aggregateDemandAndSupply.visualizationState`,
              defaultMessage: `AD-AS graph. Aggregate demand and short-run aggregate supply intersect at price level {priceLevel} and real GDP {output}. LRAS marks potential output {potential}. Equilibrium output is {relation}.`,
            },
            {
              priceLevel: P(n, r.priceLevel),
              output: P(n, r.output),
              potential: P(n, 50),
              relation: a,
            },
          );
        return (0, E.jsx)(_, {
          presentationMode: t,
          viewport: M,
          series: [
            {
              id: `ad`,
              kind: `line-segment`,
              from: r.ad.from,
              to: r.ad.to,
              label: y(n, `aggregateDemand`),
              stroke: D,
            },
            {
              id: `sras`,
              kind: `line-segment`,
              from: r.sras.from,
              to: r.sras.to,
              label: y(n, `shortRunAggregateSupply`),
              stroke: O,
            },
            {
              id: `lras`,
              kind: `line-segment`,
              from: { x: 50, y: 6 },
              to: { x: 50, y: 94 },
              label: y(n, `longRunAggregateSupply`),
              variant: `secondary`,
              stroke: k,
            },
          ],
          legend: !0,
          segments: [
            {
              from: { x: 0, y: r.priceLevel },
              to: { x: r.output, y: r.priceLevel },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: r.output, y: 0 },
              to: { x: r.output, y: r.priceLevel },
              kind: `guide`,
              stroke: A,
            },
            ...(r.outputRelation === `at`
              ? []
              : [
                  {
                    from: { x: 50, y: 8 },
                    to: { x: r.output, y: 8 },
                    kind: `measurement`,
                    stroke: j,
                  },
                ]),
          ],
          points: [{ x: r.output, y: r.priceLevel, appearance: { fill: j } }],
          xAxisLabel: b(n),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.aggregateDemandAndSupply.priceLevelAxis`,
            defaultMessage: `Price level`,
          }),
          ariaLabel: o,
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
z();
export {
  I as AdAsEquilibriumCaption,
  L as AdAsEquilibriumControls,
  R as AdAsEquilibriumVisualization,
};
//# sourceMappingURL=visualization-4cc9d8e87ba2.js.map
