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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, n as g, r as _, t as v } from "./model-ed067671e3fb.js";
var y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      (y = i()),
      (b = t({
        grave: {
          id: `learningBlock.tempoMarkingChart.meaning.grave`,
          defaultMessage: `solemn, slow`,
        },
        largo: {
          id: `learningBlock.tempoMarkingChart.meaning.largo`,
          defaultMessage: `very slow`,
        },
        adagio: {
          id: `learningBlock.tempoMarkingChart.meaning.adagio`,
          defaultMessage: `slow, stately`,
        },
        andante: {
          id: `learningBlock.tempoMarkingChart.meaning.andante`,
          defaultMessage: `walking pace`,
        },
        moderato: {
          id: `learningBlock.tempoMarkingChart.meaning.moderato`,
          defaultMessage: `moderate`,
        },
        allegro: {
          id: `learningBlock.tempoMarkingChart.meaning.allegro`,
          defaultMessage: `fast, lively`,
        },
        vivace: {
          id: `learningBlock.tempoMarkingChart.meaning.vivace`,
          defaultMessage: `lively, fast`,
        },
        presto: {
          id: `learningBlock.tempoMarkingChart.meaning.presto`,
          defaultMessage: `very fast`,
        },
      })),
      (x = f(
        v.map((e, t) => ({
          value: t,
          label: e.marking[0].toUpperCase() + e.marking.slice(1),
        })),
      )),
      (S = [20, 60, 100, 140, 208]),
      (C = `clamp(4.5rem, 12%, 6rem) clamp(5.75rem, 32%, 13rem) minmax(0, 1fr)`),
      (w = (e) => e[0].toUpperCase() + e.slice(1)),
      (T = (e) => ((e - 20) / 188) * 100),
      (E = (e, t) => e.formatMessage(b[t])),
      (D = (e, t) =>
        t.length > 0
          ? e.formatList(t.map(w), { type: `disjunction` })
          : e.formatMessage({
              id: `learningBlock.tempoMarkingChart.noListedMatch`,
              defaultMessage: `no listed marking`,
            })),
      (O = ({ presentationMode: e = `standard`, values: t }) => {
        let n = r(),
          i = g(t),
          a = E(n, i.tempo_marking),
          o = D(
            n,
            i.matches.map((e) => e.marking),
          ),
          s = T(i.bpm),
          c = n.formatMessage(
            {
              id: `learningBlock.tempoMarkingChart.visualAria`,
              defaultMessage: `Tempo chart from slow to fast. {marking} means {meaning} and is approximately {min} to {maxCount, plural, one {{max} beat per minute} other {{max} beats per minute}}. The quarter-note beat is set to {bpmCount, plural, one {{bpm} beat per minute} other {{bpm} beats per minute}}; plausible markings are {matches}.`,
            },
            {
              marking: w(i.selected.marking),
              meaning: a,
              min: n.formatNumber(i.selected.min),
              max: n.formatNumber(i.selected.max),
              maxCount: i.selected.max,
              bpm: n.formatNumber(i.bpm),
              bpmCount: i.bpm,
              matches: o,
            },
          );
        return e === `thumbnail`
          ? (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `flex h-full min-h-0 w-full min-w-0 items-center justify-center px-3 pb-3`,
              children: (0, y.jsx)(`div`, {
                className: `flex h-14 w-full min-w-0 flex-col justify-between`,
                children: v.map((e) => {
                  let t = e.marking === i.tempo_marking,
                    n = i.matches.some((t) => t.marking === e.marking);
                  return (0, y.jsxs)(
                    `div`,
                    {
                      className: `relative h-1.5 w-full`,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `bg-token-border-light absolute inset-x-0 top-1/2 h-px -translate-y-1/2`,
                        }),
                        (0, y.jsx)(`div`, {
                          className: `absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full`,
                          style: {
                            left: `${T(e.min)}%`,
                            width: `${T(e.max) - T(e.min)}%`,
                            background: t
                              ? `var(--learning-block-accent)`
                              : n
                                ? `var(--learning-block-color-companion)`
                                : `var(--learning-block-color-secondary)`,
                            opacity: t || n ? 1 : 0.7,
                          },
                        }),
                        (0, y.jsx)(`div`, {
                          "aria-hidden": !0,
                          className: `pointer-events-none absolute top-0 bottom-0 w-px`,
                          style: {
                            left: `${s}%`,
                            background: `var(--learning-block-color-primary)`,
                          },
                        }),
                      ],
                    },
                    e.marking,
                  );
                }),
              }),
            })
          : (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-full w-full min-w-0 items-center justify-center px-6 pb-6`,
              children: (0, y.jsxs)(`div`, {
                className: `w-full min-w-0`,
                children: [
                  (0, y.jsxs)(`div`, {
                    className: `mb-1 grid items-end gap-x-2`,
                    style: { gridTemplateColumns: C },
                    children: [
                      (0, y.jsx)(`span`, {
                        className: `text-xs font-semibold`,
                        children: n.formatMessage({
                          id: `learningBlock.tempoMarkingChart.markingHeader`,
                          defaultMessage: `Marking`,
                        }),
                      }),
                      (0, y.jsxs)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: [
                          n.formatMessage({
                            id: `learningBlock.tempoMarkingChart.meaningHeader`,
                            defaultMessage: `Meaning`,
                          }),
                          (0, y.jsx)(`span`, {
                            className: `hidden sm:inline`,
                            children: ` · ≈ BPM`,
                          }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        className: `flex min-w-0 justify-between gap-2 text-xs font-semibold`,
                        children: [
                          (0, y.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: n.formatMessage({
                              id: `learningBlock.tempoMarkingChart.slow`,
                              defaultMessage: `Slow`,
                            }),
                          }),
                          (0, y.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: n.formatMessage({
                              id: `learningBlock.tempoMarkingChart.fast`,
                              defaultMessage: `Fast`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, y.jsx)(`div`, {
                    className: `relative space-y-0.5`,
                    children: v.map((e) => {
                      let t = e.marking === i.tempo_marking,
                        r = i.matches.some((t) => t.marking === e.marking),
                        a = T(e.min),
                        o = T(e.max) - a;
                      return (0, y.jsxs)(
                        `div`,
                        {
                          className: `grid min-w-0 items-center gap-x-2`,
                          style: { gridTemplateColumns: C },
                          children: [
                            (0, y.jsx)(`span`, {
                              className: `text-xs leading-tight ${t ? `font-semibold` : `text-token-text-secondary`}`,
                              children: w(e.marking),
                            }),
                            (0, y.jsxs)(`span`, {
                              className: `text-token-text-secondary min-w-0 text-xs leading-tight`,
                              children: [
                                E(n, e.marking),
                                (0, y.jsxs)(`span`, {
                                  className: `hidden whitespace-nowrap sm:inline ${t ? `text-token-text-primary font-semibold` : ``}`,
                                  children: [
                                    ` `,
                                    `· ≈ `,
                                    n.formatNumber(e.min),
                                    `–`,
                                    n.formatNumber(e.max),
                                  ],
                                }),
                              ],
                            }),
                            (0, y.jsxs)(`div`, {
                              className: `relative h-5 min-w-0`,
                              children: [
                                (0, y.jsx)(`div`, {
                                  className: `bg-token-border-light absolute inset-x-0 top-1/2 h-px -translate-y-1/2`,
                                }),
                                (0, y.jsx)(`div`, {
                                  className: `absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full`,
                                  style: {
                                    left: `${a}%`,
                                    width: `${o}%`,
                                    background: t
                                      ? `var(--learning-block-accent)`
                                      : r
                                        ? `var(--learning-block-color-companion)`
                                        : `var(--learning-block-color-secondary)`,
                                    opacity: t || r ? 1 : 0.68,
                                  },
                                }),
                                (0, y.jsx)(`div`, {
                                  "aria-hidden": !0,
                                  className: `pointer-events-none absolute top-0 bottom-0 w-0.5 rounded-full`,
                                  style: {
                                    left: `${s}%`,
                                    background: `var(--learning-block-color-primary)`,
                                  },
                                }),
                              ],
                            }),
                          ],
                        },
                        e.marking,
                      );
                    }),
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `mt-1 grid items-start gap-x-2`,
                    style: { gridTemplateColumns: C },
                    children: [
                      (0, y.jsxs)(`span`, {
                        className: `text-token-text-secondary col-span-2 text-xs`,
                        children: [
                          `♩ =`,
                          ` `,
                          (0, y.jsx)(`span`, {
                            className: `font-semibold`,
                            children: n.formatNumber(i.bpm),
                          }),
                          ` `,
                          `BPM`,
                        ],
                      }),
                      (0, y.jsx)(`div`, {
                        className: `text-token-text-tertiary relative h-4 min-w-0 text-xs`,
                        children: S.map((e) =>
                          (0, y.jsx)(
                            `span`,
                            {
                              className: `absolute top-0 whitespace-nowrap ${e === 60 || e === 140 ? `hidden sm:inline` : ``}`,
                              style: {
                                left: `${T(e)}%`,
                                transform:
                                  e === 20
                                    ? `none`
                                    : e === 208
                                      ? `translateX(-100%)`
                                      : `translateX(-50%)`,
                              },
                              children: n.formatNumber(e),
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          i = g(e),
          o = v.findIndex((e) => e.marking === i.tempo_marking);
        return (0, y.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.tempoMarkingChart.controlHelp`,
            defaultMessage: `Choose a tempo word, then change the beat rate to compare the exact metronome marking with the approximate tempo ranges.`,
          }),
          children: (0, y.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: x.length - 1,
                step: 1,
                value: o,
                options: x,
                variable: n.formatMessage({
                  id: `learningBlock.tempoMarkingChart.markingControl`,
                  defaultMessage: `Tempo`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.tempoMarkingChart.markingControlAria`,
                  defaultMessage: `Select a tempo marking`,
                }),
                onChange: (e) => {
                  let n = v[Math.round(e)]?.marking;
                  t(
                    (e) => ({ ...e, tempo_marking: n, bpm: h(n) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: 20,
                max: 208,
                step: 1,
                value: i.bpm,
                unit: `BPM`,
                variable: n.formatMessage({
                  id: `learningBlock.tempoMarkingChart.beatRateControl`,
                  defaultMessage: `Beat rate`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.tempoMarkingChart.beatRateControlAria`,
                  defaultMessage: `Change the quarter-note beat rate`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, bpm: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = g(e),
          i = D(
            t,
            n.matches.map((e) => e.marking),
          ),
          a = `≈ ${t.formatNumber(n.selected.min)}–${t.formatNumber(n.selected.max)} BPM`,
          o = {
            bpm: t.formatNumber(n.bpm),
            marking: w(n.selected.marking),
            meaning: E(t, n.selected.marking),
            plausible: i,
            range: a,
          },
          s = n.selectedMatches
            ? n.matches.length > 1
              ? t.formatMessage(
                  {
                    id: `learningBlock.tempoMarkingChart.overlapCaption`,
                    defaultMessage: `♩ = {bpm} fits {plausible}; {marking} means {meaning} ({range})`,
                  },
                  o,
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.tempoMarkingChart.matchCaption`,
                    defaultMessage: `♩ = {bpm} is one plausible {marking} tempo ({meaning}; {range})`,
                  },
                  o,
                )
            : t.formatMessage(
                {
                  id: `learningBlock.tempoMarkingChart.mismatchCaption`,
                  defaultMessage: `♩ = {bpm} is outside {marking} ({range}); {plausible} fits this chart`,
                },
                o,
              );
        return (0, y.jsx)(u, { children: (0, y.jsx)(c, { children: s }) });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-6c0dbeca5ac3.js.map
