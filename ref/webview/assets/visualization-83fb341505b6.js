import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
import {
  a as S,
  c as C,
  d as w,
  f as T,
  i as E,
  l as D,
  n as O,
  o as k,
  p as A,
  r as j,
  s as M,
  t as N,
  u as P,
} from "./model-8c99a3e1e197.js";
var F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (c(),
      (F = a()),
      r(),
      b(),
      l(),
      p(),
      h(),
      _(),
      M(),
      (I = o()),
      (L = `var(--learning-block-color-primary)`),
      (R = `var(--learning-block-accent)`),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--text-tertiary)`),
      (V = (e) =>
        Math.abs(e.attackSeconds - O.attackSeconds) > 0.001 ||
        Math.abs(e.decaySeconds - O.decaySeconds) > 0.001 ||
        Math.abs(e.sustainLevel - O.sustainLevel) > 0.001 ||
        (!e.noteHeld && Math.abs(e.releaseSeconds - O.releaseSeconds) > 0.001)),
      (H = (e, n) => {
        let r = {
          attack: t({
            id: `learningBlock.adsrEnvelopeV4.attack`,
            defaultMessage: `Attack`,
          }),
          decay: t({
            id: `learningBlock.adsrEnvelopeV4.decay`,
            defaultMessage: `Decay`,
          }),
          sustain: t({
            id: `learningBlock.adsrEnvelopeV4.sustain`,
            defaultMessage: `Sustain`,
          }),
          release: t({
            id: `learningBlock.adsrEnvelopeV4.release`,
            defaultMessage: `Release`,
          }),
        };
        return e.formatMessage(r[n]);
      }),
      (U = (e, t, n) =>
        t === `sustain`
          ? e.formatMessage(
              {
                id: `learningBlock.adsrEnvelopeV4.percent`,
                defaultMessage: `{value}%`,
              },
              { value: e.formatNumber(n * 100, { maximumFractionDigits: 0 }) },
            )
          : e.formatMessage(
              {
                id: `learningBlock.adsrEnvelopeV4.seconds`,
                defaultMessage: `{value} s`,
              },
              {
                value: e.formatNumber(n, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }),
              },
            )),
      (W = ({ values: e }) => {
        "use forget";
        let n = i(),
          r = k(e),
          a = r.safeValues.selectedParameter,
          o = U(n, a, T(r.safeValues)),
          s =
            a === `attack`
              ? t({
                  id: `learningBlock.adsrEnvelopeV4.caption.attack`,
                  defaultMessage: `Attack: {value} from zero to the peak after note-on`,
                })
              : a === `decay`
                ? t({
                    id: `learningBlock.adsrEnvelopeV4.caption.decay`,
                    defaultMessage: `Decay: {value} from the peak to the sustain level`,
                  })
                : a === `sustain`
                  ? t({
                      id: `learningBlock.adsrEnvelopeV4.caption.sustain`,
                      defaultMessage: `Sustain: {value} while the note is held; it is a level, not a duration`,
                    })
                  : r.safeValues.noteHeld
                    ? t({
                        id: `learningBlock.adsrEnvelopeV4.caption.releaseHeld`,
                        defaultMessage: `Release: {value}; begins when the note is released`,
                      })
                    : t({
                        id: `learningBlock.adsrEnvelopeV4.caption.release`,
                        defaultMessage: `Release: {value} from {level} to zero after note-off`,
                      });
        return (0, I.jsxs)(f, {
          reserveLines: 2,
          children: [
            (0, I.jsx)(u, {
              content: n.formatMessage(s, {
                value: o,
                level: U(n, `sustain`, r.levelAtNoteOff),
              }),
            }),
            V(r.safeValues)
              ? (0, I.jsx)(u, {
                  content: n.formatMessage({
                    id: `learningBlock.adsrEnvelopeV4.comparisonCaption`,
                    defaultMessage: `Dashed: starting envelope`,
                  }),
                })
              : null,
          ],
        });
      }),
      (G = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          o = w(e),
          c = o.selectedParameter,
          l = c === `sustain`,
          u = l ? j : S,
          f = m(N.map((e, t) => ({ value: t, label: H(a, e) })));
        return (0, I.jsxs)(d, {
          screenReaderContent: (0, I.jsx)(n, {
            id: `learningBlock.adsrEnvelopeV4.controlsDescription`,
            defaultMessage: `Choose an ADSR stage, adjust its time or level, then press and release the note. Sustain continues while pressed; release begins at note-off.`,
          }),
          children: [
            (0, I.jsx)(g, {
              inputs: [
                {
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.adsrEnvelopeV4.parameterControl`,
                    defaultMessage: `ADSR parameter`,
                  }),
                  min: 0,
                  max: 3,
                  step: 1,
                  value: N.indexOf(c),
                  options: f,
                  onChange: (e) =>
                    r(
                      {
                        ...o,
                        selectedParameter:
                          N[Math.min(3, Math.max(0, Math.round(e)))] ??
                          `attack`,
                      },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  ariaLabel: a.formatMessage(
                    t(
                      l
                        ? {
                            id: `learningBlock.adsrEnvelopeV4.levelControl`,
                            defaultMessage: `{parameter} level`,
                          }
                        : {
                            id: `learningBlock.adsrEnvelopeV4.timeControl`,
                            defaultMessage: `{parameter} time`,
                          },
                    ),
                    { parameter: H(a, c) },
                  ),
                  variable: H(a, c),
                  unit: l ? `%` : `s`,
                  min: l ? u.min * 100 : u.min,
                  max: l ? u.max * 100 : u.max,
                  step: l ? u.step * 100 : u.step,
                  value: l ? T(o) * 100 : T(o),
                  onChange: (e) =>
                    r(
                      A(o, l ? e / 100 : e),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, I.jsx)(y, {
              columns: 1,
              children: (0, I.jsx)(x, {
                "aria-pressed": o.noteHeld,
                onClick: () =>
                  r(
                    o.noteHeld ? D(o, Date.now()) : C(o, Date.now()),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: o.noteHeld
                  ? (0, I.jsx)(n, {
                      id: `learningBlock.adsrEnvelopeV4.releaseButton`,
                      defaultMessage: `Release note`,
                    })
                  : (0, I.jsx)(n, {
                      id: `learningBlock.adsrEnvelopeV4.pressButton`,
                      defaultMessage: `Press and hold note`,
                    }),
              }),
            }),
          ],
        });
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = k(e),
          a = k({
            ...O,
            noteHeld: r.safeValues.noteHeld,
            noteOffSeconds: r.safeValues.noteOffSeconds,
          }),
          o = t === `thumbnail`,
          s = V(r.safeValues),
          c = r.safeValues.sustainLevel > 0.85 ? 0.66 : 0.84,
          l = (0, F.useRef)(null),
          [u, d] = (0, F.useState)(360),
          f = P({
            plotWidth: u,
            noteHeld: r.safeValues.noteHeld,
            releaseEnds: [r.releaseEnd, a.releaseEnd],
          });
        (0, F.useEffect)(() => {
          if (o || !l.current) return;
          let e = new ResizeObserver(([e]) => {
            let t = Math.max(320, Math.round(e.contentRect.width));
            d((e) => (e === t ? e : t));
          });
          return (e.observe(l.current), () => e.disconnect());
        }, [o]);
        let p = n.formatMessage(
          {
            id: `learningBlock.adsrEnvelopeV4.visualDescription`,
            defaultMessage: `ADSR level versus time. Note-on starts attack, which rises to the peak in {attack}; decay falls to the {sustain} sustain level in {decay}. {noteState} The selected parameter is {selected} at {selectedValue}.`,
          },
          {
            attack: U(n, `attack`, r.safeValues.attackSeconds),
            decay: U(n, `decay`, r.safeValues.decaySeconds),
            sustain: U(n, `sustain`, r.safeValues.sustainLevel),
            noteState: r.safeValues.noteHeld
              ? n.formatMessage({
                  id: `learningBlock.adsrEnvelopeV4.heldDescription`,
                  defaultMessage: `The note is held, so sustain continues and release has not begun.`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.adsrEnvelopeV4.releasedDescription`,
                    defaultMessage: `Note-off at {noteOff} begins release from {level}, which returns to zero in {release}.`,
                  },
                  {
                    noteOff: U(n, `release`, r.noteOff),
                    level: U(n, `sustain`, r.levelAtNoteOff),
                    release: U(n, `release`, r.safeValues.releaseSeconds),
                  },
                ),
            selected: H(n, r.safeValues.selectedParameter),
            selectedValue: U(
              n,
              r.safeValues.selectedParameter,
              T(r.safeValues),
            ),
          },
        );
        if (o) {
          let e = Math.min(
            E,
            Math.max(
              2.8,
              r.safeValues.noteHeld ? r.decayEnd + 1.5 : r.releaseEnd + 0.2,
            ),
          );
          return (0, I.jsx)(`div`, {
            className: `text-token-text-primary h-full w-full`,
            children: (0, I.jsx)(v, {
              ariaLabel: p,
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: -0.08, xMax: e, yMin: -0.05, yMax: 1.08 },
                equalScale: !1,
                paddingUnits: 0,
              },
              showCoordinateTooltip: !1,
              series: [
                {
                  kind: `line-segment`,
                  from: { x: 0, y: r.safeValues.sustainLevel },
                  to: { x: e, y: r.safeValues.sustainLevel },
                  stroke: B,
                  strokeWidth: 1,
                  strokeDasharray: `3 3`,
                  opacity: 0.5,
                },
                {
                  kind: `polyline`,
                  points: r.points,
                  stroke: L,
                  strokeWidth: 3,
                },
              ],
            }),
          });
        }
        return (0, I.jsx)(`div`, {
          ref: l,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary w-full`,
          children: (0, I.jsx)(v, {
            ariaLabel: p,
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: f.xMin, xMax: f.xMax, yMin: -0.06, yMax: 1.08 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            xAxisLabel: n.formatMessage({
              id: `learningBlock.adsrEnvelopeV4.timeAxis`,
              defaultMessage: `Time (s)`,
            }),
            yAxisLabel: n.formatMessage({
              id: `learningBlock.adsrEnvelopeV4.levelAxis`,
              defaultMessage: `Level`,
            }),
            showCoordinateTooltip: !1,
            series: [
              ...(s
                ? [
                    {
                      kind: `polyline`,
                      points: a.points,
                      stroke: z,
                      strokeWidth: 2,
                      strokeDasharray: `5 5`,
                      opacity: 0.72,
                    },
                  ]
                : []),
              {
                kind: `line-segment`,
                from: { x: 0, y: 0 },
                to: { x: 0, y: 1.04 },
                stroke: B,
                strokeWidth: 1.5,
                strokeDasharray: `3 4`,
              },
              ...(r.safeValues.noteHeld
                ? []
                : [
                    {
                      kind: `line-segment`,
                      from: { x: r.noteOff, y: 0 },
                      to: { x: r.noteOff, y: 1.04 },
                      stroke: B,
                      strokeWidth: 1.5,
                      strokeDasharray: `3 4`,
                    },
                  ]),
            ],
            segments: [
              ...N.flatMap((e) => {
                let t = r.stages[e];
                if (!t) return [];
                let n = r.safeValues.selectedParameter === e;
                return [
                  {
                    from: t.from,
                    to: t.to,
                    label: e.charAt(0).toUpperCase(),
                    labelStyle: n ? `foreground_text` : `background_text`,
                    labelPlacement:
                      e === `attack`
                        ? `right`
                        : e === `sustain` && r.safeValues.sustainLevel > 0.15
                          ? `below`
                          : `above`,
                    labelOffsetPx: 8,
                    stroke: n ? R : L,
                    strokeWidth: n ? 4 : 3,
                    opacity: 1,
                  },
                ];
              }),
              {
                from: { x: 0, y: c },
                to: { x: 0, y: c },
                label: n.formatMessage({
                  id: `learningBlock.adsrEnvelopeV4.noteOn`,
                  defaultMessage: `Note on`,
                }),
                labelStyle: `background_text`,
                labelPlacement: `left`,
                labelOffsetPx: 6,
                opacity: 0,
              },
              ...(r.safeValues.noteHeld
                ? []
                : [
                    {
                      from: { x: r.noteOff, y: 1.04 },
                      to: { x: r.noteOff, y: 1.04 },
                      label: n.formatMessage({
                        id: `learningBlock.adsrEnvelopeV4.noteOff`,
                        defaultMessage: `Note off`,
                      }),
                      labelStyle: `background_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 0,
                      opacity: 0,
                    },
                  ]),
            ],
            annotations: [
              {
                kind: `horizontalLineWithLabel`,
                y: r.safeValues.sustainLevel,
                label: n.formatMessage(
                  {
                    id: `learningBlock.adsrEnvelopeV4.sustainGuide`,
                    defaultMessage: `Sustain {level}`,
                  },
                  { level: U(n, `sustain`, r.safeValues.sustainLevel) },
                ),
                labelFormat: `text`,
                labelStyle: `background_text`,
                anchor: `center`,
                line: `dashed`,
                offsetPx:
                  r.safeValues.sustainLevel < 0.15
                    ? -16
                    : r.safeValues.sustainLevel > 0.85
                      ? 16
                      : -10,
              },
            ],
            points: [
              { x: 0, y: 0, appearance: { radius: 3, fill: B } },
              ...(r.safeValues.noteHeld
                ? []
                : [
                    {
                      x: r.noteOff,
                      y: r.levelAtNoteOff,
                      appearance: { radius: 3, fill: B },
                    },
                  ]),
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  W as AdsrEnvelopeCaption,
  G as AdsrEnvelopeControls,
  K as AdsrEnvelopeVisualization,
};
//# sourceMappingURL=visualization-83fb341505b6.js.map
