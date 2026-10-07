import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as m, t as h } from "./type-19d8b437a2d9.js";
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    (h(),
      (g = m.parameters.lower_bound),
      (_ = m.parameters.upper_bound),
      (v = (e, t, n) => Math.min(n, Math.max(t, e))),
      (y = (e, t) => (Number.isFinite(e) ? e : t)),
      (b = (e) => {
        let t = v(y(e.lower_bound, g.defaultValue), g.min, g.max),
          n = v(y(e.upper_bound, _.defaultValue), _.min, _.max),
          r = v(y(e.interval_width_percent, 50), 0, 100),
          i = v(y(e.interval_position_percent, 50), 0, 100),
          a = n - t,
          o = (a * r) / 100,
          s = t + ((a - o) * i) / 100,
          c = s + o;
        return {
          lower: t,
          upper: n,
          supportWidth: a,
          density: 1 / a,
          widthPercent: r,
          positionPercent: i,
          intervalStart: s,
          intervalEnd: c,
          intervalWidth: o,
          probability: o / a,
        };
      }));
  }))();
}
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    (n(),
      a(),
      u(),
      f(),
      x(),
      (S = i()),
      (C = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (w = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = b(e),
          o = n === `thumbnail`,
          s = a.supportWidth * 0.16,
          c = a.density * 1.72,
          l = `var(--learning-block-color-primary)`,
          u = `var(--learning-block-accent)`,
          d = a.intervalWidth > 0,
          f = i.formatNumber(a.probability, {
            style: `percent`,
            maximumFractionDigits: 1,
          });
        return (0, S.jsx)(`div`, {
          "data-learning-block-wide-width": `40rem`,
          className: `text-token-text-primary w-full min-w-0`,
          children: (0, S.jsx)(p, {
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: a.lower - s,
                xMax: a.upper + s,
                yMin: 0,
                yMax: c,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: d
              ? [
                  {
                    kind: `highlight`,
                    points: [
                      { x: a.intervalStart, y: 0 },
                      { x: a.intervalStart, y: a.density },
                      { x: a.intervalEnd, y: a.density },
                      { x: a.intervalEnd, y: 0 },
                    ],
                    fill: `var(--learning-block-accent-surface)`,
                    opacity: 0.95,
                  },
                ]
              : [],
            series: [
              {
                id: `zero-left`,
                kind: `line-segment`,
                from: { x: a.lower - s, y: 0 },
                to: { x: a.lower, y: 0 },
                stroke: l,
                strokeWidth: o ? 1.8 : 2.25,
              },
              {
                id: `uniform-density`,
                kind: `polyline`,
                points: [
                  { x: a.lower, y: 0 },
                  { x: a.lower, y: a.density },
                  { x: a.upper, y: a.density },
                  { x: a.upper, y: 0 },
                ],
                stroke: l,
                strokeWidth: o ? 2.2 : 2.75,
              },
              {
                id: `zero-right`,
                kind: `line-segment`,
                from: { x: a.upper, y: 0 },
                to: { x: a.upper + s, y: 0 },
                stroke: l,
                strokeWidth: o ? 1.8 : 2.25,
              },
              {
                id: `interval-left`,
                kind: `line-segment`,
                from: { x: a.intervalStart, y: 0 },
                to: { x: a.intervalStart, y: a.density },
                stroke: u,
                strokeWidth: o ? 1.5 : 2,
              },
              ...(d
                ? [
                    {
                      id: `interval-right`,
                      kind: `line-segment`,
                      from: { x: a.intervalEnd, y: 0 },
                      to: { x: a.intervalEnd, y: a.density },
                      stroke: u,
                      strokeWidth: o ? 1.5 : 2,
                    },
                  ]
                : []),
            ],
            segments: o
              ? []
              : [
                  {
                    id: `lower-guide`,
                    from: { x: a.lower, y: 0 },
                    to: { x: a.lower, y: a.density * 0.16 },
                    kind: `guide`,
                    label: `a = ${C(i, a.lower)}`,
                    labelPlacement: `left`,
                    labelOffsetPx: 5,
                    stroke: l,
                    strokeWidth: 1.35,
                  },
                  {
                    id: `upper-guide`,
                    from: { x: a.upper, y: 0 },
                    to: { x: a.upper, y: a.density * 0.16 },
                    kind: `guide`,
                    label: `b = ${C(i, a.upper)}`,
                    labelPlacement: `right`,
                    labelOffsetPx: 5,
                    stroke: l,
                    strokeWidth: 1.35,
                  },
                ],
            annotations: o
              ? []
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: a.density * 1.32,
                    label: `1/(b-a) = ${C(i, a.density)}`,
                    line: `none`,
                    labelStyle: `background_text`,
                  },
                ],
            xAxisLabel: `x`,
            xAxisLabelFormat: `text`,
            yAxisLabel: `f(x)`,
            yAxisLabelFormat: `text`,
            showCoordinateTooltip: !1,
            presentationMode: n,
            ariaLabel: i.formatMessage(
              t(
                d
                  ? {
                      id: `learningBlock.continuousUniform.visualAria`,
                      defaultMessage: `Uniform density from {lower} to {upper}, with height {density} and zero density outside the support. The interval from {start} to {end} has length {width} and probability {probability}.`,
                    }
                  : {
                      id: `learningBlock.continuousUniform.pointAria`,
                      defaultMessage: `Uniform density from {lower} to {upper}, with height {density} and zero density outside the support. The selected exact value {start} has zero width and probability zero.`,
                    },
              ),
              {
                lower: C(i, a.lower),
                upper: C(i, a.upper),
                density: C(i, a.density),
                start: C(i, a.intervalStart),
                end: C(i, a.intervalEnd),
                width: C(i, a.intervalWidth),
                probability: f,
              },
            ),
          }),
        });
      }),
      (T = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e);
        return (0, S.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.continuousUniform.controlHelp`,
            defaultMessage: `Adjust the interval width, then move the interval across the support to compare equal-length probabilities.`,
          }),
          children: (0, S.jsx)(d, {
            inputs: [
              l(`interval_width_percent`, { min: 0, max: 100, step: 1 }, e, t, {
                value: i.widthPercent,
                variable: n.formatMessage({
                  id: `learningBlock.continuousUniform.widthControl`,
                  defaultMessage: `Interval width`,
                }),
                unit: `%`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.continuousUniform.widthAria`,
                  defaultMessage: `Selected interval width as percent of support`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.continuousUniform.widthValue`,
                    defaultMessage: `{percent} of the support, probability {probability}`,
                  },
                  {
                    percent: n.formatNumber(i.widthPercent / 100, {
                      style: `percent`,
                      maximumFractionDigits: 1,
                    }),
                    probability: n.formatNumber(i.probability, {
                      style: `percent`,
                      maximumFractionDigits: 1,
                    }),
                  },
                ),
              }),
              l(
                `interval_position_percent`,
                { min: 0, max: 100, step: 1 },
                e,
                t,
                {
                  value: i.positionPercent,
                  variable: n.formatMessage({
                    id: `learningBlock.continuousUniform.positionControl`,
                    defaultMessage: `Interval position`,
                  }),
                  unit: `%`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.continuousUniform.positionAria`,
                    defaultMessage: `Selected interval position across the support`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.continuousUniform.positionValue`,
                      defaultMessage: `{position} across the available support, from {start} to {end}`,
                    },
                    {
                      position: n.formatNumber(i.positionPercent / 100, {
                        style: `percent`,
                        maximumFractionDigits: 1,
                      }),
                      start: C(n, i.intervalStart),
                      end: C(n, i.intervalEnd),
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i =
            n.intervalWidth === 0
              ? `P(X=${C(t, n.intervalStart)})=0`
              : `P(${C(t, n.intervalStart)}\\le X\\le${C(t, n.intervalEnd)})=\\frac{${C(t, n.intervalWidth)}}{${C(t, n.supportWidth)}}=${C(t, n.probability)}=${C(t, n.probability * 100)}\\%`;
        return (0, S.jsx)(c, {
          children: (0, S.jsx)(o, { format: `katex`, content: i }),
        });
      }));
  }))();
}
D();
export { E as Caption, T as Controls, w as Visualization };
//# sourceMappingURL=visualization-bfa907017ed3.js.map
