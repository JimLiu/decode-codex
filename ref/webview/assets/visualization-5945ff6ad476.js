import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { i as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as ee, t as te } from "./input-selector-group-55b516b8b3e2.js";
import {
  o as ne,
  u as re,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as ie, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as ae, r as oe, t as se } from "./button-a9047f567576.js";
import { n as ce, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as le, t as ue } from "./type-facf186bb1fa.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (p(),
      ue(),
      (y = le.parameters),
      (b = y.initial_dilute_concentration_molar),
      (x = y.initial_concentrated_concentration_molar),
      (S = y.ion_charge),
      (C = (e, t, n) => Math.min(n, Math.max(t, e))),
      (w = (e, t) => (Number.isFinite(e) ? e : t)),
      (T = (e) => ({
        initial_dilute_concentration_molar: C(
          w(e.initial_dilute_concentration_molar, b.defaultValue),
          b.min,
          b.max,
        ),
        initial_concentrated_concentration_molar: C(
          w(e.initial_concentrated_concentration_molar, x.defaultValue),
          x.min,
          x.max,
        ),
        ion_charge: C(
          Math.round(w(e.ion_charge, S.defaultValue)),
          S.min,
          S.max,
        ),
        equilibrium_step: C(Math.round(w(e.equilibrium_step, 0)), 0, 4),
      })),
      (E = (e) => {
        let t = T(e),
          n = t.equilibrium_step / 4,
          r =
            (t.initial_dilute_concentration_molar +
              t.initial_concentrated_concentration_molar) /
            2,
          i =
            t.initial_dilute_concentration_molar +
            (r - t.initial_dilute_concentration_molar) * n,
          a =
            t.initial_concentrated_concentration_molar +
            (r - t.initial_concentrated_concentration_molar) * n,
          o = a / i,
          s = t.equilibrium_step === 4 || o <= 1 + 1e-10,
          c = s ? 0 : C(Math.log10(o) / 3, 0, 1);
        return {
          ...t,
          diluteConcentration: i,
          concentratedConcentration: a,
          ratio: o,
          voltage: s ? 0 : (0.0592 / t.ion_charge) * Math.log10(o),
          atEquilibrium: s,
          flowStrength: c,
        };
      }),
      (D = (e, t) => {
        let n = T(e),
          r = Number.isFinite(t) && t >= 1 ? t : 1,
          i = Math.max(b.min, x.min / r),
          a = Math.min(b.max, x.max / r),
          o = C(n.initial_dilute_concentration_molar, i, a);
        return {
          ...n,
          initial_dilute_concentration_molar: o,
          initial_concentrated_concentration_molar: o * r,
          equilibrium_step: 0,
        };
      }),
      (O = (e, t) => {
        if (t >= 0.1)
          return m(e, t, {
            minimumFractionDigits: 3,
            maximumFractionDigits: 3,
            useGrouping: !1,
          });
        if (t >= 0.01)
          return m(e, t, {
            minimumFractionDigits: 4,
            maximumFractionDigits: 4,
            useGrouping: !1,
          });
        let n = {
            0: `⁰`,
            1: `¹`,
            2: `²`,
            3: `³`,
            4: `⁴`,
            5: `⁵`,
            6: `⁶`,
            7: `⁷`,
            8: `⁸`,
            9: `⁹`,
          },
          [r, i] = t.toExponential(2).split(`e-`);
        return `${m(e, Number(r), { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: !1 })} × 10⁻${i
          .split(``)
          .map((e) => n[e] ?? e)
          .join(``)}`;
      }),
      (k = (e, t) =>
        `${m(e, t, { minimumFractionDigits: 3, maximumFractionDigits: 3, useGrouping: !1 })} V`),
      (A = (e, t) =>
        m(e, t, {
          minimumFractionDigits: +!Number.isInteger(t),
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (j = (e) => (e === 1 ? `+` : `${e}+`)));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    ((N = `_scene_6ypko_1`),
      (P = `_canvas_6ypko_9`),
      (F = `_diagram_6ypko_15`),
      (I = `_electronLabel_6ypko_21`),
      (L = `_meter_6ypko_31`),
      (R = `_bridgeLabel_6ypko_42`),
      (z = `_ionLabels_6ypko_49`),
      (B = `_concentrations_6ypko_60`),
      (V = `_concentration_6ypko_60`),
      (H = `_details_6ypko_77`),
      (U = `_sideLabels_6ypko_82`),
      (W = `_reactions_6ypko_83`),
      (G = `_sideLabel_6ypko_82`),
      (K = `_reaction_6ypko_83`),
      (q = `_noReaction_6ypko_98`),
      (J = `_thumbnail_6ypko_104`),
      (Y = {
        scene: N,
        canvas: P,
        diagram: F,
        electronLabel: I,
        meter: L,
        bridgeLabel: R,
        ionLabels: z,
        concentrations: B,
        concentration: V,
        details: H,
        sideLabels: U,
        reactions: W,
        sideLabel: G,
        reaction: K,
        noReaction: q,
        thumbnail: J,
      }));
  }))();
}
var Z, Q, de, fe, pe;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      oe(),
      s(),
      h(),
      ee(),
      ce(),
      d(),
      re(),
      ie(),
      M(),
      X(),
      (Z = i()),
      (Q = g([
        { value: 1, label: `1:1` },
        { value: 10, label: `10:1` },
        { value: 100, label: `100:1` },
        { value: 1e3, label: `1000:1` },
      ])),
      (de = ({ values: e, setValues: n }) => {
        let i = r(),
          o = E(e),
          s =
            o.initial_concentrated_concentration_molar /
            o.initial_dilute_concentration_molar,
          c = Q.find((e) => Math.abs(e.value - s) < 1e-8),
          u = c
            ? Q
            : g([
                ...Q,
                {
                  value: 0,
                  label: i.formatMessage(
                    {
                      id: `learningBlock.concentrationCell.controls.customRatio`,
                      defaultMessage: `Custom {ratio}:1`,
                    },
                    { ratio: A(i, s) },
                  ),
                },
              ]);
        return (0, Z.jsxs)(l, {
          screenReaderContent: i.formatMessage({
            id: `learningBlock.concentrationCell.controls.help`,
            defaultMessage: `Choose an initial concentration ratio, then advance the cell toward equal concentrations.`,
          }),
          children: [
            (0, Z.jsx)(te, {
              inputs: [
                {
                  min: 0,
                  max: 1e3,
                  step: 1,
                  value: c?.value ?? 0,
                  variable: i.formatMessage({
                    id: `learningBlock.concentrationCell.controls.initialRatio`,
                    defaultMessage: `Initial ratio`,
                  }),
                  variableFormat: `text`,
                  options: u,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.concentrationCell.controls.ratioAria`,
                    defaultMessage: `Initial concentrated-to-dilute ion concentration ratio`,
                  }),
                  onChange: (e) => {
                    e !== 0 &&
                      n(
                        (t) => D(t, e),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                  },
                },
              ],
            }),
            (0, Z.jsx)(ae, {
              children: (0, Z.jsx)(se, {
                disabled: o.atEquilibrium,
                "aria-label": i.formatMessage(
                  o.atEquilibrium
                    ? t({
                        id: `learningBlock.concentrationCell.controls.equilibriumAria`,
                        defaultMessage: `Equilibrium reached`,
                      })
                    : t({
                        id: `learningBlock.concentrationCell.controls.advanceAria`,
                        defaultMessage: `Advance toward equilibrium`,
                      }),
                ),
                onClick: () =>
                  n((e) => {
                    let t = T(e);
                    return {
                      ...t,
                      equilibrium_step: Math.min(4, t.equilibrium_step + 1),
                    };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: i.formatMessage({
                  id: `learningBlock.concentrationCell.controls.advance`,
                  defaultMessage: `Advance toward equilibrium`,
                }),
              }),
            }),
          ],
        });
      }),
      (fe = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i = t.formatNumber(n.voltage, {
            minimumFractionDigits: 3,
            maximumFractionDigits: 3,
            useGrouping: !1,
          });
        return (0, Z.jsx)(u, {
          children: (0, Z.jsx)(c, {
            format: `katex`,
            children: String.raw`E_{\mathrm{cell}}=\frac{0.0592}{${n.ion_charge}}\log_{10}\!\left(${v(A(t, n.ratio))}\right)=${v(i)}\,\mathrm{V}`,
          }),
        });
      }),
      (pe = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = E(e),
          o = n === `thumbnail`,
          s = j(a.ion_charge),
          c = O(i, a.diluteConcentration),
          l = O(i, a.concentratedConcentration),
          u = k(i, a.voltage),
          d = 42 + 54 * a.flowStrength,
          p = 18 + 20 * a.flowStrength,
          m = 0.18 - 0.1 * a.flowStrength,
          h = 0.18 + 0.3 * a.flowStrength,
          g = i.formatMessage(
            a.atEquilibrium
              ? t({
                  id: `learningBlock.concentrationCell.visualization.ariaEqual`,
                  defaultMessage: `Two identical metal half-cells each contain {concentration} molar metal ions. The voltmeter reads {voltage}. There is no net oxidation, reduction, electron flow, or salt-bridge ion flow.`,
                })
              : t({
                  id: `learningBlock.concentrationCell.visualization.ariaRunning`,
                  defaultMessage: `The dilute anode on the left contains {dilute} molar metal ions and increases as solid metal oxidizes to metal ions and {chargeCount, plural, one {{charge} electron} other {{charge} electrons}}. The concentrated cathode on the right contains {concentrated} molar metal ions and decreases as metal ions and {chargeCount, plural, one {{charge} electron} other {{charge} electrons}} reduce to solid metal. Electrons flow left to right through the wire; negative ions in the salt bridge move toward the anode and positive ions toward the cathode. The current concentration ratio is {ratio} to one and the voltmeter reads {voltage}.`,
                }),
            {
              concentration: c,
              dilute: c,
              concentrated: l,
              charge: i.formatNumber(a.ion_charge, { useGrouping: !1 }),
              chargeCount: a.ion_charge,
              ratio: A(i, a.ratio),
              voltage: u,
            },
          );
        return (0, Z.jsxs)(`div`, {
          role: `img`,
          "aria-label": g,
          className: `${Y.scene} ${o ? Y.thumbnail : ``} text-token-text-primary`,
          children: [
            (0, Z.jsxs)(`div`, {
              className: Y.canvas,
              children: [
                (0, Z.jsxs)(`svg`, {
                  className: Y.diagram,
                  viewBox: `0 0 520 236`,
                  preserveAspectRatio: `none`,
                  "aria-hidden": `true`,
                  children: [
                    (0, Z.jsx)(_, {
                      path: `M 124 163 L 124 54 L 206 54`,
                      variant: `solidNeutral`,
                      strokeWidth: 3,
                    }),
                    (0, Z.jsx)(_, {
                      path: `M 314 54 L 396 54 L 396 163`,
                      variant: `solidNeutral`,
                      strokeWidth: 3,
                    }),
                    a.atEquilibrium
                      ? null
                      : (0, Z.jsx)(_, {
                          path: `M ${260 - d} 28 L ${260 + d} 28`,
                          endTangent: {
                            from: { x: 240 + d, y: 28 },
                            to: { x: 260 + d, y: 28 },
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 3,
                        }),
                    (0, Z.jsx)(`circle`, {
                      cx: 260,
                      cy: 54,
                      r: 31,
                      fill: `var(--bg-primary)`,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 2,
                    }),
                    (0, Z.jsx)(_, {
                      path: `M 166 144 L 166 124 Q 166 103 188 103 L 332 103 Q 354 103 354 124 L 354 144`,
                      variant: `solidAccent`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 11,
                      opacity: 0.24,
                    }),
                    (0, Z.jsx)(_, {
                      path: `M 166 144 L 166 124 Q 166 103 188 103 L 332 103 Q 354 103 354 124 L 354 144`,
                      variant: `solidAccent`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 2,
                      dashArray: `3 5`,
                    }),
                    a.atEquilibrium
                      ? null
                      : (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            (0, Z.jsx)(_, {
                              path: `M 241 136 L ${241 - p} 136`,
                              endTangent: {
                                from: { x: 251 - p, y: 136 },
                                to: { x: 241 - p, y: 136 },
                              },
                              variant: `roundedArrowAccent`,
                              color: `var(--learning-block-color-secondary)`,
                              strokeWidth: 2,
                            }),
                            (0, Z.jsx)(_, {
                              path: `M 279 136 L ${279 + p} 136`,
                              endTangent: {
                                from: { x: 269 + p, y: 136 },
                                to: { x: 279 + p, y: 136 },
                              },
                              variant: `roundedArrowAccent`,
                              color: `var(--learning-block-color-secondary)`,
                              strokeWidth: 2,
                            }),
                          ],
                        }),
                    (0, Z.jsx)(`path`, {
                      d: `M 50 132 L 50 217 Q 50 225 58 225 L 202 225 Q 210 225 210 217 L 210 132`,
                      fill: `none`,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 2,
                    }),
                    (0, Z.jsx)(`path`, {
                      d: `M 310 132 L 310 217 Q 310 225 318 225 L 462 225 Q 470 225 470 217 L 470 132`,
                      fill: `none`,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 2,
                    }),
                    (0, Z.jsx)(`path`, {
                      d: `M 53 163 L 207 163 L 207 216 Q 207 222 201 222 L 59 222 Q 53 222 53 216 Z`,
                      fill: `var(--learning-block-color-secondary)`,
                      opacity: m,
                    }),
                    (0, Z.jsx)(`path`, {
                      d: `M 313 163 L 467 163 L 467 216 Q 467 222 461 222 L 319 222 Q 313 222 313 216 Z`,
                      fill: `var(--learning-block-color-secondary)`,
                      opacity: h,
                    }),
                    (0, Z.jsx)(`path`, {
                      d: `M 53 163 L 207 163 M 313 163 L 467 163`,
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: 1.5,
                      opacity: 0.55,
                    }),
                    (0, Z.jsx)(`rect`, {
                      x: 117,
                      y: 119,
                      width: 14,
                      height: 91,
                      rx: 2,
                      fill: `var(--text-tertiary)`,
                      opacity: 0.82,
                    }),
                    (0, Z.jsx)(`rect`, {
                      x: 389,
                      y: 119,
                      width: 14,
                      height: 91,
                      rx: 2,
                      fill: `var(--text-tertiary)`,
                      opacity: 0.82,
                    }),
                  ],
                }),
                o
                  ? null
                  : (0, Z.jsxs)(Z.Fragment, {
                      children: [
                        (0, Z.jsx)(`span`, {
                          className: `${Y.electronLabel} text-xs font-semibold`,
                          children: i.formatMessage(
                            a.atEquilibrium
                              ? t({
                                  id: `learningBlock.concentrationCell.visualization.flowStopped`,
                                  defaultMessage: `e⁻ flow stopped`,
                                })
                              : t({
                                  id: `learningBlock.concentrationCell.visualization.flow`,
                                  defaultMessage: `e⁻ flow`,
                                }),
                          ),
                        }),
                        (0, Z.jsx)(`span`, {
                          className: `${Y.meter} text-xs font-semibold`,
                          children: u,
                        }),
                        (0, Z.jsx)(ne, {
                          "aria-hidden": !0,
                          className: Y.bridgeLabel,
                          contentClassName: `text-token-text-secondary text-xs font-semibold`,
                          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          paddingX: 4,
                          pointerHeight: 0,
                          pointerSide: `top`,
                          pointerWidth: 0,
                          children: i.formatMessage({
                            id: `learningBlock.concentrationCell.visualization.bridge`,
                            defaultMessage: `salt bridge`,
                          }),
                        }),
                        a.atEquilibrium
                          ? null
                          : (0, Z.jsxs)(`span`, {
                              className: `${Y.ionLabels} text-xs font-semibold`,
                              children: [
                                (0, Z.jsx)(`span`, { children: `−` }),
                                (0, Z.jsx)(`span`, { children: `+` }),
                              ],
                            }),
                        (0, Z.jsxs)(`div`, {
                          className: Y.concentrations,
                          children: [
                            (0, Z.jsx)(`span`, {
                              className: `${Y.concentration} text-xs`,
                              children: `${c} M${a.atEquilibrium ? `` : ` ↑`}`,
                            }),
                            (0, Z.jsx)(`span`, {
                              className: `${Y.concentration} text-xs`,
                              children: `${l} M${a.atEquilibrium ? `` : ` ↓`}`,
                            }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
            o
              ? null
              : (0, Z.jsxs)(`div`, {
                  className: Y.details,
                  children: [
                    (0, Z.jsxs)(`div`, {
                      className: Y.sideLabels,
                      children: [
                        (0, Z.jsx)(`span`, {
                          className: `${Y.sideLabel} text-xs font-semibold`,
                          children: i.formatMessage(
                            a.atEquilibrium
                              ? t({
                                  id: `learningBlock.concentrationCell.visualization.leftEqual`,
                                  defaultMessage: `Equal concentration`,
                                })
                              : t({
                                  id: `learningBlock.concentrationCell.visualization.left`,
                                  defaultMessage: `Dilute · anode`,
                                }),
                          ),
                        }),
                        (0, Z.jsx)(`span`, {
                          className: `${Y.sideLabel} text-xs font-semibold`,
                          children: i.formatMessage(
                            a.atEquilibrium
                              ? t({
                                  id: `learningBlock.concentrationCell.visualization.rightEqual`,
                                  defaultMessage: `Equal concentration`,
                                })
                              : t({
                                  id: `learningBlock.concentrationCell.visualization.right`,
                                  defaultMessage: `Concentrated · cathode`,
                                }),
                          ),
                        }),
                      ],
                    }),
                    a.atEquilibrium
                      ? (0, Z.jsx)(`span`, {
                          className: `${Y.noReaction} text-xs`,
                          children: i.formatMessage({
                            id: `learningBlock.concentrationCell.visualization.noReaction`,
                            defaultMessage: `No net electrode reaction`,
                          }),
                        })
                      : (0, Z.jsxs)(`div`, {
                          className: Y.reactions,
                          children: [
                            (0, Z.jsx)(`span`, {
                              className: `${Y.reaction} text-xs`,
                              children: (0, Z.jsx)(f, {
                                latex: String.raw`\mathrm{M(s)}\rightarrow\mathrm{M}^{${s}}\mathrm{(aq)}+${a.ion_charge}e^-`,
                              }),
                            }),
                            (0, Z.jsx)(`span`, {
                              className: `${Y.reaction} text-xs`,
                              children: (0, Z.jsx)(f, {
                                latex: String.raw`\mathrm{M}^{${s}}\mathrm{(aq)}+${a.ion_charge}e^-\rightarrow\mathrm{M(s)}`,
                              }),
                            }),
                          ],
                        }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
$();
export { fe as Caption, de as Controls, pe as Visualization };
//# sourceMappingURL=visualization-5945ff6ad476.js.map
