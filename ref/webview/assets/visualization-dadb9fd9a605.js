import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, r as o } from "./control-panel-8a714d48e044.js";
import { n as s, t as c } from "./learning-block-katex-c3eca68090f3.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = [`water`, `carbon dioxide`, `sodium chloride`]),
      (h = {
        water: {
          formula: `H₂O`,
          formulaLatex: `\\mathrm{H_2O}`,
          firstSymbol: `H`,
          secondSymbol: `O`,
          atomRatio: [2, 1],
          baseMasses: [1, 8],
          massRatio: [1, 8],
        },
        "carbon dioxide": {
          formula: `CO₂`,
          formulaLatex: `\\mathrm{CO_2}`,
          firstSymbol: `C`,
          secondSymbol: `O`,
          atomRatio: [1, 2],
          baseMasses: [3, 8],
          massRatio: [3, 8],
        },
        "sodium chloride": {
          formula: `NaCl`,
          formulaLatex: `\\mathrm{NaCl}`,
          firstSymbol: `Na`,
          secondSymbol: `Cl`,
          atomRatio: [1, 1],
          baseMasses: [23, 35.5],
          massRatio: [46, 71],
        },
      }),
      (g = (e) => {
        let t = m.includes(e.compound) ? e.compound : `water`,
          n = Number.isFinite(e.sampleMultiplier)
            ? Math.min(4, Math.max(1, Math.round(e.sampleMultiplier)))
            : 2,
          r = h[t],
          [i, a] = r.baseMasses,
          o = i + a;
        return {
          compound: t,
          multiplier: n,
          ...r,
          firstBaseMass: i,
          secondBaseMass: a,
          baseTotal: o,
          firstScaledMass: i * n,
          secondScaledMass: a * n,
          scaledTotal: o * n,
          firstPercent: (i / o) * 100,
          secondPercent: (a / o) * 100,
        };
      }));
  }))();
}
var v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (n(),
      a(),
      l(),
      f(),
      s(),
      _(),
      (v = i()),
      (y = u([
        { value: 0, label: `H₂O` },
        { value: 1, label: `CO₂` },
        { value: 2, label: `NaCl` },
      ])),
      (b = `clamp(30px, 7.5vw, 68px)`),
      (x = (e, t) => {
        switch (t) {
          case `water`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.water`,
              defaultMessage: `Water`,
            });
          case `carbon dioxide`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.carbonDioxide`,
              defaultMessage: `Carbon dioxide`,
            });
          case `sodium chloride`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.sodiumChloride`,
              defaultMessage: `Sodium chloride`,
            });
        }
      }),
      (S = (e, t) => {
        switch (t) {
          case `H`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.hydrogen`,
              defaultMessage: `Hydrogen`,
            });
          case `O`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.oxygen`,
              defaultMessage: `Oxygen`,
            });
          case `C`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.carbon`,
              defaultMessage: `Carbon`,
            });
          case `Na`:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.sodium`,
              defaultMessage: `Sodium`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.lawOfDefiniteProportions.chlorine`,
              defaultMessage: `Chlorine`,
            });
        }
      }),
      (C = ({ color: e, count: t, fraction: n }) =>
        (0, v.jsx)(`div`, {
          className: `flex h-6 items-stretch gap-px sm:h-7`,
          children: Array.from({ length: t }, (t, r) =>
            (0, v.jsx)(
              `span`,
              {
                className: `block h-6 rounded-[2px] sm:h-7`,
                style: { backgroundColor: e, width: `calc(${b} * ${n})` },
              },
              r,
            ),
          ),
        })),
      (w = ({ count: e, firstFraction: t }) =>
        (0, v.jsx)(`div`, {
          className: `flex h-6 items-stretch gap-px sm:h-7`,
          children: Array.from({ length: e }, (e, n) =>
            (0, v.jsxs)(
              `span`,
              {
                className: `flex h-6 overflow-hidden rounded-[2px] sm:h-7`,
                style: { width: b },
                children: [
                  (0, v.jsx)(`span`, {
                    className: `block h-full`,
                    style: {
                      backgroundColor: `var(--learning-block-color-primary)`,
                      width: `${t * 100}%`,
                    },
                  }),
                  (0, v.jsx)(`span`, {
                    className: `block h-full flex-1`,
                    style: {
                      backgroundColor: `var(--learning-block-color-secondary)`,
                    },
                  }),
                ],
              },
              n,
            ),
          ),
        })),
      (T = ({
        count: e,
        firstFraction: t,
        firstMass: n,
        firstSymbol: r,
        label: i,
        secondMass: a,
        secondSymbol: o,
        total: s,
      }) =>
        (0, v.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1.5`,
          children: [
            (0, v.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: i,
            }),
            (0, v.jsxs)(`div`, {
              className: `flex min-w-0 items-end gap-1.5 sm:gap-2`,
              children: [
                (0, v.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-1`,
                  children: [
                    (0, v.jsxs)(`span`, {
                      className: `text-token-text-secondary text-xs whitespace-nowrap`,
                      children: [r, ` `, n, ` g`],
                    }),
                    (0, v.jsx)(C, {
                      color: `var(--learning-block-color-primary)`,
                      count: e,
                      fraction: t,
                    }),
                  ],
                }),
                (0, v.jsx)(`span`, {
                  className: `text-token-text-tertiary mb-1 text-xs font-semibold sm:mb-1.5`,
                  children: `+`,
                }),
                (0, v.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-1`,
                  children: [
                    (0, v.jsxs)(`span`, {
                      className: `text-token-text-secondary text-xs whitespace-nowrap`,
                      children: [o, ` `, a, ` g`],
                    }),
                    (0, v.jsx)(C, {
                      color: `var(--learning-block-color-secondary)`,
                      count: e,
                      fraction: 1 - t,
                    }),
                  ],
                }),
                (0, v.jsx)(`span`, {
                  className: `text-token-text-tertiary mb-1 text-xs font-semibold sm:mb-1.5`,
                  children: `→`,
                }),
                (0, v.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-1`,
                  children: [
                    (0, v.jsxs)(`span`, {
                      className: `text-token-text-secondary text-xs whitespace-nowrap`,
                      children: [s, ` g`],
                    }),
                    (0, v.jsx)(w, { count: e, firstFraction: t }),
                  ],
                }),
              ],
            }),
          ],
        })),
      (E = ({ presentationMode: e, values: n }) => {
        let i = r(),
          a = g(n),
          o = a.firstPercent / 100,
          s = x(i, a.compound),
          l = S(i, a.firstSymbol),
          u = S(i, a.secondSymbol),
          d = (e) => i.formatNumber(e, { maximumFractionDigits: 1 }),
          f = i.formatMessage(
            {
              id: `learningBlock.lawOfDefiniteProportions.visualAria`,
              defaultMessage: `{compound}, {formula}. A base sample has {firstBaseCount, plural, one {{firstBase} gram} other {{firstBase} grams}} of {firstElement} and {secondBaseCount, plural, one {{secondBase} gram} other {{secondBase} grams}} of {secondElement}, totaling {baseTotalCount, plural, one {{baseTotal} gram} other {{baseTotal} grams}}. A {multiplier}-times sample has {firstScaledCount, plural, one {{firstScaled} gram} other {{firstScaled} grams}} of {firstElement} and {secondScaledCount, plural, one {{secondScaled} gram} other {{secondScaled} grams}} of {secondElement}, totaling {scaledTotalCount, plural, one {{scaledTotal} gram} other {{scaledTotal} grams}}. The {firstSymbol}-to-{secondSymbol} atom ratio is {firstAtoms} to {secondAtoms}; the mass ratio stays {firstRatio} to {secondRatio} and the composition stays {firstPercent}% {firstElement} and {secondPercent}% {secondElement}.`,
            },
            {
              compound: s,
              formula: a.formula,
              firstBase: d(a.firstBaseMass),
              firstBaseCount: a.firstBaseMass,
              secondBase: d(a.secondBaseMass),
              secondBaseCount: a.secondBaseMass,
              firstElement: l,
              secondElement: u,
              baseTotal: d(a.baseTotal),
              baseTotalCount: a.baseTotal,
              multiplier: d(a.multiplier),
              firstScaled: d(a.firstScaledMass),
              firstScaledCount: a.firstScaledMass,
              secondScaled: d(a.secondScaledMass),
              secondScaledCount: a.secondScaledMass,
              scaledTotal: d(a.scaledTotal),
              scaledTotalCount: a.scaledTotal,
              firstSymbol: a.firstSymbol,
              secondSymbol: a.secondSymbol,
              firstAtoms: d(a.atomRatio[0]),
              secondAtoms: d(a.atomRatio[1]),
              firstRatio: d(a.massRatio[0]),
              secondRatio: d(a.massRatio[1]),
              firstPercent: d(a.firstPercent),
              secondPercent: d(a.secondPercent),
            },
          );
        return e === `thumbnail`
          ? (0, v.jsx)(`div`, {
              "aria-label": f,
              className: `flex h-full w-full flex-col items-center justify-center gap-2`,
              role: `img`,
              children: [1, a.multiplier].map((e, t) =>
                (0, v.jsxs)(
                  `div`,
                  {
                    className: `flex h-3 overflow-hidden rounded-[2px]`,
                    style: { width: `${(56 * e) / 4}px` },
                    children: [
                      (0, v.jsx)(`span`, {
                        className: `block h-full`,
                        style: {
                          backgroundColor: `var(--learning-block-color-primary)`,
                          width: `${o * 100}%`,
                        },
                      }),
                      (0, v.jsx)(`span`, {
                        className: `block h-full flex-1`,
                        style: {
                          backgroundColor: `var(--learning-block-color-secondary)`,
                        },
                      }),
                    ],
                  },
                  t,
                ),
              ),
            })
          : (0, v.jsxs)(`div`, {
              "aria-label": f,
              className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col justify-center gap-3 px-6 pb-6`,
              role: `img`,
              children: [
                (0, v.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-1.5`,
                  children: [
                    (0, v.jsxs)(`span`, {
                      className: `text-token-text-primary min-w-0 text-lg`,
                      children: [
                        s,
                        (0, v.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: ` · `,
                        }),
                        (0, v.jsx)(c, {
                          className: `font-semibold`,
                          latex: a.formulaLatex,
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs`,
                      children: [
                        (0, v.jsx)(`span`, {
                          className: `text-token-text-secondary`,
                          children: (0, v.jsx)(t, {
                            id: `learningBlock.lawOfDefiniteProportions.atomRatio`,
                            defaultMessage: `{first}:{second} {firstRatio}:{secondRatio} atoms`,
                            values: {
                              first: a.firstSymbol,
                              second: a.secondSymbol,
                              firstRatio: a.atomRatio[0],
                              secondRatio: a.atomRatio[1],
                            },
                          }),
                        }),
                        (0, v.jsx)(`span`, {
                          className: `text-token-text-primary font-semibold`,
                          children: (0, v.jsx)(t, {
                            id: `learningBlock.lawOfDefiniteProportions.massRatio`,
                            defaultMessage: `{first}:{second} {firstRatio}:{secondRatio} by mass`,
                            values: {
                              first: a.firstSymbol,
                              second: a.secondSymbol,
                              firstRatio: a.massRatio[0],
                              secondRatio: a.massRatio[1],
                            },
                          }),
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs`,
                      children: [
                        (0, v.jsx)(`span`, {
                          style: {
                            color: `var(--learning-block-color-primary)`,
                          },
                          children: (0, v.jsx)(t, {
                            id: `learningBlock.lawOfDefiniteProportions.elementPercent`,
                            defaultMessage: `{element} {percent}%`,
                            values: { element: l, percent: d(a.firstPercent) },
                          }),
                        }),
                        (0, v.jsx)(`span`, {
                          style: {
                            color: `var(--learning-block-color-secondary)`,
                          },
                          children: (0, v.jsx)(t, {
                            id: `learningBlock.lawOfDefiniteProportions.elementPercent`,
                            defaultMessage: `{element} {percent}%`,
                            values: { element: u, percent: d(a.secondPercent) },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, v.jsxs)(`div`, {
                  className: `flex flex-col gap-3`,
                  children: [
                    (0, v.jsx)(T, {
                      count: 1,
                      firstFraction: o,
                      firstMass: d(a.firstBaseMass),
                      firstSymbol: a.firstSymbol,
                      label: i.formatMessage({
                        id: `learningBlock.lawOfDefiniteProportions.baseSample`,
                        defaultMessage: `Base sample`,
                      }),
                      secondMass: d(a.secondBaseMass),
                      secondSymbol: a.secondSymbol,
                      total: d(a.baseTotal),
                    }),
                    (0, v.jsx)(T, {
                      count: a.multiplier,
                      firstFraction: o,
                      firstMass: d(a.firstScaledMass),
                      firstSymbol: a.firstSymbol,
                      label: i.formatMessage(
                        {
                          id: `learningBlock.lawOfDefiniteProportions.scaledSample`,
                          defaultMessage: `{multiplier}× sample`,
                        },
                        { multiplier: a.multiplier },
                      ),
                      secondMass: d(a.secondScaledMass),
                      secondSymbol: a.secondSymbol,
                      total: d(a.scaledTotal),
                    }),
                  ],
                }),
              ],
            });
      }),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          a = g(e),
          s = m.indexOf(a.compound),
          c = y.map((e, t) => ({ ...e, ariaLabel: x(i, m[t]) }));
        return (0, v.jsx)(o, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.lawOfDefiniteProportions.controlHelp`,
            defaultMessage: `Change the sample multiplier or choose a different pure compound. Both elemental masses and the total scale together while that compound's mass ratio stays fixed.`,
          }),
          children: (0, v.jsx)(p, {
            inputs: [
              d(`sampleMultiplier`, { min: 1, max: 4, step: 1 }, e, n, {
                sliderStyle: `stepped`,
                variable: i.formatMessage({
                  id: `learningBlock.lawOfDefiniteProportions.sampleSize`,
                  defaultMessage: `Sample size`,
                }),
                unit: `×`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.lawOfDefiniteProportions.sampleSizeAria`,
                  defaultMessage: `Sample-size multiplier`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.lawOfDefiniteProportions.sampleSizeValue`,
                    defaultMessage: `{multiplier} times the base sample`,
                  },
                  { multiplier: a.multiplier },
                ),
                value: a.multiplier,
              }),
              d(`compound`, { min: 0, max: 2, step: 1 }, e, n, {
                options: c,
                variable: i.formatMessage({
                  id: `learningBlock.lawOfDefiniteProportions.compound`,
                  defaultMessage: `Compound`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.lawOfDefiniteProportions.compoundAria`,
                  defaultMessage: `Choose a pure compound`,
                }),
                value: s,
                mapValue: (e) => m[e] ?? `water`,
              }),
            ],
          }),
        });
      }));
  }))();
}
O();
export {
  D as LawOfDefiniteProportionsControls,
  E as LawOfDefiniteProportionsVisualization,
};
//# sourceMappingURL=visualization-dadb9fd9a605.js.map
