import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { i as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as ee, t as _ } from "./svg-arrow-110061980a04.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as x } from "./type-bd9c85267933.js";
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((S = `_shell_1ei16_2`),
      (C = `_map_1ei16_11`),
      (w = `_mass_1ei16_15`),
      (T = `_moles_1ei16_16`),
      (E = `_entities_1ei16_17`),
      (D = `_connector_1ei16_37`),
      (O = `_connectorArrows_1ei16_44`),
      (k = `_standardTopGap_1ei16_51`),
      (A = {
        shell: S,
        map: C,
        mass: w,
        moles: T,
        entities: E,
        connector: D,
        connectorArrows: O,
        standardTopGap: k,
      }));
  }))();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    (x(),
      (M = 6.02214076),
      (N = {
        carbon: { symbol: `C`, molarMass: 12.01, entity: `atoms` },
        copper: { symbol: `Cu`, molarMass: 63.55, entity: `atoms` },
        water: { symbol: `H2O`, molarMass: 18.02, entity: `molecules` },
      }),
      (P = (e) => e === `carbon` || e === `copper` || e === `water`),
      (F = (e) => {
        let t = b.parameters.initial_moles.defaultValue,
          n = Number.isFinite(e.initial_moles)
            ? Math.min(
                b.parameters.initial_moles.max,
                Math.max(b.parameters.initial_moles.min, e.initial_moles),
              )
            : t,
          r = P(e.substance)
            ? e.substance
            : b.parameters.substance.defaultValue,
          i = N[r],
          a = n * M,
          o = Math.floor(Math.log10(a));
        return {
          substance: r,
          symbol: i.symbol,
          entity: i.entity,
          molarMass: i.molarMass,
          moles: n,
          massGrams: n * i.molarMass,
          entityCoefficient: a / 10 ** o,
          entityExponent: 23 + o,
          sampleCount: Math.max(1, Math.round(n * 4)),
        };
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (t(),
      i(),
      f(),
      h(),
      v(),
      u(),
      c(),
      ee(),
      j(),
      x(),
      I(),
      (L = r()),
      (R = [`carbon`, `copper`, `water`]),
      (z = p([
        { value: 0, label: `C` },
        { value: 1, label: `Cu` },
        { value: 2, label: `H₂O` },
      ])),
      (B = `\\div M`),
      (V = `\\times M`),
      (H = `\\times N_A`),
      (U = `\\div N_A`),
      (W = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (G = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (K = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (q = (e, t) => {
        switch (t) {
          case `carbon`:
            return e.formatMessage({
              id: `learningBlock.moleAvogadro.substance.carbon`,
              defaultMessage: `Carbon`,
            });
          case `copper`:
            return e.formatMessage({
              id: `learningBlock.moleAvogadro.substance.copper`,
              defaultMessage: `Copper`,
            });
          case `water`:
            return e.formatMessage({
              id: `learningBlock.moleAvogadro.substance.water`,
              defaultMessage: `Water`,
            });
        }
      }),
      (J = ({ count: e, isMolecule: t }) =>
        (0, L.jsx)(`div`, {
          className: `mx-auto mt-1 flex h-8 w-full max-w-28 flex-wrap content-start justify-center gap-x-0.5 gap-y-0.5`,
          "aria-hidden": !0,
          children: Array.from({ length: e }, (e, n) =>
            (0, L.jsx)(
              `span`,
              {
                className: `relative inline-block h-2.5 w-2.5`,
                children: t
                  ? (0, L.jsxs)(L.Fragment, {
                      children: [
                        (0, L.jsx)(`span`, {
                          className: `absolute top-0 left-1 block h-1.5 w-1.5 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-secondary)`,
                          },
                        }),
                        (0, L.jsx)(`span`, {
                          className: `absolute bottom-0 left-0 block h-1 w-1 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-companion)`,
                          },
                        }),
                        (0, L.jsx)(`span`, {
                          className: `absolute right-0 bottom-0 block h-1 w-1 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-companion)`,
                          },
                        }),
                      ],
                    })
                  : (0, L.jsx)(`span`, {
                      className: `absolute top-0.5 left-0.5 block h-2 w-2 rounded-full`,
                      style: {
                        backgroundColor: `var(--learning-block-color-secondary)`,
                      },
                    }),
              },
              n,
            ),
          ),
        })),
      (Y = ({ forward: e, backward: t }) =>
        (0, L.jsxs)(`div`, {
          className: `flex h-6 w-full shrink-0 flex-row-reverse items-center justify-center gap-2 ${A.connector}`,
          children: [
            (0, L.jsx)(l, {
              className: `text-token-text-primary text-xs font-semibold`,
              latex: e,
            }),
            (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-6 w-6 rotate-90 overflow-visible ${A.connectorArrows}`,
              viewBox: `0 0 64 32`,
              preserveAspectRatio: `none`,
              children: [
                (0, L.jsx)(_, {
                  anchor: { x: 3, y: 9 },
                  toward: { x: 61, y: 9 },
                  size: 1,
                  minLength: 58,
                  maxLength: 58,
                  strokeWidth: 2,
                  color: `var(--learning-block-accent)`,
                }),
                (0, L.jsx)(_, {
                  anchor: { x: 61, y: 23 },
                  toward: { x: 3, y: 23 },
                  size: 1,
                  minLength: 58,
                  maxLength: 58,
                  strokeWidth: 2,
                  color: `var(--learning-block-color-primary)`,
                }),
              ],
            }),
            (0, L.jsx)(l, {
              className: `text-token-text-primary text-xs font-semibold`,
              latex: t,
            }),
          ],
        })),
      (X = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = F(e),
          a = q(r, i.substance),
          o =
            i.entity === `atoms`
              ? r.formatMessage({
                  id: `learningBlock.moleAvogadro.entity.atoms`,
                  defaultMessage: `atoms`,
                })
              : r.formatMessage({
                  id: `learningBlock.moleAvogadro.entity.molecules`,
                  defaultMessage: `molecules`,
                }),
          s = r.formatMessage(
            {
              id: `learningBlock.moleAvogadro.visual.aria`,
              defaultMessage: `{massCount, plural, one {{mass} gram} other {{mass} grams}} of {substance} is {molesCount, plural, one {{moles} mole} other {{moles} moles}} and contains {coefficient} times ten to the power {exponent} {entity}. Molar mass is {molarMassCount, plural, one {{molarMass} gram per mole} other {{molarMass} grams per mole}}. Avogadro's constant is {avogadro} times ten to the power 23 per mole. The particle marks are an illustrative sample.`,
            },
            {
              mass: G(r, i.massGrams),
              massCount: i.massGrams,
              substance: a,
              moles: W(r, i.moles),
              molesCount: i.moles,
              coefficient: K(r, i.entityCoefficient),
              exponent: i.entityExponent,
              entity: o,
              molarMass: G(r, i.molarMass),
              molarMassCount: i.molarMass,
              avogadro: r.formatNumber(M, {
                minimumFractionDigits: 8,
                maximumFractionDigits: 8,
              }),
            },
          );
        if (t === `thumbnail`) {
          let e = Math.min(6, Math.max(2, Math.ceil(i.moles)));
          return (0, L.jsx)(`div`, {
            role: `img`,
            "aria-label": s,
            className: `text-token-text-primary flex h-full w-full items-center justify-center px-1`,
            children: (0, L.jsxs)(`div`, {
              className: `flex w-full items-center justify-center gap-0.5`,
              children: [
                (0, L.jsx)(`span`, {
                  className: `flex h-8 w-4 items-center justify-center rounded-md border`,
                  style: { borderColor: `var(--learning-block-color-primary)` },
                  children: (0, L.jsx)(`span`, {
                    className: `block h-3 w-2 rounded-sm`,
                    style: {
                      backgroundColor: `var(--learning-block-color-primary)`,
                    },
                  }),
                }),
                (0, L.jsx)(`span`, {
                  className: `block h-0.5 w-1`,
                  style: { backgroundColor: `var(--learning-block-accent)` },
                }),
                (0, L.jsx)(`span`, {
                  className: `flex h-8 w-5 items-center justify-center rounded-md border`,
                  style: {
                    borderColor: `var(--learning-block-accent)`,
                    backgroundColor: `var(--learning-block-accent-surface)`,
                  },
                  children: (0, L.jsx)(`span`, {
                    className: `block h-3 w-3 rounded-full`,
                    style: { backgroundColor: `var(--learning-block-accent)` },
                  }),
                }),
                (0, L.jsx)(`span`, {
                  className: `block h-0.5 w-1`,
                  style: { backgroundColor: `var(--learning-block-accent)` },
                }),
                (0, L.jsx)(`span`, {
                  className: `flex h-8 w-6 flex-wrap content-center justify-center gap-0.5 rounded-md border px-0.5`,
                  style: {
                    borderColor: `var(--learning-block-color-secondary)`,
                  },
                  children: Array.from({ length: e }, (e, t) =>
                    (0, L.jsx)(
                      `span`,
                      {
                        className: `block h-1.5 w-1.5 rounded-full`,
                        style: {
                          backgroundColor: `var(--learning-block-color-secondary)`,
                        },
                      },
                      t,
                    ),
                  ),
                }),
              ],
            }),
          });
        }
        return (0, L.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          className: `text-token-text-primary flex h-80 w-full items-center justify-center px-6 pb-6 ${A.shell}`,
          children: (0, L.jsxs)(`div`, {
            className: `flex w-full max-w-2xl flex-col items-stretch justify-center ${A.map}`,
            children: [
              (0, L.jsxs)(`section`, {
                className: `flex h-12 w-full min-w-0 flex-row items-center justify-between rounded-xl border px-3 text-center ${A.mass}`,
                style: {
                  borderColor: `var(--learning-block-color-primary)`,
                  backgroundColor: `var(--bg-secondary)`,
                },
                children: [
                  (0, L.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.moleAvogadro.mass.title`,
                      defaultMessage: `Mass`,
                    }),
                  }),
                  (0, L.jsxs)(`span`, {
                    className: `text-token-text-primary flex flex-wrap items-baseline justify-center gap-x-1 text-lg ${A.standardTopGap}`,
                    children: [
                      (0, L.jsx)(`span`, { children: G(r, i.massGrams) }),
                      (0, L.jsx)(`span`, { children: `g` }),
                    ],
                  }),
                  (0, L.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs ${A.standardTopGap}`,
                    children: a,
                  }),
                ],
              }),
              (0, L.jsx)(Y, { forward: B, backward: V }),
              (0, L.jsxs)(`section`, {
                className: `flex h-12 w-full min-w-0 flex-row items-center justify-between rounded-xl border px-3 text-center ${A.moles}`,
                style: {
                  borderColor: `var(--learning-block-accent)`,
                  backgroundColor: `var(--learning-block-accent-surface)`,
                },
                children: [
                  (0, L.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.moleAvogadro.moles.title`,
                      defaultMessage: `Moles`,
                    }),
                  }),
                  (0, L.jsxs)(`span`, {
                    className: `text-token-text-primary flex flex-wrap items-baseline justify-center gap-x-1 text-lg ${A.standardTopGap}`,
                    children: [
                      (0, L.jsx)(`span`, { children: W(r, i.moles) }),
                      (0, L.jsx)(`span`, { children: `mol` }),
                    ],
                  }),
                ],
              }),
              (0, L.jsx)(Y, { forward: H, backward: U }),
              (0, L.jsxs)(`section`, {
                className: `flex h-32 w-full min-w-0 flex-col items-center justify-center rounded-xl border px-3 py-2 text-center ${A.entities}`,
                style: {
                  borderColor: `var(--learning-block-color-secondary)`,
                  backgroundColor: `var(--bg-secondary)`,
                },
                children: [
                  (0, L.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.moleAvogadro.entities.title`,
                      defaultMessage: `Entities`,
                    }),
                  }),
                  (0, L.jsx)(l, {
                    className: `text-token-text-primary mt-1 text-lg`,
                    latex: `${y(K(r, i.entityCoefficient))}\\times 10^{${i.entityExponent}}`,
                  }),
                  (0, L.jsxs)(`span`, {
                    className: `text-token-text-secondary mt-1 text-xs`,
                    children: [i.symbol, ` `, o],
                  }),
                  (0, L.jsx)(J, {
                    count: i.sampleCount,
                    isMolecule: i.entity === `molecules`,
                  }),
                  (0, L.jsx)(`span`, {
                    className: `text-token-text-tertiary text-xs`,
                    children: r.formatMessage({
                      id: `learningBlock.moleAvogadro.entities.sample`,
                      defaultMessage: `illustrative sample`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = n(),
          r = F(e),
          i = y(G(t, r.molarMass)),
          o = y(
            t.formatNumber(M, {
              minimumFractionDigits: 8,
              maximumFractionDigits: 8,
            }),
          );
        return (0, L.jsx)(s, {
          reserveLines: 2,
          children: (0, L.jsx)(a, {
            format: `katex`,
            content: `\\begin{gathered} M=${i}\\,\\mathrm{g\\,mol^{-1}} \\\\ N_A=${o}\\times 10^{23}\\,\\mathrm{mol^{-1}} \\end{gathered}`,
          }),
        });
      }),
      (Q = ({ values: e, setValues: t }) => {
        let r = n(),
          i = F(e);
        return (0, L.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.moleAvogadro.controls.help`,
            defaultMessage: `Choose a substance and change the amount in moles to compare mass with the number of atoms or molecules.`,
          }),
          children: (0, L.jsx)(g, {
            inputs: [
              m(
                `initial_moles`,
                {
                  min: b.parameters.initial_moles.min,
                  max: b.parameters.initial_moles.max,
                  step: 0.05,
                },
                e,
                t,
                {
                  ...d(r),
                  value: i.moles,
                  unit: `mol`,
                  variable: r.formatMessage({
                    id: `learningBlock.moleAvogadro.controls.amount`,
                    defaultMessage: `Amount`,
                  }),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.moleAvogadro.controls.amountAria`,
                    defaultMessage: `Amount in moles`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.moleAvogadro.controls.amountValue`,
                      defaultMessage: `{molesCount, plural, one {{moles} mole} other {{moles} moles}}`,
                    },
                    { moles: W(r, i.moles), molesCount: i.moles },
                  ),
                },
              ),
              m(`substance`, { min: 0, max: R.length - 1, step: 1 }, e, t, {
                value: R.indexOf(i.substance),
                mapValue: (e) => R[Math.round(e)] ?? R[0],
                options: z,
                variable: r.formatMessage({
                  id: `learningBlock.moleAvogadro.controls.substance`,
                  defaultMessage: `Substance`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.moleAvogadro.controls.substanceAria`,
                  defaultMessage: `Substance`,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export { Z as Caption, Q as Controls, X as Visualization };
//# sourceMappingURL=visualization-86fd6fa31b21.js.map
