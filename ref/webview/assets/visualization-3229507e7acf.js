import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./type-ee78dd3b1e31.js";
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (x(),
      (S = [
        {
          key: `hydrogen-and-oxygen-to-water`,
          elements: [`H`, `O`],
          species: [
            {
              formula: `H₂`,
              latex: `\\mathrm{H_2}`,
              atoms: { H: 2 },
              side: `reactant`,
            },
            {
              formula: `O₂`,
              latex: `\\mathrm{O_2}`,
              atoms: { O: 2 },
              side: `reactant`,
            },
            {
              formula: `H₂O`,
              latex: `\\mathrm{H_2O}`,
              atoms: { H: 2, O: 1 },
              side: `product`,
            },
          ],
          smallestRatio: [2, 1, 2],
        },
        {
          key: `nitrogen-and-hydrogen-to-ammonia`,
          elements: [`N`, `H`],
          species: [
            {
              formula: `N₂`,
              latex: `\\mathrm{N_2}`,
              atoms: { N: 2 },
              side: `reactant`,
            },
            {
              formula: `H₂`,
              latex: `\\mathrm{H_2}`,
              atoms: { H: 2 },
              side: `reactant`,
            },
            {
              formula: `NH₃`,
              latex: `\\mathrm{NH_3}`,
              atoms: { N: 1, H: 3 },
              side: `product`,
            },
          ],
          smallestRatio: [1, 3, 2],
        },
        {
          key: `methane-combustion`,
          elements: [`C`, `H`, `O`],
          species: [
            {
              formula: `CH₄`,
              latex: `\\mathrm{CH_4}`,
              atoms: { C: 1, H: 4 },
              side: `reactant`,
            },
            {
              formula: `O₂`,
              latex: `\\mathrm{O_2}`,
              atoms: { O: 2 },
              side: `reactant`,
            },
            {
              formula: `CO₂`,
              latex: `\\mathrm{CO_2}`,
              atoms: { C: 1, O: 2 },
              side: `product`,
            },
            {
              formula: `H₂O`,
              latex: `\\mathrm{H_2O}`,
              atoms: { H: 2, O: 1 },
              side: `product`,
            },
          ],
          smallestRatio: [1, 2, 1, 2],
        },
      ]),
      (C = b.parameters.reaction_example.defaultValue),
      (w = (e) => S.find((t) => t.key === e) ?? S.find((e) => e.key === C)),
      (T = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(6, Math.max(1, Math.round(e)))
          : 1),
      (E = (e) => {
        let t = w(e.reaction_example),
          n = Array.isArray(e.coefficients) ? e.coefficients : [];
        return {
          reaction_example: t.key,
          coefficients: t.species.map((e, t) => T(n[t])),
        };
      }),
      (D = (e, t) => (t === 0 ? e : D(t, e % t))),
      (O = (e) => {
        let t = E(e),
          n = w(t.reaction_example),
          r = n.elements.map((e) => {
            let r = n.species.reduce(
                (n, r, i) =>
                  r.side === `reactant`
                    ? n + (r.atoms[e] ?? 0) * t.coefficients[i]
                    : n,
                0,
              ),
              i = n.species.reduce(
                (n, r, i) =>
                  r.side === `product`
                    ? n + (r.atoms[e] ?? 0) * t.coefficients[i]
                    : n,
                0,
              );
            return { element: e, reactants: r, products: i, matches: r === i };
          }),
          i = r.every((e) => e.matches),
          a = t.coefficients.reduce(D);
        return {
          reaction: n,
          coefficients: t.coefficients,
          tallies: r,
          balanced: i,
          smallestWholeNumberRatio: i && a === 1,
          reducedRatio: t.coefficients.map((e) => e / a),
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      f(),
      v(),
      k(),
      (A = a()),
      (j = h([
        { value: 0, label: `H₂ + O₂ → H₂O` },
        { value: 1, label: `N₂ + H₂ → NH₃` },
        { value: 2, label: `CH₄ + O₂ → CO₂ + H₂O` },
      ])),
      (M = {
        H: `var(--learning-block-color-companion)`,
        O: `var(--learning-block-color-orange)`,
        N: `var(--learning-block-color-primary)`,
        C: `var(--learning-block-color-secondary)`,
      }),
      (N = ({ element: e, x: t, y: n }) =>
        (0, A.jsx)(`circle`, {
          cx: t,
          cy: n,
          r: e === `H` ? 5 : 6.5,
          fill: M[e],
          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          strokeWidth: 1,
        })),
      (P = ({ compact: e = !1, dense: t = !1, formula: n }) => {
        let r = [],
          i = [];
        if (n === `H₂` || n === `O₂` || n === `N₂`) {
          let e = n[0];
          (r.push([
            [15, 16],
            [29, 16],
          ]),
            i.push({ element: e, x: 15, y: 16 }, { element: e, x: 29, y: 16 }));
        } else
          n === `H₂O`
            ? (r.push(
                [
                  [13, 21],
                  [22, 13],
                ],
                [
                  [31, 21],
                  [22, 13],
                ],
              ),
              i.push(
                { element: `H`, x: 13, y: 21 },
                { element: `O`, x: 22, y: 13 },
                { element: `H`, x: 31, y: 21 },
              ))
            : n === `NH₃`
              ? (r.push(
                  [
                    [22, 12],
                    [11, 22],
                  ],
                  [
                    [22, 12],
                    [22, 25],
                  ],
                  [
                    [22, 12],
                    [33, 22],
                  ],
                ),
                i.push(
                  { element: `N`, x: 22, y: 12 },
                  { element: `H`, x: 11, y: 22 },
                  { element: `H`, x: 22, y: 25 },
                  { element: `H`, x: 33, y: 22 },
                ))
              : n === `CH₄`
                ? (r.push(
                    [
                      [22, 16],
                      [22, 5],
                    ],
                    [
                      [22, 16],
                      [10, 16],
                    ],
                    [
                      [22, 16],
                      [34, 16],
                    ],
                    [
                      [22, 16],
                      [22, 27],
                    ],
                  ),
                  i.push(
                    { element: `C`, x: 22, y: 16 },
                    { element: `H`, x: 22, y: 5 },
                    { element: `H`, x: 10, y: 16 },
                    { element: `H`, x: 34, y: 16 },
                    { element: `H`, x: 22, y: 27 },
                  ))
                : (r.push(
                    [
                      [10, 16],
                      [22, 16],
                    ],
                    [
                      [22, 16],
                      [34, 16],
                    ],
                  ),
                  i.push(
                    { element: `O`, x: 10, y: 16 },
                    { element: `C`, x: 22, y: 16 },
                    { element: `O`, x: 34, y: 16 },
                  ));
        return (0, A.jsxs)(`svg`, {
          "aria-hidden": !0,
          viewBox: `0 0 44 32`,
          className: e
            ? `h-4 w-6 shrink-0`
            : t
              ? `h-6 w-8 shrink-0 sm:h-8 sm:w-11`
              : `h-8 w-10 shrink-0 sm:h-12 sm:w-16`,
          children: [
            r.map(([e, t], n) =>
              (0, A.jsx)(
                y,
                {
                  from: { x: e[0], y: e[1] },
                  to: { x: t[0], y: t[1] },
                  variant: `solidNeutral`,
                  strokeWidth: 2,
                },
                n,
              ),
            ),
            i.map((e, t) => (0, A.jsx)(N, { ...e }, t)),
          ],
        });
      }),
      (F = ({ coefficient: e, species: t }) =>
        (0, A.jsxs)(`span`, {
          className: `inline-flex items-center gap-0.5 whitespace-nowrap sm:gap-1`,
          children: [
            (0, A.jsx)(`span`, {
              className: `bg-token-bg-secondary text-token-text-primary inline-flex size-6 items-center justify-center rounded-full text-xs font-semibold sm:size-7`,
              children: e,
            }),
            (0, A.jsx)(p, {
              latex: t.latex,
              className: `text-token-text-primary text-lg`,
            }),
          ],
        })),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = O(e),
          s = S.findIndex((e) => e.key === a.reaction.key);
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.balancingEquations.controlsDescription`,
            defaultMessage: `Choose a reaction, then change the whole-number coefficient for each fixed formula. Compare the separate atom counts on the reactant and product sides.`,
          }),
          children: (0, A.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: j.length - 1,
                step: 1,
                value: s,
                options: j,
                variable: r.formatMessage({
                  id: `learningBlock.balancingEquations.reactionControl`,
                  defaultMessage: `Reaction`,
                }),
                onChange: (e) => {
                  let n = S[Math.round(e)];
                  n &&
                    t(
                      {
                        reaction_example: n.key,
                        coefficients: n.species.map(() => 1),
                      },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              ...a.reaction.species.map((e, n) => ({
                min: 1,
                max: 6,
                step: 1,
                value: a.coefficients[n],
                variable: e.formula,
                variableFormat: `text`,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage(
                  {
                    id: `learningBlock.balancingEquations.coefficientControl`,
                    defaultMessage: `Coefficient for {formula}`,
                  },
                  { formula: e.formula },
                ),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.balancingEquations.coefficientValue`,
                    defaultMessage: `{count, plural, one {# molecule} other {# molecules}} of {formula}`,
                  },
                  { count: a.coefficients[n], formula: e.formula },
                ),
                onChange: (e) =>
                  t((t) => {
                    let r = [...t.coefficients];
                    return ((r[n] = e), { ...t, coefficients: r });
                  }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              })),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = O(e),
          a = r.tallies
            .filter((e) => !e.matches)
            .map(
              (e) =>
                `${e.element} ${t.formatNumber(e.reactants)} ≠ ${t.formatNumber(e.products)}`,
            )
            .join(` · `);
        return (0, A.jsx)(d, {
          children: (0, A.jsx)(l, {
            children: r.smallestWholeNumberRatio
              ? (0, A.jsx)(n, {
                  id: `learningBlock.balancingEquations.smallestRatio`,
                  defaultMessage: `Balanced: smallest whole-number ratio {ratio}`,
                  values: { ratio: r.coefficients.join(`:`) },
                })
              : r.balanced
                ? (0, A.jsx)(n, {
                    id: `learningBlock.balancingEquations.reduceRatio`,
                    defaultMessage: `Balanced, but the coefficients can be reduced to {ratio}`,
                    values: { ratio: r.reducedRatio.join(`:`) },
                  })
                : (0, A.jsx)(n, {
                    id: `learningBlock.balancingEquations.unbalanced`,
                    defaultMessage: `Not balanced: {mismatches} atoms`,
                    values: { mismatches: a },
                  }),
          }),
        });
      }),
      (R = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = O(e),
          s = r === `thumbnail`,
          c = o.reaction.species
            .map((e, t) => ({ species: e, coefficient: o.coefficients[t] }))
            .filter(({ species: e }) => e.side === `reactant`),
          l = o.reaction.species
            .map((e, t) => ({ species: e, coefficient: o.coefficients[t] }))
            .filter(({ species: e }) => e.side === `product`),
          u = Math.max(...o.tallies.flatMap((e) => [e.reactants, e.products])),
          d = a.formatMessage(
            o.balanced
              ? t({
                  id: `learningBlock.balancingEquations.ariaBalanced`,
                  defaultMessage: `The equation is balanced`,
                })
              : t({
                  id: `learningBlock.balancingEquations.ariaUnbalanced`,
                  defaultMessage: `The equation is not balanced`,
                }),
          ),
          f = o.tallies
            .map((e) =>
              a.formatMessage(
                {
                  id: `learningBlock.balancingEquations.ariaElementCount`,
                  defaultMessage: `{element}: {reactants, plural, one {# reactant atom} other {# reactant atoms}} and {products, plural, one {# product atom} other {# product atoms}}`,
                },
                e,
              ),
            )
            .join(`; `),
          p = a.formatMessage(
            {
              id: `learningBlock.balancingEquations.visualizationDescription`,
              defaultMessage: `Chemical equation with fixed formulas and coefficients {ratio}. {status}. Atom counts are {counts}.`,
            },
            { ratio: o.coefficients.join(`:`), status: d, counts: f },
          );
        return (0, A.jsxs)(`div`, {
          role: `img`,
          "aria-label": p,
          "data-learning-block-wide-width": `46rem`,
          className: `text-token-text-primary flex h-full w-full min-w-0 flex-col items-center justify-center ${s ? `overflow-hidden p-1` : `min-w-0 px-6 pb-6`}`,
          children: [
            s
              ? null
              : (0, A.jsx)(`div`, {
                  className: `flex w-full max-w-[720px] flex-wrap items-center justify-center gap-x-1 gap-y-1 sm:flex-nowrap sm:gap-x-2`,
                  children: o.reaction.species.map((e, t) => {
                    let n = o.reaction.species[t - 1],
                      r = n ? (n.side === e.side ? `+` : `→`) : null;
                    return (0, A.jsxs)(
                      `span`,
                      {
                        className: `inline-flex items-center gap-1 sm:gap-2`,
                        children: [
                          r
                            ? (0, A.jsx)(`span`, {
                                className: `text-token-text-secondary text-lg`,
                                "aria-hidden": !0,
                                children: r,
                              })
                            : null,
                          (0, A.jsx)(F, {
                            coefficient: o.coefficients[t],
                            species: e,
                          }),
                        ],
                      },
                      e.formula,
                    );
                  }),
                }),
            (0, A.jsx)(`div`, {
              className: `grid w-full grid-cols-2 ${s ? `gap-1` : `mt-1 max-w-[720px] gap-4 sm:gap-16`}`,
              children: [c, l].map((e, t) =>
                (0, A.jsxs)(
                  `div`,
                  {
                    className: `min-w-0`,
                    children: [
                      s
                        ? null
                        : (0, A.jsx)(`div`, {
                            className: `text-token-text-secondary mb-1 text-center text-xs font-semibold`,
                            children:
                              t === 0
                                ? (0, A.jsx)(n, {
                                    id: `learningBlock.balancingEquations.reactants`,
                                    defaultMessage: `Reactants`,
                                  })
                                : (0, A.jsx)(n, {
                                    id: `learningBlock.balancingEquations.products`,
                                    defaultMessage: `Products`,
                                  }),
                          }),
                      (0, A.jsx)(`div`, {
                        className: s ? `space-y-0` : `space-y-1`,
                        children: e.map(({ species: e, coefficient: t }) =>
                          (0, A.jsx)(
                            `div`,
                            {
                              className: `flex min-w-0 flex-wrap items-center justify-center ${s ? `min-h-3` : `min-h-8 sm:min-h-10`}`,
                              children: Array.from({ length: t }, (n, r) =>
                                (0, A.jsx)(
                                  P,
                                  {
                                    formula: e.formula,
                                    compact: s,
                                    dense: t > 3,
                                  },
                                  r,
                                ),
                              ),
                            },
                            e.formula,
                          ),
                        ),
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
            (0, A.jsx)(`div`, {
              className: `w-full ${s ? `mt-1` : `mt-1 max-w-[720px]`}`,
              children: o.tallies.map((e) => {
                let t = `${(e.reactants / u) * 100}%`,
                  n = `${(e.products / u) * 100}%`;
                return (0, A.jsxs)(
                  `div`,
                  {
                    className: `grid items-center ${s ? `grid-cols-[1fr_1fr] gap-1 py-px` : `grid-cols-[1fr_auto_1fr] gap-2 py-0.5`}`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `flex min-w-0 items-center justify-end gap-2`,
                        children: [
                          s
                            ? null
                            : (0, A.jsx)(`span`, {
                                className: `text-xs font-semibold`,
                                children: e.reactants,
                              }),
                          (0, A.jsx)(`span`, {
                            className: `bg-token-bg-secondary flex w-full justify-end overflow-hidden rounded-full ${s ? `h-1` : `h-2 max-w-[16rem]`}`,
                            children: (0, A.jsx)(`span`, {
                              className: `h-full rounded-full`,
                              style: {
                                width: t,
                                backgroundColor: M[e.element],
                              },
                            }),
                          }),
                        ],
                      }),
                      s
                        ? null
                        : (0, A.jsxs)(`span`, {
                            className: `inline-flex min-w-12 items-center justify-center gap-1 text-xs font-semibold`,
                            children: [
                              (0, A.jsx)(`span`, { children: e.element }),
                              (0, A.jsx)(`span`, {
                                "aria-hidden": !0,
                                children: e.matches ? `=` : `≠`,
                              }),
                            ],
                          }),
                      (0, A.jsxs)(`div`, {
                        className: `flex min-w-0 items-center gap-2`,
                        children: [
                          (0, A.jsx)(`span`, {
                            className: `bg-token-bg-secondary flex w-full overflow-hidden rounded-full ${s ? `h-1` : `h-2 max-w-[16rem]`}`,
                            children: (0, A.jsx)(`span`, {
                              className: `h-full rounded-full`,
                              style: {
                                width: n,
                                backgroundColor: M[e.element],
                              },
                            }),
                          }),
                          s
                            ? null
                            : (0, A.jsx)(`span`, {
                                className: `text-xs font-semibold`,
                                children: e.products,
                              }),
                        ],
                      }),
                    ],
                  },
                  e.element,
                );
              }),
            }),
          ],
        });
      }));
  }))();
}
z();
export {
  L as BalancingEquationsCaption,
  I as BalancingEquationsControls,
  R as BalancingEquationsVisualization,
};
//# sourceMappingURL=visualization-3229507e7acf.js.map
