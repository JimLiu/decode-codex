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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  n as g,
  t as _,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = [
      {
        occurrences: [
          { time: 2, events: 1, censored: 0 },
          { time: 4, events: 2, censored: 0 },
          { time: 6, events: 2, censored: 0 },
          { time: 8, events: 2, censored: 0 },
          { time: 10, events: 1, censored: 0 },
        ],
        checkpoints: [0, 1, 2, 3, 4, 6, 8, 9, 10],
      },
      {
        occurrences: [
          { time: 1, events: 0, censored: 3 },
          { time: 2, events: 1, censored: 0 },
          { time: 3, events: 0, censored: 2 },
          { time: 4, events: 1, censored: 0 },
          { time: 6, events: 1, censored: 0 },
          { time: 8, events: 0, censored: 1 },
          { time: 10, events: 0, censored: 1 },
        ],
        checkpoints: [0, 1, 2, 3, 4, 5, 6, 8, 10],
      },
      {
        occurrences: [
          { time: 1, events: 0, censored: 2 },
          { time: 2, events: 1, censored: 0 },
          { time: 3, events: 0, censored: 3 },
          { time: 4, events: 1, censored: 0 },
          { time: 6, events: 0, censored: 2 },
          { time: 8, events: 1, censored: 0 },
          { time: 10, events: 1, censored: 0 },
        ],
        checkpoints: [0, 1, 2, 3, 4, 6, 7, 8, 10],
      },
    ]),
      (y = (e, t, n) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (b = (e) => {
        let t = y(e.patternIndex, 0, v.length - 1),
          n = v[t],
          r =
            e.endpoint === `death` || e.endpoint === `device failure`
              ? e.endpoint
              : `relapse`,
          i =
            e.time_unit === `days` || e.time_unit === `years`
              ? e.time_unit
              : `months`,
          a = 12,
          o = 1,
          s = n.occurrences.map((e) => {
            let t = o;
            e.events > 0 && (o *= (a - e.events) / a);
            let n = {
              time: e.time,
              kind: e.events > 0 ? `event` : `censor`,
              atRisk: a,
              events: e.events,
              censored: e.censored,
              survivalBefore: t,
              survival: o,
            };
            return ((a -= e.events + e.censored), n);
          }),
          c = n.checkpoints.map((e) => {
            if (e === 0)
              return {
                time: e,
                kind: `start`,
                atRisk: 12,
                events: 0,
                censored: 0,
                survivalBefore: 1,
                survival: 1,
              };
            let t = s.find((t) => t.time === e);
            if (t) return t;
            let r = s.filter((t) => t.time < e).at(-1);
            return {
              time: e,
              kind: `between`,
              atRisk:
                12 -
                n.occurrences
                  .filter((t) => t.time < e)
                  .reduce((e, t) => e + t.events + t.censored, 0),
              events: 0,
              censored: 0,
              survivalBefore: r?.survival ?? 1,
              survival: r?.survival ?? 1,
            };
          }),
          l = y(e.stageIndex, 0, c.length - 1),
          u = c[l],
          d = [0, 2, 4, 6, 8, 10];
        return {
          endpoint: r,
          timeUnit: i,
          patternIndex: t,
          stageIndex: l,
          stages: c,
          selected: u,
          occurrenceStages: s,
          riskTimes: d,
          atRiskByTime: d.map(
            (e) =>
              12 -
              n.occurrences
                .filter((t) => t.time < e)
                .reduce((e, t) => e + t.events + t.censored, 0),
          ),
          median: s.find((e) => e.survival <= 0.5)?.time,
        };
      }));
  }))();
}
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      x(),
      (S = i()),
      (C = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (w = (e, t) =>
        t === `days`
          ? e.formatMessage({
              id: `learningBlock.kaplanMeier.unitDays`,
              defaultMessage: `days`,
            })
          : t === `years`
            ? e.formatMessage({
                id: `learningBlock.kaplanMeier.unitYears`,
                defaultMessage: `years`,
              })
            : e.formatMessage({
                id: `learningBlock.kaplanMeier.unitMonths`,
                defaultMessage: `months`,
              })),
      (T = (e, t) =>
        t === `death`
          ? e.formatMessage({
              id: `learningBlock.kaplanMeier.endpointDeath`,
              defaultMessage: `death`,
            })
          : t === `device failure`
            ? e.formatMessage({
                id: `learningBlock.kaplanMeier.endpointDeviceFailure`,
                defaultMessage: `device failure`,
              })
            : e.formatMessage({
                id: `learningBlock.kaplanMeier.endpointRelapse`,
                defaultMessage: `relapse`,
              })),
      (E = (e, t, n) =>
        t === `death`
          ? e.formatMessage(
              {
                id: `learningBlock.kaplanMeier.eventCountDeath`,
                defaultMessage: `{events, plural, one {# death} other {# deaths}}`,
              },
              { events: n },
            )
          : t === `device failure`
            ? e.formatMessage(
                {
                  id: `learningBlock.kaplanMeier.eventCountDeviceFailure`,
                  defaultMessage: `{events, plural, one {# device failure} other {# device failures}}`,
                },
                { events: n },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.kaplanMeier.eventCountRelapse`,
                  defaultMessage: `{events, plural, one {# relapse} other {# relapses}}`,
                },
                { events: n },
              )),
      (D = (e, t) =>
        t.kind === `event`
          ? e.formatMessage({
              id: `learningBlock.kaplanMeier.stageEvent`,
              defaultMessage: `event`,
            })
          : t.kind === `censor`
            ? e.formatMessage({
                id: `learningBlock.kaplanMeier.stageCensor`,
                defaultMessage: `right censoring`,
              })
            : t.kind === `start`
              ? e.formatMessage({
                  id: `learningBlock.kaplanMeier.stageStart`,
                  defaultMessage: `follow-up starts`,
                })
              : e.formatMessage({
                  id: `learningBlock.kaplanMeier.stageBetween`,
                  defaultMessage: `no event`,
                })),
      (O = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = b(e),
          {
            occurrenceStages: o,
            selected: s,
            median: c,
            timeUnit: l,
            endpoint: u,
          } = a,
          d = o.some((e) => e.censored > 0),
          f = n === `thumbnail`,
          p = w(i, l),
          m = T(i, u),
          h = o.filter((e) => e.time <= s.time),
          v = o.filter((e) => e.time > s.time),
          y = [{ x: 0, y: 1 }];
        (h.forEach((e) => {
          (y.push({ x: e.time, y: e.survivalBefore }),
            y.push({ x: e.time, y: e.survival }));
        }),
          y.push({ x: s.time, y: s.survival }));
        let x = [{ x: s.time, y: s.survival }];
        (v.forEach((e) => {
          (x.push({ x: e.time, y: e.survivalBefore }),
            x.push({ x: e.time, y: e.survival }));
        }),
          x.push({ x: 10, y: v.at(-1)?.survival ?? s.survival }));
        let E = [
          {
            kind: `polyline`,
            points: y,
            stroke: `var(--learning-block-color-primary)`,
            strokeWidth: f ? 4.5 : 3,
          },
        ];
        (v.length > 0 &&
          E.push({
            kind: `polyline`,
            points: x,
            stroke: `var(--learning-block-color-primary)`,
            strokeWidth: f ? 3.5 : 2.5,
            opacity: f ? 0.8 : 0.62,
            strokeDasharray: f ? `4 3` : `5 4`,
          }),
          o
            .filter((e) => e.censored > 0)
            .forEach((e) => {
              let t = e.time <= s.time;
              Array.from({ length: e.censored }, (n, r) => {
                let i = e.time + (r - (e.censored - 1) / 2) * 0.1;
                E.push({
                  kind: `line-segment`,
                  from: { x: i, y: e.survival - (f ? 0.075 : 0.045) },
                  to: { x: i, y: e.survival + (f ? 0.075 : 0.045) },
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeWidth: f ? 3.5 : t ? 2.5 : 2,
                  opacity: t ? 1 : 0.72,
                });
              });
            }),
          !f &&
            s.time > 0 &&
            E.push({
              kind: `line-segment`,
              from: { x: s.time, y: 0 },
              to: { x: s.time, y: s.survival },
              stroke: `var(--text-tertiary)`,
              strokeWidth: 1.5,
              opacity: 0.72,
              strokeDasharray: `3 4`,
            }),
          s.kind === `event` &&
            E.push({
              kind: `line-segment`,
              from: { x: s.time, y: s.survivalBefore },
              to: { x: s.time, y: s.survival },
              stroke: `var(--learning-block-accent)`,
              strokeWidth: f ? 4.5 : 4,
            }),
          !f &&
            c != null &&
            s.time >= c &&
            E.push({
              kind: `line-segment`,
              from: { x: c, y: 0 },
              to: { x: c, y: 0.5 },
              stroke: `var(--text-tertiary)`,
              strokeWidth: 1.5,
              strokeDasharray: `4 4`,
            }));
        let D =
            s.kind === `event`
              ? i.formatMessage(
                  {
                    id: `learningBlock.kaplanMeier.visualAriaEvent`,
                    defaultMessage: `{events, plural, one {# event} other {# events}} among {atRisk} at risk causes the highlighted drop; {remain} remain for later times.`,
                  },
                  {
                    events: s.events,
                    atRisk: s.atRisk,
                    remain: s.atRisk - s.events,
                  },
                )
              : s.kind === `censor`
                ? i.formatMessage(
                    {
                      id: `learningBlock.kaplanMeier.visualAriaCensor`,
                      defaultMessage: `{censored, plural, one {# right-censored observation leaves} other {# right-censored observations leave}} the risk set without a drop; {remain} remain for later times.`,
                    },
                    { censored: s.censored, remain: s.atRisk - s.censored },
                  )
                : i.formatMessage(
                    {
                      id: `learningBlock.kaplanMeier.visualAriaFlat`,
                      defaultMessage: `No event occurs at the selected time; {atRisk} are at risk.`,
                    },
                    { atRisk: s.atRisk },
                  ),
          O = i.formatMessage(
            {
              id: `learningBlock.kaplanMeier.visualAria`,
              defaultMessage: `Kaplan-Meier curve for {endpoint} at {time} {unit}: estimated event-free survival is {survival}. {detail}`,
            },
            {
              endpoint: m,
              time: i.formatNumber(s.time),
              unit: p,
              survival: C(i, s.survival),
              detail: D,
            },
          ),
          k =
            c == null && s.time === 10
              ? i.formatMessage({
                  id: `learningBlock.kaplanMeier.medianGuideNotReached`,
                  defaultMessage: `median not reached`,
                })
              : c != null && s.time >= c
                ? i.formatMessage(
                    {
                      id: `learningBlock.kaplanMeier.medianGuide`,
                      defaultMessage: `median {time} {unit}`,
                    },
                    { time: i.formatNumber(c), unit: p },
                  )
                : C(i, 0.5);
        return (0, S.jsxs)(`div`, {
          "data-learning-block-wide-width": `full`,
          className: `text-token-text-primary w-full`,
          children: [
            (0, S.jsx)(_, {
              ariaLabel: O,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 1.08 },
                equalScale: !1,
                paddingUnits: 0,
              },
              series: E,
              legend: f
                ? void 0
                : [
                    {
                      label: i.formatMessage({
                        id: `learningBlock.kaplanMeier.survivalAxis`,
                        defaultMessage: `Survival`,
                      }),
                      stroke: `var(--learning-block-color-primary)`,
                    },
                    {
                      label: i.formatMessage({
                        id: `learningBlock.kaplanMeier.censorLegend`,
                        defaultMessage: `censored`,
                      }),
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: 3,
                      strokeDasharray: `1 6`,
                      active: d,
                    },
                  ],
              points: [
                {
                  x: s.time,
                  y: s.survival,
                  label: C(i, s.survival),
                  labelStyle: `derived_pill`,
                  appearance: {
                    fill: `var(--learning-block-color-primary)`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: f ? 1 : 1.5,
                    radius: f ? 3.5 : 4.5,
                  },
                },
              ],
              annotations: f
                ? [
                    {
                      kind: `frameLabel`,
                      label: `S(t)`,
                      labelFormat: `katex`,
                      labelStyle: `background_text`,
                      anchor: `y-axis-top`,
                    },
                  ]
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 0.5,
                      label: k,
                      labelFormat: `text`,
                      labelStyle: `background_text`,
                      anchor: `left`,
                      line: `dashed`,
                    },
                  ],
              xAxisLabel: f ? void 0 : p,
              xAxisLabelFormat: `text`,
              yAxisLabel: f
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.kaplanMeier.survivalAxis`,
                    defaultMessage: `Survival`,
                  }),
              yAxisLabelFormat: `text`,
              showCoordinateTooltip: !1,
              presentationMode: n,
            }),
            f
              ? null
              : (0, S.jsxs)(g, {
                  className: `mt-1`,
                  children: [
                    (0, S.jsx)(`div`, {
                      className: `text-token-text-secondary text-xs`,
                      children: (0, S.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, S.jsx)(t, {
                          id: `learningBlock.kaplanMeier.atRisk`,
                          defaultMessage: `At risk`,
                        }),
                      }),
                    }),
                    (0, S.jsx)(`div`, {
                      className: `text-token-text-secondary flex items-center justify-between ps-8 text-xs tabular-nums`,
                      children: a.atRiskByTime.map((e, t) =>
                        (0, S.jsx)(
                          `span`,
                          {
                            className: `inline-flex justify-center whitespace-nowrap`,
                            children: i.formatNumber(e),
                          },
                          a.riskTimes[t],
                        ),
                      ),
                    }),
                  ],
                }),
          ],
        });
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternNoCensoring`,
                defaultMessage: `None`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternNoCensoringAria`,
                defaultMessage: `No censoring`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternEarlyCensoring`,
                defaultMessage: `Early`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternEarlyCensoringAria`,
                defaultMessage: `Early censoring`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternLateEvents`,
                defaultMessage: `Late / few`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.kaplanMeier.patternLateEventsAria`,
                defaultMessage: `Late events with few at risk`,
              }),
            },
          ]),
          c = i.formatMessage({
            id: `learningBlock.kaplanMeier.followUpControl`,
            defaultMessage: `Follow-up time`,
          }),
          u = i.formatMessage({
            id: `learningBlock.kaplanMeier.patternControl`,
            defaultMessage: `Follow-up pattern`,
          }),
          d = i.formatMessage(
            {
              id: `learningBlock.kaplanMeier.followUpValue`,
              defaultMessage: `{time} {unit}, {kind}, estimated survival {survival}`,
            },
            {
              time: i.formatNumber(o.selected.time),
              unit: w(i, o.timeUnit),
              kind: D(i, o.selected),
              survival: C(i, o.selected.survival),
            },
          );
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.kaplanMeier.controlsDescription`,
            defaultMessage: `Choose a follow-up pattern, then move through the ordered follow-up times to inspect each event, censoring occurrence, and unchanged interval.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                ariaLabel: u,
                min: 0,
                max: s.length - 1,
                step: 1,
                value: o.patternIndex,
                options: s,
                optionLabelFormat: `text`,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      patternIndex: Math.round(e),
                      stageIndex: 8,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: c,
                ariaValueText: d,
                min: 0,
                max: o.stages.length - 1,
                step: 1,
                value: o.stageIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stageIndex: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { selected: n, timeUnit: i, endpoint: a } = b(e),
          o = t.formatNumber(n.time),
          s = w(t, i),
          l = C(t, n.survival),
          d,
          f,
          p = `text`;
        if (n.kind === `event`) {
          d = t.formatMessage(
            {
              id: `learningBlock.kaplanMeier.captionTitleEvent`,
              defaultMessage: `{eventCount} · {time} {unit}`,
            },
            { eventCount: E(t, a, n.events), time: o, unit: s },
          );
          let e = t.formatNumber(n.survivalBefore * 100, {
              maximumFractionDigits: 0,
            }),
            r = t.formatNumber(n.survival * 100, { maximumFractionDigits: 0 });
          ((f = `S(${o})=${e}\\%\\times\\frac{${t.formatNumber(n.atRisk - n.events)}}{${t.formatNumber(n.atRisk)}}\\approx${r}\\%`),
            (p = `katex`));
        } else
          n.kind === `censor`
            ? ((d = t.formatMessage(
                {
                  id: `learningBlock.kaplanMeier.captionTitleCensor`,
                  defaultMessage: `Censoring · {time} {unit}`,
                },
                { time: o, unit: s },
              )),
              (f = t.formatMessage(
                {
                  id: `learningBlock.kaplanMeier.censorCaption`,
                  defaultMessage: `{censored, plural, one {# censored} other {# censored}} · {remain} later at risk`,
                },
                {
                  censored: n.censored,
                  remain: t.formatNumber(n.atRisk - n.censored),
                },
              )))
            : n.kind === `start`
              ? ((d = t.formatMessage({
                  id: `learningBlock.kaplanMeier.captionTitleStart`,
                  defaultMessage: `Follow-up starts`,
                })),
                (f = t.formatMessage(
                  {
                    id: `learningBlock.kaplanMeier.startCaption`,
                    defaultMessage: `{atRisk} at risk · {survival} survival`,
                  },
                  { atRisk: t.formatNumber(n.atRisk), survival: l },
                )))
              : ((d = t.formatMessage(
                  {
                    id: `learningBlock.kaplanMeier.captionTitleFlat`,
                    defaultMessage: `No event at {time} {unit}`,
                  },
                  { time: o, unit: s },
                )),
                (f = t.formatMessage(
                  {
                    id: `learningBlock.kaplanMeier.flatCaption`,
                    defaultMessage: `{atRisk} at risk · {survival} survival`,
                  },
                  { atRisk: t.formatNumber(n.atRisk), survival: l },
                )));
        return (0, S.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, S.jsx)(c, { content: d, variant: `title` }),
            (0, S.jsx)(c, { content: f, format: p }),
          ],
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-bd3893cac89d.js.map
