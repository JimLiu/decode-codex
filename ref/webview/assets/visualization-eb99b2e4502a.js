import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = [`2/4`, `3/4`, `4/4`, `6/8`, `9/8`, `12/8`]),
      (y = new Set(v)),
      (b = (e) => {
        let t = y.has(e) ? e : `3/4`,
          [n, r] = t.split(`/`),
          i = Number(n),
          a = Number(r),
          o = a === 8,
          s = o ? i / 3 : i,
          c = o ? 3 : 2;
        return {
          signature: t,
          numerator: i,
          denominator: a,
          beatCount: s,
          divisionsPerBeat: c,
          divisionCount: s * c,
          isCompound: o,
          family: s === 2 ? `duple` : s === 3 ? `triple` : `quadruple`,
        };
      }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      l(),
      (S = o()),
      r(),
      u(),
      m(),
      g(),
      x(),
      (C = s()),
      (w = t({
        selector: {
          id: `learning-block.time-signature-chart-v5.selector`,
          defaultMessage: `Time signature`,
        },
        simple: {
          id: `learning-block.time-signature-chart-v5.simple`,
          defaultMessage: `Simple · ÷2`,
        },
        compound: {
          id: `learning-block.time-signature-chart-v5.compound`,
          defaultMessage: `Compound · ÷3`,
        },
        duple: {
          id: `learning-block.time-signature-chart-v5.duple`,
          defaultMessage: `Duple`,
        },
        triple: {
          id: `learning-block.time-signature-chart-v5.triple`,
          defaultMessage: `Triple`,
        },
        quadruple: {
          id: `learning-block.time-signature-chart-v5.quadruple`,
          defaultMessage: `Quadruple`,
        },
        beat: {
          id: `learning-block.time-signature-chart-v5.beat`,
          defaultMessage: `Beat {number}`,
        },
        beats: {
          id: `learning-block.time-signature-chart-v5.beats`,
          defaultMessage: `{count, plural, one {# felt beat} other {# felt beats}}`,
        },
        beatUnitSimple: {
          id: `learning-block.time-signature-chart-v5.beat-unit-simple`,
          defaultMessage: `quarter-note beat`,
        },
        beatUnitCompound: {
          id: `learning-block.time-signature-chart-v5.beat-unit-compound`,
          defaultMessage: `dotted-quarter beat`,
        },
        comparison: {
          id: `learning-block.time-signature-chart-v5.comparison`,
          defaultMessage: `Same six eighth notes · different grouping`,
        },
        aria: {
          id: `learning-block.time-signature-chart-v5.aria`,
          defaultMessage: `{signature} is {kind} {family} meter: {beats, plural, one {# felt beat} other {# felt beats}}, each divided into {divisions, plural, one {# division} other {# divisions}}. The measure shows {total, plural, one {# eighth note} other {# eighth notes}} grouped by beat. Three-four groups six eighth notes as three pairs; six-eight groups the same six as two threes.`,
        },
        captionSimple: {
          id: `learning-block.time-signature-chart-v5.caption-simple`,
          defaultMessage: `{signature}: the upper number counts {beats} quarter-note beats; each beat divides into two eighth notes`,
        },
        captionCompound: {
          id: `learning-block.time-signature-chart-v5.caption-compound`,
          defaultMessage: `{signature}: {divisions} written eighth notes form {beats} dotted-quarter beats, with three divisions in each beat`,
        },
      })),
      (T = h(v.map((e, t) => ({ label: e, value: t })))),
      (E = { duple: w.duple, triple: w.triple, quadruple: w.quadruple }),
      (D = ({ meter: e, compact: t = !1 }) =>
        (0, C.jsxs)(`span`, {
          className: n(
            `inline-flex shrink-0 flex-col items-center justify-center font-semibold text-token-text-primary`,
            t ? `w-7 text-xs leading-3` : `w-9 text-lg leading-5`,
          ),
          "aria-hidden": `true`,
          children: [
            (0, C.jsx)(`span`, { children: e.numerator }),
            (0, C.jsx)(`span`, { children: e.denominator }),
          ],
        })),
      (O = ({ divisions: e, accent: t, compact: r = !1 }) =>
        (0, C.jsxs)(`span`, {
          className: n(
            `relative flex min-w-0 flex-1 items-end justify-evenly`,
            r ? `h-4 gap-px` : `h-10 gap-1`,
          ),
          "aria-hidden": `true`,
          children: [
            (0, C.jsx)(`span`, {
              className: n(
                `absolute right-[10%] left-[10%] rounded-full`,
                r ? `top-0 h-[2px]` : `top-0 h-[3px]`,
              ),
              style: {
                background: t
                  ? `var(--learning-block-accent)`
                  : `var(--learning-block-color-primary)`,
                height: r ? 2 : 3,
                left: `10%`,
                right: `10%`,
              },
            }),
            Array.from({ length: e }, (e, i) =>
              (0, C.jsx)(
                `span`,
                {
                  className: n(
                    `relative block shrink-0 rounded-full`,
                    r ? `h-[5px] w-[7px] -rotate-12` : `h-2 w-3 -rotate-12`,
                  ),
                  style: {
                    background: t
                      ? `var(--learning-block-accent)`
                      : `var(--learning-block-color-primary)`,
                    height: r ? 5 : 8,
                    width: r ? 7 : 12,
                  },
                  children: (0, C.jsx)(`span`, {
                    className: n(
                      `absolute right-0 bottom-1/2 block w-px origin-bottom rotate-12`,
                      r ? `h-3` : `h-7`,
                    ),
                    style: {
                      background: t
                        ? `var(--learning-block-accent)`
                        : `var(--learning-block-color-primary)`,
                    },
                  }),
                },
                i,
              ),
            ),
          ],
        })),
      (k = ({ meter: e, active: t }) =>
        (0, C.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center gap-1`,
          "aria-hidden": `true`,
          children: [
            (0, C.jsx)(`span`, {
              className: `bg-token-border-heavy h-5 w-px shrink-0`,
            }),
            Array.from({ length: e.beatCount }, (n, r) =>
              (0, C.jsx)(
                O,
                {
                  divisions: e.divisionsPerBeat,
                  accent: t && r === 0,
                  compact: !0,
                },
                r,
              ),
            ),
            (0, C.jsx)(`span`, {
              className: `bg-token-border-heavy h-5 w-px shrink-0`,
            }),
          ],
        })),
      (A = ({ signature: e, active: t }) => {
        let n = b(e);
        return (0, C.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1.5`,
          children: [
            (0, C.jsx)(D, { meter: n, compact: !0 }),
            (0, C.jsx)(`span`, {
              className: `bg-token-border-heavy h-5 w-px shrink-0`,
            }),
            Array.from({ length: n.beatCount }, (e, r) =>
              (0, C.jsx)(
                O,
                {
                  divisions: n.divisionsPerBeat,
                  accent: t && r === 0,
                  compact: !0,
                },
                r,
              ),
            ),
            (0, C.jsx)(`span`, {
              className: `bg-token-border-heavy h-5 w-px shrink-0`,
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = b(e.initial_time_signature),
          o = t === `thumbnail`,
          s = r.formatMessage(w.aria, {
            signature: a.signature,
            kind: r
              .formatMessage(a.isCompound ? w.compound : w.simple)
              .split(` ·`)[0]
              .toLowerCase(),
            family: r.formatMessage(E[a.family]).toLowerCase(),
            beats: a.beatCount,
            divisions: a.divisionsPerBeat,
            total: a.divisionCount,
          });
        return o
          ? (0, C.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary flex h-full w-full items-center justify-center gap-1 px-2`,
              children: [
                (0, C.jsx)(D, { meter: a, compact: !0 }),
                (0, C.jsx)(`span`, {
                  className: `bg-token-border-heavy h-6 w-px shrink-0`,
                }),
                Array.from({ length: a.beatCount }, (e, t) =>
                  (0, C.jsx)(
                    O,
                    {
                      divisions: a.divisionsPerBeat,
                      accent: t === 0,
                      compact: !0,
                    },
                    t,
                  ),
                ),
                (0, C.jsx)(`span`, {
                  className: `bg-token-border-heavy h-6 w-px shrink-0`,
                }),
              ],
            })
          : (0, C.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] flex-col gap-3 px-6 pb-3`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `items-center gap-x-1 gap-y-1.5 sm:gap-x-2`,
                  style: {
                    display: `grid`,
                    gridTemplateColumns: `minmax(4.75rem, 5.5rem) repeat(3, minmax(0, 1fr))`,
                  },
                  children: [
                    (0, C.jsx)(`span`, {}),
                    [`duple`, `triple`, `quadruple`].map((e) =>
                      (0, C.jsx)(
                        `span`,
                        {
                          className: `text-token-text-secondary text-center text-xs font-semibold`,
                          children: r.formatMessage(E[e]),
                        },
                        e,
                      ),
                    ),
                    [`simple`, `compound`].map((e, t) =>
                      (0, C.jsxs)(
                        S.Fragment,
                        {
                          children: [
                            (0, C.jsx)(
                              `span`,
                              {
                                className: `text-token-text-secondary text-xs font-semibold`,
                                children: r.formatMessage(w[e]),
                              },
                              `${e}-label`,
                            ),
                            v.slice(t * 3, t * 3 + 3).map((e) => {
                              let t = b(e),
                                r = e === a.signature;
                              return (0, C.jsxs)(
                                `span`,
                                {
                                  className: n(
                                    `flex min-w-0 items-center gap-0.5 rounded-md px-1 py-1 sm:gap-1 sm:px-1.5`,
                                    r && `bg-token-bg-secondary`,
                                  ),
                                  children: [
                                    (0, C.jsx)(D, { meter: t, compact: !0 }),
                                    (0, C.jsx)(k, { meter: t, active: r }),
                                  ],
                                },
                                e,
                              );
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `flex items-end gap-2 sm:gap-3`,
                  children: [
                    (0, C.jsx)(D, { meter: a }),
                    (0, C.jsx)(`span`, {
                      className: `bg-token-border-heavy h-12 w-px shrink-0`,
                    }),
                    Array.from({ length: a.beatCount }, (e, t) =>
                      (0, C.jsxs)(
                        `span`,
                        {
                          className: `flex min-w-0 flex-1 flex-col gap-1.5`,
                          children: [
                            (0, C.jsx)(O, {
                              divisions: a.divisionsPerBeat,
                              accent: t === 0,
                            }),
                            (0, C.jsx)(`span`, {
                              className: `text-token-text-secondary text-center text-xs`,
                              children: r.formatMessage(w.beat, {
                                number: t + 1,
                              }),
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                    (0, C.jsx)(`span`, {
                      className: `bg-token-border-heavy h-12 w-px shrink-0`,
                    }),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `font-semibold`,
                      children: r.formatMessage(w.beats, {
                        count: a.beatCount,
                      }),
                    }),
                    (0, C.jsx)(`span`, {
                      "aria-hidden": `true`,
                      children: `·`,
                    }),
                    (0, C.jsx)(`span`, {
                      children: r.formatMessage(
                        a.isCompound ? w.beatUnitCompound : w.beatUnitSimple,
                      ),
                    }),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `border-token-border-light flex flex-col gap-1.5 border-t pt-2`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-center text-xs font-semibold`,
                      children: r.formatMessage(w.comparison),
                    }),
                    (0, C.jsxs)(`div`, {
                      className: `grid grid-cols-2 gap-3 sm:gap-6`,
                      children: [
                        (0, C.jsx)(A, {
                          signature: `3/4`,
                          active: a.signature === `3/4`,
                        }),
                        (0, C.jsx)(A, {
                          signature: `6/8`,
                          active: a.signature === `6/8`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let n = i(),
          r = b(e.initial_time_signature),
          a = v.indexOf(r.signature);
        return (0, C.jsx)(f, {
          children: (0, C.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: v.length - 1,
                step: 1,
                value: a,
                options: T,
                variable: n.formatMessage(w.selector),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(w.selector),
                onChange: (e) => {
                  let n = v[Math.round(e)] ?? `3/4`;
                  t(
                    (e) => ({ ...e, initial_time_signature: n }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = i(),
          n = b(e.initial_time_signature);
        return (0, C.jsx)(p, {
          children: (0, C.jsx)(d, {
            content: t.formatMessage(
              n.isCompound ? w.captionCompound : w.captionSimple,
              {
                signature: n.signature,
                beats: n.beatCount,
                divisions: n.divisionCount,
              },
            ),
          }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-eb99b2e4502a.js.map
