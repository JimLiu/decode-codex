import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as ee,
  r as l,
  t as te,
} from "./control-panel-8a714d48e044.js";
import { i as ne, r as re } from "./format-number-input-b026fe0339b2.js";
import { o as ie, r as ae } from "./input-selector-0899bf1ff342.js";
import { r as oe, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { a as d, t as se } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as ce, i as f, t as p } from "./notation-db130bf677b5.js";
var m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((m = [`baseline`, `higher_fixed_cost`, `higher_variable_cost`]),
      (h = { min: 16, max: 88, step: 1, defaultValue: 52 }),
      (g = 280),
      (_ = 400),
      (v = 1),
      (y = 1.25),
      (b = 14),
      (x = 0.003),
      (S = h.min),
      (C = 92),
      (w = 45),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e) => typeof e == `string` && m.some((t) => t === e)),
      (D = (e) => ({
        output: Number.isFinite(e.output)
          ? T(e.output ?? h.defaultValue, h.min, h.max)
          : h.defaultValue,
        cost_condition: E(e.cost_condition) ? e.cost_condition : `baseline`,
      })),
      (O = (e) => ({
        fixedCost: e === `higher_fixed_cost` ? _ : g,
        variableScale: e === `higher_variable_cost` ? y : v,
      })),
      (k = (e, t) => t * (b + x * (e - w) ** 2)),
      (A = (e, t) => t * (b + x * (e - w) * (3 * e - w))),
      (j = (e, t) => t / e),
      (M = (e, t, n) => j(e, t) + k(e, n)),
      (N = (e, t) => {
        let n = S,
          r = 1 / 0;
        for (let i = S; i <= C; i += 0.1) {
          let a = M(i, e, t);
          a < r && ((r = a), (n = i));
        }
        return n;
      }),
      (P = (e) =>
        Array.from({ length: C - S + 1 }, (t, n) => {
          let r = S + n;
          return { x: r, y: e(r) };
        })),
      (F = (e) => {
        let t = D(e),
          { fixedCost: n, variableScale: r } = O(t.cost_condition),
          i = (e) => j(e, n),
          a = (e) => k(e, r),
          o = (e) => M(e, n, r),
          s = (e) => A(e, r);
        return {
          output: t.output,
          costCondition: t.cost_condition,
          fixedCost: n,
          variableScale: r,
          afc: i(t.output),
          avc: a(t.output),
          atc: o(t.output),
          mc: s(t.output),
          avcMinimumOutput: w,
          atcMinimumOutput: N(n, r),
          afcPoints: P(i),
          avcPoints: P(a),
          atcPoints: P(o),
          mcPoints: P(s),
        };
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      r(),
      c(),
      ie(),
      oe(),
      ce(),
      ne(),
      d(),
      I(),
      (L = a()),
      (R = 64),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-color-third)`),
      (H = `var(--text-secondary)`),
      (U = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (W = `var(--text-secondary)`),
      (G = (e) => m.indexOf(e)),
      (K = (e) =>
        ({
          baseline: t({
            id: `learningBlock.firmCostCurves.conditionBaseline`,
            defaultMessage: `Baseline`,
          }),
          higher_fixed_cost: t({
            id: `learningBlock.firmCostCurves.conditionHigherFixed`,
            defaultMessage: `Higher fixed cost`,
          }),
          higher_variable_cost: t({
            id: `learningBlock.firmCostCurves.conditionHigherVariable`,
            defaultMessage: `Higher variable cost`,
          }),
        })[e]),
      (q = (e) =>
        ({
          below: t({
            id: `learningBlock.firmCostCurves.relationBelow`,
            defaultMessage: `below`,
          }),
          equal: t({
            id: `learningBlock.firmCostCurves.relationEqual`,
            defaultMessage: `equal to`,
          }),
          above: t({
            id: `learningBlock.firmCostCurves.relationAbove`,
            defaultMessage: `above`,
          }),
        })[e]),
      (J = (e) =>
        ({
          below: t({
            id: `learningBlock.firmCostCurves.trendFalling`,
            defaultMessage: `falling`,
          }),
          equal: t({
            id: `learningBlock.firmCostCurves.trendAtMinimum`,
            defaultMessage: `at its minimum`,
          }),
          above: t({
            id: `learningBlock.firmCostCurves.trendRising`,
            defaultMessage: `rising`,
          }),
        })[e]),
      (Y = (e, t) =>
        Math.abs(e - t) < 0.18 ? `equal` : e < t ? `below` : `above`),
      (X = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e),
          s = re(r),
          c = ae(m.map((e, t) => ({ value: t, label: r.formatMessage(K(e)) })));
        return (0, L.jsx)(l, {
          screenReaderContent: (0, L.jsx)(n, {
            id: `learningBlock.firmCostCurves.controlsDescription`,
            defaultMessage: `Move output to compare marginal cost with average variable and average total cost. Change the cost condition to see which curves shift while the axes stay fixed.`,
          }),
          children: (0, L.jsx)(u, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.firmCostCurves.outputControl`,
                  defaultMessage: `Output`,
                }),
                unit: `Q`,
                min: h.min,
                max: h.max,
                step: h.step,
                value: a.output,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.firmCostCurves.outputAria`,
                  defaultMessage: `Selected output quantity`,
                }),
                onChange: (e) =>
                  t(
                    { ...a, output: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.firmCostCurves.conditionControl`,
                  defaultMessage: `Cost condition`,
                }),
                min: 0,
                max: m.length - 1,
                step: 1,
                value: G(a.cost_condition),
                options: c,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.firmCostCurves.conditionAria`,
                  defaultMessage: `Cost condition`,
                }),
                onChange: (e) =>
                  t(
                    { ...a, cost_condition: m[e] ?? a.cost_condition },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = i(),
          r = F(e),
          a = Y(r.mc, r.avc),
          o = Y(r.mc, r.atc);
        return (0, L.jsx)(te, {
          children: (0, L.jsx)(ee, {
            children: (0, L.jsx)(n, {
              id: `learningBlock.firmCostCurves.captionComparison`,
              defaultMessage: `At output {output}, {mc} is {avcRelation} {avc} and {atcRelation} {atc}; {avc} is {avcTrend} and {atc} is {atcTrend}`,
              values: {
                output: t.formatNumber(r.output, { maximumFractionDigits: 0 }),
                avcRelation: t.formatMessage(q(a)),
                atcRelation: t.formatMessage(q(o)),
                avcTrend: t.formatMessage(J(a)),
                atcTrend: t.formatMessage(J(o)),
                mc: p.marginalCost,
                avc: p.averageVariableCost,
                atc: p.averageTotalCost,
              },
            }),
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = F(e),
          a = (e, t) => ({ x: r.output, y: e, appearance: { fill: t } }),
          o = [
            a(r.mc, z),
            a(r.avc, B),
            a(r.atc, V),
            { ...a(r.afc, H), appearance: { fill: H, radius: 3.4 } },
          ],
          s = [
            {
              from: { x: r.output, y: 0 },
              to: { x: r.output, y: Math.max(r.mc, r.atc) },
              kind: `guide`,
              stroke: U,
            },
            {
              from: { x: r.output, y: r.avc },
              to: { x: r.output, y: r.atc },
              kind: `measurement`,
              stroke: W,
            },
          ],
          c = n.formatMessage(
            {
              id: `learningBlock.firmCostCurves.visualizationAria`,
              defaultMessage: `Short-run firm cost graph at output {output}. MC is {mc}, AVC is {avc}, ATC is {atc}, and AFC is {afc} cost units per unit of output. MC crosses AVC and ATC at their minimum points.`,
            },
            {
              output: n.formatNumber(r.output, { maximumFractionDigits: 0 }),
              mc: n.formatNumber(r.mc, { maximumFractionDigits: 1 }),
              avc: n.formatNumber(r.avc, { maximumFractionDigits: 1 }),
              atc: n.formatNumber(r.atc, { maximumFractionDigits: 1 }),
              afc: n.formatNumber(r.afc, { maximumFractionDigits: 1 }),
            },
          );
        return (0, L.jsx)(se, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: R },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `afc`,
              kind: `polyline`,
              points: r.afcPoints,
              label: f(n, `averageFixedCost`),
              stroke: H,
            },
            {
              id: `avc`,
              kind: `polyline`,
              points: r.avcPoints,
              label: f(n, `averageVariableCost`),
              stroke: B,
            },
            {
              id: `atc`,
              kind: `polyline`,
              points: r.atcPoints,
              label: f(n, `averageTotalCost`),
              stroke: V,
            },
            {
              id: `mc`,
              kind: `polyline`,
              points: r.mcPoints,
              label: f(n, `marginalCost`),
              stroke: z,
            },
          ],
          segments: s,
          points: o,
          legend: !0,
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.firmCostCurves.axisOutput`,
            defaultMessage: `Output`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.firmCostCurves.axisCost`,
            defaultMessage: `Cost per unit`,
          }),
        });
      }));
  }))();
}
$();
export {
  Z as FirmCostCurvesCaption,
  X as FirmCostCurvesControls,
  Q as FirmCostCurvesVisualization,
};
//# sourceMappingURL=visualization-bf04b25d231d.js.map
