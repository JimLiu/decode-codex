import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, r as v, t as y } from "./button-a9047f567576.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((b = [
      {
        kind: `authentic`,
        closure: `strong`,
        numerals: [`V`, `I`],
        functions: [`dominant`, `tonic`],
        chords: [
          [67, 71, 74],
          [60, 64, 67],
        ],
        chordNames: [`G–B–D`, `C–E–G`],
      },
      {
        kind: `half`,
        closure: `open`,
        numerals: [`IV`, `V`],
        functions: [`subdominant`, `dominant`],
        chords: [
          [65, 69, 72],
          [67, 71, 74],
        ],
        chordNames: [`F–A–C`, `G–B–D`],
      },
      {
        kind: `deceptive`,
        closure: `redirected`,
        numerals: [`V`, `vi`],
        functions: [`dominant`, `common deceptive destination`],
        chords: [
          [67, 71, 74],
          [69, 72, 76],
        ],
        chordNames: [`G–B–D`, `A–C–E`],
      },
      {
        kind: `plagal`,
        closure: `gentle`,
        numerals: [`IV`, `I`],
        functions: [`subdominant`, `tonic`],
        chords: [
          [65, 69, 72],
          [60, 64, 67],
        ],
        chordNames: [`F–A–C`, `C–E–G`],
      },
    ]),
      (x = (e) =>
        Number.isFinite(e)
          ? Math.min(b.length - 1, Math.max(0, Math.round(e)))
          : 0),
      (S = (e) => (Number.isSafeInteger(e) && e >= 0 ? e : 0)),
      (C = (e) => {
        let t = S(e);
        return t === 2 ** 53 - 1 ? 1 : t + 1;
      }),
      (w = (e, t) => S(e) !== S(t)),
      (T = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 }),
      (E = (e) => {
        let t = Math.floor(e / 12) - 1,
          n = T[((e % 12) + 12) % 12];
        if (n === void 0) throw Error(`Unsupported chromatic pitch: ${e}`);
        return 44 - (t * 7 + n - 30) * 4;
      }),
      (D = (e) => 440 * 2 ** ((e - 69) / 12)));
  }))();
}
var k, A, j, M;
function N() {
  return (N = e(() => {
    (O(),
      (k = 0.78),
      (A = 0.72),
      (j = 0.02),
      (M = (e, t) => {
        let n = !1,
          r = null,
          i = [],
          a = () => {
            let e = r;
            ((r = null),
              e && e.state !== `closed` && e.close().catch(() => void 0));
          };
        return (
          (async () => {
            if (
              ((r = new AudioContext()),
              r.state === `suspended` && (await r.resume()),
              n || r === null)
            ) {
              a();
              return;
            }
            let o = r.currentTime + j;
            (e.forEach((e, t) => {
              let n = o + t * k;
              e.forEach((e) => {
                if (r === null) return;
                let t = r.createOscillator(),
                  i = r.createGain();
                ((t.type = `triangle`),
                  t.frequency.setValueAtTime(D(e), n),
                  i.gain.setValueAtTime(1e-4, n),
                  i.gain.exponentialRampToValueAtTime(0.065, n + 0.025),
                  i.gain.exponentialRampToValueAtTime(1e-4, n + A),
                  t.connect(i).connect(r.destination),
                  t.start(n),
                  t.stop(n + k - 0.03));
              });
            }),
              t(0),
              e.slice(1).forEach((e, n) => {
                i.push(setTimeout(() => t(n + 1), (n + 1) * k * 1e3));
              }),
              i.push(
                setTimeout(
                  () => {
                    (t(null), a());
                  },
                  e.length * k * 1e3 + 20,
                ),
              ));
          })().catch(() => {
            (t(null), a());
          }),
          () => {
            ((n = !0), i.forEach(clearTimeout), t(null), a());
          }
        );
      }));
  }))();
}
var P, F;
function I() {
  return (I = e(() => {
    (i(),
      (P = a()),
      (F = (e) =>
        (0, P.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          viewBox: `125 0 190 440`,
          fill: `currentColor`,
          ...e,
          children: (0, P.jsx)(`path`, {
            d: `M289.859 218.165c-12.238-12.083-28.92-18.736-46.975-18.736-.739 0-1.469.011-2.191.034-4.751-18.989-9.194-34.531-12.219-44.64-1.258-4.203-2.437-8.269-3.54-12.192 13.877-15.22 26.345-29.841 33.266-44.593 19.623-41.823 10.708-66.709 3.647-77.821C253.684 7.369 240.237 0 224.955 0c-13.893 0-25.356 5.533-33.149 16-15.284 20.528-15.407 58.521-.127 118.479-29.22 31.773-60.724 67.762-60.724 112.562 0 47.333 25.917 70.548 47.66 81.688 22.534 11.546 45.015 12.242 45.961 12.266l.379.005c3.073 0 6.112-.127 9.109-.378l.103 1.491c1.335 19.236 2.489 35.849.003 50.352-2.37 13.822-11.714 18.001-19.006 17.382-3.07-.261-10.21-1.744-10.21-9.848h-30c0 21.169 15.841 37.883 37.666 39.74 1.33.113 2.656.17 3.98.17 10.054-.001 19.84-3.24 27.914-9.306 10.179-7.647 16.827-19.082 19.225-33.069 3.095-18.055 1.826-36.334.356-57.5l-.317-4.583c-.043-.64-.088-1.279-.135-1.919 6.901-2.901 13.235-6.612 18.807-11.07 17.339-13.872 26.504-33.742 26.504-57.463 0-19.556-6.782-34.091-19.096-46.249ZM215.868 33.916c1.515-2.034 3.663-3.916 9.086-3.916 3.451 0 8.261 1.094 11.573 6.307 2.361 3.716 8.945 18.232-5.486 48.989-3.165 6.746-8.459 14.108-14.908 21.894-10.675-50.874-4.268-67.898-.265-73.274ZM225.237 311c-1.764-.087-18.08-1.109-33.732-9.38-20.557-10.862-30.55-28.715-30.55-54.579 0-27.928 19.13-54.306 40.316-78.423 2.907 9.939 6.715 23.599 10.722 39.708-12.94 9.11-19.038 23.895-19.038 38.007 0 11.36 4.616 21.066 12.997 27.331 6.43 4.806 14.077 6.893 21.186 7.503 1.587 9.726 3.009 19.631 4.186 29.57-2.594.169-4.629.263-6.637.263Zm35.152-9.649c-3.197-25.015-7.776-49.574-12.6-71.639 18.327 2.149 31.166 16.328 31.166 35.288 0 17.468-7.698 29.136-18.566 36.351Z`,
          }),
        })));
  }))();
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = `_desktopGrid_1jani_1`),
      (R = `_mobileGrid_1jani_7`),
      (z = { desktopGrid: L, mobileGrid: R }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (s(),
      (V = i()),
      n(),
      c(),
      v(),
      f(),
      h(),
      O(),
      N(),
      I(),
      B(),
      (H = a()),
      (U = t({
        authentic: {
          id: `learning-block.cadences-v4.authentic`,
          defaultMessage: `Authentic`,
        },
        half: { id: `learning-block.cadences-v4.half`, defaultMessage: `Half` },
        deceptive: {
          id: `learning-block.cadences-v4.deceptive`,
          defaultMessage: `Deceptive`,
        },
        plagal: {
          id: `learning-block.cadences-v4.plagal`,
          defaultMessage: `Plagal`,
        },
        cadence: {
          id: `learning-block.cadences-v4.cadence`,
          defaultMessage: `Cadence`,
        },
        play: {
          id: `learning-block.cadences-v4.play`,
          defaultMessage: `Play selected ending`,
        },
        phraseEndings: {
          id: `learning-block.cadences-v4.phrase-endings`,
          defaultMessage: `Phrase endings in C major`,
        },
        strong: {
          id: `learning-block.cadences-v4.strong`,
          defaultMessage: `Strong close`,
        },
        open: {
          id: `learning-block.cadences-v4.open`,
          defaultMessage: `Left open`,
        },
        redirected: {
          id: `learning-block.cadences-v4.redirected`,
          defaultMessage: `Redirected`,
        },
        gentle: {
          id: `learning-block.cadences-v4.gentle`,
          defaultMessage: `Gentle close`,
        },
        authenticCaption: {
          id: `learning-block.cadences-v4.authentic-caption`,
          defaultMessage: `V–I: dominant reaches tonic, strong close`,
        },
        halfCaption: {
          id: `learning-block.cadences-v4.half-caption`,
          defaultMessage: `Ends on V: dominant tension stays open`,
        },
        deceptiveCaption: {
          id: `learning-block.cadences-v4.deceptive-caption`,
          defaultMessage: `V–vi: tonic arrival is redirected`,
        },
        plagalCaption: {
          id: `learning-block.cadences-v4.plagal-caption`,
          defaultMessage: `IV–I: subdominant reaches tonic, gentle close`,
        },
        visualAria: {
          id: `learning-block.cadences-v4.visual-aria`,
          defaultMessage: `Cadence chart in C major. Selected: {name}, {motion}, {closure}. The final chord is {destination}.`,
        },
        keyboardHelp: {
          id: `learning-block.cadences-v4.keyboard-help`,
          defaultMessage: `Choose a cadence to compare its final two chords, then play the selected phrase ending.`,
        },
      })),
      (W = {
        authentic: `authentic`,
        half: `half`,
        deceptive: `deceptive`,
        plagal: `plagal`,
      }),
      (G = {
        strong: `strong`,
        open: `open`,
        redirected: `redirected`,
        gentle: `gentle`,
      }),
      (K = {
        authentic: `authenticCaption`,
        half: `halfCaption`,
        deceptive: `deceptiveCaption`,
        plagal: `plagalCaption`,
      }),
      (q = ({
        example: e,
        selected: t,
        activeChord: n,
        thumbnail: i,
        compact: a = !1,
      }) => {
        let o = r(),
          s = `var(--learning-block-accent)`,
          c = `var(--text-tertiary)`,
          l = (e) =>
            i
              ? 6 + (e - 12) * 0.75
              : a
                ? 8 + (e - 12) * 0.72
                : 12 + (e - 12) * 1.05;
        return (0, H.jsxs)(`div`, {
          className: a ? `relative grid min-w-0` : `relative min-w-0`,
          style: {
            padding: i ? `2px 4px` : a ? `1px 5px` : `5px 7px`,
            borderInlineStart: `3px solid ${t ? s : `transparent`}`,
            gridTemplateColumns: a ? `5.5rem minmax(0, 1fr)` : void 0,
          },
          children: [
            i
              ? null
              : (0, H.jsx)(`div`, {
                  className: a ? `min-w-0 pe-2 pt-1` : `mb-0.5 min-w-0`,
                  style: a ? { gridRow: `1 / span 2` } : void 0,
                  children: (0, H.jsx)(`span`, {
                    className: `block text-xs font-semibold whitespace-normal`,
                    style: { color: t ? `var(--text-primary)` : c },
                    children: o.formatMessage(U[W[e.kind]]),
                  }),
                }),
            (0, H.jsxs)(`div`, {
              className: `relative w-full`,
              style: {
                gridColumn: a ? 2 : void 0,
                height: i ? 41 : a ? 42 : 61,
              },
              children: [
                [12, 20, 28, 36, 44].map((e) =>
                  (0, H.jsx)(
                    `span`,
                    {
                      className: `pointer-events-none absolute block h-px`,
                      style: {
                        insetInlineStart: i ? 21 : 25,
                        insetInlineEnd: i ? 6 : 8,
                        top: l(e),
                        background: `var(--border-heavy)`,
                      },
                    },
                    e,
                  ),
                ),
                (0, H.jsx)(F, {
                  "aria-hidden": `true`,
                  className: `text-token-text-secondary pointer-events-none absolute block`,
                  style: {
                    insetInlineStart: i ? 2 : a ? 3 : 4,
                    top: i ? 0 : a ? 1 : 4,
                    width: i ? 15 : a ? 16 : 19,
                    height: i ? 35 : a ? 37 : 48,
                  },
                }),
                e.chords.map((r, o) => {
                  let u = t && n === o,
                    d = u ? s : t ? `var(--learning-block-color-primary)` : c,
                    f = o === 0 ? `45%` : `77%`,
                    p = r.map((e) => l(E(e))),
                    m = Math.min(...p) - (i || a ? 10 : 14),
                    h = Math.max(...p) - m + 1;
                  return (0, H.jsxs)(
                    `span`,
                    {
                      children: [
                        (0, H.jsx)(`span`, {
                          className: `pointer-events-none absolute block`,
                          style: {
                            left: `calc(${f} + ${i ? 5 : 6}px)`,
                            top: m,
                            height: h,
                            width: 1.5,
                            background: d,
                          },
                        }),
                        r.map((e, t) => {
                          let n = p[t];
                          return (0, H.jsxs)(
                            `span`,
                            {
                              children: [
                                n >= l(52)
                                  ? (0, H.jsx)(`span`, {
                                      className: `absolute block h-px`,
                                      style: {
                                        left: `calc(${f} - 8px)`,
                                        top: l(52),
                                        width: 20,
                                        background: `var(--border-heavy)`,
                                      },
                                    })
                                  : null,
                                (0, H.jsx)(`span`, {
                                  className: `absolute block rounded-full`,
                                  style: {
                                    left: `calc(${f} - 6px)`,
                                    top: n - (i || a ? 3 : 4),
                                    width: i ? 12 : a ? 15 : 16,
                                    height: i ? 7 : a ? 8 : 9,
                                    border: `1.5px solid ${d}`,
                                    background: u
                                      ? `var(--learning-block-accent-surface)`
                                      : `var(--bg-primary)`,
                                    transform: `rotate(-18deg)`,
                                  },
                                }),
                              ],
                            },
                            e,
                          );
                        }),
                      ],
                    },
                    e.chordNames[o],
                  );
                }),
                (0, H.jsx)(`span`, {
                  className: `absolute block`,
                  style: {
                    insetInlineStart: i ? 21 : 25,
                    top: l(12),
                    height: i ? 24 : a ? 23.04 : 33.6,
                    width: 1,
                    background: `var(--border-heavy)`,
                  },
                }),
                (0, H.jsx)(`span`, {
                  className: `absolute block`,
                  style: {
                    insetInlineEnd: i ? 6 : 8,
                    top: l(12),
                    height: i ? 24 : a ? 23.04 : 33.6,
                    width: 3,
                    borderInlineStart: `1px solid var(--border-heavy)`,
                    borderInlineEnd: `2px solid var(--border-heavy)`,
                  },
                }),
              ],
            }),
            (0, H.jsx)(`div`, {
              className: `relative flex justify-around gap-2 text-xs font-semibold`,
              style: {
                gridColumn: a ? 2 : void 0,
                paddingInlineStart: i ? 18 : 22,
              },
              children: e.numerals.map((r, i) =>
                (0, H.jsxs)(
                  `span`,
                  {
                    style: {
                      color: t && n === i ? s : t ? `var(--text-primary)` : c,
                    },
                    children: [
                      r,
                      a
                        ? (0, H.jsx)(`span`, {
                            className: `ms-1 text-xs font-normal whitespace-nowrap`,
                            style: { color: c },
                            children: e.chordNames[i],
                          })
                        : null,
                    ],
                  },
                  `${e.kind}-${r}-${i}`,
                ),
              ),
            }),
            !i && !a
              ? (0, H.jsx)(`div`, {
                  className: `relative flex justify-around text-xs`,
                  style: { paddingInlineStart: 22, color: c },
                  children: e.chordNames.map((e) =>
                    (0, H.jsx)(`span`, { children: e }, e),
                  ),
                })
              : null,
          ],
        });
      }),
      (J = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e.cadence),
          a = b[i],
          o = t === `thumbnail`,
          [s, c] = (0, V.useState)(null),
          l = S(e.playbackRequest),
          u = (0, V.useRef)(l);
        (0, V.useEffect)(() => {
          let e = w(u.current, l);
          if (((u.current = l), o || !e)) {
            c(null);
            return;
          }
          return M(a.chords, c);
        }, [l, a, o]);
        let d = n.formatMessage(U[W[a.kind]]),
          f = n.formatMessage(U[G[a.closure]]);
        return (0, H.jsx)(`div`, {
          role: `img`,
          "aria-label": n.formatMessage(U.visualAria, {
            name: d,
            motion: a.numerals.join(`–`),
            closure: f,
            destination: a.chordNames[1],
          }),
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex h-full min-h-0 w-full min-w-0 items-center justify-center`,
          style: { padding: o ? `3px` : `24px` },
          children: (0, H.jsxs)(`div`, {
            className: `min-h-0 w-full`,
            children: [
              o
                ? null
                : (0, H.jsxs)(`div`, {
                    className: `mb-1 flex items-center justify-between gap-3 ps-1 pe-12`,
                    children: [
                      (0, H.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: n.formatMessage(U.phraseEndings),
                      }),
                      (0, H.jsx)(`span`, {
                        className: `text-xs font-semibold`,
                        style: { color: `var(--learning-block-accent)` },
                        children: a.numerals.join(`–`),
                      }),
                    ],
                  }),
              o
                ? (0, H.jsx)(q, {
                    example: a,
                    selected: !0,
                    activeChord: s,
                    thumbnail: !0,
                  })
                : (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(`div`, {
                        className: z.desktopGrid,
                        children: b.map((e) =>
                          (0, H.jsx)(
                            q,
                            {
                              example: e,
                              selected: e.kind === a.kind,
                              activeChord: s,
                              thumbnail: !1,
                            },
                            e.kind,
                          ),
                        ),
                      }),
                      (0, H.jsx)(`div`, {
                        className: z.mobileGrid,
                        children: b.map((e) =>
                          (0, H.jsx)(
                            q,
                            {
                              example: e,
                              selected: e.kind === a.kind,
                              activeChord: s,
                              thumbnail: !1,
                              compact: !0,
                            },
                            e.kind,
                          ),
                        ),
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (Y = ({ values: e, setValues: t }) => {
        let n = r(),
          i = p(
            b.map((e, t) => ({
              value: t,
              label: n.formatMessage(U[W[e.kind]]),
            })),
          ),
          a = x(e.cadence);
        return (0, H.jsxs)(u, {
          screenReaderContent: n.formatMessage(U.keyboardHelp),
          children: [
            (0, H.jsx)(g, {
              inputs: [
                m(
                  `cadence`,
                  { min: 0, max: b.length - 1, step: 1 },
                  { ...e, cadence: a },
                  t,
                  {
                    options: i,
                    variable: n.formatMessage(U.cadence),
                    ariaLabel: n.formatMessage(U.cadence),
                    mapValue: x,
                  },
                ),
              ],
            }),
            (0, H.jsx)(_, {
              children: (0, H.jsx)(y, {
                onClick: () =>
                  t(
                    (e) => ({
                      ...e,
                      cadence: x(e.cadence),
                      playbackRequest: C(e.playbackRequest),
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                  ),
                children: n.formatMessage(U.play),
              }),
            }),
          ],
        });
      }),
      (X = ({ values: e }) => {
        let t = r(),
          n = b[x(e.cadence)];
        return (0, H.jsx)(d, {
          reserveLines: 2,
          children: (0, H.jsx)(l, { content: t.formatMessage(U[K[n.kind]]) }),
        });
      }));
  }))();
}
Z();
export { X as Caption, Y as Controls, J as Visualization };
//# sourceMappingURL=visualization-13fdceb12f37.js.map
