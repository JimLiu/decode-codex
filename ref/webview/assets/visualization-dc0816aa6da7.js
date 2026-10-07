import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { i as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((S = [
      `glucose`,
      `acetic_acid`,
      `benzene`,
      `acetylene`,
      `hydrogen_peroxide`,
      `water`,
    ]),
      (C = {
        glucose: {
          molecular: [
            { element: `C`, count: 6 },
            { element: `H`, count: 12 },
            { element: `O`, count: 6 },
          ],
        },
        acetic_acid: {
          molecular: [
            { element: `C`, count: 2 },
            { element: `H`, count: 4 },
            { element: `O`, count: 2 },
          ],
        },
        benzene: {
          molecular: [
            { element: `C`, count: 6 },
            { element: `H`, count: 6 },
          ],
        },
        acetylene: {
          molecular: [
            { element: `C`, count: 2 },
            { element: `H`, count: 2 },
          ],
        },
        hydrogen_peroxide: {
          molecular: [
            { element: `H`, count: 2 },
            { element: `O`, count: 2 },
          ],
        },
        water: {
          molecular: [
            { element: `H`, count: 2 },
            { element: `O`, count: 1 },
          ],
        },
      }),
      (w = { C: 12.01, H: 1.008, O: 16 }),
      (T = (e, t) => (t === 0 ? e : T(t, e % t))),
      (E = (e) =>
        e
          .map(({ element: e, count: t }) => `${e}${t === 1 ? `` : `_{${t}}`}`)
          .join(``)),
      (D = (e) => S.find((t) => t === e) ?? `glucose`),
      (O = (e) => {
        let t = D(e),
          n = C[t].molecular,
          r = n.map(({ count: e }) => e).reduce(T),
          i = n.map(({ element: e, count: t }) => ({
            element: e,
            count: t / r,
          })),
          a = n.reduce((e, { element: t, count: n }) => e + w[t] * n, 0),
          o = a / r;
        return {
          key: t,
          molecular: n,
          empirical: i,
          factor: r,
          molecularLatex: E(n),
          empiricalLatex: E(i),
          molecularMass: a,
          empiricalMass: o,
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (n(),
      a(),
      p(),
      g(),
      b(),
      d(),
      l(),
      v(),
      k(),
      (A = i()),
      (j = t({
        molecular: {
          id: `learningBlock.empiricalVsMolecularFormula.molecular`,
          defaultMessage: `Molecular formula`,
        },
        empirical: {
          id: `learningBlock.empiricalVsMolecularFormula.empirical`,
          defaultMessage: `Empirical formula`,
        },
        actual: {
          id: `learningBlock.empiricalVsMolecularFormula.actual`,
          defaultMessage: `actual atoms`,
        },
        simplest: {
          id: `learningBlock.empiricalVsMolecularFormula.simplest`,
          defaultMessage: `simplest ratio`,
        },
        divide: {
          id: `learningBlock.empiricalVsMolecularFormula.divide`,
          defaultMessage: `divide all by {factor}`,
        },
        multiply: {
          id: `learningBlock.empiricalVsMolecularFormula.multiply`,
          defaultMessage: `multiply all by {factor}`,
        },
        molecule: {
          id: `learningBlock.empiricalVsMolecularFormula.molecule`,
          defaultMessage: `Molecule`,
        },
        glucose: {
          id: `learningBlock.empiricalVsMolecularFormula.glucose`,
          defaultMessage: `Glucose`,
        },
        acetic_acid: {
          id: `learningBlock.empiricalVsMolecularFormula.aceticAcid`,
          defaultMessage: `Acetic acid`,
        },
        benzene: {
          id: `learningBlock.empiricalVsMolecularFormula.benzene`,
          defaultMessage: `Benzene`,
        },
        acetylene: {
          id: `learningBlock.empiricalVsMolecularFormula.acetylene`,
          defaultMessage: `Acetylene`,
        },
        hydrogen_peroxide: {
          id: `learningBlock.empiricalVsMolecularFormula.hydrogenPeroxide`,
          defaultMessage: `Hydrogen peroxide`,
        },
        water: {
          id: `learningBlock.empiricalVsMolecularFormula.water`,
          defaultMessage: `Water`,
        },
        aria: {
          id: `learningBlock.empiricalVsMolecularFormula.aria`,
          defaultMessage: `{name}: the molecular formula has {molecularCounts}. Dividing every count by {factor} gives the empirical ratio {empiricalCounts}.`,
        },
        massValues: {
          id: `learningBlock.empiricalVsMolecularFormula.massValues`,
          defaultMessage: `Molar mass {molecularMass} g/mol · empirical-formula mass {empiricalMass} g/mol`,
        },
      })),
      (M = {
        C: `var(--learning-block-color-primary)`,
        H: `var(--learning-block-color-secondary)`,
        O: `var(--learning-block-color-third)`,
      }),
      (N = ({ count: e, element: t }) =>
        (0, A.jsx)(`span`, {
          "aria-hidden": !0,
          className: `grid content-center justify-start gap-1`,
          style: {
            gridTemplateColumns: `repeat(` + Math.min(e, 6) + `, 0.625rem)`,
          },
          children: Array.from({ length: e }, (e, n) =>
            (0, A.jsx)(
              `span`,
              {
                className: `block h-2.5 w-2.5 rounded-full`,
                style: { backgroundColor: M[t] },
              },
              t + `-` + n,
            ),
          ),
        })),
      (P = ({ count: e, element: t }) =>
        (0, A.jsx)(`span`, {
          "aria-hidden": !0,
          className: `grid content-center gap-0.5`,
          style: {
            gridTemplateColumns: `repeat(` + Math.min(e, 6) + `, 0.375rem)`,
          },
          children: Array.from({ length: e }, (e, n) =>
            (0, A.jsx)(
              `span`,
              {
                className: `block h-1.5 w-1.5 rounded-full`,
                style: { backgroundColor: M[t] },
              },
              t + `-` + n,
            ),
          ),
        })),
      (F = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = O(e.example),
          a = n.formatMessage(j[i.key]),
          o = n.formatList(
            i.molecular.map(
              ({ element: e, count: t }) => n.formatNumber(t) + ` ` + e,
            ),
            { type: `conjunction` },
          ),
          s = n.formatList(
            i.empirical.map(
              ({ element: e, count: t }) => n.formatNumber(t) + ` ` + e,
            ),
            { type: `conjunction` },
          ),
          c = n.formatMessage(j.aria, {
            name: a,
            molecularCounts: o,
            empiricalCounts: s,
            factor: n.formatNumber(i.factor),
          });
        return t === `thumbnail`
          ? (0, A.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1 px-1 py-1`,
              children: i.molecular.map(({ element: e, count: t }, n) =>
                (0, A.jsxs)(
                  `div`,
                  {
                    className: `flex items-center justify-center gap-1`,
                    children: [
                      (0, A.jsx)(P, { count: t, element: e }),
                      (0, A.jsx)(`svg`, {
                        "aria-hidden": !0,
                        height: `10`,
                        viewBox: `0 0 14 10`,
                        width: `14`,
                        children: (0, A.jsx)(y, {
                          from: { x: 1, y: 5 },
                          to: { x: 13, y: 5 },
                          variant: `roundedArrowAccent`,
                        }),
                      }),
                      (0, A.jsx)(P, {
                        count: i.empirical[n]?.count ?? 0,
                        element: e,
                      }),
                    ],
                  },
                  e,
                ),
              ),
            })
          : (0, A.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-[272px] w-full items-center justify-center px-6 py-6`,
              children: (0, A.jsxs)(`div`, {
                className: `w-full max-w-xl`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `grid grid-cols-[1fr_auto_1fr] items-end gap-x-3 text-center sm:gap-x-5`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, A.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: n.formatMessage(j.molecular),
                          }),
                          (0, A.jsx)(u, {
                            className: `mt-1 block text-lg`,
                            latex: `\\mathrm{` + i.molecularLatex + `}`,
                          }),
                          (0, A.jsx)(`div`, {
                            className: `text-token-text-secondary mt-0.5 text-xs`,
                            children: n.formatMessage(j.actual),
                          }),
                        ],
                      }),
                      (0, A.jsx)(`div`, {
                        className: `flex min-w-10 flex-col items-center pb-0.5`,
                        children: (0, A.jsx)(u, {
                          className: `text-lg`,
                          latex: `n=` + i.factor,
                        }),
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, A.jsx)(`div`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: n.formatMessage(j.empirical),
                          }),
                          (0, A.jsx)(u, {
                            className: `mt-1 block text-lg`,
                            latex: `\\mathrm{` + i.empiricalLatex + `}`,
                          }),
                          (0, A.jsx)(`div`, {
                            className: `text-token-text-secondary mt-0.5 text-xs`,
                            children: n.formatMessage(j.simplest),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 sm:gap-x-5`,
                    children: [
                      (0, A.jsx)(`div`, {
                        className: `text-token-text-secondary text-right text-xs`,
                        children: n.formatMessage(j.divide, {
                          factor: n.formatNumber(i.factor),
                        }),
                      }),
                      (0, A.jsxs)(`svg`, {
                        "aria-hidden": !0,
                        className: `mx-auto`,
                        height: `14`,
                        viewBox: `0 0 34 14`,
                        width: `34`,
                        children: [
                          (0, A.jsx)(y, {
                            from: { x: 15, y: 4 },
                            to: { x: 3, y: 4 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, A.jsx)(y, {
                            from: { x: 19, y: 10 },
                            to: { x: 31, y: 10 },
                            variant: `roundedArrowAccent`,
                          }),
                        ],
                      }),
                      (0, A.jsx)(`div`, {
                        className: `text-token-text-secondary text-left text-xs`,
                        children: n.formatMessage(j.multiply, {
                          factor: n.formatNumber(i.factor),
                        }),
                      }),
                    ],
                  }),
                  (0, A.jsx)(`div`, {
                    className: `mt-3 flex h-28 flex-col justify-center gap-2`,
                    children: i.molecular.map(({ element: e, count: t }, r) => {
                      let a = i.empirical[r]?.count ?? 0;
                      return (0, A.jsxs)(
                        `div`,
                        {
                          className: `grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 sm:gap-x-5`,
                          children: [
                            (0, A.jsxs)(`div`, {
                              className: `flex min-h-8 items-center justify-end gap-2`,
                              children: [
                                (0, A.jsx)(N, { count: t, element: e }),
                                (0, A.jsx)(u, {
                                  className: `text-lg`,
                                  latex:
                                    `\\mathrm{` +
                                    e +
                                    (t === 1 ? `` : `_{` + t + `}`) +
                                    `}`,
                                }),
                              ],
                            }),
                            (0, A.jsx)(`div`, {
                              className: `flex h-6 min-w-10 items-center justify-center rounded-full px-2 text-xs font-semibold`,
                              style: {
                                color: `var(--learning-block-accent)`,
                                backgroundColor: `var(--learning-block-accent-surface)`,
                              },
                              children: `÷` + n.formatNumber(i.factor),
                            }),
                            (0, A.jsxs)(`div`, {
                              className: `flex min-h-8 items-center justify-start gap-2`,
                              children: [
                                (0, A.jsx)(u, {
                                  className: `text-lg`,
                                  latex:
                                    `\\mathrm{` +
                                    e +
                                    (a === 1 ? `` : `_{` + a + `}`) +
                                    `}`,
                                }),
                                (0, A.jsx)(N, { count: a, element: e }),
                              ],
                            }),
                          ],
                        },
                        e,
                      );
                    }),
                  }),
                ],
              }),
            });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = r(),
          i = O(e.example),
          a = m(S.map((e, t) => ({ value: t, label: n.formatMessage(j[e]) })));
        return (0, A.jsx)(s, {
          children: (0, A.jsx)(_, {
            inputs: [
              h(`example`, { min: 0, max: a.length - 1, step: 1 }, e, t, {
                options: a,
                variable: ``,
                value: S.indexOf(i.key),
                mapValue: (e) =>
                  S[Math.max(0, Math.min(S.length - 1, e))] ?? `glucose`,
                ariaLabel: n.formatMessage(j.molecule),
              }),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = r(),
          n = O(e.example),
          i = f(t, n.molecularMass, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            useGrouping: !1,
          }),
          a = f(t, n.empiricalMass, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            useGrouping: !1,
          });
        return (0, A.jsxs)(c, {
          children: [
            (0, A.jsx)(o, {
              format: `katex`,
              variant: `title`,
              content:
                `n=\\frac{` +
                x(i) +
                `}{` +
                x(a) +
                `}\\approx` +
                t.formatNumber(n.factor),
            }),
            (0, A.jsx)(o, {
              content: t.formatMessage(j.massValues, {
                molecularMass: i,
                empiricalMass: a,
              }),
            }),
          ],
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-dc0816aa6da7.js.map
