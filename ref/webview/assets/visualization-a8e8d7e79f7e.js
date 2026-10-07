import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as ee,
  t as te,
} from "./control-panel-8a714d48e044.js";
import { n as ne, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as re } from "./input-selector-0899bf1ff342.js";
import { r as ie, t as ae } from "./input-selector-group-55b516b8b3e2.js";
import { n as oe, t as se } from "./learning-block-path-6cee608f096f.js";
import { n as ce, t as m } from "./svg-arrow-110061980a04.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((h = [`alpha`, `beta-minus`, `gamma`, `beta-plus`, `electron-capture`]),
      (g = (e) =>
        Array.from({ length: e }, (e, t) =>
          t % 2 == 0 ? `proton` : `neutron`,
        )),
      (_ = (e, t, n) => e.map((e, r) => (r === t ? n : e))),
      (v = g(12)),
      (y = [...g(12), `neutron`, `neutron`]),
      (b = g(12)),
      (x = g(18)),
      (S = g(7)),
      (C = {
        alpha: {
          mode: `alpha`,
          parent: { mass: 238, atomic: 92, symbol: `U` },
          daughter: { mass: 234, atomic: 90, symbol: `Th` },
          delta: { mass: -4, atomic: -2, protons: -2, neutrons: -2 },
          equation: `{}^{238}_{92}\\mathrm{U} \\rightarrow {}^{234}_{90}\\mathrm{Th} + {}^{4}_{2}\\alpha`,
          outgoing: `{}^{4}_{2}\\alpha`,
          schematic: {
            parent: v,
            daughter: v.slice(0, 8),
            highlighted: [8, 9, 10, 11],
          },
        },
        "beta-minus": {
          mode: `beta-minus`,
          parent: { mass: 14, atomic: 6, symbol: `C` },
          daughter: { mass: 14, atomic: 7, symbol: `N` },
          delta: { mass: 0, atomic: 1, protons: 1, neutrons: -1 },
          equation: `{}^{14}_{6}\\mathrm{C} \\rightarrow {}^{14}_{7}\\mathrm{N} + {}^{0}_{-1}\\beta^- + \\bar{\\nu}_e`,
          outgoing: `{}^{0}_{-1}\\beta^- + \\bar{\\nu}_e`,
          schematic: {
            parent: y,
            daughter: _(y, 13, `proton`),
            highlighted: [13],
          },
        },
        gamma: {
          mode: `gamma`,
          parent: { mass: 99, atomic: 43, symbol: `Tc`, excited: !0 },
          daughter: { mass: 99, atomic: 43, symbol: `Tc` },
          delta: { mass: 0, atomic: 0, protons: 0, neutrons: 0 },
          equation: `{}^{99}_{43}\\mathrm{Tc}^{*} \\rightarrow {}^{99}_{43}\\mathrm{Tc} + {}^{0}_{0}\\gamma`,
          outgoing: `{}^{0}_{0}\\gamma`,
          schematic: { parent: b, daughter: b, highlighted: [] },
        },
        "beta-plus": {
          mode: `beta-plus`,
          parent: { mass: 18, atomic: 9, symbol: `F` },
          daughter: { mass: 18, atomic: 8, symbol: `O` },
          delta: { mass: 0, atomic: -1, protons: -1, neutrons: 1 },
          equation: `{}^{18}_{9}\\mathrm{F} \\rightarrow {}^{18}_{8}\\mathrm{O} + {}^{0}_{+1}\\beta^+ + \\nu_e`,
          outgoing: `{}^{0}_{+1}\\beta^+ + \\nu_e`,
          schematic: {
            parent: x,
            daughter: _(x, 16, `neutron`),
            highlighted: [16],
          },
        },
        "electron-capture": {
          mode: `electron-capture`,
          parent: { mass: 7, atomic: 4, symbol: `Be` },
          daughter: { mass: 7, atomic: 3, symbol: `Li` },
          delta: { mass: 0, atomic: -1, protons: -1, neutrons: 1 },
          equation: `{}^{7}_{4}\\mathrm{Be} + {}^{0}_{-1}e^- \\rightarrow {}^{7}_{3}\\mathrm{Li} + \\nu_e`,
          incoming: `{}^{0}_{-1}e^-`,
          outgoing: `\\nu_e`,
          schematic: {
            parent: S,
            daughter: _(S, 6, `neutron`),
            highlighted: [6],
          },
        },
      }),
      (w = (e) => (typeof e == `string` && h.includes(e) ? e : `alpha`)),
      (T = (e) => C[w(e)]),
      (E = ({ atomic: e, excited: t, mass: n, symbol: r }) =>
        `{}^{${n}}_{${e}}\\mathrm{${r}}${t ? `^{*}` : ``}`),
      (D = (e) => (e > 0 ? `+${e}` : e < 0 ? `${e}` : `0`)));
  }))();
}
var k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  le,
  U,
  W,
  G,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  K;
