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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { n as x, t as S } from "./model-47d542dd6d67.js";
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (s(),
      r(),
      y(),
      c(),
      f(),
      m(),
      g(),
      x(),
      (C = a()),
      (w = t({
        clustered: {
          id: `learningBlock.dotPlot.clusteredOption`,
          defaultMessage: `Clustered`,
        },
        clusteredAria: {
          id: `learningBlock.dotPlot.clusteredOptionAria`,
          defaultMessage: `Clustered data set`,
        },
        spreadOut: {
          id: `learningBlock.dotPlot.spreadOutOption`,
          defaultMessage: `Spread out`,
        },
        spreadOutAria: {
          id: `learningBlock.dotPlot.spreadOutOptionAria`,
          defaultMessage: `Spread-out data set`,
        },
        gapAndUnusual: {
          id: `learningBlock.dotPlot.gapAndUnusualOption`,
          defaultMessage: `Gap + unusual`,
        },
        gapAndUnusualAria: {
          id: `learningBlock.dotPlot.gapAndUnusualOptionAria`,
          defaultMessage: `Data set with a gap and possible unusual value`,
        },
        frequencyEntry: {
          id: `learningBlock.dotPlot.frequencyEntry`,
          defaultMessage: `{value, plural, one {# minute} other {# minutes}}: {frequency, plural, one {# dot} other {# dots}}`,
        },
      })),
      (T = [`clustered`, `spread-out`, `gap-and-unusual-value`]),
      (E = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          s = T.indexOf(a.example),
          c = a.revealed === a.total,
          l = p([
            {
              value: 0,
              label: r.formatMessage(w.clustered),
              ariaLabel: r.formatMessage(w.clusteredAria),
            },
            {
              value: 1,
              label: r.formatMessage(w.spreadOut),
              ariaLabel: r.formatMessage(w.spreadOutAria),
            },
            {
              value: 2,
              label: r.formatMessage(w.gapAndUnusual),
              ariaLabel: r.formatMessage(w.gapAndUnusualAria),
            },
          ]);
        return (0, C.jsxs)(u, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.dotPlot.controlsDescription`,
            defaultMessage: `Choose a data set, then add observations one at a time. Each new dot is placed at its value on the same number line.`,
          }),
          children: [
            (0, C.jsx)(h, {
              inputs: [
                {
                  min: 0,
                  max: l.length - 1,
                  step: 1,
                  value: s,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.dotPlot.exampleControl`,
                    defaultMessage: `Data set`,
                  }),
                  options: l,
                  onChange: (e) =>
                    t(
                      { example: T[Math.round(e)] ?? a.example, revealed: 10 },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, C.jsx)(v, {
              children: (0, C.jsx)(b, {
                disabled: c,
                "aria-label": r.formatMessage(
                  {
                    id: `learningBlock.dotPlot.addObservationAria`,
                    defaultMessage: `Add the next observation. {shown} of {total, plural, one {# observation} other {# observations}} are shown.`,
                  },
                  { shown: a.revealed, total: a.total },
                ),
                onClick: () =>
                  t((e) => {
                    let t = S(e);
                    return {
                      ...e,
                      revealed: Math.min(t.total, t.revealed + 1),
                    };
                  }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: c
                  ? (0, C.jsx)(n, {
                      id: `learningBlock.dotPlot.allShown`,
                      defaultMessage: `All shown`,
                    })
                  : (0, C.jsx)(n, {
                      id: `learningBlock.dotPlot.addObservation`,
                      defaultMessage: `Add next observation`,
                    }),
              }),
            }),
          ],
        });
      }),
      (D = ({ values: e }) => {
        "use forget";
        let t = S(e);
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            children: (0, C.jsx)(n, {
              id: `learningBlock.dotPlot.caption`,
              defaultMessage: `{intervalMin}–{intervalMax} min: {intervalCount} · latest {latest} min: {frequency, plural, one {# dot} other {# dots}}`,
              values: {
                intervalMin: 4,
                intervalMax: 8,
                intervalCount: t.intervalCount,
                latest: t.latestValue,
                frequency: t.latestFrequency,
              },
            }),
          }),
        });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          o = t === `thumbnail`,
          s = a.frequencies.flatMap((e, t) =>
            e > 0
              ? [
                  r.formatMessage(w.frequencyEntry, {
                    value: 0 + t,
                    frequency: e,
                  }),
                ]
              : [],
          ),
          c = r.formatList(s, { type: `conjunction` }),
          l = r.formatMessage(
            {
              id: `learningBlock.dotPlot.visualizationDescription`,
              defaultMessage: `Dot plot of minutes to walk to school, from {scaleMin} to {scaleMax, plural, one {# minute} other {# minutes}}. {shown, plural, one {# observation} other {# observations}} are shown, ranging from {minimum} to {maximum, plural, one {# minute} other {# minutes}}. Frequencies by value are {frequencies}.`,
            },
            {
              scaleMin: 0,
              scaleMax: 12,
              shown: a.revealed,
              minimum: a.minimum,
              maximum: a.maximum,
              frequencies: c,
            },
          );
        return (0, C.jsxs)(`div`, {
          className: `text-token-text-primary flex w-full flex-col`,
          children: [
            o
              ? null
              : (0, C.jsx)(`div`, {
                  className: `text-token-text-secondary flex min-h-7 items-center text-center text-xs`,
                  children: (0, C.jsx)(n, {
                    id: `learningBlock.dotPlot.countLabel`,
                    defaultMessage: `{shown} of {total, plural, one {# observation} other {# observations}} shown`,
                    values: { shown: a.revealed, total: a.total },
                  }),
                }),
            (0, C.jsx)(_, {
              ariaLabel: l,
              presentationMode: t,
              showCoordinateTooltip: !1,
              viewport: {
                mode: `bounds`,
                equalScale: !1,
                paddingUnits: 0,
                bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 6.5 },
              },
              xAxisLabel: o
                ? void 0
                : r.formatMessage(
                    {
                      id: `learningBlock.dotPlot.axisLabel`,
                      defaultMessage: `Minutes to walk to school ({scaleMin}–{scaleMax})`,
                    },
                    { scaleMin: 0, scaleMax: 12 },
                  ),
              series: [
                {
                  id: `observations`,
                  kind: `point-collection`,
                  points: a.points
                    .filter(({ observation: e }) => o || e !== a.revealed - 1)
                    .map(({ value: e, lane: t }) => ({ x: e, y: t + 1 })),
                  fill: `var(--learning-block-color-primary)`,
                  stroke: `var(--learning-block-color-primary)`,
                  radius: o ? 4.5 : 8,
                },
                ...(o
                  ? []
                  : [
                      {
                        id: `latest-observation`,
                        kind: `point-collection`,
                        points: a.points
                          .filter(({ observation: e }) => e === a.revealed - 1)
                          .map(({ value: e, lane: t }) => ({ x: e, y: t + 1 })),
                        fill: `var(--learning-block-accent)`,
                        stroke: `var(--text-primary)`,
                        strokeWidth: 1.5,
                        radius: 9,
                      },
                    ]),
              ],
            }),
          ],
        });
      }));
  }))();
}
k();
export { D as DotPlotCaption, E as DotPlotControls, O as DotPlotVisualization };
//# sourceMappingURL=visualization-7eaa51a4e6ea.js.map
