import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { n as m, t as h } from "./learning-block-katex-c3eca68090f3.js";
import { o as g, r as _ } from "./input-selector-0899bf1ff342.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import { i as b, r as x } from "./learning-block-stroke-9948196f3e51.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((S = [`primary`, `secondary`, `tertiary`]),
      (C = [`controlled-anhydrous`, `strong-aqueous`]),
      (w = (e) => ({
        alcohol_class: S.includes(e.alcohol_class)
          ? e.alcohol_class
          : `primary`,
        oxidation_conditions: C.includes(e.oxidation_conditions)
          ? e.oxidation_conditions
          : `controlled-anhydrous`,
      })),
      (T = (e) => {
        let t = w(e);
        return t.alcohol_class === `secondary`
          ? `ketone`
          : t.alcohol_class === `tertiary`
            ? `no-reaction`
            : t.oxidation_conditions === `strong-aqueous`
              ? `carboxylic-acid`
              : `aldehyde`;
      }),
      (E = (e) => (e === `primary` ? 2 : +(e === `secondary`))));
  }))();
}
var O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((O = `_reactionRow_1hxsc_1`),
      (k = `_reactionScheme_1hxsc_6`),
      (A = `_shortReactionScheme_1hxsc_17`),
      (j = `_compactStage_1hxsc_25`),
      (M = `_primaryWide_1hxsc_33`),
      (N = `_primaryCompact_1hxsc_37`),
      (P = `_compactFormula_1hxsc_43`),
      (F = `_wideFormula_1hxsc_47`),
      (I = {
        reactionRow: O,
        reactionScheme: k,
        shortReactionScheme: A,
        compactStage: j,
        primaryWide: M,
        primaryCompact: N,
        compactFormula: P,
        wideFormula: F,
      }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (l(),
      o(),
      i(),
      u(),
      g(),
      v(),
      m(),
      b(),
      D(),
      L(),
      (R = s()),
      (z = t({
        primary: {
          id: `learningBlock.alcoholOxidation.primary`,
          defaultMessage: `Primary`,
        },
        secondary: {
          id: `learningBlock.alcoholOxidation.secondary`,
          defaultMessage: `Secondary`,
        },
        tertiary: {
          id: `learningBlock.alcoholOxidation.tertiary`,
          defaultMessage: `Tertiary`,
        },
        alcoholClass: {
          id: `learningBlock.alcoholOxidation.alcoholClass`,
          defaultMessage: `Alcohol class`,
        },
        conditions: {
          id: `learningBlock.alcoholOxidation.conditions`,
          defaultMessage: `Oxidation`,
        },
        controlled: {
          id: `learningBlock.alcoholOxidation.controlled`,
          defaultMessage: `Anhydrous`,
        },
        strong: {
          id: `learningBlock.alcoholOxidation.strong`,
          defaultMessage: `Aqueous`,
        },
        aldehyde: {
          id: `learningBlock.alcoholOxidation.aldehyde`,
          defaultMessage: `Aldehyde`,
        },
        acid: {
          id: `learningBlock.alcoholOxidation.acid`,
          defaultMessage: `Carboxylic acid`,
        },
        ketone: {
          id: `learningBlock.alcoholOxidation.ketone`,
          defaultMessage: `Ketone`,
        },
        noReaction: {
          id: `learningBlock.alcoholOxidation.noReaction`,
          defaultMessage: `No reaction`,
        },
        carbonHydrogens: {
          id: `learningBlock.alcoholOxidation.carbonHydrogens`,
          defaultMessage: `{count, plural, =0 {no C–H} one {# C–H} other {# C–H}}`,
        },
        aldehydeTakeaway: {
          id: `learningBlock.alcoholOxidation.aldehydeTakeaway`,
          defaultMessage: `Primary: 2 C–H; anhydrous oxidation stops at the aldehyde`,
        },
        acidTakeaway: {
          id: `learningBlock.alcoholOxidation.acidTakeaway`,
          defaultMessage: `Primary: 2 C–H; aqueous oxidation continues to carboxylic acid`,
        },
        ketoneTakeaway: {
          id: `learningBlock.alcoholOxidation.ketoneTakeaway`,
          defaultMessage: `Secondary: 1 C–H; either condition forms a ketone`,
        },
        noReactionTakeaway: {
          id: `learningBlock.alcoholOxidation.noReactionTakeaway`,
          defaultMessage: `Tertiary: no C–H; no ordinary oxidation`,
        },
        aria: {
          id: `learningBlock.alcoholOxidation.aria`,
          defaultMessage: `Alcohol oxidation scheme with {alcoholClass} selected under {conditions}. The alcohol-bearing carbon has {hydrogens}. Endpoint: {outcome}.`,
        },
      })),
      (B = (e) =>
        e === `primary`
          ? z.primary
          : e === `secondary`
            ? z.secondary
            : z.tertiary),
      (V = (e) =>
        e === `aldehyde`
          ? z.aldehyde
          : e === `carboxylic-acid`
            ? z.acid
            : e === `ketone`
              ? z.ketone
              : z.noReaction),
      (H = (e) =>
        e === `aldehyde`
          ? z.aldehydeTakeaway
          : e === `carboxylic-acid`
            ? z.acidTakeaway
            : e === `ketone`
              ? z.ketoneTakeaway
              : z.noReactionTakeaway),
      (U = ({ latex: e, active: t }) =>
        (0, R.jsxs)(`span`, {
          className: n(
            `inline-flex min-h-6 min-w-0 items-center justify-center whitespace-nowrap`,
            t ? `text-token-text-primary` : `text-token-text-secondary`,
          ),
          children: [
            (0, R.jsx)(h, {
              latex: e,
              className: n(I.compactFormula, `text-xs font-semibold`),
            }),
            (0, R.jsx)(h, { latex: e, className: n(I.wideFormula, `text-lg`) }),
          ],
        })),
      (W = ({ active: e }) =>
        (0, R.jsxs)(`span`, {
          className: `flex min-h-6 min-w-0 flex-col items-center justify-end gap-0.5`,
          children: [
            (0, R.jsx)(`span`, {
              "aria-hidden": `true`,
              className: n(
                `text-xs font-semibold`,
                e
                  ? `text-[var(--learning-block-accent)]`
                  : `text-token-text-tertiary`,
              ),
              children: `[O]`,
            }),
            (0, R.jsx)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 28 8`,
              className: `h-2 w-7`,
              children: (0, R.jsx)(x, {
                from: { x: 1, y: 4 },
                to: { x: 27, y: 4 },
                variant: `roundedArrowAccent`,
                color: e
                  ? `var(--learning-block-accent)`
                  : `var(--text-tertiary)`,
                strokeWidth: 1.5,
                arrowHeadLength: 5,
                arrowHeadHalfWidth: 3,
              }),
            }),
          ],
        })),
      (G = ({ label: e, endpoint: t }) =>
        (0, R.jsx)(`span`, {
          className: n(
            `min-w-0 text-center text-xs font-semibold leading-tight`,
            t ? `text-token-text-primary` : `text-token-text-tertiary`,
          ),
          children: e,
        })),
      (K = ({ latex: e, active: t, endpoint: n, label: r }) =>
        (0, R.jsxs)(`span`, {
          className: `flex min-w-0 flex-col items-center gap-0.5`,
          children: [
            (0, R.jsx)(U, { latex: e, active: t }),
            (0, R.jsx)(G, { label: r, endpoint: n }),
          ],
        })),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = w(e),
          o = T(i),
          s = t === `thumbnail`,
          c = r.formatMessage(B(i.alcohol_class)),
          l = r.formatMessage(
            i.oxidation_conditions === `strong-aqueous`
              ? z.strong
              : z.controlled,
          ),
          u = r.formatMessage(z.aria, {
            alcoholClass: c,
            conditions: l,
            hydrogens: r.formatMessage(z.carbonHydrogens, {
              count: E(i.alcohol_class),
            }),
            outcome: r.formatMessage(V(o)),
          });
        if (s) {
          let e =
            i.alcohol_class === `primary`
              ? 1
              : i.alcohol_class === `secondary`
                ? 2
                : 3;
          return (0, R.jsx)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `flex h-full w-full items-center justify-center p-2`,
            children: (0, R.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 80 64`,
              className: `h-full w-full`,
              children: [
                (0, R.jsx)(x, {
                  from: { x: 18, y: 26 },
                  to: { x: 18, y: 11 },
                  variant: `solidAccent`,
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 2,
                }),
                (0, R.jsx)(x, {
                  from: { x: 12, y: 34 },
                  to: { x: 4, y: 42 },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 2,
                }),
                e >= 2
                  ? (0, R.jsx)(x, {
                      from: { x: 18, y: 38 },
                      to: { x: 18, y: 52 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 2,
                    })
                  : null,
                e === 3
                  ? (0, R.jsx)(x, {
                      from: { x: 24, y: 34 },
                      to: { x: 30, y: 42 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 2,
                    })
                  : null,
                (0, R.jsx)(`circle`, {
                  cx: 18,
                  cy: 32,
                  r: 6,
                  fill: `var(--learning-block-visualization-surface,var(--bg-primary))`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: 2,
                }),
                (0, R.jsx)(x, {
                  from: { x: 32, y: 32 },
                  to: { x: 47, y: 32 },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 2,
                  arrowHeadLength: 5,
                  arrowHeadHalfWidth: 3,
                }),
                o === `no-reaction`
                  ? (0, R.jsxs)(R.Fragment, {
                      children: [
                        (0, R.jsx)(x, {
                          from: { x: 57, y: 23 },
                          to: { x: 72, y: 41 },
                          variant: `solidAccent`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 2,
                        }),
                        (0, R.jsx)(x, {
                          from: { x: 72, y: 23 },
                          to: { x: 57, y: 41 },
                          variant: `solidAccent`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 2,
                        }),
                      ],
                    })
                  : (0, R.jsxs)(R.Fragment, {
                      children: [
                        (0, R.jsx)(x, {
                          from: { x: 61, y: 25 },
                          to: { x: 61, y: 10 },
                          variant: `solidAccent`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 2,
                        }),
                        (0, R.jsx)(x, {
                          from: { x: 66, y: 25 },
                          to: { x: 66, y: 10 },
                          variant: `solidAccent`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 2,
                        }),
                        (0, R.jsx)(x, {
                          from: { x: 58, y: 36 },
                          to: { x: 53, y: 43 },
                          variant: `solidNeutral`,
                          color: `var(--text-secondary)`,
                          strokeWidth: 2,
                        }),
                        o === `ketone` || o === `carboxylic-acid`
                          ? (0, R.jsx)(x, {
                              from: { x: 68, y: 36 },
                              to: { x: 75, y: 43 },
                              variant:
                                o === `carboxylic-acid`
                                  ? `solidAccent`
                                  : `solidNeutral`,
                              color:
                                o === `carboxylic-acid`
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-secondary)`,
                              strokeWidth: 2,
                            })
                          : null,
                        (0, R.jsx)(`circle`, {
                          cx: 64,
                          cy: 32,
                          r: 6,
                          fill: `var(--learning-block-visualization-surface,var(--bg-primary))`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: 2,
                        }),
                      ],
                    }),
              ],
            }),
          });
        }
        return (0, R.jsx)(`div`, {
          role: `img`,
          "aria-label": u,
          "data-learning-block-wide-width": `44rem`,
          className: n(
            `min-w-0`,
            `text-token-text-primary flex h-full w-full flex-col justify-center gap-1.5 px-6 pb-6`,
          ),
          children: S.map((e) => {
            let t = e === i.alcohol_class,
              a =
                e === `primary` && i.oxidation_conditions === `strong-aqueous`;
            return (0, R.jsxs)(
              `div`,
              {
                className: n(
                  I.reactionRow,
                  `min-w-0 rounded-md px-2 py-1 transition-colors motion-reduce:transition-none`,
                  t && `bg-[var(--learning-block-accent-surface)]`,
                ),
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `flex min-w-0 items-baseline gap-2`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: n(
                          `text-xs font-semibold`,
                          t
                            ? `text-token-text-primary`
                            : `text-token-text-secondary`,
                        ),
                        children: r.formatMessage(B(e)),
                      }),
                      (0, R.jsx)(`span`, {
                        className: `text-token-text-tertiary text-xs`,
                        children: r.formatMessage(z.carbonHydrogens, {
                          count: E(e),
                        }),
                      }),
                    ],
                  }),
                  e === `primary`
                    ? (0, R.jsxs)(R.Fragment, {
                        children: [
                          (0, R.jsxs)(`span`, {
                            className: n(I.reactionScheme, I.primaryWide),
                            children: [
                              (0, R.jsx)(U, {
                                latex: `\\mathrm{R{-}CH_2OH}`,
                                active: t,
                              }),
                              (0, R.jsx)(W, { active: t }),
                              (0, R.jsx)(K, {
                                latex: `\\mathrm{R{-}CHO}`,
                                active: t,
                                endpoint: t && !a,
                                label: r.formatMessage(z.aldehyde),
                              }),
                              (0, R.jsx)(W, { active: t && a }),
                              (0, R.jsx)(K, {
                                latex: `\\mathrm{R{-}CO_2H}`,
                                active: t && a,
                                endpoint: t && a,
                                label: r.formatMessage(z.acid),
                              }),
                            ],
                          }),
                          (0, R.jsxs)(`span`, {
                            className: I.primaryCompact,
                            children: [
                              (0, R.jsxs)(`span`, {
                                className: I.compactStage,
                                children: [
                                  (0, R.jsx)(U, {
                                    latex: `\\mathrm{R{-}CH_2OH}`,
                                    active: t,
                                  }),
                                  (0, R.jsx)(W, { active: t }),
                                  (0, R.jsx)(K, {
                                    latex: `\\mathrm{R{-}CHO}`,
                                    active: t,
                                    endpoint: t && !a,
                                    label: r.formatMessage(z.aldehyde),
                                  }),
                                ],
                              }),
                              (0, R.jsxs)(`span`, {
                                className: I.compactStage,
                                children: [
                                  (0, R.jsx)(U, {
                                    latex: `\\mathrm{R{-}CHO}`,
                                    active: t && a,
                                  }),
                                  (0, R.jsx)(W, { active: t && a }),
                                  (0, R.jsx)(K, {
                                    latex: `\\mathrm{R{-}CO_2H}`,
                                    active: t && a,
                                    endpoint: t && a,
                                    label: r.formatMessage(z.acid),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : e === `secondary`
                      ? (0, R.jsxs)(`span`, {
                          className: I.shortReactionScheme,
                          children: [
                            (0, R.jsx)(U, {
                              latex: `\\mathrm{R_2CHOH}`,
                              active: t,
                            }),
                            (0, R.jsx)(W, { active: t }),
                            (0, R.jsx)(K, {
                              latex: `\\mathrm{R_2C{=}O}`,
                              active: t,
                              label: r.formatMessage(z.ketone),
                              endpoint: t,
                            }),
                          ],
                        })
                      : (0, R.jsxs)(`span`, {
                          className: I.shortReactionScheme,
                          children: [
                            (0, R.jsx)(U, {
                              latex: `\\mathrm{R_3COH}`,
                              active: t,
                            }),
                            (0, R.jsx)(W, { active: t }),
                            (0, R.jsx)(`span`, {
                              className: `flex min-h-6 min-w-0 items-center justify-center`,
                              children: (0, R.jsx)(G, {
                                label: r.formatMessage(z.noReaction),
                                endpoint: t,
                              }),
                            }),
                          ],
                        }),
                ],
              },
              e,
            );
          }),
        });
      }),
      (J = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = w(e),
          o = n.formatMessage(z.alcoholClass),
          s = n.formatMessage(z.conditions),
          l = _(S.map((e, t) => ({ value: t, label: n.formatMessage(B(e)) }))),
          u = _([
            { value: 0, label: n.formatMessage(z.controlled) },
            { value: 1, label: n.formatMessage(z.strong) },
          ]);
        return (0, R.jsx)(f, {
          screenReaderContent: (0, R.jsx)(r, {
            id: `learningBlock.alcoholOxidation.controlsDescription`,
            defaultMessage: `Select an alcohol class and oxidation condition to compare the highlighted pathway and its endpoint.`,
          }),
          children: (0, R.jsx)(y, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(i.alcohol_class),
                options: l,
                ariaLabel: o,
                ariaValueText: n.formatMessage(B(i.alcohol_class)),
                onChange: (e) => {
                  let n = S[e];
                  n &&
                    t(
                      { ...i, alcohol_class: n },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(i.oxidation_conditions),
                options: u,
                ariaLabel: s,
                ariaValueText: n.formatMessage(
                  i.oxidation_conditions === `strong-aqueous`
                    ? z.strong
                    : z.controlled,
                ),
                onChange: (e) => {
                  let n = C[e];
                  n &&
                    t(
                      { ...i, oxidation_conditions: n },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = T(e);
        return (0, R.jsx)(p, {
          children: (0, R.jsx)(d, { content: t.formatMessage(H(n)) }),
        });
      }));
  }))();
}
X();
export { Y as Caption, J as Controls, q as Visualization };
//# sourceMappingURL=visualization-c44c4851dfe9.js.map
