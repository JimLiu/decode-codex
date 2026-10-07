import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./type-119bdab76cbe.js";
var y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (v(),
      (y = {
        temperatureCelsius: { ..._.parameters.temperatureCelsius, step: 1 },
        surfaceAreaPercent: { ..._.parameters.surfaceAreaPercent, step: 5 },
        airflowMetersPerSecond: {
          ..._.parameters.airflowMetersPerSecond,
          step: 0.25,
        },
        humidityPercent: { ..._.parameters.humidityPercent, step: 5 },
        attraction: _.parameters.attraction,
      }),
      (b = _.parameters.attraction.allowedValues),
      (x = { weak: 1, medium: 0.78, strong: 0.58 }),
      (S = (e, t, n) => Math.min(Math.max(e, t), n)),
      (C = (e, t) => (Number.isFinite(e) ? e : t)),
      (w = (e, t, n) => (S(e, t, n) - t) / (n - t)),
      (T = (e) => (b.includes(e) ? e : y.attraction.defaultValue)),
      (E = (e) => ({
        temperatureCelsius: S(
          C(e.temperatureCelsius, y.temperatureCelsius.defaultValue),
          y.temperatureCelsius.min,
          y.temperatureCelsius.max,
        ),
        surfaceAreaPercent: S(
          C(e.surfaceAreaPercent, y.surfaceAreaPercent.defaultValue),
          y.surfaceAreaPercent.min,
          y.surfaceAreaPercent.max,
        ),
        airflowMetersPerSecond: S(
          C(e.airflowMetersPerSecond, y.airflowMetersPerSecond.defaultValue),
          y.airflowMetersPerSecond.min,
          y.airflowMetersPerSecond.max,
        ),
        humidityPercent: S(
          C(e.humidityPercent, y.humidityPercent.defaultValue),
          y.humidityPercent.min,
          y.humidityPercent.max,
        ),
        attraction: T(e.attraction),
      })),
      (D = (e) => (e <= 6 ? `low` : e <= 12 ? `medium` : `high`)),
      (O = (e) => {
        let t = E(e),
          n = w(
            t.temperatureCelsius,
            y.temperatureCelsius.min,
            y.temperatureCelsius.max,
          ),
          r = w(t.surfaceAreaPercent, 0, y.surfaceAreaPercent.max),
          i = w(
            t.airflowMetersPerSecond,
            y.airflowMetersPerSecond.min,
            y.airflowMetersPerSecond.max,
          ),
          a = w(
            t.humidityPercent,
            y.humidityPercent.min,
            y.humidityPercent.max,
          ),
          o = x[t.attraction],
          s = 0.55 + 0.45 * n,
          c = 0.45 + 0.55 * r,
          l = 0.65 + 0.35 * Math.sqrt(i),
          u = 1 - 0.72 * a,
          d = S(s * c * l * u * o, 0, 1),
          f = S(Math.round(3 + d * 15), 2, 18);
        return {
          safeValues: t,
          temperatureRatio: n,
          surfaceAreaRatio: r,
          airflowRatio: i,
          humidityRatio: a,
          attractionFactor: o,
          relativeRate: d,
          escapedParticles: f,
          rateBand: D(f),
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (c(),
      (A = r()),
      t(),
      p(),
      l(),
      h(),
      a(),
      k(),
      (j = i()),
      (M = 384),
      (N = 304),
      (P = 224),
      (F = 192),
      (I = 192),
      (L = 332),
      (R = 300),
      (z = 204),
      (B = 60),
      (V = 18),
      (H = 4),
      (U = Array.from({ length: 32 }, (e, t) => ({
        row: Math.floor(t / 8),
        column: t % 8,
      }))),
      (W = [
        [128, 104],
        [256, 104],
        [160, 112],
        [224, 112],
        [112, 136],
        [272, 136],
        [144, 152],
        [240, 152],
        [176, 128],
        [208, 128],
        [128, 176],
        [256, 176],
        [168, 184],
        [216, 184],
      ]),
      (G = Array.from({ length: V }, (e, t) => ({
        startRatio: ((t * 7) % V) / 17,
        drift: ((t % 5) - 1.5) * 10,
        rise: 70 + (t % 4) * 18,
        phase: ((t * 11) % V) / V,
      }))),
      (K = (e, t) => {
        switch (t) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.rate.low`,
              defaultMessage: `Low`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.rate.medium`,
              defaultMessage: `Medium`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.rate.high`,
              defaultMessage: `High`,
            });
        }
      }),
      (q = (e, t) => {
        switch (t) {
          case `weak`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.attraction.weak`,
              defaultMessage: `Weak`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.attraction.medium`,
              defaultMessage: `Medium`,
            });
          case `strong`:
            return e.formatMessage({
              id: `learningBlock.evaporationRateFactors.attraction.strong`,
              defaultMessage: `Strong`,
            });
        }
      }),
      (J = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = O(e).safeValues,
          a = (e, n) => {
            (0, A.startTransition)(() => {
              t(
                (t) => E({ ...t, [e]: n }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          o = r.formatMessage({
            id: `learningBlock.evaporationRateFactors.control.temperature`,
            defaultMessage: `Temperature`,
          }),
          c = r.formatMessage({
            id: `learningBlock.evaporationRateFactors.control.surfaceArea`,
            defaultMessage: `Exposed area`,
          }),
          l = r.formatMessage({
            id: `learningBlock.evaporationRateFactors.control.airflow`,
            defaultMessage: `Air speed`,
          }),
          u = r.formatMessage({
            id: `learningBlock.evaporationRateFactors.control.humidity`,
            defaultMessage: `Relative humidity`,
          }),
          f = r.formatMessage({
            id: `learningBlock.evaporationRateFactors.control.attraction`,
            defaultMessage: `Particle attraction`,
          });
        return (0, j.jsx)(d, {
          children: (0, j.jsxs)(`div`, {
            className: `grid gap-4`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                  (0, j.jsx)(m, {
                    inputs: [
                      {
                        variable: o,
                        variableFormat: `text`,
                        unit: `°C`,
                        min: y.temperatureCelsius.min,
                        max: y.temperatureCelsius.max,
                        step: y.temperatureCelsius.step,
                        value: i.temperatureCelsius,
                        onChange: (e) => a(`temperatureCelsius`, e),
                      },
                      {
                        variable: c,
                        variableFormat: `text`,
                        unit: `%`,
                        min: y.surfaceAreaPercent.min,
                        max: y.surfaceAreaPercent.max,
                        step: y.surfaceAreaPercent.step,
                        value: i.surfaceAreaPercent,
                        onChange: (e) => a(`surfaceAreaPercent`, e),
                      },
                    ],
                  }),
                  (0, j.jsx)(m, {
                    inputs: [
                      {
                        variable: f,
                        variableFormat: `text`,
                        min: 0,
                        max: b.length - 1,
                        step: 1,
                        value: b.indexOf(i.attraction),
                        options: b.map((e, t) => ({
                          value: t,
                          label: q(r, e),
                        })),
                        ariaLabel: r.formatMessage({
                          id: `learningBlock.evaporationRateFactors.control.attractionAriaLabel`,
                          defaultMessage: `Particle attraction strength`,
                        }),
                        onChange: (e) =>
                          a(
                            `attraction`,
                            b[
                              Math.min(Math.max(Math.round(e), 0), b.length - 1)
                            ],
                          ),
                      },
                    ],
                  }),
                ],
              }),
              (0, j.jsx)(`div`, {
                className: `grid gap-2`,
                children: (0, j.jsx)(m, {
                  inputs: [
                    {
                      variable: l,
                      variableFormat: `text`,
                      unit: `m/s`,
                      min: y.airflowMetersPerSecond.min,
                      max: y.airflowMetersPerSecond.max,
                      step: y.airflowMetersPerSecond.step,
                      value: i.airflowMetersPerSecond,
                      onChange: (e) => a(`airflowMetersPerSecond`, e),
                    },
                    {
                      variable: u,
                      variableFormat: `text`,
                      unit: `%`,
                      min: y.humidityPercent.min,
                      max: y.humidityPercent.max,
                      step: y.humidityPercent.step,
                      value: i.humidityPercent,
                      onChange: (e) => a(`humidityPercent`, e),
                    },
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = O(e),
          i = K(t, r.rateBand);
        return (0, j.jsx)(f, {
          children: (0, j.jsx)(u, {
            children: t.formatMessage(
              {
                id: `learningBlock.evaporationRateFactors.caption`,
                defaultMessage: `{rate} rate: {count} particles escape in 10 s.`,
              },
              { rate: i, count: r.escapedParticles },
            ),
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, A.useDeferredValue)(e),
          a = O(i),
          s = a.safeValues,
          c = t === `thumbnail`,
          l = (0, A.useId)().replace(/:/g, ``),
          u = I * a.surfaceAreaRatio,
          d = F - u / 2,
          f = F + u / 2,
          p = u * 0.08,
          m = (u - p * 2) / 7,
          h = Math.min(H, m * 0.34),
          _ = (B * s.temperatureCelsius) / y.temperatureCelsius.max,
          v = Math.round(a.humidityRatio * 14),
          x = K(r, a.rateBand),
          S = q(r, s.attraction),
          C = 1.6 / Math.max(a.airflowRatio, 2 ** -52),
          w = 3.6 - a.temperatureRatio * 1.2,
          T = 0.16 + b.indexOf(s.attraction) * 0.19,
          E = 0.35 + a.airflowRatio * 0.65,
          D = r.formatMessage(
            {
              id: `learningBlock.evaporationRateFactors.visualizationAriaLabel`,
              defaultMessage: `Particle model of evaporation. Temperature is {temperatureCelsius} degrees Celsius, exposed area is {surfaceAreaPercent} percent of the model maximum, air speed is {airflowMetersPerSecond} meters per second, relative humidity is {humidityPercent} percent, and particle attraction is {attraction}. Relative evaporation is {rate}, with {count} model particles escaping in 10 seconds.`,
            },
            {
              temperatureCelsius: r.formatNumber(s.temperatureCelsius, {
                maximumFractionDigits: 0,
              }),
              surfaceAreaPercent: r.formatNumber(s.surfaceAreaPercent, {
                maximumFractionDigits: 0,
              }),
              airflowMetersPerSecond: r.formatNumber(s.airflowMetersPerSecond, {
                maximumFractionDigits: 2,
              }),
              humidityPercent: r.formatNumber(s.humidityPercent, {
                maximumFractionDigits: 0,
              }),
              attraction: S,
              rate: x,
              count: a.escapedParticles,
            },
          );
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M} ${N}`,
            role: `img`,
            "aria-label": D,
            preserveAspectRatio: `xMidYMid meet`,
            className: c
              ? `h-full max-h-none w-full`
              : `h-auto max-h-[330px] w-full max-w-[430px]`,
            children: [
              (0, j.jsxs)(`defs`, {
                children: [
                  (0, j.jsxs)(`linearGradient`, {
                    id: `${l}-liquid`,
                    x1: `0`,
                    y1: `0`,
                    x2: `0`,
                    y2: `1`,
                    children: [
                      (0, j.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.26,
                      }),
                      (0, j.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.09,
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`linearGradient`, {
                    id: `${l}-heat`,
                    x1: `0`,
                    y1: `1`,
                    x2: `0`,
                    y2: `0`,
                    children: [
                      (0, j.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--blue-400)`,
                      }),
                      (0, j.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--red-400)`,
                      }),
                    ],
                  }),
                ],
              }),
              W.slice(0, v).map(([e, t]) =>
                (0, j.jsx)(
                  `circle`,
                  {
                    "data-ambient-particle": ``,
                    cx: e,
                    cy: t,
                    r: H,
                    fill: `var(--learning-block-color-primary)`,
                    fillOpacity: 0.18 + a.humidityRatio * 0.28,
                  },
                  `humidityPercent-${e}-${t}`,
                ),
              ),
              (0, j.jsxs)(`g`, {
                opacity: 0.72 + a.temperatureRatio * 0.28,
                children: [
                  (0, j.jsx)(`rect`, {
                    x: 56,
                    y: 136,
                    width: 16,
                    height: 72,
                    rx: 8,
                    fill: `url(#${l}-heat)`,
                    fillOpacity: 0.16,
                  }),
                  (0, j.jsx)(`rect`, {
                    "data-thermometer-fill": ``,
                    x: 60,
                    y: z - _,
                    width: 8,
                    height: _,
                    rx: 4,
                    fill: `url(#${l}-heat)`,
                  }),
                  (0, j.jsx)(`circle`, {
                    cx: 64,
                    cy: 208,
                    r: 12,
                    fill: `url(#${l}-heat)`,
                  }),
                ],
              }),
              a.airflowRatio > 0
                ? (0, j.jsx)(`g`, {
                    children: [152, 176, 200].map((e, t) =>
                      (0, j.jsx)(
                        g,
                        {
                          "data-airflow-stroke": ``,
                          from: { x: R, y: e },
                          to: { x: R - a.airflowRatio * (84 + t * 8), y: e },
                          variant: `guideDashed`,
                          color: `var(--learning-block-color-companion)`,
                          opacity: 0.22 + a.airflowRatio * 0.48,
                          strokeWidth: 1.2 + a.airflowRatio,
                          dashArray: `6 7`,
                        },
                        e,
                      ),
                    ),
                  })
                : null,
              (0, j.jsxs)(`g`, {
                opacity: E,
                children: [
                  (0, j.jsxs)(`g`, {
                    transform: `translate(${L} 176)`,
                    children: [
                      (0, j.jsx)(`path`, {
                        d: `M 0 -3 C 4 -24, 19 -21, 16 -8 C 13 0, 6 4, 0 3 Z`,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: 0.55,
                      }),
                      (0, j.jsx)(`path`, {
                        d: `M 3 0 C 24 4, 21 19, 8 16 C 0 13, -4 6, -3 0 Z`,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: 0.55,
                      }),
                      (0, j.jsx)(`path`, {
                        d: `M 0 3 C -4 24, -19 21, -16 8 C -13 0, -6 -4, 0 -3 Z`,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: 0.55,
                      }),
                      (0, j.jsx)(`path`, {
                        d: `M -3 0 C -24 -4, -21 -19, -8 -16 C 0 -13, 4 -6, 3 0 Z`,
                        fill: `var(--learning-block-color-companion)`,
                        fillOpacity: 0.55,
                      }),
                      a.airflowRatio > 0
                        ? (0, j.jsx)(o, {
                            attributeName: `transform`,
                            type: `rotate`,
                            from: `0`,
                            to: `-360`,
                            dur: `${C}s`,
                            repeatCount: `indefinite`,
                          })
                        : null,
                    ],
                  }),
                  (0, j.jsx)(`circle`, {
                    cx: L,
                    cy: 176,
                    r: 4,
                    fill: `var(--learning-block-color-companion)`,
                  }),
                  (0, j.jsx)(g, {
                    from: { x: L, y: 200 },
                    to: { x: L, y: 224 },
                    color: `var(--learning-block-color-companion)`,
                    strokeWidth: 2,
                  }),
                  (0, j.jsx)(g, {
                    from: { x: 316, y: 224 },
                    to: { x: 348, y: 224 },
                    color: `var(--learning-block-color-companion)`,
                    strokeWidth: 2,
                  }),
                ],
              }),
              (0, j.jsx)(`path`, {
                d: `M ${d} 220 L ${d + 8} 287 Q ${F} 301 ${f - 8} 287 L ${f} 220`,
                fill: `url(#${l}-liquid)`,
              }),
              (0, j.jsx)(`ellipse`, {
                "data-liquid-surface": ``,
                cx: F,
                cy: P,
                rx: u / 2,
                ry: 8,
                fill: `var(--learning-block-color-primary)`,
                fillOpacity: 0.36,
              }),
              U.map(({ row: e, column: t }, n) => {
                let r = d + p + t * m,
                  i = 240 + e * 12;
                return (0, j.jsxs)(
                  `g`,
                  {
                    children: [
                      t < 7
                        ? (0, j.jsx)(g, {
                            from: { x: r, y: i },
                            to: { x: r + m, y: i },
                            variant: `guideDashed`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: 1,
                            opacity: T,
                            dashArray: `2 3`,
                          })
                        : null,
                      (0, j.jsx)(`circle`, {
                        "data-liquid-particle": ``,
                        cx: r,
                        cy: i,
                        r: h,
                        fill: `var(--learning-block-color-primary)`,
                        fillOpacity: 0.68,
                      }),
                    ],
                  },
                  `liquid-${n}`,
                );
              }),
              G.slice(0, a.escapedParticles).map(
                ({ startRatio: e, drift: t, rise: n, phase: r }, i) => {
                  let s = d + 12 + e * (u - 24),
                    c = Math.min(
                      s + t + a.airflowRatio * (24 + (i % 3) * 8),
                      R,
                    ),
                    l = P - n,
                    f = s + (c - s) * r,
                    p = 219 + (l - P + 5) * r;
                  return (0, j.jsxs)(
                    `circle`,
                    {
                      "data-escaping-particle": ``,
                      cx: f,
                      cy: p,
                      r: H,
                      fill: `var(--learning-block-color-primary)`,
                      fillOpacity: 0.78,
                      children: [
                        (0, j.jsx)(o, {
                          attributeName: `cx`,
                          values: `${s};${c}`,
                          dur: `${w}s`,
                          begin: `-${(r * w).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                        (0, j.jsx)(o, {
                          attributeName: `cy`,
                          values: `219;${l}`,
                          dur: `${w}s`,
                          begin: `-${(r * w).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                        (0, j.jsx)(o, {
                          attributeName: `opacity`,
                          values: `0.25;1;0.2`,
                          dur: `${w}s`,
                          begin: `-${(r * w).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                      ],
                    },
                    `escape-${i}`,
                  );
                },
              ),
            ],
          }),
        });
      }));
  }))();
}
Z();
export {
  Y as EvaporationRateFactorsCaption,
  J as EvaporationRateFactorsControls,
  X as EvaporationRateFactorsVisualization,
};
//# sourceMappingURL=visualization-5e69dc4d51fc.js.map
