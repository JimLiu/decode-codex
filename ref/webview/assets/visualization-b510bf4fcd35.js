import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, o as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as ee,
  t as te,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, r as b, t as ne } from "./button-a9047f567576.js";
import {
  n as re,
  t as x,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as S,
  c as C,
  i as ie,
  o as ae,
  r as w,
  s as oe,
  t as T,
} from "./model-b31ccf83cf9c.js";
var se, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((se = `_root_1tff2_1`),
      (E = `_interactionHint_1tff2_8`),
      (D = `_layout_1tff2_16`),
      (O = `_apparatus_1tff2_27`),
      (k = `_apparatusTitle_1tff2_38`),
      (A = `_apparatusDiagram_1tff2_42`),
      (j = `_apparatusSvg_1tff2_52`),
      (M = `_stopcockButton_1tff2_57`),
      (N = `_plotRegion_1tff2_78`),
      (P = `_plotTitle_1tff2_90`),
      (F = `_plotCanvas_1tff2_94`),
      (I = `_liquid_1tff2_101`),
      (L = `_drop_1tff2_108`),
      (R = `_dropActive_1tff2_115`),
      (z = {
        root: se,
        interactionHint: E,
        layout: D,
        apparatus: O,
        apparatusTitle: k,
        apparatusDiagram: A,
        apparatusSvg: j,
        stopcockButton: M,
        plotRegion: N,
        plotTitle: P,
        plotCanvas: F,
        liquid: I,
        drop: L,
        dropActive: R,
        "drop-fall": `_drop-fall_1tff2_198`,
      }));
  }))();
}
var ce, V, H, U, W, G, K, q, le, J, Y, X, ue, de, Z, fe, pe, Q, $, me;
function he() {
  return (he = e(() => {
    (p(),
      c(),
      (ce = a()),
      r(),
      b(),
      l(),
      h(),
      _(),
      ee(),
      x(),
      oe(),
      B(),
      (V = o()),
      (H = `var(--learning-block-color-primary)`),
      (U = `var(--learning-block-accent)`),
      (W = `var(--text-secondary)`),
      (G = `var(--text-secondary)`),
      (K = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (q = `var(--learning-block-color-pink)`),
      (le = 0.62),
      (J = 12),
      (Y = ({ children: e, maxWidth: t, ...n }) => {
        let r =
          Array.from(e).reduce(
            (e, t) => (/\s/u.test(t) ? e + J * 0.35 : e + J * le),
            0,
          ) > t
            ? { textLength: t, lengthAdjust: `spacingAndGlyphs` }
            : {};
        return (0, V.jsx)(`text`, { ...r, ...n, children: e });
      }),
      (X = (e, t) => {
        let n = e.formatMessage({
            id: `learningBlock.acidBaseTitration.strength.strongAcid`,
            defaultMessage: `strong acid`,
          }),
          r = e.formatMessage({
            id: `learningBlock.acidBaseTitration.strength.weakAcid`,
            defaultMessage: `weak acid`,
          }),
          i = e.formatMessage({
            id: `learningBlock.acidBaseTitration.strength.strongBase`,
            defaultMessage: `strong base`,
          }),
          a = e.formatMessage({
            id: `learningBlock.acidBaseTitration.strength.weakBase`,
            defaultMessage: `weak base`,
          });
        return t === `strong-weak`
          ? {
              acidFormula: `\\mathrm{HCl}`,
              baseFormula: `\\mathrm{NH_3}`,
              acidStrength: n,
              baseStrength: a,
              selectorLabel: e.formatMessage({
                id: `learningBlock.acidBaseTitration.experiment.strongWeak`,
                defaultMessage: `Strong acid / weak base`,
              }),
            }
          : t === `weak-strong`
            ? {
                acidFormula: `\\mathrm{CH_3COOH}`,
                baseFormula: `\\mathrm{NaOH}`,
                acidStrength: r,
                baseStrength: i,
                selectorLabel: e.formatMessage({
                  id: `learningBlock.acidBaseTitration.experiment.weakStrong`,
                  defaultMessage: `Weak acid / strong base`,
                }),
              }
            : {
                acidFormula: `\\mathrm{HCl}`,
                baseFormula: `\\mathrm{NaOH}`,
                acidStrength: n,
                baseStrength: i,
                selectorLabel: e.formatMessage({
                  id: `learningBlock.acidBaseTitration.experiment.strongStrong`,
                  defaultMessage: `Strong acid / strong base`,
                }),
              };
      }),
      (ue = (e, t) =>
        t === `equivalence`
          ? e.formatMessage({
              id: `learningBlock.acidBaseTitration.region.equivalence`,
              defaultMessage: `Equivalence point`,
            })
          : t === `post-equivalence`
            ? e.formatMessage({
                id: `learningBlock.acidBaseTitration.region.postEquivalence`,
                defaultMessage: `Post-equivalence`,
              })
            : e.formatMessage({
                id: `learningBlock.acidBaseTitration.region.preEquivalence`,
                defaultMessage: `Pre-equivalence`,
              })),
      (de = (e, t) =>
        ({
          "red-pink": e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.redPink`,
            defaultMessage: `red-pink`,
          }),
          orange: e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.orange`,
            defaultMessage: `orange`,
          }),
          yellow: e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.yellow`,
            defaultMessage: `yellow`,
          }),
          green: e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.green`,
            defaultMessage: `green`,
          }),
          blue: e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.blue`,
            defaultMessage: `blue`,
          }),
          violet: e.formatMessage({
            id: `learningBlock.acidBaseTitration.indicator.violet`,
            defaultMessage: `violet`,
          }),
        })[t]),
      (Z = (e, t) =>
        t === `strong-weak`
          ? e.formatMessage({
              id: `learningBlock.acidBaseTitration.caption.strongWeakEquivalence`,
              defaultMessage: `NH₄⁺ transfers a proton to water, forming H₃O⁺ and making the solution acidic.`,
            })
          : t === `weak-strong`
            ? e.formatMessage({
                id: `learningBlock.acidBaseTitration.caption.weakStrongEquivalence`,
                defaultMessage: `CH₃COO⁻ accepts a proton from water, forming OH⁻ and making the solution basic.`,
              })
            : e.formatMessage({
                id: `learningBlock.acidBaseTitration.caption.strongStrongEquivalence`,
                defaultMessage: `Na⁺ and Cl⁻ are not appreciably acidic or basic, so the solution is neutral.`,
              })),
      (fe = ({ values: e }) => {
        "use forget";
        let n = i(),
          r = S(e),
          a = r.experiment === `weak-strong` ? `CH₃COOH` : `HCl`,
          o = r.experiment === `strong-weak` ? `NH₃` : `NaOH`,
          s =
            r.region === `equivalence`
              ? t({
                  id: `learningBlock.acidBaseTitration.equivalenceCaption`,
                  defaultMessage: `With {volume} mL of {acid} added to {base}, the solution is at equivalence with pH {ph}. {meaning}`,
                })
              : r.region === `pre-equivalence`
                ? t({
                    id: `learningBlock.acidBaseTitration.preEquivalenceCaption`,
                    defaultMessage: `With {volume} mL of {acid} added to {base}, the solution is before equivalence at pH {ph}.`,
                  })
                : t({
                    id: `learningBlock.acidBaseTitration.postEquivalenceCaption`,
                    defaultMessage: `With {volume} mL of {acid} added to {base}, the solution is after equivalence at pH {ph}.`,
                  });
        return (0, V.jsx)(f, {
          children: (0, V.jsx)(u, {
            children: n.formatMessage(s, {
              acid: a,
              base: o,
              volume: n.formatNumber(r.acidVolumeMl, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
              ph: n.formatNumber(r.ph, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              meaning: r.region === `equivalence` ? Z(n, r.experiment) : ``,
            }),
          }),
        });
      }),
      (pe = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = r.formatMessage({
            id: `learningBlock.acidBaseTitration.controls.experiment`,
            defaultMessage: `Acid / base strength`,
          }),
          c = r.formatMessage({
            id: `learningBlock.acidBaseTitration.controls.acidVolume`,
            defaultMessage: `Acid added`,
          }),
          l = w.allowedValues.map((e, t) => ({
            value: t,
            label:
              e === `strong-strong`
                ? r.formatMessage({
                    id: `learningBlock.acidBaseTitration.experiment.strong`,
                    defaultMessage: `Strong`,
                  })
                : e === `strong-weak`
                  ? r.formatMessage({
                      id: `learningBlock.acidBaseTitration.experiment.weakBase`,
                      defaultMessage: `Weak base`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.acidBaseTitration.experiment.weakAcid`,
                      defaultMessage: `Weak acid`,
                    }),
          })),
          u = w.allowedValues.indexOf(a.experiment);
        return (0, V.jsxs)(d, {
          screenReaderContent: (0, V.jsx)(n, {
            id: `learningBlock.acidBaseTitration.controlsDescription`,
            defaultMessage: `Choose an acid and base strength pairing. Adjust the acid volume or add one 0.5 milliliter drop to update the burette, flask, universal-indicator color, titration-curve marker, region, and pH together.`,
          }),
          children: [
            (0, V.jsx)(g, {
              inputs: [
                {
                  variable: o,
                  variableFormat: `text`,
                  min: 0,
                  max: w.allowedValues.length - 1,
                  step: 1,
                  value: u,
                  ariaLabel: o,
                  options: l,
                  onChange: (e) => {
                    let n = w.allowedValues[e] ?? w.defaultValue;
                    t(
                      { ...a, experiment: n },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                    );
                  },
                },
                {
                  variable: c,
                  variableFormat: `text`,
                  unit: `mL`,
                  min: T.min,
                  max: T.max,
                  step: T.step,
                  value: a.acidVolumeMl,
                  ariaLabel: c,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.acidBaseTitration.controls.acidVolumeValue`,
                      defaultMessage: `{volumeCount, plural, one {{volume} milliliter} other {{volume} milliliters}} of acid added`,
                    },
                    {
                      volumeCount: m(a.acidVolumeMl, {
                        maximumFractionDigits: 2,
                      }),
                      volume: r.formatNumber(a.acidVolumeMl, {
                        maximumFractionDigits: 2,
                      }),
                    },
                  ),
                  formatValueForInput: (e) =>
                    r.formatNumber(e, {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                      useGrouping: !1,
                    }),
                  onChange: (e) =>
                    t(
                      { ...a, acidVolumeMl: e },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, V.jsx)(y, {
              children: (0, V.jsx)(ne, {
                disabled: a.acidVolumeMl >= T.max,
                onClick: () =>
                  t((e) => ie(e), s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: (0, V.jsx)(n, {
                  id: `learningBlock.acidBaseTitration.controls.addDrop`,
                  defaultMessage: `Add 0.5 mL drop`,
                }),
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e, isThumbnail: r, onAddDrop: a, disabled: o = !1 }) => {
        "use forget";
        let s = i(),
          c = `acid-base-flask-${(0, ce.useId)().replace(/:/g, ``)}`,
          l = C(e),
          u = S(l),
          d = X(s, u.experiment),
          f = u.experiment === `weak-strong` ? `CH₃COOH` : `HCl`,
          p = u.experiment === `strong-weak` ? `NH₃` : `NaOH`,
          h = 14 + (1 - u.buretteRemainingFraction) * 67,
          g = Math.max(0, 81 - h),
          _ = 25 + (u.acidVolumeMl / T.max) * 12,
          v = 185 - _,
          ee = s.formatMessage(
            u.experiment === `weak-strong`
              ? t({
                  id: `learningBlock.acidBaseTitration.visibleStrength.weakAcid`,
                  defaultMessage: `Weak acid`,
                })
              : t({
                  id: `learningBlock.acidBaseTitration.visibleStrength.strongAcid`,
                  defaultMessage: `Strong acid`,
                }),
          ),
          te = s.formatMessage(
            u.experiment === `strong-weak`
              ? t({
                  id: `learningBlock.acidBaseTitration.visibleStrength.weakBase`,
                  defaultMessage: `Weak base`,
                })
              : t({
                  id: `learningBlock.acidBaseTitration.visibleStrength.strongBase`,
                  defaultMessage: `Strong base`,
                }),
          ),
          y = s.formatMessage(
            {
              id: `learningBlock.acidBaseTitration.concentrationWithUnit`,
              defaultMessage: `{concentration} M`,
            },
            {
              concentration: s.formatNumber(0.1, {
                minimumFractionDigits: 3,
                maximumFractionDigits: 3,
              }),
            },
          ),
          b = s.formatMessage(
            {
              id: `learningBlock.acidBaseTitration.volumeWithUnit`,
              defaultMessage: `{volume} mL`,
            },
            {
              volume: s.formatNumber(10, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
            },
          ),
          ne = de(s, u.indicator.colorKey),
          re = s.formatMessage(
            {
              id: `learningBlock.acidBaseTitration.stopcockAriaLabel`,
              defaultMessage: `Open the stopcock to add 0.5 mL of {acid}.`,
            },
            { acid: u.experiment === `weak-strong` ? `CH3COOH` : `HCl` },
          ),
          x = s.formatMessage(
            {
              id: `learningBlock.acidBaseTitration.apparatusAriaLabel`,
              defaultMessage: `Burette containing {acidStrength} {acidFormula} at 0.100 molar above a flask that began with 10.0 milliliters of {baseStrength} {baseFormula} at 0.100 molar. {volumeCount, plural, one {{volume} milliliter of acid has} other {{volume} milliliters of acid have}} been added. The universal indicator is {indicator}, corresponding to pH {ph}.`,
            },
            {
              volumeCount: m(u.acidVolumeMl, { maximumFractionDigits: 2 }),
              acidStrength: d.acidStrength,
              acidFormula: u.experiment === `weak-strong` ? `CH3COOH` : `HCl`,
              baseStrength: d.baseStrength,
              baseFormula: u.experiment === `strong-weak` ? `NH3` : `NaOH`,
              volume: s.formatNumber(u.acidVolumeMl, {
                maximumFractionDigits: 2,
              }),
              indicator: ne,
              ph: s.formatNumber(u.ph, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
            },
          );
        return r
          ? (0, V.jsx)(`div`, {
              className: `pointer-events-none absolute top-2 right-2 flex items-end gap-1`,
              role: `img`,
              "aria-label": x,
              children: (0, V.jsxs)(`svg`, {
                "aria-hidden": !0,
                viewBox: `0 0 42 54`,
                className: `h-10 w-8`,
                children: [
                  (0, V.jsx)(`defs`, {
                    children: (0, V.jsx)(`clipPath`, {
                      id: c,
                      children: (0, V.jsx)(`path`, {
                        d: `M15 5h12v14l11 25c1 3-1 5-5 5H9c-4 0-6-2-5-5l11-25Z`,
                      }),
                    }),
                  }),
                  (0, V.jsx)(`rect`, {
                    x: `4`,
                    y: 49 - 38 * u.flaskFillFraction,
                    width: `34`,
                    height: 38 * u.flaskFillFraction,
                    fill: u.indicator.cssColor,
                    clipPath: `url(#${c})`,
                  }),
                  (0, V.jsx)(`path`, {
                    d: `M15 5h12v14l11 25c1 3-1 5-5 5H9c-4 0-6-2-5-5l11-25V5`,
                    fill: `none`,
                    stroke: G,
                    strokeWidth: `2`,
                    strokeLinejoin: `round`,
                  }),
                ],
              }),
            })
          : (0, V.jsxs)(`section`, {
              className: `text-token-text-primary ${z.apparatus}`,
              role: `group`,
              "aria-label": x,
              children: [
                (0, V.jsx)(`div`, {
                  className: `text-xs font-semibold ${z.apparatusTitle}`,
                  children: (0, V.jsx)(n, {
                    id: `learningBlock.acidBaseTitration.apparatusTitle`,
                    defaultMessage: `Universal indicator`,
                  }),
                }),
                (0, V.jsxs)(`div`, {
                  className: z.apparatusDiagram,
                  children: [
                    (0, V.jsxs)(`svg`, {
                      "aria-hidden": !0,
                      viewBox: `24 0 227 218`,
                      className: z.apparatusSvg,
                      children: [
                        (0, V.jsx)(`defs`, {
                          children: (0, V.jsx)(`clipPath`, {
                            id: c,
                            children: (0, V.jsx)(`path`, {
                              d: `M89 181 L112 137 L112 111 L168 111 L168 137 L191 181 Q194 191 181 194 L99 194 Q86 191 89 181 Z`,
                            }),
                          }),
                        }),
                        (0, V.jsx)(Y, {
                          x: `26`,
                          y: `17`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs font-semibold`,
                          maxWidth: 84,
                          children: s.formatMessage({
                            id: `learningBlock.acidBaseTitration.titrantLabel`,
                            defaultMessage: `Acid`,
                          }),
                        }),
                        (0, V.jsx)(`text`, {
                          x: `26`,
                          y: `32`,
                          fill: `currentColor`,
                          className: `text-xs font-semibold`,
                          children: f,
                        }),
                        (0, V.jsx)(Y, {
                          x: `26`,
                          y: `46`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          maxWidth: 84,
                          children: y,
                        }),
                        (0, V.jsx)(Y, {
                          x: `26`,
                          y: `58`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          maxWidth: 84,
                          children: ee,
                        }),
                        (0, V.jsx)(`rect`, {
                          x: `126`,
                          y: `10`,
                          width: `28`,
                          height: `76`,
                          rx: `3`,
                          fill: K,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `2`,
                        }),
                        (0, V.jsx)(`rect`, {
                          className: z.liquid,
                          x: `130`,
                          y: h,
                          width: `20`,
                          height: g,
                          rx: `1`,
                          fill: `color-mix(in srgb, ${q} 45%, transparent)`,
                        }),
                        [25, 40, 55, 70].map((e, t) =>
                          (0, V.jsx)(
                            `line`,
                            {
                              x1: `126`,
                              y1: e,
                              x2: t % 2 == 0 ? 134 : 131,
                              y2: e,
                              stroke: `var(--text-primary)`,
                              strokeWidth: `1`,
                            },
                            e,
                          ),
                        ),
                        (0, V.jsx)(`path`, {
                          d: `M133 86 L147 86 L144 96 L136 96 Z`,
                          fill: K,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `2`,
                        }),
                        (0, V.jsx)(`line`, {
                          x1: `140`,
                          y1: `96`,
                          x2: `140`,
                          y2: `104`,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `2`,
                        }),
                        (0, V.jsx)(`line`, {
                          x1: `119`,
                          y1: `93`,
                          x2: `161`,
                          y2: `93`,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `4`,
                          strokeLinecap: `round`,
                        }),
                        (0, V.jsx)(`circle`, {
                          cx: `140`,
                          cy: `93`,
                          r: `4.5`,
                          fill: U,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `1.5`,
                        }),
                        (0, V.jsx)(
                          `ellipse`,
                          {
                            className: `${z.drop} ${l.dropPulse > 0 ? z.dropActive : ``}`,
                            cx: `140`,
                            cy: `106`,
                            rx: `4`,
                            ry: `4`,
                            fill: q,
                          },
                          l.dropPulse,
                        ),
                        (0, V.jsx)(`path`, {
                          d: `M112 111 L112 137 L89 181 Q86 191 99 194 L181 194 Q194 191 191 181 L168 137 L168 111`,
                          fill: K,
                          fillOpacity: `0.2`,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `2.5`,
                          strokeLinejoin: `round`,
                        }),
                        (0, V.jsx)(`rect`, {
                          className: z.liquid,
                          x: `84`,
                          y: v,
                          width: `112`,
                          height: _ + 10,
                          fill: u.indicator.cssColor,
                          fillOpacity: `0.82`,
                          clipPath: `url(#${c})`,
                        }),
                        (0, V.jsx)(`ellipse`, {
                          className: z.liquid,
                          cx: `140`,
                          cy: v,
                          rx: `35`,
                          ry: `5`,
                          fill: u.indicator.cssColor,
                          fillOpacity: `0.96`,
                          clipPath: `url(#${c})`,
                        }),
                        (0, V.jsx)(`line`, {
                          x1: `113`,
                          y1: `111`,
                          x2: `167`,
                          y2: `111`,
                          stroke: `var(--text-primary)`,
                          strokeWidth: `2.5`,
                        }),
                        (0, V.jsx)(Y, {
                          x: `198`,
                          y: `134`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs font-semibold`,
                          maxWidth: 51,
                          children: s.formatMessage({
                            id: `learningBlock.acidBaseTitration.analyteLabel`,
                            defaultMessage: `Base`,
                          }),
                        }),
                        (0, V.jsx)(`text`, {
                          x: `198`,
                          y: `148`,
                          fill: `currentColor`,
                          className: `text-xs font-semibold`,
                          children: p,
                        }),
                        (0, V.jsx)(Y, {
                          x: `198`,
                          y: `162`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          maxWidth: 51,
                          children: b,
                        }),
                        (0, V.jsx)(Y, {
                          x: `198`,
                          y: `174`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          maxWidth: 51,
                          children: y,
                        }),
                        (0, V.jsx)(Y, {
                          x: `198`,
                          y: `186`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          maxWidth: 51,
                          children: te,
                        }),
                      ],
                    }),
                    a &&
                      (0, V.jsx)(`button`, {
                        type: `button`,
                        className: z.stopcockButton,
                        "aria-label": re,
                        disabled: o,
                        onClick: a,
                      }),
                  ],
                }),
              ],
            });
      }),
      ($ = ({ values: e, isThumbnail: t, isWideLayout: n = !1 }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = S(a),
          s = r.formatMessage({
            id: `learningBlock.acidBaseTitration.equivalenceGuide`,
            defaultMessage: `Equivalence point`,
          }),
          c = r.formatMessage({
            id: `learningBlock.acidBaseTitration.xAxisLabel`,
            defaultMessage: `Acid added (mL)`,
          }),
          l = X(r, o.experiment),
          u = r.formatMessage(
            {
              id: `learningBlock.acidBaseTitration.plotAriaLabel`,
              defaultMessage: `Descending pH curve for {pair}, on fixed axes from 0 to 20 milliliters of acid added and pH 0 to 14. The equivalence guide is at 10.0 milliliters. The current marker is at {volumeCount, plural, one {{volume} milliliter} other {{volume} milliliters}} and pH {ph}, in the {region} region.`,
            },
            {
              volumeCount: m(o.acidVolumeMl, { maximumFractionDigits: 2 }),
              pair: l.selectorLabel,
              volume: r.formatNumber(o.acidVolumeMl, {
                maximumFractionDigits: 2,
              }),
              ph: r.formatNumber(o.ph, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              region: ue(r, o.region),
            },
          ),
          d = [
            {
              x: o.acidVolumeMl,
              y: o.ph,
              appearance: {
                fill: o.indicator.cssColor,
                stroke: K,
                strokeWidth: t ? 1 : 1.5,
                radius: t ? 3.5 : 5,
              },
            },
          ],
          f = [
            {
              id: `equivalence-guide`,
              from: { x: 10, y: 0 },
              to: { x: 10, y: 14 },
              kind: `guide`,
              stroke: W,
              strokeDasharray: `5 4`,
              strokeWidth: t ? 1.2 : 1.5,
              opacity: 0.82,
            },
          ];
        return (0, V.jsx)(v, {
          ...te(t ? `thumbnail` : `standard`),
          canvasSize:
            !t && n ? { width: 600, height: 260, padding: 0 } : void 0,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 20, yMin: 0, yMax: 14 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `titration-curve`,
              kind: `polyline`,
              points: ae(o.experiment, o.acidVolumeMl),
              stroke: H,
              strokeWidth: t ? 2.5 : 3,
            },
          ],
          segments: f,
          points: d,
          annotations:
            t || !n
              ? []
              : [
                  {
                    kind: `frameLabel`,
                    label: s,
                    labelFormat: `text`,
                    labelStyle: `background_text`,
                    anchor: `top-center`,
                    offsetPx: 12,
                  },
                ],
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: t ? void 0 : c,
          xAxisLabelFormat: `text`,
          yAxisLabel: t ? void 0 : `pH`,
          yAxisLabelFormat: `text`,
          formatCoordinateValue: (e) =>
            Number.isInteger(e) ? e.toFixed(0) : e.toFixed(1),
        });
      }),
      (me = ({ values: e, setValues: t, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = r === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = re({
            disabled: o,
            minWidth: 431,
          }),
          u = C(e),
          d = a.formatMessage({
            id: `learningBlock.acidBaseTitration.curveGroupLabel`,
            defaultMessage: `Titration curve`,
          }),
          f = a.formatMessage({
            id: `learningBlock.acidBaseTitration.interactionHint`,
            defaultMessage: `Use the blue stopcock to add one drop.`,
          });
        return o
          ? (0, V.jsxs)(`div`, {
              className: `text-token-text-primary relative h-full w-full overflow-hidden`,
              children: [
                (0, V.jsx)($, { values: u, isThumbnail: !0 }),
                (0, V.jsx)(Q, { values: u, isThumbnail: !0 }),
              ],
            })
          : (0, V.jsxs)(`div`, {
              ref: l,
              className: `text-token-text-primary ${z.root}`,
              children: [
                (0, V.jsx)(`div`, {
                  className: z.interactionHint,
                  children: f,
                }),
                (0, V.jsxs)(`div`, {
                  className: z.layout,
                  children: [
                    (0, V.jsx)(Q, {
                      values: u,
                      isThumbnail: !1,
                      onAddDrop: () =>
                        t(
                          (e) => ie(e),
                          s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                        ),
                      disabled: u.acidVolumeMl >= T.max,
                    }),
                    (0, V.jsxs)(`section`, {
                      className: z.plotRegion,
                      "aria-label": d,
                      "data-testid": `acid-base-titration-plot`,
                      children: [
                        (0, V.jsx)(`div`, {
                          className: `text-xs font-semibold ${z.plotTitle}`,
                          children: (0, V.jsx)(n, {
                            id: `learningBlock.acidBaseTitration.plotTitle`,
                            defaultMessage: `Titration curve`,
                          }),
                        }),
                        (0, V.jsx)(`div`, {
                          className: z.plotCanvas,
                          children: (0, V.jsx)($, {
                            values: u,
                            isThumbnail: !1,
                            isWideLayout: c,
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
he();
export {
  fe as AcidBaseTitrationCaption,
  pe as AcidBaseTitrationControls,
  me as AcidBaseTitrationVisualization,
};
//# sourceMappingURL=visualization-b510bf4fcd35.js.map
