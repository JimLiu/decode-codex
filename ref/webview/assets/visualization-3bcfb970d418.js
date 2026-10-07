import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, t as b } from "./type-9b7b6f94e6e1.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (b(),
      (x = 0.65),
      (S = 9 / 22),
      (C = 0.1),
      (w = 1e-14),
      (T = (e, t, n) => Math.min(n, Math.max(t, e))),
      (E = (e) => ({
        pKa:
          typeof e.pKa == `number` && Number.isFinite(e.pKa)
            ? T(e.pKa, y.parameters.pKa.min, y.parameters.pKa.max)
            : y.parameters.pKa.defaultValue,
        challenge:
          typeof e.challenge == `number` && Number.isFinite(e.challenge)
            ? T(e.challenge, -0.65, x)
            : 0,
      })),
      (D = (e, t) => {
        let n = 10 ** -e,
          r = C * (0.5 + t),
          i = -1,
          a = 15;
        for (let e = 0; e < 70; e += 1) {
          let e = (i + a) / 2,
            t = 10 ** -e,
            o = (C * n) / (t + n);
          t + r - w / t - o > 0 ? (i = e) : (a = e);
        }
        return (i + a) / 2;
      }),
      (O = (e) => {
        let t = E(e),
          n = D(t.pKa, t.challenge),
          r = 10 ** (n - t.pKa),
          i = r / (1 + r),
          a = 1 - i,
          o = Math.abs(n - t.pKa) <= 1.01,
          s = Math.min(a, i),
          c = s < 0.01 ? `depleted` : s < 0.12 ? `low` : `available`;
        return {
          safeValues: t,
          ph: n,
          acidFraction: a,
          baseFraction: i,
          ratio: r,
          withinUsefulRange: o,
          reserveStatus: c,
          scarcePartner:
            c === `available` ? `neither` : n < t.pKa ? `base` : `acid`,
        };
      }),
      (k = (e) =>
        Array.from({ length: 181 }, (t, n) => {
          let r = -0.65 + (2 * x * n) / 180;
          return { x: r, y: D(e, r) };
        })));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((j = i()),
      n(),
      o(),
      d(),
      _(),
      p(),
      h(),
      A(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = (e, t) => {
        let n = t(1, 0),
          r = t(100, 0);
        if (e > 100) return `>${r}:${n}`;
        if (e < 0.01) return `${n}:>${r}`;
        if (e >= 1) return `${t(e, e >= 9.5 ? 0 : 1)}:${n}`;
        let i = 1 / e;
        return `${n}:${t(i, i >= 9.5 ? 0 : 1)}`;
      }),
      (z = (e, t) => {
        let n = (t) =>
          e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 });
        return t > 0 && t < 0.005
          ? `<${n(0.01)}`
          : t < 1 && t > 0.995
            ? `>${n(0.99)}`
            : n(t);
      }),
      (B = (e, t) =>
        t > 0 && t < 0.005
          ? e.formatMessage(
              {
                id: `learningBlock.biologicalPhAndBuffers.lessThanOnePercent`,
                defaultMessage: `less than {percent}`,
              },
              { percent: e.formatNumber(0.01, { style: `percent` }) },
            )
          : t < 1 && t > 0.995
            ? e.formatMessage(
                {
                  id: `learningBlock.biologicalPhAndBuffers.moreThanNinetyNinePercent`,
                  defaultMessage: `more than {percent}`,
                },
                { percent: e.formatNumber(0.99, { style: `percent` }) },
              )
            : e.formatNumber(t, {
                style: `percent`,
                maximumFractionDigits: 0,
              })),
      (V = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = O(e),
          a = t === `thumbnail`,
          { pKa: o, challenge: s } = i.safeValues,
          c = (0, j.useMemo)(() => k(o), [o]),
          l = g(t);
        return (0, M.jsxs)(`div`, {
          className: `text-token-text-primary relative w-full`,
          "data-learning-block-wide-width": `32rem`,
          "data-biological-ph-and-buffers-visualization": !0,
          children: [
            a
              ? (0, M.jsxs)(`div`, {
                  className: `pointer-events-none absolute inset-x-2 top-1 z-10 flex items-center gap-1 text-xs font-semibold`,
                  children: [
                    (0, M.jsx)(`span`, { style: { color: P }, children: `HA` }),
                    (0, M.jsxs)(`div`, {
                      className: `bg-token-bg-tertiary flex h-1.5 min-w-0 flex-1 overflow-hidden rounded-full`,
                      "aria-hidden": `true`,
                      children: [
                        (0, M.jsx)(`span`, {
                          style: {
                            width: `${i.acidFraction * 100}%`,
                            backgroundColor: P,
                          },
                        }),
                        (0, M.jsx)(`span`, {
                          style: {
                            width: `${i.baseFraction * 100}%`,
                            backgroundColor: F,
                          },
                        }),
                      ],
                    }),
                    (0, M.jsx)(`span`, { style: { color: F }, children: `A⁻` }),
                  ],
                })
              : (0, M.jsxs)(`div`, {
                  className: `flex flex-col gap-1 text-xs`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `flex items-center gap-3`,
                      children: [
                        (0, M.jsx)(`span`, {
                          className: `font-semibold`,
                          style: { color: P },
                          children: n.formatMessage(
                            {
                              id: `learningBlock.biologicalPhAndBuffers.haComposition`,
                              defaultMessage: `HA {percent}`,
                            },
                            { percent: z(n, i.acidFraction) },
                          ),
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `bg-token-bg-tertiary flex h-2 min-w-0 flex-1 overflow-hidden rounded-full`,
                          "aria-hidden": `true`,
                          children: [
                            (0, M.jsx)(`span`, {
                              style: {
                                width: `${i.acidFraction * 100}%`,
                                backgroundColor: P,
                              },
                            }),
                            (0, M.jsx)(`span`, {
                              style: {
                                width: `${i.baseFraction * 100}%`,
                                backgroundColor: F,
                              },
                            }),
                          ],
                        }),
                        (0, M.jsx)(`span`, {
                          className: `font-semibold`,
                          style: { color: F },
                          children: n.formatMessage(
                            {
                              id: `learningBlock.biologicalPhAndBuffers.aMinusComposition`,
                              defaultMessage: `A⁻ {percent}`,
                            },
                            { percent: z(n, i.baseFraction) },
                          ),
                        }),
                      ],
                    }),
                    (0, M.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: n.formatMessage(
                        {
                          id: `learningBlock.biologicalPhAndBuffers.usefulRange`,
                          defaultMessage: `Buffer region · pKa {pKa} ± 1`,
                        },
                        {
                          pKa: n.formatNumber(o, { maximumFractionDigits: 2 }),
                        },
                      ),
                    }),
                  ],
                }),
            (0, M.jsx)(m, {
              ...l,
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.biologicalPhAndBuffers.visualAria`,
                  defaultMessage: `Weak-acid buffer titration curve. At {challenge} buffer equivalents of {direction}, pH is {ph}; H A is {acidPercent} and A minus is {basePercent}. The pKa is {pKa}. {reserve}.`,
                },
                {
                  challenge: n.formatNumber(Math.abs(s), {
                    maximumFractionDigits: 2,
                  }),
                  direction:
                    s < 0
                      ? n.formatMessage({
                          id: `learningBlock.biologicalPhAndBuffers.acidDirection`,
                          defaultMessage: `added acid`,
                        })
                      : s > 0
                        ? n.formatMessage({
                            id: `learningBlock.biologicalPhAndBuffers.baseDirection`,
                            defaultMessage: `added base`,
                          })
                        : n.formatMessage({
                            id: `learningBlock.biologicalPhAndBuffers.noChallenge`,
                            defaultMessage: `no added challenge`,
                          }),
                  ph: n.formatNumber(i.ph, { maximumFractionDigits: 2 }),
                  pKa: n.formatNumber(o, { maximumFractionDigits: 2 }),
                  acidPercent: B(n, i.acidFraction),
                  basePercent: B(n, i.baseFraction),
                  reserve:
                    i.reserveStatus === `depleted` && i.scarcePartner === `base`
                      ? n.formatMessage({
                          id: `learningBlock.biologicalPhAndBuffers.baseScarceAria`,
                          defaultMessage: `little A minus remains to neutralize further acid`,
                        })
                      : i.reserveStatus === `depleted` &&
                          i.scarcePartner === `acid`
                        ? n.formatMessage({
                            id: `learningBlock.biologicalPhAndBuffers.acidScarceAria`,
                            defaultMessage: `little H A remains to neutralize further base`,
                          })
                        : i.scarcePartner === `base`
                          ? n.formatMessage({
                              id: `learningBlock.biologicalPhAndBuffers.baseLowAria`,
                              defaultMessage: `the A minus reserve is low, so resistance to further acid is weakening`,
                            })
                          : i.scarcePartner === `acid`
                            ? n.formatMessage({
                                id: `learningBlock.biologicalPhAndBuffers.acidLowAria`,
                                defaultMessage: `the H A reserve is low, so resistance to further base is weakening`,
                              })
                            : n.formatMessage({
                                id: `learningBlock.biologicalPhAndBuffers.usefulAria`,
                                defaultMessage: `both partners remain available to buffer the challenge`,
                              }),
                },
              ),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: -0.78, xMax: 0.78, yMin: 0, yMax: 14 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `buffer-titration-curve`,
                  kind: `polyline`,
                  points: c,
                  stroke: N,
                  strokeWidth: a ? 4 : 3,
                },
              ],
              polygons: [
                {
                  points: [
                    { x: -S, y: o - 1 },
                    { x: S, y: o - 1 },
                    { x: S, y: o + 1 },
                    { x: -S, y: o + 1 },
                  ],
                  fill: L,
                  opacity: a ? 1 : 0.8,
                },
              ],
              segments: [
                {
                  kind: `guide`,
                  from: { x: -x, y: o },
                  to: { x, y: o },
                  stroke: `var(--text-secondary)`,
                  strokeWidth: a ? 1.2 : 1,
                  strokeDasharray: `4 4`,
                },
                {
                  kind: `guide`,
                  from: { x: s, y: 0 },
                  to: { x: s, y: i.ph },
                  stroke: I,
                  strokeWidth: a ? 1.2 : 1.5,
                  strokeDasharray: `4 4`,
                },
              ],
              points: [
                {
                  x: 0,
                  y: o,
                  labelStyle: `background_text`,
                  appearance: {
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    stroke: `var(--text-secondary)`,
                    radius: a ? 3.5 : 4,
                  },
                },
                {
                  x: s,
                  y: i.ph,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.biologicalPhAndBuffers.phPoint`,
                      defaultMessage: `pH {ph}`,
                    },
                    {
                      ph: n.formatNumber(i.ph, {
                        minimumFractionDigits: a ? 1 : 2,
                        maximumFractionDigits: a ? 1 : 2,
                      }),
                    },
                  ),
                  labelStyle: `active_pill`,
                  active: !0,
                  appearance: { fill: I, stroke: I, radius: a ? 4.5 : 5 },
                },
              ],
              xAxisLabel: n.formatMessage({
                id: `learningBlock.biologicalPhAndBuffers.xAxis`,
                defaultMessage: `Acid ← buffer equiv. → base`,
              }),
              yAxisLabel: `pH`,
              showCoordinateTooltip: !1,
            }),
          ],
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        let i = r(),
          a = O(e);
        return (0, M.jsx)(c, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.biologicalPhAndBuffers.controlsHelp`,
            defaultMessage: `Move from added acid through the balanced state to added base. The pH marker and weak-acid and conjugate-base reserves update together.`,
          }),
          children: (0, M.jsx)(f, {
            inputs: [
              u(
                `challenge`,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.biologicalPhAndBuffers.challengeLabel`,
                    defaultMessage: `Acid/base added`,
                  }),
                  variableFormat: `text`,
                  unit: i.formatMessage({
                    id: `learningBlock.biologicalPhAndBuffers.equivalentsUnit`,
                    defaultMessage: `equiv.`,
                  }),
                  min: -x,
                  max: x,
                  step: 0.01,
                },
                a.safeValues,
                n,
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.biologicalPhAndBuffers.challengeAriaLabel`,
                    defaultMessage: `Acid or base challenge`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.biologicalPhAndBuffers.challengeAriaValue`,
                      defaultMessage: `{challenge} buffer equivalents; pH {ph}`,
                    },
                    {
                      challenge: i.formatNumber(a.safeValues.challenge, {
                        maximumFractionDigits: 2,
                        signDisplay: `exceptZero`,
                      }),
                      ph: i.formatNumber(a.ph, { maximumFractionDigits: 2 }),
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let n = r(),
          i = O(e),
          a = R(i.ratio, (e, t) =>
            n.formatNumber(e, { maximumFractionDigits: t }),
          ),
          o = n.formatNumber(i.ph, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          });
        return (0, M.jsxs)(l, {
          reserveLines: 2,
          children: [
            (0, M.jsx)(s, {
              format: `katex`,
              children: `\\frac{[A^-]}{[HA]}=${v(a)}\\quad \\mathrm{pH}${Math.abs(i.safeValues.challenge) < 0.005 ? `=\\mathrm{p}K_a=${v(o)}` : `=${v(o)}`}`,
            }),
            (0, M.jsx)(s, {
              children:
                i.reserveStatus === `depleted` && i.scarcePartner === `base`
                  ? (0, M.jsx)(t, {
                      id: `learningBlock.biologicalPhAndBuffers.captionBaseScarce`,
                      defaultMessage: `Buffer exhausted; excess acid now sets pH`,
                    })
                  : i.reserveStatus === `depleted` && i.scarcePartner === `acid`
                    ? (0, M.jsx)(t, {
                        id: `learningBlock.biologicalPhAndBuffers.captionAcidScarce`,
                        defaultMessage: `Buffer exhausted; excess base now sets pH`,
                      })
                    : i.scarcePartner === `base`
                      ? (0, M.jsx)(t, {
                          id: `learningBlock.biologicalPhAndBuffers.captionBaseLow`,
                          defaultMessage: `A⁻ is low; further acid shifts pH faster`,
                        })
                      : i.scarcePartner === `acid`
                        ? (0, M.jsx)(t, {
                            id: `learningBlock.biologicalPhAndBuffers.captionAcidLow`,
                            defaultMessage: `HA is low; further base shifts pH faster`,
                          })
                        : Math.abs(i.safeValues.challenge) < 0.005
                          ? (0, M.jsx)(t, {
                              id: `learningBlock.biologicalPhAndBuffers.captionBalanced`,
                              defaultMessage: `Both reserves are available`,
                            })
                          : (0, M.jsx)(t, {
                              id: `learningBlock.biologicalPhAndBuffers.captionUseful`,
                              defaultMessage: `Both partners still buffer the challenge`,
                            }),
            }),
          ],
        });
      }));
  }))();
}
W();
export { U as Caption, H as Controls, V as Visualization };
//# sourceMappingURL=visualization-3bcfb970d418.js.map
