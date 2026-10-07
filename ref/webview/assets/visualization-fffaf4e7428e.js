import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as _, i as v, n as y, r as b } from "./model-ceec6b52318c.js";
var x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (t(),
      i(),
      c(),
      d(),
      p(),
      h(),
      v(),
      (x = r()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-companion)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--learning-block-accent)`),
      (E = l([
        { value: 12, label: `12` },
        { value: 30, label: `30` },
        { value: 100, label: `100` },
      ])),
      (D = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })),
      (O = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (k = (e, t) =>
        e.formatNumber(Number.parseInt(t, 10) / 100, {
          style: `percent`,
          maximumFractionDigits: 0,
        })),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = b(e),
          a = t === `thumbnail`,
          o = k(r, i.confidenceLevel),
          s = [...i.predictionUpper, ...i.predictionLower.slice().reverse()],
          c = [...i.confidenceUpper, ...i.confidenceLower.slice().reverse()],
          l = a
            ? i.observed.filter(
                (e, t) =>
                  t % Math.max(1, Math.ceil(i.observed.length / 14)) === 0,
              )
            : i.observed;
        return (0, x.jsx)(`div`, {
          "data-learning-block-wide-width": `45rem`,
          className: `text-token-text-primary w-full`,
          children: (0, x.jsx)(m, {
            ...g(t),
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: y,
              paddingUnits: 0,
              equalScale: !1,
            },
            xAxisLabel: r.formatMessage({
              id: `learningBlock.confidenceVsPredictionBands.xAxis`,
              defaultMessage: `Predictor x`,
            }),
            yAxisLabel: r.formatMessage({
              id: `learningBlock.confidenceVsPredictionBands.yAxis`,
              defaultMessage: `Response y`,
            }),
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) =>
              r.formatNumber(e, { maximumFractionDigits: 0 }),
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.confidenceVsPredictionBands.plotAria`,
                defaultMessage: `Regression plot at x equals {x}, with {count} observed responses. The {level} confidence interval for the mean is {meanLow} to {meanHigh}; the wider {level} prediction interval for one new response is {predictionLow} to {predictionHigh}. Both are centered on the fitted response {mean}.`,
              },
              {
                x: D(r, i.selectedX),
                count: i.sampleSize,
                level: o,
                meanLow: O(r, i.fittedAtX - i.confidenceHalfWidth),
                meanHigh: O(r, i.fittedAtX + i.confidenceHalfWidth),
                predictionLow: O(r, i.fittedAtX - i.predictionHalfWidth),
                predictionHigh: O(r, i.fittedAtX + i.predictionHalfWidth),
                mean: O(r, i.fittedAtX),
              },
            ),
            polygons: [
              {
                kind: `highlight`,
                points: s,
                fill: C,
                opacity: a ? 0.24 : 0.16,
              },
              {
                kind: `highlight`,
                points: c,
                fill: w,
                opacity: a ? 0.3 : 0.24,
              },
            ],
            series: [
              {
                id: `prediction-upper`,
                kind: `polyline`,
                points: i.predictionUpper,
                stroke: C,
                strokeWidth: a ? 2.4 : 2.1,
                strokeDasharray: `5 4`,
              },
              {
                id: `prediction-lower`,
                kind: `polyline`,
                points: i.predictionLower,
                stroke: C,
                strokeWidth: a ? 2.4 : 2.1,
                strokeDasharray: `5 4`,
              },
              {
                id: `confidence-upper`,
                kind: `polyline`,
                points: i.confidenceUpper,
                stroke: w,
                strokeWidth: 2.2,
              },
              {
                id: `confidence-lower`,
                kind: `polyline`,
                points: i.confidenceLower,
                stroke: w,
                strokeWidth: 2.2,
              },
              {
                id: `fitted-line`,
                kind: `line-segment`,
                from: i.fitted[0],
                to: i.fitted[1],
                stroke: S,
                strokeWidth: a ? 2.2 : 2.3,
              },
              {
                id: `selected-prediction-interval`,
                kind: `line-segment`,
                from: {
                  x: i.selectedX,
                  y: i.fittedAtX - i.predictionHalfWidth,
                },
                to: { x: i.selectedX, y: i.fittedAtX + i.predictionHalfWidth },
                stroke: C,
                strokeWidth: a ? 2.2 : 3,
                strokeDasharray: `5 3`,
              },
              {
                id: `selected-confidence-interval`,
                kind: `line-segment`,
                from: {
                  x: i.selectedX,
                  y: i.fittedAtX - i.confidenceHalfWidth,
                },
                to: { x: i.selectedX, y: i.fittedAtX + i.confidenceHalfWidth },
                stroke: w,
                strokeWidth: a ? 2.4 : 4,
              },
              {
                id: `observations`,
                kind: `point-collection`,
                points: l,
                fill: S,
                opacity: a ? 0.9 : 0.82,
                radius: a ? 2.7 : i.sampleSize === 100 ? 2.35 : 2.7,
              },
            ],
            points: [
              {
                x: i.selectedX,
                y: i.fittedAtX,
                style: `dot`,
                appearance: {
                  fill: S,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: a ? 1 : 1.4,
                  radius: a ? 3 : 4,
                },
              },
              {
                ...i.newResponse,
                style: `dot`,
                appearance: {
                  fill: `var(--bg-primary)`,
                  stroke: T,
                  strokeWidth: a ? 1.6 : 2.2,
                  radius: a ? 3.4 : 5,
                },
              },
            ],
            legend: a
              ? void 0
              : [
                  {
                    label: r.formatMessage({
                      id: `learningBlock.confidenceVsPredictionBands.legend.mean`,
                      defaultMessage: `Mean confidence`,
                    }),
                    stroke: w,
                    strokeWidth: 2.2,
                  },
                  {
                    label: r.formatMessage({
                      id: `learningBlock.confidenceVsPredictionBands.legend.prediction`,
                      defaultMessage: `New prediction`,
                    }),
                    stroke: C,
                    strokeWidth: 2.1,
                    strokeDasharray: `5 4`,
                  },
                ],
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = n(),
          i = _(e);
        return (0, x.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.confidenceVsPredictionBands.controlsHelp`,
            defaultMessage: `Move the predictor through the observed range and choose the number of comparable observations to compare mean-response and new-response uncertainty.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              u(
                `selectedX`,
                { variable: `x`, min: 0, max: 10, step: 0.1 },
                i,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.confidenceVsPredictionBands.xControl`,
                    defaultMessage: `Selected predictor value`,
                  }),
                },
              ),
              u(
                `sampleSize`,
                { variable: `n`, min: 12, max: 100, step: 1 },
                i,
                t,
                {
                  options: E,
                  mapValue: (e) => e,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.confidenceVsPredictionBands.nControl`,
                    defaultMessage: `Number of comparable observations`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = n(),
          r = b(e),
          i = k(t, r.confidenceLevel),
          o =
            Math.abs(r.selectedX - 5) >= 3.5
              ? t.formatMessage({
                  id: `learningBlock.confidenceVsPredictionBands.edgeCue`,
                  defaultMessage: `mean uncertainty grows toward an edge; residual scatter persists`,
                })
              : t.formatMessage({
                  id: `learningBlock.confidenceVsPredictionBands.centerCue`,
                  defaultMessage: `mean is most precise near the center; residual scatter persists`,
                });
        return (0, x.jsx)(s, {
          children: (0, x.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.confidenceVsPredictionBands.caption`,
                defaultMessage: `{level} at x = {x}: mean {mean} ±{meanWidth}; new ±{predictionWidth} — {cue}`,
              },
              {
                x: D(t, r.selectedX),
                mean: O(t, r.fittedAtX),
                level: i,
                meanWidth: O(t, r.confidenceHalfWidth),
                predictionWidth: O(t, r.predictionHalfWidth),
                cue: o,
              },
            ),
          }),
        });
      }));
  }))();
}
N();
export {
  M as ConfidenceVsPredictionBandsCaption,
  j as ConfidenceVsPredictionBandsControls,
  A as ConfidenceVsPredictionBandsVisualization,
};
//# sourceMappingURL=visualization-fffaf4e7428e.js.map
