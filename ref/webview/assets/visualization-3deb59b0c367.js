import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./use-learning-block-drag-fe2770a378b9.js";
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    ((S = [
      `C`,
      `C#/Db`,
      `D`,
      `D#/Eb`,
      `E`,
      `F`,
      `F#/Gb`,
      `G`,
      `G#/Ab`,
      `A`,
      `A#/Bb`,
      `B`,
    ]),
      (C = [`C`, `C♯`, `D`, `D♯`, `E`, `F`, `F♯`, `G`, `G♯`, `A`, `A♯`, `B`]),
      (w = [
        { number: 1, open: `E`, pitch: 4, octave: 4 },
        { number: 2, open: `B`, pitch: 11, octave: 3 },
        { number: 3, open: `G`, pitch: 7, octave: 3 },
        { number: 4, open: `D`, pitch: 2, octave: 3 },
        { number: 5, open: `A`, pitch: 9, octave: 2 },
        { number: 6, open: `E`, pitch: 4, octave: 2 },
      ]),
      (T = (e, t, n, r) =>
        typeof e != `number` || !Number.isFinite(e)
          ? r
          : Math.min(n, Math.max(t, Math.round(e)))),
      (E = (e, t) => {
        let n = w.find((t) => t.number === e) ?? w[5],
          r = (n.pitch + t) % 12;
        return {
          pitchIndex: r,
          note: C[r],
          octave: n.octave + Math.floor((n.pitch + t) / 12),
        };
      }),
      (D = (e, t) => (e === `B` && t === `C`) || (e === `E` && t === `F`)),
      (O = (e) => {
        let t = T(e.inspectString, 1, 6, 6),
          n = T(e.inspectFret, 0, 12, 0),
          r = w.find((e) => e.number === t) ?? w[5],
          i = S.find((t) => t === e.focus_note) ?? null,
          a = E(t, n),
          o = n > 0 ? E(t, n - 1) : null,
          s = n < 12 ? E(t, n + 1) : null,
          c = o != null && D(o.note, a.note),
          l = c || s == null ? n - 1 : n + 1,
          u = c ? o.note : s == null ? (o?.note ?? a.note) : a.note,
          d = c ? a.note : (s?.note ?? a.note);
        return {
          focusNote: i,
          inspectString: t,
          inspectFret: n,
          string: r,
          pitchIndex: a.pitchIndex,
          note: a.note,
          octave: a.octave,
          previousNote: o?.note ?? null,
          nextNote: s?.note ?? null,
          comparisonFret: l,
          comparisonFrom: u,
          comparisonTo: d,
          isNaturalHalfStep: D(u, d),
          octaveReturn: E(t, 12).octave,
        };
      }),
      (k = (e) => {
        let t = S.indexOf(e);
        return w.flatMap((e) =>
          Array.from({ length: 13 }, (t, n) => ({
            string: e.number,
            fret: n,
          })).filter(({ fret: n }) => E(e.number, n).pitchIndex === t),
        );
      }));
  }))();
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = `_fretboard_ubpgm_1`),
      (M = `_compactBoards_ubpgm_6`),
      (N = `_wideBoard_ubpgm_11`),
      (P = { fretboard: j, compactBoards: M, wideBoard: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      a(),
      (I = o()),
      r(),
      u(),
      m(),
      g(),
      x(),
      v(),
      A(),
      F(),
      (L = s()),
      (R = new Set([3, 5, 7, 9])),
      (z = 44),
      (B = 32),
      (V = 10),
      (H = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (U = ({
        state: e,
        focusedPitch: t,
        startFret: r,
        endFret: a,
        compact: o = !1,
        onInspect: s,
        onMoveWithKeyboard: c,
        cellRefs: l,
      }) => {
        "use forget";
        let u = i(),
          d = (0, I.useRef)(null),
          f = a - r + 1,
          p = o ? 22 : B,
          m = f * V,
          h = w.length * p,
          g = `${z}px repeat(${f}, minmax(0, 1fr))`,
          _ = Math.min(e.inspectFret, e.comparisonFret),
          v = Math.max(e.inspectFret, e.comparisonFret),
          x = _ <= a && v >= r,
          S = _ < r ? 0 : (_ - r) * V + V / 2,
          T = v > a ? m : (v - r) * V + V / 2,
          D = b({
            elementRef: d,
            onDrag: ({ clientX: e, clientY: t, bounds: n }) => {
              let i = Math.max(1, n.width - z),
                o = e - n.left - z,
                c = Math.min(a, Math.max(r, r + Math.floor((o / i) * f))),
                l = Math.max(
                  0,
                  Math.min(5, Math.floor(((t - n.top) / n.height) * 6)),
                );
              s(w[l].number, c);
            },
          });
        return (0, L.jsxs)(`div`, {
          children: [
            (0, L.jsxs)(`div`, {
              className: n(`grid items-end`, o ? `mb-0.5` : `mb-1`),
              style: { gridTemplateColumns: g },
              "aria-hidden": !0,
              children: [
                (0, L.jsx)(`span`, {
                  className: `text-token-text-tertiary text-xs`,
                  children: u.formatMessage({
                    id: `learningBlock.guitarFretboardMapV4.stringHeader`,
                    defaultMessage: `String`,
                  }),
                }),
                Array.from({ length: f }, (e, t) => {
                  let i = r + t;
                  return (0, L.jsx)(
                    `span`,
                    {
                      className: n(
                        `text-center text-xs`,
                        i === 12
                          ? `text-token-text-primary font-semibold`
                          : `text-token-text-tertiary`,
                      ),
                      children: i,
                    },
                    i,
                  );
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              ref: d,
              className: `relative grid touch-none select-none`,
              style: { gridTemplateColumns: g },
              onPointerMove: D.handlePointerMove,
              onPointerUp: D.handlePointerEnd,
              onPointerCancel: D.handlePointerEnd,
              children: [
                (0, L.jsxs)(`svg`, {
                  className: `pointer-events-none absolute inset-y-0 right-0 h-full`,
                  style: { width: `calc(100% - ${z}px)` },
                  viewBox: `0 0 ${m} ${h}`,
                  preserveAspectRatio: `none`,
                  "aria-hidden": !0,
                  children: [
                    Array.from({ length: f + 1 }, (e, t) => {
                      let n = r === 0 && t === 0,
                        i = a === 12 && t === f;
                      return (0, L.jsx)(
                        y,
                        {
                          from: { x: t * V, y: 0 },
                          to: { x: t * V, y: h },
                          variant: `solidNeutral`,
                          strokeWidth: n || i ? 1 : 0.35,
                          opacity: n || i ? 0.76 : 0.2,
                        },
                        `boundary-${t}`,
                      );
                    }),
                    w.map((e, t) =>
                      (0, L.jsx)(
                        y,
                        {
                          from: { x: 0, y: t * p + p / 2 },
                          to: { x: m, y: t * p + p / 2 },
                          variant: `solidNeutral`,
                          strokeWidth: 0.7 + t * 0.08,
                          opacity: 0.38,
                        },
                        `string-${e.number}`,
                      ),
                    ),
                    x
                      ? (0, L.jsx)(y, {
                          from: { x: S, y: (e.inspectString - 1) * p + p - 3 },
                          to: { x: T, y: (e.inspectString - 1) * p + p - 3 },
                          variant: `solidAccent`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 1.4,
                        })
                      : null,
                  ],
                }),
                w.map((i) =>
                  Array.from({ length: f + 1 }, (a, d) => {
                    if (d === 0)
                      return (0, L.jsxs)(
                        `div`,
                        {
                          className: n(
                            `text-token-text-secondary flex items-center justify-start text-xs font-semibold`,
                            o ? `h-[22px]` : `h-8`,
                          ),
                          children: [i.number, ` `, i.open],
                        },
                        `${i.number}-label`,
                      );
                    let f = r + d - 1,
                      p = E(i.number, f),
                      m = p.pitchIndex === t,
                      h = e.inspectString === i.number && e.inspectFret === f,
                      g =
                        e.inspectString === i.number && e.comparisonFret === f,
                      _ = C[p.pitchIndex],
                      v = m
                        ? `color-mix(in srgb, var(--learning-block-color-secondary) 15%, transparent)`
                        : f === 12
                          ? `color-mix(in srgb, var(--bg-secondary) 75%, transparent)`
                          : `transparent`;
                    return (0, L.jsx)(
                      `button`,
                      {
                        ref: (e) => {
                          if (!e) return;
                          let t = `${i.number}-${f}`,
                            n = l.current.get(t) ?? new Set();
                          (n.add(e), l.current.set(t, n));
                        },
                        type: `button`,
                        tabIndex: h ? 0 : -1,
                        className: n(
                          `relative z-10 flex w-full cursor-grab items-center justify-center text-xs outline-offset-1 transition-colors focus-visible:ring-2`,
                          o ? `h-[22px]` : `h-8`,
                          D.activeTarget && `cursor-grabbing`,
                          m && `font-semibold`,
                          !m && t >= 0 && `text-token-text-tertiary`,
                          t < 0 && `text-token-text-secondary`,
                        ),
                        style: {
                          background: v,
                          boxShadow: h
                            ? `inset 0 0 0 2px var(--learning-block-accent)`
                            : g
                              ? `inset 0 -2px 0 var(--learning-block-accent)`
                              : void 0,
                        },
                        "aria-label": u.formatMessage(
                          {
                            id: `learningBlock.guitarFretboardMapV4.cellAria`,
                            defaultMessage: `String {string}, fret {fret}, {note}{octave}`,
                          },
                          {
                            string: i.number,
                            fret: f,
                            note: _,
                            octave: p.octave,
                          },
                        ),
                        "aria-pressed": h,
                        onPointerDown: (e) => D.startDrag(`inspection`, e),
                        onKeyDown: c,
                        onClick: () => s(i.number, f),
                        children: (0, L.jsx)(`span`, {
                          className: n(
                            `relative z-10 rounded-sm px-px`,
                            m && `text-token-text-primary`,
                          ),
                          style: { background: v === `transparent` ? H : v },
                          children: _,
                        }),
                      },
                      `${i.number}-${f}`,
                    );
                  }),
                ),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: n(`grid`, o ? `mt-0.5` : `mt-1`),
              style: { gridTemplateColumns: g },
              "aria-hidden": !0,
              children: [
                (0, L.jsx)(`span`, {}),
                Array.from({ length: f }, (e, t) => {
                  let i = r + t;
                  return (0, L.jsxs)(
                    `span`,
                    {
                      className: n(
                        `flex items-center justify-center`,
                        o ? `h-2` : `h-3`,
                      ),
                      children: [
                        R.has(i)
                          ? (0, L.jsx)(`span`, {
                              className: `bg-token-text-tertiary h-1.5 w-1.5 rounded-full`,
                            })
                          : null,
                        i === 12
                          ? (0, L.jsxs)(`span`, {
                              className: `flex gap-0.5`,
                              children: [
                                (0, L.jsx)(`span`, {
                                  className: `bg-token-text-secondary h-1.5 w-1.5 rounded-full`,
                                }),
                                (0, L.jsx)(`span`, {
                                  className: `bg-token-text-secondary h-1.5 w-1.5 rounded-full`,
                                }),
                              ],
                            })
                          : null,
                      ],
                    },
                    i,
                  );
                }),
              ],
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        "use forget";
        let a = i(),
          o = O(e),
          s = r === `thumbnail`,
          l = (0, I.useRef)(new Map()),
          u = (0, I.useRef)({ string: o.inspectString, fret: o.inspectFret });
        u.current = { string: o.inspectString, fret: o.inspectFret };
        let d = o.focusNote ? S.indexOf(o.focusNote) : -1,
          f = (e, n) => {
            let r = Math.max(1, Math.min(6, e)),
              i = Math.max(0, Math.min(12, n));
            (u.current.string !== r || u.current.fret !== i) &&
              ((u.current = { string: r, fret: i }),
              t(
                (e) => ({ ...e, inspectString: r, inspectFret: i }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ));
          },
          p = (e) => {
            let t =
              e.key === `ArrowLeft`
                ? { string: 0, fret: -1 }
                : e.key === `ArrowRight`
                  ? { string: 0, fret: 1 }
                  : e.key === `ArrowUp`
                    ? { string: -1, fret: 0 }
                    : e.key === `ArrowDown`
                      ? { string: 1, fret: 0 }
                      : null;
            if (!t) return;
            e.preventDefault();
            let n = Math.max(1, Math.min(6, u.current.string + t.string)),
              r = Math.max(0, Math.min(12, u.current.fret + t.fret));
            (f(n, r),
              Array.from(l.current.get(`${n}-${r}`) ?? [])
                .find((e) => e.getClientRects().length > 0)
                ?.focus());
          },
          m = a.formatMessage(
            {
              id: `learningBlock.guitarFretboardMapV4.visualAria`,
              defaultMessage: `Guitar fretboard, standard tuning. Inspecting string {string}, fret {fret}: {note}{octave}. {focus}`,
            },
            {
              string: o.inspectString,
              fret: o.inspectFret,
              note: o.note,
              octave: o.octave,
              focus: o.focusNote
                ? a.formatMessage(
                    {
                      id: `learningBlock.guitarFretboardMapV4.focusAria`,
                      defaultMessage: `All {note} positions are highlighted.`,
                    },
                    { note: o.focusNote },
                  )
                : a.formatMessage({
                    id: `learningBlock.guitarFretboardMapV4.noFocusAria`,
                    defaultMessage: `No pitch class is selected.`,
                  }),
            },
          );
        if (s) {
          let e = o.focusNote ? k(o.focusNote) : [];
          return (0, L.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": m,
            children: (0, L.jsxs)(`svg`, {
              viewBox: `0 0 80 80`,
              className: `h-full w-full`,
              "aria-hidden": !0,
              children: [
                Array.from({ length: 13 }, (e, t) => {
                  let n = 10 + t * 5;
                  return (0, L.jsx)(
                    y,
                    {
                      from: { x: n, y: 14 },
                      to: { x: n, y: 66 },
                      variant: `solidNeutral`,
                      strokeWidth: t === 0 || t === 12 ? 2 : 1,
                      opacity: t === 0 || t === 12 ? 0.8 : 0.24,
                    },
                    `fret-${t}`,
                  );
                }),
                w.map((e, t) => {
                  let n = 15 + t * 10;
                  return (0, L.jsx)(
                    y,
                    {
                      from: { x: 7, y: n },
                      to: { x: 73, y: n },
                      variant: `solidNeutral`,
                      strokeWidth: 1 + t * 0.08,
                      opacity: 0.54,
                    },
                    `string-${e.number}`,
                  );
                }),
                o.focusNote
                  ? e.map(({ string: e, fret: t }) =>
                      (0, L.jsx)(
                        `circle`,
                        {
                          cx: 10 + t * 5,
                          cy: 15 + (e - 1) * 10,
                          r: 2.5,
                          fill: `var(--learning-block-accent)`,
                        },
                        `${e}-${t}`,
                      ),
                    )
                  : w.flatMap((e, t) => [
                      (0, L.jsx)(
                        `circle`,
                        {
                          cx: 10,
                          cy: 15 + t * 10,
                          r: 2.4,
                          fill: `var(--learning-block-color-secondary)`,
                        },
                        `${e.number}-open`,
                      ),
                      (0, L.jsx)(
                        `circle`,
                        {
                          cx: 70,
                          cy: 15 + t * 10,
                          r: 2.4,
                          fill: `var(--learning-block-color-secondary)`,
                        },
                        `${e.number}-octave`,
                      ),
                    ]),
                o.focusNote
                  ? null
                  : (0, L.jsx)(`circle`, {
                      cx: 10 + o.inspectFret * 5,
                      cy: 15 + (o.inspectString - 1) * 10,
                      r: 3.5,
                      fill: `none`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1.5,
                    }),
                [3, 5, 7, 9].map((e) =>
                  (0, L.jsx)(
                    `circle`,
                    {
                      cx: 10 + e * 5,
                      cy: 73,
                      r: 1.5,
                      fill: `var(--text-tertiary)`,
                    },
                    `inlay-${e}`,
                  ),
                ),
                (0, L.jsx)(`circle`, {
                  cx: 68,
                  cy: 73,
                  r: 1.5,
                  fill: `var(--text-secondary)`,
                }),
                (0, L.jsx)(`circle`, {
                  cx: 72,
                  cy: 73,
                  r: 1.5,
                  fill: `var(--text-secondary)`,
                }),
              ],
            }),
          });
        }
        return (0, L.jsxs)(`div`, {
          "data-learning-block-wide-width": `full`,
          className: n(
            P.fretboard,
            `text-token-text-primary mx-auto flex max-w-[760px] flex-col px-6 pb-2 sm:pb-5`,
          ),
          role: `group`,
          "aria-label": m,
          children: [
            (0, L.jsxs)(`div`, {
              className: `text-token-text-secondary mb-1 flex min-h-6 items-start justify-between gap-2 text-xs sm:mb-2 sm:min-h-8`,
              children: [
                (0, L.jsx)(`span`, {
                  children: a.formatMessage({
                    id: `learningBlock.guitarFretboardMapV4.dragInstruction`,
                    defaultMessage: `Select or drag a note`,
                  }),
                }),
                (0, L.jsx)(`span`, {
                  className: `text-right font-semibold`,
                  children: a.formatMessage(
                    {
                      id: `learningBlock.guitarFretboardMapV4.inspectedLabel`,
                      defaultMessage: `String {string} · fret {fret} · {note}{octave}`,
                    },
                    {
                      string: o.inspectString,
                      fret: o.inspectFret,
                      note: o.note,
                      octave: o.octave,
                    },
                  ),
                }),
              ],
            }),
            (0, L.jsx)(`div`, {
              className: P.wideBoard,
              children: (0, L.jsx)(U, {
                state: o,
                focusedPitch: d,
                startFret: 0,
                endFret: 12,
                onInspect: f,
                onMoveWithKeyboard: p,
                cellRefs: l,
              }),
            }),
            (0, L.jsxs)(`div`, {
              className: P.compactBoards,
              children: [
                (0, L.jsx)(U, {
                  state: o,
                  focusedPitch: d,
                  startFret: 0,
                  endFret: 6,
                  compact: !0,
                  onInspect: f,
                  onMoveWithKeyboard: p,
                  cellRefs: l,
                }),
                (0, L.jsx)(U, {
                  state: o,
                  focusedPitch: d,
                  startFret: 7,
                  endFret: 12,
                  compact: !0,
                  onInspect: f,
                  onMoveWithKeyboard: p,
                  cellRefs: l,
                }),
              ],
            }),
          ],
        });
      }),
      (G = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = r.focusNote ? S.indexOf(r.focusNote) + 1 : 0,
          o = h([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.guitarFretboardMapV4.allNotes`,
                defaultMessage: `All`,
              }),
            },
            ...S.map((e, t) => ({ value: t + 1, label: C[t], ariaLabel: e })),
          ]);
        return (0, L.jsx)(f, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.guitarFretboardMapV4.controlHelp`,
            defaultMessage: `Choose a pitch class to highlight all of its positions on the fretboard. Use arrow keys on the selected position to inspect adjacent strings and frets.`,
          }),
          children: (0, L.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: 12,
                step: 1,
                value: a,
                options: o,
                variable: n.formatMessage({
                  id: `learningBlock.guitarFretboardMapV4.noteControl`,
                  defaultMessage: `Find note`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.guitarFretboardMapV4.noteControlAria`,
                  defaultMessage: `Highlight a pitch class`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, focus_note: e === 0 ? `none` : S[e - 1] }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = `${r.comparisonFrom} → ${r.comparisonTo}`,
          o = r.focusNote ? k(r.focusNote).length : 0,
          s = r.focusNote
            ? n.formatMessage(
                r.isNaturalHalfStep
                  ? t({
                      id: `learningBlock.guitarFretboardMapV4.captionFocusedNatural`,
                      defaultMessage: `{note}: {count, plural, one {# position} other {# positions}} · {adjacent}: 1 semitone, no accidental · 12: {open}{octave} (+1 octave)`,
                    })
                  : t({
                      id: `learningBlock.guitarFretboardMapV4.captionFocused`,
                      defaultMessage: `{note}: {count, plural, one {# position} other {# positions}} · {adjacent}: 1 semitone · 12: {open}{octave} (+1 octave)`,
                    }),
                {
                  note: r.focusNote,
                  count: o,
                  adjacent: a,
                  open: r.string.open,
                  octave: r.octaveReturn,
                },
              )
            : n.formatMessage(
                r.isNaturalHalfStep
                  ? t({
                      id: `learningBlock.guitarFretboardMapV4.captionUnfocusedNatural`,
                      defaultMessage: `{adjacent}: 1 semitone, no accidental · 12: {open}{octave} (+1 octave)`,
                    })
                  : t({
                      id: `learningBlock.guitarFretboardMapV4.captionUnfocused`,
                      defaultMessage: `{adjacent}: 1 semitone · 12: {open}{octave} (+1 octave)`,
                    }),
                { adjacent: a, open: r.string.open, octave: r.octaveReturn },
              );
        return (0, L.jsx)(p, {
          reserveLines: 2,
          children: (0, L.jsx)(d, { content: s }),
        });
      }));
  }))();
}
q();
export { K as Caption, G as Controls, W as Visualization };
//# sourceMappingURL=visualization-3deb59b0c367.js.map
