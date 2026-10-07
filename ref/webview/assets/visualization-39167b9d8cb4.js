import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import {
  a as c,
  i as l,
  r as u,
  t as d,
} from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-5e953d82d89b.js";
var T, E;
function D() {
  return (D = e(() => {
    ((T = `_eqCurvePlot_q3ke3_1`), (E = { eqCurvePlot: T }));
  }))();
}
var O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (t(),
      i(),
      p(),
      l(),
      h(),
      C(),
      D(),
      (O = r()),
      (k = (e, t) => {
        let n = t >= 1e3,
          r = n ? t / 1e3 : t;
        return `${d(e, r, { maximumFractionDigits: n && r < 10 ? 1 : 0, useGrouping: !1 })} ${n ? `kHz` : `Hz`}`;
      }),
      (A = (e, t) =>
        d(e, Math.round(t < 20 ? 10 ** t : t), {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (j = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e),
          a = u(r);
        return (0, O.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.eqCurveV4.controls.help`,
            defaultMessage: `Adjust center frequency, gain, and Q to compare where the band acts, how much it boosts or cuts, and how wide the effect is.`,
          }),
          children: (0, O.jsx)(m, {
            inputs: [
              f(
                `frequencyLog`,
                {
                  min: b,
                  max: w,
                  step: S,
                  variable: r.formatMessage({
                    id: `learningBlock.eqCurveV4.controls.centerFrequency`,
                    defaultMessage: `Center`,
                  }),
                  unit: `Hz`,
                },
                i,
                t,
                {
                  displayValue: 10 ** i.frequencyLog,
                  formatValueForInput: (e) => A(r, e),
                  parseInputValue: (e) => Math.log10(c(r, e)),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.eqCurveV4.controls.centerFrequency.aria`,
                    defaultMessage: `Center frequency in hertz`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.eqCurveV4.controls.centerFrequency.value`,
                      defaultMessage: `{frequencyCount, plural, one {{frequency} hertz} other {{frequency} hertz}}`,
                    },
                    {
                      frequencyCount: Math.round(
                        10 ** i.frequencyLog < 20
                          ? 10 ** (10 ** i.frequencyLog)
                          : 10 ** i.frequencyLog,
                      ),
                      frequency: A(r, 10 ** i.frequencyLog),
                    },
                  ),
                },
              ),
              f(
                `gainDb`,
                {
                  min: -12,
                  max: 12,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.eqCurveV4.controls.gain`,
                    defaultMessage: `Gain`,
                  }),
                  unit: `dB`,
                },
                i,
                t,
                {
                  ...a,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.eqCurveV4.controls.gain.aria`,
                    defaultMessage: `Gain in decibels`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.eqCurveV4.controls.gain.value`,
                      defaultMessage: `{gain} decibels`,
                    },
                    { gain: r.formatNumber(i.gainDb) },
                  ),
                },
              ),
              f(`q`, { min: y, max: 8, step: 0.1, variable: `Q` }, i, t, {
                ...a,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.eqCurveV4.controls.q.aria`,
                  defaultMessage: `Q factor`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.eqCurveV4.controls.q.value`,
                    defaultMessage: `Q {q}`,
                  },
                  { q: r.formatNumber(i.q) },
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = n(),
          { frequencyLog: r, gainDb: i, q: o } = v(e),
          c = k(t, 10 ** r),
          { lowerFrequency: l, upperFrequency: u } = x(10 ** r, o),
          d =
            i === 0
              ? t.formatMessage({
                  id: `learningBlock.eqCurveV4.caption.flat`,
                  defaultMessage: `0 dB leaves every frequency unchanged; Q has no visible effect`,
                })
              : t.formatMessage(
                  {
                    id: `learningBlock.eqCurveV4.caption.active`,
                    defaultMessage: `{direction} {amount} dB at {center}; Q {q} half-gain span {lower}–{upper}; tapers beyond`,
                  },
                  {
                    direction:
                      i > 0
                        ? t.formatMessage({
                            id: `learningBlock.eqCurveV4.caption.boosts`,
                            defaultMessage: `Boosts`,
                          })
                        : t.formatMessage({
                            id: `learningBlock.eqCurveV4.caption.cuts`,
                            defaultMessage: `Cuts`,
                          }),
                    amount: t.formatNumber(Math.abs(i)),
                    center: c,
                    q: t.formatNumber(o, { maximumFractionDigits: 1 }),
                    lower: k(t, l),
                    upper: k(t, u),
                  },
                );
        return (0, O.jsx)(s, {
          reserveLines: 2,
          children: (0, O.jsx)(a, { content: d }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = v(e),
          { frequencyLog: a, gainDb: o, q: s } = i,
          c = t === `thumbnail`,
          l = 10 ** a,
          u = _(i),
          { lowerFrequency: d, upperFrequency: f } = x(l, s),
          p = o / 2,
          m = o !== 0,
          h = [
            {
              id: `eq-center`,
              kind: `line-segment`,
              from: { x: a, y: -16 },
              to: { x: a, y: 16 },
              stroke: `var(--learning-block-accent)`,
              strokeDasharray: `4 4`,
              strokeWidth: c ? 1.8 : 1.5,
              opacity: c ? 0.9 : 0.78,
            },
            {
              id: `eq-response`,
              kind: `polyline`,
              points: u,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: c ? 3.2 : 2.75,
            },
          ];
        m &&
          (h.push({
            id: `eq-bandwidth`,
            kind: `line-segment`,
            from: { x: Math.log10(d), y: p },
            to: { x: Math.log10(f), y: p },
            stroke: `var(--learning-block-accent)`,
            strokeWidth: c ? 2.5 : 2,
          }),
          h.push({
            id: `eq-bandwidth-edges`,
            kind: `point-collection`,
            points: [
              { x: Math.log10(d), y: p },
              { x: Math.log10(f), y: p },
            ],
            radius: c ? 3 : 2.5,
            fill: `var(--learning-block-accent)`,
          }));
        let y =
            o > 0
              ? r.formatMessage({
                  id: `learningBlock.eqCurveV4.visual.aria.boost`,
                  defaultMessage: `boost`,
                })
              : o < 0
                ? r.formatMessage({
                    id: `learningBlock.eqCurveV4.visual.aria.cut`,
                    defaultMessage: `cut`,
                  })
                : r.formatMessage({
                    id: `learningBlock.eqCurveV4.visual.aria.unchanged`,
                    defaultMessage: `unchanged level`,
                  }),
          b = r.formatMessage(
            {
              id: `learningBlock.eqCurveV4.visual.aria`,
              defaultMessage: `Parametric EQ response: {direction} of {amount} decibels centered at {center}, with Q {q}`,
            },
            {
              direction: y,
              amount: r.formatNumber(Math.abs(o)),
              center: k(r, l),
              q: r.formatNumber(s, { maximumFractionDigits: 1 }),
            },
          ),
          S = () =>
            (0, O.jsx)(g, {
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: Math.log10(20),
                  xMax: Math.log10(2e4),
                  yMin: -18,
                  yMax: 18,
                },
                paddingUnits: 0,
                equalScale: !1,
                refreshOnDataChange: !1,
              },
              xAxisLabel: r.formatMessage({
                id: `learningBlock.eqCurveV4.visual.frequencyAxis`,
                defaultMessage: `Frequency (10ˣ Hz)`,
              }),
              yAxisLabel: r.formatMessage({
                id: `learningBlock.eqCurveV4.visual.gainAxis`,
                defaultMessage: `Gain (dB)`,
              }),
              xAxisLabelStyle: `foreground_text`,
              xAxisLabelPlacement: `frame`,
              yAxisLabelStyle: `foreground_text`,
              series: h,
              points: [
                {
                  x: a,
                  y: o,
                  label: c ? void 0 : k(r, l),
                  labelStyle: `active_pill`,
                },
              ],
              annotations: c
                ? [
                    {
                      kind: `frameLabel`,
                      anchor: `top-center`,
                      label: `EQ`,
                      labelStyle: `foreground_text`,
                    },
                  ]
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 0,
                      line: `dashed`,
                      anchor: `left`,
                      offsetPx: -12,
                      label: r.formatMessage({
                        id: `learningBlock.eqCurveV4.visual.zeroLine`,
                        defaultMessage: `0 dB · unchanged`,
                      }),
                      labelStyle: `foreground_text`,
                    },
                  ],
              showCoordinateTooltip: !1,
              ariaLabel: b,
            });
        return c
          ? S()
          : (0, O.jsx)(`div`, {
              className: `${E.eqCurvePlot} text-token-text-primary w-full`,
              children: S(),
            });
      }));
  }))();
}
P();
export { M as Caption, j as Controls, N as Visualization };
//# sourceMappingURL=visualization-39167b9d8cb4.js.map
