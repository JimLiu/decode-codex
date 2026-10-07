import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as m,
  c as h,
  d as g,
  f as _,
  g as v,
  h as y,
  i as b,
  l as x,
  m as S,
  p as C,
  r as w,
  s as T,
  t as E,
  u as D,
} from "./model-3521525f02fc.js";
var O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      u(),
      f(),
      v(),
      D(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-companion)`),
      (N = (e) => String(g(e) + 1)),
      (P = (e) => Number.parseFloat(e) - 1),
      (F = ({ values: e, setValues: n }) => {
        let i = r(),
          { stage: a } = _(e),
          s = i.formatMessage(S[y[a]]);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.arcLength.controlsDescription`,
            defaultMessage: `Move the proof-step slider to derive arc length from straight segments, right triangles, and a Riemann sum.`,
          }),
          children: (0, k.jsx)(d, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.arcLength.proofStepLabel`,
                  defaultMessage: `Arc-length proof step`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.arcLength.proofStepValue`,
                    defaultMessage: `Step {current} of {total}: {label}`,
                  },
                  { current: a + 1, total: b, label: s },
                ),
                min: m.min,
                max: m.max,
                step: m.step,
                value: a,
                displayValue: a,
                sliderStyle: `stepped`,
                formatValueForInput: N,
                parseInputValue: P,
                onChange: (t) =>
                  n(
                    { ...e, stage: g(t) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ isThumbnail: e, stage: t }) => {
        let n = r(),
          i = (0, O.useMemo)(() => T(), []),
          a = w[t],
          o = (0, O.useMemo)(() => h(a), [a]),
          s = x(t),
          c = t >= 2 && t <= 5 && s,
          l = t === 0 || t === 6 || e,
          u = o.length ? [o[0].start, ...o.map(({ end: e }) => e)] : [],
          d = u.length > 1 && !e,
          f = [
            {
              kind: `polyline`,
              points: i,
              stroke: l ? A : M,
              strokeWidth: l ? 2.8 : 1.8,
              opacity: l ? 1 : 0.48,
            },
          ];
        (d &&
          f.push({
            kind: `polyline`,
            points: u,
            stroke: A,
            strokeWidth: t === 6 ? 1 : 2.1,
            opacity: t === 6 ? 0.28 : 0.82,
          }),
          c &&
            f.push({
              kind: `line-segment`,
              from: s.start,
              to: s.end,
              stroke: j,
              strokeWidth: 2.8,
            }));
        let m = c
          ? [
              {
                kind: `measurement`,
                from: s.start,
                to: { x: s.end.x, y: s.start.y },
                label: `Δx`,
                labelPlacement: `above`,
                stroke: M,
                strokeWidth: 1.6,
              },
              {
                kind: `measurement`,
                from: { x: s.end.x, y: s.start.y },
                to: s.end,
                label: `Δyᵢ`,
                labelPlacement: `right`,
                stroke: M,
                strokeWidth: 1.6,
              },
            ]
          : [];
        return (0, k.jsx)(p, {
          ariaLabel: n.formatMessage(d ? C.partitionedCurve : C.curveOnly, {
            count: a,
            step: n.formatMessage(S[y[t]]),
          }),
          formatCoordinateValue: (e) =>
            n.formatNumber(e, { maximumFractionDigits: 1 }),
          points: c
            ? [
                {
                  ...s.start,
                  appearance: {
                    fill: j,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 2,
                    radius: 4,
                  },
                },
                {
                  ...s.end,
                  appearance: {
                    fill: j,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 2,
                    radius: 4,
                  },
                },
              ]
            : [],
          presentationMode: e ? `thumbnail` : `standard`,
          segments: m,
          series: f,
          showCoordinateTooltip: !1,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: E.end + 0.4, yMin: 0, yMax: 2.9 },
            paddingUnits: 0,
            equalScale: !1,
          },
          xAxisLabel: e ? void 0 : `x`,
          xAxisLabelFormat: `text`,
          yAxisLabel: e ? void 0 : `y`,
          yAxisLabelFormat: `text`,
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let n = r(),
          { stage: i } = _(e),
          a = t === `thumbnail`,
          o = n.formatMessage(S[y[i]]);
        return a
          ? (0, k.jsx)(`div`, {
              className: `text-token-text-primary h-full w-full`,
              children: (0, k.jsx)(I, { isThumbnail: !0, stage: i }),
            })
          : (0, k.jsx)(`div`, {
              "aria-label": n.formatMessage(
                {
                  id: `learningBlock.arcLength.visualizationDescription`,
                  defaultMessage: `Arc-length proof with seven steps. Current step {current} of {total}: {title}.`,
                },
                { current: i + 1, total: b, title: o },
              ),
              className: `text-token-text-primary w-full min-w-0`,
              role: `group`,
              children: (0, k.jsx)(I, { isThumbnail: !1, stage: i }),
            });
      }));
  }))();
}
R();
export { F as ArcLengthControls, L as ArcLengthVisualization };
//# sourceMappingURL=visualization-cfa9fc4e6c63.js.map
