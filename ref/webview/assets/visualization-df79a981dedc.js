import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./escape-latex-text-77b4ee5f398b.js";
import { n as h, t as g } from "./type-e8c4aa2e5b51.js";
var _, v, y;
function b() {
  return (b = e(() => {
    (g(),
      (_ = h.parameters.initial_concentration_molar),
      (v = 20),
      (y = (e) => {
        let t = e.initial_concentration_molar,
          n = Number.isFinite(t)
            ? Math.min(_.max, Math.max(_.min, t))
            : _.defaultValue,
          r = Math.round((n / _.max) * v);
        return {
          concentrationMolar: n,
          units: r,
          weakIonized: Math.max(1, Math.floor(Math.sqrt(r))),
        };
      }));
  }))();
}
var x, S, C, w;
function T() {
  return (T = e(() => {
    ((x = `_vessel_h3vj7_1`),
      (S = `_particle_h3vj7_5`),
      (C = `_intact_h3vj7_10`),
      (w = { vessel: x, particle: S, intact: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (t(),
      i(),
      d(),
      p(),
      c(),
      b(),
      g(),
      T(),
      (E = r()),
      (D = h.parameters.initial_concentration_molar),
      (O = (D.max - D.min) / 3),
      (k = [
        3, 26, 35, 11, 7, 22, 38, 14, 29, 1, 18, 32, 25, 5, 10, 37, 30, 16, 8,
        21, 39, 12, 0, 28, 34, 19, 6, 24, 36, 13, 4, 27, 31, 17, 9, 23, 33, 15,
        2, 20,
      ]),
      (A = [1, 11, 6, 16, 3, 9, 14, 0, 12, 5, 17, 7, 13, 2, 10, 15, 4, 8]),
      (j = ({ species: e, thumbnail: t = !1 }) =>
        e === `hydronium`
          ? (0, E.jsx)(`span`, {
              className: `block rounded-full bg-[var(--learning-block-color-primary)] ring-1 ring-[var(--learning-block-visualization-surface,var(--bg-primary))] ${t ? `size-1.5` : w.particle}`,
            })
          : e === `conjugateBase`
            ? (0, E.jsx)(`span`, {
                className: `border-token-border-heavy block rounded-full border bg-[var(--learning-block-color-companion)] ring-1 ring-[var(--learning-block-visualization-surface,var(--bg-primary))] ${t ? `size-1.5` : w.particle}`,
              })
            : (0, E.jsxs)(`span`, {
                className: `border-token-border-heavy bg-token-bg-primary inline-flex items-center justify-between rounded-full border ${t ? `h-1.5 w-2.5 px-px` : `${w.intact} px-0.5`}`,
                children: [
                  (0, E.jsx)(`span`, {
                    className: `rounded-full bg-[var(--learning-block-color-primary)] ${t ? `size-0.5` : `size-1.5`}`,
                  }),
                  (0, E.jsx)(`span`, {
                    className: `rounded-full bg-[var(--learning-block-color-companion)] ${t ? `size-0.5` : `size-1.5`}`,
                  }),
                ],
              })),
      (M = ({ units: e, ionized: t, thumbnail: n = !1 }) => {
        let r = Array.from({ length: e }, (e, n) =>
            n < t ? [`hydronium`, `conjugateBase`] : [`intact`],
          ).flat(),
          i = n ? 3 : 5,
          a = n ? 6 : 8,
          o = n ? A : k;
        return (0, E.jsx)(`div`, {
          className: `relative size-full`,
          "aria-hidden": `true`,
          children: r.map((e, t) => {
            let r = o[t],
              s = r % i,
              c = Math.floor(r / i);
            return (0, E.jsx)(
              `span`,
              {
                className: `absolute -translate-x-1/2 -translate-y-1/2`,
                style: {
                  left: `${((s + 0.5) / i) * 100}%`,
                  top: `${((c + 0.5) / a) * 100}%`,
                },
                children: (0, E.jsx)(j, { species: e, thumbnail: n }),
              },
              `${e}-${t}`,
            );
          }),
        });
      }),
      (N = () =>
        (0, E.jsxs)(`div`, {
          className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
          children: [
            (0, E.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [
                (0, E.jsx)(j, { species: `hydronium` }),
                (0, E.jsx)(l, { latex: `H_3O^+` }),
              ],
            }),
            (0, E.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [
                (0, E.jsx)(j, { species: `conjugateBase` }),
                (0, E.jsx)(l, { latex: `A^-` }),
              ],
            }),
            (0, E.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [
                (0, E.jsx)(j, { species: `intact` }),
                (0, E.jsx)(l, { latex: `HA` }),
              ],
            }),
          ],
        })),
      (P = ({ title: e, units: t, ionized: n }) =>
        (0, E.jsxs)(`section`, {
          className: `flex min-w-0 flex-1 flex-col items-center gap-2`,
          children: [
            (0, E.jsx)(`div`, {
              className: `text-token-text-primary text-center text-xs font-semibold`,
              children: e,
            }),
            (0, E.jsxs)(`div`, {
              className: `${w.vessel} border-token-border-heavy relative w-full border-x border-b px-1.5 pt-2 pb-1.5`,
              children: [
                (0, E.jsx)(`div`, {
                  className: `border-token-border-default absolute inset-x-0 top-0 border-t`,
                }),
                (0, E.jsx)(M, { units: t, ionized: n }),
              ],
            }),
          ],
        })),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          a = r.formatNumber(i.concentrationMolar, {
            maximumFractionDigits: 4,
          }),
          o = r.formatMessage({
            id: `learning_blocks.strong_vs_weak_acid.visual.strong`,
            defaultMessage: `Strong acid`,
          }),
          s = r.formatMessage({
            id: `learning_blocks.strong_vs_weak_acid.visual.weak`,
            defaultMessage: `Weak acid`,
          });
        if (t === `thumbnail`) {
          let e = Math.max(4, Math.round(i.units * 0.4)),
            t = Math.max(1, Math.round((i.weakIonized / i.units) * e));
          return (0, E.jsxs)(`div`, {
            className: `text-token-text-primary flex size-full min-h-0 min-w-0 items-stretch gap-1 p-1.5`,
            role: `img`,
            "aria-label": r.formatMessage(
              {
                id: `learning_blocks.strong_vs_weak_acid.thumbnail.aria`,
                defaultMessage: `At {concentration} molar, the strong acid shows separated ions and the weak acid shows mostly intact molecules with a few ions`,
              },
              { concentration: a },
            ),
            children: [
              (0, E.jsx)(`div`, {
                className: `border-token-border-heavy min-w-0 flex-1 border-x border-b px-0.5 pt-1 pb-0.5`,
                children: (0, E.jsx)(M, {
                  units: e,
                  ionized: e,
                  thumbnail: !0,
                }),
              }),
              (0, E.jsx)(`div`, {
                className: `border-token-border-heavy min-w-0 flex-1 border-x border-b px-0.5 pt-1 pb-0.5`,
                children: (0, E.jsx)(M, {
                  units: e,
                  ionized: t,
                  thumbnail: !0,
                }),
              }),
            ],
          });
        }
        return (0, E.jsxs)(`div`, {
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary mx-auto flex w-full min-w-0 flex-col gap-3 px-6 pb-6`,
          role: `img`,
          "aria-label": r.formatMessage(
            {
              id: `learning_blocks.strong_vs_weak_acid.visual.aria`,
              defaultMessage: `Two equal-volume acid solutions at {concentration} molar with {units} starting formula units each. The strong acid ionizes completely: HA plus water yields {units} hydronium and {units} conjugate-base ions, giving more hydronium and lower pH. The weak acid is in reversible equilibrium with {weakIonized} of each ion and {intact} intact HA molecules, giving less hydronium and higher pH.`,
            },
            {
              concentration: a,
              units: i.units,
              weakIonized: i.weakIonized,
              intact: i.units - i.weakIonized,
            },
          ),
          children: [
            (0, E.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs`,
              children: r.formatMessage(
                {
                  id: `learning_blocks.strong_vs_weak_acid.visual.equal_amount`,
                  defaultMessage: `Equal volume · {concentration} M · {units} starting units each`,
                },
                { concentration: a, units: i.units },
              ),
            }),
            (0, E.jsxs)(`div`, {
              className: `flex min-w-0 items-start gap-3 sm:gap-8`,
              children: [
                (0, E.jsx)(P, { title: o, units: i.units, ionized: i.units }),
                (0, E.jsx)(P, {
                  title: s,
                  units: i.units,
                  ionized: i.weakIonized,
                }),
              ],
            }),
            (0, E.jsx)(N, {}),
          ],
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e),
          a = r.formatNumber(i.concentrationMolar, {
            maximumFractionDigits: 4,
          });
        return (0, E.jsx)(o, {
          children: (0, E.jsx)(f, {
            inputs: [
              u(
                `initial_concentration_molar`,
                { min: D.min, max: D.max, step: O, unit: `M` },
                e,
                t,
                {
                  value: i.concentrationMolar,
                  showValueInput: !1,
                  variable: r.formatMessage({
                    id: `learning_blocks.strong_vs_weak_acid.control.label`,
                    defaultMessage: `Concentration`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learning_blocks.strong_vs_weak_acid.control.aria`,
                    defaultMessage: `Shared acid concentration`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learning_blocks.strong_vs_weak_acid.control.value`,
                      defaultMessage: `{concentration} molar in both vessels`,
                    },
                    { concentration: a },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = n(),
          r = y(e),
          i = t.formatMessage({
            id: `learning_blocks.strong_vs_weak_acid.caption.strong`,
            defaultMessage: `Strong`,
          }),
          o = t.formatMessage({
            id: `learning_blocks.strong_vs_weak_acid.caption.weak`,
            defaultMessage: `Weak`,
          });
        return (0, E.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(a, {
              format: `katex`,
              content: `${m(i)}\\colon\\ HA + H_2O \\rightarrow H_3O^+ + A^-`,
            }),
            (0, E.jsx)(a, {
              format: `katex`,
              content: `${m(o)}\\colon\\ HA + H_2O \\rightleftharpoons H_3O^+ + A^-`,
            }),
            (0, E.jsx)(a, {
              content: t.formatMessage(
                {
                  id: `learning_blocks.strong_vs_weak_acid.caption`,
                  defaultMessage: `Strong: {units} of {units} ionized, lower pH · Weak: {weak} of {units} ionized, higher pH`,
                },
                { weak: r.weakIonized, units: r.units },
              ),
            }),
          ],
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-df79a981dedc.js.map
