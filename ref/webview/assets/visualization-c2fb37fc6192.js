import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { i as y, n as b, r as x, t as S } from "./model-a088736870ca.js";
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (u(),
      r(),
      o(),
      f(),
      h(),
      _(),
      y(),
      (C = a()),
      (w = p([
        { value: 0, label: `H₂+Cl₂→2HCl` },
        { value: 1, label: `2HCl→H₂+Cl₂` },
      ])),
      (T = `flex h-6 min-w-6 items-center justify-center rounded-full border border-token-border-default bg-token-bg-primary px-1 text-xs font-semibold text-token-text-primary`),
      (E = ({ molecules: e, active: t }) =>
        (0, C.jsx)(`div`, {
          className: `flex items-center gap-1 ${t ? `opacity-100` : `opacity-70`}`,
          children: e.map((e, t) =>
            (0, C.jsxs)(
              `div`,
              {
                className: `flex items-center gap-1`,
                children: [
                  t > 0
                    ? (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: `+`,
                      })
                    : null,
                  e.count > 1
                    ? (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: e.count,
                      })
                    : null,
                  (0, C.jsx)(`span`, { className: T, children: e.left }),
                  (0, C.jsx)(`span`, {
                    className: `flex w-4 flex-col gap-[2px]`,
                    children: Array.from({ length: e.order }, (e, t) =>
                      (0, C.jsx)(
                        `span`,
                        {
                          className: `h-px w-full bg-[var(--learning-block-color-primary)]`,
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, C.jsx)(`span`, { className: T, children: e.right }),
                ],
              },
              `${e.left}-${e.right}-${t}`,
            ),
          ),
        })),
      (D = ({ bonds: e, intl: t, kind: r, total: i }) =>
        (0, C.jsxs)(`div`, {
          className: `flex flex-col gap-0.5 text-xs leading-4`,
          children: [
            (0, C.jsx)(`span`, {
              className: `text-token-text-primary font-semibold`,
              children:
                r === `break`
                  ? (0, C.jsx)(n, {
                      id: `learningBlock.bondEnthalpy.breakLabel`,
                      defaultMessage: `Break`,
                    })
                  : (0, C.jsx)(n, {
                      id: `learningBlock.bondEnthalpy.formLabel`,
                      defaultMessage: `Form`,
                    }),
            }),
            e.map(({ bond: e, count: n, enthalpy: r }, i) =>
              (0, C.jsxs)(
                `span`,
                {
                  className: `text-token-text-secondary whitespace-nowrap`,
                  children: [
                    i > 0 ? `+ ` : ``,
                    t.formatNumber(n),
                    ` × `,
                    e,
                    ` · `,
                    t.formatNumber(r),
                  ],
                },
                `${e}-${n}`,
              ),
            ),
            (0, C.jsxs)(`span`, {
              className:
                r === `break`
                  ? `font-semibold text-[var(--learning-block-color-companion)]`
                  : `font-semibold text-[var(--learning-block-color-primary)]`,
              children: [
                r === `break` ? `+` : `−`,
                t.formatNumber(i),
                ` kJ mol⁻¹`,
              ],
            }),
          ],
        })),
      (O = ({ intl: e, model: t }) => {
        let r = 184 / S,
          i = 66 + t.breakingTotal * r,
          a = 66 + t.formingTotal * r,
          o = t.isExothermic ? 150 : 200,
          s = t.isExothermic ? 210 : 260,
          c = `ΔH ≈ ${t.deltaH > 0 ? `+` : `−`}${e.formatNumber(Math.abs(t.deltaH))}`;
        return (0, C.jsxs)(`div`, {
          className: `relative h-[280px] w-full`,
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 360 280`,
              children: [
                (0, C.jsx)(v, {
                  from: { x: 18, y: 262 },
                  to: { x: 18, y: 52 },
                  variant: `roundedArrowAccent`,
                  color: `var(--text-tertiary)`,
                  strokeWidth: 1.5,
                }),
                (0, C.jsx)(v, {
                  from: { x: 34, y: 66 },
                  to: { x: 342, y: 66 },
                  variant: `guideDashed`,
                  opacity: 0.55,
                }),
                (0, C.jsx)(v, {
                  from: { x: 38, y: i },
                  to: { x: 38, y: 73 },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-color-companion)`,
                  strokeWidth: t.stage === 1 ? 3 : 2,
                }),
                (0, C.jsx)(v, {
                  from: { x: 322, y: 73 },
                  to: { x: 322, y: a },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-color-primary)`,
                  strokeWidth: t.stage === 2 ? 3 : 2,
                }),
                (0, C.jsx)(v, {
                  from: { x: 38, y: i },
                  to: { x: 250, y: i },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 1.5,
                }),
                (0, C.jsx)(v, {
                  from: { x: 110, y: a },
                  to: { x: 322, y: a },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 1.5,
                }),
                (0, C.jsx)(v, {
                  from: { x: o, y: i },
                  to: { x: s, y: a },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-accent)`,
                  strokeWidth: t.stage === 2 ? 2.5 : 2,
                  label: c,
                  labelColor: `var(--text-primary)`,
                  labelOffsetPx: 12,
                  labelOrientation: `follow`,
                  labelPlacement: t.isExothermic ? `above` : `below`,
                  labelClampBounds: {
                    left: 60,
                    right: 300,
                    top: 136,
                    bottom: 268,
                  },
                }),
              ],
            }),
            (0, C.jsx)(`span`, {
              className: `text-token-text-tertiary absolute top-1/2 left-0 text-xs font-semibold`,
              style: {
                writingMode: `vertical-rl`,
                transform: `translateY(-50%) rotate(180deg)`,
              },
              children: (0, C.jsx)(n, {
                id: `learningBlock.bondEnthalpy.enthalpyAxis`,
                defaultMessage: `Enthalpy`,
              }),
            }),
            (0, C.jsxs)(`div`, {
              className: `absolute top-0 left-1/2 flex w-[68%] -translate-x-1/2 flex-col items-center gap-1 text-center`,
              children: [
                (0, C.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs leading-4 font-semibold`,
                  children: (0, C.jsx)(n, {
                    id: `learningBlock.bondEnthalpy.separatedAtoms`,
                    defaultMessage: `Separated gaseous atoms`,
                  }),
                }),
                (0, C.jsx)(`div`, {
                  className: `flex items-center gap-1.5 ${t.stage === 1 ? `opacity-100` : `opacity-70`}`,
                  children: t.atoms.map((e, t) =>
                    (0, C.jsx)(
                      `span`,
                      { className: T, children: e },
                      `${e}-${t}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, C.jsxs)(`div`, {
              className: `absolute flex flex-col items-start gap-0.5`,
              style: {
                left: `${(46 / 360) * 100}%`,
                top: i - (t.isExothermic ? 47 : 24),
              },
              children: [
                t.isExothermic
                  ? (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.reactants`,
                        defaultMessage: `Reactants (g)`,
                      }),
                    })
                  : null,
                (0, C.jsx)(E, {
                  molecules: t.reactants,
                  active: t.stage === 0,
                }),
                t.isExothermic
                  ? null
                  : (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.reactants`,
                        defaultMessage: `Reactants (g)`,
                      }),
                    }),
              ],
            }),
            (0, C.jsxs)(`div`, {
              className: `absolute flex flex-col items-end gap-0.5`,
              style: {
                right: `${(46 / 360) * 100}%`,
                top: a - (t.isExothermic ? 24 : 47),
              },
              children: [
                t.isExothermic
                  ? null
                  : (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.products`,
                        defaultMessage: `Products (g)`,
                      }),
                    }),
                (0, C.jsx)(E, { molecules: t.products, active: t.stage === 2 }),
                t.isExothermic
                  ? (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.products`,
                        defaultMessage: `Products (g)`,
                      }),
                    })
                  : null,
              ],
            }),
            (0, C.jsx)(`div`, {
              className: `absolute text-left`,
              style: { left: `${(50 / 360) * 100}%`, top: 76 },
              children: (0, C.jsx)(D, {
                bonds: t.broken,
                intl: e,
                kind: `break`,
                total: t.breakingTotal,
              }),
            }),
            (0, C.jsx)(`div`, {
              className: `absolute text-right`,
              style: { right: `${(50 / 360) * 100}%`, top: 76 },
              children: (0, C.jsx)(D, {
                bonds: t.formed,
                intl: e,
                kind: `form`,
                total: t.formingTotal,
              }),
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: n = `standard` }) => {
        let r = i(),
          a = x(e),
          o = r.formatMessage(
            a.isExothermic
              ? t({
                  id: `learningBlock.bondEnthalpy.direction.exothermic`,
                  defaultMessage: `exothermic`,
                })
              : t({
                  id: `learningBlock.bondEnthalpy.direction.endothermic`,
                  defaultMessage: `endothermic`,
                }),
          ),
          s = r.formatMessage(
            a.stage === 0
              ? t({
                  id: `learningBlock.bondEnthalpy.stage.reactants`,
                  defaultMessage: `reactants`,
                })
              : a.stage === 1
                ? t({
                    id: `learningBlock.bondEnthalpy.stage.atoms`,
                    defaultMessage: `separated gaseous atoms`,
                  })
                : t({
                    id: `learningBlock.bondEnthalpy.stage.products`,
                    defaultMessage: `products`,
                  }),
          ),
          c = r.formatMessage(
            {
              id: `learningBlock.bondEnthalpy.visualizationAria`,
              defaultMessage: `Bond-enthalpy cycle for {reaction}. Breaking requires {breakingCount, plural, one {{breaking} kilojoule per mole} other {{breaking} kilojoules per mole}}, forming releases {formingCount, plural, one {{forming} kilojoule per mole} other {{forming} kilojoules per mole}}, so the estimated reaction enthalpy is {deltaHCount, plural, one {{deltaH} kilojoule per mole} other {{deltaH} kilojoules per mole}} and the reaction is {direction}. Current state: {stage}.`,
            },
            {
              breakingCount: d(a.breakingTotal, { maximumFractionDigits: 3 }),
              formingCount: d(a.formingTotal, { maximumFractionDigits: 3 }),
              deltaHCount: d(a.deltaH, { maximumFractionDigits: 3 }),
              reaction: a.initialReaction,
              breaking: r.formatNumber(a.breakingTotal),
              forming: r.formatNumber(a.formingTotal),
              deltaH: r.formatNumber(a.deltaH, { signDisplay: `always` }),
              direction: o,
              stage: s,
            },
          );
        if (n === `thumbnail`) {
          let e = 54 / S,
            t = 16 + a.breakingTotal * e,
            n = 16 + a.formingTotal * e;
          return (0, C.jsxs)(`div`, {
            "aria-label": c,
            className: `text-token-text-primary relative mx-auto h-20 w-20 overflow-hidden`,
            role: `img`,
            children: [
              (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 80 80`,
                children: [
                  (0, C.jsx)(v, {
                    from: { x: 8, y: 16 },
                    to: { x: 72, y: 16 },
                    variant: `guideDashed`,
                    opacity: 0.6,
                  }),
                  (0, C.jsx)(v, {
                    from: { x: 18, y: t },
                    to: { x: 18, y: 20 },
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-color-companion)`,
                    strokeWidth: a.stage === 1 ? 2.5 : 2,
                  }),
                  (0, C.jsx)(v, {
                    from: { x: 62, y: 20 },
                    to: { x: 62, y: n },
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-color-primary)`,
                    strokeWidth: a.stage === 2 ? 2.5 : 2,
                  }),
                  (0, C.jsx)(v, {
                    from: { x: 18, y: t },
                    to: { x: 32, y: t },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                  }),
                  (0, C.jsx)(v, {
                    from: { x: 48, y: n },
                    to: { x: 62, y: n },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                  }),
                  (0, C.jsx)(v, {
                    from: { x: 32, y: t },
                    to: { x: 48, y: n },
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-accent)`,
                  }),
                ],
              }),
              (0, C.jsx)(`div`, {
                className: `absolute top-0.5 left-1/2 flex -translate-x-1/2 gap-0.5`,
                children: a.atoms.map((e, t) =>
                  (0, C.jsx)(
                    `span`,
                    {
                      className: `border-token-border-default bg-token-bg-primary h-2.5 w-2.5 rounded-full border`,
                    },
                    `${e}-${t}`,
                  ),
                ),
              }),
            ],
          });
        }
        return (0, C.jsx)(`div`, {
          "aria-label": c,
          className: `text-token-text-primary mx-auto flex w-full max-w-[760px] items-center justify-center px-6 pb-4 sm:px-8 sm:py-2`,
          role: `img`,
          children: (0, C.jsx)(`div`, {
            className: `w-full`,
            children: (0, C.jsx)(O, { intl: r, model: a }),
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let n = i(),
          r = x(e),
          a = p([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.bondEnthalpy.stageOption.reactants`,
                defaultMessage: `Reactants`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.bondEnthalpy.stageOption.atoms`,
                defaultMessage: `Atoms (g)`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.bondEnthalpy.stageOption.products`,
                defaultMessage: `Products`,
              }),
            },
          ]);
        return (0, C.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.bondEnthalpy.controlHelp`,
            defaultMessage: `Choose a balanced gas-phase reaction and a state in the bond-enthalpy route.`,
          }),
          children: (0, C.jsx)(g, {
            inputs: [
              m(`initialReaction`, { min: 0, max: 1, step: 1 }, r, t, {
                value: b.indexOf(r.initialReaction),
                options: w,
                mapValue: (e) => b[e] ?? b[0],
                ariaLabel: n.formatMessage({
                  id: `learningBlock.bondEnthalpy.reactionControl`,
                  defaultMessage: `Reaction`,
                }),
                variable: ``,
              }),
              m(`stage`, { min: 0, max: 2, step: 1 }, r, t, {
                options: a,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.bondEnthalpy.routeControl`,
                  defaultMessage: `Hess-law state`,
                }),
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = i(),
          r = x(e),
          a = t.formatNumber(r.breakingTotal),
          o = t.formatNumber(r.formingTotal),
          c = `\\Delta H \\approx ${a}-${o}=${`${r.deltaH > 0 ? `+` : `-`}${t.formatNumber(Math.abs(r.deltaH))}`}\\ \\mathrm{kJ\\,mol^{-1}}`;
        return r.stage === 2
          ? (0, C.jsxs)(l, {
              reserveLines: 3,
              children: [
                (0, C.jsx)(s, { content: c, format: `katex` }),
                (0, C.jsx)(s, {
                  content: r.isExothermic
                    ? (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.caption.products.exothermicTitle`,
                        defaultMessage: `Exothermic estimate`,
                      })
                    : (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.caption.products.endothermicTitle`,
                        defaultMessage: `Endothermic estimate`,
                      }),
                  variant: `title`,
                }),
                (0, C.jsx)(s, {
                  content: r.isExothermic
                    ? (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.caption.products.exothermic`,
                        defaultMessage: `Bond formation releases {forming} kJ mol⁻¹`,
                        values: { forming: o },
                      })
                    : (0, C.jsx)(n, {
                        id: `learningBlock.bondEnthalpy.caption.products.endothermic`,
                        defaultMessage: `Bond formation releases {forming} kJ mol⁻¹`,
                        values: { forming: o },
                      }),
                }),
              ],
            })
          : (0, C.jsxs)(l, {
              reserveLines: 3,
              children: [
                (0, C.jsx)(s, {
                  content:
                    r.stage === 0
                      ? (0, C.jsx)(n, {
                          id: `learningBlock.bondEnthalpy.caption.reactants.title`,
                          defaultMessage: `Count the reactant bonds`,
                        })
                      : (0, C.jsx)(n, {
                          id: `learningBlock.bondEnthalpy.caption.atoms.title`,
                          defaultMessage: `Bond breaking absorbs energy`,
                        }),
                  variant: `title`,
                }),
                (0, C.jsx)(s, {
                  content:
                    r.stage === 0
                      ? (0, C.jsx)(n, {
                          id: `learningBlock.bondEnthalpy.caption.reactants.body`,
                          defaultMessage: `Average gas-phase values give {breaking} kJ mol⁻¹ to break`,
                          values: { breaking: a },
                        })
                      : (0, C.jsx)(n, {
                          id: `learningBlock.bondEnthalpy.caption.atoms.body`,
                          defaultMessage: `{breaking} kJ mol⁻¹ is absorbed; the atom count stays balanced`,
                          values: { breaking: a },
                        }),
                }),
              ],
            });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-c2fb37fc6192.js.map
