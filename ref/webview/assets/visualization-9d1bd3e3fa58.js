import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
var g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      (g = a()),
      (_ = 36),
      (v = 84),
      (y = 43),
      (b = 69),
      (x = 48),
      (S = 65),
      (C = `7rem minmax(0, 1fr)`),
      (w = [
        { key: `bass`, low: 40, high: 64 },
        { key: `baritone`, low: 43, high: 67 },
        { key: `tenor`, low: 48, high: 72 },
        { key: `contralto`, low: 52, high: 76 },
        { key: `mezzoSoprano`, low: 57, high: 81 },
        { key: `soprano`, low: 60, high: 84, continuesHigher: !0 },
      ]),
      (T = new Set([0, 2, 4, 5, 7, 9, 11])),
      (E = [
        `c`,
        `cSharp`,
        `d`,
        `dSharp`,
        `e`,
        `f`,
        `fSharp`,
        `g`,
        `gSharp`,
        `a`,
        `aSharp`,
        `b`,
      ]),
      (D = Array.from({ length: 49 }, (e, t) => _ + t).filter((e) =>
        T.has(e % 12),
      )),
      (O = D.flatMap((e, t) =>
        t < D.length - 1 && D[t + 1] - e === 2 ? [t + 1] : [],
      )),
      (k = (e) =>
        Number.isFinite(e.classificationIndex)
          ? Math.min(
              w.length - 1,
              Math.max(0, Math.round(e.classificationIndex)),
            )
          : 2),
      (A = (e) => {
        let t = D.indexOf(e);
        return t >= 0
          ? ((t + 0.5) / D.length) * 100
          : (D.findIndex((t) => t > e) / D.length) * 100;
      }),
      (j = (e, t) => ({ left: `${A(e)}%`, width: `${A(t) - A(e)}%` })),
      (M = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.vocalRanges.pitch.note`,
            defaultMessage: `{note, select, c {C} cSharp {C♯} d {D} dSharp {D♯} e {E} f {F} fSharp {F♯} g {G} gSharp {G♯} a {A} aSharp {A♯} b {B} other {?}}{octave}`,
          },
          {
            note: E[t % 12],
            octave: e.formatNumber(Math.floor(t / 12) - 1, { useGrouping: !1 }),
          },
        )),
      (N = (e, n, r, i = !1) =>
        e.formatMessage(
          t(
            i
              ? {
                  id: `learningBlock.vocalRanges.pitch.openRange`,
                  defaultMessage: `{low}–{high}+`,
                }
              : {
                  id: `learningBlock.vocalRanges.pitch.range`,
                  defaultMessage: `{low}–{high}`,
                },
          ),
          { low: M(e, n), high: M(e, r) },
        )),
      (P = (e, t) => {
        switch (t) {
          case `bass`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.bass`,
              defaultMessage: `Bass`,
            });
          case `baritone`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.baritone`,
              defaultMessage: `Baritone`,
            });
          case `tenor`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.tenor`,
              defaultMessage: `Tenor`,
            });
          case `contralto`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.contralto`,
              defaultMessage: `Contralto`,
            });
          case `mezzoSoprano`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.mezzoSoprano`,
              defaultMessage: `Mezzo-soprano`,
            });
          case `soprano`:
            return e.formatMessage({
              id: `learningBlock.vocalRanges.voice.soprano`,
              defaultMessage: `Soprano`,
            });
        }
      }),
      (F = ({ low: e, high: t, active: n, children: r }) =>
        (0, g.jsx)(`div`, {
          className: `absolute inset-y-0 flex min-w-0 items-center justify-center rounded-full border px-1 text-xs font-semibold whitespace-nowrap transition-colors`,
          style: {
            ...j(e, t),
            background: n
              ? `var(--learning-block-accent-surface)`
              : `var(--bg-secondary)`,
            borderColor: n
              ? `var(--learning-block-accent)`
              : `var(--border-light)`,
            borderStyle: `dashed`,
            color: n ? `var(--learning-block-accent)` : `var(--text-secondary)`,
          },
          children: r,
        })),
      (I = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = k(e),
          o = w[a],
          s = t === `thumbnail`,
          c = N(r, o.low, o.high, o.continuesHigher),
          l = N(r, y, b),
          u = N(r, x, S),
          d = r.formatMessage(
            {
              id: `learningBlock.vocalRanges.visual.aria`,
              defaultMessage: `Vocal-range chart from {axisLow} to {axisHigh}. {voice} is highlighted with an approximate span of {endpoints}. The example singer's reliable range is {singerRange}; their narrower tessitura, where they most comfortably sustain notes, is {tessituraRange}. The six classifications overlap, and SATB names choral parts rather than voice types.`,
            },
            {
              axisLow: M(r, _),
              axisHigh: M(r, v),
              voice: P(r, o.key),
              endpoints: c,
              singerRange: l,
              tessituraRange: u,
            },
          );
        return s
          ? (0, g.jsxs)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1 p-1`,
              role: `img`,
              children: [
                (0, g.jsx)(`div`, {
                  className: `relative h-3 overflow-hidden rounded-sm border`,
                  style: { borderColor: `var(--border-heavy)` },
                  children: O.map((e) =>
                    (0, g.jsx)(
                      `span`,
                      {
                        className: `absolute top-0 h-2 -translate-x-1/2`,
                        style: {
                          left: `${(e / D.length) * 100}%`,
                          width: `${48 / D.length}%`,
                          background: `var(--text-primary)`,
                        },
                      },
                      e,
                    ),
                  ),
                }),
                (0, g.jsx)(`div`, {
                  className: `relative h-3 text-xs font-semibold`,
                  children: (0, g.jsx)(`span`, {
                    className: `absolute start-1/2 -translate-x-1/2`,
                    style: { color: `var(--learning-block-accent)` },
                    children: M(r, 60),
                  }),
                }),
                w.map((e, t) =>
                  (0, g.jsx)(
                    `div`,
                    {
                      className: `relative h-1.5`,
                      children: (0, g.jsx)(`span`, {
                        className: `absolute inset-y-0 rounded-full`,
                        style: {
                          ...j(e.low, e.high),
                          background:
                            a === t
                              ? `var(--learning-block-accent)`
                              : `var(--border-heavy)`,
                        },
                      }),
                    },
                    e.key,
                  ),
                ),
                (0, g.jsx)(`div`, {
                  className: `relative mt-0.5 h-1.5`,
                  children: (0, g.jsx)(`span`, {
                    className: `absolute inset-y-0 rounded-full border`,
                    style: {
                      ...j(y, b),
                      borderColor: `var(--learning-block-color-primary)`,
                    },
                  }),
                }),
                (0, g.jsx)(`div`, {
                  className: `relative h-1.5`,
                  children: (0, g.jsx)(`span`, {
                    className: `absolute inset-y-0 rounded-full`,
                    style: {
                      ...j(x, S),
                      background: `var(--learning-block-color-primary)`,
                    },
                  }),
                }),
              ],
            })
          : (0, g.jsxs)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary mx-auto flex w-full max-w-3xl flex-col px-6 pb-6`,
              role: `img`,
              children: [
                (0, g.jsxs)(`div`, {
                  className: `mb-1 grid items-end gap-x-2`,
                  style: { gridTemplateColumns: C },
                  children: [
                    (0, g.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: (0, g.jsx)(n, {
                        id: `learningBlock.vocalRanges.pitch`,
                        defaultMessage: `Pitch`,
                      }),
                    }),
                    (0, g.jsx)(`div`, {
                      className: `relative h-4 text-xs font-semibold`,
                      children: [2, 4, 6].map((e) =>
                        (0, g.jsx)(
                          `span`,
                          {
                            className: `absolute -translate-x-1/2 whitespace-nowrap`,
                            style: {
                              left: `${A((e + 1) * 12)}%`,
                              color:
                                e === 4
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-secondary)`,
                            },
                            children:
                              e === 4
                                ? (0, g.jsx)(n, {
                                    id: `learningBlock.vocalRanges.middleC`,
                                    defaultMessage: `C4 · middle C`,
                                  })
                                : M(r, (e + 1) * 12),
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, g.jsxs)(`div`, {
                  className: `mb-2 grid gap-x-2`,
                  style: { gridTemplateColumns: C },
                  children: [
                    (0, g.jsx)(`span`, {}),
                    (0, g.jsxs)(`div`, {
                      className: `relative flex h-9 overflow-hidden rounded-b-md border`,
                      style: { borderColor: `var(--border-heavy)` },
                      children: [
                        D.map((e) =>
                          (0, g.jsx)(
                            `span`,
                            {
                              className: `h-full flex-1 border-e last:border-e-0`,
                              style: {
                                background: `var(--bg-primary)`,
                                borderColor: `var(--border-light)`,
                              },
                            },
                            e,
                          ),
                        ),
                        O.map((e) =>
                          (0, g.jsx)(
                            `span`,
                            {
                              className: `absolute top-0 h-5 -translate-x-1/2 rounded-b-sm`,
                              style: {
                                left: `${(e / D.length) * 100}%`,
                                width: `${62 / D.length}%`,
                                background: `var(--text-primary)`,
                              },
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                  ],
                }),
                (0, g.jsx)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: w.map((e, t) =>
                    (0, g.jsxs)(
                      `div`,
                      {
                        className: `grid items-center gap-x-2`,
                        style: { gridTemplateColumns: C },
                        children: [
                          (0, g.jsx)(`span`, {
                            className: `min-w-0 text-xs font-semibold break-words whitespace-normal`,
                            style: {
                              color:
                                a === t
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-secondary)`,
                            },
                            children: P(r, e.key),
                          }),
                          (0, g.jsx)(`div`, {
                            className: s ? `relative h-4` : `relative h-5`,
                            children: (0, g.jsx)(F, {
                              active: a === t,
                              high: e.high,
                              low: e.low,
                              children: r.formatMessage(
                                {
                                  id: `learningBlock.vocalRanges.pitch.approximateRange`,
                                  defaultMessage: `≈ {range}`,
                                },
                                {
                                  range: N(r, e.low, e.high, e.continuesHigher),
                                },
                              ),
                            }),
                          }),
                        ],
                      },
                      e.key,
                    ),
                  ),
                }),
                (0, g.jsxs)(`div`, {
                  className: `mt-2 border-t pt-2`,
                  style: { borderColor: `var(--border-light)` },
                  children: [
                    (0, g.jsxs)(`div`, {
                      className: `grid items-center gap-x-2`,
                      style: { gridTemplateColumns: C },
                      children: [
                        (0, g.jsx)(`span`, {
                          className: `text-token-text-primary min-w-0 text-xs font-semibold break-words whitespace-normal`,
                          children: (0, g.jsx)(n, {
                            id: `learningBlock.vocalRanges.singer`,
                            defaultMessage: `Singer`,
                          }),
                        }),
                        (0, g.jsx)(`div`, {
                          className: s ? `relative h-4` : `relative h-5`,
                          children: (0, g.jsx)(`div`, {
                            className: `absolute inset-y-0 flex items-center justify-center rounded-full border px-1 text-xs font-semibold`,
                            style: {
                              ...j(y, b),
                              borderColor: `var(--learning-block-color-primary)`,
                              color: `var(--learning-block-color-primary)`,
                            },
                            children: l,
                          }),
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `mt-1 grid items-center gap-x-2`,
                      style: { gridTemplateColumns: C },
                      children: [
                        (0, g.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-xs break-words whitespace-normal`,
                          children: (0, g.jsx)(n, {
                            id: `learningBlock.vocalRanges.tessitura`,
                            defaultMessage: `Tessitura`,
                          }),
                        }),
                        (0, g.jsx)(`div`, {
                          className: s ? `relative h-4` : `relative h-5`,
                          children: (0, g.jsx)(`div`, {
                            className: `absolute inset-y-0 flex items-center justify-center rounded-full px-1 text-xs font-semibold`,
                            style: {
                              ...j(x, S),
                              background: `var(--learning-block-color-primary)`,
                              color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            },
                            children: u,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (L = ({ values: e, setValues: t }) => {
        let n = i(),
          r = k(e),
          a = p(w.map((e, t) => ({ value: t, label: P(n, e.key) })));
        return (0, g.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.vocalRanges.controls.description`,
            defaultMessage: `Choose a vocal classification to compare its approximate span with the same singer and the neighboring classifications.`,
          }),
          children: (0, g.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: w.length - 1,
                step: 1,
                value: r,
                options: a,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.vocalRanges.controls.classification`,
                  defaultMessage: `Vocal classification`,
                }),
                onChange: (e, n) =>
                  t(
                    { classificationIndex: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = i(),
          n = k(e),
          r = w[n];
        return (0, g.jsx)(d, {
          reserveLines: 3,
          children: (0, g.jsx)(l, {
            content: t.formatMessage(
              {
                id: `learningBlock.vocalRanges.caption`,
                defaultMessage: `≈ {endpoints}; tessitura = sustained comfort ({tessitura}); SATB ≠ voice type`,
              },
              {
                endpoints: N(t, r.low, r.high, r.continuesHigher),
                tessitura: N(t, x, S),
              },
            ),
          }),
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-9d1bd3e3fa58.js.map
