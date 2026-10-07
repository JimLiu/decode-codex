import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { i as v, n as y, r as b } from "./model-e9f5407ef986.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (l(),
      n(),
      _(),
      a(),
      f(),
      m(),
      b(),
      (x = i()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-companion)`),
      (w = `var(--learning-block-color-third)`),
      (T = t({
        visualAria: {
          id: `learningBlocks.frequencySpectrumV4.visualAria`,
          defaultMessage: `Time-domain signal over {seconds} seconds and one-sided magnitude spectrum. The fundamental is {fundamentalCount, plural, one {{fundamental} hertz} other {{fundamental} hertz}} with magnitude 1. The second harmonic is {harmonicCount, plural, one {{harmonic} hertz} other {{harmonic} hertz}} with magnitude {magnitude}.`,
        },
        visualAriaSingleTone: {
          id: `learningBlocks.frequencySpectrumV4.visualAriaSingleTone`,
          defaultMessage: `One sinusoid over {seconds} seconds and its one-sided magnitude spectrum. The fundamental is {fundamentalCount, plural, one {{fundamental} hertz} other {{fundamental} hertz}} with magnitude 1.`,
        },
        captionTwoLines: {
          id: `learningBlocks.frequencySpectrumV4.captionTwoLines`,
          defaultMessage: `{fundamental} Hz at magnitude 1 + {harmonic} Hz at magnitude {magnitude}`,
        },
        captionOneLine: {
          id: `learningBlocks.frequencySpectrumV4.captionOneLine`,
          defaultMessage: `One sinusoid: {fundamental} Hz at magnitude 1`,
        },
      })),
      (E = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (D = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = y(t),
          a = e === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = g({
            disabled: e === `thumbnail`,
            minWidth: 448,
          }),
          c = v(i.fundamentalHz, 1),
          l = v(i.harmonicHz, i.harmonicMagnitude),
          d = c.map((e, t) => ({ x: e.x, y: e.y + l[t].y })),
          f = [
            {
              kind: `polyline`,
              id: `fundamental`,
              points: c,
              stroke: C,
              strokeWidth: a ? 4 : 1.8,
              strokeDasharray: `5 3`,
            },
            ...(i.hasHarmonic
              ? [
                  {
                    kind: `polyline`,
                    id: `harmonic`,
                    points: l,
                    stroke: w,
                    strokeWidth: a ? 4 : 1.8,
                    strokeDasharray: `3 3`,
                  },
                ]
              : []),
            {
              kind: `polyline`,
              id: `sum`,
              points: d,
              stroke: S,
              strokeWidth: a ? 5 : 2.6,
            },
          ],
          p = [
            {
              kind: `line-segment`,
              id: `fundamental-stem`,
              from: { x: i.fundamentalHz, y: 0 },
              to: { x: i.fundamentalHz, y: 1 },
              stroke: C,
              strokeWidth: a ? 5 : 3.2,
            },
            {
              kind: `point-collection`,
              id: `fundamental-tip`,
              points: [{ x: i.fundamentalHz, y: 1 }],
              stroke: C,
              fill: C,
              radius: a ? 4.5 : 3.6,
            },
            ...(i.hasHarmonic
              ? [
                  {
                    kind: `line-segment`,
                    id: `harmonic-stem`,
                    from: { x: i.harmonicHz, y: 0 },
                    to: { x: i.harmonicHz, y: i.harmonicMagnitude },
                    stroke: w,
                    strokeWidth: a ? 5 : 3.2,
                  },
                  {
                    kind: `point-collection`,
                    id: `harmonic-tip`,
                    points: [{ x: i.harmonicHz, y: i.harmonicMagnitude }],
                    stroke: w,
                    fill: w,
                    radius: a ? 4.5 : 3.6,
                  },
                ]
              : []),
          ],
          m = n.formatMessage(
            i.hasHarmonic ? T.visualAria : T.visualAriaSingleTone,
            {
              fundamentalCount: u(i.fundamentalHz, {
                maximumFractionDigits: 1,
              }),
              harmonicCount: u(i.harmonicHz, { maximumFractionDigits: 1 }),
              fundamental: E(n, i.fundamentalHz),
              harmonic: E(n, i.harmonicHz),
              magnitude: E(n, i.harmonicMagnitude),
              seconds: 4,
            },
          );
        return (0, x.jsxs)(`div`, {
          ref: s,
          "aria-label": m,
          className: `text-token-text-primary flex w-full min-w-0 flex-col`,
          "data-learning-block-time-loop": a ? void 0 : ``,
          role: `img`,
          children: [
            a
              ? null
              : (0, x.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: n.formatMessage({
                    id: `learningBlocks.frequencySpectrumV4.timeDomainHeading`,
                    defaultMessage: `Time domain · amplitude`,
                  }),
                }),
            (0, x.jsx)(h, {
              ariaLabel: m,
              canvasSize: a
                ? { width: 200, height: 100, padding: 8 }
                : { width: o ? 720 : 360, height: o ? 166 : 172, padding: 0 },
              legend: a
                ? void 0
                : [
                    {
                      label: n.formatMessage({
                        id: `learningBlocks.frequencySpectrumV4.sum`,
                        defaultMessage: `sum`,
                      }),
                      stroke: S,
                      strokeWidth: 2.4,
                    },
                    {
                      label: n.formatMessage({
                        id: `learningBlocks.frequencySpectrumV4.fundamentalShort`,
                        defaultMessage: `f`,
                      }),
                      stroke: C,
                      strokeDasharray: `5 3`,
                    },
                    {
                      label: n.formatMessage({
                        id: `learningBlocks.frequencySpectrumV4.secondHarmonicShort`,
                        defaultMessage: `2f`,
                      }),
                      stroke: w,
                      strokeDasharray: `3 3`,
                      active: i.hasHarmonic,
                    },
                  ],
              presentationMode: e,
              series: f,
              showCoordinateTooltip: !1,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 4, yMin: -3, yMax: 3 },
                equalScale: !1,
                paddingUnits: 0,
              },
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlocks.frequencySpectrumV4.timeAxis`,
                    defaultMessage: `Time (s)`,
                  }),
              xAxisLabelPlacement: `frame`,
            }),
            a
              ? null
              : (0, x.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: n.formatMessage({
                    id: `learningBlocks.frequencySpectrumV4.spectrumHeading`,
                    defaultMessage: `One-sided magnitude spectrum`,
                  }),
                }),
            (0, x.jsx)(h, {
              ariaLabel: m,
              canvasSize: a
                ? { width: 200, height: 80, padding: 8 }
                : { width: o ? 720 : 360, height: o ? 154 : 160, padding: 0 },
              presentationMode: e,
              series: p,
              showCoordinateTooltip: !1,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 6.5, yMin: 0, yMax: 2.2 },
                equalScale: !1,
                paddingUnits: 0,
              },
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlocks.frequencySpectrumV4.frequencyAxis`,
                    defaultMessage: `Frequency (Hz)`,
                  }),
            }),
          ],
        });
      }),
      (O = ({ setValues: e, values: t }) => {
        let n = r(),
          i = y(t),
          a = n.formatMessage({
            id: `learningBlocks.frequencySpectrumV4.fundamentalControl`,
            defaultMessage: `Fundamental`,
          }),
          o = n.formatMessage({
            id: `learningBlocks.frequencySpectrumV4.harmonicControl`,
            defaultMessage: `Harmonic mag.`,
          }),
          c = n.formatMessage({
            id: `learningBlocks.frequencySpectrumV4.harmonicControlAria`,
            defaultMessage: `Second-harmonic magnitude`,
          });
        return (0, x.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.frequencySpectrumV4.controlHelp`,
            defaultMessage: `Change the fundamental frequency to move both spectral lines, or change the second-harmonic magnitude to change only its line height.`,
          }),
          children: (0, x.jsx)(p, {
            inputs: [
              d(
                `fundamentalHz`,
                { min: 0.5, max: 3, step: 0.1, unit: `Hz` },
                t,
                e,
                {
                  ariaLabel: a,
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlocks.frequencySpectrumV4.fundamentalValue`,
                      defaultMessage: `{valueCount, plural, one {{value} hertz} other {{value} hertz}}`,
                    },
                    {
                      valueCount: u(i.fundamentalHz, {
                        maximumFractionDigits: 1,
                      }),
                      value: E(n, i.fundamentalHz),
                    },
                  ),
                  value: i.fundamentalHz,
                  variable: a,
                  variableFormat: `text`,
                },
              ),
              d(`harmonicMagnitude`, { min: 0, max: 1.5, step: 0.1 }, t, e, {
                ariaLabel: c,
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlocks.frequencySpectrumV4.harmonicValue`,
                    defaultMessage: `Magnitude {value}`,
                  },
                  { value: E(n, i.harmonicMagnitude) },
                ),
                value: i.harmonicMagnitude,
                variable: o,
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = r(),
          n = y(e);
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, {
            content: t.formatMessage(
              n.hasHarmonic ? T.captionTwoLines : T.captionOneLine,
              {
                fundamental: E(t, n.fundamentalHz),
                harmonic: E(t, n.harmonicHz),
                magnitude: E(t, n.harmonicMagnitude),
              },
            ),
          }),
        });
      }));
  }))();
}
A();
export {
  k as FrequencySpectrumCaption,
  O as FrequencySpectrumControls,
  D as FrequencySpectrumVisualization,
};
//# sourceMappingURL=visualization-33e1c64265d5.js.map
