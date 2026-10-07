import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { i as v, n as y, r as b } from "./model-7cc667e32642.js";
var x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (l(),
      (x = r()),
      t(),
      a(),
      d(),
      m(),
      g(),
      v(),
      (S = i()),
      (C = (e, t, n = 2) =>
        e.formatNumber(t, { maximumFractionDigits: n, useGrouping: !1 })),
      (w = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = y(e),
          a = i.domain === 0,
          o = t === `thumbnail`,
          s = (0, x.useRef)(null),
          [c, l] = (0, x.useState)(360),
          d = !o && c < 520,
          f = d ? -2.3 : -2.55;
        (0, x.useEffect)(() => {
          if (o || s.current == null) return;
          let e = new ResizeObserver(([e]) => {
            let t = Math.round(e?.contentRect.width ?? 360);
            l((e) => (Math.abs(e - t) > 1 ? t : e));
          });
          return (e.observe(s.current), () => e.disconnect());
        }, [o]);
        let p = a
            ? r.formatMessage({
                id: `learningBlock.waveformAnatomyV4.periodLabel`,
                defaultMessage: `Period`,
              })
            : r.formatMessage({
                id: `learningBlock.waveformAnatomyV4.wavelengthLabel`,
                defaultMessage: `Wavelength`,
              }),
          m = r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.amplitudeLabel`,
            defaultMessage: `Amplitude`,
          }),
          h = r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.crest`,
            defaultMessage: `Crest`,
          }),
          g = r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.trough`,
            defaultMessage: `Trough`,
          }),
          v = r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.equilibrium`,
            defaultMessage: `Equilibrium`,
          }),
          w = r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.halfCycle`,
            defaultMessage: `½ cycle`,
          }),
          T = a
            ? r.formatMessage(
                {
                  id: `learningBlock.waveformAnatomyV4.timeAria`,
                  defaultMessage: `Waveform against time. Amplitude {amplitude}, period {repeatCount, plural, one {{repeat} second} other {{repeat} seconds}}, frequency {frequencyCount, plural, one {{frequency} hertz} other {{frequency} hertz}}. A crest to the following trough is half a cycle.`,
                },
                {
                  frequencyCount: u(i.frequency, { maximumFractionDigits: 2 }),
                  amplitude: C(r, i.amplitude),
                  repeat: C(r, i.repeat),
                  repeatCount: u(i.repeat, { maximumFractionDigits: 2 }),
                  frequency: C(r, i.frequency),
                },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.waveformAnatomyV4.distanceAria`,
                  defaultMessage: `Waveform against position. Amplitude {amplitude}, wavelength {repeatCount, plural, one {{repeat} meter} other {{repeat} meters}}. A crest to the following trough is half a cycle.`,
                },
                {
                  amplitude: C(r, i.amplitude),
                  repeat: C(r, i.repeat),
                  repeatCount: u(i.repeat, { maximumFractionDigits: 2 }),
                },
              );
        return (0, S.jsx)(`div`, {
          ref: s,
          className: `text-token-text-primary w-full`,
          "data-waveform-anatomy-visualization": o ? void 0 : `true`,
          "data-learning-block-wide-width": o ? void 0 : `full`,
          children: (0, S.jsx)(_, {
            ariaLabel: T,
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: 0,
                xMax: o || d ? 10 : 12,
                yMin: -3.15,
                yMax: 3.35,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            presentationMode: t,
            xAxisLabel: o
              ? void 0
              : a
                ? r.formatMessage({
                    id: `learningBlock.waveformAnatomyV4.timeAxis`,
                    defaultMessage: `Time (s)`,
                  })
                : r.formatMessage({
                    id: `learningBlock.waveformAnatomyV4.positionAxis`,
                    defaultMessage: `Position (m)`,
                  }),
            series: [
              {
                kind: `polyline`,
                points: b(i),
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: o ? 6 : 3,
              },
            ],
            annotations: [
              {
                kind: `horizontalLineWithLabel`,
                y: 0,
                label: v,
                labelStyle: `foreground_text`,
                line: `dashed`,
                offsetPx: o ? -8 : i.amplitude <= 1 ? -42 : -12,
              },
            ],
            points: [
              {
                x: i.firstCrest,
                y: i.amplitude,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  radius: o ? 7 : 4,
                },
              },
              {
                x: i.trough,
                y: -i.amplitude,
                label: o ? void 0 : g,
                labelPosition: `right`,
                labelStyle: `background_text`,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  radius: o ? 7 : 4,
                },
              },
              {
                x: i.secondCrest,
                y: i.amplitude,
                label: o ? void 0 : h,
                labelPosition: `right`,
                labelStyle: `background_text`,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  radius: o ? 7 : 4,
                },
              },
            ],
            segments: [
              {
                from: { x: i.firstCrest, y: 0 },
                to: { x: i.firstCrest, y: i.amplitude },
                kind: `measurement`,
                label: o ? void 0 : m,
                labelPlacement: `right`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: o ? 4 : 2,
              },
              {
                from: { x: i.firstCrest, y: 2.6 },
                to: { x: i.secondCrest, y: 2.6 },
                kind: `measurement`,
                label: o ? void 0 : p,
                labelPlacement: `above`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: o ? 4 : 2,
              },
              {
                from: { x: i.firstCrest, y: i.amplitude + 0.1 },
                to: { x: i.firstCrest, y: 2.6 },
                kind: `guide`,
                stroke: `var(--learning-block-accent)`,
                strokeDasharray: o ? `6 5` : `4 4`,
                strokeWidth: o ? 3 : 1,
                opacity: o ? 0.8 : 0.45,
              },
              {
                from: { x: i.secondCrest, y: i.amplitude + 0.1 },
                to: { x: i.secondCrest, y: 2.6 },
                kind: `guide`,
                stroke: `var(--learning-block-accent)`,
                strokeDasharray: o ? `6 5` : `4 4`,
                strokeWidth: o ? 3 : 1,
                opacity: o ? 0.8 : 0.45,
              },
              ...(a && !o
                ? [0.25, 0.5, 0.75].map((e) => ({
                    from: { x: i.firstCrest + i.repeat * e, y: 2.53 },
                    to: { x: i.firstCrest + i.repeat * e, y: 2.67 },
                    kind: `guide`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 1.5,
                    strokeDasharray: `0`,
                    opacity: 0.7,
                  }))
                : []),
              ...(o
                ? []
                : [
                    {
                      from: { x: i.firstCrest, y: f },
                      to: { x: i.trough, y: f },
                      kind: `measurement`,
                      label: w,
                      labelPlacement: `below`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 1.5,
                    },
                    {
                      from: { x: i.firstCrest, y: f + 0.13 },
                      to: { x: i.firstCrest, y: f - 0.13 },
                      kind: `guide`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 1.5,
                      strokeDasharray: `0`,
                      opacity: 0.8,
                    },
                    {
                      from: { x: i.trough, y: f + 0.13 },
                      to: { x: i.trough, y: f - 0.13 },
                      kind: `guide`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 1.5,
                      strokeDasharray: `0`,
                      opacity: 0.8,
                    },
                  ]),
            ],
          }),
        });
      }),
      (T = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = y(e),
          a = i.domain === 0,
          o = f([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.waveformAnatomyV4.timeOption`,
                defaultMessage: `Time`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.waveformAnatomyV4.distanceOption`,
                defaultMessage: `Distance`,
              }),
            },
          ]);
        return (0, S.jsx)(s, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.waveformAnatomyV4.controlsHelp`,
            defaultMessage: `Choose time or distance, then adjust amplitude and the full-cycle repeat measure.`,
          }),
          children: (0, S.jsx)(h, {
            inputs: [
              p(`domain`, { min: 0, max: 1, step: 1 }, e, t, {
                options: o,
                value: i.domain,
                variable: r.formatMessage({
                  id: `learningBlock.waveformAnatomyV4.domainControl`,
                  defaultMessage: `Horizontal axis`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.waveformAnatomyV4.domainAria`,
                  defaultMessage: `Choose the horizontal axis`,
                }),
              }),
              p(`amplitude`, { min: 0.8, max: 2, step: 0.1 }, e, t, {
                value: i.amplitude,
                variable: r.formatMessage({
                  id: `learningBlock.waveformAnatomyV4.amplitudeControl`,
                  defaultMessage: `Amplitude`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.waveformAnatomyV4.amplitudeAria`,
                  defaultMessage: `Adjust the amplitude`,
                }),
              }),
              p(`repeat`, { min: 2, max: 6, step: 0.1 }, e, t, {
                value: i.repeat,
                variable: a
                  ? r.formatMessage({
                      id: `learningBlock.waveformAnatomyV4.periodControl`,
                      defaultMessage: `Period`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.waveformAnatomyV4.wavelengthControl`,
                      defaultMessage: `Wavelength`,
                    }),
                unit: a ? `s` : `m`,
                ariaLabel: a
                  ? r.formatMessage({
                      id: `learningBlock.waveformAnatomyV4.periodAria`,
                      defaultMessage: `Adjust the period`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.waveformAnatomyV4.wavelengthAria`,
                      defaultMessage: `Adjust the wavelength`,
                    }),
              }),
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = y(e),
          i =
            Math.abs(r.frequency * 100 - Math.round(r.frequency * 100)) < 1e-9
              ? `=`
              : `\\approx`;
        return (0, S.jsx)(c, {
          children: (0, S.jsx)(o, {
            format: `katex`,
            content:
              r.domain === 0
                ? `T=${C(t, r.repeat)}\\,\\mathrm{s}\\quad f=\\frac{1}{T}${i}${C(t, r.frequency)}\\,\\mathrm{Hz}`
                : `\\lambda=${C(t, r.repeat)}\\,\\mathrm{m}`,
          }),
        });
      }));
  }))();
}
D();
export {
  E as WaveformAnatomyCaption,
  T as WaveformAnatomyControls,
  w as WaveformAnatomyVisualization,
};
//# sourceMappingURL=visualization-aaffadbaf43b.js.map
