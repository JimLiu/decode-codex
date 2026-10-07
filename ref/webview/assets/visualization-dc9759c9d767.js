import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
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
import { n as _, t as ee } from "./type-d4074e9cd37d.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (ee(),
      (v = [`diminished`, `minor`, `perfect`, `major`, `augmented`]),
      (y = [`C`, `D`, `E`, `F`, `G`, `A`, `B`]),
      (b = [0, 2, 4, 5, 7, 9, 11]),
      (x = [0, 2, 4, 5, 7, 9, 11, 12]),
      (S = new Set([1, 4, 5, 8])),
      (C = new Set(_.parameters.lower_note.allowedValues)),
      (w = (e) => S.has(e)),
      (T = (e, t) =>
        e === 1
          ? t === `perfect` || t === `augmented`
          : w(e)
            ? t === `diminished` || t === `perfect` || t === `augmented`
            : t !== `perfect`),
      (E = (e, t) =>
        w(e)
          ? t === `diminished`
            ? -1
            : +(t === `augmented`)
          : t === `diminished`
            ? -2
            : t === `minor`
              ? -1
              : +(t === `augmented`)),
      (D = (e, t) => x[e - 1] + E(e, t)),
      (O = (e) => (e > 0 ? `♯`.repeat(e) : e < 0 ? `♭`.repeat(-e) : ``)),
      (k = (e) => {
        let [t, n] = e.split(`-`);
        return {
          letterIndex: y.indexOf(t),
          alteration: n === `sharp` ? 1 : n === `flat` ? -1 : 0,
        };
      }),
      (A = (e, t, n, r) =>
        Math.max(n, Math.min(r, Math.round(Number.isFinite(e) ? e : t)))),
      (j = (e) => {
        let t = C.has(e.lower_note)
            ? e.lower_note
            : _.parameters.lower_note.defaultValue,
          n = A(e.intervalNumber, 4, 1, 8),
          r = v[A(e.quality, 2, 0, 4)],
          i = T(n, r) ? r : w(n) ? `perfect` : `major`,
          { alteration: a, letterIndex: o } = k(t),
          s = o + n - 1,
          c = y[s % 7],
          l = b[s % 7] + Math.floor(s / 7) * 12 - b[o],
          u = D(n, i),
          d = a + u - l,
          f = `${y[o]}${O(a)}`,
          p = `${c}${O(d)}`,
          m = Array.from({ length: n }, (e, t) =>
            t === 0 ? f : t === n - 1 ? p : y[(o + t) % 7],
          ),
          h = b[o] + a;
        return {
          family: w(n) ? `perfect` : `major-minor`,
          intervalNumber: n,
          letterIndex: o,
          letterSpan: m,
          lowerLabel: f,
          lowerPitch: h,
          quality: i,
          qualityIndex: v.indexOf(i),
          semitones: u,
          upperLabel: p,
          upperPitch: h + u,
        };
      }));
  }))();
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = `_chartEntry_3191z_1`), (P = { chartEntry: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      M(),
      F(),
      (I = o()),
      (L = [1, 2, 3, 4, 5, 6, 7, 8]),
      (R = new Set([1, 3, 6, 8, 10])),
      (z = Array.from({ length: 25 }, (e, t) => t).filter(
        (e) => !R.has(e % 12),
      )),
      (B = Array.from({ length: 24 }, (e, t) => t)
        .filter((e) => R.has(e % 12))
        .map((e) => ({
          pitch: e,
          whitesBefore: z.filter((t) => t < e).length,
        }))),
      (V = t({
        diminished: {
          id: `learningBlocks.musicalIntervalChart.quality.diminished`,
          defaultMessage: `Diminished`,
        },
        minor: {
          id: `learningBlocks.musicalIntervalChart.quality.minor`,
          defaultMessage: `Minor`,
        },
        perfect: {
          id: `learningBlocks.musicalIntervalChart.quality.perfect`,
          defaultMessage: `Perfect`,
        },
        major: {
          id: `learningBlocks.musicalIntervalChart.quality.major`,
          defaultMessage: `Major`,
        },
        augmented: {
          id: `learningBlocks.musicalIntervalChart.quality.augmented`,
          defaultMessage: `Augmented`,
        },
      })),
      (H = t({
        diminished: {
          id: `learningBlocks.musicalIntervalChart.qualityShort.diminished`,
          defaultMessage: `dim`,
        },
        minor: {
          id: `learningBlocks.musicalIntervalChart.qualityShort.minor`,
          defaultMessage: `min`,
        },
        perfect: {
          id: `learningBlocks.musicalIntervalChart.qualityShort.perfect`,
          defaultMessage: `P`,
        },
        major: {
          id: `learningBlocks.musicalIntervalChart.qualityShort.major`,
          defaultMessage: `Maj`,
        },
        augmented: {
          id: `learningBlocks.musicalIntervalChart.qualityShort.augmented`,
          defaultMessage: `aug`,
        },
      })),
      (U = t({
        unison: {
          id: `learningBlocks.musicalIntervalChart.number.unison`,
          defaultMessage: `Unison`,
        },
        second: {
          id: `learningBlocks.musicalIntervalChart.number.second`,
          defaultMessage: `Second`,
        },
        third: {
          id: `learningBlocks.musicalIntervalChart.number.third`,
          defaultMessage: `Third`,
        },
        fourth: {
          id: `learningBlocks.musicalIntervalChart.number.fourth`,
          defaultMessage: `Fourth`,
        },
        fifth: {
          id: `learningBlocks.musicalIntervalChart.number.fifth`,
          defaultMessage: `Fifth`,
        },
        sixth: {
          id: `learningBlocks.musicalIntervalChart.number.sixth`,
          defaultMessage: `Sixth`,
        },
        seventh: {
          id: `learningBlocks.musicalIntervalChart.number.seventh`,
          defaultMessage: `Seventh`,
        },
        octave: {
          id: `learningBlocks.musicalIntervalChart.number.octave`,
          defaultMessage: `Octave`,
        },
      })),
      (W = [
        `unison`,
        `second`,
        `third`,
        `fourth`,
        `fifth`,
        `sixth`,
        `seventh`,
        `octave`,
      ]),
      (G = (e, t) => t.formatMessage(V[e])),
      (K = (e, t) => t.formatMessage(H[e])),
      (q = (e, t) => t.formatMessage(U[W[e - 1]])),
      (J = ({ analysis: e, setValues: t }) => {
        let r = i(),
          a = v.map((e) => G(e, r)),
          o = v.map((e) => K(e, r)),
          c = L.map((e) => q(e, r)),
          l = e.semitones === 6;
        return (0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [
            (0, I.jsxs)(`div`, {
              className: `grid items-end gap-x-1 max-sm:gap-x-0.5`,
              style: { gridTemplateColumns: `4rem repeat(8, minmax(0, 1fr))` },
              children: [
                (0, I.jsx)(`span`, {
                  className: `text-token-text-tertiary text-xs`,
                  children: r.formatMessage({
                    id: `learningBlocks.musicalIntervalChart.chart.quality`,
                    defaultMessage: `Quality`,
                  }),
                }),
                L.map((t) =>
                  (0, I.jsx)(
                    `span`,
                    {
                      className: n(
                        `rounded-t-md py-0.5 text-center text-xs font-semibold`,
                        t === e.intervalNumber
                          ? `bg-token-main-surface-secondary text-token-text-primary`
                          : `text-token-text-secondary`,
                      ),
                      children: r.formatNumber(t),
                    },
                    t,
                  ),
                ),
                (0, I.jsx)(`span`, {}),
                L.map((e) =>
                  (0, I.jsx)(
                    `span`,
                    {
                      className: n(
                        `mb-1 h-0.5 rounded-full`,
                        w(e)
                          ? `bg-(--learning-block-color-companion)`
                          : `bg-(--learning-block-color-secondary)`,
                      ),
                    },
                    `family-${e}`,
                  ),
                ),
                v.map((i, u) =>
                  (0, I.jsxs)(
                    `div`,
                    {
                      className: `contents`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: n(
                            `pe-1 text-xs whitespace-nowrap`,
                            e.quality === i
                              ? `text-token-text-primary font-semibold`
                              : `text-token-text-secondary`,
                          ),
                          children: o[u],
                        }),
                        L.map((o, d) => {
                          let f = T(o, i),
                            p = f ? D(o, i) : void 0,
                            m = e.intervalNumber === o && e.quality === i,
                            h = l && p === 6 && !m;
                          return f
                            ? (0, I.jsx)(
                                `button`,
                                {
                                  "aria-label": r.formatMessage(
                                    {
                                      id: `learningBlocks.musicalIntervalChart.chart.entryAria`,
                                      defaultMessage: `{quality} {number}, {semitones} semitones`,
                                    },
                                    {
                                      quality: a[u],
                                      number: c[d],
                                      semitones: r.formatNumber(p),
                                    },
                                  ),
                                  "aria-pressed": m,
                                  className: n(
                                    P.chartEntry,
                                    `my-px flex h-5 min-w-0 items-center justify-center rounded-md text-xs transition-colors`,
                                    m
                                      ? `bg-(--learning-block-accent) font-semibold text-white`
                                      : h
                                        ? `border border-(--learning-block-accent) text-token-text-primary font-semibold`
                                        : `bg-token-main-surface-secondary text-token-text-secondary hover:text-token-text-primary`,
                                  ),
                                  onClick: () =>
                                    t(
                                      (e) => ({
                                        ...e,
                                        intervalNumber: o,
                                        quality: u,
                                      }),
                                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                                    ),
                                  type: `button`,
                                  children: r.formatNumber(p),
                                },
                                `${i}-${o}`,
                              )
                            : (0, I.jsx)(
                                `span`,
                                {
                                  "aria-hidden": !0,
                                  className: `text-token-text-tertiary my-px flex h-5 min-w-0 items-center justify-center rounded-md text-xs`,
                                  children: `·`,
                                },
                                `${i}-${o}`,
                              );
                        }),
                      ],
                    },
                    i,
                  ),
                ),
              ],
            }),
            (0, I.jsxs)(`div`, {
              className: `mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs`,
              children: [
                (0, I.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                  children: [
                    (0, I.jsx)(`span`, {
                      className: `h-1 w-3 rounded-full bg-(--learning-block-color-companion)`,
                    }),
                    r.formatMessage({
                      id: `learningBlocks.musicalIntervalChart.chart.perfectFamily`,
                      defaultMessage: `Perfect: 1, 4, 5, 8`,
                    }),
                  ],
                }),
                (0, I.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                  children: [
                    (0, I.jsx)(`span`, {
                      className: `h-1 w-3 rounded-full bg-(--learning-block-color-secondary)`,
                    }),
                    r.formatMessage({
                      id: `learningBlocks.musicalIntervalChart.chart.majorMinorFamily`,
                      defaultMessage: `Major/minor: 2, 3, 6, 7`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (Y = ({ analysis: e }) => {
        let t = i(),
          r = 68 - e.letterIndex * 4,
          a = r - (e.intervalNumber - 1) * 4,
          o = e.lowerPitch,
          s = e.upperPitch,
          c = z.length,
          l = [
            { label: e.lowerLabel, x: 27, y: r },
            { label: e.upperLabel, x: 73, y: a },
          ],
          u = l.flatMap((e, t) => {
            let n = [];
            if (e.y < 24)
              for (let r = 16; r >= e.y; r -= 8)
                n.push({ noteIndex: t, x: e.x, y: r });
            if (e.y > 56)
              for (let r = 64; r <= e.y; r += 8)
                n.push({ noteIndex: t, x: e.x, y: r });
            return n;
          });
        return (0, I.jsxs)(`div`, {
          "aria-hidden": !0,
          className: `mt-2 grid min-w-0 grid-cols-1 items-start gap-x-3 gap-y-1 sm:grid-cols-2`,
          children: [
            (0, I.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, I.jsxs)(`div`, {
                  className: `relative h-20`,
                  children: [
                    [0, 1, 2, 3, 4].map((e) =>
                      (0, I.jsx)(
                        `span`,
                        {
                          className: `bg-token-border-heavy absolute right-1 left-1 h-px`,
                          style: { top: `${24 + e * 8}px` },
                        },
                        e,
                      ),
                    ),
                    u.map((e) =>
                      (0, I.jsx)(
                        `span`,
                        {
                          className: `bg-token-border-heavy absolute h-px w-7 -translate-x-1/2`,
                          style: { left: `${e.x}%`, top: `${e.y}px` },
                        },
                        `${e.noteIndex}-${e.y}`,
                      ),
                    ),
                    l.map((e, t) =>
                      (0, I.jsxs)(
                        `span`,
                        {
                          children: [
                            (0, I.jsx)(`span`, {
                              className: n(
                                `absolute h-2.5 w-3.5 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%]`,
                                t === 0
                                  ? `bg-(--learning-block-color-primary)`
                                  : `bg-(--learning-block-accent)`,
                              ),
                              style: { left: `${e.x}%`, top: `${e.y}px` },
                            }),
                            (0, I.jsx)(`span`, {
                              className: `text-token-text-primary absolute -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                              style: { left: `${e.x}%`, top: `${e.y - 16}px` },
                              children: e.label,
                            }),
                          ],
                        },
                        `${e.label}-${t}`,
                      ),
                    ),
                  ],
                }),
                (0, I.jsx)(`div`, {
                  className: `mt-0.5 flex min-w-0 flex-wrap items-center justify-center gap-x-0.5 text-xs`,
                  children: e.letterSpan.map((t, r) =>
                    (0, I.jsxs)(
                      `span`,
                      {
                        className: `contents`,
                        children: [
                          r > 0
                            ? (0, I.jsx)(`span`, {
                                className: `text-token-text-tertiary`,
                                children: `·`,
                              })
                            : null,
                          (0, I.jsx)(`span`, {
                            className: n(
                              r === 0
                                ? `text-(--learning-block-color-primary) font-semibold`
                                : r === e.letterSpan.length - 1
                                  ? `text-(--learning-block-accent) font-semibold`
                                  : `text-token-text-secondary`,
                            ),
                            children: t,
                          }),
                        ],
                      },
                      `${t}-${r}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, I.jsx)(`div`, {
              className: `min-w-0 sm:pt-4`,
              children: (0, I.jsxs)(`div`, {
                className: `relative h-14 overflow-hidden rounded-b-md border border-black/25 bg-white`,
                children: [
                  (0, I.jsx)(`div`, {
                    className: `absolute inset-0 flex`,
                    children: z.map((e) =>
                      (0, I.jsx)(
                        `span`,
                        {
                          className: n(
                            `h-full min-w-0 flex-1 border-r border-black/15 last:border-r-0`,
                            e === o || e === s
                              ? `bg-(--learning-block-accent)`
                              : e > o && e < s
                                ? `bg-(--learning-block-accent-surface)`
                                : `bg-white`,
                          ),
                        },
                        e,
                      ),
                    ),
                  }),
                  B.map(({ pitch: e, whitesBefore: t }) =>
                    (0, I.jsx)(
                      `span`,
                      {
                        className: n(
                          `absolute top-0 z-10 h-8 -translate-x-1/2 rounded-b-sm border border-black`,
                          e === o || e === s
                            ? `bg-(--learning-block-accent)`
                            : e > o && e < s
                              ? `bg-(--learning-block-color-primary)`
                              : `bg-black`,
                        ),
                        style: {
                          left: `${(t / c) * 100}%`,
                          width: `${72 / c}%`,
                        },
                      },
                      e,
                    ),
                  ),
                ],
              }),
            }),
            (0, I.jsxs)(`div`, {
              className: `text-token-text-secondary flex min-h-5 flex-wrap items-center justify-center gap-x-2 text-center text-xs sm:col-span-2`,
              children: [
                (0, I.jsx)(`span`, {
                  className: `font-semibold whitespace-nowrap`,
                  children: e.lowerLabel,
                }),
                (0, I.jsx)(`span`, {
                  className: `font-semibold`,
                  children: t.formatMessage(
                    {
                      id: `learningBlocks.musicalIntervalChart.keyboard.semitones`,
                      defaultMessage: `{count} semitones`,
                    },
                    { count: t.formatNumber(e.semitones) },
                  ),
                }),
                (0, I.jsx)(`span`, {
                  className: `font-semibold whitespace-nowrap`,
                  children: e.upperLabel,
                }),
              ],
            }),
          ],
        });
      }),
      (X = ({ presentationMode: e, setValues: t, values: r }) => {
        let a = i(),
          o = j(r),
          s = e === `thumbnail`,
          c = G(o.quality, a),
          l = q(o.intervalNumber, a),
          u = a.formatMessage(
            {
              id: `learningBlocks.musicalIntervalChart.visual.aria`,
              defaultMessage: `{quality} {number}: {lower} to {upper}, {semitones} semitones, counting {span}`,
            },
            {
              lower: o.lowerLabel,
              number: l,
              quality: c,
              semitones: a.formatNumber(o.semitones),
              span: o.letterSpan.join(` `),
              upper: o.upperLabel,
            },
          );
        return s
          ? (0, I.jsxs)(`div`, {
              "aria-label": u,
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1 p-2`,
              role: `img`,
              children: [
                (0, I.jsxs)(`span`, {
                  className: `text-center text-xs font-semibold whitespace-nowrap`,
                  children: [K(o.quality, a), a.formatNumber(o.intervalNumber)],
                }),
                (0, I.jsx)(`div`, {
                  className: `grid gap-px`,
                  style: {
                    gridTemplateColumns: `repeat(8, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(5, 5px)`,
                  },
                  children: v.flatMap((e, t) =>
                    L.map((n) => {
                      let r = T(n, e),
                        i = n === o.intervalNumber && e === o.quality;
                      return (0, I.jsx)(
                        `span`,
                        {
                          className: `rounded-xs`,
                          style: {
                            backgroundColor: i
                              ? `var(--learning-block-accent)`
                              : r
                                ? `var(--text-tertiary)`
                                : `transparent`,
                            opacity: i ? 1 : 0.45,
                          },
                        },
                        `${t}-${n}`,
                      );
                    }),
                  ),
                }),
                (0, I.jsx)(`span`, {
                  className: `text-token-text-secondary text-center text-xs whitespace-nowrap`,
                  children: a.formatMessage(
                    {
                      id: `learningBlocks.musicalIntervalChart.thumbnail.semitones`,
                      defaultMessage: `{count} st`,
                    },
                    { count: a.formatNumber(o.semitones) },
                  ),
                }),
              ],
            })
          : (0, I.jsxs)(`div`, {
              "aria-label": u,
              "data-learning-block-wide-width": `full`,
              className: n(
                `text-token-text-primary mx-auto w-full max-w-2xl min-w-0 px-6  pb-4`,
              ),
              role: `group`,
              children: [
                (0, I.jsx)(J, { analysis: o, setValues: t }),
                (0, I.jsx)(Y, { analysis: o }),
              ],
            });
      }),
      (Z = ({ setValues: e, values: t }) => {
        let n = i(),
          r = j(t),
          a = m(
            L.map((e) => ({
              value: e,
              label: n.formatNumber(e),
              ariaLabel: q(e, n),
            })),
          ),
          o = m(
            v.flatMap((e, t) =>
              T(r.intervalNumber, e)
                ? [{ value: t, label: K(e, n), ariaLabel: G(e, n) }]
                : [],
            ),
          );
        return (0, I.jsx)(d, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.musicalIntervalChart.controls.help`,
            defaultMessage: `Choose an interval number and a valid quality to update the chart, note spelling, and keyboard span.`,
          }),
          children: (0, I.jsx)(g, {
            inputs: [
              {
                min: 1,
                max: 8,
                step: 1,
                value: r.intervalNumber,
                options: a,
                variable: n.formatMessage({
                  id: `learningBlocks.musicalIntervalChart.controls.number`,
                  defaultMessage: `Number`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.musicalIntervalChart.controls.numberAria`,
                  defaultMessage: `Interval number`,
                }),
                onChange: (t) =>
                  e((e) => {
                    let n = j(e),
                      r = T(t, n.quality) ? n.qualityIndex : w(t) ? 2 : 3;
                    return { ...e, intervalNumber: t, quality: r };
                  }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
              {
                min: 0,
                max: 4,
                step: 1,
                value: r.qualityIndex,
                options: o,
                variable: n.formatMessage({
                  id: `learningBlocks.musicalIntervalChart.controls.quality`,
                  defaultMessage: `Quality`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.musicalIntervalChart.controls.qualityAria`,
                  defaultMessage: `Interval quality`,
                }),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, quality: t }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = i(),
          n = j(e),
          r = G(n.quality, t),
          a = q(n.intervalNumber, t),
          o = j({
            ...e,
            intervalNumber: n.intervalNumber === 4 ? 5 : 4,
            quality: n.intervalNumber === 4 ? 0 : 4,
          });
        return (0, I.jsx)(f, {
          reserveLines: 1,
          children: (0, I.jsx)(u, {
            content:
              n.semitones === 6
                ? t.formatMessage(
                    {
                      id: `learningBlocks.musicalIntervalChart.caption.tritone`,
                      defaultMessage: `{lower}–{upper} {quality}{number} = {lower}–{otherUpper} {otherQuality}{otherNumber} · 6 semitones`,
                    },
                    {
                      lower: n.lowerLabel,
                      upper: n.upperLabel,
                      quality: K(n.quality, t),
                      number: t.formatNumber(n.intervalNumber),
                      otherUpper: o.upperLabel,
                      otherQuality: K(o.quality, t),
                      otherNumber: t.formatNumber(o.intervalNumber),
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlocks.musicalIntervalChart.caption.interval`,
                      defaultMessage: `{lower}–{upper}: {quality} {number}, {semitones} semitones`,
                    },
                    {
                      lower: n.lowerLabel,
                      number: a,
                      quality: r,
                      semitones: t.formatNumber(n.semitones),
                      upper: n.upperLabel,
                    },
                  ),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-dc9759c9d767.js.map
