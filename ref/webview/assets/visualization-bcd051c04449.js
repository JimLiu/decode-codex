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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  i as v,
  n as y,
  r as b,
  t as x,
} from "./model-53fab9bbba36.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      b(),
      (S = i()),
      (C = t({
        example: {
          id: `learningBlock.hydrocarbonStructures.example`,
          defaultMessage: `Example`,
        },
        representation: {
          id: `learningBlock.hydrocarbonStructures.representation`,
          defaultMessage: `View`,
        },
        displayed: {
          id: `learningBlock.hydrocarbonStructures.displayed`,
          defaultMessage: `Displayed`,
        },
        displayedCompact: {
          id: `learningBlock.hydrocarbonStructures.displayedCompact`,
          defaultMessage: `Full`,
        },
        condensed: {
          id: `learningBlock.hydrocarbonStructures.condensed`,
          defaultMessage: `Condensed`,
        },
        skeletal: {
          id: `learningBlock.hydrocarbonStructures.skeletal`,
          defaultMessage: `Skeletal`,
        },
        ethane: {
          id: `learningBlock.hydrocarbonStructures.ethane`,
          defaultMessage: `Ethane`,
        },
        ethene: {
          id: `learningBlock.hydrocarbonStructures.ethene`,
          defaultMessage: `Ethene`,
        },
        ethyne: {
          id: `learningBlock.hydrocarbonStructures.ethyne`,
          defaultMessage: `Ethyne`,
        },
        butane: {
          id: `learningBlock.hydrocarbonStructures.butane`,
          defaultMessage: `Butane`,
        },
        methylpropane: {
          id: `learningBlock.hydrocarbonStructures.methylpropane`,
          defaultMessage: `2-methylpropane`,
        },
        alkane: {
          id: `learningBlock.hydrocarbonStructures.alkane`,
          defaultMessage: `Alkane · saturated`,
        },
        alkene: {
          id: `learningBlock.hydrocarbonStructures.alkene`,
          defaultMessage: `Alkene · unsaturated`,
        },
        alkyne: {
          id: `learningBlock.hydrocarbonStructures.alkyne`,
          defaultMessage: `Alkyne · unsaturated`,
        },
        single: {
          id: `learningBlock.hydrocarbonStructures.single`,
          defaultMessage: `single`,
        },
        double: {
          id: `learningBlock.hydrocarbonStructures.double`,
          defaultMessage: `double`,
        },
        triple: {
          id: `learningBlock.hydrocarbonStructures.triple`,
          defaultMessage: `triple`,
        },
        unbranched: {
          id: `learningBlock.hydrocarbonStructures.unbranched`,
          defaultMessage: `unbranched`,
        },
        branched: {
          id: `learningBlock.hydrocarbonStructures.branched`,
          defaultMessage: `branched`,
        },
        bondSeries: {
          id: `learningBlock.hydrocarbonStructures.bondSeries`,
          defaultMessage: `Same C₂ skeleton · 2 fewer H at each step`,
        },
        isomerSeries: {
          id: `learningBlock.hydrocarbonStructures.isomerSeries`,
          defaultMessage: `C₄H₁₀ isomers · different carbon skeletons`,
        },
        captionDisplayed: {
          id: `learningBlock.hydrocarbonStructures.captionDisplayed`,
          defaultMessage: `{name}: {bond} C–C · {hydrogens} H · each C has four bonds`,
        },
        captionCondensed: {
          id: `learningBlock.hydrocarbonStructures.captionCondensed`,
          defaultMessage: `{name}: {hydrogens} H · connectivity unchanged`,
        },
        captionSkeletal: {
          id: `learningBlock.hydrocarbonStructures.captionSkeletal`,
          defaultMessage: `{name}: line ends and corners are C · {hydrogens} H omitted`,
        },
        ariaAlkane: {
          id: `learningBlock.hydrocarbonStructures.ariaAlkane`,
          defaultMessage: `an alkane and is saturated`,
        },
        ariaAlkene: {
          id: `learningBlock.hydrocarbonStructures.ariaAlkene`,
          defaultMessage: `an alkene and is unsaturated`,
        },
        ariaAlkyne: {
          id: `learningBlock.hydrocarbonStructures.ariaAlkyne`,
          defaultMessage: `an alkyne and is unsaturated`,
        },
        aria: {
          id: `learningBlock.hydrocarbonStructures.aria`,
          defaultMessage: `{name}, {formula}, shown as a {view} formula. It is {family}, with {hydrogens} hydrogens and a {topology} carbon skeleton.`,
        },
      })),
      (w = (e) => (e === `2-methylpropane` ? C.methylpropane : C[e])),
      (T = (e) => C[e]),
      (E = (e) => (e === 1 ? C.single : e === 2 ? C.double : C.triple)),
      (D = (e) =>
        _(e) === 0 ? C.displayed : _(e) === 1 ? C.condensed : C.skeletal),
      (O = (e) =>
        e === `alkane`
          ? C.ariaAlkane
          : e === `alkene`
            ? C.ariaAlkene
            : C.ariaAlkyne),
      (k = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y),
          i = { x: (-(t.y - e.y) / r) * n, y: ((t.x - e.x) / r) * n };
        return {
          from: { x: e.x + i.x, y: e.y + i.y },
          to: { x: t.x + i.x, y: t.y + i.y },
        };
      }),
      (A = (e, t, n, r) => {
        let i = Math.hypot(t.x - e.x, t.y - e.y),
          a = { x: (t.x - e.x) / i, y: (t.y - e.y) / i };
        return {
          from: { x: e.x + a.x * n, y: e.y + a.y * n },
          to: { x: t.x - a.x * r, y: t.y - a.y * r },
        };
      }),
      (j = (e) => ({
        left: `${(e.x / 520) * 100}%`,
        top: `${(e.y / 220) * 100}%`,
      })),
      (M = ({ model: e, representation: t }) => {
        let n = _(t),
          r = n === 0,
          i = n === 2,
          a = e.topology === `branched`,
          o =
            i && e.id === `butane`
              ? e.carbons.map((e, t) => ({ ...e, y: t % 2 == 0 ? 128 : 88 }))
              : e.carbons;
        return n === 1
          ? (0, S.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 items-center justify-center px-6`,
              children: (0, S.jsx)(f, {
                latex: e.condensedLatex,
                className: `text-lg`,
              }),
            })
          : (0, S.jsx)(`div`, {
              className: `flex h-full min-h-0 w-full items-center justify-center`,
              children: (0, S.jsxs)(`div`, {
                className: `relative w-full`,
                style: {
                  aspectRatio: `520 / 220`,
                  maxWidth: a ? 440 : 640,
                  transform: `translateY(${a ? -16 : 0}px) scale(${e.carbons.length === 2 ? 1.22 : 1.08})`,
                },
                children: [
                  (0, S.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 520 220`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: [
                      e.carbonBonds.flatMap((e, t) => {
                        let n = o[e.from],
                          a = o[e.to];
                        return (
                          e.order === 1
                            ? [0]
                            : e.order === 2
                              ? [-4, 4]
                              : [-6, 0, 6]
                        ).map((e, o) => {
                          let s = k(n, a, e),
                            c = r ? A(s.from, s.to, 18, 18) : s;
                          return (0, S.jsx)(
                            g,
                            {
                              from: c.from,
                              to: c.to,
                              variant: `solidAccent`,
                              color: `var(--learning-block-color-primary)`,
                              strokeWidth: i ? 3 : 2.5,
                            },
                            `${t}-${o}`,
                          );
                        });
                      }),
                      r
                        ? e.hydrogenEnds.flatMap((t, n) =>
                            t.map((t, r) => {
                              let i = A(e.carbons[n], t, 18, 14);
                              return (0, S.jsx)(
                                g,
                                {
                                  from: i.from,
                                  to: i.to,
                                  variant: `solidNeutral`,
                                  color: `var(--text-secondary)`,
                                  strokeWidth: 1.7,
                                },
                                `${n}-${r}`,
                              );
                            }),
                          )
                        : null,
                    ],
                  }),
                  r
                    ? e.carbons.map((e, t) =>
                        (0, S.jsx)(
                          `span`,
                          {
                            className: `text-token-text-primary absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold`,
                            style: j(e),
                            children: `C`,
                          },
                          `c-${t}`,
                        ),
                      )
                    : null,
                  r
                    ? e.hydrogenEnds.flatMap((e, t) =>
                        e.map((e, n) =>
                          (0, S.jsx)(
                            `span`,
                            {
                              className: `text-token-text-secondary absolute -translate-x-1/2 -translate-y-1/2 text-xs`,
                              style: j(e),
                              children: `H`,
                            },
                            `h-${t}-${n}`,
                          ),
                        ),
                      )
                    : null,
                ],
              }),
            });
      }),
      (N = ({ branched: e, active: t }) =>
        (0, S.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-7 w-16 shrink-0`,
          viewBox: `0 0 64 28`,
          children: e
            ? (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(g, {
                    from: { x: 32, y: 14 },
                    to: { x: 10, y: 14 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, S.jsx)(g, {
                    from: { x: 32, y: 14 },
                    to: { x: 54, y: 14 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, S.jsx)(g, {
                    from: { x: 32, y: 14 },
                    to: { x: 32, y: 26 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                ],
              })
            : (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(g, {
                    from: { x: 4, y: 21 },
                    to: { x: 22, y: 7 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, S.jsx)(g, {
                    from: { x: 22, y: 7 },
                    to: { x: 42, y: 21 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, S.jsx)(g, {
                    from: { x: 42, y: 21 },
                    to: { x: 60, y: 7 },
                    color: t
                      ? `var(--learning-block-accent)`
                      : `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                ],
              }),
        })),
      (P = ({ model: e }) => {
        let t =
            e.carbons.length === 2
              ? [
                  { x: 22, y: 32 },
                  { x: 58, y: 32 },
                ]
              : e.topology === `branched`
                ? [
                    { x: 40, y: 28 },
                    { x: 12, y: 28 },
                    { x: 68, y: 28 },
                    { x: 40, y: 54 },
                  ]
                : [
                    { x: 9, y: 43 },
                    { x: 29, y: 23 },
                    { x: 51, y: 43 },
                    { x: 71, y: 23 },
                  ],
          n =
            e.carbons.length === 2
              ? e.hydrogenCount === 6
                ? [
                    [
                      { x: 8, y: 32 },
                      { x: 15, y: 17 },
                      { x: 15, y: 47 },
                    ],
                    [
                      { x: 72, y: 32 },
                      { x: 65, y: 17 },
                      { x: 65, y: 47 },
                    ],
                  ]
                : e.hydrogenCount === 4
                  ? [
                      [
                        { x: 14, y: 16 },
                        { x: 14, y: 48 },
                      ],
                      [
                        { x: 66, y: 16 },
                        { x: 66, y: 48 },
                      ],
                    ]
                  : [[{ x: 7, y: 32 }], [{ x: 73, y: 32 }]]
              : [];
        return (0, S.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 80 64`,
          children: [
            n.flatMap((e, n) =>
              e.map((e, r) =>
                (0, S.jsx)(
                  g,
                  {
                    from: t[n],
                    to: e,
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 1.5,
                  },
                  `h-${n}-${r}`,
                ),
              ),
            ),
            e.carbonBonds.flatMap((e, n) =>
              (e.order === 1
                ? [0]
                : e.order === 2
                  ? [-2.5, 2.5]
                  : [-4, 0, 4]
              ).map((r, i) => {
                let a = k(t[e.from], t[e.to], r);
                return (0, S.jsx)(
                  g,
                  {
                    from: a.from,
                    to: a.to,
                    variant: `solidAccent`,
                    color: `var(--learning-block-color-primary)`,
                    strokeWidth: 2.5,
                  },
                  `${n}-${i}`,
                );
              }),
            ),
            t.map((e, t) =>
              (0, S.jsx)(
                `circle`,
                {
                  cx: e.x,
                  cy: e.y,
                  r: 4.5,
                  fill: `var(--learning-block-color-primary)`,
                },
                t,
              ),
            ),
          ],
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = y(e.initial_example),
          a = t === `thumbnail`,
          o = i.hydrogenCount === 10,
          s = n.formatMessage(w(i.id)),
          c = n.formatMessage(C[i.topology]),
          l = i.hydrogenCount === 10 ? `C4H10` : `C2H${i.hydrogenCount}`,
          u = n.formatMessage(C.aria, {
            name: s,
            formula: l,
            view: n.formatMessage(D(e.representation)),
            family: n.formatMessage(O(i.family)),
            hydrogens: i.hydrogenCount,
            topology: c,
          });
        return a
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `flex h-full w-full items-center justify-center p-2`,
              children: (0, S.jsx)(P, { model: i }),
            })
          : (0, S.jsxs)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[720px] min-w-0 flex-col px-6`,
              children: [
                (0, S.jsxs)(`div`, {
                  role: `img`,
                  "aria-label": u,
                  className: `min-w-0`,
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-0.5 sm:justify-between`,
                      children: [
                        (0, S.jsx)(`div`, {
                          className: `text-token-text-primary shrink-0 text-xs font-semibold`,
                          children: s,
                        }),
                        (0, S.jsxs)(`div`, {
                          className: `text-token-text-secondary flex shrink-0 items-center gap-2 text-xs`,
                          children: [
                            (0, S.jsx)(f, { latex: i.molecularLatex }),
                            (0, S.jsx)(`span`, {
                              "aria-hidden": `true`,
                              children: `·`,
                            }),
                            (0, S.jsx)(`span`, {
                              children: n.formatMessage(T(i.family)),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, S.jsx)(`div`, {
                      style: { height: 168, minHeight: 168 },
                      children: (0, S.jsx)(M, {
                        model: i,
                        representation: e.representation,
                      }),
                    }),
                  ],
                }),
                (0, S.jsxs)(`div`, {
                  className: `border-token-border-light min-w-0 border-t pt-2 pb-6 sm:pb-3`,
                  children: [
                    (0, S.jsx)(`div`, {
                      className: `text-token-text-tertiary mb-1 text-center text-xs`,
                      children: n.formatMessage(
                        o ? C.isomerSeries : C.bondSeries,
                      ),
                    }),
                    o
                      ? (0, S.jsx)(`div`, {
                          className: `grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-2`,
                          children: [`butane`, `2-methylpropane`].map((e) => {
                            let t = e === i.id;
                            return (0, S.jsxs)(
                              `div`,
                              {
                                className: `flex min-w-0 items-center justify-center gap-2`,
                                children: [
                                  (0, S.jsx)(N, {
                                    branched: e === `2-methylpropane`,
                                    active: t,
                                  }),
                                  (0, S.jsxs)(`div`, {
                                    className: t
                                      ? `text-token-text-primary min-w-0 text-xs font-semibold`
                                      : `text-token-text-tertiary min-w-0 text-xs`,
                                    children: [
                                      (0, S.jsx)(`div`, {
                                        className: `whitespace-nowrap`,
                                        children: n.formatMessage(w(e)),
                                      }),
                                      (0, S.jsx)(`div`, {
                                        children: n.formatMessage(
                                          C[
                                            e === `butane`
                                              ? `unbranched`
                                              : `branched`
                                          ],
                                        ),
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              e,
                            );
                          }),
                        })
                      : (0, S.jsx)(`div`, {
                          className: `grid grid-cols-3 gap-1 text-center`,
                          children: [`ethane`, `ethene`, `ethyne`].map(
                            (e, t) => {
                              let r = e === i.id;
                              return (0, S.jsxs)(
                                `div`,
                                {
                                  className: r
                                    ? `text-token-text-primary text-xs font-semibold`
                                    : `text-token-text-tertiary text-xs`,
                                  children: [
                                    (0, S.jsx)(`div`, {
                                      children: n.formatMessage(w(e)),
                                    }),
                                    (0, S.jsxs)(`div`, {
                                      className: `flex items-center justify-center gap-1`,
                                      children: [
                                        (0, S.jsx)(`span`, {
                                          "aria-hidden": `true`,
                                          children:
                                            t === 0 ? `—` : t === 1 ? `=` : `≡`,
                                        }),
                                        (0, S.jsx)(f, {
                                          latex: `\\mathrm{C_2H_${6 - t * 2}}`,
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                e,
                              );
                            },
                          ),
                        }),
                  ],
                }),
              ],
            });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e.initial_example),
          o = x.indexOf(i),
          s = _(e.representation);
        return (0, S.jsx)(l, {
          children: (0, S.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: x.length - 1,
                step: 1,
                value: o,
                ariaLabel: n.formatMessage(C.example),
                options: x.map((e, t) => ({
                  value: t,
                  label: n.formatMessage(w(e)),
                })),
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_example: x[Math.round(e)] ?? `ethane`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: s,
                ariaLabel: n.formatMessage(C.representation),
                options: [
                  {
                    value: 0,
                    label: n.formatMessage(C.displayedCompact),
                    ariaLabel: n.formatMessage(C.displayed),
                  },
                  { value: 1, label: n.formatMessage(C.condensed) },
                  { value: 2, label: n.formatMessage(C.skeletal) },
                ],
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, representation: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = r(),
          n = y(e.initial_example),
          i = t.formatMessage(w(n.id)),
          a = _(e.representation),
          o =
            a === 0
              ? t.formatMessage(C.captionDisplayed, {
                  name: i,
                  bond: t.formatMessage(E(n.carbonBonds[0].order)),
                  hydrogens: n.hydrogenCount,
                })
              : a === 1
                ? t.formatMessage(C.captionCondensed, {
                    name: i,
                    hydrogens: n.hydrogenCount,
                  })
                : t.formatMessage(C.captionSkeletal, {
                    name: i,
                    hydrogens: n.hydrogenCount,
                  });
        return (0, S.jsx)(u, {
          reserveLines: 1,
          children: (0, S.jsx)(c, { content: o }),
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-bcd051c04449.js.map
