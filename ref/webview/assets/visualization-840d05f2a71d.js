import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = [`heat`, `extreme-ph`, `chemical-denaturant`]),
      (b = [`favorable`, `moderate`, `severe`]),
      (x = (e, t, n) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : n),
      (S = (e) => {
        let t = x(e.causeIndex, y.length - 1, 0),
          n = x(e.stressIndex, b.length - 1, 1);
        return {
          cause: y[t] ?? `heat`,
          causeIndex: t,
          stage: b[n] ?? `moderate`,
          stressIndex: n,
        };
      }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      h(),
      C(),
      (w = i()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = `M 52 186 C 35 158 60 116 92 120 C 116 82 163 106 162 139 C 193 156 173 205 140 193 C 118 223 69 212 81 180 C 90 155 126 150 136 180 C 139 195 119 203 111 187 C 102 167 130 125 149 148`),
      (j = `M 316 186 C 299 158 324 116 356 120 C 380 82 427 106 426 139 C 457 156 437 205 404 193 C 382 223 333 212 345 180 C 354 155 390 150 400 180 C 403 195 383 203 375 187 C 366 167 394 125 413 148`),
      (M = `M 298 176 C 303 101 319 215 329 172 C 341 125 327 91 352 115 C 382 145 348 214 379 198 C 410 181 387 91 416 128 C 445 166 413 222 446 197 C 474 176 444 117 467 163`),
      (N = `M 298 149 C 302 78 315 214 322 145 C 330 92 335 202 345 157 C 353 112 355 209 366 137 C 374 82 382 211 391 154 C 399 105 405 206 415 140 C 422 91 430 205 440 156 C 448 106 455 194 462 139 C 466 111 469 161 472 151`),
      (P = [
        [46.5, 164.9],
        [95.5, 115.1],
        [159, 123.9],
        [164, 190.7],
        [93.5, 208.5],
        [114.3, 159.7],
        [110.4, 169.3],
      ]),
      (F = P.map(([e, t]) => [e + 264, t])),
      (I = [
        [300.6, 155],
        [332.3, 155.5],
        [357.6, 122.2],
        [365.6, 195],
        [398, 146],
        [427.9, 156],
        [457.3, 179.1],
      ]),
      (L = [
        [301.2, 128.1],
        [324.3, 133.7],
        [351.1, 146.8],
        [374.9, 132.5],
        [398.6, 143.5],
        [424.3, 140],
        [457.5, 157.4],
      ]),
      (R = (e, t) => {
        switch (t) {
          case `heat`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.cause.heat`,
              defaultMessage: `Heat`,
            });
          case `extreme-ph`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.cause.extremePh`,
              defaultMessage: `Extreme pH`,
            });
          case `chemical-denaturant`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.cause.chemical`,
              defaultMessage: `Chemical denaturant`,
            });
        }
      }),
      (z = (e, t) => {
        switch (t) {
          case `favorable`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.stage.favorable`,
              defaultMessage: `Favorable conditions`,
            });
          case `moderate`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.stage.moderate`,
              defaultMessage: `Moderate stress`,
            });
          case `severe`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.stage.severe`,
              defaultMessage: `Severe stress`,
            });
        }
      }),
      (B = (e, t) => {
        switch (t) {
          case `heat`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.mechanism.heat`,
              defaultMessage: `Heat increases molecular motion and disrupts contacts.`,
            });
          case `extreme-ph`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.mechanism.ph`,
              defaultMessage: `Extreme pH changes side-chain charges and disrupts contacts.`,
            });
          case `chemical-denaturant`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.mechanism.chemical`,
              defaultMessage: `A chemical denaturant weakens stabilizing interactions.`,
            });
        }
      }),
      (V = (e, t, n) => {
        if (n === `favorable`)
          return e.formatMessage({
            id: `learningBlock.proteinDenaturation.caption.favorable`,
            defaultMessage: `Contacts keep the functional site intact.`,
          });
        if (n === `moderate`)
          switch (t) {
            case `heat`:
              return e.formatMessage({
                id: `learningBlock.proteinDenaturation.caption.moderateHeat`,
                defaultMessage: `Heat disrupts the functional site; refolding may be possible.`,
              });
            case `extreme-ph`:
              return e.formatMessage({
                id: `learningBlock.proteinDenaturation.caption.moderatePh`,
                defaultMessage: `Extreme pH changes charges and disrupts the site; refolding may be possible.`,
              });
            case `chemical-denaturant`:
              return e.formatMessage({
                id: `learningBlock.proteinDenaturation.caption.moderateChemical`,
                defaultMessage: `A denaturant weakens contacts and the site; refolding may be possible.`,
              });
          }
        switch (t) {
          case `heat`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.caption.severeHeat`,
              defaultMessage: `Heat exposes hydrophobic regions; unfolded chains can aggregate and lose activity.`,
            });
          case `extreme-ph`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.caption.severePh`,
              defaultMessage: `Extreme pH exposes hydrophobic regions; unfolded chains can aggregate and lose activity.`,
            });
          case `chemical-denaturant`:
            return e.formatMessage({
              id: `learningBlock.proteinDenaturation.caption.severeChemical`,
              defaultMessage: `A denaturant exposes hydrophobic regions; unfolded chains can aggregate and lose activity.`,
            });
        }
      }),
      (H = ({ points: e }) =>
        (0, w.jsx)(w.Fragment, {
          children: e.map(([e, t], n) =>
            n >= 5
              ? (0, w.jsx)(
                  `rect`,
                  {
                    x: e - 5,
                    y: t - 5,
                    width: `10`,
                    height: `10`,
                    rx: `1.5`,
                    fill: D,
                    stroke: k,
                    strokeWidth: `1.4`,
                    transform: `rotate(45 ${e} ${t})`,
                  },
                  `${e}-${t}`,
                )
              : (0, w.jsx)(
                  `circle`,
                  {
                    cx: e,
                    cy: t,
                    r: `4.5`,
                    fill: E,
                    stroke: k,
                    strokeWidth: `1.3`,
                  },
                  `${e}-${t}`,
                ),
          ),
        })),
      (U = ({ cause: e }) =>
        e === `heat`
          ? (0, w.jsx)(w.Fragment, {
              children: [238, 255, 272].map((e) =>
                (0, w.jsx)(
                  v,
                  {
                    path: `M ${e} 91 C ${e - 5} 86 ${e + 5} 81 ${e} 76 C ${e - 5} 71 ${e + 5} 66 ${e} 61`,
                    color: O,
                    strokeWidth: 2.5,
                  },
                  e,
                ),
              ),
            })
          : e === `extreme-ph`
            ? (0, w.jsxs)(w.Fragment, {
                children: [
                  (0, w.jsx)(`circle`, {
                    cx: `239`,
                    cy: `76`,
                    r: `11`,
                    fill: `var(--learning-block-accent-surface)`,
                  }),
                  (0, w.jsx)(g, {
                    from: { x: 234, y: 76 },
                    to: { x: 244, y: 76 },
                    color: O,
                    strokeWidth: 2,
                  }),
                  (0, w.jsx)(g, {
                    from: { x: 239, y: 71 },
                    to: { x: 239, y: 81 },
                    color: O,
                    strokeWidth: 2,
                  }),
                  (0, w.jsx)(`circle`, {
                    cx: `273`,
                    cy: `76`,
                    r: `11`,
                    fill: `var(--learning-block-accent-surface)`,
                  }),
                  (0, w.jsx)(g, {
                    from: { x: 268, y: 76 },
                    to: { x: 278, y: 76 },
                    color: O,
                    strokeWidth: 2,
                  }),
                ],
              })
            : (0, w.jsxs)(w.Fragment, {
                children: [
                  [
                    [238, 76],
                    [254, 67],
                    [270, 76],
                    [254, 85],
                  ].map(([e, t]) =>
                    (0, w.jsx)(
                      `circle`,
                      {
                        cx: e,
                        cy: t,
                        r: `5`,
                        fill: `var(--learning-block-accent-surface)`,
                        stroke: O,
                        strokeWidth: `1.8`,
                      },
                      `${e}-${t}`,
                    ),
                  ),
                  (0, w.jsx)(g, {
                    from: { x: 243, y: 73 },
                    to: { x: 249, y: 70 },
                    color: O,
                    strokeWidth: 1.5,
                  }),
                  (0, w.jsx)(g, {
                    from: { x: 259, y: 70 },
                    to: { x: 265, y: 73 },
                    color: O,
                    strokeWidth: 1.5,
                  }),
                  (0, w.jsx)(g, {
                    from: { x: 265, y: 79 },
                    to: { x: 259, y: 82 },
                    color: O,
                    strokeWidth: 1.5,
                  }),
                ],
              })),
      (W = ({ stage: e }) => {
        let t = e === `favorable`,
          n = e === `severe`;
        return (0, w.jsxs)(`svg`, {
          "aria-hidden": !0,
          viewBox: `0 0 128 104`,
          className: `block h-full w-full`,
          children: [
            (0, w.jsx)(v, {
              path: `M 15 71 C 5 55 18 36 33 40 C 45 28 54 43 46 51 C 58 59 49 76 37 68 C 29 81 14 72 25 60 C 33 51 39 65 30 65 C 22 64 37 43 43 53`,
              color: T,
              strokeWidth: 5.5,
            }),
            (0, w.jsx)(g, {
              from: { x: 20, y: 44 },
              to: { x: 33, y: 61 },
              color: E,
              variant: `guideDashed`,
              opacity: 0.9,
              strokeWidth: 1.6,
            }),
            (0, w.jsx)(`rect`, {
              x: `25`,
              y: `57`,
              width: `7`,
              height: `7`,
              rx: `1`,
              fill: D,
              stroke: k,
              transform: `rotate(45 28.5 60.5)`,
            }),
            (0, w.jsx)(g, {
              from: { x: 56, y: 50 },
              to: { x: 67, y: 50 },
              variant: `roundedArrowAccent`,
              color: t ? E : O,
              strokeWidth: 2,
              arrowHeadLength: 4,
              arrowHeadHalfWidth: 3,
            }),
            (0, w.jsx)(v, {
              path: t
                ? `M 77 71 C 67 55 80 36 95 40 C 107 28 116 43 108 51 C 120 59 111 76 99 68 C 91 81 76 72 87 60 C 95 51 101 65 92 65 C 84 64 99 43 105 53`
                : n
                  ? `M 70 52 C 73 28 77 77 82 52 C 86 31 91 73 96 52 C 100 31 105 73 110 52 C 114 35 116 65 118 53`
                  : `M 69 67 C 74 37 81 75 87 51 C 93 31 97 75 104 64 C 110 54 111 40 118 58`,
              color: T,
              strokeWidth: 5.5,
            }),
            t
              ? (0, w.jsx)(g, {
                  from: { x: 82, y: 44 },
                  to: { x: 95, y: 61 },
                  color: E,
                  variant: `guideDashed`,
                  opacity: 0.9,
                  strokeWidth: 1.6,
                })
              : null,
            n
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(v, {
                      path: `M 89 77 C 95 67 100 88 106 76 C 111 68 116 84 122 76`,
                      color: T,
                      opacity: 0.55,
                      strokeWidth: 4,
                    }),
                    (0, w.jsx)(g, {
                      from: { x: 103, y: 58 },
                      to: { x: 106, y: 72 },
                      color: D,
                      variant: `guideDashed`,
                      opacity: 0.9,
                      strokeWidth: 1.6,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (G = ({ presentationMode: e, values: n }) => {
        "use forget";
        let i = r(),
          { cause: a, stage: o } = S(n),
          s = o === `favorable`,
          c = o === `moderate`,
          l = o === `severe`,
          u = s ? j : c ? M : N,
          d = s ? F : c ? I : L,
          f = s
            ? i.formatMessage({
                id: `learningBlock.proteinDenaturation.aria.favorable`,
                defaultMessage: `The fold and functional site are intact.`,
              })
            : c
              ? i.formatMessage({
                  id: `learningBlock.proteinDenaturation.aria.moderate`,
                  defaultMessage: `Contacts and the functional site are disrupted; refolding may be possible.`,
                })
              : i.formatMessage({
                  id: `learningBlock.proteinDenaturation.aria.severe`,
                  defaultMessage: `Hydrophobic regions are exposed and can bind a nearby unfolded chain, so aggregation may prevent refolding.`,
                }),
          p = i.formatMessage(
            {
              id: `learningBlock.proteinDenaturation.visualizationAria`,
              defaultMessage: `A folded native protein is compared with the same continuous amino-acid chain. {mechanism} {outcome}`,
            },
            { mechanism: B(i, a), outcome: f },
          );
        return e === `thumbnail`
          ? (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": p,
              className: `h-full w-full`,
              children: (0, w.jsx)(W, { stage: o }),
            })
          : (0, w.jsxs)(`div`, {
              role: `img`,
              "aria-label": p,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] flex-col px-6 pb-5`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `grid min-w-0 grid-cols-2 gap-5`,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, w.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: (0, w.jsx)(t, {
                            id: `learningBlock.proteinDenaturation.label.native`,
                            defaultMessage: `Native fold`,
                          }),
                        }),
                        (0, w.jsx)(`div`, {
                          className: `text-token-text-tertiary text-xs`,
                          children: (0, w.jsx)(t, {
                            id: `learningBlock.proteinDenaturation.label.contacts`,
                            defaultMessage: `contacts + functional site`,
                          }),
                        }),
                      ],
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `min-w-0 text-right`,
                      children: [
                        (0, w.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: s
                            ? (0, w.jsx)(t, {
                                id: `learningBlock.proteinDenaturation.label.foldMaintained`,
                                defaultMessage: `Fold maintained`,
                              })
                            : c
                              ? (0, w.jsx)(t, {
                                  id: `learningBlock.proteinDenaturation.label.unfolding`,
                                  defaultMessage: `Unfolding`,
                                })
                              : (0, w.jsx)(t, {
                                  id: `learningBlock.proteinDenaturation.label.denatured`,
                                  defaultMessage: `Denatured`,
                                }),
                        }),
                        (0, w.jsx)(`div`, {
                          className: `text-token-text-tertiary text-xs`,
                          children: l
                            ? (0, w.jsx)(t, {
                                id: `learningBlock.proteinDenaturation.label.hydrophobic`,
                                defaultMessage: `exposed core + aggregation`,
                              })
                            : c
                              ? (0, w.jsx)(t, {
                                  id: `learningBlock.proteinDenaturation.label.contactsDisrupted`,
                                  defaultMessage: `contacts + site disrupted`,
                                })
                              : (0, w.jsx)(t, {
                                  id: `learningBlock.proteinDenaturation.label.siteIntact`,
                                  defaultMessage: `contacts + site intact`,
                                }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, w.jsx)(`div`, {
                  className: `text-token-text-secondary min-h-5 text-center text-xs font-semibold`,
                  children: R(i, a),
                }),
                (0, w.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  viewBox: `0 45 500 183`,
                  className: `block h-auto max-h-[220px] w-full`,
                  children: [
                    (0, w.jsx)(v, { path: A, color: T, strokeWidth: 8 }),
                    (0, w.jsx)(H, { points: P }),
                    (0, w.jsx)(g, {
                      from: { x: 96, y: 119 },
                      to: { x: 115, y: 156 },
                      variant: `guideDashed`,
                      color: E,
                      opacity: 0.85,
                      strokeWidth: 2,
                    }),
                    (0, w.jsx)(g, {
                      from: { x: 155, y: 127 },
                      to: { x: 111, y: 168 },
                      variant: `guideDashed`,
                      color: E,
                      opacity: 0.85,
                      strokeWidth: 2,
                    }),
                    (0, w.jsx)(v, {
                      path: `M 147 145 Q 162 151 163 168 Q 159 180 148 184`,
                      color: O,
                      strokeWidth: 3,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: `173`,
                      cy: `165`,
                      r: `6`,
                      fill: O,
                      opacity: `0.9`,
                    }),
                    (0, w.jsx)(U, { cause: a }),
                    (0, w.jsx)(g, {
                      from: { x: 209, y: 124 },
                      to: { x: 284, y: 124 },
                      variant: `roundedArrowAccent`,
                      color: s ? E : O,
                      strokeWidth: 2.5,
                      arrowHeadLength: 7,
                      arrowHeadHalfWidth: 5,
                    }),
                    c
                      ? (0, w.jsx)(g, {
                          from: { x: 282, y: 144 },
                          to: { x: 210, y: 144 },
                          variant: `roundedArrowAccent`,
                          color: E,
                          dashArray: `4 4`,
                          strokeWidth: 1.8,
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 4,
                        })
                      : null,
                    (0, w.jsx)(v, { path: u, color: T, strokeWidth: 8 }),
                    (0, w.jsx)(H, { points: d }),
                    s
                      ? (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsx)(g, {
                              from: { x: 360, y: 119 },
                              to: { x: 379, y: 156 },
                              variant: `guideDashed`,
                              color: E,
                              opacity: 0.85,
                              strokeWidth: 2,
                            }),
                            (0, w.jsx)(g, {
                              from: { x: 419, y: 127 },
                              to: { x: 375, y: 168 },
                              variant: `guideDashed`,
                              color: E,
                              opacity: 0.85,
                              strokeWidth: 2,
                            }),
                            (0, w.jsx)(v, {
                              path: `M 411 145 Q 426 151 427 168 Q 423 180 412 184`,
                              color: O,
                              strokeWidth: 3,
                            }),
                            (0, w.jsx)(`circle`, {
                              cx: `437`,
                              cy: `165`,
                              r: `6`,
                              fill: O,
                              opacity: `0.9`,
                            }),
                          ],
                        })
                      : (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsx)(g, {
                              from: { x: 352, y: 138 },
                              to: { x: 365, y: 146 },
                              variant: `guideDashed`,
                              color: E,
                              opacity: 0.8,
                              strokeWidth: 2,
                            }),
                            (0, w.jsx)(g, {
                              from: { x: 375, y: 153 },
                              to: { x: 389, y: 161 },
                              variant: `guideDashed`,
                              color: E,
                              opacity: 0.8,
                              strokeWidth: 2,
                            }),
                            (0, w.jsx)(v, {
                              path: `M 435 108 Q 442 113 441 120 M 450 133 Q 456 139 452 146`,
                              color: O,
                              strokeWidth: 2.8,
                            }),
                            (0, w.jsx)(`circle`, {
                              cx: `470`,
                              cy: `112`,
                              r: `5.5`,
                              fill: O,
                              opacity: `0.82`,
                            }),
                          ],
                        }),
                    l
                      ? (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsx)(v, {
                              path: `M 379 203 C 389 186 401 218 413 200 C 424 184 437 218 448 199 C 458 185 473 215 482 199`,
                              color: T,
                              opacity: 0.58,
                              strokeWidth: 6,
                            }),
                            (0, w.jsx)(`rect`, {
                              x: `410`,
                              y: `194`,
                              width: `10`,
                              height: `10`,
                              rx: `1.5`,
                              fill: D,
                              stroke: k,
                              strokeWidth: `1.4`,
                              transform: `rotate(45 415 199)`,
                            }),
                            (0, w.jsx)(`rect`, {
                              x: `445`,
                              y: `192`,
                              width: `10`,
                              height: `10`,
                              rx: `1.5`,
                              fill: D,
                              stroke: k,
                              strokeWidth: `1.4`,
                              transform: `rotate(45 450 197)`,
                            }),
                            (0, w.jsx)(g, {
                              from: { x: 424, y: 140 },
                              to: { x: 415, y: 195 },
                              variant: `guideDashed`,
                              color: D,
                              opacity: 0.95,
                              strokeWidth: 2.4,
                            }),
                            (0, w.jsx)(g, {
                              from: { x: 458, y: 157 },
                              to: { x: 450, y: 193 },
                              variant: `guideDashed`,
                              color: D,
                              opacity: 0.95,
                              strokeWidth: 2.4,
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                (0, w.jsx)(`div`, {
                  className: `text-token-text-tertiary text-center text-xs`,
                  children: (0, w.jsx)(t, {
                    id: `learningBlock.proteinDenaturation.label.sameChain`,
                    defaultMessage: `same continuous chain (N → C)`,
                  }),
                }),
              ],
            });
      }),
      (K = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = S(n),
          s = f([
            { value: 0, label: R(i, `heat`) },
            { value: 1, label: R(i, `extreme-ph`) },
            { value: 2, label: R(i, `chemical-denaturant`) },
          ]);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.proteinDenaturation.controlsDescription`,
            defaultMessage: `Select an environmental stress, then move through favorable, moderate, and severe conditions.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.proteinDenaturation.control.cause`,
                  defaultMessage: `Environmental stress`,
                }),
                min: 0,
                max: 2,
                step: 1,
                value: o.causeIndex,
                options: s,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, causeIndex: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.proteinDenaturation.control.stage`,
                  defaultMessage: `Stress level`,
                }),
                ariaValueText: z(i, o.stage),
                min: 0,
                max: 2,
                step: 1,
                value: o.stressIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, stressIndex: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e);
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(c, { content: z(t, n.stage), variant: `title` }),
            (0, w.jsx)(c, { content: V(t, n.cause, n.stage) }),
          ],
        });
      }));
  }))();
}
J();
export {
  q as ProteinDenaturationCaption,
  K as ProteinDenaturationControls,
  G as ProteinDenaturationVisualization,
};
//# sourceMappingURL=visualization-840d05f2a71d.js.map
