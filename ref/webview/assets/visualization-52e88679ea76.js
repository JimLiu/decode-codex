import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-blebbing-fragmentation-v1@3x-dd628800ecc3.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-apoptotic-cell-v1@3x-2cf46170c46b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-membrane-bound-bodies-v1@3x-ba9db19187a7.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-phagocyte-clearance-v1@3x-2865bbdd52b8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-shrunken-condensed-v1@3x-cab52be67bdb.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (y(),
      x(),
      C(),
      T(),
      D(),
      (O = {
        blebbing: { colorMode: `semantic`, source: v },
        bodies: { colorMode: `semantic`, source: S },
        cell: { colorMode: `semantic`, source: b },
        clearance: { colorMode: `semantic`, source: w },
        shrunken: { colorMode: `semantic`, source: E },
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((A = `_visualization_3cvkc_1`),
      (j = `_wideSequence_3cvkc_5`),
      (M = `_compactSequence_3cvkc_12`),
      (N = `_sequenceArrow_3cvkc_17`),
      (P = `_stageArt_3cvkc_23`),
      (F = `_compactRow_3cvkc_39`),
      (I = `_compactLastRow_3cvkc_40`),
      (L = `_compactTurn_3cvkc_51`),
      (R = {
        visualization: A,
        wideSequence: j,
        compactSequence: M,
        sequenceArrow: N,
        stageArt: P,
        compactRow: F,
        compactLastRow: I,
        compactTurn: L,
      }));
  }))();
}
var B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      g(),
      k(),
      z(),
      (B = i()),
      (V = u([
        { value: 0, label: `Intrinsic` },
        { value: 1, label: `Extrinsic` },
      ])),
      (H = (e) => ({
        signal: e.initiating_signal === `extrinsic` ? `extrinsic` : `intrinsic`,
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(4, Math.max(0, Math.round(e.stageIndex ?? 0)))
          : 0,
      })),
      (U = (e) => [
        e.formatMessage({
          id: `learningBlocks.apoptosis.stage.intact`,
          defaultMessage: `Intact cell`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.stage.shrinkage`,
          defaultMessage: `Shrinkage & condensation`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.stage.blebbing`,
          defaultMessage: `Blebbing & fragmentation`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.stage.bodies`,
          defaultMessage: `Apoptotic bodies`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.stage.clearance`,
          defaultMessage: `Phagocytic clearance`,
        }),
      ]),
      (W = (e) => [
        e.formatMessage({
          id: `learningBlocks.apoptosis.sequence.intact`,
          defaultMessage: `Intact cell`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.sequence.shrink`,
          defaultMessage: `Shrink`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.sequence.blebs`,
          defaultMessage: `Blebs`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.sequence.bodies`,
          defaultMessage: `Bodies`,
        }),
        e.formatMessage({
          id: `learningBlocks.apoptosis.sequence.clearance`,
          defaultMessage: `Clearance`,
        }),
      ]),
      (G = (e, t) =>
        t === `intrinsic`
          ? e.formatMessage({
              id: `learningBlocks.apoptosis.signal.intrinsic`,
              defaultMessage: `Internal stress`,
            })
          : e.formatMessage({
              id: `learningBlocks.apoptosis.signal.extrinsic`,
              defaultMessage: `Death-receptor signal`,
            })),
      (K = ({ stage: e, illustrated: t = !1 }) => {
        if (t) {
          let t = [O.cell, O.shrunken, O.blebbing, O.bodies, O.clearance],
            n =
              e === 1
                ? { x: 14, y: 12, width: 72, height: 66 }
                : { x: 8, y: 7, width: 84, height: 76 };
          return (0, B.jsx)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 100 90`,
            children: (0, B.jsx)(h, { asset: t[e] ?? O.cell, ...n }),
          });
        }
        let n = `var(--learning-block-color-secondary)`,
          r = `var(--learning-block-color-primary)`,
          i = `var(--learning-block-color-companion)`,
          a = `var(--learning-block-color-fourth)`;
        return e === 0
          ? (0, B.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 100 90`,
              children: [
                (0, B.jsx)(`ellipse`, {
                  cx: `50`,
                  cy: `45`,
                  fill: `var(--learning-block-accent-surface)`,
                  rx: `37`,
                  ry: `34`,
                  stroke: n,
                  strokeWidth: `2.5`,
                }),
                (0, B.jsx)(`ellipse`, {
                  cx: `50`,
                  cy: `45`,
                  fill: `none`,
                  rx: `19`,
                  ry: `17`,
                  stroke: r,
                  strokeWidth: `2`,
                }),
                (0, B.jsx)(`path`, {
                  d: `M39 44c4-8 8 8 12 0s8 8 11-1M41 51c4-7 8 5 13-2`,
                  fill: `none`,
                  stroke: r,
                  strokeLinecap: `round`,
                  strokeWidth: `1.5`,
                }),
              ],
            })
          : e === 1
            ? (0, B.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 100 90`,
                children: [
                  (0, B.jsx)(`ellipse`, {
                    cx: `50`,
                    cy: `45`,
                    fill: `var(--learning-block-accent-surface)`,
                    rx: `29`,
                    ry: `27`,
                    stroke: n,
                    strokeWidth: `2.5`,
                  }),
                  (0, B.jsx)(`ellipse`, {
                    cx: `50`,
                    cy: `45`,
                    fill: `none`,
                    rx: `14`,
                    ry: `13`,
                    stroke: r,
                    strokeWidth: `2`,
                  }),
                  (0, B.jsx)(`circle`, {
                    cx: `46`,
                    cy: `41`,
                    fill: r,
                    r: `3.5`,
                  }),
                  (0, B.jsx)(`circle`, { cx: `54`, cy: `47`, fill: r, r: `4` }),
                  (0, B.jsx)(`circle`, {
                    cx: `45`,
                    cy: `50`,
                    fill: i,
                    r: `2.5`,
                  }),
                ],
              })
            : e === 2
              ? (0, B.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-full w-full`,
                  viewBox: `0 0 100 90`,
                  children: [
                    (0, B.jsx)(`path`, {
                      d: `M50 14c7-6 14-1 14 5 7-2 12 4 10 10 8 1 10 8 6 13 6 5 4 12-2 15 2 8-5 13-12 11-2 8-10 10-15 6-6 5-14 2-15-5-7 1-13-5-11-11-7-4-6-11-1-16-4-7 1-13 7-14-1-7 5-12 12-10 2-7 10-9 15-4Z`,
                      fill: `var(--learning-block-accent-surface)`,
                      stroke: n,
                      strokeLinejoin: `round`,
                      strokeWidth: `2.5`,
                    }),
                    (0, B.jsx)(`ellipse`, {
                      cx: `42`,
                      cy: `41`,
                      fill: r,
                      rx: `7`,
                      ry: `5`,
                      transform: `rotate(-20 42 41)`,
                    }),
                    (0, B.jsx)(`ellipse`, {
                      cx: `56`,
                      cy: `48`,
                      fill: r,
                      rx: `8`,
                      ry: `5`,
                      transform: `rotate(24 56 48)`,
                    }),
                    (0, B.jsx)(`ellipse`, {
                      cx: `48`,
                      cy: `56`,
                      fill: i,
                      rx: `5`,
                      ry: `3.5`,
                    }),
                  ],
                })
              : e === 3
                ? (0, B.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    viewBox: `0 0 100 90`,
                    children: [
                      [36, 31, 13],
                      [62, 28, 11],
                      [26, 58, 10],
                      [53, 57, 15],
                      [77, 55, 9],
                    ].map(([e, t, a], o) =>
                      (0, B.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, B.jsx)(`circle`, {
                              cx: e,
                              cy: t,
                              fill: `var(--learning-block-accent-surface)`,
                              r: a,
                              stroke: n,
                              strokeWidth: `2.5`,
                            }),
                            (0, B.jsx)(`ellipse`, {
                              cx: e + (o % 2 == 0 ? -1 : 1),
                              cy: t,
                              fill: o % 2 == 0 ? r : i,
                              rx: Math.max(3, a * 0.42),
                              ry: Math.max(2.5, a * 0.3),
                            }),
                          ],
                        },
                        o,
                      ),
                    ),
                  })
                : (0, B.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    viewBox: `0 0 100 90`,
                    children: [
                      (0, B.jsx)(`path`, {
                        d: `M17 47c0-18 14-32 35-32 20 0 33 12 33 28 0 17-10 31-30 33-19 2-38-9-38-29Z`,
                        fill: `var(--learning-block-accent-surface)`,
                        stroke: a,
                        strokeWidth: `2.5`,
                      }),
                      (0, B.jsx)(`path`, {
                        d: `M27 28c5-7 12-11 21-12M21 54c2 10 11 17 22 20M74 28c7 6 10 14 8 24`,
                        fill: `none`,
                        stroke: a,
                        strokeLinecap: `round`,
                        strokeWidth: `2`,
                      }),
                      [
                        [40, 43, 9],
                        [59, 37, 8],
                        [56, 59, 10],
                      ].map(([e, t, a], o) =>
                        (0, B.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, B.jsx)(`circle`, {
                                cx: e,
                                cy: t,
                                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                r: a,
                                stroke: n,
                                strokeWidth: `2`,
                              }),
                              (0, B.jsx)(`ellipse`, {
                                cx: e,
                                cy: t,
                                fill: o === 1 ? i : r,
                                rx: a * 0.42,
                                ry: a * 0.28,
                              }),
                            ],
                          },
                          o,
                        ),
                      ),
                    ],
                  });
      }),
      (q = ({ signal: e }) =>
        e === `intrinsic`
          ? (0, B.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-5 w-5 shrink-0`,
              viewBox: `0 0 24 24`,
              children: [
                (0, B.jsx)(`circle`, {
                  cx: `12`,
                  cy: `12`,
                  fill: `none`,
                  r: `9`,
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeWidth: `1.8`,
                }),
                (0, B.jsx)(`path`, {
                  d: `m8 8 3 3-2 2 4 4m3-9-3 3 2 2-4 4`,
                  fill: `none`,
                  stroke: `var(--learning-block-accent)`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.6`,
                }),
              ],
            })
          : (0, B.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-5 w-5 shrink-0`,
              viewBox: `0 0 24 24`,
              children: [
                (0, B.jsx)(`circle`, {
                  cx: `5`,
                  cy: `12`,
                  fill: `var(--learning-block-accent)`,
                  r: `2.7`,
                }),
                (0, B.jsx)(`path`, {
                  d: `M8 12h4m0-6v12m0-6h3m0-4c2 0 3 2 3 4s-1 4-3 4`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.8`,
                }),
              ],
            })),
      (J = ({ direction: e = `right` }) => {
        let t = e === `down`,
          n = t
            ? { x: 12, y: 2 }
            : e === `left`
              ? { x: 22, y: 10 }
              : { x: 2, y: 10 },
          r = t
            ? { x: 12, y: 18 }
            : e === `left`
              ? { x: 2, y: 10 }
              : { x: 22, y: 10 };
        return (0, B.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: R.sequenceArrow,
          viewBox: `0 0 24 20`,
          children: (0, B.jsx)(_, {
            anchor: n,
            color: `var(--text-tertiary)`,
            size: 5,
            strokeWidth: 1.6,
            toward: r,
          }),
        });
      }),
      (Y = ({ active: e, completed: t, label: n, stage: r }) =>
        (0, B.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col items-center gap-1.5`,
          children: [
            (0, B.jsx)(`div`, {
              className: R.stageArt,
              style: { opacity: e ? 1 : t ? 0.84 : 0.62 },
              children: (0, B.jsx)(K, { stage: r, illustrated: !0 }),
            }),
            (0, B.jsx)(`span`, {
              className: e
                ? `text-center text-xs font-semibold`
                : `text-center text-xs`,
              style: {
                color: e
                  ? `var(--learning-block-accent)`
                  : `var(--text-secondary)`,
              },
              children: n,
            }),
            (0, B.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-1.5 w-1.5 rounded-full`,
              style: {
                background: e ? `var(--learning-block-accent)` : `transparent`,
              },
            }),
          ],
        })),
      (X = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { signal: a, stageIndex: o } = H(e),
          s = U(i),
          c = W(i),
          l = n === `thumbnail`,
          u = i.formatMessage({
            id: `learningBlocks.apoptosis.visual.effector`,
            defaultMessage: `Effector caspases`,
          }),
          d = i.formatMessage(
            {
              id: `learningBlocks.apoptosis.visual.aria`,
              defaultMessage: `Apoptosis sequence. {signal} activates effector caspases. Current stage: {stage}. The cell and its fragments remain membrane-bound through clearance.`,
            },
            { signal: G(i, a), stage: s[o] },
          );
        return l
          ? (0, B.jsx)(`div`, {
              "aria-label": d,
              className: `flex h-20 w-full items-center justify-center`,
              role: `img`,
              children: (0, B.jsx)(`div`, {
                className: `h-20 w-20`,
                children: (0, B.jsx)(K, { stage: o }),
              }),
            })
          : (0, B.jsxs)(`div`, {
              "aria-label": d,
              className: [
                R.visualization,
                `text-token-text-primary mx-auto flex w-full min-w-0 flex-col items-center justify-center gap-2 px-3 pb-3 sm:px-4`,
              ].join(` `),
              "data-learning-block-wide-width": `full`,
              role: `img`,
              children: [
                (0, B.jsxs)(`div`, {
                  className: `flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold`,
                  children: [
                    (0, B.jsxs)(`span`, {
                      className: `text-token-text-secondary flex items-center gap-1.5`,
                      children: [(0, B.jsx)(q, { signal: a }), G(i, a)],
                    }),
                    (0, B.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `text-token-text-tertiary`,
                      children: `→`,
                    }),
                    (0, B.jsx)(`span`, {
                      style: { color: `var(--learning-block-accent)` },
                      children: u,
                    }),
                    (0, B.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `text-token-text-tertiary`,
                      children: `→`,
                    }),
                    (0, B.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: (0, B.jsx)(t, {
                        id: `learningBlocks.apoptosis.visual.execution`,
                        defaultMessage: `orderly execution`,
                      }),
                    }),
                  ],
                }),
                (0, B.jsx)(`div`, {
                  className: R.wideSequence,
                  children: c.map((e, t) =>
                    (0, B.jsxs)(
                      `div`,
                      {
                        className: `contents`,
                        children: [
                          (0, B.jsx)(Y, {
                            active: t === o,
                            completed: t < o,
                            label: e,
                            stage: t,
                          }),
                          t < s.length - 1 ? (0, B.jsx)(J, {}) : null,
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, B.jsxs)(`div`, {
                  className: R.compactSequence,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: R.compactRow,
                      children: [0, 1, 2].map((e) =>
                        (0, B.jsxs)(
                          `div`,
                          {
                            className: `contents`,
                            children: [
                              (0, B.jsx)(Y, {
                                active: e === o,
                                completed: e < o,
                                label: c[e],
                                stage: e,
                              }),
                              e < 2 ? (0, B.jsx)(J, {}) : null,
                            ],
                          },
                          c[e],
                        ),
                      ),
                    }),
                    (0, B.jsx)(`div`, {
                      className: R.compactTurn,
                      children: (0, B.jsx)(J, { direction: `down` }),
                    }),
                    (0, B.jsxs)(`div`, {
                      className: R.compactLastRow,
                      children: [
                        (0, B.jsx)(Y, {
                          active: o === 4,
                          completed: 4 < o,
                          label: c[4],
                          stage: 4,
                        }),
                        (0, B.jsx)(J, { direction: `left` }),
                        (0, B.jsx)(Y, {
                          active: o === 3,
                          completed: 3 < o,
                          label: c[3],
                          stage: 3,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (Z = ({ values: e, setValues: n }) => {
        let i = r(),
          { signal: a, stageIndex: o } = H(e),
          c = U(i),
          l = u(
            V.map((e, t) => ({
              ...e,
              label:
                t === 0
                  ? i.formatMessage({
                      id: `learningBlocks.apoptosis.controls.intrinsic`,
                      defaultMessage: `Intrinsic`,
                    })
                  : i.formatMessage({
                      id: `learningBlocks.apoptosis.controls.extrinsic`,
                      defaultMessage: `Extrinsic`,
                    }),
            })),
          );
        return (0, B.jsx)(s, {
          screenReaderContent: (0, B.jsx)(t, {
            id: `learningBlocks.apoptosis.controls.description`,
            defaultMessage: `Choose an initiating signal, then move the stage slider to follow the ordered sequence of apoptosis.`,
          }),
          children: (0, B.jsx)(p, {
            inputs: [
              d(`initiating_signal`, { min: 0, max: 1, step: 1 }, e, n, {
                ariaLabel: i.formatMessage({
                  id: `learningBlocks.apoptosis.controls.signal`,
                  defaultMessage: `Initiating signal`,
                }),
                mapValue: (e) => (e === 1 ? `extrinsic` : `intrinsic`),
                options: l,
                value: +(a === `extrinsic`),
                variable: ``,
              }),
              d(`stageIndex`, { min: 0, max: 4, step: 1 }, e, n, {
                ariaLabel: i.formatMessage({
                  id: `learningBlocks.apoptosis.controls.stage`,
                  defaultMessage: `Apoptosis stage`,
                }),
                ariaValueText: c[o],
                sliderStyle: `stepped`,
                value: o,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = r(),
          { signal: n, stageIndex: i } = H(e),
          a = U(t),
          s = G(t, n),
          l = [
            t.formatMessage(
              {
                id: `learningBlocks.apoptosis.caption.intact`,
                defaultMessage: `{signal} starts the shared caspase sequence; the membrane is intact.`,
              },
              { signal: s },
            ),
            t.formatMessage({
              id: `learningBlocks.apoptosis.caption.shrinkage`,
              defaultMessage: `The cell shrinks while its chromatin condenses.`,
            }),
            t.formatMessage({
              id: `learningBlocks.apoptosis.caption.blebbing`,
              defaultMessage: `Blebs form and the nucleus fragments; contents stay contained.`,
            }),
            t.formatMessage({
              id: `learningBlocks.apoptosis.caption.bodies`,
              defaultMessage: `Membrane-bound apoptotic bodies package the fragments.`,
            }),
            t.formatMessage({
              id: `learningBlocks.apoptosis.caption.clearance`,
              defaultMessage: `A phagocyte engulfs the bodies, limiting leakage.`,
            }),
          ];
        return (0, B.jsxs)(c, {
          children: [
            (0, B.jsx)(o, { content: a[i], variant: `title` }),
            (0, B.jsx)(o, { content: l[i] }),
          ],
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-52e88679ea76.js.map
