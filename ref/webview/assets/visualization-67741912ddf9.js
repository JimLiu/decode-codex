import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-c52682da7ea4.js";
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = `_standardPlot_1aljs_1`),
      (k = `_widePlot_1aljs_5`),
      (A = { standardPlot: O, widePlot: k }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (u(),
      r(),
      o(),
      f(),
      h(),
      _(),
      y(),
      x(),
      j(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-color-orange)`),
      (I = `var(--learning-block-accent)`),
      (L = 0.36),
      (R = w(`chlorophyllA`)),
      (z = w(`chlorophyllB`)),
      (B = w(`carotenoids`)),
      (V = [
        { from: 400, to: 450, fill: `var(--learning-block-color-purple)` },
        { from: 450, to: 500, fill: `var(--learning-block-color-blue)` },
        { from: 500, to: 570, fill: `var(--learning-block-color-green)` },
        { from: 570, to: 600, fill: `var(--learning-block-color-yellow)` },
        { from: 600, to: 630, fill: `var(--learning-block-color-orange)` },
        { from: 630, to: 700, fill: `var(--learning-block-color-pink)` },
      ]),
      (H = (e) => {
        switch (e) {
          case `violet-blue`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.violetBlue`,
              defaultMessage: `violet-blue`,
            });
          case `blue`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.blue`,
              defaultMessage: `blue`,
            });
          case `green`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.green`,
              defaultMessage: `green`,
            });
          case `yellow`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.yellow`,
              defaultMessage: `yellow`,
            });
          case `orange`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.orange`,
              defaultMessage: `orange`,
            });
          case `red`:
            return t({
              id: `learningBlock.photosyntheticPigmentSpectrum.region.red`,
              defaultMessage: `red`,
            });
        }
      }),
      (U = ({ values: e, setValues: t }) => {
        let r = i(),
          a = E(e),
          o = p([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.photosyntheticPigmentSpectrum.focus.all`,
                defaultMessage: `All pigments`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.photosyntheticPigmentSpectrum.focus.chlorophyllA`,
                defaultMessage: `Chlorophyll a`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.photosyntheticPigmentSpectrum.focus.chlorophyllB`,
                defaultMessage: `Chlorophyll b`,
              }),
            },
            {
              value: 3,
              label: r.formatMessage({
                id: `learningBlock.photosyntheticPigmentSpectrum.focus.carotenoids`,
                defaultMessage: `Carotenoids`,
              }),
            },
          ]);
        return (0, M.jsx)(c, {
          screenReaderContent: (0, M.jsx)(n, {
            id: `learningBlock.photosyntheticPigmentSpectrum.controls`,
            defaultMessage: `Select a wavelength and a pigment to compare relative light absorption. The curves stay fixed while the wavelength guide moves.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              m(`wavelength`, C, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.photosyntheticPigmentSpectrum.wavelength`,
                  defaultMessage: `Wavelength`,
                }),
                variableFormat: `text`,
                unit: `nm`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.photosyntheticPigmentSpectrum.wavelengthAria`,
                  defaultMessage: `Visible-light wavelength in nanometres`,
                }),
              }),
              m(`focus`, D, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.photosyntheticPigmentSpectrum.focus`,
                  defaultMessage: `Pigment`,
                }),
                variableFormat: `text`,
                options: o,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.photosyntheticPigmentSpectrum.focusAria`,
                  defaultMessage: `Pigment absorption curve to show`,
                }),
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        let t = i(),
          n = E(e),
          r = T(n.wavelength),
          a = t.formatMessage(H(S(n.wavelength))),
          o = (e) =>
            t.formatNumber(e, { style: `percent`, maximumFractionDigits: 0 }),
          c =
            n.focus === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.photosyntheticPigmentSpectrum.caption.all`,
                    defaultMessage: `{wavelength} nm · {region} · Chl a {a} · Chl b {b} · carotenoids {carotenoids}`,
                  },
                  {
                    wavelength: t.formatNumber(n.wavelength),
                    region: a,
                    a: o(r.chlorophyllA),
                    b: o(r.chlorophyllB),
                    carotenoids: o(r.carotenoids),
                  },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.photosyntheticPigmentSpectrum.caption.focused`,
                    defaultMessage: `{wavelength} nm · {region} · {pigment} {value} relative absorption`,
                  },
                  {
                    wavelength: t.formatNumber(n.wavelength),
                    region: a,
                    pigment: t.formatMessage(
                      n.focus === 1
                        ? {
                            id: `learningBlock.photosyntheticPigmentSpectrum.focus.chlorophyllA`,
                            defaultMessage: `Chlorophyll a`,
                            description: `Option that focuses the chlorophyll a absorption curve.`,
                          }
                        : n.focus === 2
                          ? {
                              id: `learningBlock.photosyntheticPigmentSpectrum.focus.chlorophyllB`,
                              defaultMessage: `Chlorophyll b`,
                              description: `Option that focuses the chlorophyll b absorption curve.`,
                            }
                          : {
                              id: `learningBlock.photosyntheticPigmentSpectrum.focus.carotenoids`,
                              defaultMessage: `Carotenoids`,
                              description: `Option that focuses the carotenoid absorption curve.`,
                            },
                    ),
                    value: o(
                      n.focus === 1
                        ? r.chlorophyllA
                        : n.focus === 2
                          ? r.chlorophyllB
                          : r.carotenoids,
                    ),
                  },
                );
        return (0, M.jsx)(l, {
          reserveLines: 2,
          children: (0, M.jsx)(s, { content: c }),
        });
      }),
      (G = ({ values: e, presentationMode: n }) => {
        let r = i(),
          a = n === `thumbnail`,
          o = E(e),
          s = T(o.wavelength),
          c = r.formatMessage(H(S(o.wavelength))),
          l = (e) => (o.focus === 0 || o.focus === e ? 1 : L),
          u = (e) => o.focus === e,
          f = (e) =>
            r.formatNumber(e, { style: `percent`, maximumFractionDigits: 0 }),
          p = [
            ...V.map(({ from: e, to: t, fill: n }) => ({
              kind: `polyline`,
              points: [
                { x: e, y: -0.12 },
                { x: t, y: -0.12 },
                { x: t, y: -0.04 },
                { x: e, y: -0.04 },
              ],
              closed: !0,
              fill: n,
              stroke: `transparent`,
              opacity: 0.76,
            })),
            {
              id: `chlorophyll-a`,
              kind: `polyline`,
              points: R,
              stroke: N,
              strokeWidth: u(1) ? 2.7 : 2.3,
              opacity: l(1),
            },
            {
              id: `chlorophyll-b`,
              kind: `polyline`,
              points: z,
              stroke: P,
              strokeWidth: u(2) ? 2.5 : 2.1,
              strokeDasharray: `6 2`,
              opacity: l(2),
            },
            {
              id: `carotenoids`,
              kind: `polyline`,
              points: B,
              stroke: F,
              strokeWidth: u(3) ? 2.5 : 2.1,
              strokeDasharray: `2 2`,
              opacity: l(3),
            },
          ],
          m = r.formatMessage({
            id: `learningBlock.photosyntheticPigmentSpectrum.legend.chlorophyllA`,
            defaultMessage: `Chl a`,
          }),
          h = r.formatMessage({
            id: `learningBlock.photosyntheticPigmentSpectrum.legend.chlorophyllB`,
            defaultMessage: `Chl b`,
          }),
          g = r.formatMessage({
            id: `learningBlock.photosyntheticPigmentSpectrum.legend.carotenoids`,
            defaultMessage: `Carot.`,
          }),
          _ = a
            ? void 0
            : [
                { label: m, stroke: N, active: o.focus === 0 || u(1) },
                {
                  label: h,
                  stroke: P,
                  strokeDasharray: `6 2`,
                  active: o.focus === 0 || u(2),
                },
                {
                  label: g,
                  stroke: F,
                  strokeDasharray: `2 2`,
                  active: o.focus === 0 || u(3),
                },
              ],
          y = (e, i = !1) => {
            let l = i
              ? [
                  ...(o.focus === 0 || u(1)
                    ? [
                        {
                          from: { x: 665, y: T(665).chlorophyllA },
                          to: { x: 665, y: T(665).chlorophyllA },
                          label: m,
                          labelStyle: `background_text`,
                          labelPlacement: `above`,
                          labelOffsetPx: 2,
                          stroke: `transparent`,
                          strokeWidth: 0,
                        },
                      ]
                    : []),
                  ...(o.focus === 0 || u(2)
                    ? [
                        {
                          from: { x: 645, y: T(645).chlorophyllB },
                          to: { x: 645, y: T(645).chlorophyllB },
                          label: h,
                          labelStyle: `background_text`,
                          labelPlacement: `left`,
                          labelOffsetPx: 5,
                          stroke: `transparent`,
                          strokeWidth: 0,
                        },
                      ]
                    : []),
                  ...(o.focus === 0 || u(3)
                    ? [
                        {
                          from: { x: 485, y: T(485).carotenoids },
                          to: { x: 485, y: T(485).carotenoids },
                          label: g,
                          labelStyle: `background_text`,
                          labelPlacement: `right`,
                          labelOffsetPx: 5,
                          stroke: `transparent`,
                          strokeWidth: 0,
                        },
                      ]
                    : []),
                ]
              : [];
            return (0, M.jsx)(v, {
              ...b(n),
              className: e,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 400, xMax: 700, yMin: -0.12, yMax: 1.08 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: p,
              segments: [
                {
                  from: { x: o.wavelength, y: -0.12 },
                  to: { x: o.wavelength, y: 1.02 },
                  kind: `guide`,
                  stroke: I,
                  strokeWidth: a ? 1.2 : 1.4,
                  strokeDasharray: `4 3`,
                },
                ...l,
              ],
              points: [
                ...(o.focus === 0 || u(1)
                  ? [
                      {
                        x: o.wavelength,
                        y: s.chlorophyllA,
                        appearance: {
                          fill: N,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: 1.4,
                          radius: a ? 3.2 : 4,
                        },
                      },
                    ]
                  : []),
                ...(o.focus === 0 || u(2)
                  ? [
                      {
                        x: o.wavelength,
                        y: s.chlorophyllB,
                        appearance: {
                          fill: P,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: 1.4,
                          radius: a ? 3.2 : 4,
                        },
                      },
                    ]
                  : []),
                ...(o.focus === 0 || u(3)
                  ? [
                      {
                        x: o.wavelength,
                        y: s.carotenoids,
                        appearance: {
                          fill: F,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: 1.4,
                          radius: a ? 3.2 : 4,
                        },
                      },
                    ]
                  : []),
              ],
              legend: i ? void 0 : _,
              ariaLabel: r.formatMessage(
                {
                  id: `learningBlock.photosyntheticPigmentSpectrum.visualization`,
                  defaultMessage: `Pigment absorption spectrum from 400 to 700 nanometres. {focus} At {wavelengthCount, plural, one {{wavelength} nanometre} other {{wavelength} nanometres}} in the {region} region, chlorophyll a absorbs {a}, chlorophyll b {b}, and carotenoids {carotenoids} on a relative scale. These are absorption values, not a photosynthetic rate.`,
                },
                {
                  wavelengthCount: d(o.wavelength, {
                    maximumFractionDigits: 3,
                  }),
                  wavelength: r.formatNumber(o.wavelength),
                  region: c,
                  focus: r.formatMessage(
                    o.focus === 0
                      ? t({
                          id: `learningBlock.photosyntheticPigmentSpectrum.aria.all`,
                          defaultMessage: `All three curves are shown.`,
                        })
                      : o.focus === 1
                        ? t({
                            id: `learningBlock.photosyntheticPigmentSpectrum.aria.chlorophyllA`,
                            defaultMessage: `Chlorophyll a is highlighted; the other curves remain as context.`,
                          })
                        : o.focus === 2
                          ? t({
                              id: `learningBlock.photosyntheticPigmentSpectrum.aria.chlorophyllB`,
                              defaultMessage: `Chlorophyll b is highlighted; the other curves remain as context.`,
                            })
                          : t({
                              id: `learningBlock.photosyntheticPigmentSpectrum.aria.carotenoids`,
                              defaultMessage: `Carotenoids are highlighted; the other curves remain as context.`,
                            }),
                  ),
                  a: f(s.chlorophyllA),
                  b: f(s.chlorophyllB),
                  carotenoids: f(s.carotenoids),
                },
              ),
              showCoordinateTooltip: !1,
              seriesStrokeWidthScale: a ? 1.75 : 1,
              xAxisLabel: a
                ? void 0
                : r.formatMessage({
                    id: `learningBlock.photosyntheticPigmentSpectrum.axis.wavelength`,
                    defaultMessage: `Wavelength (nm)`,
                  }),
              yAxisLabel: a
                ? void 0
                : r.formatMessage({
                    id: `learningBlock.photosyntheticPigmentSpectrum.axis.absorption`,
                    defaultMessage: `Relative absorption`,
                  }),
            });
          };
        return a
          ? y()
          : (0, M.jsxs)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: `w-full`,
              children: [y(A.standardPlot, !0), y(A.widePlot)],
            });
      }));
  }))();
}
K();
export {
  W as PhotosyntheticPigmentSpectrumCaption,
  U as PhotosyntheticPigmentSpectrumControls,
  G as PhotosyntheticPigmentSpectrumVisualization,
};
//# sourceMappingURL=visualization-67741912ddf9.js.map
