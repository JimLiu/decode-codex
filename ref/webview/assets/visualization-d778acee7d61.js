import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as x, t as S } from "./svg-arrow-110061980a04.js";
import { n as C, t as w } from "./type-f530fb4543f1.js";
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (w(),
      (T = C.parameters.initial_scenario.allowedValues),
      (E = C.parameters.initial_scenario.defaultValue),
      (D = 0.9),
      (O = {
        "typical-systemic-capillary": {
          pcArterial: 35,
          pcVenous: 24,
          pi: 0,
          plasmaOncotic: 25,
          interstitialOncotic: 0,
        },
        "raised-capillary-hydrostatic-pressure": {
          pcArterial: 45,
          pcVenous: 34,
          pi: 0,
          plasmaOncotic: 25,
          interstitialOncotic: 0,
        },
        "reduced-plasma-oncotic-pressure": {
          pcArterial: 35,
          pcVenous: 24,
          pi: 0,
          plasmaOncotic: 15,
          interstitialOncotic: 0,
        },
        "raised-interstitial-oncotic-pressure": {
          pcArterial: 35,
          pcVenous: 24,
          pi: 0,
          plasmaOncotic: 25,
          interstitialOncotic: 10,
        },
        "raised-interstitial-hydrostatic-pressure": {
          pcArterial: 35,
          pcVenous: 24,
          pi: 10,
          plasmaOncotic: 25,
          interstitialOncotic: 0,
        },
      }),
      (k = (e, t, n) => {
        let r = Math.min(Math.max(e, t), n);
        return r === 0 ? 0 : r;
      }),
      (A = (e, t = 0) => (Number.isFinite(e) ? (e ?? t) : t)),
      (j = (e) => {
        let t = e.initial_scenario,
          n = T.includes(t) ? t : E,
          r = O[n];
        return {
          initial_scenario: n,
          selectedPressure: k(Math.round(A(e.selectedPressure)), 0, 3),
          pcAdjustment: k(A(e.pcAdjustment), -20, 20),
          piAdjustment: k(A(e.piAdjustment), -r.pi, 20),
          plasmaOncoticAdjustment: k(
            A(e.plasmaOncoticAdjustment),
            -r.plasmaOncotic,
            20,
          ),
          interstitialOncoticAdjustment: k(
            A(e.interstitialOncoticAdjustment),
            -r.interstitialOncotic,
            20,
          ),
        };
      }),
      (M = (e) => {
        let t = j(e),
          n = O[t.initial_scenario],
          r = n.pcArterial + t.pcAdjustment,
          i = n.pcVenous + t.pcAdjustment,
          a = n.pi + t.piAdjustment,
          o = n.plasmaOncotic + t.plasmaOncoticAdjustment,
          s = n.interstitialOncotic + t.interstitialOncoticAdjustment,
          c = r - a,
          l = i - a,
          u = o - s,
          d = D * u,
          f = c - d,
          p = l - d,
          m = f / (f - p),
          h = m >= 0 && m <= 1 ? m : null,
          g = [
            { value: r, min: n.pcArterial - 20, max: n.pcArterial + 20 },
            { value: a, min: 0, max: n.pi + 20 },
            { value: o, min: 0, max: n.plasmaOncotic + 20 },
            { value: s, min: 0, max: n.interstitialOncotic + 20 },
          ][t.selectedPressure];
        return {
          ...t,
          pcArterial: r,
          pcVenous: i,
          pi: a,
          plasmaOncotic: o,
          interstitialOncotic: s,
          hydroArterial: c,
          hydroVenous: l,
          oncoticGradient: u,
          effectiveOncoticGradient: d,
          nfpArterial: f,
          nfpVenous: p,
          balancePosition: h,
          selectedValue: g.value,
          selectedMin: g.min,
          selectedMax: g.max,
        };
      }),
      (N = (e, t) => {
        let n = j(e),
          r = O[n.initial_scenario],
          i = A(
            t,
            [
              n.pcAdjustment + r.pcArterial,
              n.piAdjustment + r.pi,
              n.plasmaOncoticAdjustment + r.plasmaOncotic,
              n.interstitialOncoticAdjustment + r.interstitialOncotic,
            ][n.selectedPressure],
          );
        switch (n.selectedPressure) {
          case 0:
            return j({ ...n, pcAdjustment: i - r.pcArterial });
          case 1:
            return j({ ...n, piAdjustment: i - r.pi });
          case 2:
            return j({ ...n, plasmaOncoticAdjustment: i - r.plasmaOncotic });
          default:
            return j({
              ...n,
              interstitialOncoticAdjustment: i - r.interstitialOncotic,
            });
        }
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      s(),
      h(),
      _(),
      p(),
      d(),
      y(),
      x(),
      P(),
      (F = i()),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--learning-block-color-third)`),
      (z = `var(--learning-block-color-fourth)`),
      (B = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (V = g([
        { value: 0, label: `P_c` },
        { value: 1, label: `P_i` },
        { value: 2, label: `\\pi_c` },
        { value: 3, label: `\\pi_i` },
      ])),
      (H = (e, t) => {
        let n = Math.abs(e) < 0.05 ? 0 : e;
        return `${n > 0 ? `+` : ``}${t.formatNumber(n, { maximumFractionDigits: 1 })}`;
      }),
      (U = (e, t) =>
        [
          t.formatMessage({
            id: `learningBlock.capillaryStarlingForces.pc`,
            defaultMessage: `capillary hydrostatic pressure`,
          }),
          t.formatMessage({
            id: `learningBlock.capillaryStarlingForces.pi`,
            defaultMessage: `interstitial hydrostatic pressure`,
          }),
          t.formatMessage({
            id: `learningBlock.capillaryStarlingForces.plasmaOncotic`,
            defaultMessage: `plasma oncotic pressure`,
          }),
          t.formatMessage({
            id: `learningBlock.capillaryStarlingForces.interstitialOncotic`,
            defaultMessage: `interstitial oncotic pressure`,
          }),
        ][e]),
      (W = (e, t) =>
        e.nfpArterial >= 0 && e.nfpVenous >= 0
          ? t.formatMessage({
              id: `learningBlock.capillaryStarlingForces.allFiltration`,
              defaultMessage: `filtration throughout; lymphatics return filtered fluid`,
            })
          : e.nfpArterial <= 0 && e.nfpVenous <= 0
            ? t.formatMessage({
                id: `learningBlock.capillaryStarlingForces.allReabsorption`,
                defaultMessage: `reabsorption throughout (possible transient state)`,
              })
            : t.formatMessage(
                {
                  id: `learningBlock.capillaryStarlingForces.transition`,
                  defaultMessage: `filtration then reabsorption; balance at {position}% (possible transient state)`,
                },
                {
                  position: t.formatNumber((e.balancePosition ?? 0) * 100, {
                    maximumFractionDigits: 0,
                  }),
                },
              )),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          o = M(e),
          s = j(e),
          c = m(i);
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.capillaryStarlingForces.controlsDescription`,
            defaultMessage: `Choose a Starling pressure, then change its value. Capillary hydrostatic and interstitial oncotic pressures favor filtration; interstitial hydrostatic and plasma oncotic pressures oppose filtration.`,
          }),
          children: (0, F.jsx)(v, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: o.selectedPressure,
                options: V,
                optionLabelFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.capillaryStarlingForces.pressureSelector`,
                  defaultMessage: `Select a Starling pressure`,
                }),
                ariaValueText: U(o.selectedPressure, i),
                onChange: (e) =>
                  n(
                    { ...s, selectedPressure: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: o.selectedMin,
                max: o.selectedMax,
                step: 1,
                value: o.selectedValue,
                variable: V[o.selectedPressure].label,
                variableFormat: `katex`,
                unit: `mm Hg`,
                ariaLabel: U(o.selectedPressure, i),
                ...c,
                onChange: (e) =>
                  n(N(o, e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = r(),
          n = M(e);
        return (0, F.jsx)(u, {
          reserveLines: 2,
          children: (0, F.jsx)(c, {
            children: t.formatMessage(
              {
                id: `learningBlock.capillaryStarlingForces.caption`,
                defaultMessage: `NFP {arterial} to {venous} mm Hg: {movement}`,
              },
              {
                arterial: H(n.nfpArterial, t),
                venous: H(n.nfpVenous, t),
                movement: W(n, t),
              },
            ),
          }),
        });
      }),
      (q = ({ x: e, value: t, max: n, outward: r, color: i }) =>
        t <= 0.05
          ? null
          : (0, F.jsx)(S, {
              anchor: { x: e, y: r ? 72 : 35 },
              toward: { x: e, y: r ? 35 : 72 },
              size: Math.min(1, t / n),
              minLength: 4,
              maxLength: 34,
              strokeWidth: 2.3,
              color: i,
            })),
      (J = ({ x: e, nfp: t, thumbnail: n = !1 }) => {
        if (Math.abs(t) < 0.15) return null;
        let r = t > 0,
          i = n ? 24 : 42,
          a = n ? 41 : 72,
          o = n ? 13 : 26;
        return (0, F.jsx)(S, {
          anchor: { x: e, y: r ? a : o },
          toward: { x: e, y: r ? o : a },
          size: Math.min(1, Math.abs(t) / 28),
          minLength: n ? 9 : 14,
          maxLength: i,
          strokeWidth: n ? 2.4 : 3,
          color: r ? R : z,
        });
      }),
      (Y = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = M(e),
          o = n === `thumbnail`,
          s = a.balancePosition,
          c = a.nfpArterial > 0.15 || a.nfpVenous > 0.15,
          l = (e) => a.hydroArterial + (a.hydroVenous - a.hydroArterial) * e,
          u =
            s === null
              ? [{ start: 0, end: 1, filtration: a.nfpArterial > 0 }]
              : [
                  { start: 0, end: s, filtration: a.nfpArterial >= 0 },
                  { start: s, end: 1, filtration: a.nfpVenous > 0 },
                ],
          d = u
            .filter((e) => e.end - e.start > 0.004)
            .map((e) => ({
              points: [
                { x: e.start, y: l(e.start) },
                { x: e.end, y: l(e.end) },
                { x: e.end, y: a.effectiveOncoticGradient },
                { x: e.start, y: a.effectiveOncoticGradient },
              ],
              fill: e.filtration ? R : z,
              opacity: 0.17,
            })),
          p =
            s === null
              ? []
              : [
                  {
                    from: { x: s, y: -30 },
                    to: { x: s, y: a.effectiveOncoticGradient },
                    kind: `guide`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1.2,
                    strokeDasharray: `4 4`,
                  },
                ],
          m = i.formatMessage(
            {
              id: `learningBlock.capillaryStarlingForces.visualizationAria`,
              defaultMessage: `Capillary exchange from arteriolar to venular end. Capillary hydrostatic pressure falls from {pcA} to {pcV}, interstitial hydrostatic pressure is {pi}, plasma oncotic pressure is {plasma}, and interstitial oncotic pressure is {interstitialCount, plural, one {{interstitial} millimeter of mercury} other {{interstitial} millimeters of mercury}}. The protein reflection coefficient is {sigma}. Net filtration pressure is {nfpA} at the arteriolar end and {nfpV} at the venular end: {movement}.`,
            },
            {
              pcA: i.formatNumber(a.pcArterial),
              pcV: i.formatNumber(a.pcVenous),
              pi: i.formatNumber(a.pi),
              plasma: i.formatNumber(a.plasmaOncotic),
              interstitial: i.formatNumber(a.interstitialOncotic),
              interstitialCount: a.interstitialOncotic,
              sigma: i.formatNumber(D),
              nfpA: H(a.nfpArterial, i),
              nfpV: H(a.nfpVenous, i),
              movement: W(a, i),
            },
          );
        return o
          ? (0, F.jsx)(`div`, {
              "aria-label": m,
              className: `flex h-full w-full items-center justify-center`,
              role: `img`,
              children: (0, F.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `h-full w-full`,
                viewBox: `0 0 168 92`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, F.jsx)(`rect`, {
                    x: `8`,
                    y: `41`,
                    width: `152`,
                    height: `22`,
                    rx: `11`,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 9%, var(--bg-primary))`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: `1.4`,
                  }),
                  (0, F.jsx)(S, {
                    anchor: { x: 25, y: 52 },
                    toward: { x: 153, y: 52 },
                    size: 1,
                    minLength: 18,
                    maxLength: 123,
                    strokeWidth: 1.6,
                    color: `var(--learning-block-color-secondary)`,
                  }),
                  (0, F.jsx)(J, { x: 25, nfp: a.nfpArterial, thumbnail: !0 }),
                  (0, F.jsx)(J, { x: 143, nfp: a.nfpVenous, thumbnail: !0 }),
                  (0, F.jsx)(`path`, {
                    d: `M12 ${82 - a.hydroArterial / 8} L156 ${82 - a.hydroVenous / 8}`,
                    fill: `none`,
                    stroke: I,
                    strokeWidth: `2`,
                  }),
                  (0, F.jsx)(`path`, {
                    d: `M12 ${82 - a.effectiveOncoticGradient / 8} H156`,
                    fill: `none`,
                    stroke: L,
                    strokeWidth: `2`,
                    strokeDasharray: `5 3`,
                  }),
                ],
              }),
            })
          : (0, F.jsxs)(`div`, {
              "aria-label": m,
              className: `text-token-text-primary flex w-full flex-col`,
              role: `img`,
              children: [
                (0, F.jsxs)(`div`, {
                  className: `relative shrink-0`,
                  style: { height: 108 },
                  children: [
                    (0, F.jsxs)(`div`, {
                      className: `text-token-text-secondary absolute top-0 right-0 left-0 z-10 flex items-center justify-between gap-3 text-xs`,
                      children: [
                        (0, F.jsx)(t, {
                          id: `learningBlock.capillaryStarlingForces.interstitium`,
                          defaultMessage: `Interstitial space`,
                        }),
                        c
                          ? (0, F.jsx)(`span`, {
                              className: `text-token-text-primary font-semibold`,
                              children: (0, F.jsx)(t, {
                                id: `learningBlock.capillaryStarlingForces.lymphaticReturn`,
                                defaultMessage: `Lymphatic return`,
                              }),
                            })
                          : null,
                      ],
                    }),
                    (0, F.jsxs)(`div`, {
                      className: `absolute top-4 z-10 grid grid-cols-4 text-center text-xs font-semibold`,
                      style: { left: `19%`, width: `62%` },
                      children: [
                        (0, F.jsx)(f, { latex: `P_c\\;\\uparrow` }),
                        (0, F.jsx)(f, { latex: `P_i\\;\\downarrow` }),
                        (0, F.jsx)(f, { latex: `\\pi_c\\;\\downarrow` }),
                        (0, F.jsx)(f, { latex: `\\pi_i\\;\\uparrow` }),
                      ],
                    }),
                    (0, F.jsxs)(`svg`, {
                      "aria-hidden": !0,
                      className: `absolute inset-0 h-full w-full`,
                      viewBox: `0 0 480 108`,
                      preserveAspectRatio: `none`,
                      children: [
                        (0, F.jsx)(`rect`, {
                          x: `4`,
                          y: `72`,
                          width: `472`,
                          height: `32`,
                          rx: `16`,
                          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 9%, var(--bg-primary))`,
                          stroke: `var(--learning-block-color-secondary)`,
                          strokeWidth: `1.5`,
                        }),
                        (0, F.jsx)(`path`, {
                          d: `M30 88 H446`,
                          fill: `none`,
                          stroke: `color-mix(in srgb, var(--learning-block-color-secondary) 48%, var(--bg-primary))`,
                          strokeWidth: `2`,
                          strokeDasharray: `4 7`,
                        }),
                        (0, F.jsx)(S, {
                          anchor: { x: 446, y: 88 },
                          toward: { x: 471, y: 88 },
                          size: 1,
                          minLength: 20,
                          maxLength: 22,
                          strokeWidth: 2,
                          color: `var(--learning-block-color-secondary)`,
                        }),
                        (0, F.jsx)(J, { x: 33, nfp: a.nfpArterial }),
                        (0, F.jsx)(J, { x: 447, nfp: a.nfpVenous }),
                        (0, F.jsx)(q, {
                          x: 128,
                          value: a.pcArterial,
                          max: 65,
                          outward: !0,
                          color: I,
                        }),
                        (0, F.jsx)(q, {
                          x: 160,
                          value: a.pcVenous,
                          max: 65,
                          outward: !0,
                          color: I,
                        }),
                        (0, F.jsx)(q, {
                          x: 228,
                          value: a.pi,
                          max: 20,
                          outward: !1,
                          color: I,
                        }),
                        (0, F.jsx)(q, {
                          x: 302,
                          value: a.plasmaOncotic,
                          max: 45,
                          outward: !1,
                          color: L,
                        }),
                        (0, F.jsx)(q, {
                          x: 378,
                          value: a.interstitialOncotic,
                          max: 30,
                          outward: !0,
                          color: L,
                        }),
                      ],
                    }),
                    (0, F.jsxs)(`div`, {
                      className: `text-token-text-secondary absolute right-3 bottom-2 left-3 z-10 flex items-center justify-between gap-3 text-xs font-semibold`,
                      style: { lineHeight: `16px` },
                      children: [
                        (0, F.jsx)(`span`, {
                          children: (0, F.jsx)(t, {
                            id: `learningBlock.capillaryStarlingForces.arterial`,
                            defaultMessage: `Arteriole`,
                          }),
                        }),
                        (0, F.jsx)(`span`, {
                          children: (0, F.jsx)(t, {
                            id: `learningBlock.capillaryStarlingForces.venous`,
                            defaultMessage: `Venule`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, F.jsxs)(`div`, {
                  className: `relative mt-1 flex h-6 shrink-0 overflow-hidden rounded-sm`,
                  children: [
                    u
                      .filter((e) => e.end - e.start > 0.004)
                      .map((e) => {
                        let n = e.end - e.start,
                          r = e.filtration ? R : z;
                        return (0, F.jsx)(
                          `div`,
                          {
                            className: `flex min-w-0 items-center justify-center px-1 text-xs font-semibold`,
                            style: {
                              width: `${n * 100}%`,
                              color: `var(--text-primary)`,
                              background: `color-mix(in srgb, ${r} 14%, var(--bg-primary))`,
                              borderBottom: `2px solid ${r}`,
                            },
                            children:
                              n > 0.28
                                ? e.filtration
                                  ? (0, F.jsx)(t, {
                                      id: `learningBlock.capillaryStarlingForces.filtration`,
                                      defaultMessage: `Filtration`,
                                    })
                                  : (0, F.jsx)(t, {
                                      id: `learningBlock.capillaryStarlingForces.reabsorption`,
                                      defaultMessage: `Reabsorption`,
                                    })
                                : null,
                          },
                          `${e.start}-${e.end}`,
                        );
                      }),
                    s === null
                      ? null
                      : (0, F.jsx)(`div`, {
                          className: `absolute top-0 bottom-0 w-px bg-[var(--border-heavy)]`,
                          style: { left: `${s * 100}%` },
                        }),
                  ],
                }),
                (0, F.jsx)(`div`, {
                  className: `mt-1 flex min-h-0 flex-1 flex-col`,
                  children: (0, F.jsx)(b, {
                    ariaLabel: m,
                    canvasSize: { width: 320, height: 144, padding: 0 },
                    viewport: {
                      mode: `bounds`,
                      bounds: { xMin: 0, xMax: 1, yMin: -30, yMax: 70 },
                      equalScale: !1,
                      paddingUnits: 0,
                      refreshOnDataChange: !1,
                    },
                    presentationMode: `standard`,
                    legend: [
                      { label: `Pᶜ − Pᵢ`, stroke: I },
                      {
                        label: `σ(πᶜ − πᵢ), σ = ${D}`,
                        stroke: L,
                        strokeDasharray: `6 4`,
                      },
                    ],
                    series: [
                      {
                        id: `hydrostatic-gradient`,
                        kind: `line-segment`,
                        from: { x: 0, y: a.hydroArterial },
                        to: { x: 1, y: a.hydroVenous },
                        stroke: I,
                        strokeWidth: 2.5,
                      },
                      {
                        id: `effective-oncotic-gradient`,
                        kind: `line-segment`,
                        from: { x: 0, y: a.effectiveOncoticGradient },
                        to: { x: 1, y: a.effectiveOncoticGradient },
                        stroke: L,
                        strokeWidth: 2.5,
                        strokeDasharray: `6 4`,
                      },
                    ],
                    polygons: d,
                    segments: p,
                    points:
                      s === null
                        ? []
                        : [
                            {
                              x: s,
                              y: a.effectiveOncoticGradient,
                              appearance: {
                                fill: `var(--text-primary)`,
                                stroke: B,
                                strokeWidth: 1.6,
                                radius: 3.8,
                              },
                            },
                          ],
                    showCoordinateTooltip: !1,
                    formatCoordinateValue: (e) =>
                      i.formatNumber(e, { maximumFractionDigits: 1 }),
                    xAxisLabel: i.formatMessage({
                      id: `learningBlock.capillaryStarlingForces.capillaryDistance`,
                      defaultMessage: `Capillary distance`,
                    }),
                    xAxisLabelPlacement: `frame`,
                    yAxisLabel: `mm Hg`,
                  }),
                }),
              ],
            });
      }));
  }))();
}
X();
export {
  K as CapillaryStarlingCaption,
  G as CapillaryStarlingControls,
  Y as CapillaryStarlingVisualization,
};
//# sourceMappingURL=visualization-d778acee7d61.js.map
