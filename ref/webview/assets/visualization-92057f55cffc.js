import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as ee,
  d as te,
  i as ne,
  n as g,
  o as re,
  r as _,
  s as ie,
  t as v,
  u as y,
} from "./model-cc7884047369.js";
var b, x;
function S() {
  return (S = e(() => {
    (i(),
      (b = a()),
      (x = (e) =>
        (0, b.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          viewBox: `5 0 35 75`,
          fill: `currentColor`,
          ...e,
          children: (0, b.jsxs)(`g`, {
            transform: `matrix(1.010278 0 0 1.010278 -24.38602 -.986803)`,
            children: [
              (0, b.jsx)(`path`, {
                d: `M39.71 63.679c-.392 2.092 1.79 6.436 6.18 6.578 5.31.172 8.7-3.889 7.12-10.516L45.087 23.17c-.944-4.353-.236-6.714.268-8.122 1.344-3.754 4.701-5.302 5.518-4.1.467.686 1.595 3.895-1.617 9.641-2.505 4.482-14.16 10.36-15.014 20.877-.74 9.147 8.834 15.902 17.098 13.246 5.486-1.763 8.314-10.09 4.918-14.385-8.962-11.335-23.334 6.012-9.411 10.765-1.514-1.192-2.546-2.114-2.739-3.241-1.87-10.976 14.633-8.078 10.186 2.334-1.828 4.282-9.214 5.11-13.42 1.29-3.524-3.2-5.087-9.364-1.166-13.79 5.311-5.993 11.581-11.374 13.246-19.579 1.97-9.703-4.46-17.267-8.525-7.723-1.364 3.202-1.872 6.417-.566 12.578l7.918 37.347c.566 2.674.187 6.353-2.309 8.044-1.236.838-5.61 1.415-6.68-.356z`,
              }),
              (0, b.jsx)(`ellipse`, {
                cx: 42.187,
                cy: 64.057,
                rx: 3.733,
                ry: 3.798,
              }),
            ],
          }),
        })));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, ae, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((C = `_visualization_1eiyh_1`),
      (w = `_thumbnailVisual_1eiyh_6`),
      (T = `_staff_1eiyh_10`),
      (E = `_thumbnail_1eiyh_6`),
      (D = `_staffLine_1eiyh_24`),
      (O = `_clef_1eiyh_33`),
      (k = `_chord_1eiyh_49`),
      (A = `_active_1eiyh_60`),
      (j = `_quality_1eiyh_65`),
      (M = `_notation_1eiyh_77`),
      (N = `_intervalRail_1eiyh_82`),
      (P = `_noteRow_1eiyh_93`),
      (F = `_intervalTick_1eiyh_101`),
      (ae = `_accidental_1eiyh_114`),
      (I = `_notehead_1eiyh_125`),
      (L = `_role_1eiyh_141`),
      (R = `_altered_1eiyh_149`),
      (z = `_ledger_1eiyh_157`),
      (B = `_readout_1eiyh_165`),
      (V = `_notes_1eiyh_172`),
      (H = `_intervals_1eiyh_178`),
      (U = {
        visualization: C,
        thumbnailVisual: w,
        staff: T,
        thumbnail: E,
        staffLine: D,
        clef: O,
        chord: k,
        active: A,
        quality: j,
        notation: M,
        intervalRail: N,
        noteRow: P,
        intervalTick: F,
        accidental: ae,
        notehead: I,
        role: L,
        altered: R,
        ledger: z,
        readout: B,
        notes: V,
        intervals: H,
      }));
  }))();
}
var G, K, q, J, Y, X, Z, Q, $, oe, se;
function ce() {
  return (ce = e(() => {
    (s(),
      n(),
      c(),
      f(),
      m(),
      re(),
      S(),
      W(),
      (G = a()),
      (K = {
        major: t({
          id: `learningBlock.chordConstructionV4.quality.major.short`,
          defaultMessage: `Maj.`,
        }),
        minor: t({
          id: `learningBlock.chordConstructionV4.quality.minor.short`,
          defaultMessage: `Min.`,
        }),
        diminished: t({
          id: `learningBlock.chordConstructionV4.quality.diminished.short`,
          defaultMessage: `Dim.`,
        }),
        augmented: t({
          id: `learningBlock.chordConstructionV4.quality.augmented.short`,
          defaultMessage: `Aug.`,
        }),
      }),
      (q = {
        major: t({
          id: `learningBlock.chordConstructionV4.quality.major`,
          defaultMessage: `major`,
        }),
        minor: t({
          id: `learningBlock.chordConstructionV4.quality.minor`,
          defaultMessage: `minor`,
        }),
        diminished: t({
          id: `learningBlock.chordConstructionV4.quality.diminished`,
          defaultMessage: `diminished`,
        }),
        augmented: t({
          id: `learningBlock.chordConstructionV4.quality.augmented`,
          defaultMessage: `augmented`,
        }),
      }),
      (J = {
        M3: t({
          id: `learningBlock.chordConstructionV4.interval.majorThird`,
          defaultMessage: `major 3rd`,
        }),
        m3: t({
          id: `learningBlock.chordConstructionV4.interval.minorThird`,
          defaultMessage: `minor 3rd`,
        }),
        P5: t({
          id: `learningBlock.chordConstructionV4.interval.perfectFifth`,
          defaultMessage: `perfect 5th`,
        }),
        d5: t({
          id: `learningBlock.chordConstructionV4.interval.diminishedFifth`,
          defaultMessage: `diminished 5th`,
        }),
        A5: t({
          id: `learningBlock.chordConstructionV4.interval.augmentedFifth`,
          defaultMessage: `augmented 5th`,
        }),
      }),
      (Y = {
        major: t({
          id: `learningBlock.chordConstructionV4.caption.major`,
          defaultMessage: `{root} major: 3rd +4 · 5th +7 semitones`,
        }),
        minor: t({
          id: `learningBlock.chordConstructionV4.caption.minor`,
          defaultMessage: `{root} minor: lower the 3rd 1 semitone`,
        }),
        diminished: t({
          id: `learningBlock.chordConstructionV4.caption.diminished`,
          defaultMessage: `{root} diminished: lower the 3rd and 5th 1 semitone`,
        }),
        augmented: t({
          id: `learningBlock.chordConstructionV4.caption.augmented`,
          defaultMessage: `{root} augmented: raise the 5th 1 semitone`,
        }),
      }),
      (X = p(g.map((e, t) => ({ label: e, value: t })))),
      (Z = (e, t) => e.formatMessage(J[t])),
      (Q = (e, t) => {
        let n = [`R`, `3`, `5`][e];
        return t === `lowered` ? `${n}↓` : t === `raised` ? `${n}↑` : n;
      }),
      ($ = ({ values: e, presentationMode: n }) => {
        let i = r(),
          { root: a, quality: o } = y(e),
          s = n === `thumbnail`,
          c = ee(a, o),
          l = s ? [c] : ne(a),
          {
            lineGap: u,
            lineYs: d,
            memberYs: f,
            rootY: p,
          } = te(a, s ? `thumbnail` : `standard`),
          m = i.formatMessage(q[o]),
          h = i.formatMessage(
            t(
              s
                ? {
                    id: `learningBlock.chordConstructionV4.visual.thumbnailAria`,
                    defaultMessage: `One root-position {quality} triad on {root}: {notes}; {third} is {thirdSemitones, plural, one {# semitone} other {# semitones}} and {fifth} is {fifthSemitones, plural, one {# semitone} other {# semitones}} above the root.`,
                  }
                : {
                    id: `learningBlock.chordConstructionV4.visual.aria`,
                    defaultMessage: `Four root-position triads on {root}. {quality} is selected: {notes}; {third} is {thirdSemitones, plural, one {# semitone} other {# semitones}} and {fifth} is {fifthSemitones, plural, one {# semitone} other {# semitones}} above the root.`,
                  },
            ),
            {
              root: a,
              quality: m,
              notes: c.notes.join(`–`),
              third: Z(i, c.third.short),
              thirdSemitones: c.third.semitones,
              fifth: Z(i, c.fifth.short),
              fifthSemitones: c.fifth.semitones,
            },
          );
        return (0, G.jsx)(`div`, {
          "aria-label": h,
          className: `${U.visualization} ${s ? U.thumbnailVisual : ``} text-token-text-primary`,
          role: `img`,
          children: (0, G.jsxs)(`div`, {
            className: `${U.staff} ${s ? U.thumbnail : ``}`,
            children: [
              d.map((e) =>
                (0, G.jsx)(
                  `span`,
                  { className: U.staffLine, style: { top: `${e}px` } },
                  e,
                ),
              ),
              (0, G.jsx)(x, { "aria-hidden": !0, className: U.clef }),
              l.map((e) => {
                let t = e.quality === o;
                return (0, G.jsxs)(
                  `div`,
                  {
                    className: `${U.chord} ${t ? U.active : ``}`,
                    children: [
                      s
                        ? null
                        : (0, G.jsx)(`div`, {
                            className: `${U.quality} text-xs font-semibold`,
                            children: i.formatMessage(K[e.quality]),
                          }),
                      (0, G.jsxs)(`div`, {
                        className: U.notation,
                        children: [
                          (0, G.jsx)(`span`, {
                            className: U.intervalRail,
                            style: {
                              top: `${p - u * 2}px`,
                              height: `${u * 2}px`,
                            },
                          }),
                          f.map((t, n) => {
                            let r = n,
                              i = e.notes[r],
                              a = ie(e.quality, r);
                            return (0, G.jsxs)(
                              `span`,
                              {
                                className: U.noteRow,
                                style: { top: `${t}px` },
                                children: [
                                  (0, G.jsx)(`span`, {
                                    className: U.intervalTick,
                                  }),
                                  _(i)
                                    ? (0, G.jsx)(`span`, {
                                        className: `${U.accidental} text-xs font-semibold`,
                                        children: _(i),
                                      })
                                    : null,
                                  (0, G.jsx)(`span`, { className: U.notehead }),
                                  s
                                    ? null
                                    : (0, G.jsx)(`span`, {
                                        className: `${U.role} ${a ? U.altered : ``} text-xs`,
                                        children: Q(r, a),
                                      }),
                                ],
                              },
                              i,
                            );
                          }),
                          a === `C`
                            ? (0, G.jsx)(`span`, {
                                className: U.ledger,
                                style: { top: `${p}px` },
                              })
                            : null,
                        ],
                      }),
                      s
                        ? null
                        : (0, G.jsxs)(`div`, {
                            className: U.readout,
                            children: [
                              (0, G.jsx)(`div`, {
                                className: `${U.notes} text-xs font-semibold`,
                                children: e.notes.join(`–`),
                              }),
                              (0, G.jsxs)(`div`, {
                                className: `${U.intervals} text-xs`,
                                children: [
                                  (0, G.jsx)(`span`, {
                                    children: `${e.third.short} · ${e.third.semitones} st`,
                                  }),
                                  (0, G.jsx)(`span`, {
                                    children: `${e.fifth.short} · ${e.fifth.semitones} st`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                    ],
                  },
                  e.quality,
                );
              }),
            ],
          }),
        });
      }),
      (oe = ({ values: e, setValues: t }) => {
        let n = r(),
          { root: i, quality: a } = y(e),
          s = n.formatMessage({
            id: `learningBlock.chordConstructionV4.controls.root`,
            defaultMessage: `Root`,
          }),
          c = n.formatMessage({
            id: `learningBlock.chordConstructionV4.controls.quality`,
            defaultMessage: `Quality`,
          }),
          l = p(
            v.map((e, t) => ({
              label: n.formatMessage(K[e]),
              ariaLabel: n.formatMessage(q[e]),
              value: t,
            })),
          );
        return (0, G.jsx)(u, {
          children: (0, G.jsx)(h, {
            inputs: [
              {
                ariaLabel: s,
                min: 0,
                max: g.length - 1,
                step: 1,
                value: g.indexOf(i),
                variable: s,
                variableFormat: `text`,
                options: X,
                onChange: (e) => {
                  let n = g[e];
                  n &&
                    t(
                      (e) => ({ ...e, root: n }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                ariaLabel: c,
                min: 0,
                max: v.length - 1,
                step: 1,
                value: v.indexOf(a),
                options: l,
                onChange: (e) => {
                  let n = v[e];
                  n &&
                    t(
                      (e) => ({ ...e, quality: n }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (se = ({ values: e }) => {
        let t = r(),
          { root: n, quality: i } = y(e);
        return (0, G.jsx)(d, {
          reserveLines: 2,
          children: (0, G.jsx)(l, {
            content: t.formatMessage(Y[i], { root: n }),
          }),
        });
      }));
  }))();
}
ce();
export { se as Caption, oe as Controls, $ as Visualization };
//# sourceMappingURL=visualization-92057f55cffc.js.map
