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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as _,
  c as v,
  i as y,
  l as b,
  n as x,
  o as S,
  r as C,
  s as w,
} from "./model-f7b391d4c9ce.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      w(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-accent-surface)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--text-primary)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = 0.5),
      (N = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.skewnessDirection.skewStrengthValue`,
            defaultMessage: `Skew strength {skewStrength}`,
          },
          { skewStrength: N(e, t) },
        )),
      (F = (e) => ({
        mean: e.formatMessage({
          id: `learningBlock.skewnessDirection.meanLabel`,
          defaultMessage: `Mean`,
        }),
        median: e.formatMessage({
          id: `learningBlock.skewnessDirection.medianLabel`,
          defaultMessage: `Median`,
        }),
        mode: e.formatMessage({
          id: `learningBlock.skewnessDirection.modeLabel`,
          defaultMessage: `Mode`,
        }),
        aligned: e.formatMessage({
          id: `learningBlock.skewnessDirection.alignedCentersLabel`,
          defaultMessage: `Mean = median = mode`,
        }),
      })),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.skewnessDirection.directionControl`,
            defaultMessage: `Direction`,
          }),
          c = i.formatMessage({
            id: `learningBlock.skewnessDirection.leftOption`,
            defaultMessage: `Left`,
          }),
          u = i.formatMessage({
            id: `learningBlock.skewnessDirection.rightOption`,
            defaultMessage: `Right`,
          }),
          d = i.formatMessage({
            id: `learningBlock.skewnessDirection.skewStrengthControl`,
            defaultMessage: `Skew strength`,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.skewnessDirection.controlsDescription`,
            defaultMessage: `Choose the tail direction and adjust how strongly the distribution is skewed. At zero strength, direction does not change the symmetric curve.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: o.direction === `left` ? 0 : 1,
                options: [
                  { value: 0, label: c },
                  { value: 1, label: u },
                ],
                ariaLabel: s,
                onChange: (e) =>
                  n(
                    { ...o, direction: e === 0 ? C : y },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: d,
                min: _.min,
                max: _.max,
                step: _.step,
                value: o.skewStrength,
                ariaLabel: d,
                ariaValueText: P(i, o.skewStrength),
                onChange: (e) =>
                  n(
                    { ...o, skewStrength: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let n = S(e),
          r = n.isSymmetric
            ? (0, T.jsx)(t, {
                id: `learningBlock.skewnessDirection.symmetricCaption`,
                defaultMessage: `No skew: the distribution is symmetric with equal tails`,
              })
            : n.direction === `left`
              ? (0, T.jsx)(t, {
                  id: `learningBlock.skewnessDirection.leftCaption`,
                  defaultMessage: `Left skew: mean, median, mode from tail to peak`,
                })
              : (0, T.jsx)(t, {
                  id: `learningBlock.skewnessDirection.rightCaption`,
                  defaultMessage: `Right skew: mode, median, mean from peak to tail`,
                });
        return (0, T.jsx)(u, { children: (0, T.jsx)(c, { children: r }) });
      }),
      (R = (e, t, n) => {
        if (n) return { segments: [], points: [] };
        if (e.isSymmetric) {
          let n = b(e.mode, e.sigmaLeft, e.sigmaRight);
          return {
            segments: [
              {
                from: { x: e.mode, y: 0 },
                to: { x: e.mode, y: n },
                kind: `guide`,
                stroke: A,
                strokeWidth: 1.75,
                strokeDasharray: `4 3`,
              },
            ],
            points: [
              {
                x: e.mode,
                y: n,
                label: t.aligned,
                labelPosition: `above`,
                labelStyle: `derived_pill`,
                appearance: { fill: A, stroke: j, strokeWidth: 1.5, radius: 4 },
              },
            ],
          };
        }
        let r = [
          { key: `mean`, value: e.mean, label: t.mean, color: O },
          { key: `median`, value: e.median, label: t.median, color: k },
          { key: `mode`, value: e.mode, label: t.mode, color: A },
        ];
        return {
          segments: r.map(({ key: t, value: n, color: r }) => ({
            id: t,
            from: { x: n, y: 0 },
            to: { x: n, y: b(n, e.sigmaLeft, e.sigmaRight) },
            kind: `guide`,
            stroke: r,
            strokeWidth: 1.75,
            strokeDasharray:
              t === `mode` ? void 0 : t === `mean` ? `5 3` : `2 2`,
          })),
          points: r.map(({ key: t, value: n, label: r, color: i }) => ({
            x: n,
            y: b(n, e.sigmaLeft, e.sigmaRight),
            label: r,
            labelPosition:
              t === `median`
                ? `left`
                : e.direction === `right`
                  ? t === `mean`
                    ? `right`
                    : `left`
                  : t === `mean`
                    ? `left`
                    : `right`,
            labelStyle: `derived_pill`,
            appearance: { fill: i, stroke: j, strokeWidth: 1.5, radius: 4 },
          })),
        };
      }),
      (z = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = F(n),
          { points: s, segments: c } = R(i, o, a),
          l = {
            points: [
              { x: x.min, y: 0 },
              ...i.points.map(({ x: e, density: t }) => ({ x: e, y: t })),
              { x: x.max, y: 0 },
            ],
            fill: D,
            opacity: 0.72,
          },
          u = N(n, i.skewStrength),
          d =
            i.direction === `left`
              ? n.formatMessage({
                  id: `learningBlock.skewnessDirection.leftAccessibleLabel`,
                  defaultMessage: `left-skewed`,
                })
              : n.formatMessage({
                  id: `learningBlock.skewnessDirection.rightAccessibleLabel`,
                  defaultMessage: `right-skewed`,
                }),
          f = i.isSymmetric
            ? n.formatMessage(
                {
                  id: `learningBlock.skewnessDirection.symmetricVisualizationDescription`,
                  defaultMessage: `Symmetric distribution at skew strength {strength}. Mean, median, and mode align at the center; the selected direction has no effect at zero skew.`,
                },
                { strength: u },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.skewnessDirection.skewedVisualizationDescription`,
                  defaultMessage: `A {direction} distribution at skew strength {strength}. The mean lies farthest toward the long tail, the median is between, and the mode is at the peak.`,
                },
                { direction: d, strength: u },
              ),
          p = n.formatMessage({
            id: `learningBlock.skewnessDirection.valueAxisLabel`,
            defaultMessage: `Value`,
          }),
          h = n.formatMessage({
            id: `learningBlock.skewnessDirection.densityAxisLabel`,
            defaultMessage: `Density`,
          });
        return (0, T.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: x.min, xMax: x.max, yMin: 0, yMax: M },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `distribution`,
              kind: `polyline`,
              points: i.points.map(({ x: e, density: t }) => ({ x: e, y: t })),
              stroke: E,
              strokeWidth: 2.75,
            },
          ],
          polygons: [l],
          segments: c,
          points: s,
          ariaLabel: f,
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : p,
          xAxisLabelFormat: `text`,
          yAxisLabel: a ? void 0 : h,
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
B();
export {
  L as SkewnessDirectionCaption,
  I as SkewnessDirectionControls,
  z as SkewnessDirectionVisualization,
};
//# sourceMappingURL=visualization-2a5e99cfd7cd.js.map
