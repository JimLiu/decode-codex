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
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { i as y, n as b, r as x } from "./model-7fd3bf30713f.js";
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      y(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `color-mix(in srgb, var(--text-primary) 62%, transparent)`),
      (E = (e, t, n) =>
        t
          ? n === 800
            ? e.formatMessage({
                id: `learningBlock.co2Temperature.time.present`,
                defaultMessage: `present`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.co2Temperature.time.yearsAgo`,
                  defaultMessage: `{yearsCount, plural, one {{years} year} other {{years} years}} ago`,
                },
                {
                  years: e.formatNumber((800 - n) * 1e3),
                  yearsCount: (800 - n) * 1e3,
                },
              )
          : e.formatNumber(n, { useGrouping: !1 })),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          o = b(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.co2Temperature.controls.industrial`,
                defaultMessage: `Industrial era`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.co2Temperature.controls.paleoclimate`,
                defaultMessage: `Paleoclimate`,
              }),
            },
          ]),
          c = E(i, o.isPaleo, o.selected.x);
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.co2Temperature.controls.description`,
            defaultMessage: `Choose a time span and move the time selector to compare the paired carbon-dioxide and temperature readings. Temperature can fluctuate even when its long-term trend rises.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.co2Temperature.controls.spanAria`,
                  defaultMessage: `Climate time span`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: +!!o.isPaleo,
                options: s,
                onChange: (e) => {
                  let t = e === 1 ? `paleoclimate` : `industrial-era`;
                  n(
                    { initial_time_span: t, selectedIndex: x(t).length - 1 },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.co2Temperature.controls.timeAria`,
                  defaultMessage: `Selected time`,
                }),
                ariaValueText: c,
                min: 0,
                max: o.readings.length - 1,
                step: 1,
                value: o.selectedIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) =>
                  n(
                    {
                      initial_time_span: o.initial_time_span,
                      selectedIndex: e,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = (e) => t.formatNumber(e),
          a = E(t, n.isPaleo, n.selected.x),
          o = t.formatNumber(n.selected.temperature, {
            signDisplay: `exceptZero`,
            minimumFractionDigits: 1,
            maximumFractionDigits: 2,
          });
        return (0, S.jsxs)(u, {
          children: [
            (0, S.jsx)(c, {
              content: t.formatMessage(
                {
                  id: `learningBlock.co2Temperature.caption.reading`,
                  defaultMessage: `{time}: CO2 {co2} ppm · global temperature {temperature} °C vs {baseline}`,
                },
                {
                  time: a,
                  co2: i(n.selected.co2),
                  temperature: o,
                  baseline: n.isPaleo ? `1850–1900` : `1901–2000`,
                },
              ),
            }),
            (0, S.jsx)(c, {
              content: n.isPaleo
                ? n.selected.x === 800
                  ? t.formatMessage({
                      id: `learningBlock.co2Temperature.caption.paleoModernTakeaway`,
                      defaultMessage: `Modern CO2 rises far beyond the ice-core range; a stronger greenhouse effect adds warming`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.co2Temperature.caption.paleoPastTakeaway`,
                      defaultMessage: `Ice-core CO2 and global temperature broadly co-move; timing varies and correlation alone is not causation`,
                    })
                : t.formatMessage({
                    id: `learningBlock.co2Temperature.caption.industrialTakeaway`,
                    defaultMessage: `Rising CO2 strengthens the greenhouse effect; temperature still varies year to year`,
                  }),
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = i.xMax - i.xMin,
          s = i.xMax,
          c = i.isPaleo ? [-6, 0] : [-0.5, 1.5],
          l = [
            {
              from: { x: i.selected.x, y: i.yMin },
              to: { x: i.selected.x, y: i.yMax },
              kind: `guide`,
              stroke: T,
              strokeWidth: a ? 1.6 : 1.3,
              strokeDasharray: `4 4`,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: s, y: i.yMin },
                    to: { x: s, y: i.yMax },
                    kind: `axis`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 1,
                  },
                  ...c.map((e) => ({
                    from: { x: s - o * 0.014, y: i.temperatureToY(e) },
                    to: { x: s, y: i.temperatureToY(e) },
                    kind: `axis`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 1,
                    label: n.formatNumber(e, {
                      signDisplay: `exceptZero`,
                      maximumFractionDigits: 1,
                    }),
                    labelStyle: `background_text`,
                    labelPlacement: `right`,
                    labelOffsetPx: 5,
                  })),
                ]),
          ],
          u = n.formatMessage({
            id: `learningBlock.co2Temperature.legend.temperature`,
            defaultMessage: `T °C`,
          }),
          d = n.formatMessage({
            id: `learningBlock.co2Temperature.legend.co2`,
            defaultMessage: `CO2`,
          }),
          f = (e) => n.formatNumber(e),
          p = E(n, i.isPaleo, i.selected.x),
          m = n.formatMessage(
            {
              id: `learningBlock.co2Temperature.visualization.aria`,
              defaultMessage: `Dual-axis climate time-series graph. At {time}, atmospheric CO2 is {co2} parts per million and global temperature anomaly is {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}} relative to {baseline}. The two records share a timeline but use separate vertical scales.`,
            },
            {
              time: p,
              co2: f(i.selected.co2),
              temperature: n.formatNumber(i.selected.temperature, {
                signDisplay: `exceptZero`,
                maximumFractionDigits: 2,
              }),
              temperatureCount: i.selected.temperature,
              baseline: i.isPaleo ? `1850–1900` : `1901–2000`,
            },
          );
        return (0, S.jsx)(`div`, {
          className: `w-full`,
          "data-learning-block-wide-width": `44rem`,
          "data-co2-temperature-visualization": !0,
          children: (0, S.jsx)(
            g,
            {
              ...v(t),
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: i.xMin,
                  xMax: i.xMax,
                  yMin: i.yMin,
                  yMax: i.yMax,
                },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !0,
              },
              series: [
                {
                  id: `co2`,
                  kind: `polyline`,
                  points: i.readings.map(({ x: e, co2: t }) => ({
                    x: e,
                    y: t,
                  })),
                  stroke: C,
                  strokeWidth: a ? 3 : 2.6,
                },
                {
                  id: `temperature`,
                  kind: `polyline`,
                  points: i.readings.map(({ x: e, temperature: t }) => ({
                    x: e,
                    y: i.temperatureToY(t),
                  })),
                  stroke: w,
                  strokeWidth: a ? 2.7 : 2.1,
                  strokeDasharray: a ? void 0 : `5 3`,
                },
              ],
              segments: l,
              points: [
                {
                  x: i.selected.x,
                  y: i.selected.co2,
                  appearance: {
                    fill: C,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.4,
                    radius: a ? 3 : 4,
                  },
                },
                {
                  x: i.selected.x,
                  y: i.temperatureToY(i.selected.temperature),
                  appearance: {
                    fill: w,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.4,
                    radius: a ? 3 : 4,
                  },
                },
              ],
              legend: a
                ? void 0
                : [
                    { label: d, stroke: C, strokeWidth: 2.6 },
                    {
                      label: u,
                      stroke: w,
                      strokeWidth: 2.1,
                      strokeDasharray: `5 3`,
                    },
                  ],
              ariaLabel: m,
              showCoordinateTooltip: !1,
              xAxisLabel: a
                ? void 0
                : i.isPaleo
                  ? n.formatMessage({
                      id: `learningBlock.co2Temperature.axis.paleoTime`,
                      defaultMessage: `kyr since 800 kyr ago`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.co2Temperature.axis.year`,
                      defaultMessage: `Year`,
                    }),
              yAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.co2Temperature.axis.co2`,
                    defaultMessage: `CO2 (ppm)`,
                  }),
            },
            i.initial_time_span,
          ),
        });
      }));
  }))();
}
A();
export { O as Caption, D as Controls, k as Visualization };
//# sourceMappingURL=visualization-e104252a840c.js.map
