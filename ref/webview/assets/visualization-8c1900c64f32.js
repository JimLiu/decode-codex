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
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./model-fc6b1e7ecc32.js";
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      v(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-accent)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (O = x()),
      (k = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (A = (e, t, n) => ({
        kind: `highlight`,
        fill: n,
        opacity: 0.12,
        points: [
          { x: e, y: 0 },
          ...O.filter((n) => n.x >= e && n.x <= t),
          { x: t, y: 0 },
        ],
      })),
      (j = ({ values: e, setValues: n }) => {
        let i = r(),
          o = _(e);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.fisheriesAndMaximumSustainableYield.controls.description`,
            defaultMessage: `Change fishing effort to trace long-run sustainable catch. Catch rises toward maximum sustainable yield, then falls as extra effort depletes the stock.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ...S,
                value: o.fishingEffort,
                variable: i.formatMessage({
                  id: `learningBlock.fisheriesAndMaximumSustainableYield.controls.effort`,
                  defaultMessage: `Fishing effort`,
                }),
                variableFormat: `text`,
                unit: i.formatMessage({
                  id: `learningBlock.fisheriesAndMaximumSustainableYield.controls.effortUnit`,
                  defaultMessage: `index`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.fisheriesAndMaximumSustainableYield.controls.effortAria`,
                  defaultMessage: `Fishing effort index`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.fisheriesAndMaximumSustainableYield.controls.effortValue`,
                    defaultMessage: `Fishing effort {effort} of 100`,
                  },
                  { effort: k(i, o.fishingEffort) },
                ),
                onChange: (e) =>
                  n(
                    { fishingEffort: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i =
            n.state === `overfishing`
              ? t.formatMessage(
                  {
                    id: `learningBlock.fisheriesAndMaximumSustainableYield.caption.overfishing`,
                    defaultMessage: `Overfishing: {catch}% of MSY with less stock than the equal-catch low-effort state`,
                  },
                  { catch: k(t, n.sustainableCatchPercentMsy) },
                )
              : n.state === `msy`
                ? t.formatMessage(
                    {
                      id: `learningBlock.fisheriesAndMaximumSustainableYield.caption.msy`,
                      defaultMessage: `MSY: the maximum long-run catch, with {biomass}% stock in this logistic model`,
                    },
                    { biomass: k(t, n.biomassPercentK) },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.fisheriesAndMaximumSustainableYield.caption.low`,
                      defaultMessage: `Low effort: {catch}% of MSY with more stock than the equal-catch overfishing state`,
                    },
                    { catch: k(t, n.sustainableCatchPercentMsy) },
                  );
        return (0, C.jsx)(u, { children: (0, C.jsx)(c, { content: i }) });
      }),
      (N = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = y(e),
          o = n === `thumbnail`,
          s = a.state !== `msy`,
          c = i.formatMessage({
            id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.lowEffort`,
            defaultMessage: `Low effort`,
          }),
          l = i.formatMessage({
            id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.overfishing`,
            defaultMessage: `Overfishing`,
          }),
          u = i.formatMessage({
            id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.msy`,
            defaultMessage: `MSY`,
          }),
          d = [
            {
              from: { x: 0, y: 100 },
              to: { x: 50, y: 100 },
              kind: `guide`,
              stroke: D,
              strokeWidth: o ? 2.4 : 1.1,
              strokeDasharray: o ? `8 5` : `4 4`,
            },
            {
              from: { x: 50, y: 0 },
              to: { x: 50, y: 100 },
              kind: `guide`,
              stroke: D,
              strokeWidth: o ? 2.4 : 1.1,
              strokeDasharray: o ? `8 5` : `4 4`,
            },
            {
              from: { x: a.fishingEffort, y: 0 },
              to: { x: a.fishingEffort, y: a.sustainableCatchPercentMsy },
              kind: `guide`,
              stroke: T,
              strokeWidth: o ? 2.8 : 1.2,
              strokeDasharray: o ? `8 4` : `3 3`,
            },
            ...(s
              ? [
                  {
                    from: { x: a.matchingEffort, y: 0 },
                    to: {
                      x: a.matchingEffort,
                      y: a.sustainableCatchPercentMsy,
                    },
                    kind: `guide`,
                    stroke: E,
                    strokeWidth: o ? 2.4 : 1,
                    strokeDasharray: o ? `5 5` : `2 4`,
                  },
                  {
                    from: {
                      x: Math.min(a.fishingEffort, a.matchingEffort),
                      y: a.sustainableCatchPercentMsy,
                    },
                    to: {
                      x: Math.max(a.fishingEffort, a.matchingEffort),
                      y: a.sustainableCatchPercentMsy,
                    },
                    kind: `guide`,
                    stroke: E,
                    strokeWidth: o ? 2.4 : 1,
                    strokeDasharray: o ? `5 5` : `2 4`,
                  },
                ]
              : []),
            ...(o
              ? []
              : [
                  {
                    from: { x: 8, y: 8 },
                    to: { x: 42, y: 8 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: c,
                    labelPlacement: `above`,
                  },
                  {
                    from: { x: 58, y: 8 },
                    to: { x: 92, y: 8 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: l,
                    labelPlacement: `above`,
                  },
                ]),
          ],
          f = (0, C.jsx)(m, {
            ...g(n),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 116 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: [
              A(0, 50, `var(--learning-block-color-secondary)`),
              A(50, 100, `var(--learning-block-color-companion)`),
            ],
            series: [
              {
                id: `sustainable-yield`,
                kind: `polyline`,
                points: O,
                stroke: w,
                strokeWidth: o ? 7 : 2.8,
              },
            ],
            segments: d,
            points: [
              ...(s
                ? [
                    {
                      x: a.matchingEffort,
                      y: b(a.matchingEffort),
                      appearance: {
                        fill: E,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: o ? 3.6 : 1.4,
                        radius: o ? 10 : 4,
                      },
                    },
                  ]
                : []),
              {
                x: a.fishingEffort,
                y: a.sustainableCatchPercentMsy,
                label: !o && a.state === `msy` ? u : void 0,
                labelPosition: `right`,
                appearance: {
                  fill: T,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: o ? 4 : 1.6,
                  radius: o ? 12 : 4.8,
                },
              },
              ...(a.state === `msy`
                ? []
                : [
                    {
                      x: 50,
                      y: 100,
                      label: o ? void 0 : u,
                      labelPosition: `right`,
                      appearance: {
                        fill: w,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: o ? 3.6 : 1.4,
                        radius: o ? 10 : 4.2,
                      },
                    },
                  ]),
            ],
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.aria`,
                defaultMessage: `Sustainable-yield curve. Fishing effort {effort} gives long-run catch {catchCount, plural, one {{catch} percent} other {{catch} percent}} of maximum sustainable yield and leaves {biomassCount, plural, one {{biomass} percent} other {{biomass} percent}} of carrying capacity. The peak is at effort 50, where biomass is half of capacity. The same catch also occurs at effort {matchingEffort}, leaving {matchingBiomassCount, plural, one {{matchingBiomass} percent} other {{matchingBiomass} percent}} of capacity.`,
              },
              {
                catchCount: Math.round(a.sustainableCatchPercentMsy),
                biomassCount: Math.round(a.biomassPercentK),
                matchingBiomassCount: Math.round(a.matchingBiomassPercentK),
                effort: k(i, a.fishingEffort),
                catch: k(i, a.sustainableCatchPercentMsy),
                biomass: k(i, a.biomassPercentK),
                matchingEffort: k(i, a.matchingEffort),
                matchingBiomass: k(i, a.matchingBiomassPercentK),
              },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.xAxis`,
                  defaultMessage: `Fishing effort`,
                }),
            yAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.fisheriesAndMaximumSustainableYield.chart.yAxis`,
                  defaultMessage: `Catch (% MSY)`,
                }),
          });
        return o
          ? f
          : (0, C.jsxs)(`div`, {
              className: `text-token-text-primary w-full`,
              children: [
                f,
                (0, C.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-3`,
                  "aria-hidden": `true`,
                  children: [
                    (0, C.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, C.jsx)(`div`, {
                          className: `text-token-text-secondary mb-1 text-xs font-semibold`,
                          children: (0, C.jsx)(t, {
                            id: `learningBlock.fisheriesAndMaximumSustainableYield.stock.selected`,
                            defaultMessage: `Selected stock {biomass}%`,
                            values: { biomass: k(i, a.biomassPercentK) },
                          }),
                        }),
                        (0, C.jsx)(`div`, {
                          className: `bg-token-bg-tertiary h-2 w-full overflow-hidden rounded-full`,
                          children: (0, C.jsx)(`div`, {
                            className: `h-full rounded-full bg-[var(--learning-block-accent)]`,
                            style: { width: `${a.biomassPercentK}%` },
                          }),
                        }),
                      ],
                    }),
                    (0, C.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, C.jsx)(`div`, {
                          className: `text-token-text-secondary mb-1 text-xs font-semibold`,
                          children: (0, C.jsx)(t, {
                            id: `learningBlock.fisheriesAndMaximumSustainableYield.stock.sameCatch`,
                            defaultMessage: `Same-catch stock {biomass}%`,
                            values: {
                              biomass: k(i, a.matchingBiomassPercentK),
                            },
                          }),
                        }),
                        (0, C.jsx)(`div`, {
                          className: `bg-token-bg-tertiary h-2 w-full overflow-hidden rounded-full`,
                          children: (0, C.jsx)(`div`, {
                            className: `h-full rounded-full bg-[var(--learning-block-color-companion)]`,
                            style: { width: `${a.matchingBiomassPercentK}%` },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
P();
export {
  M as FisheriesAndMaximumSustainableYieldCaption,
  j as FisheriesAndMaximumSustainableYieldControls,
  N as FisheriesAndMaximumSustainableYieldVisualization,
};
//# sourceMappingURL=visualization-8c1900c64f32.js.map
