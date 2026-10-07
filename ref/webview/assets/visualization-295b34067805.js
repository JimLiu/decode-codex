import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import {
  a as p,
  i as te,
  o as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { r as ne, t as re } from "./input-selector-group-55b516b8b3e2.js";
import { i as ie, r as ae } from "./learning-block-stroke-9948196f3e51.js";
import { n as oe, t as g } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as _,
  i as v,
  n as y,
  r as b,
  t as x,
} from "./model-cf55e77d3f7b.js";
var S,
  C,
  w,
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
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      ne(),
      oe(),
      te(),
      d(),
      ie(),
      v(),
      (C = a()),
      (w = `color-mix(in srgb, var(--text-primary) 38%, transparent)`),
      (T = `color-mix(in srgb, var(--learning-block-color-secondary) 16%, transparent)`),
      (E = `color-mix(in srgb, var(--learning-block-color-secondary) 42%, transparent)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-accent)`),
      (A = 26),
      (j = [
        { x: 38, y: 70 },
        { x: 56, y: 70 },
        { x: 74, y: 70 },
        { x: 92, y: 70 },
        { x: 110, y: 70 },
        { x: 128, y: 70 },
        { x: 47, y: 56 },
        { x: 65, y: 56 },
        { x: 83, y: 56 },
        { x: 101, y: 56 },
        { x: 119, y: 56 },
        { x: 38, y: 44 },
        { x: 56, y: 44 },
        { x: 74, y: 44 },
        { x: 92, y: 44 },
        { x: 110, y: 44 },
        { x: 128, y: 44 },
        { x: 56, y: 32 },
        { x: 83, y: 32 },
        { x: 110, y: 32 },
      ]),
      (M = [
        { x: 56, y: 64 },
        { x: 83, y: 48 },
        { x: 110, y: 64 },
        { x: 83, y: 72 },
      ]),
      (N = (e, t) =>
        h(e, t, {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (P = (e, t) =>
        h(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (F = (e, t) =>
        Math.abs(t) < 0.005
          ? P(e, 0)
          : `${t > 0 ? `+` : `-`}${P(e, Math.abs(t))}`),
      (I = (e, t) => N(e, Math.abs(t) < 5e-4 ? 0 : t)),
      (L = (e, t, n) =>
        `M ${e - n} ${t} A ${n} ${n} 0 1 0 ${e + n} ${t} A ${n} ${n} 0 1 0 ${e - n} ${t}`),
      (R = (e, t, n) =>
        `M ${e} ${t - n} L ${e + n} ${t} L ${e} ${t + n} L ${e - n} ${t} Z`),
      (z = (e, t) => {
        switch (t) {
          case `acid`:
            return e.formatMessage({
              id: `learningBlock.bufferPhStrongAcidBase.direction.acid`,
              defaultMessage: `strong acid`,
            });
          case `base`:
            return e.formatMessage({
              id: `learningBlock.bufferPhStrongAcidBase.direction.base`,
              defaultMessage: `strong base`,
            });
          case `none`:
            return e.formatMessage({
              id: `learningBlock.bufferPhStrongAcidBase.direction.none`,
              defaultMessage: `no strong acid or base`,
            });
        }
      }),
      (B = (e) => {
        switch (e) {
          case `acid`:
            return `\\mathrm{H_3O^+}`;
          case `base`:
            return `\\mathrm{OH^-}`;
          case `none`:
            return ``;
        }
      }),
      (V = (e) => {
        switch (e) {
          case `acid`:
            return `\\mathrm{H_3O^+ + A^- \\rightarrow HA + H_2O}`;
          case `base`:
            return `\\mathrm{OH^- + HA \\rightarrow A^- + H_2O}`;
          case `none`:
            return `\\mathrm{HA + H_2O \\rightleftharpoons H_3O^+ + A^-}`;
        }
      }),
      (H = ({ kind: e, color: t }) =>
        (0, C.jsx)(`span`, {
          "aria-hidden": !0,
          className: `inline-block h-2.5 w-2.5 shrink-0 ${e === `circle` ? `rounded-full` : `rotate-45 rounded-[1px]`}`,
          style: { backgroundColor: t },
        })),
      (U = ({
        haParticleCount: e,
        aMinusParticleCount: t,
        compact: n = !1,
      }) => {
        let r = `buffer-beaker-${(0, S.useId)().replaceAll(`:`, ``)}`,
          i = 5.5,
          a = e + t;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: n ? `h-[48px] w-full` : `h-[76px] w-full`,
          viewBox: `0 0 166 96`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, C.jsx)(`defs`, {
              children: (0, C.jsx)(`clipPath`, {
                id: r,
                children: (0, C.jsx)(`path`, {
                  d: `M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10 Z`,
                }),
              }),
            }),
            (0, C.jsxs)(`g`, {
              clipPath: `url(#${r})`,
              children: [
                (0, C.jsx)(`rect`, {
                  x: `25`,
                  y: A,
                  width: `116`,
                  height: 66,
                  fill: T,
                  "data-liquid-surface-y": A,
                }),
                (0, C.jsx)(`path`, {
                  d: `M26 ${A} H140`,
                  fill: `none`,
                  stroke: E,
                  strokeWidth: `1.5`,
                }),
                j.slice(0, a).map((t, n) => {
                  let r = n < e;
                  return (0, C.jsx)(
                    `path`,
                    { d: r ? L(t.x, t.y, i) : R(t.x, t.y, i), fill: r ? D : O },
                    n,
                  );
                }),
              ],
            }),
            (0, C.jsx)(`path`, {
              d: `M22 10 H144 M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10`,
              fill: `none`,
              stroke: w,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2`,
            }),
          ],
        });
      }),
      (W = ({ doseParticleCount: e, direction: t, compact: n = !1 }) => {
        let r = `water-beaker-${(0, S.useId)().replaceAll(`:`, ``)}`;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: n ? `h-[48px] w-full` : `h-[76px] w-full`,
          viewBox: `0 0 166 96`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, C.jsx)(`defs`, {
              children: (0, C.jsx)(`clipPath`, {
                id: r,
                children: (0, C.jsx)(`path`, {
                  d: `M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10 Z`,
                }),
              }),
            }),
            (0, C.jsxs)(`g`, {
              clipPath: `url(#${r})`,
              children: [
                (0, C.jsx)(`rect`, {
                  x: `25`,
                  y: A,
                  width: `116`,
                  height: 66,
                  fill: T,
                  "data-liquid-surface-y": A,
                }),
                (0, C.jsx)(`path`, {
                  d: `M26 ${A} H140`,
                  fill: `none`,
                  stroke: E,
                  strokeWidth: `1.5`,
                }),
                M.slice(0, e).map((e, n) =>
                  (0, C.jsx)(
                    `path`,
                    {
                      d: t === `base` ? R(e.x, e.y, 6) : L(e.x, e.y, 6),
                      fill: k,
                    },
                    n,
                  ),
                ),
              ],
            }),
            (0, C.jsx)(`path`, {
              d: `M22 10 H144 M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10`,
              fill: `none`,
              stroke: w,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2`,
            }),
          ],
        });
      }),
      (G = ({ analysis: e }) => {
        let t = `buffer-thumbnail-${(0, S.useId)().replaceAll(`:`, ``)}`,
          n = `water-thumbnail-${(0, S.useId)().replaceAll(`:`, ``)}`;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-full w-full`,
          viewBox: `0 0 360 100`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, C.jsxs)(`defs`, {
              children: [
                (0, C.jsx)(`clipPath`, {
                  id: t,
                  children: (0, C.jsx)(`path`, {
                    d: `M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10 Z`,
                  }),
                }),
                (0, C.jsx)(`clipPath`, {
                  id: n,
                  children: (0, C.jsx)(`path`, {
                    d: `M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10 Z`,
                  }),
                }),
              ],
            }),
            [90, 270].map((t) =>
              (0, C.jsxs)(
                `g`,
                {
                  "data-thumbnail-dose-count": e.waterDoseParticleCount,
                  children: [
                    M.slice(0, e.waterDoseParticleCount).map((n, r) => {
                      let i = t - 18 + r * 12;
                      return (0, C.jsx)(
                        `path`,
                        {
                          d: e.direction === `base` ? R(i, 10, 4) : L(i, 10, 4),
                          fill: k,
                        },
                        r,
                      );
                    }),
                    (0, C.jsx)(ae, {
                      from: { x: t, y: 18 },
                      to: { x: t, y: 34 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 2,
                      arrowHeadLength: 5,
                      arrowHeadHalfWidth: 4,
                    }),
                  ],
                },
                t,
              ),
            ),
            (0, C.jsxs)(`g`, {
              "data-thumbnail-solution": `buffer`,
              transform: `translate(49 35) scale(0.5)`,
              children: [
                (0, C.jsxs)(`g`, {
                  clipPath: `url(#${t})`,
                  children: [
                    (0, C.jsx)(`rect`, {
                      x: `25`,
                      y: A,
                      width: `116`,
                      height: 66,
                      fill: T,
                      "data-liquid-surface-y": A,
                    }),
                    (0, C.jsx)(`path`, {
                      d: `M26 ${A} H140`,
                      fill: `none`,
                      stroke: E,
                      strokeWidth: `2`,
                    }),
                    j.map((t, n) => {
                      let r = n < e.bufferHaParticleCount;
                      return (0, C.jsx)(
                        `path`,
                        {
                          d: r ? L(t.x, t.y, 6) : R(t.x, t.y, 6),
                          fill: r ? D : O,
                        },
                        n,
                      );
                    }),
                  ],
                }),
                (0, C.jsx)(`path`, {
                  d: `M22 10 H144 M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10`,
                  fill: `none`,
                  stroke: w,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `3`,
                }),
              ],
            }),
            (0, C.jsxs)(`g`, {
              "data-thumbnail-solution": `water`,
              transform: `translate(229 35) scale(0.5)`,
              children: [
                (0, C.jsxs)(`g`, {
                  clipPath: `url(#${n})`,
                  children: [
                    (0, C.jsx)(`rect`, {
                      x: `25`,
                      y: A,
                      width: `116`,
                      height: 66,
                      fill: T,
                      "data-liquid-surface-y": A,
                    }),
                    (0, C.jsx)(`path`, {
                      d: `M26 ${A} H140`,
                      fill: `none`,
                      stroke: E,
                      strokeWidth: `2`,
                    }),
                    M.slice(0, e.waterDoseParticleCount).map((t, n) =>
                      (0, C.jsx)(
                        `path`,
                        {
                          d:
                            e.direction === `base`
                              ? R(t.x, t.y, 7)
                              : L(t.x, t.y, 7),
                          fill: k,
                        },
                        n,
                      ),
                    ),
                  ],
                }),
                (0, C.jsx)(`path`, {
                  d: `M22 10 H144 M25 10 L30 82 Q31 90 45 91 H121 Q135 90 136 82 L141 10`,
                  fill: `none`,
                  stroke: w,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `3`,
                }),
              ],
            }),
          ],
        });
      }),
      (K = ({
        title: e,
        ph: n,
        baselinePh: i,
        deltaPh: a,
        children: o,
        footer: s,
      }) => {
        let c = r(),
          l = c.formatMessage(
            {
              id: `learningBlock.bufferPhStrongAcidBase.baseline`,
              defaultMessage: `from {baseline}`,
            },
            { baseline: P(c, i) },
          );
        return (0, C.jsxs)(`section`, {
          className: `flex min-w-0 flex-col items-center gap-1`,
          children: [
            (0, C.jsx)(`h3`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: e,
            }),
            (0, C.jsxs)(`div`, {
              className: `grid w-full max-w-[244px] grid-cols-2 gap-2 text-center`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-1`,
                  "data-outcome-metric": `current-ph`,
                  children: [
                    (0, C.jsxs)(`div`, {
                      className: `border-token-border-light w-full rounded-lg border px-1.5 py-1`,
                      children: [
                        (0, C.jsx)(`div`, {
                          className: `text-token-text-secondary flex min-h-6 items-center justify-center text-[10px] leading-3`,
                          children: (0, C.jsx)(t, {
                            id: `learningBlock.bufferPhStrongAcidBase.currentPh`,
                            defaultMessage: `Current pH`,
                          }),
                        }),
                        (0, C.jsx)(f, {
                          className: `text-token-text-primary text-lg font-semibold`,
                          latex: g(P(c, n)),
                        }),
                      ],
                    }),
                    (0, C.jsx)(`div`, {
                      className: `text-token-text-tertiary text-[10px] leading-3`,
                      children: l,
                    }),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `border-token-border-light min-w-0 self-start rounded-lg border px-1.5 py-1`,
                  "data-outcome-metric": `delta-ph`,
                  children: [
                    (0, C.jsx)(`div`, {
                      className: `text-token-text-secondary flex min-h-6 items-center justify-center text-[10px] leading-3`,
                      children: (0, C.jsx)(t, {
                        id: `learningBlock.bufferPhStrongAcidBase.deltaPh`,
                        defaultMessage: `ΔpH from baseline`,
                      }),
                    }),
                    (0, C.jsx)(f, {
                      className: `text-token-text-primary text-lg font-semibold`,
                      latex: g(F(c, a)),
                    }),
                  ],
                }),
              ],
            }),
            o,
            (0, C.jsx)(`div`, {
              className: `text-token-text-primary flex min-h-8 flex-wrap items-start justify-center gap-x-3 gap-y-1 text-center text-xs`,
              children: s,
            }),
          ],
        });
      }),
      (q = ({ analysis: e }) => {
        let t = r();
        return (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, C.jsx)(H, { kind: `circle`, color: D }),
                (0, C.jsx)(f, {
                  latex: `\\mathrm{HA}=${g(N(t, e.bufferHaMoles))}\\,\\mathrm{mol}`,
                }),
              ],
            }),
            (0, C.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, C.jsx)(H, { kind: `diamond`, color: O }),
                (0, C.jsx)(f, {
                  latex: `\\mathrm{A^-}=${g(N(t, e.bufferAMinusMoles))}\\,\\mathrm{mol}`,
                }),
              ],
            }),
          ],
        });
      }),
      (J = ({ analysis: e }) => {
        let t = r();
        return e.direction === `none`
          ? (0, C.jsx)(`span`, {
              className: `text-token-text-secondary`,
              children: t.formatMessage({
                id: `learningBlock.bufferPhStrongAcidBase.water.noAddedSpecies`,
                defaultMessage: `No added strong acid or base`,
              }),
            })
          : (0, C.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, C.jsx)(H, {
                  kind: e.direction === `acid` ? `circle` : `diamond`,
                  color: k,
                }),
                (0, C.jsx)(f, {
                  latex: `${B(e.direction)}=${g(N(t, e.doseMagnitudeMoles))}\\,\\mathrm{mol}`,
                }),
              ],
            });
      }),
      (Y = (e, t) => {
        let n = {
          doseCount: m(e.doseMagnitudeMoles, { maximumFractionDigits: 3 }),
          aMinusCount: m(e.bufferAMinusMoles, { maximumFractionDigits: 3 }),
          haCount: m(e.bufferHaMoles, { maximumFractionDigits: 3 }),
          dose: N(t, e.doseMagnitudeMoles),
          bufferBaseline: P(t, x),
          bufferPh: P(t, e.bufferPh),
          bufferDelta: F(t, e.bufferDeltaPh),
          waterBaseline: P(t, 7),
          waterPh: P(t, e.waterPh),
          waterDelta: F(t, e.waterDeltaPh),
          initialReserve: N(t, 0.05),
          ha: N(t, e.bufferHaMoles),
          aMinus: N(t, e.bufferAMinusMoles),
        };
        switch (e.direction) {
          case `acid`:
            return t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.visualizationAria.acid`,
                defaultMessage: `Both one-liter solutions receive {doseCount, plural, one {{dose} mole} other {{dose} moles}} of strong acid. Buffer pH changes from {bufferBaseline} to {bufferPh}, a change of {bufferDelta}; water pH changes from {waterBaseline} to {waterPh}, a change of {waterDelta}. Buffer A minus consumes hydronium, leaving {aMinusCount, plural, one {{aMinus} mole} other {{aMinus} moles}} A minus and {haCount, plural, one {{ha} mole} other {{ha} moles}} HA.`,
              },
              n,
            );
          case `base`:
            return t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.visualizationAria.base`,
                defaultMessage: `Both one-liter solutions receive {doseCount, plural, one {{dose} mole} other {{dose} moles}} of strong base. Buffer pH changes from {bufferBaseline} to {bufferPh}, a change of {bufferDelta}; water pH changes from {waterBaseline} to {waterPh}, a change of {waterDelta}. Buffer HA consumes hydroxide, leaving {aMinusCount, plural, one {{aMinus} mole} other {{aMinus} moles}} A minus and {haCount, plural, one {{ha} mole} other {{ha} moles}} HA.`,
              },
              n,
            );
          case `none`:
            return t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.visualizationAria.none`,
                defaultMessage: `No strong acid or base is added. The buffer has equal {initialReserve} mole reserves of HA and A minus at pH {bufferBaseline}. Unbuffered water remains at its separate baseline, pH {waterBaseline}.`,
              },
              n,
            );
        }
      }),
      (X = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.bufferPhStrongAcidBase.bufferTitle`,
            defaultMessage: `Weak-acid buffer`,
          }),
          s = n.formatMessage({
            id: `learningBlock.bufferPhStrongAcidBase.waterTitle`,
            defaultMessage: `Unbuffered water`,
          }),
          c = Y(i, n);
        return a
          ? (0, C.jsxs)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[680px] flex-col justify-center gap-1 p-1`,
              "data-dose-direction": i.direction,
              children: [
                (0, C.jsx)(`div`, {
                  className: `grid grid-cols-2 gap-2 text-center`,
                  children: [
                    { title: o, ph: i.bufferPh, deltaPh: i.bufferDeltaPh },
                    { title: s, ph: i.waterPh, deltaPh: i.waterDeltaPh },
                  ].map((e) =>
                    (0, C.jsxs)(
                      `div`,
                      {
                        className: `min-w-0`,
                        children: [
                          (0, C.jsx)(`div`, {
                            className: `text-token-text-secondary truncate text-[10px] font-semibold`,
                            children: e.title,
                          }),
                          (0, C.jsxs)(`div`, {
                            className: `flex items-baseline justify-center gap-2`,
                            children: [
                              (0, C.jsx)(f, {
                                className: `text-lg font-semibold`,
                                latex: `\\mathrm{pH}=${g(P(n, e.ph))}`,
                              }),
                              (0, C.jsx)(f, {
                                className: `text-xs font-semibold`,
                                latex: `\\Delta\\mathrm{pH}=${g(F(n, e.deltaPh))}`,
                              }),
                            ],
                          }),
                        ],
                      },
                      e.title,
                    ),
                  ),
                }),
                (0, C.jsx)(`div`, {
                  className: `min-h-0 flex-1`,
                  children: (0, C.jsx)(G, { analysis: i }),
                }),
              ],
            })
          : (0, C.jsxs)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary learning-block-wide-safe-spacing mx-auto flex h-full w-full max-w-[680px] flex-col justify-center gap-2 px-6 pt-6 pb-6`,
              "data-dose-direction": i.direction,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `grid min-w-0 grid-cols-2 gap-4`,
                  children: [
                    (0, C.jsx)(K, {
                      title: o,
                      ph: i.bufferPh,
                      baselinePh: x,
                      deltaPh: i.bufferDeltaPh,
                      footer: (0, C.jsx)(q, { analysis: i }),
                      children: (0, C.jsx)(U, {
                        haParticleCount: i.bufferHaParticleCount,
                        aMinusParticleCount: i.bufferAMinusParticleCount,
                      }),
                    }),
                    (0, C.jsx)(K, {
                      title: s,
                      ph: i.waterPh,
                      baselinePh: 7,
                      deltaPh: i.waterDeltaPh,
                      footer: (0, C.jsx)(J, { analysis: i }),
                      children: (0, C.jsx)(W, {
                        doseParticleCount: i.waterDoseParticleCount,
                        direction: i.direction,
                      }),
                    }),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `border-token-border-light text-token-text-secondary grid min-w-0 grid-cols-[minmax(0,1.5fr)_auto_minmax(0,1fr)] items-center gap-2 border-t pt-2 text-center text-xs`,
                  children: [
                    (0, C.jsx)(f, { latex: V(i.direction) }),
                    (0, C.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `text-token-text-tertiary`,
                      children: `→`,
                    }),
                    (0, C.jsx)(f, {
                      latex: `\\mathrm{A^-:HA}=${g(N(n, i.bufferAMinusMoles))}:${g(N(n, i.bufferHaMoles))}`,
                    }),
                  ],
                }),
              ],
            });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = _(e),
          s = b(a),
          c = i.formatMessage({
            id: `learningBlock.bufferPhStrongAcidBase.controls.doseLabel`,
            defaultMessage: `Net dose`,
          }),
          l = i.formatMessage({
            id: `learningBlock.bufferPhStrongAcidBase.controls.doseAriaLabel`,
            defaultMessage: `Net strong acid minus strong base dose to each solution`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.bufferPhStrongAcidBase.controls.doseAriaValue`,
              defaultMessage: `{doseCount, plural, one {{dose} mole} other {{dose} moles}}, {direction}`,
            },
            {
              doseCount: m(s.doseMagnitudeMoles, { maximumFractionDigits: 3 }),
              dose: N(i, s.doseMagnitudeMoles),
              direction: z(i, s.direction),
            },
          );
        return (0, C.jsx)(ee, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.bufferPhStrongAcidBase.controls.description`,
            defaultMessage: `Adjust the same net dose applied to both solutions. Negative values add strong base, zero adds neither, and positive values add strong acid.`,
          }),
          children: (0, C.jsx)(re, {
            inputs: [
              {
                variable: c,
                unit: y.unit,
                min: y.min,
                max: y.max,
                step: y.step,
                value: a.netStrongAcidMinusBaseMoles,
                sliderStyle: `stepped`,
                formatValueForInput: (e) => I(i, e),
                parseInputValue: (e) => p(i, e),
                ariaLabel: l,
                ariaValueText: u,
                onChange: (e) => {
                  n(
                    _({ netStrongAcidMinusBaseMoles: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = b(e),
          i;
        switch (n.direction) {
          case `acid`:
            i = t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.caption.acid`,
                defaultMessage: `A minus consumes added hydronium; the buffer changes {bufferDelta} pH units while water changes {waterDelta}`,
              },
              {
                bufferDelta: F(t, n.bufferDeltaPh),
                waterDelta: F(t, n.waterDeltaPh),
              },
            );
            break;
          case `base`:
            i = t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.caption.base`,
                defaultMessage: `HA consumes added hydroxide; the buffer changes {bufferDelta} pH units while water changes {waterDelta}`,
              },
              {
                bufferDelta: F(t, n.bufferDeltaPh),
                waterDelta: F(t, n.waterDeltaPh),
              },
            );
            break;
          case `none`:
            i = t.formatMessage(
              {
                id: `learningBlock.bufferPhStrongAcidBase.caption.none`,
                defaultMessage: `With no added strong acid or base, the buffer remains at pH {bufferBaseline} and water remains at its separate pH {waterBaseline} baseline`,
              },
              { bufferBaseline: P(t, x), waterBaseline: P(t, 7) },
            );
        }
        return (0, C.jsx)(u, { children: (0, C.jsx)(l, { children: i }) });
      }));
  }))();
}
$();
export {
  Q as BufferPhStrongAcidBaseCaption,
  Z as BufferPhStrongAcidBaseControls,
  X as BufferPhStrongAcidBaseVisualization,
};
//# sourceMappingURL=visualization-295b34067805.js.map
