import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./model-6d69b6507959.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (a(),
      t(),
      o(),
      f(),
      m(),
      u(),
      g(),
      v(),
      (b = r()),
      (x = p([
        { value: 0, label: `NaCl` },
        { value: 1, label: `MgCl₂` },
      ])),
      (S = (e, t) => `${e < 0 ? `−` : `+`}${t.formatNumber(Math.abs(e))}`),
      (C = (e, t) =>
        `${e < 0 ? `-` : `+`}${t.formatNumber(Math.abs(e), { useGrouping: !1 })}`),
      (w = ({ latex: e, top: t, active: n }) =>
        (0, b.jsx)(`div`, {
          className: `absolute left-[7%] flex max-w-[67%] -translate-y-1/2 items-center pe-1 text-xs ${n ? `text-token-text-primary` : `text-token-text-secondary`}`,
          style: { top: `${(t / 240) * 100}%` },
          children: (0, b.jsx)(d, { className: `whitespace-nowrap`, latex: e }),
        })),
      (T = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          { state: a, chemical: o, energyLevels: s, steps: c } = i,
          l = t === `thumbnail`,
          u = a.compound === `MgCl2`,
          f = a.lattice_convention === `formation`,
          p = a.stage,
          m = Object.values(s),
          h = Math.min(...m),
          g = Math.max(...m),
          v = l ? 12 : 14,
          x = l ? 224 : 226,
          C = (e) => v + ((g - e) / (g - h)) * (x - v),
          T = {
            solid: C(s.solid),
            elements: C(s.elements),
            metalGas: C(s.metalGas),
            atoms: C(s.atoms),
            firstIon: C(s.firstIon),
            bareIons: C(s.bareIons),
            ions: C(s.ions),
          },
          E = (e) =>
            e === p
              ? `var(--learning-block-accent)`
              : e < p
                ? `var(--learning-block-color-primary)`
                : `var(--text-tertiary)`,
          D = (e) => (e <= p ? 1 : l ? 0.58 : 0.44),
          O = (e, t, n, r) =>
            (0, b.jsx)(
              _,
              {
                from: { x: e, y: t },
                to: { x: e, y: n },
                variant: `roundedArrowAccent`,
                color: E(r),
                strokeWidth: r === p ? 2.5 : 1.8,
                opacity: D(r),
              },
              `${e}-${t}-${n}`,
            ),
          k = [
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.elements`,
              defaultMessage: `Elements and formation`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.atomization`,
              defaultMessage: `Atomization`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.ionization`,
              defaultMessage: `Ionization`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.electronAffinity`,
              defaultMessage: `Electron affinity`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.lattice`,
              defaultMessage: `Lattice step and completed cycle`,
            }),
          ][p],
          A = u
            ? r.formatMessage({
                id: `learningBlock.bornHaberCycle.compound.magnesiumChloride`,
                defaultMessage: `magnesium chloride`,
              })
            : r.formatMessage({
                id: `learningBlock.bornHaberCycle.compound.sodiumChloride`,
                defaultMessage: `sodium chloride`,
              }),
          j = f
            ? r.formatMessage({
                id: `learningBlock.bornHaberCycle.convention.formationAria`,
                defaultMessage: `formation`,
              })
            : r.formatMessage({
                id: `learningBlock.bornHaberCycle.convention.dissociationAria`,
                defaultMessage: `dissociation`,
              }),
          M = r.formatMessage(
            {
              id: `learningBlock.bornHaberCycle.visualAria`,
              defaultMessage: `Born-Haber cycle for {compound}. The selected stage is {stage}. Direct formation is {formationCount, plural, one {{formation} kilojoule per mole} other {{formation} kilojoules per mole}}; lattice {convention} is {latticeCount, plural, one {{lattice} kilojoule per mole} other {{lattice} kilojoules per mole}}.`,
            },
            {
              formationCount: i.data.formation,
              latticeCount: f ? i.data.latticeFormation : i.latticeMagnitude,
              compound: A,
              stage: k,
              formation: S(i.data.formation, r),
              convention: j,
              lattice: S(f ? i.data.latticeFormation : i.latticeMagnitude, r),
            },
          ),
          N =
            p === 0
              ? [
                  {
                    key: `formation`,
                    latex: `\\Delta H_f^\\circ`,
                    value: i.data.formation,
                    stage: 0,
                  },
                ]
              : p === 4
                ? c
                : c.filter((e) => e.stage === p),
          P =
            p === 0
              ? [`elements`, `solid`]
              : p === 1
                ? [`elements`, `atoms`, `solid`]
                : p === 2
                  ? u
                    ? [`elements`, `atoms`, `firstIon`, `bareIons`, `solid`]
                    : [`elements`, `atoms`, `firstIon`, `solid`]
                  : p === 3
                    ? u
                      ? [`elements`, `bareIons`, `ions`, `solid`]
                      : [`elements`, `firstIon`, `ions`, `solid`]
                    : u
                      ? [
                          `elements`,
                          `atoms`,
                          `firstIon`,
                          `bareIons`,
                          `ions`,
                          `solid`,
                        ]
                      : [`elements`, `atoms`, `firstIon`, `ions`, `solid`],
          F = Array.from(new Set(Object.values(T)));
        return (0, b.jsx)(`div`, {
          className: `text-token-text-primary relative w-full`,
          "data-learning-block-wide-width": `full`,
          "data-born-haber-cycle": `true`,
          style: { height: l ? 80 : 260 },
          role: `img`,
          "aria-label": M,
          children: (0, b.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full flex-col ${l ? `px-2 py-2` : `px-6 pb-6`}`,
            children: [
              l
                ? null
                : (0, b.jsx)(`div`, {
                    className: `mb-2 flex min-h-[34px] flex-wrap items-start justify-center gap-x-3 gap-y-1`,
                    "data-born-haber-terms": `true`,
                    "data-term-count": N.length,
                    children: N.map((e) => {
                      let t = e.stage === p;
                      return (0, b.jsxs)(
                        `div`,
                        {
                          className: `min-w-[42px] border-b pb-0.5 text-center text-xs ${t ? `text-token-text-primary border-[var(--learning-block-accent)]` : `text-token-text-secondary border-[var(--learning-block-color-primary)]`}`,
                          children: [
                            (0, b.jsx)(d, {
                              className: `block`,
                              latex: e.latex,
                            }),
                            (0, b.jsx)(`span`, {
                              className: `block`,
                              children: S(e.value, r),
                            }),
                          ],
                        },
                        e.key,
                      );
                    }),
                  }),
              (0, b.jsxs)(`div`, {
                className: `relative min-h-0 flex-1`,
                children: [
                  (0, b.jsxs)(`svg`, {
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 800 240`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    children: [
                      (0, b.jsx)(_, {
                        from: { x: 16, y: 230 },
                        to: { x: 16, y: 8 },
                        variant: `roundedArrowAccent`,
                        color: `var(--text-tertiary)`,
                        strokeWidth: 1.6,
                      }),
                      F.map((e) =>
                        (0, b.jsx)(
                          _,
                          {
                            from: { x: l ? 44 : 392, y: e },
                            to: { x: 784, y: e },
                            variant: `guideDashed`,
                            color: `var(--text-secondary)`,
                            strokeWidth: 1,
                            opacity: 0.3,
                          },
                          e,
                        ),
                      ),
                      O(476, T.elements, T.metalGas, 1),
                      O(532, T.metalGas, T.atoms, 1),
                      O(588, T.atoms, T.firstIon, 2),
                      u ? O(644, T.firstIon, T.bareIons, 2) : null,
                      O(u ? 700 : 660, u ? T.bareIons : T.firstIon, T.ions, 3),
                      O(764, f ? T.ions : T.solid, f ? T.solid : T.ions, 4),
                      (0, b.jsx)(_, {
                        from: { x: 416, y: T.elements },
                        to: { x: 416, y: T.solid },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-companion)`,
                        strokeWidth: p === 0 ? 2.5 : 1.8,
                        opacity: p === 0 || p === 4 ? 1 : 0.68,
                      }),
                    ],
                  }),
                  l
                    ? (0, b.jsx)(`div`, {
                        className: `text-token-text-primary absolute right-0 bottom-0 text-xs font-semibold`,
                        children: u ? `MgCl₂` : `NaCl`,
                      })
                    : (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(`div`, {
                            className: `text-token-text-secondary absolute top-2 left-0 text-xs`,
                            style: {
                              writingMode: `vertical-rl`,
                              transform: `rotate(180deg)`,
                            },
                            children: r.formatMessage({
                              id: `learningBlock.bornHaberCycle.enthalpyAxis`,
                              defaultMessage: `enthalpy`,
                            }),
                          }),
                          P.map((e) =>
                            (0, b.jsx)(
                              w,
                              {
                                latex: o[e],
                                top: T[e],
                                active:
                                  e === `solid` ||
                                  e === `elements` ||
                                  (p === 1 && e === `atoms`) ||
                                  (p === 2 &&
                                    (e === `firstIon` || e === `bareIons`)) ||
                                  (p === 3 && e === `ions`) ||
                                  p === 4,
                              },
                              e,
                            ),
                          ),
                        ],
                      }),
                ],
              }),
            ],
          }),
        });
      }),
      (E = ({ values: e, setValues: t }) => {
        let r = n(),
          { state: a } = y(e),
          o = p([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.bornHaberCycle.convention.formation`,
                defaultMessage: `Formation`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.bornHaberCycle.convention.dissociation`,
                defaultMessage: `Dissociation`,
              }),
            },
          ]),
          s = [
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.elements`,
              defaultMessage: `Elements and formation`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.atomization`,
              defaultMessage: `Atomization`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.ionization`,
              defaultMessage: `Ionization`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.electronAffinity`,
              defaultMessage: `Electron affinity`,
            }),
            r.formatMessage({
              id: `learningBlock.bornHaberCycle.stage.lattice`,
              defaultMessage: `Lattice step and completed cycle`,
            }),
          ];
        return (0, b.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.bornHaberCycle.controlsHelp`,
            defaultMessage: `Choose an ionic compound and a lattice-enthalpy convention, then move through the thermochemical route.`,
          }),
          children: (0, b.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: +(a.compound === `MgCl2`),
                options: x,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.bornHaberCycle.compoundControl`,
                  defaultMessage: `Ionic compound`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, compound: e === 1 ? `MgCl2` : `NaCl` }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: +(a.lattice_convention === `dissociation`),
                options: o,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.bornHaberCycle.conventionControl`,
                  defaultMessage: `Lattice-enthalpy convention`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      lattice_convention:
                        e === 1 ? `dissociation` : `formation`,
                    }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 4,
                step: 1,
                value: a.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.bornHaberCycle.routeControl`,
                  defaultMessage: `Thermochemical route`,
                }),
                ariaValueText: s[a.stage],
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, stage: Math.round(e) }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = n(),
          r = y(e),
          { state: i, data: a } = r,
          o = i.compound === `MgCl2`,
          c = S(r.cumulative, t),
          u = S(a.formation, t);
        if (i.stage === 4) {
          let e = `\\Delta H_f^\\circ=${[a.atomization, a.halogenAtomization, a.ie1, ...(o ? [a.ie2] : []), a.electronAffinity, a.latticeFormation].map((e) => C(e, t)).join(``)}=${C(a.formation, t)}\\;\\mathrm{kJ\\,mol^{-1}}`,
            n =
              i.lattice_convention === `formation`
                ? t.formatMessage(
                    {
                      id: `learningBlock.bornHaberCycle.caption.completeFormation`,
                      defaultMessage: `Lattice formation releases {lattice}; total {formation} kJ mol⁻¹.`,
                    },
                    {
                      lattice: t.formatNumber(r.latticeMagnitude),
                      formation: u,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.bornHaberCycle.caption.completeDissociation`,
                      defaultMessage: `Subtract lattice dissociation ({lattice}); total {formation} kJ mol⁻¹.`,
                    },
                    { lattice: S(r.latticeMagnitude, t), formation: u },
                  );
          return (0, b.jsxs)(l, {
            reserveLines: 3,
            children: [
              (0, b.jsx)(s, { format: `katex`, content: e }),
              (0, b.jsx)(s, { content: n }),
            ],
          });
        }
        let d = [
            t.formatMessage(
              {
                id: `learningBlock.bornHaberCycle.caption.elementsHeading`,
                defaultMessage: `Direct formation · {formation} kJ mol⁻¹`,
              },
              { formation: u },
            ),
            t.formatMessage(
              {
                id: `learningBlock.bornHaberCycle.caption.atomizationHeading`,
                defaultMessage: `Atomization · Σ {sum} kJ mol⁻¹`,
              },
              { sum: c },
            ),
            t.formatMessage(
              {
                id: `learningBlock.bornHaberCycle.caption.ionizationHeading`,
                defaultMessage: `Ionization · Σ {sum} kJ mol⁻¹`,
              },
              { sum: c },
            ),
            t.formatMessage(
              {
                id: `learningBlock.bornHaberCycle.caption.electronAffinityHeading`,
                defaultMessage: `Electron affinity · Σ {sum} kJ mol⁻¹`,
              },
              { sum: c },
            ),
          ],
          f = [
            o
              ? t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.elementsMg`,
                  defaultMessage: `Mg(s) and Cl₂(g) form one mole of MgCl₂(s).`,
                })
              : t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.elementsNa`,
                  defaultMessage: `Na(s) and ½Cl₂(g) form one mole of NaCl(s).`,
                }),
            o
              ? t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.atomizationMg`,
                  defaultMessage: `Mg(s) and Cl₂(g) become Mg(g) and two Cl(g) atoms.`,
                })
              : t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.atomizationNa`,
                  defaultMessage: `Na(s) and half a Cl₂ molecule become Na(g) and Cl(g).`,
                }),
            o
              ? t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.ionizationMg`,
                  defaultMessage: `Mg(g) loses two electrons; the second costs more than the first.`,
                })
              : t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.ionizationNa`,
                  defaultMessage: `Remove one electron from Na(g) to make Na⁺(g).`,
                }),
            o
              ? t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.electronAffinityMg`,
                  defaultMessage: `Two Cl atoms gain electrons, doubling the exothermic step.`,
                })
              : t.formatMessage({
                  id: `learningBlock.bornHaberCycle.caption.electronAffinityNa`,
                  defaultMessage: `One Cl atom gains an electron, lowering the enthalpy.`,
                }),
          ];
        return (0, b.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(s, { variant: `title`, content: d[i.stage] }),
            (0, b.jsx)(s, { content: f[i.stage] }),
          ],
        });
      }));
  }))();
}
O();
export { D as Caption, E as Controls, T as Visualization };
//# sourceMappingURL=visualization-3c8b0eaf9daa.js.map
