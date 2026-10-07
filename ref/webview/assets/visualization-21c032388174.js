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
import { d as v, i as y, t as b, u as x } from "./notation-db130bf677b5.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((S = { defaultValue: -12, min: -28, max: 28, step: 0.5 }),
      (C = 18),
      (w = 0.65),
      (T = 92),
      (E = -0.65),
      (D = (e) => ({
        supply_shift:
          typeof e.supply_shift == `number` && Number.isFinite(e.supply_shift)
            ? Math.min(S.max, Math.max(S.min, e.supply_shift))
            : S.defaultValue,
      })),
      (O = (e) => {
        let t = (74 - e) / 1.3;
        return { output: t, priceLevel: T + E * t };
      }),
      (k = (e) => {
        let t = D(e),
          n = t.supply_shift < 0,
          r = t.supply_shift > 0,
          i = -t.supply_shift;
        return {
          ...t,
          direction: n ? `left` : r ? `right` : `none`,
          priceDirection: n ? `higher` : r ? `lower` : `unchanged`,
          outputDirection: n ? `lower` : r ? `higher` : `unchanged`,
          originalEquilibrium: O(0),
          shiftedEquilibrium: O(i),
          srasInterceptShift: i,
        };
      }),
      (A = (e, t = 0) => C + w * e + t),
      (j = (e) => T + E * e));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (s(),
      r(),
      c(),
      m(),
      v(),
      f(),
      g(),
      M(),
      (N = a()),
      (P = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (F = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (I = `var(--text-tertiary)`),
      (L = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (R = 12),
      (z = 88),
      (B = t({
        leftCaption: {
          id: `learningBlock.sras.caption.left`,
          defaultMessage: `{notation} shifts left: the price level rises while real output falls`,
        },
        rightCaption: {
          id: `learningBlock.sras.caption.right`,
          defaultMessage: `{notation} shifts right: the price level falls while real output rises`,
        },
        unchangedCaption: {
          id: `learningBlock.sras.caption.unchanged`,
          defaultMessage: `{notation} is unchanged, so the price level and real output stay the same`,
        },
        signedShiftDescription: {
          id: `learningBlock.sras.controls.signedShiftDescription`,
          defaultMessage: `Adjust the signed supply shift to move the short-run aggregate supply curve left or right.`,
        },
        priceLevel: {
          id: `learningBlock.sras.axis.priceLevel`,
          defaultMessage: `Price level`,
        },
        signedGraphDescription: {
          id: `learningBlock.sras.graph.signedShiftDescription`,
          defaultMessage: `Aggregate demand and short-run aggregate supply graph. SRAS shifts {direction}. The price level is {priceDirection} and real output is {outputDirection} than before.`,
        },
        left: {
          id: `learningBlock.sras.direction.left`,
          defaultMessage: `left`,
        },
        right: {
          id: `learningBlock.sras.direction.right`,
          defaultMessage: `right`,
        },
        higher: {
          id: `learningBlock.sras.direction.higher`,
          defaultMessage: `higher`,
        },
        lower: {
          id: `learningBlock.sras.direction.lower`,
          defaultMessage: `lower`,
        },
      })),
      (V = ({ values: e }) => {
        let t = k(e);
        return (0, N.jsx)(d, {
          children: (0, N.jsx)(l, {
            content: (0, N.jsx)(n, {
              ...(t.direction === `left`
                ? B.leftCaption
                : t.direction === `right`
                  ? B.rightCaption
                  : B.unchangedCaption),
              values: { notation: b.shortRunAggregateSupply },
            }),
          }),
        });
      }),
      (H = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e),
          s = p(r);
        return (0, N.jsx)(u, {
          screenReaderContent: (0, N.jsx)(n, { ...B.signedShiftDescription }),
          children: (0, N.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(
                  {
                    id: `learningBlock.sras.controls.supplyShift`,
                    defaultMessage: `Supply shift ({notation})`,
                  },
                  { notation: b.shortRunAggregateSupply },
                ),
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.supply_shift,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.sras.controls.supplyShiftAria`,
                  defaultMessage: `Signed short-run aggregate supply shift`,
                }),
                onChange: (e) =>
                  t(
                    (t) => D({ ...t, supply_shift: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = k(e),
          a = r.direction !== `none`,
          o = n.formatMessage(r.direction === `left` ? B.left : B.right),
          s = n.formatMessage(
            r.priceDirection === `higher` ? B.higher : B.lower,
          ),
          c = n.formatMessage(
            r.outputDirection === `higher` ? B.higher : B.lower,
          ),
          l = a
            ? n.formatMessage(B.signedGraphDescription, {
                direction: o,
                priceDirection: s,
                outputDirection: c,
              })
            : n.formatMessage({
                id: `learningBlock.sras.graph.unchanged`,
                defaultMessage: `Aggregate demand and short-run aggregate supply graph. SRAS, the price level, and real output remain unchanged.`,
              }),
          u = r.originalEquilibrium,
          d = r.shiftedEquilibrium,
          f = [
            ...(a
              ? [
                  {
                    x: u.output,
                    y: u.priceLevel,
                    variant: `reference`,
                    appearance: { fill: I },
                  },
                ]
              : []),
            { x: d.output, y: d.priceLevel, appearance: { fill: F } },
          ],
          p = [
            ...(a
              ? [
                  {
                    id: `original-output-guide`,
                    from: { x: u.output, y: 0 },
                    to: { x: u.output, y: u.priceLevel },
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    id: `original-price-guide`,
                    from: { x: 0, y: u.priceLevel },
                    to: { x: u.output, y: u.priceLevel },
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              id: `shifted-output-guide`,
              from: { x: d.output, y: 0 },
              to: { x: d.output, y: d.priceLevel },
              kind: `guide`,
              stroke: F,
            },
            {
              id: `shifted-price-guide`,
              from: { x: 0, y: d.priceLevel },
              to: { x: d.output, y: d.priceLevel },
              kind: `guide`,
              stroke: F,
            },
          ];
        return (0, N.jsx)(_, {
          presentationMode: t,
          viewport: L,
          series: [
            {
              id: `aggregate-demand`,
              kind: `line-segment`,
              from: { x: R, y: j(R) },
              to: { x: z, y: j(z) },
              label: y(n, `aggregateDemand`),
              stroke: P,
            },
            ...(a
              ? [
                  {
                    id: `original-sras`,
                    kind: `line-segment`,
                    from: { x: R, y: A(R) },
                    to: { x: z, y: A(z) },
                    variant: `reference`,
                    stroke: F,
                  },
                ]
              : []),
            {
              id: `shifted-sras`,
              kind: `line-segment`,
              from: { x: R, y: A(R, r.srasInterceptShift) },
              to: { x: z, y: A(z, r.srasInterceptShift) },
              label: y(n, `shortRunAggregateSupply`),
              stroke: F,
            },
          ],
          legend: !0,
          segments: p,
          points: f,
          ariaLabel: l,
          showCoordinateTooltip: !1,
          xAxisLabel: x(n),
          yAxisLabel: n.formatMessage(B.priceLevel),
        });
      }));
  }))();
}
W();
export { V as SrasCaption, H as SrasControls, U as SrasVisualization };
//# sourceMappingURL=visualization-21c032388174.js.map
