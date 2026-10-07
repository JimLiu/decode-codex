import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { a as l, i as u } from "./format-number-input-b026fe0339b2.js";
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
  r as E,
  s as D,
  t as O,
} from "./model-253b6086c636.js";
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (n(),
      a(),
      d(),
      m(),
      b(),
      u(),
      g(),
      v(),
      T(),
      (k = i()),
      (A = 0.4),
      (j = O.max + 1),
      (M = `var(--learning-block-accent)`),
      (N = `color-mix(in srgb, var(--learning-block-color-primary) 38%, transparent)`),
      (P = `var(--learning-block-color-primary)`),
      (F = {
        fill: `var(--learning-block-accent)`,
        stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        strokeWidth: 1.25,
        radius: 3.5,
      }),
      (I = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 12, useGrouping: !1 })),
      (L = (e, t) => {
        let n = S(t),
          r = e.formatNumber(n.value, {
            style: `percent`,
            maximumFractionDigits: n.maximumFractionDigits,
          });
        return {
          relation: n.relation,
          value: r,
          text: n.relation === `=` ? r : `${n.relation}${r}`,
        };
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = D(e),
          o = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.poissonDistribution.exactlyOption`,
                defaultMessage: `Exactly k`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.poissonDistribution.atMostOption`,
                defaultMessage: `At most k`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.poissonDistribution.atLeastOption`,
                defaultMessage: `At least k`,
              }),
            },
          ]);
        return (0, k.jsx)(s, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.poissonDistribution.controlsDescription`,
            defaultMessage: `Change the expected number of events in the fixed interval, select a whole-number count, and compare exact, inclusive at-most, or inclusive at-least probabilities.`,
          }),
          children: (0, k.jsx)(h, {
            inputs: [
              p(`lambda`, w, a, n, {
                variable: `\\lambda`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.poissonDistribution.lambdaControl`,
                  defaultMessage: `Expected events in the interval`,
                }),
                ariaValueText: I(i, a.lambda),
                formatValueForInput: (e) => I(i, e),
                parseInputValue: (e) => l(i, e),
              }),
              p(`count`, O, a, n, {
                variable: `k`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.poissonDistribution.countControl`,
                  defaultMessage: `Event count of interest`,
                }),
                ariaValueText: i.formatNumber(a.count),
                formatValueForInput: (e) =>
                  i.formatNumber(e, { maximumFractionDigits: 0 }),
                parseInputValue: (e) => l(i, e),
              }),
              p(`question`, E, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.poissonDistribution.questionControl`,
                  defaultMessage: `Question`,
                }),
                variableFormat: `text`,
                options: o,
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = L(n, i.selectedProbability),
          s =
            i.question === 0
              ? `P(X=${i.count})`
              : i.question === 1
                ? `P(X\\le ${i.count})`
                : i.count === 0
                  ? `P(X\\ge 0)`
                  : `P(X\\ge ${i.count})=1-P(X\\le ${i.count - 1})`;
        return (0, k.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(o, {
              format: `katex`,
              content: `${s}${a.relation}${x(a.value)}`,
            }),
            (0, k.jsx)(o, {
              content: (0, k.jsx)(t, {
                id: `learningBlock.poissonDistribution.caption`,
                defaultMessage: `Expected count (mean) = variance = {lambda} in this interval`,
                values: { lambda: I(n, i.lambda) },
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = i.modeCounts[0] ?? 0,
          s = i.modeCounts[1],
          c = i.outcomes[o]?.probability ?? 0,
          l = Math.max(12, Math.ceil((c * 125) / 5) * 5),
          u = Math.min(
            j,
            Math.max(
              10,
              i.count + 2,
              Math.ceil(i.lambda + 4 * Math.sqrt(i.lambda)),
            ),
          ),
          d = L(n, c).text,
          f =
            s === void 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.poissonDistribution.singleMode`,
                    defaultMessage: `Mode: k = {count}`,
                  },
                  { count: o },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.poissonDistribution.tiedMode`,
                    defaultMessage: `Modes: k = {first}, {second}`,
                  },
                  { first: o, second: s },
                ),
          p =
            s === void 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.poissonDistribution.singleModeSummary`,
                    defaultMessage: `The most likely count is {count} events at {probability}`,
                  },
                  { count: o, probability: d },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.poissonDistribution.tiedModeSummary`,
                    defaultMessage: `The most likely counts are {first} and {second} events at {probability} each`,
                  },
                  { first: o, second: s, probability: d },
                ),
          m = i.outcomes.map((e) => ({
            points: [
              { x: e.count - A, y: 0 },
              { x: e.count + A, y: 0 },
              { x: e.count + A, y: e.probabilityPercent },
              { x: e.count - A, y: e.probabilityPercent },
            ],
            fill: e.included ? M : e.isMode ? P : N,
            opacity: e.included || e.isMode ? 0.9 : 1,
          }));
        m.push({
          points: [
            { x: j - A, y: 0 },
            { x: j + A, y: 0 },
            { x: j + A, y: i.tailProbability * 100 },
            { x: j - A, y: i.tailProbability * 100 },
          ],
          fill: i.question === 2 ? M : N,
          opacity: i.question === 2 ? 0.9 : 1,
        });
        let h = [{ x: i.count, y: 0, appearance: F }],
          g = i.question === 1 ? 0 : i.count,
          v = i.question === 2 ? u : i.count,
          b = [
            {
              kind: `line-segment`,
              from: { x: g - A, y: 0 },
              to: { x: v + A, y: 0 },
              stroke: M,
              strokeWidth: a ? 2 : 2.5,
            },
          ],
          x =
            i.question === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.poissonDistribution.exactlySummary`,
                    defaultMessage: `exactly {count}`,
                  },
                  { count: i.count },
                )
              : i.question === 1
                ? n.formatMessage(
                    {
                      id: `learningBlock.poissonDistribution.atMostSummary`,
                      defaultMessage: `at most {count}`,
                    },
                    { count: i.count },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.poissonDistribution.atLeastSummary`,
                      defaultMessage: `at least {count}`,
                    },
                    { count: i.count },
                  ),
          S = n.formatMessage(
            {
              id: `learningBlock.poissonDistribution.visualizationSummary`,
              defaultMessage: `Poisson probability bars for an expected {lambda} events in one fixed interval. The highlighted probability for {question} events is {probability}. {modeLabel}.`,
            },
            {
              lambda: I(n, i.lambda),
              question: x,
              probability: L(n, i.selectedProbability).text,
              modeLabel: p,
            },
          ),
          w = Math.sqrt(i.lambda),
          T = Math.max(0, Math.floor(i.lambda - 3 * w)),
          E = Math.min(j, Math.ceil(i.lambda + 3.5 * w)),
          D = Math.min(T, g) - 0.65,
          O = Math.max(E, v) + 0.65;
        return (0, k.jsx)(_, {
          ...y(t),
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: a ? D : -0.65,
              xMax: a ? O : u + 0.65,
              yMin: 0,
              yMax: a ? Math.max(c * 125, 1) : l,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          series: b,
          polygons: m,
          points: h,
          annotations: a
            ? []
            : [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  offsetPx: 34,
                  label: f,
                  labelStyle: `foreground_text`,
                },
                ...(u >= j
                  ? [
                      {
                        kind: `horizontalLineWithLabel`,
                        y: l * 0.08,
                        line: `none`,
                        label: n.formatMessage({
                          id: `learningBlock.poissonDistribution.tailLabel`,
                          defaultMessage: `41+ tail`,
                        }),
                        labelStyle: `foreground_text`,
                        offsetPx: 0,
                      },
                    ]
                  : []),
              ],
          ariaLabel: S,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.poissonDistribution.xAxis`,
                defaultMessage: `Event count k`,
              }),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.poissonDistribution.yAxis`,
                defaultMessage: `Probability (%)`,
              }),
        });
      }));
  }))();
}
V();
export {
  z as PoissonDistributionCaption,
  R as PoissonDistributionControls,
  B as PoissonDistributionVisualization,
};
//# sourceMappingURL=visualization-8c442151583b.js.map
