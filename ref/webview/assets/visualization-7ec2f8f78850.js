import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((C = [1, 2, 3, 4, 5, 6]),
      (w = (e) =>
        Number.isFinite(e) ? Math.min(6, Math.max(1, Math.round(e))) : 1),
      (T = (e) => -13.6 / e ** 2),
      (E = (e) => (e === 0 ? null : 1239.84 / e)),
      (D = C.flatMap((e) =>
        C.filter((t) => t < e).map((t) => ({
          lowerLevel: t,
          upperLevel: e,
          wavelengthNm: E(Math.abs(T(e) - T(t))) ?? 0,
        })),
      )),
      (O = (e) => {
        let t = w(e.initialLevel),
          n = w(e.finalLevel),
          r = T(t),
          i = T(n),
          a = Math.abs(i - r);
        return {
          initialLevel: t,
          finalLevel: n,
          initialEnergyEv: r,
          finalEnergyEv: i,
          photonEnergyEv: a,
          wavelengthNm: E(a),
          kind: n > t ? `absorption` : n < t ? `emission` : `none`,
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (u(),
      t(),
      i(),
      f(),
      h(),
      x(),
      c(),
      y(),
      _(),
      k(),
      (A = r()),
      (j = p(C.map((e) => ({ value: e, label: String(e) })))),
      (M = { x: 128, y: 90 }),
      (N = 180),
      (P = { 1: 118, 2: 98, 3: 78, 4: 58, 5: 38, 6: 18 }),
      (F = 188),
      (I = 10),
      (L = 158),
      (R = { 1: 158, 2: 112, 3: 90, 4: 68, 5: 46, 6: 24 }),
      (z = 90),
      (B = 8e3),
      (V = Math.abs(T(6) - T(1))),
      (H = (e) => 13 + 1.82 * (e ** 2 - 1)),
      (U = (e) => I + (-T(e) / 13.6) * 148),
      (W = (e, t) => {
        let n = Math.abs(t) >= 10 ? 1 : 2;
        return e.formatNumber(t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
        });
      }),
      (G = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (K = (e) => {
        let t = (Math.log(e) - Math.log(z)) / (Math.log(B) - Math.log(z));
        return 8 + Math.min(1, Math.max(0, t)) * 304;
      }),
      (q = (e, t) => {
        let n = 2 + Math.round((t / V) * 8);
        return Array.from({ length: 65 }, (t, r) => {
          let i = r / 64;
          return {
            x: e === `right` ? 4 + i * 72 : 76 - i * 72,
            y: 9 + Math.sin(i * Math.PI * 2 * n) * 4,
          };
        });
      }),
      (J = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = O(e),
          a = i.kind === `absorption`,
          o = i.kind === `emission`,
          s =
            i.kind === `none`
              ? r.formatMessage(
                  {
                    id: `learningBlock.bohrModel.ariaNoTransition`,
                    defaultMessage: `Hydrogen Bohr diagram. The electron stays at level {level}; there is no transition and no photon.`,
                  },
                  { level: r.formatNumber(i.initialLevel) },
                )
              : r.formatMessage(
                  {
                    id: `learningBlock.bohrModel.ariaTransition`,
                    defaultMessage: `Hydrogen Bohr diagram. An electron moves from level {initial} to level {final} by {kind}. The photon energy is {energyCount, plural, one {{energy} electron volt} other {{energy} electron volts}} and its wavelength is about {wavelengthCount, plural, one {{wavelength} nanometer} other {{wavelength} nanometers}}.`,
                  },
                  {
                    wavelengthCount: Math.round(i.wavelengthNm ?? 0),
                    initial: r.formatNumber(i.initialLevel),
                    final: r.formatNumber(i.finalLevel),
                    kind: a
                      ? r.formatMessage({
                          id: `learningBlock.bohrModel.absorptionNoun`,
                          defaultMessage: `absorption`,
                        })
                      : r.formatMessage({
                          id: `learningBlock.bohrModel.emissionNoun`,
                          defaultMessage: `emission`,
                        }),
                    energy: W(r, i.photonEnergyEv),
                    energyCount: d(i.photonEnergyEv, {
                      maximumFractionDigits:
                        Math.abs(i.photonEnergyEv) >= 10 ? 1 : 2,
                    }),
                    wavelength: G(r, i.wavelengthNm ?? 0),
                  },
                );
        if (t === `thumbnail`) {
          let e = (e) => 9 + e * 4.5,
            t = Array.from(
              new Set([1, 3, 6, i.initialLevel, i.finalLevel]),
            ).sort((e, t) => e - t),
            n = e(i.initialLevel),
            r = e(i.finalLevel);
          return (0, A.jsx)(`div`, {
            role: `img`,
            "aria-label": s,
            className: `h-full w-full`,
            children: (0, A.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 90 90`,
              preserveAspectRatio: `xMidYMid meet`,
              className: `h-full w-full`,
              children: [
                t.map((t) =>
                  (0, A.jsx)(
                    `circle`,
                    {
                      cx: 45,
                      cy: 45,
                      r: e(t),
                      fill: `none`,
                      stroke:
                        t === i.initialLevel || t === i.finalLevel
                          ? `var(--learning-block-color-primary)`
                          : `var(--text-secondary)`,
                      strokeWidth:
                        t === i.initialLevel || t === i.finalLevel ? 1.3 : 1,
                      strokeDasharray:
                        t === i.initialLevel || t === i.finalLevel
                          ? void 0
                          : `2 2`,
                      opacity:
                        t === i.initialLevel || t === i.finalLevel ? 0.9 : 0.62,
                    },
                    t,
                  ),
                ),
                (0, A.jsx)(`circle`, {
                  cx: 45,
                  cy: 45,
                  r: 5,
                  fill: `var(--learning-block-color-companion)`,
                }),
                i.kind === `none`
                  ? null
                  : (0, A.jsx)(v, {
                      from: { x: 45 + n * 0.72, y: 45 - n * 0.68 },
                      to: { x: 45 + r * 0.72, y: 45 - r * 0.68 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 1.8,
                      arrowHeadLength: 4,
                      arrowHeadHalfWidth: 2.5,
                    }),
                (0, A.jsx)(`circle`, {
                  cx: 45 + r * 0.8,
                  cy: 45 + r * 0.6,
                  r: 3.2,
                  fill: `var(--learning-block-accent)`,
                }),
              ],
            }),
          });
        }
        let c = H(i.initialLevel),
          u = H(i.finalLevel),
          f = Math.min(i.initialLevel, i.finalLevel),
          p = Math.max(i.initialLevel, i.finalLevel);
        return (0, A.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          className: `text-token-text-primary mx-auto flex h-[292px] w-full min-w-0 items-center justify-center px-6 pb-6 sm:h-[300px]`,
          children: (0, A.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full max-w-[760px] flex-col`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `grid min-h-0 flex-1 gap-2 sm:gap-8`,
                style: {
                  gridTemplateColumns: `minmax(118px, 0.9fr) minmax(152px, 1.1fr)`,
                },
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `flex min-h-0 min-w-0 flex-col`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `text-token-text-secondary min-h-8 text-xs font-semibold`,
                        children: r.formatMessage({
                          id: `learningBlock.bohrModel.historicalOrbits`,
                          defaultMessage: `Bohr orbits · historical`,
                        }),
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `relative min-h-0 flex-1`,
                        children: [
                          (0, A.jsxs)(`svg`, {
                            "aria-hidden": `true`,
                            viewBox: `0 0 210 ${N}`,
                            preserveAspectRatio: `xMidYMid meet`,
                            className: `h-full w-full`,
                            children: [
                              C.map((e) => {
                                let t =
                                    e === i.initialLevel || e === i.finalLevel,
                                  n = H(e),
                                  r = P[e];
                                return (0, A.jsxs)(
                                  `g`,
                                  {
                                    children: [
                                      (0, A.jsx)(`circle`, {
                                        cx: M.x,
                                        cy: M.y,
                                        r: n,
                                        fill: `none`,
                                        stroke: t
                                          ? `var(--learning-block-color-primary)`
                                          : `var(--text-secondary)`,
                                        strokeWidth: t ? 1.8 : 1.2,
                                        strokeDasharray: t ? void 0 : `3 3`,
                                        opacity: t ? 0.94 : 0.58,
                                      }),
                                      (0, A.jsx)(v, {
                                        from: { x: 62, y: r },
                                        to: {
                                          x: M.x - n * 0.73,
                                          y: M.y - n * 0.68,
                                        },
                                        variant: `solidNeutral`,
                                        strokeWidth: 1,
                                        opacity: 0.48,
                                      }),
                                    ],
                                  },
                                  e,
                                );
                              }),
                              (0, A.jsx)(`circle`, {
                                cx: M.x,
                                cy: M.y,
                                r: 8,
                                fill: `var(--learning-block-color-companion)`,
                              }),
                              (0, A.jsx)(v, {
                                from: { x: M.x - 3, y: M.y },
                                to: { x: M.x + 3, y: M.y },
                                variant: `solidNeutral`,
                                color: `var(--bg-primary)`,
                                strokeWidth: 1.6,
                              }),
                              (0, A.jsx)(v, {
                                from: { x: M.x, y: M.y - 3 },
                                to: { x: M.x, y: M.y + 3 },
                                variant: `solidNeutral`,
                                color: `var(--bg-primary)`,
                                strokeWidth: 1.6,
                              }),
                              i.kind === `none`
                                ? null
                                : (0, A.jsx)(v, {
                                    from: {
                                      x: M.x + c * 0.73,
                                      y: M.y - c * 0.68,
                                    },
                                    to: {
                                      x: M.x + u * 0.73,
                                      y: M.y - u * 0.68,
                                    },
                                    variant: `roundedArrowAccent`,
                                    strokeWidth: 2.2,
                                    arrowHeadLength: 7,
                                    arrowHeadHalfWidth: 4,
                                  }),
                              (0, A.jsx)(`circle`, {
                                cx: M.x + u * 0.8,
                                cy: M.y + u * 0.6,
                                r: 5,
                                fill: `var(--learning-block-accent)`,
                                stroke: `var(--bg-primary)`,
                                strokeWidth: 1.5,
                              }),
                            ],
                          }),
                          C.map((e) =>
                            (0, A.jsx)(
                              `span`,
                              {
                                className: `text-token-text-secondary pointer-events-none absolute left-0 -translate-y-1/2 text-xs`,
                                style: { top: `${(P[e] / N) * 100}%` },
                                children: (0, A.jsx)(l, { latex: `n=${e}` }),
                              },
                              e,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `flex min-h-0 min-w-0 flex-col`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `text-token-text-secondary min-h-8 text-right text-xs font-semibold`,
                        children: r.formatMessage({
                          id: `learningBlock.bohrModel.ionizationLimit`,
                          defaultMessage: `0 eV · ionization limit`,
                        }),
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `relative min-h-0 flex-1`,
                        children: [
                          (0, A.jsxs)(`svg`, {
                            "aria-hidden": `true`,
                            viewBox: `0 0 260 ${F}`,
                            preserveAspectRatio: `none`,
                            className: `h-full w-full`,
                            children: [
                              (0, A.jsx)(v, {
                                from: { x: 10, y: I },
                                to: { x: 74, y: I },
                                variant: `guideDashed`,
                                strokeWidth: 1,
                                opacity: 0.7,
                              }),
                              (0, A.jsx)(v, {
                                from: { x: 10, y: I },
                                to: { x: 10, y: L },
                                variant: `solidNeutral`,
                                strokeWidth: 1,
                                opacity: 0.48,
                              }),
                              C.map((e) => {
                                let t =
                                    e === i.initialLevel || e === i.finalLevel,
                                  n = U(e),
                                  r = R[e];
                                return (0, A.jsxs)(
                                  `g`,
                                  {
                                    children: [
                                      (0, A.jsx)(v, {
                                        from: { x: 10, y: n },
                                        to: { x: 72, y: n },
                                        variant: t
                                          ? `solidAccent`
                                          : `solidNeutral`,
                                        color: t
                                          ? `var(--learning-block-color-primary)`
                                          : `var(--text-secondary)`,
                                        strokeWidth: t ? 2 : 1.1,
                                        opacity: t ? 0.95 : 0.68,
                                      }),
                                      (0, A.jsx)(v, {
                                        from: { x: 72, y: n },
                                        to: { x: 86, y: r },
                                        variant: `solidNeutral`,
                                        strokeWidth: 1,
                                        opacity: 0.5,
                                      }),
                                    ],
                                  },
                                  e,
                                );
                              }),
                              i.kind === `none`
                                ? null
                                : (0, A.jsx)(v, {
                                    from: { x: 48, y: U(i.initialLevel) },
                                    to: { x: 48, y: U(i.finalLevel) },
                                    variant: `roundedArrowAccent`,
                                    strokeWidth: 2.4,
                                    arrowHeadLength: Math.min(
                                      7,
                                      Math.abs(
                                        U(i.finalLevel) - U(i.initialLevel),
                                      ) * 0.48,
                                    ),
                                    arrowHeadHalfWidth: Math.min(
                                      4,
                                      Math.abs(
                                        U(i.finalLevel) - U(i.initialLevel),
                                      ) * 0.3,
                                    ),
                                  }),
                            ],
                          }),
                          C.map((e) =>
                            (0, A.jsx)(
                              `span`,
                              {
                                className: `text-token-text-secondary pointer-events-none absolute right-0 -translate-y-1/2 text-xs whitespace-nowrap`,
                                style: { top: `${(R[e] / F) * 100}%` },
                                children: (0, A.jsx)(l, {
                                  latex: `n=${e}\\;${S(W(r, T(e)))}\\,\\mathrm{eV}`,
                                }),
                              },
                              e,
                            ),
                          ),
                          (0, A.jsx)(`span`, {
                            className: `text-token-text-tertiary pointer-events-none absolute right-0 bottom-0 text-xs`,
                            children: r.formatMessage({
                              id: `learningBlock.bohrModel.groundState`,
                              defaultMessage: `ground state`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `mt-2 min-w-0`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `flex min-h-5 min-w-0 items-center gap-2`,
                    children: [
                      (0, A.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        viewBox: `0 0 80 18`,
                        preserveAspectRatio: `none`,
                        className: `h-[18px] w-[72px] flex-none`,
                        children:
                          i.kind === `none`
                            ? null
                            : (0, A.jsx)(b, {
                                points: q(
                                  a ? `left` : `right`,
                                  i.photonEnergyEv,
                                ),
                                variant: `roundedArrowAccent`,
                                color: `var(--learning-block-color-secondary)`,
                                strokeWidth: 2,
                                arrowHeadLength: 6,
                                arrowHeadHalfWidth: 3.5,
                              }),
                      }),
                      (0, A.jsx)(`span`, {
                        className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                        children: a
                          ? r.formatMessage({
                              id: `learningBlock.bohrModel.photonIn`,
                              defaultMessage: `photon in · absorption`,
                            })
                          : o
                            ? r.formatMessage({
                                id: `learningBlock.bohrModel.photonOut`,
                                defaultMessage: `photon out · emission`,
                              })
                            : r.formatMessage({
                                id: `learningBlock.bohrModel.noPhoton`,
                                defaultMessage: `no photon`,
                              }),
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 320 20`,
                    preserveAspectRatio: `none`,
                    className: `mt-1 h-4 w-full`,
                    children: [
                      (0, A.jsx)(v, {
                        from: { x: 8, y: 13 },
                        to: { x: 312, y: 13 },
                        variant: `solidNeutral`,
                        strokeWidth: 1,
                        opacity: 0.5,
                      }),
                      D.map((e) => {
                        let t =
                            i.kind !== `none` &&
                            e.lowerLevel === f &&
                            e.upperLevel === p,
                          n = K(e.wavelengthNm);
                        return (0, A.jsx)(
                          v,
                          {
                            from: { x: n, y: t ? 2 : 7 },
                            to: { x: n, y: 16 },
                            variant: t ? `solidAccent` : `solidNeutral`,
                            color: t
                              ? `var(--learning-block-accent)`
                              : `var(--text-secondary)`,
                            strokeWidth: t ? 2.6 : 1.2,
                            opacity: t ? 1 : 0.7,
                          },
                          `${e.upperLevel}-${e.lowerLevel}`,
                        );
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `text-token-text-tertiary flex justify-between text-xs`,
                    children: [
                      (0, A.jsx)(`span`, {
                        children: r.formatMessage({
                          id: `learningBlock.bohrModel.spectrumUv`,
                          defaultMessage: `UV`,
                        }),
                      }),
                      (0, A.jsx)(`span`, {
                        children: r.formatMessage({
                          id: `learningBlock.bohrModel.spectrumVisible`,
                          defaultMessage: `visible`,
                        }),
                      }),
                      (0, A.jsx)(`span`, {
                        children: r.formatMessage({
                          id: `learningBlock.bohrModel.spectrumIr`,
                          defaultMessage: `IR`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (Y = ({ values: e, setValues: t }) => {
        let r = n(),
          i = O(e),
          a = { initialLevel: i.initialLevel, finalLevel: i.finalLevel };
        return (0, A.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.bohrModel.controlsHelp`,
            defaultMessage: `Choose the starting and ending Bohr levels to compare hydrogen transitions.`,
          }),
          children: (0, A.jsx)(g, {
            inputs: [
              m(
                `initialLevel`,
                {
                  variable: r.formatMessage({
                    id: `learningBlock.bohrModel.initialLevel`,
                    defaultMessage: `Initial n`,
                  }),
                  min: 1,
                  max: 6,
                  step: 1,
                },
                a,
                t,
                {
                  options: j,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.bohrModel.initialLevelAria`,
                    defaultMessage: `Initial Bohr level`,
                  }),
                },
              ),
              m(
                `finalLevel`,
                {
                  variable: r.formatMessage({
                    id: `learningBlock.bohrModel.finalLevel`,
                    defaultMessage: `Final n`,
                  }),
                  min: 1,
                  max: 6,
                  step: 1,
                },
                a,
                t,
                {
                  options: j,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.bohrModel.finalLevelAria`,
                    defaultMessage: `Final Bohr level`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        let t = n(),
          r = O(e),
          i = S(t.formatNumber(r.initialLevel)),
          o = S(t.formatNumber(r.finalLevel)),
          c =
            r.kind === `none`
              ? `n=${i}\\to${o},\\quad |\\Delta E|=0`
              : `n=${i}\\to${o},\\quad |\\Delta E|=${S(W(t, r.photonEnergyEv))}\\,\\mathrm{eV},\\quad \\lambda\\approx${S(G(t, r.wavelengthNm ?? 0))}\\,\\mathrm{nm}`,
          l =
            r.kind === `absorption`
              ? t.formatMessage({
                  id: `learningBlock.bohrModel.captionAbsorption`,
                  defaultMessage: `Absorption · higher-energy level`,
                })
              : r.kind === `emission`
                ? t.formatMessage({
                    id: `learningBlock.bohrModel.captionEmission`,
                    defaultMessage: `Emission · lower-energy level`,
                  })
                : t.formatMessage({
                    id: `learningBlock.bohrModel.captionNoTransition`,
                    defaultMessage: `No transition · no photon`,
                  });
        return (0, A.jsxs)(s, {
          reserveLines: 2,
          children: [
            (0, A.jsx)(a, { content: c, format: `katex` }),
            (0, A.jsx)(a, { children: l }),
          ],
        });
      }));
  }))();
}
Z();
export { X as Caption, Y as Controls, J as Visualization };
//# sourceMappingURL=visualization-7ec2f8f78850.js.map
