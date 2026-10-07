import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as ee, t as g } from "./learning-block-path-6cee608f096f.js";
import {
  a as te,
  i as ne,
  n as _,
  r as v,
  t as re,
} from "./model-b0c57c4c50ba.js";
var y,
  b,
  x,
  S,
  C,
  w,
  ie,
  T,
  E,
  D,
  O,
  k,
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
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  ae,
  oe,
  Z,
  Q,
  se,
  ce,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  $,
  he;
function ge() {
  return (ge = e(() => {
    (s(),
      t(),
      c(),
      f(),
      ee(),
      m(),
      i(),
      ne(),
      (y = r()),
      (b = 400),
      (x = 180),
      (S = 76),
      (C = 104),
      (w = 4),
      (ie = 0.05),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-orange)`),
      (D = `var(--learning-block-color-yellow)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-color-purple)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-blue)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = [
        { key: `I`, x: 70, short: !1 },
        { key: `II`, x: 138, short: !0 },
        { key: `III`, x: 218, short: !1 },
        { key: `IV`, x: 286, short: !1 },
      ]),
      (F = [70, 218, 286]),
      (I = [
        16, 40, 64, 88, 112, 136, 160, 184, 208, 232, 256, 280, 304, 328, 352,
        376,
      ]),
      (L = [
        { x: 30, y: 24 },
        { x: 72, y: 40 },
        { x: 112, y: 22 },
        { x: 154, y: 40 },
        { x: 196, y: 22 },
        { x: 238, y: 40 },
        { x: 280, y: 22 },
        { x: 318, y: 40 },
        { x: 366, y: 22 },
      ]),
      (R = [
        { x: 74, y: 148 },
        { x: 120, y: 158 },
      ]),
      (z = [
        { x: 70, y: 96 },
        { x: 104, y: 112 },
        { x: 164, y: 112 },
        { x: 218, y: 96 },
        { x: 244, y: 62 },
        { x: 266, y: 62 },
        { x: 286, y: 82 },
      ]),
      (B = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n)),
      (V = (e) => {
        let t = B(e);
        return t * t * (3 - 2 * t);
      }),
      (H = (e, t, n) => e + (t - e) * V(n)),
      (U = (e, t, n) => B((e - t) / n)),
      (W = (e, t) => {
        let n = e.length - 1,
          r = B(t) * n,
          i = Math.min(Math.floor(r), n - 1),
          a = r - i,
          o = e[i],
          s = e[i + 1];
        return { x: H(o.x, s.x, a), y: H(o.y, s.y, a) };
      }),
      (G = (e, t) => {
        switch (t) {
          case `location`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.location.title`,
              defaultMessage: `Inner mitochondrial membrane`,
            });
          case `electronEntry`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.electronEntry.title`,
              defaultMessage: `Electrons enter the chain`,
            });
          case `protonPumping`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.protonPumping.title`,
              defaultMessage: `Electron transfer pumps H⁺`,
            });
          case `oxygenReduction`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.oxygenReduction.title`,
              defaultMessage: `Oxygen forms water`,
            });
          case `protonGradient`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.protonGradient.title`,
              defaultMessage: `The H⁺ gradient stores energy`,
            });
          case `atpSynthesis`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.atpSynthesis.title`,
              defaultMessage: `ATP synthase makes ATP`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t) {
          case `location`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.location.description`,
              defaultMessage: `The electron transport chain and ATP synthase sit in the inner mitochondrial membrane.`,
            });
          case `electronEntry`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.electronEntry.description`,
              defaultMessage: `NADH gives electrons to complex I, while FADH₂ gives electrons to complex II.`,
            });
          case `protonPumping`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.protonPumping.description`,
              defaultMessage: `As electrons move through the chain, complexes I, III, and IV pump H⁺ into the intermembrane space.`,
            });
          case `oxygenReduction`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.oxygenReduction.description`,
              defaultMessage: `At complex IV, oxygen accepts electrons and combines with H⁺ to make water.`,
            });
          case `protonGradient`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.protonGradient.description`,
              defaultMessage: `The difference in H⁺ concentration across the membrane stores potential energy.`,
            });
          case `atpSynthesis`:
            return e.formatMessage({
              id: `learningBlock.chemiosmosis.stage.atpSynthesis.description`,
              defaultMessage: `H⁺ flows down its gradient through ATP synthase, rotating the enzyme so it can join ADP and phosphate into ATP.`,
            });
        }
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = n(),
          { stage: r } = v(e);
        return (0, y.jsxs)(d, {
          children: [
            (0, y.jsx)(l, { variant: `title`, children: G(t, r) }),
            (0, y.jsx)(l, { children: K(t, r) }),
          ],
        });
      }),
      (J = ({ children: e, position: t }) =>
        (0, y.jsx)(`div`, {
          className: `text-token-text-secondary flex shrink-0 items-center justify-center text-center text-xs [overflow-wrap:anywhere] ${t === `top` ? `h-12 px-12` : `h-10 px-6`}`,
          "data-chemiosmosis-region": t,
          children: e,
        })),
      (Y = ({
        children: e,
        xPercent: t,
        yPercent: n,
        emphasized: r = !1,
        color: i,
        dataLabel: a,
        style: o,
      }) =>
        (0, y.jsx)(`div`, {
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 text-xs whitespace-nowrap ${r ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          "data-chemiosmosis-label": a,
          style: { left: `${t}%`, top: `${n}%`, color: i, ...o },
          children: e,
        })),
      (X = ({ active: e }) =>
        (0, y.jsxs)(`g`, {
          "data-chemiosmosis-element": `inner-membrane`,
          opacity: e ? 1 : 0.62,
          children: [
            e
              ? (0, y.jsx)(`rect`, {
                  x: 4,
                  y: 64,
                  width: 392,
                  height: 52,
                  rx: 20,
                  fill: `var(--learning-block-accent-surface)`,
                })
              : null,
            I.map((e) =>
              (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(h, {
                      from: { x: e - 4, y: 80 },
                      to: { x: e - 4, y: 87 },
                      color: O,
                      strokeWidth: 2,
                    }),
                    (0, y.jsx)(h, {
                      from: { x: e + 4, y: 80 },
                      to: { x: e + 4, y: 87 },
                      color: O,
                      strokeWidth: 2,
                    }),
                    (0, y.jsx)(`circle`, { cx: e, cy: S, r: 5.5, fill: D }),
                  ],
                },
                `top-${e}`,
              ),
            ),
            I.map((e) =>
              (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(h, {
                      from: { x: e - 4, y: 100 },
                      to: { x: e - 4, y: 93 },
                      color: O,
                      strokeWidth: 2,
                    }),
                    (0, y.jsx)(h, {
                      from: { x: e + 4, y: 100 },
                      to: { x: e + 4, y: 93 },
                      color: O,
                      strokeWidth: 2,
                    }),
                    (0, y.jsx)(`circle`, { cx: e, cy: C, r: 5.5, fill: D }),
                  ],
                },
                `bottom-${e}`,
              ),
            ),
          ],
        })),
      (ae = ({ x: e, short: t, active: n, focus: r }) =>
        (0, y.jsx)(`path`, {
          d: t
            ? `M ${e - 14} 70 C ${e - 20} 76 ${e - 20} 94 ${e - 14} 102 L ${e + 14} 102 C ${e + 20} 94 ${e + 20} 76 ${e + 14} 70 Z`
            : `M ${e - 15} 54 C ${e - 24} 64 ${e - 22} 82 ${e - 16} 90 C ${e - 22} 100 ${e - 22} 116 ${e - 14} 126 L ${e + 14} 126 C ${e + 22} 116 ${e + 22} 100 ${e + 16} 90 C ${e + 22} 82 ${e + 24} 64 ${e + 15} 54 Z`,
          fill: r ? `var(--learning-block-accent)` : k,
          opacity: n ? 1 : 0.28,
          "data-chemiosmosis-complex-x": e,
        })),
      (oe = ({ active: e, focus: t, rotationDegrees: n }) =>
        (0, y.jsxs)(`g`, {
          "data-chemiosmosis-element": `atp-synthase`,
          opacity: e ? 1 : 0.3,
          children: [
            (0, y.jsx)(`path`, {
              d: `M 340 52 C 332 62 334 78 340 88 C 334 98 334 112 342 120 L 362 120 C 370 112 370 98 364 88 C 370 78 372 62 364 52 Z`,
              fill: t ? `var(--learning-block-accent)` : k,
            }),
            (0, y.jsx)(h, {
              from: { x: 352, y: 116 },
              to: { x: 352, y: 132 },
              color: t ? M : k,
              strokeWidth: 5,
            }),
            (0, y.jsxs)(`g`, {
              "data-chemiosmosis-animation": `atp-synthase-rotor`,
              "data-rotation-degrees": n,
              transform: `rotate(${n} 352 142)`,
              children: [
                [0, 120, 240].map((e) => {
                  let n = (e * Math.PI) / 180;
                  return (0, y.jsx)(
                    h,
                    {
                      from: { x: 352, y: 142 },
                      to: {
                        x: 352 + Math.cos(n) * 22,
                        y: 142 + Math.sin(n) * 12,
                      },
                      color: t ? M : k,
                      strokeWidth: 6,
                    },
                    e,
                  );
                }),
                (0, y.jsx)(`circle`, { cx: 352, cy: 142, r: 8, fill: N }),
              ],
            }),
          ],
        })),
      (Z = ({ x: e, y: t, opacity: n = 1, moving: r = !1 }) =>
        (0, y.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: 5.5,
          fill: T,
          opacity: n,
          "data-chemiosmosis-particle": r ? `moving-proton` : `proton`,
        })),
      (Q = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, y.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: 5,
          fill: E,
          opacity: n,
          "data-chemiosmosis-particle": `moving-electron`,
        })),
      (se = ({ active: e }) =>
        (0, y.jsxs)(`g`, {
          opacity: e ? 1 : 0.16,
          children: [
            (0, y.jsx)(g, {
              points: z,
              color: E,
              strokeWidth: 2.5,
              variant: e ? `solidAccent` : `guideDashed`,
              dashArray: e ? void 0 : `4 5`,
              "data-chemiosmosis-element": `electron-chain-path`,
            }),
            (0, y.jsx)(g, {
              points: [
                { x: 138, y: 148 },
                { x: 138, y: 112 },
                { x: 164, y: 112 },
              ],
              color: E,
              strokeWidth: 2.5,
              variant: e ? `solidAccent` : `guideDashed`,
              dashArray: e ? void 0 : `4 5`,
            }),
          ],
        })),
      (ce = ({ progress: e }) =>
        (0, y.jsx)(`g`, {
          "data-chemiosmosis-animation": `proton-pump`,
          children: F.map((t, n) => {
            let r = U(e, n * 0.16, 0.42);
            return (0, y.jsx)(
              Z,
              {
                x: t,
                y: H(144, 28 + (n % 2) * 12, r),
                opacity: +(r > 0 && r < 1),
                moving: !0,
              },
              t,
            );
          }),
        })),
      (le = ({ progress: e }) => {
        V(B(e / 0.78));
        let t = V(B((e - 0.58) / 0.24));
        return (0, y.jsxs)(y.Fragment, {
          children: [
            (0, y.jsx)(`g`, {
              "data-chemiosmosis-animation": `proton-flow`,
              children: [0, 0.2, 0.4].map((t) => {
                let n = U(e, t, 0.5);
                return (0, y.jsx)(
                  Z,
                  {
                    x: 352,
                    y: H(22, 122, n),
                    opacity: +(n > 0 && n < 1),
                    moving: !0,
                  },
                  t,
                );
              }),
            }),
            (0, y.jsx)(`circle`, {
              cx: 386,
              cy: H(154, 126, t),
              r: 8,
              fill: M,
              opacity: t,
              "data-chemiosmosis-animation": `atp-production`,
              "data-atp-production-opacity": t,
            }),
          ],
        });
      }),
      (ue = ({ stage: e, upperProtonCount: t, progress: n, thumbnail: r }) => {
        let i = e === `location`,
          a = e === `electronEntry`,
          o = e === `protonPumping`,
          s = e === `oxygenReduction`,
          c = e === `protonGradient`,
          l = e === `atpSynthesis`,
          u = a || o || s,
          d = V(B(n / 0.82)),
          f = W(z, d),
          p = V(B((n - 0.48) / 0.28));
        V(B((n - 0.58) / 0.24));
        let m = l ? Math.round(V(n) * 360) : 0,
          ee = (e) =>
            i || c
              ? !0
              : a
                ? e === `I` || e === `II`
                : o
                  ? e === `I` || e === `III` || e === `IV`
                  : s
                    ? e === `IV`
                    : !1;
        return (0, y.jsxs)(`svg`, {
          viewBox: `0 0 ${b} ${x}`,
          "aria-hidden": `true`,
          className: `h-full w-full`,
          "data-chemiosmosis-scene": !0,
          children: [
            (0, y.jsx)(X, { active: i }),
            (0, y.jsx)(se, { active: u }),
            P.map(({ key: e, x: t, short: n }) =>
              (0, y.jsx)(
                ae,
                {
                  x: t,
                  short: n,
                  active: ee(e),
                  focus:
                    (a && (e === `I` || e === `II`)) ||
                    (o && (e === `I` || e === `III` || e === `IV`)) ||
                    (s && e === `IV`),
                },
                e,
              ),
            ),
            (0, y.jsx)(oe, {
              active: i || c || l,
              focus: l,
              rotationDegrees: m,
            }),
            L.slice(0, t).map(({ x: e, y: t }, n) =>
              (0, y.jsx)(
                Z,
                {
                  x: e,
                  y: t,
                  opacity: c || l || o ? 0.82 : i && n < 2 ? 0.45 : 0.18,
                },
                `${e}-${t}`,
              ),
            ),
            R.map(({ x: e, y: t }) =>
              (0, y.jsx)(
                Z,
                { x: e, y: t, opacity: c || l || s ? 0.82 : 0.22 },
                `${e}-${t}`,
              ),
            ),
            a
              ? (0, y.jsxs)(`g`, {
                  "data-chemiosmosis-animation": `electron-entry`,
                  children: [
                    (0, y.jsx)(Q, { x: 70, y: H(150, 104, d) }),
                    (0, y.jsx)(Q, { x: 138, y: H(150, 112, d) }),
                  ],
                })
              : null,
            o
              ? (0, y.jsxs)(y.Fragment, {
                  children: [
                    (0, y.jsx)(Q, { x: f.x, y: f.y }),
                    (0, y.jsx)(ce, { progress: n }),
                  ],
                })
              : null,
            s
              ? (0, y.jsxs)(`g`, {
                  "data-chemiosmosis-animation": `oxygen-reduction`,
                  children: [
                    (0, y.jsx)(Q, { x: H(286, 322, d), y: H(112, 138, d) }),
                    (0, y.jsx)(Z, {
                      x: H(306, 322, d),
                      y: H(158, 138, d),
                      moving: !0,
                    }),
                    (0, y.jsx)(`circle`, {
                      cx: 322,
                      cy: 138,
                      r: 9,
                      fill: A,
                      opacity: 1 - p,
                    }),
                    (0, y.jsx)(`path`, {
                      d: `M 312 138 C 312 128 322 120 322 112 C 322 120 332 128 332 138 C 332 147 328 152 322 152 C 316 152 312 147 312 138 Z`,
                      fill: j,
                      opacity: p,
                    }),
                  ],
                })
              : null,
            l ? (0, y.jsx)(le, { progress: n }) : null,
            r
              ? (0, y.jsx)(h, {
                  from: { x: 352, y: 22 },
                  to: { x: 352, y: 120 },
                  variant: `roundedArrowAccent`,
                  color: T,
                  strokeWidth: 3,
                  opacity: 0.6,
                  arrowHeadLength: 8,
                  arrowHeadHalfWidth: 5,
                  "data-chemiosmosis-element": `thumbnail-proton-flow`,
                })
              : null,
          ],
        });
      }),
      (de = ({ stage: e, upperProtonCount: t, progress: r, thumbnail: i }) => {
        let a = n(),
          o = e === `protonGradient` || e === `atpSynthesis`,
          s = e === `atpSynthesis`,
          c = e === `electronEntry`,
          l = e === `oxygenReduction`,
          u = V(B((r - 0.58) / 0.24)),
          d = `${G(a, e)}. ${K(a, e)}`,
          f = o
            ? a.formatMessage({
                id: `learningBlock.chemiosmosis.visual.intermembraneSpaceHigh`,
                defaultMessage: `Intermembrane space · High H⁺ concentration`,
              })
            : a.formatMessage({
                id: `learningBlock.chemiosmosis.visual.intermembraneSpace`,
                defaultMessage: `Intermembrane space`,
              }),
          p = o
            ? a.formatMessage({
                id: `learningBlock.chemiosmosis.visual.matrixLow`,
                defaultMessage: `Mitochondrial matrix · Low H⁺ concentration`,
              })
            : a.formatMessage({
                id: `learningBlock.chemiosmosis.visual.matrix`,
                defaultMessage: `Mitochondrial matrix`,
              });
        return (0, y.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full max-w-[430px] flex-col justify-center ${i ? `h-full` : `learning-block-wide-safe-bottom h-[226px] sm:h-[254px]`}`,
          role: `img`,
          "aria-label": d,
          "data-chemiosmosis-stage": e,
          "data-chemiosmosis-thumbnail": i || void 0,
          children: [
            i ? null : (0, y.jsx)(J, { position: `top`, children: f }),
            (0, y.jsxs)(`div`, {
              className: `relative min-h-0 w-full flex-1`,
              children: [
                (0, y.jsx)(ue, {
                  stage: e,
                  upperProtonCount: t,
                  progress: r,
                  thumbnail: i,
                }),
                i
                  ? null
                  : P.map(({ key: t, x: n }) =>
                      (0, y.jsx)(
                        Y,
                        {
                          xPercent: (n / b) * 100,
                          yPercent: 50,
                          emphasized:
                            (c && (t === `I` || t === `II`)) ||
                            (e === `protonPumping` && t !== `II`) ||
                            (l && t === `IV`),
                          dataLabel: `complex-${t.toLowerCase()}`,
                          children: t,
                        },
                        t,
                      ),
                    ),
                c && !i
                  ? (0, y.jsxs)(y.Fragment, {
                      children: [
                        (0, y.jsx)(Y, {
                          xPercent: 17.5,
                          yPercent: 86,
                          emphasized: !0,
                          dataLabel: `nadh`,
                          children: `NADH`,
                        }),
                        (0, y.jsx)(Y, {
                          xPercent: 34.5,
                          yPercent: 86,
                          emphasized: !0,
                          dataLabel: `fadh2`,
                          children: `FADH₂`,
                        }),
                      ],
                    })
                  : null,
                l && !i
                  ? (0, y.jsx)(Y, {
                      xPercent: 80.5,
                      yPercent: 78,
                      emphasized: !0,
                      color: fe(r, A, j),
                      dataLabel: `oxygen-water`,
                      children: r < 0.62 ? `O₂` : `H₂O`,
                    })
                  : null,
                s && !i
                  ? (0, y.jsxs)(y.Fragment, {
                      children: [
                        (0, y.jsx)(Y, {
                          xPercent: 84,
                          yPercent: 78,
                          emphasized: !0,
                          dataLabel: `atp-synthase`,
                          children: (0, y.jsx)(`span`, {
                            className: `rounded bg-[var(--learning-block-accent-surface)] px-1.5 py-0.5`,
                            children: a.formatMessage({
                              id: `learningBlock.chemiosmosis.visual.atpSynthase`,
                              defaultMessage: `ATP synthase`,
                            }),
                          }),
                        }),
                        (0, y.jsx)(Y, {
                          xPercent: 69,
                          yPercent: 88,
                          emphasized: u < 0.5,
                          dataLabel: `adp-and-phosphate`,
                          style: { opacity: 1 - u },
                          children: `ADP + Pᵢ`,
                        }),
                        (0, y.jsx)(Y, {
                          xPercent: 92,
                          yPercent: 77 - u * 12,
                          emphasized: !0,
                          color: M,
                          dataLabel: `atp`,
                          style: { opacity: u },
                          children: `ATP`,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            i ? null : (0, y.jsx)(J, { position: `bottom`, children: p }),
          ],
        });
      }),
      (fe = (e, t, n) => (e < 0.62 ? t : n)),
      (pe = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = v(e);
        return (0, y.jsx)(u, {
          screenReaderContent: r.formatMessage(
            {
              id: `learningBlock.chemiosmosis.controls.description`,
              defaultMessage: `Move through {stageCount} stages to trace how electron transport creates a proton gradient and how ATP synthase uses it.`,
            },
            { stageCount: re },
          ),
          children: (0, y.jsx)(p, {
            inputs: [
              {
                min: _.min,
                max: _.max,
                step: _.step,
                value: i.safeValues.stageIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.chemiosmosis.controls.stageAriaLabel`,
                  defaultMessage: `Chemiosmosis process stage`,
                }),
                ariaValueText: G(r, i.stage),
                onChange: (e) => {
                  t(
                    (t) => te({ ...t, stageIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (me = (e) =>
        e === `electronEntry` ||
        e === `protonPumping` ||
        e === `oxygenReduction` ||
        e === `atpSynthesis`),
      ($ = (e, t, n) =>
        (0, y.jsx)(de, {
          stage: e.stage,
          upperProtonCount: e.upperProtonCount,
          progress: t,
          thumbnail: n,
        })),
      (he = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = n(),
          i = v(e);
        if (t === `thumbnail`)
          return $(v({ stageIndex: _.thumbnailDefaultValue }), 0.82, !0);
        if (!me(i.stage)) return $(i, 1, !1);
        let o = r.formatMessage(
          {
            id: `learningBlock.chemiosmosis.animation.ariaLabel`,
            defaultMessage: `{stage}. {description}`,
          },
          { stage: G(r, i.stage), description: K(r, i.stage) },
        );
        return (0, y.jsx)(
          a,
          {
            durationSeconds: w,
            timeStepSeconds: ie,
            endPauseSeconds: 0.8,
            ariaLabel: o,
            children: ({ progress: e }) => $(i, e, !1),
          },
          i.stage,
        );
      }));
  }))();
}
ge();
export {
  q as ChemiosmosisCaption,
  pe as ChemiosmosisControls,
  he as ChemiosmosisVisualization,
};
//# sourceMappingURL=visualization-ff1163772c0a.js.map
