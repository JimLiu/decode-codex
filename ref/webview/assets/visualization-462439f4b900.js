import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import {
  i as l,
  o as u,
  r as d,
  t as f,
} from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, r as x, t as S } from "./model-109cdc0236e6.js";
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (n(),
      a(),
      m(),
      v(),
      l(),
      g(),
      x(),
      (C = i()),
      (w = [
        { x: -7.6, y: 4.55 },
        { x: -7.2, y: 2.75 },
        { x: -6.7, y: 3.05 },
        { x: -6.2, y: 4.1 },
        { x: -5.8, y: 2.05 },
        { x: -5.3, y: 3.45 },
        { x: -4.9, y: 1.55 },
        { x: -4.5, y: 2.65 },
        { x: -4.1, y: 1.75 },
        { x: -3.8, y: 2.85 },
        { x: -3.5, y: 0.95 },
        { x: -3.2, y: 1.85 },
        { x: -2.9, y: 2.35 },
        { x: -2.6, y: 0.65 },
        { x: -2.4, y: 1.45 },
        { x: -2.1, y: 0.15 },
        { x: -1.9, y: 1.95 },
        { x: -1.7, y: 0.75 },
        { x: -1.4, y: 1.25 },
        { x: -1.2, y: -0.35 },
        { x: -0.9, y: 0.85 },
        { x: -0.7, y: 0.05 },
        { x: -0.5, y: 1.05 },
        { x: -0.2, y: -0.65 },
        { x: 0.1, y: 0.45 },
        { x: 0.3, y: -0.85 },
        { x: 0.5, y: 0.2 },
        { x: 0.8, y: -1.3 },
        { x: 1.1, y: -0.15 },
        { x: 1.4, y: -1.45 },
        { x: 1.7, y: -0.55 },
        { x: 2.1, y: -1.95 },
        { x: 2.5, y: -0.65 },
        { x: 2.9, y: -2.25 },
        { x: 3.3, y: -1.05 },
        { x: 3.8, y: -2.75 },
        { x: 4.3, y: -1.65 },
        { x: 4.8, y: -3.25 },
        { x: 5.4, y: -2.15 },
        { x: 6, y: -3.75 },
        { x: 6.7, y: -2.8 },
        { x: 7.4, y: -4.25 },
      ]),
      (T = (e, t, n, r = !1) =>
        f(e, Object.is(t, -0) ? 0 : t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: n,
          useGrouping: !1,
          ...(r ? { signDisplay: `exceptZero` } : {}),
        })),
      (E = ({ values: e }) => {
        let n = r(),
          i = b(e),
          a = String.raw`${y(T(n, i.unemploymentGap, 2))}\ \mathrm{pp}=-0.5\times(${y(T(n, i.outputGap, 1))}\%)`;
        return (0, C.jsxs)(c, {
          children: [
            (0, C.jsx)(o, { format: `katex`, children: a }),
            (0, C.jsx)(o, {
              children: (0, C.jsx)(t, {
                id: `learningBlock.okunsLawV5.currentState`,
                defaultMessage: `Output {actualOutput} vs potential {potentialOutput}; unemployment {actualUnemployment}% vs natural {naturalRate}% — an empirical estimate`,
                values: {
                  actualOutput: T(n, i.actualOutput, 1),
                  potentialOutput: f(n, 100, {
                    maximumFractionDigits: 0,
                    useGrouping: !1,
                  }),
                  actualUnemployment: T(n, i.actualUnemployment, 2),
                  naturalRate: T(n, 5, 1),
                },
              }),
            }),
          ],
        });
      }),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          a = b(e);
        return (0, C.jsx)(s, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.okunsLawV5.controlsDescription`,
            defaultMessage: `Adjust the output gap to compare output below potential, at potential, and above potential. The highlighted estimate and unemployment gap move in the opposite direction.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              p(`outputGap`, S, e, n, {
                value: a.outputGap,
                variable: i.formatMessage({
                  id: `learningBlock.okunsLawV5.outputGapControl`,
                  defaultMessage: `Output gap`,
                }),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.okunsLawV5.outputGapAriaLabel`,
                  defaultMessage: `Output gap relative to potential output`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.okunsLawV5.outputGapAriaValue`,
                    defaultMessage: `{outputGapCount, plural, one {{outputGap} percent} other {{outputGap} percent}} output gap; estimated unemployment gap {unemploymentGapCount, plural, one {{unemploymentGap} percentage point} other {{unemploymentGap} percentage points}}`,
                  },
                  {
                    outputGapCount: u(a.outputGap, {
                      maximumFractionDigits: 1,
                    }),
                    unemploymentGapCount: u(a.unemploymentGap, {
                      maximumFractionDigits: 2,
                    }),
                    outputGap: T(i, a.outputGap, 1, !0),
                    unemploymentGap: T(i, a.unemploymentGap, 2, !0),
                  },
                ),
                ...d(i),
              }),
            ],
          }),
        });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = [
            {
              id: `okun-observations`,
              kind: `point-collection`,
              points: w,
              radius: a ? 3.5 : 3.4,
              fill: `color-mix(in srgb, var(--learning-block-color-primary) 66%, transparent)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            },
            {
              id: `okun-fit`,
              kind: `line-segment`,
              from: { x: S.min, y: -0.5 * S.min },
              to: { x: S.max, y: -0.5 * S.max },
              stroke: `var(--learning-block-color-companion)`,
            },
            {
              id: `okun-output-guide`,
              kind: `line-segment`,
              from: { x: i.outputGap, y: 0 },
              to: { x: i.outputGap, y: i.unemploymentGap },
              stroke: `var(--learning-block-accent)`,
              variant: `guide`,
            },
            {
              id: `okun-unemployment-guide`,
              kind: `line-segment`,
              from: { x: 0, y: i.unemploymentGap },
              to: { x: i.outputGap, y: i.unemploymentGap },
              stroke: `var(--learning-block-accent)`,
              variant: `guide`,
            },
            {
              id: `okun-estimate`,
              kind: `point-collection`,
              points: [{ x: i.outputGap, y: i.unemploymentGap }],
              radius: a ? 5.2 : 6,
              fill: `var(--learning-block-accent)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            },
          ];
        return (0, C.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -10.8, xMax: 10.8, yMin: -5.8, yMax: 5.8 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: o,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.okunsLawV5.outputGapAxis`,
            defaultMessage: `Output gap (%)`,
          }),
          xAxisLabelPlacement: `frame`,
          yAxisLabel: n.formatMessage({
            id: `learningBlock.okunsLawV5.unemploymentGapAxis`,
            defaultMessage: `Unemployment gap (pp)`,
          }),
          yAxisLabelAxisPosition: `middle`,
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.okunsLawV5.visualizationDescription`,
              defaultMessage: `Okun's law scatterplot with dispersed observations around a downward-sloping empirical fit. The highlighted estimate is at an output gap of {outputGapCount, plural, one {{outputGap} percent} other {{outputGap} percent}} and an unemployment gap of {unemploymentGapCount, plural, one {{unemploymentGap} percentage point} other {{unemploymentGap} percentage points}}; actual unemployment is {actualUnemploymentCount, plural, one {{actualUnemployment} percent} other {{actualUnemployment} percent}} compared with a {naturalRate} percent natural rate.`,
            },
            {
              outputGapCount: u(i.outputGap, { maximumFractionDigits: 1 }),
              unemploymentGapCount: u(i.unemploymentGap, {
                maximumFractionDigits: 2,
              }),
              actualUnemploymentCount: u(i.actualUnemployment, {
                maximumFractionDigits: 2,
              }),
              outputGap: T(n, i.outputGap, 1, !0),
              unemploymentGap: T(n, i.unemploymentGap, 2, !0),
              actualUnemployment: T(n, i.actualUnemployment, 2),
              naturalRate: T(n, 5, 1),
            },
          ),
        });
      }));
  }))();
}
k();
export {
  E as OkunsLawCaption,
  D as OkunsLawControls,
  O as OkunsLawVisualization,
};
//# sourceMappingURL=visualization-462439f4b900.js.map
