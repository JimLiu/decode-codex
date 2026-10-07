import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((g = [`F`, `C`, `G`, `D`, `A`, `E`, `B`]),
      (_ = [`B`, `E`, `A`, `D`, `G`, `C`, `F`]),
      (v = [`C`, `D`, `E`, `F`, `G`, `A`, `B`]),
      (y = [
        [`C♭`, `A♭`],
        [`G♭`, `E♭`],
        [`D♭`, `B♭`],
        [`A♭`, `F`],
        [`E♭`, `C`],
        [`B♭`, `G`],
        [`F`, `D`],
        [`C`, `A`],
        [`G`, `E`],
        [`D`, `B`],
        [`A`, `F♯`],
        [`E`, `C♯`],
        [`B`, `G♯`],
        [`F♯`, `D♯`],
        [`C♯`, `A♯`],
      ]),
      (b = (e) => {
        let [t, n] = y[e + 7],
          r = e >= 0 ? g.slice(0, e) : _.slice(0, -e),
          i = e >= 0 ? `♯` : `♭`,
          a = new Set(r),
          o = v.indexOf(t[0]),
          s = Array.from({ length: 7 }, (e, t) => {
            let n = v[(o + t) % 7];
            return a.has(n) ? `${n}${i}` : n;
          });
        return {
          fifthIndex: e,
          major: t,
          relativeMinor: n,
          accidentals: r.map((e) => `${e}${i}`),
          scale: s,
        };
      }),
      (x = Array.from({ length: 15 }, (e, t) => b(t - 7))),
      (S = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }),
      (C = (e) =>
        (S[e[0]] + (e.includes(`♯`) ? 1 : e.includes(`♭`) ? -1 : 0) + 12) % 12),
      (w = (e) => {
        let t = Number.isFinite(e.selectedKey)
            ? Math.max(-7, Math.min(7, Math.round(e.selectedKey)))
            : 0,
          n = x[t + 7],
          r = t === 7 ? 6 : t === -7 ? -6 : t >= 0 ? t + 1 : t - 1,
          i = x[r + 7],
          a = x.find((e) => e.fifthIndex !== t && C(e.major) === C(n.major)),
          o = new Set(i.scale.map(C)),
          s = new Set(n.scale.map(C)),
          c = n.scale.filter((e) => o.has(C(e))),
          l = n.scale.find((e) => !o.has(C(e))),
          u = i.scale.find((e) => !s.has(C(e)));
        return {
          fifthIndex: t,
          selected: n,
          comparison: i,
          comparisonDirection: r > t ? `clockwise` : `counterclockwise`,
          enharmonic: a,
          shared: c,
          removed: l ?? ``,
          added: u ?? ``,
          counterclockwise: t > -7 ? x[t + 6] : void 0,
          clockwise: t < 7 ? x[t + 8] : void 0,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      r(),
      s(),
      l(),
      f(),
      m(),
      T(),
      (E = o()),
      (D = t({
        selector: {
          id: `learningBlock.circleOfFifthsV5.selector`,
          defaultMessage: `Major key`,
        },
        majorKey: {
          id: `learningBlock.circleOfFifthsV5.majorKey`,
          defaultMessage: `{key} major`,
        },
        relativeMinor: {
          id: `learningBlock.circleOfFifthsV5.relativeMinor`,
          defaultMessage: `{key} minor`,
        },
        visualAria: {
          id: `learningBlock.circleOfFifthsV5.visualAria`,
          defaultMessage: `Circle of fifths. {key} major and {minor} minor share {signature}. One perfect fifth {direction}, {neighbor} major changes {removed} to {added}; the six shared notes are {shared}.{enharmonic}`,
        },
        thumbnailAria: {
          id: `learningBlock.circleOfFifthsV5.thumbnailAria`,
          defaultMessage: `Circle of fifths thumbnail. {key} major and {neighbor} major are one perfect fifth apart.`,
        },
        clockwise: {
          id: `learningBlock.circleOfFifthsV5.clockwise`,
          defaultMessage: `clockwise`,
        },
        counterclockwise: {
          id: `learningBlock.circleOfFifthsV5.counterclockwise`,
          defaultMessage: `counterclockwise`,
        },
        fifthNeighbor: {
          id: `learningBlock.circleOfFifthsV5.fifthNeighbor`,
          defaultMessage: `Perfect fifth · {key}`,
        },
        noAccidentals: {
          id: `learningBlock.circleOfFifthsV5.noAccidentals`,
          defaultMessage: `no sharps or flats`,
        },
        sharps: {
          id: `learningBlock.circleOfFifthsV5.sharps`,
          defaultMessage: `{count, plural, one {# sharp} other {# sharps}} · {notes}`,
        },
        flats: {
          id: `learningBlock.circleOfFifthsV5.flats`,
          defaultMessage: `{count, plural, one {# flat} other {# flats}} · {notes}`,
        },
        shared: {
          id: `learningBlock.circleOfFifthsV5.shared`,
          defaultMessage: `6 shared`,
        },
        enharmonic: {
          id: `learningBlock.circleOfFifthsV5.enharmonic`,
          defaultMessage: `≈ same pitch · {key} {count}`,
        },
        enharmonicAria: {
          id: `learningBlock.circleOfFifthsV5.enharmonicAria`,
          defaultMessage: `{key} major has the same sounding tonic but a different written signature.`,
        },
      })),
      (O = [
        [0],
        [1],
        [2],
        [3],
        [4],
        [5, -7],
        [6, -6],
        [7, -5],
        [-4],
        [-3],
        [-2],
        [-1],
      ]),
      (k = (e) =>
        e.fifthIndex === 0
          ? `0`
          : `${Math.abs(e.fifthIndex)}${e.fifthIndex > 0 ? `♯` : `♭`}`),
      (A = (e, t) =>
        t.fifthIndex === 0
          ? e.formatMessage(D.noAccidentals)
          : e.formatMessage(t.fifthIndex > 0 ? D.sharps : D.flats, {
              count: t.accidentals.length,
              notes: t.accidentals.join(` `),
            })),
      (j = ({ state: e, ariaLabel: t }) => {
        let n = O.findIndex((t) => t.some((t) => t === e.fifthIndex)),
          r = O.findIndex((t) => t.some((t) => t === e.comparison.fifthIndex)),
          i = (e, t) => {
            let n = ((e * 30 - 90) * Math.PI) / 180;
            return { x: 40 + Math.cos(n) * t, y: 40 + Math.sin(n) * t };
          },
          a = i(n, 28),
          o = i(r, 28),
          s = ((r * 30 - 90) * Math.PI) / 180,
          c = e.comparisonDirection === `clockwise`,
          l = (c ? -1 : 1) * Math.sin(s),
          u = (c ? 1 : -1) * Math.cos(s);
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `relative mx-auto size-20`,
          children: (0, E.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `absolute inset-0 size-full`,
            viewBox: `0 0 80 80`,
            children: [
              (0, E.jsx)(`circle`, {
                cx: `40`,
                cy: `40`,
                r: `28`,
                fill: `none`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: `2`,
              }),
              (0, E.jsx)(h, {
                path: `M ${a.x} ${a.y} A 28 28 0 0 ${+!!c} ${o.x} ${o.y}`,
                variant: `roundedArrowAccent`,
                strokeWidth: 3,
                endTangent: { from: { x: o.x - l * 4, y: o.y - u * 4 }, to: o },
              }),
              O.map((t, n) => {
                let r = i(n, 28),
                  a = t.some((t) => t === e.fifthIndex),
                  o = t.some((t) => t === e.comparison.fifthIndex);
                return (0, E.jsx)(
                  `circle`,
                  {
                    cx: r.x,
                    cy: r.y,
                    r: a || o ? 4 : 1.5,
                    fill: a
                      ? `var(--learning-block-accent)`
                      : o
                        ? `var(--learning-block-color-companion)`
                        : `var(--border-heavy)`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: a || o ? 1.5 : 0,
                  },
                  n,
                );
              }),
              Array.from({ length: 7 }, (e, t) =>
                (0, E.jsx)(
                  `circle`,
                  {
                    cx: 22 + t * 6,
                    cy: `41`,
                    r: t === 6 ? 3 : 2,
                    fill:
                      t === 6
                        ? `var(--learning-block-accent)`
                        : `var(--learning-block-color-primary)`,
                  },
                  t,
                ),
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = w(e),
          o = a.comparisonDirection === `clockwise`,
          s = r.formatMessage(o ? D.clockwise : D.counterclockwise);
        if (t === `thumbnail`)
          return (0, E.jsx)(j, {
            state: a,
            ariaLabel: r.formatMessage(D.thumbnailAria, {
              key: a.selected.major,
              neighbor: a.comparison.major,
            }),
          });
        let c = r.formatMessage(D.visualAria, {
          key: a.selected.major,
          minor: a.selected.relativeMinor,
          signature: A(r, a.selected),
          direction: s,
          neighbor: a.comparison.major,
          removed: a.removed,
          added: a.added,
          shared: a.shared.join(` `),
          enharmonic: a.enharmonic
            ? r.formatMessage(D.enharmonicAria, { key: a.enharmonic.major })
            : ``,
        });
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": c,
          className: `text-token-text-primary flex h-[340px] w-full items-center justify-center px-6 py-6 sm:h-[380px]`,
          children: (0, E.jsxs)(`div`, {
            className: `relative mx-auto aspect-square w-full max-w-[332px]`,
            children: [
              (0, E.jsx)(`div`, {
                className: `absolute inset-0 rounded-full border-2`,
                style: { borderColor: `var(--learning-block-color-companion)` },
              }),
              O.map((e, t) => {
                let r = ((t * 30 - 90) * Math.PI) / 180,
                  i = e.map((e) => x[e + 7]),
                  o = i.length === 2,
                  s = o ? 45 : 40,
                  c = o ? 38 : 40,
                  l = 50 + Math.cos(r) * s,
                  u = 50 + Math.sin(r) * c;
                return (0, E.jsxs)(
                  `div`,
                  {
                    className: `absolute z-10 text-center text-xs whitespace-nowrap`,
                    style: {
                      left: `${l}%`,
                      top: `${u}%`,
                      transform: `translate(-50%, -50%)`,
                    },
                    children: [
                      (0, E.jsx)(`div`, {
                        className: `flex items-center justify-center gap-0.5 font-semibold`,
                        children: i.map((e, t) => {
                          let r = e.fifthIndex === a.fifthIndex,
                            i =
                              e.fifthIndex === a.counterclockwise?.fifthIndex ||
                              e.fifthIndex === a.clockwise?.fifthIndex;
                          return (0, E.jsxs)(
                            `span`,
                            {
                              className: `inline-flex items-center`,
                              children: [
                                t > 0
                                  ? (0, E.jsx)(`span`, {
                                      className: `text-token-text-tertiary mx-0.5`,
                                      children: `/`,
                                    })
                                  : null,
                                (0, E.jsx)(`span`, {
                                  className: n(
                                    `rounded-full px-1 py-0.5`,
                                    r &&
                                      `bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`,
                                    !r &&
                                      i &&
                                      `text-[var(--learning-block-color-companion)]`,
                                    !r && !i && `text-token-text-primary`,
                                  ),
                                  children: e.major,
                                }),
                              ],
                            },
                            e.fifthIndex,
                          );
                        }),
                      }),
                      (0, E.jsx)(`div`, {
                        className: `text-token-text-secondary flex items-center justify-center gap-0.5`,
                        children: i.map((e, t) =>
                          (0, E.jsxs)(
                            `span`,
                            {
                              className: `inline-flex items-center`,
                              children: [
                                t > 0
                                  ? (0, E.jsx)(`span`, {
                                      className: `text-token-text-tertiary mx-0.5`,
                                      children: `/`,
                                    })
                                  : null,
                                (0, E.jsxs)(`span`, {
                                  children: [e.relativeMinor, `m`],
                                }),
                                o
                                  ? null
                                  : (0, E.jsxs)(E.Fragment, {
                                      children: [
                                        (0, E.jsx)(`span`, {
                                          className: `text-token-text-tertiary mx-0.5`,
                                          children: `·`,
                                        }),
                                        (0, E.jsx)(`span`, {
                                          className: n(
                                            `font-semibold`,
                                            e.fifthIndex === a.fifthIndex &&
                                              `text-[var(--learning-block-accent)]`,
                                            e.fifthIndex !== a.fifthIndex &&
                                              e.fifthIndex ===
                                                a.comparison.fifthIndex &&
                                              `text-[var(--learning-block-color-companion)]`,
                                          ),
                                          children: k(e),
                                        }),
                                      ],
                                    }),
                              ],
                            },
                            e.fifthIndex,
                          ),
                        ),
                      }),
                    ],
                  },
                  t,
                );
              }),
              (0, E.jsxs)(`div`, {
                className: `absolute top-1/2 left-1/2 w-[68%] -translate-x-1/2 -translate-y-1/2 text-center`,
                style: {
                  backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                },
                children: [
                  (0, E.jsx)(`div`, {
                    className: `text-token-text-primary text-lg font-semibold`,
                    children: r.formatMessage(D.majorKey, {
                      key: a.selected.major,
                    }),
                  }),
                  (0, E.jsx)(`div`, {
                    className: `text-token-text-secondary text-xs`,
                    children: r.formatMessage(D.relativeMinor, {
                      key: a.selected.relativeMinor,
                    }),
                  }),
                  (0, E.jsx)(`div`, {
                    className: `text-xs font-semibold text-[var(--learning-block-color-primary)]`,
                    children: A(r, a.selected),
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `text-token-text-secondary mt-1 text-xs`,
                    children: [
                      o ? `↻ ` : `↺ `,
                      r.formatMessage(D.fifthNeighbor, {
                        key: a.comparison.major,
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                    children: [a.removed, ` → `, a.added],
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `text-token-text-secondary text-xs`,
                    children: [
                      (0, E.jsx)(`span`, {
                        className: `font-semibold`,
                        children: r.formatMessage(D.shared),
                      }),
                      ` `,
                      `· `,
                      a.shared.join(``),
                    ],
                  }),
                  a.enharmonic
                    ? (0, E.jsx)(`div`, {
                        className: `text-token-text-secondary text-xs`,
                        children: r.formatMessage(D.enharmonic, {
                          key: a.enharmonic.major,
                          count: k(a.enharmonic),
                        }),
                      })
                    : null,
                ],
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = i(),
          r = n.formatMessage(D.selector),
          a = w(e),
          o = u(
            x.map((e) => ({
              value: e.fifthIndex,
              label: n.formatMessage(D.majorKey, { key: e.major }),
              ariaLabel: n.formatMessage(D.majorKey, { key: e.major }),
            })),
          );
        return (0, E.jsx)(c, {
          children: (0, E.jsx)(p, {
            inputs: [
              d(
                `selectedKey`,
                { min: -7, max: 7, step: 1, variable: r },
                e,
                t,
                {
                  value: a.fifthIndex,
                  options: o,
                  ariaLabel: r,
                  ariaValueText: n.formatMessage(D.majorKey, {
                    key: a.selected.major,
                  }),
                  showValueInput: !1,
                },
              ),
            ],
          }),
        });
      }));
  }))();
}
P();
export { N as CircleOfFifthsControls, M as CircleOfFifthsVisualization };
//# sourceMappingURL=visualization-73cede34606f.js.map
