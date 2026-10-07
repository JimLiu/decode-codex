import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import { n as _, t as v } from "./type-8376aae4ceec.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (v(),
      (y = _.parameters.molecule.allowedValues),
      (b = { x: 180, y: 104 }),
      (x = {
        CO2: {
          molecule: `CO2`,
          formula: `CO₂`,
          shape: `linear`,
          central: `C`,
          centralCharge: `positive`,
          bonds: [
            {
              atom: `O`,
              end: { x: 70, y: 104 },
              charge: `negative`,
              strength: 1,
              towardCenter: !1,
              order: 2,
            },
            {
              atom: `O`,
              end: { x: 290, y: 104 },
              charge: `negative`,
              strength: 1,
              towardCenter: !1,
              order: 2,
            },
          ],
          lonePairs: 0,
          polar: !1,
        },
        H2O: {
          molecule: `H2O`,
          formula: `H₂O`,
          shape: `bent`,
          central: `O`,
          centralCharge: `negative`,
          bonds: [
            {
              atom: `H`,
              end: { x: 108, y: 160 },
              charge: `positive`,
              strength: 0.9,
              towardCenter: !0,
            },
            {
              atom: `H`,
              end: { x: 252, y: 160 },
              charge: `positive`,
              strength: 0.9,
              towardCenter: !0,
            },
          ],
          lonePairs: 2,
          polar: !0,
        },
        BF3: {
          molecule: `BF3`,
          formula: `BF₃`,
          shape: `trigonal-planar`,
          central: `B`,
          centralCharge: `positive`,
          bonds: [
            {
              atom: `F`,
              end: { x: 180, y: 18 },
              charge: `negative`,
              strength: 1,
              towardCenter: !1,
            },
            {
              atom: `F`,
              end: { x: 105, y: 147 },
              charge: `negative`,
              strength: 1,
              towardCenter: !1,
            },
            {
              atom: `F`,
              end: { x: 255, y: 147 },
              charge: `negative`,
              strength: 1,
              towardCenter: !1,
            },
          ],
          lonePairs: 0,
          polar: !1,
        },
        NH3: {
          molecule: `NH3`,
          formula: `NH₃`,
          shape: `trigonal-pyramidal`,
          central: `N`,
          centralCharge: `negative`,
          bonds: [
            {
              atom: `H`,
              end: { x: 96, y: 145 },
              charge: `positive`,
              strength: 0.62,
              towardCenter: !0,
            },
            {
              atom: `H`,
              end: { x: 264, y: 145 },
              charge: `positive`,
              strength: 0.62,
              towardCenter: !0,
            },
            {
              atom: `H`,
              end: { x: 180, y: 178 },
              charge: `positive`,
              strength: 0.62,
              towardCenter: !0,
              style: `wedge`,
            },
          ],
          lonePairs: 1,
          polar: !0,
        },
        CCl4: {
          molecule: `CCl4`,
          formula: `CCl₄`,
          shape: `tetrahedral`,
          central: `C`,
          centralCharge: `positive`,
          bonds: [
            {
              atom: `Cl`,
              end: { x: 108, y: 42 },
              charge: `negative`,
              strength: 0.78,
              towardCenter: !1,
            },
            {
              atom: `Cl`,
              end: { x: 252, y: 42 },
              charge: `negative`,
              strength: 0.78,
              towardCenter: !1,
              style: `dashed`,
            },
            {
              atom: `Cl`,
              end: { x: 96, y: 166 },
              charge: `negative`,
              strength: 0.78,
              towardCenter: !1,
              style: `wedge`,
            },
            {
              atom: `Cl`,
              end: { x: 264, y: 166 },
              charge: `negative`,
              strength: 0.78,
              towardCenter: !1,
            },
          ],
          lonePairs: 0,
          polar: !1,
        },
        CH3Cl: {
          molecule: `CH3Cl`,
          formula: `CH₃Cl`,
          shape: `tetrahedral`,
          central: `C`,
          centralCharge: null,
          bonds: [
            {
              atom: `Cl`,
              end: { x: 180, y: 20 },
              charge: `negative`,
              strength: 0.82,
              towardCenter: !1,
            },
            {
              atom: `H`,
              end: { x: 96, y: 148 },
              charge: `positive`,
              strength: 0.24,
              towardCenter: !0,
            },
            {
              atom: `H`,
              end: { x: 264, y: 148 },
              charge: `positive`,
              strength: 0.24,
              towardCenter: !0,
              style: `dashed`,
            },
            {
              atom: `H`,
              end: { x: 180, y: 178 },
              charge: `positive`,
              strength: 0.24,
              towardCenter: !0,
              style: `wedge`,
            },
          ],
          lonePairs: 0,
          polar: !0,
        },
      }),
      (S = (e) => (typeof e == `string` && y.includes(e) ? e : `H2O`)),
      (C = (e) => x[S(e)]),
      (w = (e) =>
        ({
          CO2: `H2O`,
          H2O: `CO2`,
          BF3: `NH3`,
          NH3: `BF3`,
          CCl4: `CH3Cl`,
          CH3Cl: `CCl4`,
        })[e]),
      (T = b));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (t(),
      i(),
      c(),
      d(),
      h(),
      p(),
      E(),
      (D = r()),
      (O = {
        CO2: `CO₂`,
        H2O: `H₂O`,
        BF3: `BF₃`,
        NH3: `NH₃`,
        CCl4: `CCl₄`,
        CH3Cl: `CH₃Cl`,
      }),
      (k = [
        [`CO2`, `H2O`],
        [`BF3`, `NH3`],
        [`CCl4`, `CH3Cl`],
      ]),
      (A = k.map((e) =>
        l(e.map((e, t) => ({ value: t, label: O[e], ariaLabel: e }))),
      )),
      (j = (e) => {
        if (e.style === `wedge`) {
          let t = e.end.x - T.x,
            n = e.end.y - T.y,
            r = Math.hypot(t, n),
            i = (-n / r) * 8,
            a = (t / r) * 8;
          return (0, D.jsx)(`path`, {
            d: `M ${T.x} ${T.y} L ${e.end.x + i} ${e.end.y + a} L ${e.end.x - i} ${e.end.y - a} Z`,
            fill: `var(--text-secondary)`,
            opacity: 0.72,
          });
        }
        if (e.order === 2) {
          let t = e.end.x - T.x,
            n = e.end.y - T.y,
            r = Math.hypot(t, n),
            i = (-n / r) * 3,
            a = (t / r) * 3;
          return (0, D.jsxs)(D.Fragment, {
            children: [
              (0, D.jsx)(m, {
                color: `var(--text-secondary)`,
                from: { x: T.x + i, y: T.y + a },
                strokeWidth: 2,
                to: { x: e.end.x + i, y: e.end.y + a },
                variant: `solidNeutral`,
              }),
              (0, D.jsx)(m, {
                color: `var(--text-secondary)`,
                from: { x: T.x - i, y: T.y - a },
                strokeWidth: 2,
                to: { x: e.end.x - i, y: e.end.y - a },
                variant: `solidNeutral`,
              }),
            ],
          });
        }
        return (0, D.jsx)(m, {
          color: `var(--text-secondary)`,
          dashArray: e.style === `dashed` ? `4 4` : void 0,
          from: T,
          opacity: e.style === `dashed` ? 0.75 : void 0,
          strokeWidth: 2.5,
          to: e.end,
          variant: e.style === `dashed` ? `guideDashed` : `solidNeutral`,
        });
      }),
      (M = (e, t) => {
        let n = e.end.x - T.x,
          r = e.end.y - T.y,
          i = Math.hypot(n, r),
          a = t ? 10 : 14,
          o = (-r / i) * a,
          s = (n / i) * a,
          c = { x: T.x + o + n * 0.2, y: T.y + s + r * 0.2 },
          l = { x: e.end.x + o - n * 0.18, y: e.end.y + s - r * 0.18 },
          u = e.towardCenter ? l : c,
          d = e.towardCenter ? c : l,
          f = e.towardCenter ? -1 : 1,
          p = { x: u.x - (n / i) * f * 4, y: u.y - (r / i) * f * 4 };
        return (0, D.jsxs)(D.Fragment, {
          children: [
            (0, D.jsx)(g, {
              anchor: u,
              color: `var(--learning-block-color-primary)`,
              maxLength: Math.hypot(l.x - c.x, l.y - c.y),
              minLength: t ? 15 : 18,
              size: e.strength,
              strokeWidth: t ? 2.4 : 2.2,
              toward: d,
            }),
            t
              ? null
              : (0, D.jsx)(m, {
                  color: `var(--learning-block-color-primary)`,
                  from: { x: p.x - o * 0.25, y: p.y - s * 0.25 },
                  strokeWidth: 1.8,
                  to: { x: p.x + o * 0.25, y: p.y + s * 0.25 },
                  variant: `solidNeutral`,
                }),
          ],
        });
      }),
      (N = (e) => (e === `positive` ? `δ+` : `δ−`)),
      (P = (e, t) => {
        switch (e) {
          case `linear`:
            return t.formatMessage({
              id: `learningBlock.molecularPolarity.linear`,
              defaultMessage: `linear`,
            });
          case `bent`:
            return t.formatMessage({
              id: `learningBlock.molecularPolarity.bent`,
              defaultMessage: `bent`,
            });
          case `trigonal-planar`:
            return t.formatMessage({
              id: `learningBlock.molecularPolarity.trigonalPlanar`,
              defaultMessage: `trigonal planar`,
            });
          case `trigonal-pyramidal`:
            return t.formatMessage({
              id: `learningBlock.molecularPolarity.trigonalPyramidal`,
              defaultMessage: `trigonal pyramidal`,
            });
          case `tetrahedral`:
            return t.formatMessage({
              id: `learningBlock.molecularPolarity.tetrahedral`,
              defaultMessage: `tetrahedral`,
            });
        }
      }),
      (F = ({
        label: e,
        chargeText: t,
        x: n,
        y: r,
        central: i = !1,
        thumbnail: a = !1,
      }) => {
        let o = !i && r < T.y - 25;
        return (0, D.jsxs)(`div`, {
          className: `absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-xs font-semibold`,
          style: { left: `${(n / 360) * 100}%`, top: `${(r / 214) * 100}%` },
          children: [
            (0, D.jsx)(`span`, {
              className: `text-token-text-primary flex items-center justify-center rounded-full px-1 ${a ? `h-5 min-w-5` : `h-7 min-w-7`}`,
              style: {
                background: i
                  ? `var(--learning-block-accent-surface)`
                  : `color-mix(in srgb, var(--learning-block-color-secondary) 16%, var(--bg-primary))`,
                border: `1px solid ${i ? `var(--learning-block-accent)` : `var(--learning-block-color-secondary)`}`,
              },
              children: e,
            }),
            !a && t
              ? (0, D.jsx)(`span`, {
                  className: `text-token-text-secondary absolute left-1/2 -translate-x-1/2 whitespace-nowrap ${o ? `bottom-full` : `top-full`}`,
                  children: t,
                })
              : null,
          ],
        });
      }),
      (I = ({ model: e, thumbnail: t }) => {
        let r = n();
        return (0, D.jsxs)(`section`, {
          className: `mx-auto w-full min-w-0 flex-1`,
          children: [
            t
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `text-token-text-primary mb-1 min-h-5 text-center text-xs font-semibold`,
                  children: [
                    e.formula,
                    (0, D.jsxs)(`span`, {
                      className: `text-token-text-secondary font-normal`,
                      children: [` `, `· `, P(e.shape, r)],
                    }),
                  ],
                }),
            (0, D.jsxs)(`div`, {
              className: `relative mx-auto w-full`,
              style: { aspectRatio: `360 / 214`, maxWidth: t ? 112 : 200 },
              children: [
                (0, D.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 360 214`,
                  children: [
                    e.bonds.map((e, t) =>
                      (0, D.jsx)(`g`, { children: j(e) }, `bond-${t}`),
                    ),
                    e.bonds.map((e, n) =>
                      (0, D.jsx)(`g`, { children: M(e, t) }, `dipole-${n}`),
                    ),
                    e.lonePairs > 0
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(`circle`, {
                              cx: 173,
                              cy: 67,
                              r: 3,
                              fill: `var(--text-secondary)`,
                            }),
                            (0, D.jsx)(`circle`, {
                              cx: 187,
                              cy: 67,
                              r: 3,
                              fill: `var(--text-secondary)`,
                            }),
                            e.lonePairs === 2
                              ? (0, D.jsxs)(D.Fragment, {
                                  children: [
                                    (0, D.jsx)(`circle`, {
                                      cx: 157,
                                      cy: 78,
                                      r: 3,
                                      fill: `var(--text-secondary)`,
                                    }),
                                    (0, D.jsx)(`circle`, {
                                      cx: 203,
                                      cy: 78,
                                      r: 3,
                                      fill: `var(--text-secondary)`,
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        })
                      : null,
                    e.polar
                      ? (0, D.jsx)(g, {
                          anchor: {
                            x:
                              e.shape === `tetrahedral` ||
                              e.shape === `trigonal-pyramidal`
                                ? 226
                                : 180,
                            y: 207,
                          },
                          color: `var(--learning-block-accent)`,
                          maxLength: t ? 48 : 42,
                          minLength: t ? 48 : 42,
                          size: 1,
                          strokeWidth: t ? 4 : 3.5,
                          toward: {
                            x:
                              e.shape === `tetrahedral` ||
                              e.shape === `trigonal-pyramidal`
                                ? 226
                                : 180,
                            y: 157,
                          },
                        })
                      : (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(g, {
                              anchor: { x: 181, y: 194 },
                              color: `var(--text-secondary)`,
                              maxLength: 25,
                              minLength: 25,
                              size: 1,
                              strokeWidth: t ? 2.8 : 2.4,
                              toward: { x: 154, y: 194 },
                            }),
                            (0, D.jsx)(g, {
                              anchor: { x: 179, y: 194 },
                              color: `var(--text-secondary)`,
                              maxLength: 25,
                              minLength: 25,
                              size: 1,
                              strokeWidth: t ? 2.8 : 2.4,
                              toward: { x: 206, y: 194 },
                            }),
                          ],
                        }),
                  ],
                }),
                (0, D.jsx)(F, {
                  central: !0,
                  chargeText: e.centralCharge ? N(e.centralCharge) : void 0,
                  label: e.central,
                  x: T.x,
                  y: T.y,
                  thumbnail: t,
                }),
                e.bonds.map((e, n) =>
                  (0, D.jsx)(
                    F,
                    {
                      chargeText: N(e.charge),
                      label: e.atom,
                      x: e.end.x,
                      y: e.end.y,
                      thumbnail: t,
                    },
                    `atom-${n}`,
                  ),
                ),
              ],
            }),
          ],
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = C(e.molecule),
          a = C(w(i.molecule)),
          o = t === `thumbnail`,
          s = (e) =>
            r.formatMessage(
              {
                id: `learningBlock.molecularPolarity.moleculeDescription`,
                defaultMessage: `{formula}, {shape}, {lonePairs, plural, =0 {no central lone pairs} one {one central lone pair} other {# central lone pairs}}, {result}`,
              },
              {
                formula: e.formula,
                shape: P(e.shape, r),
                lonePairs: e.lonePairs,
                result: e.polar
                  ? r.formatMessage({
                      id: `learningBlock.molecularPolarity.ariaPolar`,
                      defaultMessage: `polar with a net dipole`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.molecularPolarity.ariaNonpolar`,
                      defaultMessage: `nonpolar because the bond dipoles cancel`,
                    }),
              },
            ),
          c = r.formatMessage(
            {
              id: `learningBlock.molecularPolarity.aria`,
              defaultMessage: `{molecules}. Bond-dipole arrows point toward the partially negative, more electronegative end; a thicker arrow shows any net dipole.`,
            },
            { molecules: o ? s(i) : `${s(a)}; ${s(i)}` },
          );
        return (0, D.jsx)(`div`, {
          "aria-label": c,
          className: `text-token-text-primary w-full min-w-0 ${o ? `` : `flex items-center justify-center px-6 pb-6`}`,
          role: `img`,
          children: (0, D.jsxs)(`div`, {
            className: `w-full min-w-0`,
            children: [
              o
                ? null
                : (0, D.jsxs)(`div`, {
                    className: `text-token-text-secondary mb-2 flex items-center justify-center gap-4 text-xs`,
                    children: [
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5`,
                        children: [
                          (0, D.jsxs)(`svg`, {
                            "aria-hidden": !0,
                            className: `h-3 w-7`,
                            viewBox: `0 0 28 12`,
                            children: [
                              (0, D.jsx)(g, {
                                anchor: { x: 2, y: 6 },
                                color: `var(--learning-block-color-primary)`,
                                maxLength: 23,
                                minLength: 23,
                                size: 1,
                                strokeWidth: 2,
                                toward: { x: 26, y: 6 },
                              }),
                              (0, D.jsx)(m, {
                                color: `var(--learning-block-color-primary)`,
                                from: { x: 2, y: 2 },
                                strokeWidth: 1.8,
                                to: { x: 2, y: 10 },
                                variant: `solidNeutral`,
                              }),
                            ],
                          }),
                          r.formatMessage({
                            id: `learningBlock.molecularPolarity.bondDipoles`,
                            defaultMessage: `Bond dipoles`,
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5`,
                        children: [
                          (0, D.jsx)(`svg`, {
                            "aria-hidden": !0,
                            className: `h-3 w-7`,
                            viewBox: `0 0 28 12`,
                            children: (0, D.jsx)(g, {
                              anchor: { x: 2, y: 6 },
                              color: `var(--learning-block-accent)`,
                              maxLength: 23,
                              minLength: 23,
                              size: 1,
                              strokeWidth: 3.5,
                              toward: { x: 26, y: 6 },
                            }),
                          }),
                          r.formatMessage({
                            id: `learningBlock.molecularPolarity.netDipole`,
                            defaultMessage: `Net dipole`,
                          }),
                        ],
                      }),
                    ],
                  }),
              (0, D.jsxs)(`div`, {
                className: `flex min-w-0 flex-col items-stretch gap-2 sm:flex-row sm:gap-4`,
                children: [
                  o ? null : (0, D.jsx)(I, { model: a, thumbnail: !1 }),
                  (0, D.jsx)(I, { model: i, thumbnail: o }),
                ],
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          r = C(e.molecule),
          i = C(w(r.molecule)),
          o = (e) =>
            e.polar
              ? t.formatMessage({
                  id: `learningBlock.molecularPolarity.captionPolar`,
                  defaultMessage: `net dipole → polar`,
                })
              : t.formatMessage({
                  id: `learningBlock.molecularPolarity.captionNonpolar`,
                  defaultMessage: `dipoles cancel → nonpolar`,
                });
        return (0, D.jsx)(s, {
          reserveLines: 2,
          children: (0, D.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.molecularPolarity.caption`,
                defaultMessage: `{left}: {leftResult} · {right}: {rightResult}`,
              },
              {
                left: i.formula,
                leftResult: o(i),
                right: r.formula,
                rightResult: o(r),
              },
            ),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        let r = n(),
          i = C(e.molecule),
          a = k.findIndex((e) => e.some((e) => e === i.molecule)),
          s = k[a] ?? k[0],
          c = s.findIndex((e) => e === i.molecule),
          d = l(
            k.map(([e, t], n) => ({
              value: n,
              label: r.formatMessage(
                {
                  id: `learningBlock.molecularPolarity.bondCountOption`,
                  defaultMessage: `{count, plural, one {# bond} other {# bonds}}`,
                },
                { count: n + 2 },
              ),
              ariaLabel: `${e} / ${t}`,
            })),
          );
        return (0, D.jsx)(o, {
          children: (0, D.jsx)(f, {
            inputs: [
              u(
                `molecule`,
                { min: 0, max: d.length - 1, step: 1, variable: `` },
                e,
                t,
                {
                  options: d,
                  optionLabelFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.molecularPolarity.pairSelector`,
                    defaultMessage: `Select a molecule comparison`,
                  }),
                  ariaValueText: d[a]?.label,
                  value: a,
                  mapValue: (e) => k[e]?.[c < 0 ? 0 : c] ?? `H2O`,
                },
              ),
              u(`molecule`, { min: 0, max: 1, step: 1, variable: `` }, e, t, {
                options: A[a] ?? A[0],
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.molecularPolarity.moleculeSelector`,
                  defaultMessage: `Select a molecule from the comparison`,
                }),
                ariaValueText: i.formula,
                value: c,
                mapValue: (e) => s[e] ?? `H2O`,
              }),
            ],
          }),
        });
      }));
  }))();
}
B();
export { R as Caption, z as Controls, L as Visualization };
//# sourceMappingURL=visualization-683cc47f9018.js.map
