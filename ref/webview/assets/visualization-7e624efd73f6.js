import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
var m, h, g, _;
function v() {
  return (v = e(() => {
    ((m = [
      { number: 6, pitch: `E`, register: `low` },
      { number: 5, pitch: `A` },
      { number: 4, pitch: `D` },
      { number: 3, pitch: `G` },
      { number: 2, pitch: `B` },
      { number: 1, pitch: `E`, register: `high` },
    ]),
      (h = [
        {
          name: `C major`,
          actions: [
            { fret: -1 },
            { fret: 3, finger: 3 },
            { fret: 2, finger: 2 },
            { fret: 0 },
            { fret: 1, finger: 1 },
            { fret: 0 },
          ],
        },
        {
          name: `D major`,
          actions: [
            { fret: -1 },
            { fret: -1 },
            { fret: 0 },
            { fret: 2, finger: 1 },
            { fret: 3, finger: 3 },
            { fret: 2, finger: 2 },
          ],
        },
        {
          name: `E major`,
          actions: [
            { fret: 0 },
            { fret: 2, finger: 2 },
            { fret: 2, finger: 3 },
            { fret: 1, finger: 1 },
            { fret: 0 },
            { fret: 0 },
          ],
        },
        {
          name: `A minor`,
          actions: [
            { fret: -1 },
            { fret: 0 },
            { fret: 2, finger: 2 },
            { fret: 2, finger: 3 },
            { fret: 1, finger: 1 },
            { fret: 0 },
          ],
        },
      ]),
      (g = (e) => {
        let t = Number.isFinite(e)
          ? Math.min(h.length - 1, Math.max(0, Math.round(e)))
          : 0;
        return h[t] ?? h[0];
      }),
      (_ = (e) =>
        e.actions.map(({ fret: e }) => (e === -1 ? `x` : String(e))).join(``)));
  }))();
}
var y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      a(),
      l(),
      f(),
      v(),
      (y = i()),
      (b = t({
        chord: {
          id: `learningBlock.guitarChordChart.chord`,
          defaultMessage: `Chord`,
        },
        chordAria: {
          id: `learningBlock.guitarChordChart.chordAria`,
          defaultMessage: `Choose a guitar chord`,
        },
        low: {
          id: `learningBlock.guitarChordChart.low`,
          defaultMessage: `low`,
        },
        high: {
          id: `learningBlock.guitarChordChart.high`,
          defaultMessage: `high`,
        },
        cMajor: {
          id: `learningBlock.guitarChordChart.cMajor`,
          defaultMessage: `C major`,
        },
        dMajor: {
          id: `learningBlock.guitarChordChart.dMajor`,
          defaultMessage: `D major`,
        },
        eMajor: {
          id: `learningBlock.guitarChordChart.eMajor`,
          defaultMessage: `E major`,
        },
        aMinor: {
          id: `learningBlock.guitarChordChart.aMinor`,
          defaultMessage: `A minor`,
        },
        omit: {
          id: `learningBlock.guitarChordChart.omit`,
          defaultMessage: `omit`,
        },
        open: {
          id: `learningBlock.guitarChordChart.open`,
          defaultMessage: `open`,
        },
        fingers: {
          id: `learningBlock.guitarChordChart.fingers`,
          defaultMessage: `1 index · 2 middle · 3 ring · 4 little`,
        },
        aria: {
          id: `learningBlock.guitarChordChart.visualAria`,
          defaultMessage: `{chord} guitar chord diagram, fingering {fingering}. From the sixth low E string to the first high E string: {actions}.`,
        },
        omittedAction: {
          id: `learningBlock.guitarChordChart.omittedAction`,
          defaultMessage: `string {number} {pitch}, omit`,
        },
        openAction: {
          id: `learningBlock.guitarChordChart.openAction`,
          defaultMessage: `string {number} {pitch}, open`,
        },
        frettedAction: {
          id: `learningBlock.guitarChordChart.frettedAction`,
          defaultMessage: `string {number} {pitch}, fret {fret} with finger {finger}`,
        },
        caption: {
          id: `learningBlock.guitarChordChart.caption`,
          defaultMessage: `Strum the {count} included strings together: {chord}, one open-position voicing`,
        },
      })),
      (x = [b.cMajor, b.dMajor, b.eMajor, b.aMinor]),
      (S = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = g(e.chordIndex),
          a = n.formatMessage(x[h.indexOf(i)] ?? b.cMajor),
          o = t === `thumbnail`,
          s = i.actions
            .map((e, t) => {
              let r = m[t],
                i = r.register
                  ? `${n.formatMessage(r.register === `low` ? b.low : b.high)} ${r.pitch}`
                  : r.pitch;
              return e.fret === -1
                ? n.formatMessage(b.omittedAction, {
                    number: r.number,
                    pitch: i,
                  })
                : e.fret === 0
                  ? n.formatMessage(b.openAction, {
                      number: r.number,
                      pitch: i,
                    })
                  : n.formatMessage(b.frettedAction, {
                      number: r.number,
                      pitch: i,
                      fret: e.fret,
                      finger: e.finger,
                    });
            })
            .join(`; `),
          c = n.formatMessage(b.aria, {
            chord: a,
            fingering: _(i),
            actions: s,
          });
        return o
          ? (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center`,
              children: (0, y.jsxs)(`div`, {
                className: `relative h-11 w-16`,
                children: [
                  (0, y.jsx)(`div`, {
                    className: `absolute top-0 right-1 left-1 h-3`,
                    children: i.actions.map((e, t) =>
                      e.fret > 0
                        ? null
                        : e.fret === 0
                          ? (0, y.jsx)(
                              `span`,
                              {
                                className: `absolute top-0 h-2 w-2 -translate-x-1/2 rounded-full border`,
                                style: {
                                  left: `${(t / 5) * 100}%`,
                                  borderColor: `var(--text-primary)`,
                                },
                              },
                              `thumbnail-action-${m[t].number}`,
                            )
                          : (0, y.jsxs)(
                              `span`,
                              {
                                className: `absolute top-0 h-2 w-2 -translate-x-1/2`,
                                style: { left: `${(t / 5) * 100}%` },
                                children: [
                                  (0, y.jsx)(`span`, {
                                    className: `absolute top-1 left-0 w-2 rotate-45 border-t`,
                                    style: {
                                      borderColor: `var(--text-secondary)`,
                                    },
                                  }),
                                  (0, y.jsx)(`span`, {
                                    className: `absolute top-1 left-0 w-2 -rotate-45 border-t`,
                                    style: {
                                      borderColor: `var(--text-secondary)`,
                                    },
                                  }),
                                ],
                              },
                              `thumbnail-action-${m[t].number}`,
                            ),
                    ),
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `absolute right-1 bottom-0 left-1 h-7`,
                    style: { borderTop: `3px solid var(--text-primary)` },
                    children: [
                      [1, 2, 3].map((e) =>
                        (0, y.jsx)(
                          `div`,
                          {
                            className: `border-token-border-heavy absolute right-0 left-0 border-b`,
                            style: { top: `${e * 33.333}%` },
                          },
                          `thumbnail-fret-${e}`,
                        ),
                      ),
                      m.map((e, t) =>
                        (0, y.jsx)(
                          `div`,
                          {
                            className: `border-token-text-secondary absolute top-0 bottom-0 border-l`,
                            style: { left: `${(t / 5) * 100}%` },
                          },
                          `thumbnail-string-${e.number}`,
                        ),
                      ),
                      i.actions.map((e, t) =>
                        e.fret > 0
                          ? (0, y.jsx)(
                              `span`,
                              {
                                className: `absolute h-2.5 w-2.5 rounded-full`,
                                style: {
                                  left: `calc(${(t / 5) * 100}% - 5px)`,
                                  top: `calc(${(e.fret - 0.5) * 33.333}% - 5px)`,
                                  background: `var(--learning-block-color-primary)`,
                                },
                              },
                              `thumbnail-finger-${m[t].number}`,
                            )
                          : null,
                      ),
                    ],
                  }),
                ],
              }),
            })
          : (0, y.jsxs)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex w-full flex-col items-center justify-center px-6 pb-6`,
              children: [
                (0, y.jsx)(`div`, { className: `text-lg`, children: a }),
                (0, y.jsxs)(`div`, {
                  className: `relative mt-2 w-full max-w-sm`,
                  children: [
                    (0, y.jsx)(`div`, {
                      className: `relative ml-9 h-4 text-xs font-semibold`,
                      children: i.actions.map((e, t) =>
                        (0, y.jsx)(
                          `span`,
                          {
                            className:
                              e.fret === -1
                                ? `text-token-text-secondary absolute -translate-x-1/2`
                                : `text-token-text-primary absolute -translate-x-1/2`,
                            style: { left: `${(t / 5) * 100}%` },
                            children:
                              e.fret === -1 ? `×` : e.fret === 0 ? `○` : null,
                          },
                          `action-${m[t].number}`,
                        ),
                      ),
                    }),
                    (0, y.jsxs)(`div`, {
                      className: `relative mt-1 ml-9`,
                      style: {
                        borderTop: `5px solid var(--text-primary)`,
                        height: `clamp(126px, 24vw, 162px)`,
                      },
                      children: [
                        [1, 2, 3].map((e) =>
                          (0, y.jsx)(
                            `div`,
                            {
                              className: `border-token-border-heavy absolute right-0 left-0 border-b`,
                              style: { top: `${e * 33.333}%` },
                            },
                            `fret-${e}`,
                          ),
                        ),
                        m.map((e, t) =>
                          (0, y.jsx)(
                            `div`,
                            {
                              className: `border-token-text-secondary absolute top-0 bottom-0 border-l`,
                              style: { left: `${(t / 5) * 100}%` },
                            },
                            `string-${e.number}`,
                          ),
                        ),
                        [1, 2, 3].map((e) =>
                          (0, y.jsx)(
                            `span`,
                            {
                              className: `text-token-text-secondary absolute -left-6 text-xs`,
                              style: {
                                top: `calc(${(e - 0.5) * 33.333}% - 8px)`,
                              },
                              children: e,
                            },
                            `fret-label-${e}`,
                          ),
                        ),
                        i.actions.map((e, t) =>
                          e.fret > 0
                            ? (0, y.jsx)(
                                `span`,
                                {
                                  className: `text-token-bg-primary absolute flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold`,
                                  style: {
                                    left: `calc(${(t / 5) * 100}% - 14px)`,
                                    top: `calc(${(e.fret - 0.5) * 33.333}% - 14px)`,
                                    background: `var(--learning-block-color-primary)`,
                                  },
                                  children: e.finger,
                                },
                                `finger-${m[t].number}`,
                              )
                            : null,
                        ),
                      ],
                    }),
                    (0, y.jsx)(`div`, {
                      className: `text-token-text-secondary relative ml-9 h-5 pt-1 text-xs font-semibold`,
                      children: m.map((e, t) =>
                        (0, y.jsxs)(
                          `span`,
                          {
                            className: `absolute -translate-x-1/2 whitespace-nowrap`,
                            style: { left: `${(t / 5) * 100}%` },
                            children: [e.number, ` `, e.pitch],
                          },
                          `number-${e.number}`,
                        ),
                      ),
                    }),
                    (0, y.jsxs)(`div`, {
                      className: `text-token-text-tertiary ml-9 flex min-w-0 justify-between gap-3 text-xs`,
                      children: [
                        (0, y.jsx)(`span`, {
                          className: `min-w-0 text-left break-words`,
                          children: n.formatMessage(b.low),
                        }),
                        (0, y.jsx)(`span`, {
                          className: `min-w-0 text-right break-words`,
                          children: n.formatMessage(b.high),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsxs)(`div`, {
                  className: `text-token-text-secondary mt-2 flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs`,
                  children: [
                    (0, y.jsxs)(`span`, {
                      children: [`× `, n.formatMessage(b.omit)],
                    }),
                    (0, y.jsxs)(`span`, {
                      children: [`○ `, n.formatMessage(b.open)],
                    }),
                    (0, y.jsx)(`span`, {
                      children: n.formatMessage(b.fingers),
                    }),
                  ],
                }),
              ],
            });
      }),
      (C = ({ values: e, setValues: t }) => {
        let n = r(),
          i = u(x.map((e, t) => ({ value: t, label: n.formatMessage(e) })));
        return (0, y.jsx)(s, {
          children: (0, y.jsx)(p, {
            inputs: [
              d(`chordIndex`, { min: 0, max: i.length - 1, step: 1 }, e, t, {
                options: i,
                optionLabelFormat: `text`,
                variable: n.formatMessage(b.chord),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(b.chordAria),
              }),
            ],
          }),
        });
      }),
      (w = ({ values: e }) => {
        let t = r(),
          n = g(e.chordIndex),
          i = t.formatMessage(x[h.indexOf(n)] ?? b.cMajor);
        return (0, y.jsx)(c, {
          reserveLines: 2,
          children: (0, y.jsx)(o, {
            content: t.formatMessage(b.caption, {
              count: n.actions.filter(({ fret: e }) => e !== -1).length,
              chord: i,
            }),
          }),
        });
      }));
  }))();
}
T();
export { w as Caption, C as Controls, S as Visualization };
//# sourceMappingURL=visualization-7e624efd73f6.js.map