function q() {
  return (q = e(() => {
    ((k = `_visualization_l86lt_1`),
      (A = `_modeHeading_l86lt_19`),
      (j = `_transformation_l86lt_27`),
      (M = `_nucleusColumn_l86lt_37`),
      (N = `_nucleus_l86lt_37`),
      (P = `_nucleon_l86lt_53`),
      (F = `_proton_l86lt_63`),
      (I = `_protonKey_l86lt_64`),
      (L = `_neutron_l86lt_68`),
      (R = `_neutronKey_l86lt_69`),
      (z = `_highlighted_l86lt_73`),
      (B = `_excitedRing_l86lt_77`),
      (V = `_arrowColumn_l86lt_84`),
      (H = `_arrow_l86lt_84`),
      (le = `_emissionColumn_l86lt_99`),
      (U = `_emissionVisual_l86lt_109`),
      (W = `_particleArrow_l86lt_118`),
      (G = `_alphaCluster_l86lt_125`),
      (ue = `_alphaNucleon_l86lt_132`),
      (de = `_betaParticle_l86lt_139`),
      (fe = `_neutrino_l86lt_151`),
      (pe = `_wave_l86lt_156`),
      (me = `_legend_l86lt_163`),
      (he = `_legendItem_l86lt_172`),
      (ge = `_thumbnail_l86lt_188`),
      (_e = `_parentNucleus_l86lt_208`),
      (ve = `_daughterNucleus_l86lt_213`),
      (ye = `_withIncoming_l86lt_381`),
      (K = {
        visualization: k,
        modeHeading: A,
        transformation: j,
        nucleusColumn: M,
        nucleus: N,
        nucleon: P,
        proton: F,
        protonKey: I,
        neutron: L,
        neutronKey: R,
        highlighted: z,
        excitedRing: B,
        arrowColumn: V,
        arrow: H,
        emissionColumn: le,
        emissionVisual: U,
        particleArrow: W,
        alphaCluster: G,
        alphaNucleon: ue,
        betaParticle: de,
        neutrino: fe,
        wave: pe,
        legend: me,
        legendItem: he,
        thumbnail: ge,
        parentNucleus: _e,
        daughterNucleus: ve,
        withIncoming: ye,
      }));
  }))();
}
var J, be, Y, X, Z, Q, $, xe, Se, Ce;
function we() {
  return (we = e(() => {
    (l(),
      r(),
      u(),
      p(),
      ie(),
      ne(),
      oe(),
      o(),
      ce(),
      O(),
      q(),
      (J = a()),
      (be = re([
        { value: 0, label: `Alpha` },
        { value: 1, label: `Beta-minus` },
        { value: 2, label: `Gamma` },
        { value: 3, label: `Beta-plus` },
        { value: 4, label: `Electron capture` },
      ])),
      (Y = {
        7: [
          [50, 22],
          [30, 39],
          [70, 39],
          [23, 62],
          [50, 59],
          [77, 62],
          [50, 82],
        ],
        8: [
          [38, 21],
          [62, 21],
          [24, 43],
          [50, 42],
          [76, 43],
          [29, 67],
          [70, 67],
          [50, 84],
        ],
        12: [
          [50, 15],
          [30, 27],
          [69, 28],
          [17, 48],
          [41, 46],
          [60, 46],
          [82, 48],
          [28, 67],
          [51, 65],
          [73, 68],
          [40, 84],
          [61, 84],
        ],
        14: [
          [38, 14],
          [62, 14],
          [23, 31],
          [50, 31],
          [77, 31],
          [16, 52],
          [39, 51],
          [62, 51],
          [84, 52],
          [24, 72],
          [50, 71],
          [76, 72],
          [39, 88],
          [62, 88],
        ],
        18: [
          [50, 12],
          [30, 23],
          [51, 25],
          [71, 23],
          [17, 40],
          [39, 42],
          [62, 42],
          [83, 40],
          [15, 61],
          [36, 62],
          [58, 62],
          [80, 61],
          [25, 79],
          [46, 81],
          [68, 79],
          [40, 93],
          [62, 93],
          [83, 80],
        ],
      }),
      (X = (e, n) => {
        let r = {
          alpha: t({
            id: `learningBlock.nuclearDecayModes.mode.alpha`,
            defaultMessage: `Alpha decay`,
          }),
          "beta-minus": t({
            id: `learningBlock.nuclearDecayModes.mode.betaMinus`,
            defaultMessage: `Beta-minus decay`,
          }),
          gamma: t({
            id: `learningBlock.nuclearDecayModes.mode.gamma`,
            defaultMessage: `Gamma emission`,
          }),
          "beta-plus": t({
            id: `learningBlock.nuclearDecayModes.mode.betaPlus`,
            defaultMessage: `Beta-plus decay`,
          }),
          "electron-capture": t({
            id: `learningBlock.nuclearDecayModes.mode.electronCapture`,
            defaultMessage: `Electron capture`,
          }),
        };
        return n.formatMessage(r[e]);
      }),
      (Z = ({
        atomic: e,
        excited: t = !1,
        highlighted: n,
        mass: r,
        nucleons: i,
        side: a,
        symbol: o,
        title: s,
      }) => {
        let c = Y[i.length] ?? Y[12],
          l = r - e;
        return (0, J.jsxs)(`div`, {
          className: `${K.nucleusColumn} ${a === `parent` ? K.parentNucleus : K.daughterNucleus}`,
          children: [
            (0, J.jsx)(`span`, {
              className: `text-token-text-secondary text-xs font-semibold`,
              children: s,
            }),
            (0, J.jsxs)(`div`, {
              className: K.nucleus,
              "aria-hidden": `true`,
              children: [
                t ? (0, J.jsx)(`span`, { className: K.excitedRing }) : null,
                i.map((e, t) => {
                  let [r, i] = c[t] ?? [50, 50];
                  return (0, J.jsx)(
                    `span`,
                    {
                      className: `${K.nucleon} ${e === `proton` ? K.proton : K.neutron} ${n.includes(t) ? K.highlighted : ``}`,
                      style: { left: `${r}%`, top: `${i}%` },
                    },
                    `${r}-${i}`,
                  );
                }),
              ],
            }),
            (0, J.jsx)(f, {
              className: `text-token-text-primary text-lg`,
              latex: E({ atomic: e, excited: t, mass: r, symbol: o }),
            }),
            (0, J.jsx)(`span`, {
              className: `text-token-text-secondary text-xs`,
              children: (0, J.jsx)(f, { latex: `${e}p \\; ${l}n` }),
            }),
          ],
        });
      }),
      (Q = ({ direction: e, label: t, latex: n, mode: r, progress: i }) => {
        let a = (0, J.jsx)(`svg`, {
          className: K.particleArrow,
          viewBox: `0 0 34 24`,
          "aria-hidden": `true`,
          children: (0, J.jsx)(m, {
            anchor: { x: 1, y: 12 },
            toward: { x: 33, y: 12 },
            size: 1,
            strokeWidth: 2,
            color: `var(--learning-block-accent)`,
          }),
        });
        return (0, J.jsxs)(`div`, {
          className: K.emissionColumn,
          children: [
            (0, J.jsx)(`div`, {
              className: K.emissionVisual,
              "aria-hidden": `true`,
              children:
                e === `incoming`
                  ? (0, J.jsxs)(J.Fragment, {
                      children: [
                        (0, J.jsx)(`span`, {
                          className: `${K.betaParticle} text-xs font-semibold`,
                          style: { transform: `translateX(${i * 8}px)` },
                          children: `−`,
                        }),
                        a,
                      ],
                    })
                  : r === `gamma`
                    ? (0, J.jsx)(`svg`, {
                        className: K.wave,
                        viewBox: `0 0 90 24`,
                        "aria-hidden": `true`,
                        children: (0, J.jsx)(se, {
                          path: `M2 12c5-12 10-12 15 0s10 12 15 0 10-12 15 0 10-12 15 0 10-12 15 0`,
                          endTangent: {
                            from: { x: 72, y: 12 },
                            to: { x: 88, y: 12 },
                          },
                          color: `var(--learning-block-accent)`,
                          strokeWidth: 2.5,
                          style: { transform: `translateX(${i * 5}px)` },
                        }),
                      })
                    : r === `alpha`
                      ? (0, J.jsxs)(J.Fragment, {
                          children: [
                            a,
                            (0, J.jsxs)(`div`, {
                              className: K.alphaCluster,
                              style: {
                                transform: `translateX(${i * 6}px) rotate(12deg)`,
                              },
                              children: [
                                (0, J.jsx)(`span`, {
                                  className: `${K.alphaNucleon} ${K.proton}`,
                                }),
                                (0, J.jsx)(`span`, {
                                  className: `${K.alphaNucleon} ${K.neutron}`,
                                }),
                                (0, J.jsx)(`span`, {
                                  className: `${K.alphaNucleon} ${K.neutron}`,
                                }),
                                (0, J.jsx)(`span`, {
                                  className: `${K.alphaNucleon} ${K.proton}`,
                                }),
                              ],
                            }),
                          ],
                        })
                      : r === `electron-capture`
                        ? (0, J.jsxs)(J.Fragment, {
                            children: [
                              a,
                              (0, J.jsx)(`span`, {
                                className: K.neutrino,
                                style: { transform: `translateX(${i * 7}px)` },
                                children: (0, J.jsx)(f, { latex: `\\\\nu_e` }),
                              }),
                            ],
                          })
                        : (0, J.jsxs)(J.Fragment, {
                            children: [
                              a,
                              (0, J.jsx)(`span`, {
                                className: `${K.betaParticle} text-xs font-semibold`,
                                style: { transform: `translateX(${i * 7}px)` },
                                children: r === `beta-plus` ? `+` : `−`,
                              }),
                            ],
                          }),
            }),
            (0, J.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: t,
            }),
            (0, J.jsx)(f, {
              className: `text-token-text-secondary text-xs`,
              latex: n,
            }),
          ],
        });
      }),
      ($ = ({
        ariaLabel: e,
        daughterLabel: t,
        incomingLabel: n,
        modeTitle: r,
        model: i,
        neutronLabel: a,
        outgoingLabel: o,
        parentLabel: s,
        progress: c,
        protonLabel: l,
        thumbnail: u,
      }) =>
        (0, J.jsxs)(`section`, {
          className: `${K.visualization} ${u ? K.thumbnail : ``}`,
          "aria-label": e,
          role: `img`,
          children: [
            u
              ? null
              : (0, J.jsxs)(`div`, {
                  className: K.modeHeading,
                  children: [
                    (0, J.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: r,
                    }),
                    (0, J.jsx)(f, {
                      className: `text-token-text-secondary text-xs`,
                      latex: `\\Delta A=${D(i.delta.mass)} \\quad \\Delta Z=${D(i.delta.atomic)}`,
                    }),
                  ],
                }),
            (0, J.jsxs)(`div`, {
              className: `${K.transformation} ${i.incoming ? K.withIncoming : ``}`,
              children: [
                i.incoming
                  ? (0, J.jsx)(Q, {
                      direction: `incoming`,
                      label: n,
                      latex: i.incoming,
                      mode: i.mode,
                      progress: c,
                    })
                  : null,
                (0, J.jsx)(Z, {
                  ...i.parent,
                  highlighted: i.schematic.highlighted,
                  nucleons: i.schematic.parent,
                  side: `parent`,
                  title: s,
                }),
                (0, J.jsx)(`div`, {
                  className: K.arrowColumn,
                  children: (0, J.jsx)(`svg`, {
                    className: K.arrow,
                    viewBox: `0 0 124 24`,
                    "aria-hidden": `true`,
                    children: (0, J.jsx)(m, {
                      anchor: { x: 4, y: 12 },
                      toward: { x: 120, y: 12 },
                      size: 1,
                      strokeWidth: 2,
                      color: `var(--learning-block-accent)`,
                    }),
                  }),
                }),
                (0, J.jsx)(Z, {
                  ...i.daughter,
                  highlighted:
                    i.mode === `alpha` ? [] : i.schematic.highlighted,
                  nucleons: i.schematic.daughter,
                  side: `daughter`,
                  title: t,
                }),
                (0, J.jsx)(Q, {
                  direction: `outgoing`,
                  label: o,
                  latex: i.outgoing,
                  mode: i.mode,
                  progress: c,
                }),
              ],
            }),
            u
              ? null
              : (0, J.jsxs)(`div`, {
                  className: K.legend,
                  children: [
                    (0, J.jsxs)(`span`, {
                      className: K.legendItem,
                      children: [
                        (0, J.jsx)(`span`, { className: K.protonKey }),
                        l,
                      ],
                    }),
                    (0, J.jsxs)(`span`, {
                      className: K.legendItem,
                      children: [
                        (0, J.jsx)(`span`, { className: K.neutronKey }),
                        a,
                      ],
                    }),
                  ],
                }),
          ],
        })),
      (xe = ({ presentationMode: e = `standard`, values: n }) => {
        let r = i(),
          a = T(n.decay_mode),
          o = e === `thumbnail`,
          c = X(a.mode, r),
          l = r.formatMessage({
            id: `learningBlock.nuclearDecayModes.parent`,
            defaultMessage: `Parent`,
          }),
          u = r.formatMessage({
            id: `learningBlock.nuclearDecayModes.daughter`,
            defaultMessage: `Daughter`,
          }),
          d = r.formatMessage({
            id: `learningBlock.nuclearDecayModes.incomingElectron`,
            defaultMessage: `Inner e−`,
          }),
          ee = r.formatMessage(
            a.mode === `electron-capture`
              ? t({
                  id: `learningBlock.nuclearDecayModes.neutrino`,
                  defaultMessage: `Neutrino`,
                })
              : a.mode === `gamma`
                ? t({
                    id: `learningBlock.nuclearDecayModes.gammaRay`,
                    defaultMessage: `Gamma ray`,
                  })
                : t({
                    id: `learningBlock.nuclearDecayModes.emitted`,
                    defaultMessage: `Emitted`,
                  }),
          ),
          te = r.formatMessage({
            id: `learningBlock.nuclearDecayModes.protonKey`,
            defaultMessage: `Proton`,
          }),
          ne = r.formatMessage({
            id: `learningBlock.nuclearDecayModes.neutronKey`,
            defaultMessage: `Neutron`,
          }),
          f = r.formatMessage(
            a.mode === `alpha`
              ? t({
                  id: `learningBlock.nuclearDecayModes.aria.alphaRadiation`,
                  defaultMessage: `an alpha particle is emitted`,
                })
              : a.mode === `beta-minus`
                ? t({
                    id: `learningBlock.nuclearDecayModes.aria.betaMinusRadiation`,
                    defaultMessage: `a beta-minus particle and antineutrino are emitted`,
                  })
                : a.mode === `gamma`
                  ? t({
                      id: `learningBlock.nuclearDecayModes.aria.gammaRadiation`,
                      defaultMessage: `a gamma photon is emitted`,
                    })
                  : a.mode === `beta-plus`
                    ? t({
                        id: `learningBlock.nuclearDecayModes.aria.betaPlusRadiation`,
                        defaultMessage: `a positron and neutrino are emitted`,
                      })
                    : t({
                        id: `learningBlock.nuclearDecayModes.aria.captureRadiation`,
                        defaultMessage: `an inner electron enters the nucleus and a neutrino is emitted`,
                      }),
          ),
          p = {
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.nuclearDecayModes.visualAria`,
                defaultMessage: `{mode}: parent {parentMass} {parentSymbol} becomes daughter {daughterMass} {daughterSymbol}; {radiation}. Mass number changes by {massChange}, atomic number by {atomicChange}, protons by {protonChange}, and neutrons by {neutronChange}.`,
              },
              {
                mode: c,
                parentMass: a.parent.mass,
                parentSymbol: a.parent.symbol,
                daughterMass: a.daughter.mass,
                daughterSymbol: a.daughter.symbol,
                radiation: f,
                massChange: D(a.delta.mass),
                atomicChange: D(a.delta.atomic),
                protonChange: D(a.delta.protons),
                neutronChange: D(a.delta.neutrons),
              },
            ),
            daughterLabel: u,
            incomingLabel: d,
            modeTitle: c,
            model: a,
            neutronLabel: ne,
            outgoingLabel: ee,
            parentLabel: l,
            protonLabel: te,
            thumbnail: o,
          };
        return o
          ? (0, J.jsx)($, { ...p, progress: 1 })
          : (0, J.jsx)(
              s,
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.nuclearDecayModes.animationAria`,
                  defaultMessage: `Animated nuclear decay transformation`,
                }),
                durationSeconds: 1.8,
                timeStepSeconds: 0.05,
                endPauseSeconds: 1,
                children: ({ progress: e }) =>
                  (0, J.jsx)($, { ...p, progress: e }),
              },
              a.mode,
            );
      }),
      (Se = ({ values: e }) => {
        let n = i(),
          r = T(e.decay_mode),
          a = n.formatMessage(
            r.mode === `alpha`
              ? t({
                  id: `learningBlock.nuclearDecayModes.caption.alpha`,
                  defaultMessage: `Two protons and two neutrons leave together`,
                })
              : r.mode === `beta-minus`
                ? t({
                    id: `learningBlock.nuclearDecayModes.caption.betaMinus`,
                    defaultMessage: `A neutron becomes a proton`,
                  })
                : r.mode === `gamma`
                  ? t({
                      id: `learningBlock.nuclearDecayModes.caption.gamma`,
                      defaultMessage: `The excited nucleus emits a photon`,
                    })
                  : r.mode === `beta-plus`
                    ? t({
                        id: `learningBlock.nuclearDecayModes.caption.betaPlus`,
                        defaultMessage: `A proton becomes a neutron`,
                      })
                    : t({
                        id: `learningBlock.nuclearDecayModes.caption.electronCapture`,
                        defaultMessage: `An inner electron turns a proton into a neutron`,
                      }),
          );
        return (0, J.jsxs)(te, {
          reserveLines: 3,
          children: [
            (0, J.jsx)(d, { content: r.equation, format: `katex` }),
            (0, J.jsx)(d, { content: a }),
          ],
        });
      }),
      (Ce = ({ setValues: e, values: t }) => {
        let r = i(),
          a = T(t.decay_mode),
          o = be.map((e, t) => ({ ...e, label: X(h[t], r) }));
        return (0, J.jsx)(ee, {
          screenReaderContent: (0, J.jsx)(n, {
            id: `learningBlock.nuclearDecayModes.controlsDescription`,
            defaultMessage: `Select a nuclear decay mode to compare the daughter nucleus, radiation, and conserved-number changes.`,
          }),
          children: (0, J.jsx)(ae, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.nuclearDecayModes.controlLabel`,
                  defaultMessage: `Decay mode`,
                }),
                min: 0,
                max: h.length - 1,
                step: 1,
                options: o,
                value: h.indexOf(a.mode),
                onChange: (t) =>
                  e(
                    (e) => ({
                      ...e,
                      decay_mode:
                        h[Math.max(0, Math.min(h.length - 1, Math.round(t)))],
                    }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
we();
export { Se as Caption, Ce as Controls, xe as Visualization };
//# sourceMappingURL=visualization-a8e8d7e79f7e.js.map
