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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as _, i as v, r as y } from "./model-43a9f02da387.js";
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      v(),
      (b = i()),
      (x = `var(--learning-block-color-primary)`),
      (S = `var(--learning-block-color-companion)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--text-secondary)`),
      (T = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 4,
          signDisplay: `exceptZero`,
        })),
      (E = ({ values: e, setValues: n }) => {
        let i = r(),
          o = _(e);
        return (0, b.jsx)(l, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.densityDependence.controlsHelp`,
            defaultMessage: `Change the population density index to compare density-dependent and density-independent per-capita growth. The density-dependent rate is positive below carrying capacity, zero at carrying capacity, and negative above it.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.densityDependence.densityControl`,
                  defaultMessage: `Density index`,
                }),
                min: 1,
                max: o.carrying_capacity * 2,
                step: 0.5,
                value: o.current_density,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.densityDependence.densityControlAria`,
                  defaultMessage: `Current population density index`,
                }),
                onChange: (e) => {
                  n(
                    { ...o, current_density: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i = t.formatNumber(n.currentDensity, { maximumFractionDigits: 2 }),
          a = T(t, n.densityDependentRate),
          o = t.formatNumber(n.carryingCapacity, { maximumFractionDigits: 0 }),
          s =
            n.state === `growing`
              ? t.formatMessage(
                  {
                    id: `learningBlock.densityDependence.captionGrowing`,
                    defaultMessage: `Below K = {capacity}: weaker crowding; {rate} per capita, density {density} grows`,
                  },
                  { density: i, rate: a, capacity: o },
                )
              : n.state === `stable`
                ? t.formatMessage(
                    {
                      id: `learningBlock.densityDependence.captionStable`,
                      defaultMessage: `At K = {capacity}: {rate} per capita; births balance deaths`,
                    },
                    { rate: a, capacity: o },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.densityDependence.captionDeclining`,
                      defaultMessage: `Above K = {capacity}: stronger crowding; {rate} per capita, density {density} declines`,
                    },
                    { density: i, rate: a, capacity: o },
                  );
        return (0, b.jsx)(u, {
          reserveLines: 2,
          children: (0, b.jsx)(c, { content: s }),
        });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = y(e),
          a = t === `thumbnail`,
          o = i.carryingCapacity * 2,
          s = -i.intrinsicGrowthRate * 1.15,
          c = i.intrinsicGrowthRate * 1.3,
          l = T(n, i.densityDependentRate),
          u = [
            {
              from: { x: i.currentDensity, y: 0 },
              to: { x: i.currentDensity, y: i.densityDependentRate },
              kind: `guide`,
              stroke: C,
              strokeWidth: a ? 2.2 : 1.3,
              strokeDasharray: a ? `4 2` : `4 3`,
            },
            {
              from: { x: 0, y: i.densityDependentRate },
              to: { x: i.currentDensity, y: i.densityDependentRate },
              kind: `guide`,
              stroke: C,
              strokeWidth: a ? 1.8 : 1.1,
              strokeDasharray: a ? `3 2` : `3 4`,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: i.carryingCapacity, y: 0 },
                    to: { x: i.carryingCapacity, y: 0 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `K`,
                    labelPlacement: `above`,
                    labelStyle: `background_text`,
                    labelOffsetPx: 5,
                  },
                  {
                    from: {
                      x: i.carryingCapacity * 1.15,
                      y: i.densityIndependentRate,
                    },
                    to: {
                      x: i.carryingCapacity * 1.9,
                      y: i.densityIndependentRate,
                    },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.densityDependence.independentLineLabel`,
                      defaultMessage: `Independent rate`,
                    }),
                    labelPlacement: `above`,
                    labelStyle: `foreground_text`,
                    labelOffsetPx: 5,
                  },
                  {
                    from: {
                      x: i.carryingCapacity * 1.3,
                      y: -i.intrinsicGrowthRate * 0.3,
                    },
                    to: {
                      x: i.carryingCapacity * 1.9,
                      y: -i.intrinsicGrowthRate * 0.9,
                    },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.densityDependence.dependentLineLabel`,
                      defaultMessage: `Dependent rate`,
                    }),
                    labelPlacement: `below`,
                    labelStyle: `foreground_text`,
                    labelOffsetPx: 6,
                  },
                ]),
          ],
          d = {
            capacity: n.formatNumber(i.carryingCapacity),
            density: n.formatNumber(i.currentDensity, {
              maximumFractionDigits: 2,
            }),
            rate: l,
          },
          f =
            i.state === `growing`
              ? n.formatMessage(
                  {
                    id: `learningBlock.densityDependence.visualizationAriaGrowing`,
                    defaultMessage: `Per-capita population growth versus an illustrative population density index. The density-dependent line falls and crosses zero at carrying capacity {capacity}. At density index {density}, per-capita growth is {rate} and the population grows. The density-independent reference stays constant as density changes.`,
                  },
                  d,
                )
              : i.state === `stable`
                ? n.formatMessage(
                    {
                      id: `learningBlock.densityDependence.visualizationAriaStable`,
                      defaultMessage: `Per-capita population growth versus an illustrative population density index. The density-dependent line falls and crosses zero at carrying capacity {capacity}. At density index {density}, per-capita growth is {rate} and the population is stable. The density-independent reference stays constant as density changes.`,
                    },
                    d,
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.densityDependence.visualizationAriaDeclining`,
                      defaultMessage: `Per-capita population growth versus an illustrative population density index. The density-dependent line falls and crosses zero at carrying capacity {capacity}. At density index {density}, per-capita growth is {rate} and the population declines. The density-independent reference stays constant as density changes.`,
                    },
                    d,
                  ),
          p = () =>
            (0, b.jsx)(m, {
              ...g(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: o, yMin: s, yMax: c },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `density-dependent`,
                  kind: `line-segment`,
                  from: { x: 0, y: i.intrinsicGrowthRate },
                  to: { x: o, y: -i.intrinsicGrowthRate },
                  stroke: x,
                  strokeWidth: a ? 4 : 2.4,
                },
                {
                  id: `density-independent`,
                  kind: `line-segment`,
                  from: { x: 0, y: i.densityIndependentRate },
                  to: { x: o, y: i.densityIndependentRate },
                  stroke: S,
                  strokeWidth: a ? 3.2 : 2,
                  strokeDasharray: a ? `6 3` : `7 4`,
                },
                {
                  id: `zero-growth`,
                  kind: `line-segment`,
                  from: { x: 0, y: 0 },
                  to: { x: o, y: 0 },
                  stroke: w,
                  strokeWidth: a ? 2.6 : 1.4,
                },
              ],
              segments: u,
              points: [
                {
                  x: i.carryingCapacity,
                  y: 0,
                  appearance: {
                    fill: x,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.4,
                    radius: a ? 6 : 3.8,
                  },
                },
                {
                  x: i.currentDensity,
                  y: i.densityDependentRate,
                  appearance: {
                    fill: C,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: a ? 1.4 : 1.5,
                    radius: a ? 6.5 : 4.6,
                  },
                },
              ],
              ariaLabel: f,
              showCoordinateTooltip: !1,
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.densityDependence.xAxis`,
                    defaultMessage: `Population density index`,
                  }),
              xAxisLabelPlacement: `frame`,
              yAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.densityDependence.yAxis`,
                    defaultMessage: `Per-capita growth rate`,
                  }),
              xAxisLabelStyle: `foreground_text`,
              yAxisLabelStyle: `foreground_text`,
            });
        return a
          ? p()
          : (0, b.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `w-full`,
              children: p(),
            });
      }));
  }))();
}
k();
export {
  D as DensityDependenceCaption,
  E as DensityDependenceControls,
  O as DensityDependenceVisualization,
};
//# sourceMappingURL=visualization-5439509238d0.js.map
