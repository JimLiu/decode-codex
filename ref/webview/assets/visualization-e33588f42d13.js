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
import {
  n as m,
  t as h,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as g, t as _ } from "./type-3f4953af8baf.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    (_(),
      (v = (e, t, n) => Math.min(n, Math.max(t, e))),
      (y = (e) => (e < 3 || e >= 25 ? 0 : e >= 12 ? 1 : (e ** 3 - 27) / 1701)),
      (b = (e) => {
        let t = g.parameters.rated_power_kw,
          n = Number.isFinite(e.rated_power_kw)
            ? v(e.rated_power_kw, t.min, t.max)
            : t.defaultValue,
          r = Number.isFinite(e.wind_speed_ms) ? v(e.wind_speed_ms, 0, 30) : 9,
          i = y(r),
          a =
            r < 3
              ? `below-cut-in`
              : r < 12
                ? `below-rated`
                : r < 25
                  ? `rated`
                  : `cut-out`;
        return {
          ratedPowerKw: n,
          windSpeedMs: r,
          powerFraction: i,
          powerKw: n * i,
          region: a,
        };
      }),
      (x = () => [
        ...Array.from({ length: 49 }, (e, t) => {
          let n = t / 4;
          return { x: n, y: y(n) };
        }),
        { x: 25, y: 1 },
        { x: 25, y: 0 },
        { x: 30, y: 0 },
      ]));
  }))();
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_root_gyx3e_2`), (w = { root: C }));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (n(),
      h(),
      a(),
      u(),
      f(),
      S(),
      T(),
      (E = i()),
      (D = x().map(({ x: e, y: t }) => ({ x: e, y: t * 100 }))),
      (O = (e, t) => {
        switch (e) {
          case `below-cut-in`:
            return t({
              id: `learningBlock.windTurbine.region.belowCutIn`,
              defaultMessage: `Below cut-in`,
            });
          case `below-rated`:
            return t({
              id: `learningBlock.windTurbine.region.belowRated`,
              defaultMessage: `Below rated`,
            });
          case `rated`:
            return t({
              id: `learningBlock.windTurbine.region.rated`,
              defaultMessage: `Rated output`,
            });
          case `cut-out`:
            return t({
              id: `learningBlock.windTurbine.region.cutOut`,
              defaultMessage: `Protective shutdown`,
            });
        }
      }),
      (k = (e, n) => {
        let r = e >= 1e3,
          i = n.formatNumber(r ? e / 1e3 : e, {
            maximumFractionDigits: r ? 2 : +(e < 10),
          });
        return n.formatMessage(
          t(
            r
              ? {
                  id: `learningBlock.windTurbine.power.megawatts`,
                  defaultMessage: `{value} MW`,
                }
              : {
                  id: `learningBlock.windTurbine.power.kilowatts`,
                  defaultMessage: `{value} kW`,
                },
          ),
          { value: i },
        );
      }),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = m({
            disabled: t === `thumbnail`,
            minWidth: 640,
          }),
          c = O(i.region, n.formatMessage),
          l = n.formatNumber(i.windSpeedMs, { maximumFractionDigits: 1 }),
          u = k(i.powerKw, n),
          d = i.powerFraction * 100,
          f = n.formatMessage(
            {
              id: `learningBlock.windTurbine.label.cutIn`,
              defaultMessage: `Cut-in {speed}`,
            },
            { speed: n.formatNumber(3) },
          ),
          h = n.formatMessage(
            {
              id: `learningBlock.windTurbine.label.ratedSpeed`,
              defaultMessage: `Rated {speed}: {power}`,
            },
            { speed: n.formatNumber(12), power: k(i.ratedPowerKw, n) },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.windTurbine.label.cutOut`,
              defaultMessage: `Cut-out {speed}`,
            },
            { speed: n.formatNumber(25) },
          ),
          _ = n.formatMessage({
            id: `learningBlock.windTurbine.axis.electricalPower`,
            defaultMessage: `Power (% rated)`,
          });
        return (0, E.jsx)(`div`, {
          ref: s,
          "data-learning-block-wide-width": `full`,
          className: `${w.root} text-token-text-primary w-full min-w-0`,
          children: (0, E.jsx)(p, {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 30, yMin: 0, yMax: a ? 122 : 160 },
              equalScale: !1,
              paddingUnits: 0,
            },
            showCoordinateTooltip: !1,
            xAxisLabel: n.formatMessage({
              id: `learningBlock.windTurbine.axis.windSpeed`,
              defaultMessage: `Wind speed (m/s)`,
            }),
            yAxisLabel: a || o ? _ : void 0,
            formatCoordinateValue: (e) =>
              n.formatNumber(e, { maximumFractionDigits: 1 }),
            series: [
              ...[3, 12, 25].map((e) => ({
                kind: `line-segment`,
                from: { x: e, y: 0 },
                to: { x: e, y: a ? 106 : 148 },
                stroke: `var(--text-tertiary)`,
                strokeWidth: a ? 1 : 1.2,
                strokeDasharray: a ? `2 2` : `4 4`,
              })),
              {
                kind: `polyline`,
                points: D,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: a ? 2.5 : 3.5,
              },
              {
                kind: `line-segment`,
                from: { x: i.windSpeedMs, y: 0 },
                to: { x: i.windSpeedMs, y: d },
                stroke: `var(--learning-block-accent)`,
                strokeWidth: a ? 1.5 : 1.75,
                strokeDasharray: a ? void 0 : `5 4`,
              },
            ],
            segments: [
              {
                from: { x: 3, y: o ? 132 : 114 },
                to: { x: 3, y: o ? 132 : 114 },
                kind: `guide`,
                label: a ? void 0 : f,
                labelStyle: `background_text`,
                labelPlacement: `right`,
                labelOffsetPx: 5,
                opacity: 0,
              },
              {
                from: { x: 12, y: 114 },
                to: { x: 12, y: 114 },
                kind: `guide`,
                label: a ? void 0 : h,
                labelStyle: `background_text`,
                labelPlacement: `right`,
                labelOffsetPx: 5,
                opacity: 0,
              },
              {
                from: { x: 25, y: 132 },
                to: { x: 25, y: 132 },
                kind: `guide`,
                label: a ? void 0 : g,
                labelStyle: `background_text`,
                labelPlacement: `left`,
                labelOffsetPx: 5,
                opacity: 0,
              },
              {
                from: { x: 0, y: 158 },
                to: { x: 0, y: 158 },
                kind: `guide`,
                label: a || o ? void 0 : _,
                labelStyle: `background_text`,
                labelPlacement: `right`,
                labelOffsetPx: 4,
                opacity: 0,
              },
            ],
            annotations: a
              ? [
                  {
                    kind: `frameLabel`,
                    anchor: `top-center`,
                    offsetPx: 7,
                    labelStyle: `foreground_text`,
                    label: n.formatMessage({
                      id: `learningBlock.windTurbine.thumbnail.power`,
                      defaultMessage: `Power`,
                    }),
                  },
                  {
                    kind: `frameLabel`,
                    anchor: `bottom-center`,
                    offsetPx: 7,
                    labelStyle: `background_text`,
                    label: n.formatMessage({
                      id: `learningBlock.windTurbine.thumbnail.wind`,
                      defaultMessage: `Wind`,
                    }),
                  },
                ]
              : void 0,
            points: [
              {
                x: i.windSpeedMs,
                y: d,
                style: `dot`,
                active: !0,
                appearance: {
                  fill: `var(--learning-block-accent)`,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: a ? 1.25 : 2,
                  radius: a ? 3 : 5,
                },
              },
            ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.windTurbine.visualization.aria`,
                defaultMessage: `Wind-turbine power curve. At {windSpeedCount, plural, one {{windSpeed} metre per second} other {{windSpeed} metres per second}} the turbine is in {region} and produces {power}. Cut-in is 3, rated speed is 12, and cut-out is 25 metres per second. The vertical scale is percentage of rated power.`,
              },
              {
                windSpeed: l,
                windSpeedCount: i.windSpeedMs,
                region: c,
                power: u,
              },
            ),
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e);
        return (0, E.jsx)(`div`, {
          children: (0, E.jsx)(s, {
            screenReaderContent: n.formatMessage({
              id: `learningBlock.windTurbine.controls.help`,
              defaultMessage: `Change wind speed to follow the operating point from no generation, through rising and rated output, to protective shutdown.`,
            }),
            children: (0, E.jsx)(d, {
              inputs: [
                l(
                  `wind_speed_ms`,
                  {
                    min: 0,
                    max: 30,
                    step: 0.1,
                    variable: n.formatMessage({
                      id: `learningBlock.windTurbine.controls.windSpeed`,
                      defaultMessage: `Wind speed`,
                    }),
                    unit: `m/s`,
                  },
                  e,
                  t,
                  {
                    value: i.windSpeedMs,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.windTurbine.controls.windSpeedAria`,
                      defaultMessage: `Wind speed in metres per second`,
                    }),
                    ariaValueText: n.formatMessage(
                      {
                        id: `learningBlock.windTurbine.controls.windSpeedValue`,
                        defaultMessage: `{speedCount, plural, one {{speed} metre per second} other {{speed} metres per second}}, {region}`,
                      },
                      {
                        speed: n.formatNumber(i.windSpeedMs, {
                          maximumFractionDigits: 1,
                        }),
                        speedCount: i.windSpeedMs,
                        region: O(i.region, n.formatMessage),
                      },
                    ),
                  },
                ),
              ],
            }),
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = k(n.powerKw, t),
          a = t.formatNumber(n.windSpeedMs, { maximumFractionDigits: 1 }),
          s =
            n.region === `below-cut-in`
              ? t.formatMessage(
                  {
                    id: `learningBlock.windTurbine.caption.belowCutIn`,
                    defaultMessage: `{speed} m/s is below cut-in: no generation`,
                  },
                  { speed: a },
                )
              : n.windSpeedMs === 3
                ? t.formatMessage(
                    {
                      id: `learningBlock.windTurbine.caption.cutIn`,
                      defaultMessage: `{speed} m/s reaches cut-in: generation begins`,
                    },
                    { speed: a },
                  )
                : n.region === `below-rated`
                  ? t.formatMessage(
                      {
                        id: `learningBlock.windTurbine.caption.belowRated`,
                        defaultMessage: `{speed} m/s produces {power}; output rises rapidly`,
                      },
                      { speed: a, power: i },
                    )
                  : n.region === `rated`
                    ? t.formatMessage(
                        {
                          id: `learningBlock.windTurbine.caption.rated`,
                          defaultMessage: `{speed} m/s produces {power}; pitch control holds the rating`,
                        },
                        { speed: a, power: i },
                      )
                    : n.windSpeedMs === 25
                      ? t.formatMessage(
                          {
                            id: `learningBlock.windTurbine.caption.cutOut`,
                            defaultMessage: `{speed} m/s reaches cut-out: protective shutdown limits loads`,
                          },
                          { speed: a },
                        )
                      : t.formatMessage(
                          {
                            id: `learningBlock.windTurbine.caption.aboveCutOut`,
                            defaultMessage: `{speed} m/s is above cut-out: the turbine remains shut down`,
                          },
                          { speed: a },
                        );
        return (0, E.jsx)(c, {
          reserveLines: 2,
          children: (0, E.jsx)(o, { children: s }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-e33588f42d13.js.map
