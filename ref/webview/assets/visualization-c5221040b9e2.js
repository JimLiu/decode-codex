import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
var g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((g = [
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
      (_ = [`e`, `B`, `G`, `D`, `A`, `E`]),
      (v = [4, 11, 7, 2, 9, 4]),
      (y = [0, 2, 4, 5, 7, 9, 11]),
      (b = [-1, 1, 4, 6, 8]),
      (x = [3, 3, 3, 4, 4]),
      (S = (e) => ({
        tonic: g.includes(e.tonic) ? e.tonic : `C`,
        position: Number.isFinite(e.position)
          ? Math.max(1, Math.min(5, Math.round(e.position ?? 1)))
          : 1,
      })),
      (C = (e) => {
        let t = S(e),
          n = g.indexOf(t.tonic),
          r = new Map(y.map((e, t) => [e, t + 1])),
          i = [];
        for (let e = 0; e < v.length; e += 1)
          for (let t = 0; t <= 24; t += 1) {
            let a = (v[e] + t - n + 12) % 12,
              o = r.get(a);
            o !== void 0 &&
              i.push({ degree: o, fret: t, string: e, tonic: o === 1 });
          }
        let a = 8 + n,
          o = a > 12,
          s = o ? a - 12 : a,
          c = b.map((e, t) => {
            let n = s + e;
            return { number: t + 1, start: n, end: n + x[t] };
          }),
          l = c[t.position - 1],
          u = c.filter((e) => Math.abs(e.number - l.number) === 1),
          d = [l, ...u],
          f = {
            start: Math.max(0, Math.min(...d.map((e) => e.start)) - 1),
            end: Math.min(24, Math.max(...d.map((e) => e.end)) + 1),
          },
          p = i.filter((e) => e.fret >= l.start && e.fret <= l.end);
        return {
          active: l,
          activeNotes: p,
          neighboringSpans: u,
          notes: i,
          octaveShifted: o,
          safe: t,
          sharedNotes: p.filter((e) =>
            u.some((t) => e.fret >= t.start && e.fret <= t.end),
          ),
          spans: c,
          window: f,
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (a(),
      r(),
      s(),
      d(),
      m(),
      w(),
      (T = o()),
      (E = t({
        tonic: {
          id: `learningBlock.guitarScalePatternsV4.tonic`,
          defaultMessage: `Tonic`,
        },
        position: {
          id: `learningBlock.guitarScalePatternsV4.position`,
          defaultMessage: `Position`,
        },
        positionValue: {
          id: `learningBlock.guitarScalePatternsV4.positionValue`,
          defaultMessage: `Position {position}`,
        },
        visualAria: {
          id: `learningBlock.guitarScalePatternsV4.visualAria`,
          defaultMessage: `{tonic} major scale on a standard-tuned guitar fretboard. Position {position} covers frets {start} to {end}. The detailed window shows frets {windowStart} to {windowEnd}; {shared, plural, one {# note location overlaps} other {# note locations overlap}} adjacent positions.`,
        },
        visualAriaShifted: {
          id: `learningBlock.guitarScalePatternsV4.visualAriaShifted`,
          defaultMessage: `{tonic} major scale on a standard-tuned guitar fretboard. Position {position} covers frets {start} to {end}. The detailed window shows frets {windowStart} to {windowEnd}; {shared, plural, one {# note location overlaps} other {# note locations overlap}} adjacent positions. The position family is shown one octave lower to fit the neck.`,
        },
        captionEdge: {
          id: `learningBlock.guitarScalePatternsV4.captionEdge`,
          defaultMessage: `{tonic} major · P{position} ({start}–{end}) · joins P{neighbor}`,
        },
        captionMiddle: {
          id: `learningBlock.guitarScalePatternsV4.captionMiddle`,
          defaultMessage: `{tonic} major · P{position} ({start}–{end}) · joins P{previous} + P{next}`,
        },
        captionEdgeShifted: {
          id: `learningBlock.guitarScalePatternsV4.captionEdgeShifted`,
          defaultMessage: `{tonic} major · P{position} ({start}–{end}) · joins P{neighbor} · octave lower`,
        },
        captionMiddleShifted: {
          id: `learningBlock.guitarScalePatternsV4.captionMiddleShifted`,
          defaultMessage: `{tonic} major · P{position} ({start}–{end}) · joins P{previous} + P{next} · octave lower`,
        },
        pattern: {
          id: `learningBlock.guitarScalePatternsV4.pattern`,
          defaultMessage: `Major: W–W–H–W–W–W–H`,
        },
        degreeKey: {
          id: `learningBlock.guitarScalePatternsV4.degreeKey`,
          defaultMessage: `1 tonic · 2–7 degrees`,
        },
        shared: {
          id: `learningBlock.guitarScalePatternsV4.shared`,
          defaultMessage: `shared with adjacent position`,
        },
      })),
      (D = f(g.map((e, t) => ({ label: e, value: t })))),
      (O = new Set([0, 3, 5, 7, 9, 12, 15, 17, 19, 21, 24])),
      (k = Array.from({ length: 25 }, (e, t) => t)),
      (A = ({ presentationMode: e = `standard`, values: t }) => {
        let r = i(),
          {
            active: a,
            notes: o,
            octaveShifted: s,
            safe: c,
            sharedNotes: l,
            spans: u,
            window: d,
          } = C(t),
          f = e === `thumbnail`,
          p = f ? a.start : d.start,
          m = f ? a.end : d.end,
          h = m - p + 1,
          g = Array.from({ length: h }, (e, t) => p + t),
          v = new Map(o.map((e) => [`${e.string}-${e.fret}`, e])),
          y = new Set(l.map((e) => `${e.string}-${e.fret}`)),
          b = r.formatMessage(s ? E.visualAriaShifted : E.visualAria, {
            tonic: c.tonic,
            position: c.position,
            start: a.start,
            end: a.end,
            windowStart: p,
            windowEnd: m,
            shared: l.length,
          });
        return f
          ? (0, T.jsx)(`div`, {
              "aria-label": b,
              className: `flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, T.jsx)(`div`, {
                className: `grid w-full overflow-hidden rounded-sm border border-[var(--border-light)] bg-[var(--bg-primary)]`,
                style: {
                  gridTemplateColumns: `repeat(${h}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(6, 7px)`,
                },
                children: _.map((e, t) =>
                  g.map((r) => {
                    let i = v.get(`${t}-${r}`),
                      a = y.has(`${t}-${r}`);
                    return (0, T.jsxs)(
                      `div`,
                      {
                        className: `relative flex items-center justify-center border-r border-[var(--border-light)] last:border-r-0`,
                        children: [
                          (0, T.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `pointer-events-none absolute inset-x-0 top-1/2 border-t border-[var(--border-heavy)]`,
                          }),
                          i
                            ? (0, T.jsx)(`span`, {
                                className: n(
                                  `relative z-10 size-1.5`,
                                  i.tonic
                                    ? `rounded-sm bg-[var(--learning-block-accent)]`
                                    : `rounded-full bg-[var(--learning-block-color-primary)]`,
                                  a &&
                                    `ring-1 ring-[var(--learning-block-color-companion)]`,
                                ),
                              })
                            : null,
                        ],
                      },
                      `${e}-${t}-${r}`,
                    );
                  }),
                ),
              }),
            })
          : (0, T.jsx)(`div`, {
              "aria-label": b,
              "data-learning-block-wide-width": `44rem`,
              "data-guitar-scale-patterns-visualization": !0,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, T.jsxs)(`div`, {
                className: `flex w-full min-w-0 flex-col gap-2`,
                children: [
                  (0, T.jsx)(`div`, {
                    className: `grid items-end gap-y-0.5`,
                    style: {
                      gridTemplateColumns: `24px repeat(25, minmax(0, 1fr))`,
                    },
                    children: u.map((e) =>
                      (0, T.jsx)(
                        `div`,
                        {
                          className: n(
                            `h-1 rounded-full transition-colors`,
                            e.number === c.position
                              ? `bg-[var(--learning-block-accent)]`
                              : `bg-[var(--border-heavy)]`,
                          ),
                          style: {
                            gridColumn: `${e.start + 2} / ${e.end + 3}`,
                            gridRow: e.number,
                            opacity: e.number === c.position ? 1 : 0.58,
                          },
                        },
                        e.number,
                      ),
                    ),
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `grid items-center`,
                    style: {
                      gridTemplateColumns: `24px repeat(25, minmax(0, 1fr))`,
                    },
                    children: [
                      (0, T.jsx)(`span`, {}),
                      Array.from({ length: 25 }, (e, t) =>
                        (0, T.jsx)(
                          `span`,
                          {
                            className: n(
                              `text-center text-xs`,
                              t >= a.start && t <= a.end
                                ? `text-token-text-primary font-semibold`
                                : `text-token-text-tertiary`,
                            ),
                            children: O.has(t) ? t : ``,
                          },
                          t,
                        ),
                      ),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    "data-guitar-scale-patterns-detail-labels": !0,
                    className: `grid items-center`,
                    style: { gridTemplateColumns: `24px repeat(${h}, 1fr)` },
                    children: [
                      (0, T.jsx)(`span`, {}),
                      g.map((e) =>
                        (0, T.jsx)(
                          `span`,
                          {
                            className: n(
                              `text-center text-xs`,
                              e >= a.start && e <= a.end
                                ? `text-token-text-primary font-semibold`
                                : `text-token-text-tertiary`,
                            ),
                            children: e,
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                  [
                    { frets: g, variant: `compact` },
                    { frets: k, variant: `wide` },
                  ].map(({ frets: e, variant: t }) => {
                    let r = e[0],
                      i = e.length;
                    return (0, T.jsxs)(
                      `div`,
                      {
                        "data-guitar-scale-patterns-board": t,
                        className: `relative grid items-center overflow-hidden rounded-md border border-[var(--border-light)] bg-[var(--bg-primary)]`,
                        style: {
                          gridTemplateColumns: `24px repeat(${i}, minmax(0, 1fr))`,
                          gridTemplateRows: `repeat(6, ${t === `wide` ? 24 : 22}px)`,
                        },
                        children: [
                          (0, T.jsx)(`div`, {
                            "aria-hidden": !0,
                            className: `pointer-events-none absolute top-0 bottom-0 border-x-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                            style: {
                              left: `calc(24px + (100% - 24px) * ${(a.start - r) / i})`,
                              width: `calc((100% - 24px) * ${(a.end - a.start + 1) / i})`,
                            },
                          }),
                          _.map((r, i) =>
                            (0, T.jsxs)(
                              `div`,
                              {
                                className: `contents`,
                                children: [
                                  (0, T.jsx)(`span`, {
                                    className: `text-token-text-secondary relative z-10 ps-1.5 text-xs font-semibold`,
                                    children: r,
                                  }),
                                  e.map((e) => {
                                    let r = v.get(`${i}-${e}`),
                                      o = e >= a.start && e <= a.end,
                                      s = y.has(`${i}-${e}`);
                                    return (0, T.jsxs)(
                                      `div`,
                                      {
                                        className: `relative flex h-full items-center justify-center border-r border-[var(--border-light)] last:border-r-0`,
                                        children: [
                                          (0, T.jsx)(`span`, {
                                            "aria-hidden": !0,
                                            className: `pointer-events-none absolute inset-x-0 top-1/2 border-t border-[var(--border-heavy)]`,
                                          }),
                                          r
                                            ? (0, T.jsx)(`span`, {
                                                className: n(
                                                  `relative z-10 flex items-center justify-center text-xs leading-none font-semibold`,
                                                  t === `wide`
                                                    ? `size-5`
                                                    : `size-[18px]`,
                                                  r.tonic
                                                    ? `rounded-sm bg-[var(--learning-block-accent)] text-[var(--bg-primary)]`
                                                    : o
                                                      ? `rounded-full bg-[var(--learning-block-color-primary)] text-[var(--bg-primary)]`
                                                      : `text-token-text-secondary rounded-full border border-[var(--border-heavy)] bg-[var(--bg-primary)]`,
                                                  s &&
                                                    `ring-1 ring-[var(--learning-block-color-companion)]`,
                                                ),
                                                style: {
                                                  opacity: o ? 1 : 0.78,
                                                },
                                                children: r.degree,
                                              })
                                            : null,
                                        ],
                                      },
                                      `${t}-${i}-${e}`,
                                    );
                                  }),
                                ],
                              },
                              `${t}-${r}-${i}`,
                            ),
                          ),
                        ],
                      },
                      t,
                    );
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `text-token-text-secondary flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs`,
                    children: [
                      (0, T.jsx)(`span`, {
                        children: r.formatMessage(E.pattern),
                      }),
                      (0, T.jsx)(`span`, {
                        children: r.formatMessage(E.degreeKey),
                      }),
                      (0, T.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5`,
                        children: [
                          (0, T.jsx)(`span`, {
                            className: `size-2 rounded-full ring-1 ring-[var(--learning-block-color-companion)]`,
                          }),
                          r.formatMessage(E.shared),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = i(),
          { safe: r } = C(e);
        return (0, T.jsx)(l, {
          children: (0, T.jsx)(h, {
            inputs: [
              p(`tonic`, { min: 0, max: g.length - 1, step: 1 }, e, t, {
                ariaLabel: n.formatMessage(E.tonic),
                mapValue: (e) => g[e],
                optionLabelFormat: `text`,
                options: D,
                value: g.indexOf(r.tonic),
                variable: n.formatMessage(E.tonic),
                variableFormat: `text`,
              }),
              p(`position`, { min: 1, max: 5, step: 1 }, e, t, {
                ariaLabel: n.formatMessage(E.position),
                ariaValueText: n.formatMessage(E.positionValue, {
                  position: r.position,
                }),
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: r.position,
                variable: n.formatMessage(E.position),
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = i(),
          { active: n, neighboringSpans: r, octaveShifted: a, safe: o } = C(e),
          s =
            r.length === 1
              ? a
                ? E.captionEdgeShifted
                : E.captionEdge
              : a
                ? E.captionMiddleShifted
                : E.captionMiddle;
        return (0, T.jsx)(u, {
          reserveLines: 2,
          children: (0, T.jsx)(c, {
            content: t.formatMessage(s, {
              tonic: o.tonic,
              position: o.position,
              start: n.start,
              end: n.end,
              neighbor: r[0]?.number,
              previous: r[0]?.number,
              next: r[1]?.number,
            }),
          }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-c5221040b9e2.js.map
