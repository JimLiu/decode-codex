import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = [
      [
        {
          bass: `root`,
          inversion: `root position`,
          notes: [
            { factor: `root`, note: `C`, staffStep: 0 },
            { factor: `third`, note: `E`, staffStep: 2 },
            { factor: `fifth`, note: `G`, staffStep: 4 },
          ],
        },
        {
          bass: `third`,
          inversion: `first inversion`,
          notes: [
            { factor: `third`, note: `E`, staffStep: 2 },
            { factor: `fifth`, note: `G`, staffStep: 4 },
            { factor: `root`, note: `C`, staffStep: 7 },
          ],
        },
        {
          bass: `fifth`,
          inversion: `second inversion`,
          notes: [
            { factor: `fifth`, note: `G`, staffStep: 4 },
            { factor: `root`, note: `C`, staffStep: 7 },
            { factor: `third`, note: `E`, staffStep: 9 },
          ],
        },
      ],
      [
        {
          bass: `root`,
          inversion: `root position`,
          notes: [
            { factor: `root`, note: `C`, staffStep: 0 },
            { factor: `fifth`, note: `G`, staffStep: 4 },
            { factor: `third`, note: `E`, staffStep: 9 },
          ],
        },
        {
          bass: `third`,
          inversion: `first inversion`,
          notes: [
            { factor: `third`, note: `E`, staffStep: 2 },
            { factor: `root`, note: `C`, staffStep: 7 },
            { factor: `fifth`, note: `G`, staffStep: 11 },
          ],
        },
        {
          bass: `fifth`,
          inversion: `second inversion`,
          notes: [
            { factor: `fifth`, note: `G`, staffStep: 4 },
            { factor: `third`, note: `E`, staffStep: 9 },
            { factor: `root`, note: `C`, staffStep: 14 },
          ],
        },
      ],
    ]),
      (b = (e) => {
        let t = Number.isFinite(e.bassFactor) ? e.bassFactor : 0,
          n = Number.isFinite(e.voicing) ? e.voicing : 0;
        return {
          bassFactor: Math.max(0, Math.min(2, Math.round(t))),
          voicing: Math.max(0, Math.min(1, Math.round(n))),
        };
      }),
      (x = (e) => y[+(e === 1)]),
      (S = (e) => {
        let t = e.notes[0].staffStep;
        return e.notes[2].staffStep - 6 > 6 - t ? `down` : `up`;
      }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      _(),
      d(),
      m(),
      C(),
      (w = i()),
      (T = t({
        root: {
          id: `learning-block.chord-inversions-v4.root`,
          defaultMessage: `root`,
        },
        third: {
          id: `learning-block.chord-inversions-v4.third`,
          defaultMessage: `3rd`,
        },
        fifth: {
          id: `learning-block.chord-inversions-v4.fifth`,
          defaultMessage: `5th`,
        },
        rootPosition: {
          id: `learning-block.chord-inversions-v4.root-position`,
          defaultMessage: `Root position`,
        },
        firstInversion: {
          id: `learning-block.chord-inversions-v4.first-inversion`,
          defaultMessage: `1st inversion`,
        },
        secondInversion: {
          id: `learning-block.chord-inversions-v4.second-inversion`,
          defaultMessage: `2nd inversion`,
        },
        bass: {
          id: `learning-block.chord-inversions-v4.bass`,
          defaultMessage: `bass`,
        },
        chord: {
          id: `learning-block.chord-inversions-v4.chord`,
          defaultMessage: `C major`,
        },
        rootOption: {
          id: `learning-block.chord-inversions-v4.root-option`,
          defaultMessage: `Root`,
        },
        rootOptionAria: {
          id: `learning-block.chord-inversions-v4.root-option-aria`,
          defaultMessage: `Root in the bass`,
        },
        thirdOptionAria: {
          id: `learning-block.chord-inversions-v4.third-option-aria`,
          defaultMessage: `Third in the bass`,
        },
        fifthOptionAria: {
          id: `learning-block.chord-inversions-v4.fifth-option-aria`,
          defaultMessage: `Fifth in the bass`,
        },
        bassFactor: {
          id: `learning-block.chord-inversions-v4.bass-factor`,
          defaultMessage: `Bass factor`,
        },
        bassSelector: {
          id: `learning-block.chord-inversions-v4.bass-selector`,
          defaultMessage: `Chord factor in the bass`,
        },
        revoice: {
          id: `learning-block.chord-inversions-v4.revoice`,
          defaultMessage: `Revoice upper notes`,
        },
        revoiceAction: {
          id: `learning-block.chord-inversions-v4.revoice-action`,
          defaultMessage: `Chord voicing action`,
        },
        controlsHelp: {
          id: `learning-block.chord-inversions-v4.controls-help`,
          defaultMessage: `Choose the chord factor in the bass, or revoice the notes above it while keeping the inversion unchanged.`,
        },
        closeVoicing: {
          id: `learning-block.chord-inversions-v4.close-voicing`,
          defaultMessage: `close-position upper notes`,
        },
        revoiced: {
          id: `learning-block.chord-inversions-v4.revoiced`,
          defaultMessage: `revoiced upper notes`,
        },
        aria: {
          id: `learning-block.chord-inversions-v4.aria`,
          defaultMessage: `C-major triad shown in root position, first inversion, and second inversion with {voicing}. {note} ({factor}) is selected in the bass, so the selected chord is in {inversion}. From low to high, the selected notes are {order}.`,
        },
        thumbnailAria: {
          id: `learning-block.chord-inversions-v4.thumbnail-aria`,
          defaultMessage: `{inversion}: C-major triad with {note} ({factor}) in the bass and {voicing}. From low to high, the notes are {order}.`,
        },
        caption: {
          id: `learning-block.chord-inversions-v4.caption`,
          defaultMessage: `{note} ({factor}) in the bass: {inversion} · low to high {order}`,
        },
      })),
      (E = {
        root: `var(--learning-block-color-primary)`,
        third: `var(--learning-block-color-companion)`,
        fifth: `var(--learning-block-color-secondary)`,
      }),
      (D = { root: T.root, third: T.third, fifth: T.fifth }),
      (O = [T.rootPosition, T.firstInversion, T.secondInversion]),
      (k = 160),
      (A = 144),
      (j = 9),
      (M = ({ active: e, bassLabel: t, column: n, thumbnail: r = !1 }) => {
        let i = r ? 64 : k,
          a = r ? 42 : A,
          o = r ? 3 : j,
          s = r ? 61 : 68,
          c = r ? 9 : 11,
          l = r ? 6 : 7,
          u = a - n.notes[0].staffStep * o,
          d = a - n.notes[2].staffStep * o,
          f = S(n),
          p = f === `up` ? s + c - 1 : s - c + 1,
          m = f === `up` ? d - o * 2.5 : d,
          h = f === `down` ? u + o * 2.5 : u,
          g = n.notes[2].staffStep,
          _ = r ? 19 : 22,
          v = a - o * 4;
        return (0, w.jsxs)(`div`, {
          className: `relative w-full`,
          style: { height: i },
          children: [
            (0, w.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 120 ${i}`,
              preserveAspectRatio: `none`,
              children: [
                [0, 1, 2, 3, 4].map((e) => {
                  let t = a - o * 2 - e * o * 2;
                  return (0, w.jsx)(
                    `line`,
                    {
                      x1: `4`,
                      y1: t,
                      x2: `116`,
                      y2: t,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: r ? `1.2` : `1.5`,
                    },
                    e,
                  );
                }),
                (0, w.jsx)(`path`, {
                  d: `M ${_ + o * 0.2} ${v + o * 3.2}
              C ${_ - o * 0.7} ${v + o * 3.1},
                ${_ - o * 0.6} ${v + o * 2.1},
                ${_ + o * 0.2} ${v + o * 2}
              C ${_ + o * 2.2} ${v + o * 1.7},
                ${_ + o * 2.1} ${v - o * 0.8},
                ${_ + o * 0.4} ${v - o * 1}
              C ${_ - o * 1.1} ${v - o * 1.1},
                ${_ - o * 1.2} ${v + o * 0.7},
                ${_ + o * 0.1} ${v + o * 0.8}
              C ${_ + o * 1.1} ${v + o * 0.9},
                ${_ + o * 1.1} ${v - o * 0.2},
                ${_ + o * 0.4} ${v}
              M ${_ + o * 0.2} ${v + o * 2}
              C ${_ - o * 0.2} ${v + o * 0.4},
                ${_ - o * 0.4} ${v - o * 1.8},
                ${_ + o * 0.7} ${v - o * 3.9}
              C ${_ + o * 1.6} ${v - o * 5.8},
                ${_ + o * 0.6} ${v - o * 6.3},
                ${_} ${v - o * 5.1}
              C ${_ - o * 0.8} ${v - o * 3.4},
                ${_ + o * 1.2} ${v - o * 2.3},
                ${_ + o * 1.2} ${v - o * 0.4}
              C ${_ + o * 1.4} ${v + o * 1.6},
                ${_ + o * 0.8} ${v + o * 3.3},
                ${_ + o * 0.2} ${v + o * 4}`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: r ? `1.4` : `1.8`,
                }),
                n.notes[0].staffStep === 0
                  ? (0, w.jsx)(`line`, {
                      x1: s - 23,
                      y1: a,
                      x2: s + 23,
                      y2: a,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: r ? `1.2` : `1.5`,
                    })
                  : null,
                g >= 12
                  ? (0, w.jsx)(`line`, {
                      x1: s - 23,
                      y1: a - 12 * o,
                      x2: s + 23,
                      y2: a - 12 * o,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: r ? `1.2` : `1.5`,
                    })
                  : null,
                g >= 14
                  ? (0, w.jsx)(`line`, {
                      x1: s - 23,
                      y1: a - 14 * o,
                      x2: s + 23,
                      y2: a - 14 * o,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: r ? `1.2` : `1.5`,
                    })
                  : null,
                (0, w.jsx)(`line`, {
                  x1: p,
                  y1: m,
                  x2: p,
                  y2: h,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: r ? `1.5` : `1.8`,
                }),
                n.notes.map((t, r) => {
                  let i = a - t.staffStep * o;
                  return (0, w.jsxs)(
                    `g`,
                    {
                      children: [
                        r === 0 && e
                          ? (0, w.jsx)(`ellipse`, {
                              cx: s,
                              cy: i,
                              rx: c + 5,
                              ry: l + 4,
                              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                              stroke: `var(--text-primary)`,
                              strokeWidth: `2`,
                            })
                          : null,
                        (0, w.jsx)(`ellipse`, {
                          cx: s,
                          cy: i,
                          rx: c,
                          ry: l,
                          transform: `rotate(-18 ${s} ${i})`,
                          fill: E[t.factor],
                        }),
                      ],
                    },
                    `${n.bass}-${t.factor}`,
                  );
                }),
              ],
            }),
            t
              ? (0, w.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `text-token-text-primary pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs font-semibold`,
                  children: t,
                })
              : null,
          ],
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        let n = r(),
          { bassFactor: i, voicing: a } = b(e),
          o = x(a),
          s = o[i],
          c = t === `thumbnail`,
          l = s.notes.map(({ note: e }) => e).join(`–`),
          u = n.formatMessage(a === 0 ? T.closeVoicing : T.revoiced),
          d = {
            factor: n.formatMessage(D[s.bass]),
            inversion: n.formatMessage(O[i]),
            note: s.notes[0].note,
            order: l,
            voicing: u,
          };
        return c
          ? (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": n.formatMessage(T.thumbnailAria, d),
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[84px] flex-col justify-center px-1 py-1`,
              children: (0, w.jsx)(M, {
                active: !0,
                bassLabel: `${s.notes[0].note} ${n.formatMessage(D[s.bass])}`,
                column: s,
                thumbnail: !0,
              }),
            })
          : (0, w.jsxs)(`div`, {
              role: `img`,
              "aria-label": n.formatMessage(T.aria, d),
              "data-learning-block-wide-width": `full`,
              "data-chord-inversions-visualization": !0,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[720px] flex-col justify-center px-6 pb-6`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `mb-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-semibold`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-primary`,
                      children: n.formatMessage(T.chord),
                    }),
                    s.notes
                      .slice()
                      .sort((e, t) => {
                        let n = { root: 0, third: 1, fifth: 2 };
                        return n[e.factor] - n[t.factor];
                      })
                      .map((e) =>
                        (0, w.jsxs)(
                          `span`,
                          {
                            style: { color: E[e.factor] },
                            children: [
                              e.note,
                              ` `,
                              n.formatMessage(D[e.factor]),
                            ],
                          },
                          e.factor,
                        ),
                      ),
                  ],
                }),
                (0, w.jsx)(`div`, {
                  className: `grid w-full grid-cols-3 gap-2 sm:gap-5`,
                  children: o.map((e, t) => {
                    let r = t === i;
                    return (0, w.jsxs)(
                      `div`,
                      {
                        "data-chord-inversions-column": !0,
                        className: `min-w-0`,
                        children: [
                          (0, w.jsx)(`div`, {
                            className: `min-h-6 text-center text-xs font-semibold ${r ? `text-token-text-primary` : `text-token-text-secondary`}`,
                            children: n.formatMessage(O[t]),
                          }),
                          (0, w.jsx)(M, { active: r, column: e }),
                          (0, w.jsxs)(`div`, {
                            className: `mt-1 text-center text-xs ${r ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                            children: [
                              e.notes[0].note,
                              ` `,
                              n.formatMessage(D[e.bass]),
                              ` `,
                              n.formatMessage(T.bass),
                            ],
                          }),
                        ],
                      },
                      e.bass,
                    );
                  }),
                }),
              ],
            });
      }),
      (P = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e),
          o = f([
            {
              value: 0,
              label: n.formatMessage(T.rootOption),
              ariaLabel: n.formatMessage(T.rootOptionAria),
            },
            {
              value: 1,
              label: n.formatMessage(T.third),
              ariaLabel: n.formatMessage(T.thirdOptionAria),
            },
            {
              value: 2,
              label: n.formatMessage(T.fifth),
              ariaLabel: n.formatMessage(T.fifthOptionAria),
            },
          ]);
        return (0, w.jsxs)(l, {
          screenReaderContent: n.formatMessage(T.controlsHelp),
          children: [
            (0, w.jsx)(h, {
              inputs: [
                p(`bassFactor`, { min: 0, max: 2, step: 1 }, i, t, {
                  variable: n.formatMessage(T.bassFactor),
                  ariaLabel: n.formatMessage(T.bassSelector),
                  options: o,
                }),
              ],
            }),
            (0, w.jsx)(g, {
              "aria-label": n.formatMessage(T.revoiceAction),
              children: (0, w.jsx)(v, {
                onClick: () =>
                  t((e) => {
                    let t = b(e);
                    return { ...e, voicing: +(t.voicing === 0) };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: n.formatMessage(T.revoice),
              }),
            }),
          ],
        });
      }),
      (F = ({ values: e }) => {
        let t = r(),
          { bassFactor: n, voicing: i } = b(e),
          a = x(i)[n];
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, {
            children: t.formatMessage(T.caption, {
              note: a.notes[0].note,
              factor: t.formatMessage(D[a.bass]),
              inversion: t.formatMessage(O[n]),
              order: a.notes.map(({ note: e }) => e).join(`–`),
            }),
          }),
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-476608511e50.js.map
