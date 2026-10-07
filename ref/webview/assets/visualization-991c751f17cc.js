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
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as C,
} from "./model-d1b5eccccd13.js";
var w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      y(),
      (w = i()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = (e, t) =>
        t === `salinity`
          ? e.formatMessage({
              id: `learningBlock.ecologicalToleranceCurve.factor.salinity`,
              defaultMessage: `Salinity`,
            })
          : t === `pH`
            ? `pH`
            : t === `dissolved oxygen`
              ? e.formatMessage({
                  id: `learningBlock.ecologicalToleranceCurve.factor.dissolvedOxygen`,
                  defaultMessage: `Dissolved oxygen`,
                })
              : t === `moisture`
                ? e.formatMessage({
                    id: `learningBlock.ecologicalToleranceCurve.factor.moisture`,
                    defaultMessage: `Moisture`,
                  })
                : e.formatMessage({
                    id: `learningBlock.ecologicalToleranceCurve.factor.temperature`,
                    defaultMessage: `Temperature`,
                  })),
      (j = (e, t) =>
        t === `lower-intolerance` || t === `upper-intolerance`
          ? e.formatMessage({
              id: `learningBlock.ecologicalToleranceCurve.zone.intolerance`,
              defaultMessage: `Zone of intolerance`,
            })
          : t === `lower-stress` || t === `upper-stress`
            ? e.formatMessage({
                id: `learningBlock.ecologicalToleranceCurve.zone.stress`,
                defaultMessage: `Zone of physiological stress`,
              })
            : e.formatMessage({
                id: `learningBlock.ecologicalToleranceCurve.zone.optimum`,
                defaultMessage: `Optimum range`,
              })),
      (M = (e) =>
        [
          [0, S.lowerLimit, `lower-intolerance`],
          [S.lowerLimit, S.lowerOptimum, `lower-stress`],
          [S.lowerOptimum, S.upperOptimum, `optimum`],
          [S.upperOptimum, S.upperLimit, `upper-stress`],
          [S.upperLimit, 100, `upper-intolerance`],
        ].map(([t, n, r]) => ({
          kind: `highlight`,
          points: [
            { x: t, y: 0 },
            { x: n, y: 0 },
            { x: n, y: 1.2 },
            { x: t, y: 1.2 },
          ],
          fill:
            r === `optimum`
              ? `var(--learning-block-accent-surface)`
              : r === `lower-stress` || r === `upper-stress`
                ? D
                : O,
          opacity:
            r === e
              ? 0.22
              : r === `optimum`
                ? 0.14
                : r === `lower-stress` || r === `upper-stress`
                  ? 0.09
                  : 0.075,
        }))),
      (N = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = t.formatNumber(n.relativeAbundance, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          a =
            n.zone === `optimum`
              ? t.formatMessage({
                  id: `learningBlock.ecologicalToleranceCurve.outcome.optimum`,
                  defaultMessage: `many thrive`,
                })
              : n.zone === `lower-stress` || n.zone === `upper-stress`
                ? t.formatMessage({
                    id: `learningBlock.ecologicalToleranceCurve.outcome.stress`,
                    defaultMessage: `some persist`,
                  })
                : t.formatMessage({
                    id: `learningBlock.ecologicalToleranceCurve.outcome.intolerance`,
                    defaultMessage: `cannot persist`,
                  });
        return (0, w.jsx)(u, {
          reserveLines: 2,
          children: (0, w.jsx)(c, {
            content: t.formatMessage(
              {
                id: `learningBlock.ecologicalToleranceCurve.caption`,
                defaultMessage: `{zone} · {outcome} · {abundance} relative abundance`,
              },
              { zone: j(t, n.zone), outcome: a, abundance: i },
            ),
          }),
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        let i = r(),
          o = b(e);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.ecologicalToleranceCurve.controls.instructions`,
            defaultMessage: `Move the relative environmental condition from low to high. The illustrative, species-specific tolerance curve and its limits stay fixed while the selected point shows whether the species is abundant, stressed, or unable to persist.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage(
                  {
                    id: `learningBlock.ecologicalToleranceCurve.controls.relativeFactor`,
                    defaultMessage: `Relative {factor}`,
                  },
                  { factor: A(i, o.environmental_factor) },
                ),
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.condition,
                ...f(i),
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.ecologicalToleranceCurve.controls.condition`,
                    defaultMessage: `Relative {factor} condition from low to high`,
                  },
                  { factor: A(i, o.environmental_factor) },
                ),
                onChange: (e) =>
                  n(
                    {
                      environmental_factor: o.environmental_factor,
                      condition: e,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = A(n, i.environmental_factor),
          s = n.formatNumber(i.relativeAbundance, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          c = n.formatMessage({
            id: `learningBlock.ecologicalToleranceCurve.chart.optimum`,
            defaultMessage: `Optimum`,
          }),
          l = n.formatMessage({
            id: `learningBlock.ecologicalToleranceCurve.chart.stress`,
            defaultMessage: `Stress`,
          }),
          u = n.formatMessage({
            id: `learningBlock.ecologicalToleranceCurve.chart.intolerance`,
            defaultMessage: `None`,
          });
        return (0, w.jsx)(g, {
          ...v(t),
          wideLayoutWidth: a ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 1.2 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: M(i.zone),
          series: [
            {
              id: `tolerance-curve`,
              kind: `polyline`,
              points: x,
              stroke: T,
              strokeWidth: a ? 3.5 : 3,
            },
          ],
          segments: [
            ...(a
              ? []
              : [
                  { start: 0, end: S.lowerLimit, label: u },
                  { start: S.lowerLimit, end: S.lowerOptimum, label: l },
                  { start: S.lowerOptimum, end: S.upperOptimum, label: c },
                  { start: S.upperOptimum, end: S.upperLimit, label: l },
                  { start: S.upperLimit, end: 100, label: u },
                ].map(({ start: e, end: t, label: n }) => {
                  let r = n === c ? 1.14 : n === l ? 1.02 : 0.88;
                  return {
                    from: { x: e, y: r },
                    to: { x: t, y: r },
                    kind: `guide`,
                    label: n,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 4,
                    stroke: `transparent`,
                    strokeWidth: 0,
                  };
                })),
            ...[S.lowerLimit, S.lowerOptimum, S.upperOptimum, S.upperLimit].map(
              (e) => ({
                from: { x: e, y: 0 },
                to: { x: e, y: 1.2 },
                kind: `guide`,
                stroke: k,
                strokeWidth: a ? 1.8 : 2.25,
                strokeDasharray: `4 4`,
              }),
            ),
            {
              from: { x: i.condition, y: 0 },
              to: { x: i.condition, y: Math.max(i.relativeAbundance, 0.05) },
              kind: `guide`,
              stroke: E,
              strokeWidth: a ? 1.8 : 1.9,
            },
          ],
          points: [
            {
              x: i.condition,
              y: i.relativeAbundance,
              active: !0,
              style: `dot`,
              appearance: {
                fill: E,
                stroke: k,
                strokeWidth: a ? 1.7 : 2,
                radius: 6,
              },
            },
          ],
          xAxisLabel: a
            ? void 0
            : n.formatMessage(
                {
                  id: `learningBlock.ecologicalToleranceCurve.chart.xAxis`,
                  defaultMessage: `Relative {factor}`,
                },
                { factor: o },
              ),
          xAxisLabelStyle: `foreground_text`,
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ecologicalToleranceCurve.chart.yAxis`,
                defaultMessage: `Abundance`,
              }),
          yAxisLabelStyle: `foreground_text`,
          showCoordinateTooltip: !1,
          formatCoordinateValue: () => ``,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.ecologicalToleranceCurve.visualization`,
              defaultMessage: `Illustrative ecological tolerance curve for relative {factor}. The selected condition is in the {zone}, with relative abundance {abundance}. The lower and upper tolerance limits bound the two stress zones and the central optimum range; beyond either limit the species cannot persist.`,
            },
            { factor: o, zone: j(n, i.zone), abundance: s },
          ),
        });
      }));
  }))();
}
I();
export {
  N as EcologicalToleranceCurveCaption,
  P as EcologicalToleranceCurveControls,
  F as EcologicalToleranceCurveVisualization,
};
//# sourceMappingURL=visualization-991c751f17cc.js.map
