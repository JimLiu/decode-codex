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
  a as _,
  i as v,
  n as y,
  r as b,
  t as x,
} from "./model-4e2972a7ab7b.js";
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      (S = i()),
      (C = 700),
      (w = (e) => b + 500 - e),
      (T = (e, t) => {
        switch (t) {
          case `alkane`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.class.alkane`,
              defaultMessage: `Alkane`,
            });
          case `alcohol`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.class.alcohol`,
              defaultMessage: `Alcohol`,
            });
          case `ketone`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.class.ketone`,
              defaultMessage: `Ketone`,
            });
          case `carboxylic acid`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.class.carboxylicAcid`,
              defaultMessage: `Carboxylic acid`,
            });
          case `nitrile`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.class.nitrile`,
              defaultMessage: `Nitrile`,
            });
        }
      }),
      (E = (e, t) => {
        switch (t) {
          case `alcohol`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.band.alcoholOh`,
              defaultMessage: `broad O-H · 3200-3600`,
            });
          case `ketone`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.band.carbonyl`,
              defaultMessage: `strong C=O · ~1715`,
            });
          case `carboxylic acid`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.band.acidSignatures`,
              defaultMessage: `very broad O-H · 2500-3300 + strong C=O · ~1710`,
            });
          case `nitrile`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.band.nitrile`,
              defaultMessage: `narrow C≡N · ~2240`,
            });
          case `alkane`:
            return e.formatMessage({
              id: `learningBlock.irSpectroscopy.band.noDiagnostic`,
              defaultMessage: `no O-H, C=O, or C≡N`,
            });
        }
      }),
      (D = (e) => {
        switch (e) {
          case `alkane`:
            return (0, S.jsx)(t, {
              id: `learningBlock.irSpectroscopy.caption.alkane`,
              defaultMessage: `Alkane: sp³ C-H near 2850-3000 cm⁻¹; no O-H, C=O, or C≡N band`,
            });
          case `alcohol`:
            return (0, S.jsx)(t, {
              id: `learningBlock.irSpectroscopy.caption.alcohol`,
              defaultMessage: `Alcohol: broad O-H at 3200-3600 cm⁻¹; no strong carbonyl band`,
            });
          case `ketone`:
            return (0, S.jsx)(t, {
              id: `learningBlock.irSpectroscopy.caption.ketone`,
              defaultMessage: `Ketone: sharp, strong C=O near 1715 cm⁻¹; no broad O-H band`,
            });
          case `carboxylic acid`:
            return (0, S.jsx)(t, {
              id: `learningBlock.irSpectroscopy.caption.carboxylicAcid`,
              defaultMessage: `Carboxylic acid: very broad O-H across 2500-3300 cm⁻¹ and strong C=O near 1710 cm⁻¹`,
            });
          case `nitrile`:
            return (0, S.jsx)(t, {
              id: `learningBlock.irSpectroscopy.caption.nitrile`,
              defaultMessage: `Nitrile: narrow C≡N near 2240 cm⁻¹; no O-H or strong C=O band`,
            });
        }
      }),
      (O = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = v(e),
          o = n === `thumbnail`,
          s = Array.from({ length: 701 }, (e, t) => {
            let n = b - ((b - 500) * t) / C;
            return { x: w(n), y: a.transmittanceAt(n) };
          }),
          c = i.formatMessage(
            {
              id: `learningBlock.irSpectroscopy.visualizationAriaLabel`,
              defaultMessage: `{molecularClass} infrared spectrum. Wavenumber decreases from 4000 at the left to 500 inverse centimeters at the right, and downward bands mean stronger absorption. {diagnostic}. Ordinary sp³ C-H stretches remain near 2850 to 3000 inverse centimeters. The crowded pattern below 1500 inverse centimeters is the compound-specific fingerprint region.`,
            },
            {
              molecularClass: T(i, a.molecularClass),
              diagnostic: E(i, a.molecularClass),
            },
          ),
          l = a.diagnosticBands.map((e) => ({
            from: { x: w(e.center), y: 95 },
            to: {
              x: w(e.center),
              y: Math.min(90, a.transmittanceAt(e.center) + 5),
            },
            kind: `guide`,
            stroke: `var(--learning-block-accent)`,
            strokeDasharray: `3 4`,
            strokeWidth: 1.4,
            opacity: 0.8,
          })),
          u = (0, S.jsx)(g, {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 500, xMax: 4e3, yMin: 0, yMax: 115 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `ir-transmittance`,
                kind: `polyline`,
                points: s,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: o ? 3.4 : 2.6,
              },
            ],
            polygons: [
              {
                kind: `highlight`,
                points: [
                  { x: w(x), y: 0 },
                  { x: w(500), y: 0 },
                  { x: w(500), y: 100 },
                  { x: w(x), y: 100 },
                ],
                fill: `var(--learning-block-accent-surface)`,
                opacity: o ? 0.18 : 0.1,
              },
            ],
            segments: [
              {
                from: { x: w(x), y: 0 },
                to: { x: w(x), y: 100 },
                kind: `guide`,
                stroke: `var(--text-tertiary)`,
                strokeDasharray: `4 4`,
                strokeWidth: o ? 1.5 : 1.2,
                opacity: 0.75,
              },
              ...l,
            ],
            presentationMode: n,
            ariaLabel: c,
            showCoordinateTooltip: !1,
            formatTickValue: (e, t) =>
              i.formatNumber(t === `x` ? w(e) : e, { useGrouping: !1 }),
            xAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.irSpectroscopy.wavenumberLabel`,
                  defaultMessage: `Wavenumber (cm⁻¹)`,
                }),
            yAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.irSpectroscopy.transmittanceLabel`,
                  defaultMessage: `Transmittance (%)`,
                }),
            className: o ? `h-full` : void 0,
          });
        return o
          ? (0, S.jsx)(`div`, {
              className: `text-token-text-primary relative h-full min-h-[80px] w-full`,
              children: u,
            })
          : (0, S.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full min-w-0 flex-col gap-1`,
              children: [
                (0, S.jsxs)(`div`, {
                  className: `text-token-text-secondary flex min-w-0 items-start justify-between gap-3 text-xs font-semibold`,
                  children: [
                    (0, S.jsx)(`span`, {
                      children: (0, S.jsx)(t, {
                        id: `learningBlock.irSpectroscopy.functionalRegion`,
                        defaultMessage: `functional-group region`,
                      }),
                    }),
                    (0, S.jsx)(`span`, {
                      className: `text-right`,
                      children: (0, S.jsx)(t, {
                        id: `learningBlock.irSpectroscopy.fingerprintRegion`,
                        defaultMessage: `fingerprint · compound-specific`,
                      }),
                    }),
                  ],
                }),
                (0, S.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-primary font-semibold`,
                      children: E(i, a.molecularClass),
                    }),
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: (0, S.jsx)(t, {
                        id: `learningBlock.irSpectroscopy.chLabel`,
                        defaultMessage: `sp³ C-H · 2850-3000`,
                      }),
                    }),
                  ],
                }),
                u,
              ],
            });
      }),
      (k = ({ values: e, setValues: n }) => {
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.irSpectroscopy.molecularClassControl`,
            defaultMessage: `Class`,
          }),
          c = f(y.allowedValues.map((e, t) => ({ value: t, label: T(i, e) })));
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.irSpectroscopy.controlHelp`,
            defaultMessage: `Choose a molecular class to compare its diagnostic IR absorptions. Downward bands represent absorption; the crowded pattern below 1500 inverse centimeters is the compound-specific fingerprint region.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: c.length - 1,
                step: 1,
                value: y.allowedValues.indexOf(o.molecularClass),
                options: c,
                variable: s,
                variableFormat: `text`,
                ariaLabel: s,
                onChange: (e) => {
                  let t = y.allowedValues[Math.round(e)];
                  t &&
                    n(
                      { initial_molecular_class: t },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = v(e);
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, { children: D(t.molecularClass) }),
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-11b7129b8401.js.map
