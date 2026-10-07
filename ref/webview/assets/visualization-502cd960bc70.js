import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { a as d, t as f } from "./math-block-coordinate-plane-fb2e16b62849.js";
var p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    ((p = [
      { x: 0, y: -20 },
      { x: 10, y: 0 },
      { x: 90, y: 0 },
      { x: 190, y: 100 },
      { x: 729, y: 100 },
      { x: 746, y: 135 },
    ]),
      (m = p[0].x),
      (h = p[5].x),
      (g = (e) => (Number.isFinite(e) ? Math.min(h, Math.max(m, e)) : 460)),
      (_ = (e, t, n) => t.y + ((e - t.x) / (n.x - t.x)) * (n.y - t.y)),
      (v = (e) => {
        let t = g(e.heatAdded),
          [n, r, i, a, o, s] = p;
        return t < r.x
          ? {
              heatAdded: t,
              temperatureCelsius: _(t, n, r),
              stage: `warming-solid`,
              transitionProgress: null,
            }
          : t < i.x
            ? {
                heatAdded: t,
                temperatureCelsius: r.y,
                stage: `melting`,
                transitionProgress: (t - r.x) / (i.x - r.x),
              }
            : t < a.x
              ? {
                  heatAdded: t,
                  temperatureCelsius: _(t, i, a),
                  stage: `warming-liquid`,
                  transitionProgress: null,
                }
              : t < o.x
                ? {
                    heatAdded: t,
                    temperatureCelsius: a.y,
                    stage: `boiling`,
                    transitionProgress: (t - a.x) / (o.x - a.x),
                  }
                : {
                    heatAdded: t,
                    temperatureCelsius: _(t, o, s),
                    stage: `warming-gas`,
                    transitionProgress: null,
                  };
      }));
  }))();
}
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    (t(),
      i(),
      l(),
      d(),
      y(),
      (b = r()),
      (x = (e, t) => {
        switch (e) {
          case `warming-solid`:
            return t({
              id: `learningBlock.heatingCurve.warmingSolid`,
              defaultMessage: `Warming solid`,
            });
          case `melting`:
            return t({
              id: `learningBlock.heatingCurve.melting`,
              defaultMessage: `Melting · solid + liquid`,
            });
          case `warming-liquid`:
            return t({
              id: `learningBlock.heatingCurve.warmingLiquid`,
              defaultMessage: `Warming liquid`,
            });
          case `boiling`:
            return t({
              id: `learningBlock.heatingCurve.boiling`,
              defaultMessage: `Boiling · liquid + gas`,
            });
          case `warming-gas`:
            return t({
              id: `learningBlock.heatingCurve.warmingGas`,
              defaultMessage: `Warming gas`,
            });
        }
      }),
      (S = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = v(e),
          a = t === `thumbnail`,
          o = x(i.stage, r.formatMessage),
          s =
            i.transitionProgress === null
              ? null
              : Math.round(i.transitionProgress * 100),
          [c, l, u, d, m, h] = p,
          g = i.stage === `melting` ? l : i.stage === `boiling` ? d : null,
          _ =
            s === null
              ? r.formatMessage(
                  {
                    id: `learningBlock.heatingCurve.visualAriaWarming`,
                    defaultMessage: `Heating curve for water at one atmosphere. {stage} at {temperature, plural, one {# degree Celsius} other {# degrees Celsius}} as heat is added.`,
                  },
                  { stage: o, temperature: Math.round(i.temperatureCelsius) },
                )
              : r.formatMessage(
                  {
                    id: `learningBlock.heatingCurve.visualAriaTransition`,
                    defaultMessage: `Heating curve for water at one atmosphere. {stage} at {temperature, plural, one {# degree Celsius} other {# degrees Celsius}}, {progress, plural, one {# percent} other {# percent}} through the phase change while heat continues to be added.`,
                  },
                  {
                    stage: o,
                    temperature: Math.round(i.temperatureCelsius),
                    progress: s,
                  },
                );
        return (0, b.jsx)(f, {
          presentationMode: t,
          wideLayoutWidth: a ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -36, xMax: 782, yMin: -38, yMax: 180 },
            equalScale: !1,
          },
          formatCoordinateValue: () => ``,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.heatingCurve.heatAxis`,
                defaultMessage: `Heat added (cal/g)`,
              }),
          xAxisLabelPlacement: `frame`,
          yAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.heatingCurve.temperatureAxis`,
                defaultMessage: `Temp. (°C)`,
              }),
          annotations: a
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: l.y,
                  line: `dashed`,
                  anchor: `left`,
                  offsetPx: -12,
                  label: r.formatMessage({
                    id: `learningBlock.heatingCurve.meltingGuide`,
                    defaultMessage: `Melting · solid + liquid · 0 °C`,
                  }),
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: d.y,
                  line: `dashed`,
                  anchor: `left`,
                  offsetPx: -12,
                  label: r.formatMessage({
                    id: `learningBlock.heatingCurve.boilingGuide`,
                    defaultMessage: `Boiling · liquid + gas · 100 °C`,
                  }),
                },
              ],
          series: [
            {
              kind: `polyline`,
              points: p,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: a ? 3 : 3.5,
            },
            {
              kind: `line-segment`,
              from: l,
              to: u,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: a ? 3 : 4,
            },
            {
              kind: `line-segment`,
              from: d,
              to: m,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: a ? 3 : 4,
            },
            ...(g
              ? [
                  {
                    kind: `line-segment`,
                    from: g,
                    to: { x: i.heatAdded, y: i.temperatureCelsius },
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: a ? 3.5 : 4.5,
                  },
                ]
              : []),
          ],
          segments: a
            ? []
            : [
                {
                  from: c,
                  to: l,
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  labelPlacement: `right`,
                  labelOffsetPx: 8,
                  labelStyle: `foreground_text`,
                  label: r.formatMessage({
                    id: `learningBlock.heatingCurve.solidLabel`,
                    defaultMessage: `Ice`,
                  }),
                },
                {
                  from: u,
                  to: d,
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  labelPlacement: `right`,
                  labelOffsetPx: 10,
                  labelStyle: `foreground_text`,
                  label: r.formatMessage({
                    id: `learningBlock.heatingCurve.liquidLabel`,
                    defaultMessage: `Liquid water`,
                  }),
                },
                {
                  from: m,
                  to: h,
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  labelPlacement: `left`,
                  labelOffsetPx: 10,
                  labelStyle: `foreground_text`,
                  label: r.formatMessage({
                    id: `learningBlock.heatingCurve.gasLabel`,
                    defaultMessage: `Gas`,
                  }),
                },
              ],
          points: [
            {
              x: i.heatAdded,
              y: i.temperatureCelsius,
              active: !0,
              appearance: {
                fill: `var(--learning-block-accent)`,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: a ? 1.5 : 2,
                radius: a ? 4 : 6,
              },
            },
          ],
          ariaLabel: _,
        });
      }),
      (C = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e),
          a = x(i.stage, r.formatMessage),
          s =
            i.transitionProgress === null
              ? ``
              : r.formatMessage(
                  {
                    id: `learningBlock.heatingCurve.controlProgress`,
                    defaultMessage: `, {progress}% through the phase change`,
                  },
                  { progress: Math.round(i.transitionProgress * 100) },
                );
        return (0, b.jsx)(o, {
          children: (0, b.jsx)(u, {
            inputs: [
              c(
                `heatAdded`,
                {
                  variable: r.formatMessage({
                    id: `learningBlock.heatingCurve.heatControl`,
                    defaultMessage: `Heat added`,
                  }),
                  min: m,
                  max: h,
                  step: 1,
                },
                { heatAdded: i.heatAdded },
                t,
                {
                  showValueInput: !1,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.heatingCurve.heatControlAria`,
                    defaultMessage: `Amount of heat added`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.heatingCurve.heatControlValue`,
                      defaultMessage: `{heat} calories per gram of heat added, {stage}, {temperature, plural, one {# degree Celsius} other {# degrees Celsius}}{progress}`,
                    },
                    {
                      heat: Math.round(i.heatAdded),
                      stage: a,
                      temperature: Math.round(i.temperatureCelsius),
                      progress: s,
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (w = ({ values: e }) => {
        let t = n(),
          r = v(e),
          i =
            r.transitionProgress === null
              ? null
              : Math.round(r.transitionProgress * 100);
        return (0, b.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(a, {
              variant: `title`,
              children: t.formatMessage(
                {
                  id: `learningBlock.heatingCurve.captionTitle`,
                  defaultMessage: `Water at 1 atm · {stage}`,
                },
                { stage: x(r.stage, t.formatMessage) },
              ),
            }),
            (0, b.jsx)(a, {
              children:
                i === null
                  ? r.stage === `warming-liquid`
                    ? t.formatMessage(
                        {
                          id: `learningBlock.heatingCurve.warmingLiquidCaption`,
                          defaultMessage: `At {temperature} °C, heat raises temperature; the shallower liquid segment means higher heat capacity.`,
                        },
                        { temperature: Math.round(r.temperatureCelsius) },
                      )
                    : t.formatMessage(
                        {
                          id: `learningBlock.heatingCurve.warmingCaption`,
                          defaultMessage: `At {temperature} °C, heat raises temperature; steeper segments mean lower heat capacity.`,
                        },
                        { temperature: Math.round(r.temperatureCelsius) },
                      )
                  : t.formatMessage(
                      {
                        id: `learningBlock.heatingCurve.transitionCaption`,
                        defaultMessage: `{progress}% changed: heat is absorbed at {temperature} °C while both phases coexist.`,
                      },
                      {
                        progress: i,
                        temperature: Math.round(r.temperatureCelsius),
                      },
                    ),
            }),
          ],
        });
      }));
  }))();
}
T();
export { w as Caption, C as Controls, S as Visualization };
//# sourceMappingURL=visualization-502cd960bc70.js.map
