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
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  r as w,
  t as T,
} from "./model-28116a0d525d.js";
var E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      y(),
      x(),
      (E = i()),
      (D = {
        psychrophile: `var(--learning-block-color-primary)`,
        mesophile: `var(--learning-block-color-secondary)`,
        thermophile: `color-mix(in srgb, var(--learning-block-color-third) 76%, var(--text-primary))`,
        hyperthermophile: `color-mix(in srgb, var(--learning-block-color-fourth) 74%, var(--text-primary))`,
      }),
      (O = `color-mix(in srgb, var(--text-secondary) 76%, transparent)`),
      (k = (e, t) =>
        t === `psychrophile`
          ? e.formatMessage({
              id: `learningBlock.microbialToleranceCurve.group.psychrophile`,
              defaultMessage: `Psychrophile`,
            })
          : t === `mesophile`
            ? e.formatMessage({
                id: `learningBlock.microbialToleranceCurve.group.mesophile`,
                defaultMessage: `Mesophile`,
              })
            : t === `thermophile`
              ? e.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.group.thermophile`,
                  defaultMessage: `Thermophile`,
                })
              : e.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.group.hyperthermophile`,
                  defaultMessage: `Hyperthermophile`,
                })),
      (A = (e, t) =>
        t === `below-minimum`
          ? e.formatMessage({
              id: `learningBlock.microbialToleranceCurve.position.below`,
              defaultMessage: `below minimum · no growth; may remain viable`,
            })
          : t === `above-maximum`
            ? e.formatMessage({
                id: `learningBlock.microbialToleranceCurve.position.above`,
                defaultMessage: `above maximum · no growth; may remain viable`,
              })
            : t === `minimum`
              ? e.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.position.minimum`,
                  defaultMessage: `at minimum · growth begins`,
                })
              : t === `maximum`
                ? e.formatMessage({
                    id: `learningBlock.microbialToleranceCurve.position.maximum`,
                    defaultMessage: `at maximum · growth limit`,
                  })
                : t === `optimum`
                  ? e.formatMessage({
                      id: `learningBlock.microbialToleranceCurve.position.optimum`,
                      defaultMessage: `at optimum`,
                    })
                  : t === `rising`
                    ? e.formatMessage({
                        id: `learningBlock.microbialToleranceCurve.position.rising`,
                        defaultMessage: `below optimum · growth rising`,
                      })
                    : e.formatMessage({
                        id: `learningBlock.microbialToleranceCurve.position.falling`,
                        defaultMessage: `above optimum · growth declining`,
                      })),
      (j = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (M = (e, t) =>
        t === `psychrophile`
          ? e.formatMessage({
              id: `learningBlock.microbialToleranceCurve.legend.psychrophile`,
              defaultMessage: `Cold`,
            })
          : t === `mesophile`
            ? e.formatMessage({
                id: `learningBlock.microbialToleranceCurve.legend.mesophile`,
                defaultMessage: `Moderate`,
              })
            : t === `thermophile`
              ? e.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.legend.thermophile`,
                  defaultMessage: `Heat`,
                })
              : e.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.legend.hyperthermophile`,
                  defaultMessage: `Extreme`,
                })),
      (N = (e) => m(T.map((t, n) => ({ value: n, label: k(e, t) })))),
      (P = ({ values: e }) => {
        let t = r(),
          n = w(e),
          i = A(t, n.position),
          a = t.formatNumber(n.relativeGrowth, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          o =
            n.bestAdaptedGroup && n.bestAdaptedGroup !== n.microbial_group
              ? k(t, n.bestAdaptedGroup)
              : void 0,
          s = o
            ? t.formatMessage(
                {
                  id: `learningBlock.microbialToleranceCurve.caption.comparison`,
                  defaultMessage: `{state} · relative growth {growth} · best adapted: {best}`,
                },
                { state: i, growth: a, best: o },
              )
            : n.bestAdaptedGroup
              ? t.formatMessage(
                  {
                    id: `learningBlock.microbialToleranceCurve.caption.selected`,
                    defaultMessage: `{state} · relative growth {growth}`,
                  },
                  { state: i, growth: a },
                )
              : i;
        return (0, E.jsx)(u, {
          reserveLines: 2,
          children: (0, E.jsx)(c, { content: s }),
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = f(i);
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.microbialToleranceCurve.controls`,
            defaultMessage: `Choose a microbial temperature group and an incubation temperature. The guide intersects every tolerance curve, while the selected group's minimum, optimum, and maximum growth temperatures remain marked. No growth outside a range does not imply immediate cell death.`,
          }),
          children: (0, E.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: T.length - 1,
                step: 1,
                value: T.indexOf(o.microbial_group),
                options: N(i),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.controls.group`,
                  defaultMessage: `Microbial temperature group`,
                }),
                onChange: (e) => {
                  let t = T[e];
                  t &&
                    n(
                      { microbial_group: t, temperature_c: o.temperature_c },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.controls.temperature`,
                  defaultMessage: `Temperature`,
                }),
                unit: `°C`,
                min: C.min,
                max: C.max,
                step: 1,
                value: o.temperature_c,
                displayValue: o.temperature_c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.microbialToleranceCurve.controls.temperatureValue`,
                    defaultMessage: `{temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}}`,
                  },
                  {
                    temperature: j(i, o.temperature_c),
                    temperatureCount: o.temperature_c,
                  },
                ),
                ...s,
                onChange: (e) =>
                  n(
                    { microbial_group: o.microbial_group, temperature_c: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = D[i.microbial_group],
          { minimum: s, optimum: c, maximum: l } = i.cardinal,
          u = {
            minimum: n.formatMessage({
              id: `learningBlock.microbialToleranceCurve.chart.minimum`,
              defaultMessage: `min`,
            }),
            optimum: n.formatMessage({
              id: `learningBlock.microbialToleranceCurve.chart.optimum`,
              defaultMessage: `opt`,
            }),
            maximum: n.formatMessage({
              id: `learningBlock.microbialToleranceCurve.chart.maximum`,
              defaultMessage: `max`,
            }),
          },
          d = [
            {
              from: { x: i.temperature_c, y: 0 },
              to: { x: i.temperature_c, y: 1.08 },
              kind: `guide`,
              stroke: O,
              strokeWidth: a ? 1 : 1.3,
              strokeDasharray: `4 4`,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: s, y: 0 },
                    to: { x: s, y: 0.23 },
                    stroke: o,
                    strokeWidth: 1.5,
                    label: u.minimum,
                    labelPlacement: `above`,
                    labelOffsetPx: 4,
                  },
                  {
                    from: { x: c, y: 0 },
                    to: { x: c, y: 1 },
                    kind: `guide`,
                    stroke: o,
                    strokeWidth: 1,
                    strokeDasharray: `2 4`,
                    label: u.optimum,
                    labelPlacement: `above`,
                    labelOffsetPx: 4,
                  },
                  {
                    from: { x: l, y: 0 },
                    to: { x: l, y: 0.23 },
                    stroke: o,
                    strokeWidth: 1.5,
                    label: u.maximum,
                    labelPlacement: `above`,
                    labelOffsetPx: 4,
                  },
                ]),
          ],
          f = T.flatMap((e) => {
            let t = i.growthByGroup[e];
            return t <= 0
              ? []
              : [
                  {
                    x: i.temperature_c,
                    y: t,
                    appearance: {
                      fill: D[e],
                      stroke: `var(--bg-primary)`,
                      strokeWidth: e === i.microbial_group ? 1.6 : 1.1,
                      radius: e === i.microbial_group ? 4.6 : 3.4,
                    },
                  },
                ];
          }),
          p = n.formatMessage(
            {
              id: `learningBlock.microbialToleranceCurve.visualization`,
              defaultMessage: `Relative-growth-versus-temperature plot for four microbial groups. At {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}}, the selected {group} is {state}, with {growth} relative growth. Its minimum, optimum, and maximum growth temperatures are {minimum}, {optimum}, and {maximum, plural, one {# degree Celsius} other {# degrees Celsius}}. The steep high-temperature side shows growth falling beyond the optimum.`,
            },
            {
              temperature: j(n, i.temperature_c),
              temperatureCount: i.temperature_c,
              group: k(n, i.microbial_group),
              state: A(n, i.position),
              growth: n.formatNumber(i.relativeGrowth, {
                style: `percent`,
                maximumFractionDigits: 0,
              }),
              minimum: s,
              optimum: c,
              maximum: l,
            },
          );
        return (0, E.jsx)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary relative w-full ${a ? `` : `min-w-0`}`,
          children: (0, E.jsx)(v, {
            ...b(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -10, xMax: 110, yMin: 0, yMax: 1.22 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: T.map((e) => ({
              id: e,
              kind: `polyline`,
              points: S(e),
              stroke: D[e],
              strokeWidth: e === i.microbial_group ? 3 : 2.2,
              opacity: 1,
            })),
            points: f,
            segments: d,
            legend: a
              ? void 0
              : T.map((e) => ({
                  label: M(n, e),
                  stroke: D[e],
                  active: e === i.microbial_group,
                })),
            ariaLabel: p,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 1.7 : 1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.chart.xAxis`,
                  defaultMessage: `Temperature (°C)`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.microbialToleranceCurve.chart.yAxis`,
                  defaultMessage: `Relative growth`,
                }),
          }),
        });
      }));
  }))();
}
L();
export {
  P as MicrobialToleranceCurveCaption,
  F as MicrobialToleranceCurveControls,
  I as MicrobialToleranceCurveVisualization,
};
//# sourceMappingURL=visualization-f825960881c3.js.map
