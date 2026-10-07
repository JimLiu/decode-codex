import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  n as h,
  r as g,
  t as _,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./use-learning-block-wide-layout-e19667543b03.js";
var b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    ((b = [
      { id: `piano`, lowNote: `A0`, highNote: `C8`, lowHz: 27.5, highHz: 4186 },
      {
        id: `doubleBass`,
        lowNote: `E1`,
        highNote: `A4`,
        lowHz: 41.2,
        highHz: 440,
      },
      { id: `violin`, lowNote: `G3`, highNote: `E7`, lowHz: 196, highHz: 2637 },
      {
        id: `flute`,
        lowNote: `C4`,
        highNote: `C7`,
        lowHz: 261.6,
        highHz: 2093,
      },
      {
        id: `clarinet`,
        lowNote: `D3`,
        highNote: `B-flat6`,
        lowHz: 146.8,
        highHz: 1864.7,
      },
      {
        id: `trombone`,
        lowNote: `E2`,
        highNote: `B-flat4`,
        lowHz: 82.4,
        highHz: 466.2,
      },
    ]),
      (x = 27.5),
      (S = 4186),
      (C = Math.log2(S / x)),
      (w = [
        { note: `A0`, hz: 27.5 },
        { note: `A1`, hz: 55 },
        { note: `A2`, hz: 110 },
        { note: `A3`, hz: 220 },
        { note: `A4`, hz: 440 },
        { note: `A5`, hz: 880 },
        { note: `A6`, hz: 1760 },
        { note: `A7`, hz: 3520 },
      ]),
      (T = (e) =>
        Number.isFinite(e)
          ? Math.min(b.length - 1, Math.max(0, Math.round(e)))
          : 0),
      (E = (e) => (D(e) / C) * 100),
      (D = (e) => Math.log2(e / x)),
      (O = (e) => {
        let t = b[T(e)];
        return b
          .filter((e) => e.id !== t.id)
          .map((e) => {
            let n = t.lowHz >= e.lowHz,
              r = t.highHz <= e.highHz,
              i = Math.max(t.lowHz, e.lowHz),
              a = Math.min(t.highHz, e.highHz);
            return {
              partner: e,
              lowNote: n ? t.lowNote : e.lowNote,
              highNote: r ? t.highNote : e.highNote,
              lowHz: i,
              highHz: a,
              octaveNotes: w
                .filter((e) => e.hz >= i && e.hz <= a)
                .map((e) => e.note),
            };
          });
      }),
      (k = (e) => e === `doubleBass` || e === `violin` || e === `trombone`));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (n(),
      y(),
      a(),
      l(),
      f(),
      m(),
      A(),
      (j = i()),
      (M = `var(--learning-block-color-companion)`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = (e, t) => {
        switch (t) {
          case `piano`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.piano`,
              defaultMessage: `Piano`,
            });
          case `doubleBass`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.doubleBass`,
              defaultMessage: `Double bass`,
            });
          case `violin`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.violin`,
              defaultMessage: `Violin`,
            });
          case `flute`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.flute`,
              defaultMessage: `Flute`,
            });
          case `clarinet`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.clarinet`,
              defaultMessage: `Clarinet`,
            });
          case `trombone`:
            return e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.trombone`,
              defaultMessage: `Trombone`,
            });
        }
      }),
      (L = (e, t) =>
        t === `doubleBass`
          ? e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.doubleBassCompact`,
              defaultMessage: `D. bass`,
            })
          : I(e, t)),
      (R = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (z = (e, t) =>
        e.formatNumber(t, {
          notation: t >= 1e3 ? `compact` : `standard`,
          maximumFractionDigits: +(t >= 1e3 || t < 100),
          useGrouping: !1,
        })),
      (B = (e, t) =>
        t.length === 0
          ? e.formatMessage({
              id: `learningBlock.instrumentFrequencyRanges.noOctaveLandmarks`,
              defaultMessage: `no A-octave landmark`,
            })
          : t.length === 1
            ? t[0]
            : e.formatMessage(
                {
                  id: `learningBlock.instrumentFrequencyRanges.octaveLandmarkRange`,
                  defaultMessage: `{first}–{last}`,
                },
                { first: t[0], last: t[t.length - 1] },
              )),
      (V = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.instrumentFrequencyRanges.overlapRow`,
            defaultMessage: `{partner} · {lowNote}–{highNote} · {notes}`,
          },
          {
            partner: n ? L(e, t.partner.id) : I(e, t.partner.id),
            lowNote: t.lowNote.replace(`B-flat`, `B♭`),
            highNote: t.highNote.replace(`B-flat`, `B♭`),
            notes: B(e, t.octaveNotes),
          },
        )),
      (H = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.instrumentFrequencyRanges.overlapAria`,
            defaultMessage: `{partner}: {lowNote} to {highNote}, {lowHz} to {highHz} hertz; A-octave reference notes {notes}.`,
          },
          {
            partner: I(e, t.partner.id),
            lowNote: t.lowNote,
            highNote: t.highNote,
            lowHz: R(e, t.lowHz),
            highHz: R(e, t.highHz),
            notes: B(e, t.octaveNotes),
          },
        )),
      (U = (e) => E(440 * 2 ** ((e - 69) / 12))),
      (W = () => {
        let e = new Set([0, 2, 4, 5, 7, 9, 11]),
          t = Array.from({ length: 88 }, (e, t) => t + 21).filter((t) =>
            e.has(t % 12),
          ),
          n = Array.from({ length: 88 }, (e, t) => t + 21).filter(
            (t) => !e.has(t % 12),
          );
        return (0, j.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `border-token-border-default relative h-4 overflow-hidden border-y`,
          children: [
            (0, j.jsx)(`div`, {
              className: `flex h-full w-full`,
              children: t.map((e) =>
                (0, j.jsx)(
                  `span`,
                  {
                    className: `border-token-border-default h-full flex-1 border-e`,
                  },
                  e,
                ),
              ),
            }),
            n.map((e) =>
              (0, j.jsx)(
                `span`,
                {
                  className: `bg-token-text-primary absolute top-0 h-2 w-1 -translate-x-1/2 rounded-b-sm`,
                  style: { left: `${U(e)}%` },
                },
                e,
              ),
            ),
          ],
        });
      }),
      (G = (e, t) => {
        let n = b.map((t, n) => ({
            id: `${t.id}-range`,
            kind: `line-segment`,
            from: { x: D(t.lowHz), y: 6 - n },
            to: { x: D(t.highHz), y: 6 - n },
            stroke: n === e ? N : M,
            strokeWidth: 7,
            opacity: n === e ? 1 : 0.6,
          })),
          r = t.map((e) => {
            let t = b.findIndex((t) => t.id === e.partner.id);
            return {
              id: `${e.partner.id}-overlap`,
              kind: `line-segment`,
              from: { x: D(e.lowHz), y: 6 - t },
              to: { x: D(e.highHz), y: 6 - t },
              stroke: P,
              strokeWidth: 3,
              opacity: 1,
            };
          });
        return [...n, ...r];
      }),
      (K = (e) =>
        b.flatMap((t, n) => {
          let r = {
            fill: F,
            stroke: n === e ? N : M,
            strokeWidth: 1.2,
            radius: 2.4,
          };
          return [
            { x: D(t.lowHz), y: 6 - n, appearance: r },
            { x: D(t.highHz), y: 6 - n, appearance: r },
          ];
        })),
      (q = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = T(e.selectedInstrument),
          a = b[i],
          o = O(i),
          s = t === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = v({
            disabled: t === `thumbnail`,
            minWidth: 448,
          }),
          u = o.map((e) => H(n, e)).join(` `),
          d = k(a.id)
            ? n.formatMessage({
                id: `learningBlock.instrumentFrequencyRanges.continuousAria`,
                defaultMessage: `This instrument can play fundamental pitches between the note landmarks.`,
              })
            : ``,
          f = n.formatMessage(
            {
              id: `learningBlock.instrumentFrequencyRanges.visualAria`,
              defaultMessage: `Instrument fundamental-frequency ranges on a shared logarithmic axis. {name} spans {lowNote} at {lowHz} hertz to {highNote} at {highHz} hertz. One grid step is one octave and doubles frequency. Pairwise overlaps: {overlaps} {continuousCue} Harmonics extend beyond the displayed fundamental ranges.`,
            },
            {
              name: I(n, a.id),
              lowNote: a.lowNote,
              highNote: a.highNote,
              lowHz: R(n, a.lowHz),
              highHz: R(n, a.highHz),
              overlaps: u,
              continuousCue: d,
            },
          ),
          p = {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: C, yMin: 0.5, yMax: 6.5 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          };
        if (s)
          return (0, j.jsx)(`section`, {
            role: `img`,
            "aria-label": f,
            className: `flex w-full flex-col justify-center gap-1`,
            children: b.map((e, t) => {
              let n = o.find((t) => t.partner.id === e.id),
                r = t === i;
              return (0, j.jsxs)(
                `div`,
                {
                  className: `relative h-1.5 w-full`,
                  children: [
                    (0, j.jsx)(`span`, {
                      className: `absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full`,
                      style: {
                        left: `${E(e.lowHz)}%`,
                        width: `${E(e.highHz) - E(e.lowHz)}%`,
                        background: r ? N : M,
                        opacity: r ? 1 : 0.6,
                      },
                    }),
                    n
                      ? (0, j.jsx)(`span`, {
                          className: `absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full`,
                          style: {
                            left: `${E(n.lowHz)}%`,
                            width: `${E(n.highHz) - E(n.lowHz)}%`,
                            background: P,
                          },
                        })
                      : null,
                  ],
                },
                e.id,
              );
            }),
          });
        let m = {
            gridTemplateColumns: c
              ? `minmax(5rem, 7rem) minmax(0, 1fr)`
              : `minmax(4.5rem, 28%) minmax(0, 1fr)`,
          },
          y = [
            {
              label: n.formatMessage({
                id: `learningBlock.instrumentFrequencyRanges.selectedLegend`,
                defaultMessage: `Selected`,
              }),
              stroke: N,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.instrumentFrequencyRanges.overlapLegend`,
                defaultMessage: `Overlap`,
              }),
              stroke: P,
            },
          ];
        return (0, j.jsx)(`section`, {
          ref: l,
          className: `text-token-text-primary flex w-full flex-col`,
          "data-learning-block-wide-width": `full`,
          "data-instrument-frequency-ranges-visualization": !0,
          children: (0, j.jsxs)(h, {
            children: [
              (0, j.jsxs)(`header`, {
                className: `mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1`,
                children: [
                  (0, j.jsx)(`span`, {
                    className: `text-token-text-primary text-xs font-semibold`,
                    children: n.formatMessage({
                      id: `learningBlock.instrumentFrequencyRanges.fundamentals`,
                      defaultMessage: `Fundamental ranges · Hz`,
                    }),
                  }),
                  (0, j.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs`,
                    children: n.formatMessage({
                      id: `learningBlock.instrumentFrequencyRanges.octave`,
                      defaultMessage: `Octave steps ×2 · harmonics extend higher`,
                    }),
                  }),
                ],
              }),
              (0, j.jsxs)(`div`, {
                className: `grid gap-x-2`,
                style: m,
                children: [
                  (0, j.jsx)(`div`, {}),
                  (0, j.jsx)(`div`, {
                    className: `relative ${c ? `h-8` : `h-16`}`,
                    children: w.map((e, t) => {
                      let r = t === 0,
                        i = t === w.length - 1;
                      return (0, j.jsxs)(
                        `span`,
                        {
                          className: `text-token-text-secondary absolute flex flex-col items-center text-xs leading-4 whitespace-nowrap tabular-nums`,
                          style: {
                            left: `${E(e.hz)}%`,
                            top: c || t % 2 == 0 ? 0 : `2rem`,
                            transform: r
                              ? void 0
                              : i
                                ? `translateX(-100%)`
                                : `translateX(-50%)`,
                          },
                          children: [
                            (0, j.jsx)(`span`, {
                              className: `font-semibold`,
                              children: e.note,
                            }),
                            (0, j.jsx)(`span`, { children: z(n, e.hz) }),
                          ],
                        },
                        e.note,
                      );
                    }),
                  }),
                ],
              }),
              (0, j.jsx)(g, { items: y }),
              (0, j.jsxs)(`div`, {
                className: `grid min-h-0 gap-x-2`,
                style: m,
                children: [
                  (0, j.jsx)(`div`, {
                    className: `grid min-h-0 grid-rows-6 items-center`,
                    children: b.map((e, t) =>
                      (0, j.jsx)(
                        `span`,
                        {
                          className: `text-xs leading-4 whitespace-nowrap ${t === i ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                          children: L(n, e.id),
                        },
                        e.id,
                      ),
                    ),
                  }),
                  (0, j.jsx)(_, {
                    viewport: p,
                    series: G(i, o),
                    points: K(i),
                    ariaLabel: f,
                    showAxisLabels: !1,
                    showCoordinateTooltip: !1,
                  }),
                ],
              }),
              (0, j.jsxs)(`div`, {
                className: `mt-1 grid gap-x-2`,
                style: m,
                children: [
                  (0, j.jsx)(`span`, {
                    className: `text-token-text-tertiary text-xs`,
                    children: n.formatMessage({
                      id: `learningBlock.instrumentFrequencyRanges.pianoReference`,
                      defaultMessage: `Keys`,
                    }),
                  }),
                  (0, j.jsx)(W, {}),
                ],
              }),
              (0, j.jsx)(`ul`, {
                className: `mt-1 grid min-w-0 gap-x-4 gap-y-0`,
                style: {
                  gridTemplateColumns: c
                    ? `repeat(2, minmax(0, 1fr))`
                    : `minmax(0, 1fr)`,
                },
                children: o.map((e) =>
                  (0, j.jsx)(
                    `li`,
                    {
                      className: `text-token-text-secondary min-w-0 text-xs leading-4 whitespace-normal`,
                      children: V(n, e, !0),
                    },
                    e.partner.id,
                  ),
                ),
              }),
            ],
          }),
        });
      }),
      (J = ({ values: e, setValues: t }) => {
        let n = r(),
          i = u(b.map((e, t) => ({ value: t, label: I(n, e.id) })));
        return (0, j.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.instrumentFrequencyRanges.controlHelp`,
            defaultMessage: `Choose an instrument to update its highlighted range and the five partner-specific overlaps.`,
          }),
          children: (0, j.jsx)(p, {
            inputs: [
              d(
                `selectedInstrument`,
                { min: 0, max: b.length - 1, step: 1 },
                e,
                t,
                {
                  value: T(e.selectedInstrument),
                  options: i,
                  variable: n.formatMessage({
                    id: `learningBlock.instrumentFrequencyRanges.select`,
                    defaultMessage: `Inspect`,
                  }),
                  variableFormat: `text`,
                  optionLabelFormat: `text`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.instrumentFrequencyRanges.selectAria`,
                    defaultMessage: `Choose an instrument range to inspect`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (Y = ({ values: e }) => {
        let n = r(),
          i = b[T(e.selectedInstrument)],
          a = k(i.id),
          s = n.formatMessage(
            t(
              a
                ? {
                    id: `learningBlock.instrumentFrequencyRanges.continuousCaption`,
                    defaultMessage: `{name}: {lowNote}–{highNote} ({lowHz}–{highHz} Hz); can play between note landmarks`,
                  }
                : {
                    id: `learningBlock.instrumentFrequencyRanges.caption`,
                    defaultMessage: `{name}: {lowNote}–{highNote} ({lowHz}–{highHz} Hz) typical sounding fundamentals`,
                  },
            ),
            {
              name: I(n, i.id),
              lowNote: i.lowNote.replace(`B-flat`, `B♭`),
              highNote: i.highNote.replace(`B-flat`, `B♭`),
              lowHz: R(n, i.lowHz),
              highHz: R(n, i.highHz),
            },
          );
        return (0, j.jsx)(c, {
          reserveLines: 2,
          children: (0, j.jsx)(o, { content: s }),
        });
      }));
  }))();
}
X();
export {
  Y as InstrumentFrequencyRangesCaption,
  J as InstrumentFrequencyRangesControls,
  q as InstrumentFrequencyRangesVisualization,
};
//# sourceMappingURL=visualization-a02efb2df7a2.js.map
