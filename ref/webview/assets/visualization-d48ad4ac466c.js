import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, o as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as ee, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  o as y,
  u as b,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as te, r as ne, t as re } from "./button-a9047f567576.js";
import { n as ie, t as x } from "./learning-block-image-icon-22e99e57012f.js";
import { n as S, t as C } from "./type-cb7946b61519.js";
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-heat-flame-v1@3x-fccdedb68192.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-steel-bomb-v1@2x-9efd8403ad9a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (T(),
      D(),
      (O = {
        steelBomb: { colorMode: `semantic`, source: E },
        heatFlame: { colorMode: `semantic`, source: w },
      }));
  }))();
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    (C(),
      (A = 22),
      (j = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, n));
      }),
      (M = (e) => ({
        sample_mass_g: j(e.sample_mass_g, S.parameters.sample_mass_g),
        combustion_energy_kj_per_g: j(
          e.combustion_energy_kj_per_g,
          S.parameters.combustion_energy_kj_per_g,
        ),
        calorimeter_heat_capacity_kj_per_k: j(
          e.calorimeter_heat_capacity_kj_per_k,
          S.parameters.calorimeter_heat_capacity_kj_per_k,
        ),
        ignited: typeof e.ignited != `boolean` || e.ignited,
      })),
      (N = (e) => {
        let t = M(e);
        return { ...t, ignited: !t.ignited };
      }),
      (P = (e) => {
        let t = M(e),
          n = t.sample_mass_g * t.combustion_energy_kj_per_g,
          r = n / t.calorimeter_heat_capacity_kj_per_k;
        return {
          ...t,
          initialTemperatureC: A,
          releasedEnergyKj: n,
          deltaTK: r,
          finalTemperatureC: A + r,
          qCalKj: n,
          qRxnKj: -n,
        };
      }));
  }))();
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = `_visualization_6t1b4_1`), (L = { visualization: I }));
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      r(),
      ne(),
      c(),
      h(),
      f(),
      b(),
      ie(),
      ee(),
      k(),
      F(),
      C(),
      R(),
      (z = a()),
      (B = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (V = 0.65),
      (H = 14),
      (U = 408),
      (W = 210),
      (G = (e, t, n = 2) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (K = (e, t = 2) => Number(e.toFixed(t))),
      (q = (e, t, n) => {
        let r = K(e) * K(t),
          i = K(n);
        return Math.abs(r - i) < 0.005 ? `=` : `\\approx`;
      }),
      (J = ({
        children: e,
        className: t,
        strong: n = !1,
        tone: r = `primary`,
        style: i,
      }) =>
        (0, z.jsx)(y, {
          "aria-hidden": !0,
          bodyHeight: 20,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 ${t ?? ``}`,
          contentClassName: `text-xs ${n ? `font-semibold` : ``}`,
          contentStyle: {
            color:
              r === `accent`
                ? `var(--learning-block-accent)`
                : r === `secondary`
                  ? `var(--text-secondary)`
                  : `var(--text-primary)`,
          },
          fill: B,
          paddingX: 5,
          style: i,
          ...v,
          children: e,
        })),
      (Y = ({ ariaLabel: e, ignited: t, massFraction: n, riseHeight: r }) => {
        let i = 8 + n * 16,
          a = Math.min(24, Math.max(1, r * 0.2));
        return (0, z.jsx)(`div`, {
          role: `img`,
          "aria-label": e,
          className: `flex h-full w-full items-center justify-center`,
          children: (0, z.jsxs)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 120 84`,
            className: `h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, z.jsx)(`rect`, {
                x: `7`,
                y: `8`,
                width: `106`,
                height: `68`,
                rx: `14`,
                fill: B,
                stroke: `var(--border-heavy)`,
                strokeWidth: `3`,
              }),
              (0, z.jsx)(`rect`, {
                x: `14`,
                y: `16`,
                width: `92`,
                height: `52`,
                rx: `10`,
                fill: `var(--learning-block-accent-surface)`,
              }),
              (0, z.jsx)(`rect`, {
                x: `42`,
                y: `22`,
                width: `42`,
                height: `40`,
                rx: `13`,
                fill: B,
                stroke: `var(--text-secondary)`,
                strokeWidth: `3`,
              }),
              (0, z.jsx)(`path`, {
                d: `M55 17 L49 32 L57 49 M70 17 L77 32 L68 49`,
                fill: `none`,
                stroke: `var(--learning-block-color-secondary)`,
                strokeWidth: `1.6`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `63`,
                cy: `56`,
                rx: `16`,
                ry: `3.5`,
                fill: `var(--text-tertiary)`,
                opacity: `0.7`,
              }),
              (0, z.jsx)(`rect`, {
                x: 63 - i / 2,
                y: `51`,
                width: i,
                height: `5`,
                rx: `2.5`,
                fill: t
                  ? `var(--learning-block-color-orange)`
                  : `var(--learning-block-color-primary)`,
              }),
              t
                ? (0, z.jsxs)(z.Fragment, {
                    children: [
                      (0, z.jsx)(`path`, {
                        d: `M63 48 C57 44 60 40 63 36 C65 40 69 41 68 45 C68 48 66 50 63 51 C60 50 58 48 58 46 C60 48 61 48 63 48 Z`,
                        fill: `var(--learning-block-color-orange)`,
                      }),
                      (0, z.jsx)(_, {
                        from: { x: 41, y: 44 },
                        to: { x: 23, y: 44 },
                        variant: `roundedArrowAccent`,
                        strokeWidth: 2.5,
                        arrowHeadLength: 5,
                        arrowHeadHalfWidth: 4,
                      }),
                      (0, z.jsx)(_, {
                        from: { x: 85, y: 44 },
                        to: { x: 99, y: 44 },
                        variant: `roundedArrowAccent`,
                        strokeWidth: 2.5,
                        arrowHeadLength: 5,
                        arrowHeadHalfWidth: 4,
                      }),
                    ],
                  })
                : null,
              (0, z.jsx)(_, {
                from: { x: 99, y: 19 },
                to: { x: 99, y: 62 },
                variant: `solidNeutral`,
                color: `var(--border-heavy)`,
                strokeWidth: 6,
              }),
              (0, z.jsx)(_, {
                from: { x: 99, y: t ? 57 - a : 57 },
                to: { x: 99, y: 63 },
                variant: `solidAccent`,
                color: `var(--learning-block-color-orange)`,
                strokeWidth: 3,
              }),
              (0, z.jsx)(`circle`, {
                cx: `99`,
                cy: `65`,
                r: `5`,
                fill: `var(--learning-block-color-orange)`,
              }),
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = P(e),
          o = t === `thumbnail`,
          s =
            (a.sample_mass_g - S.parameters.sample_mass_g.min) /
            (S.parameters.sample_mass_g.max - S.parameters.sample_mass_g.min),
          c = 18 + s * 38,
          l = 7 + s * 10,
          u = Math.max(11, a.releasedEnergyKj * V),
          d = Math.min(8, u * 0.45),
          f = Math.min(6, u * 0.35),
          m = a.deltaTK * H,
          h = r.formatMessage(
            {
              id: `learningBlock.bombCalorimetry.visualAria`,
              defaultMessage: `A sealed constant-volume steel bomb contains {massCount, plural, one {{mass} gram} other {{mass} grams}} of sample and oxygen. It is surrounded by an insulated, stirred water bath with an immersed thermometer. {outcome}`,
            },
            {
              mass: G(r, a.sample_mass_g),
              massCount: p(a.sample_mass_g, { maximumFractionDigits: 2 }),
              outcome: a.ignited
                ? r.formatMessage(
                    {
                      id: `learningBlock.bombCalorimetry.visualAfterAria`,
                      defaultMessage: `Combustion releases {energyCount, plural, one {{energy} kilojoule} other {{energy} kilojoules}} to the calorimeter, raising its temperature from {initialCount, plural, one {{initial} degree Celsius} other {{initial} degrees Celsius}} to {finalCount, plural, one {{final} degree Celsius} other {{final} degrees Celsius}}, a rise of {riseCount, plural, one {{rise} kelvin} other {{rise} kelvin}}. The reaction heat is negative and equals the change in internal energy.`,
                    },
                    {
                      energyCount: p(a.releasedEnergyKj, {
                        maximumFractionDigits: 2,
                      }),
                      initialCount: p(a.initialTemperatureC, {
                        maximumFractionDigits: 2,
                      }),
                      riseCount: p(a.deltaTK, { maximumFractionDigits: 2 }),
                      energy: G(r, a.releasedEnergyKj),
                      initial: G(r, a.initialTemperatureC),
                      final: G(r, a.finalTemperatureC),
                      finalCount: p(a.finalTemperatureC, {
                        maximumFractionDigits: 2,
                      }),
                      rise: G(r, a.deltaTK),
                    },
                  )
                : r.formatMessage(
                    {
                      id: `learningBlock.bombCalorimetry.visualBeforeAria`,
                      defaultMessage: `The sample is ready to ignite and the thermometer reads {initialCount, plural, one {{initial} degree Celsius} other {{initial} degrees Celsius}}.`,
                    },
                    {
                      initial: G(r, a.initialTemperatureC),
                      initialCount: a.initialTemperatureC,
                    },
                  ),
            },
          );
        if (o)
          return (0, z.jsx)(Y, {
            ariaLabel: h,
            ignited: a.ignited,
            massFraction: s,
            riseHeight: m,
          });
        let g = `motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out motion-reduce:transition-none`;
        return (0, z.jsx)(`div`, {
          role: `img`,
          "aria-label": h,
          "data-learning-block-wide-width": `full`,
          className: `${L.visualization} text-token-text-primary flex w-full items-center justify-center px-4 pb-4 sm:px-6 sm:pb-3`,
          children: (0, z.jsxs)(`div`, {
            className: `relative aspect-[115/63] max-h-full w-full max-w-[500px]`,
            children: [
              (0, z.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `30 16 460 252`,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, z.jsx)(`rect`, {
                    x: `42`,
                    y: `36`,
                    width: `436`,
                    height: `222`,
                    rx: `28`,
                    fill: B,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `5`,
                  }),
                  (0, z.jsx)(`rect`, {
                    x: `58`,
                    y: `52`,
                    width: `404`,
                    height: `190`,
                    rx: `19`,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: `1.5`,
                    opacity: `0.95`,
                  }),
                  (0, z.jsx)(_, {
                    from: { x: 67, y: 79 },
                    to: { x: 453, y: 79 },
                    variant: `guideDashed`,
                    color: `var(--learning-block-color-secondary)`,
                    opacity: 0.75,
                  }),
                  (0, z.jsx)(_, {
                    from: { x: 113, y: 57 },
                    to: { x: 113, y: 211 },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 3,
                  }),
                  (0, z.jsx)(_, {
                    from: { x: 99, y: 211 },
                    to: { x: 127, y: 211 },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 3,
                  }),
                  (0, z.jsx)(`path`, {
                    d: `M98 219 C108 227 118 227 128 219`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: `2.2`,
                  }),
                  (0, z.jsx)(x, {
                    asset: O.steelBomb,
                    height: 210,
                    width: 176,
                    x: 182,
                    y: 42,
                  }),
                  (0, z.jsx)(`rect`, {
                    x: 270 - c / 2,
                    y: 216 - l,
                    width: c,
                    height: l,
                    rx: `4`,
                    fill: a.ignited
                      ? `var(--learning-block-color-orange)`
                      : `var(--learning-block-color-primary)`,
                    className: `motion-safe:transition-[width,height,x,y,fill] motion-safe:duration-300 motion-reduce:transition-none`,
                  }),
                  (0, z.jsx)(`g`, {
                    className: g,
                    style: {
                      opacity: +!!a.ignited,
                      transform: a.ignited ? `scale(1)` : `scale(0.15)`,
                      transformBox: `fill-box`,
                      transformOrigin: `center bottom`,
                    },
                    children: (0, z.jsx)(x, {
                      asset: O.heatFlame,
                      height: 48,
                      width: 34,
                      x: 253,
                      y: 159,
                    }),
                  }),
                  (0, z.jsx)(`g`, {
                    className: g,
                    style: {
                      opacity: +!!a.ignited,
                      transform: a.ignited ? `scaleX(1)` : `scaleX(0)`,
                      transformBox: `fill-box`,
                      transformOrigin: `right center`,
                    },
                    children: (0, z.jsx)(_, {
                      from: { x: 194, y: 174 },
                      to: { x: 194 - u, y: 174 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 3.5,
                      arrowHeadLength: d,
                      arrowHeadHalfWidth: f,
                    }),
                  }),
                  (0, z.jsx)(`g`, {
                    className: g,
                    style: {
                      opacity: +!!a.ignited,
                      transform: a.ignited ? `scaleX(1)` : `scaleX(0)`,
                      transformBox: `fill-box`,
                      transformOrigin: `left center`,
                    },
                    children: (0, z.jsx)(_, {
                      from: { x: 346, y: 174 },
                      to: { x: 346 + u, y: 174 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 3.5,
                      arrowHeadLength: d,
                      arrowHeadHalfWidth: f,
                    }),
                  }),
                  (0, z.jsx)(_, {
                    from: { x: U, y: 57 },
                    to: { x: U, y: 222 },
                    variant: `solidNeutral`,
                    color: `var(--border-heavy)`,
                    strokeWidth: 13,
                  }),
                  (0, z.jsx)(_, {
                    from: { x: U, y: W },
                    to: { x: U, y: 222 },
                    variant: `solidAccent`,
                    color: `var(--learning-block-color-orange)`,
                    strokeWidth: 7,
                  }),
                  (0, z.jsx)(`g`, {
                    className: g,
                    style: {
                      opacity: +!!a.ignited,
                      transform: a.ignited ? `scaleY(1)` : `scaleY(0)`,
                      transformBox: `fill-box`,
                      transformOrigin: `center bottom`,
                    },
                    children: (0, z.jsx)(_, {
                      from: { x: U, y: W - m },
                      to: { x: U, y: W },
                      variant: `solidAccent`,
                      color: `var(--learning-block-color-orange)`,
                      strokeWidth: 7,
                    }),
                  }),
                  (0, z.jsx)(`circle`, {
                    cx: U,
                    cy: `231`,
                    r: `13`,
                    fill: `var(--border-heavy)`,
                  }),
                  (0, z.jsx)(`circle`, {
                    cx: U,
                    cy: `231`,
                    r: `9`,
                    fill: `var(--learning-block-color-orange)`,
                  }),
                  (0, z.jsx)(_, {
                    from: { x: 386, y: W },
                    to: { x: 429, y: W },
                    variant: `guideDashed`,
                    color: `var(--text-secondary)`,
                    opacity: 0.85,
                  }),
                  a.ignited
                    ? (0, z.jsx)(_, {
                        from: { x: 437, y: W - m },
                        to: { x: 437, y: W },
                        variant: `cappedNeutral`,
                        color: `var(--learning-block-accent)`,
                        strokeWidth: 2,
                        capLength: 8,
                      })
                    : null,
                ],
              }),
              (0, z.jsx)(J, {
                strong: !0,
                style: { left: `50%`, top: `3%` },
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.surroundingsLabel`,
                  defaultMessage: `insulated bath + bomb`,
                }),
              }),
              (0, z.jsx)(J, {
                tone: `secondary`,
                className: `max-sm:hidden`,
                style: { left: `50%`, top: `17%` },
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.instrumentsLabel`,
                  defaultMessage: `stirrer · ignition leads · thermometer`,
                }),
              }),
              (0, z.jsx)(J, {
                tone: `secondary`,
                className: `sm:hidden`,
                style: { left: `50%`, top: `17%` },
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.instrumentsMobileLabel`,
                  defaultMessage: `stirrer · thermometer`,
                }),
              }),
              (0, z.jsx)(J, {
                strong: !0,
                style: { left: `51.5%`, top: `46%` },
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.bombLabel`,
                  defaultMessage: `steel bomb · O₂ · fixed V`,
                }),
              }),
              (0, z.jsx)(J, {
                strong: !0,
                tone: a.ignited ? `accent` : `primary`,
                style: { left: `51.5%`, top: `81%` },
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.sampleLabel`,
                  defaultMessage: `sample · {mass} g`,
                  values: { mass: G(r, a.sample_mass_g) },
                }),
              }),
              a.ignited
                ? (0, z.jsx)(J, {
                    strong: !0,
                    tone: `accent`,
                    className: `max-sm:hidden`,
                    style: { left: `24%`, top: `52%` },
                    children: (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.heatLabel`,
                      defaultMessage: `heat out`,
                    }),
                  })
                : null,
              (0, z.jsx)(J, {
                strong: !0,
                tone: a.ignited ? `accent` : `secondary`,
                style: { left: `50%`, top: `97%` },
                children: a.ignited
                  ? (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.temperatureAfterLabel`,
                      defaultMessage: `{initial} → {final}°C · ΔT +{rise} K`,
                      values: {
                        initial: G(r, a.initialTemperatureC),
                        final: G(r, a.finalTemperatureC),
                        rise: G(r, a.deltaTK),
                      },
                    })
                  : (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.temperatureBeforeLabel`,
                      defaultMessage: `initial {initial}°C · ready to ignite`,
                      values: { initial: G(r, a.initialTemperatureC) },
                    }),
              }),
            ],
          }),
        });
      }),
      (Z = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          s = P(e);
        return (0, z.jsxs)(u, {
          screenReaderContent: (0, z.jsx)(n, {
            id: `learningBlock.bombCalorimetry.controlsDescription`,
            defaultMessage: `Change the mass of the same combustible sample, then ignite or reset it to compare heat released and the calorimeter temperature rise.`,
          }),
          children: [
            (0, z.jsx)(g, {
              inputs: [
                {
                  min: S.parameters.sample_mass_g.min,
                  max: S.parameters.sample_mass_g.max,
                  step: 0.05,
                  value: s.sample_mass_g,
                  variable: a.formatMessage({
                    id: `learningBlock.bombCalorimetry.massControl`,
                    defaultMessage: `Sample mass`,
                  }),
                  unit: `g`,
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.bombCalorimetry.massControlAria`,
                    defaultMessage: `Combustible sample mass`,
                  }),
                  ariaValueText: s.ignited
                    ? a.formatMessage(
                        {
                          id: `learningBlock.bombCalorimetry.massValueAfterAria`,
                          defaultMessage: `{massCount, plural, one {{mass} gram} other {{mass} grams}}, released {energyCount, plural, one {{energy} kilojoule} other {{energy} kilojoules}} and raised the calorimeter by {riseCount, plural, one {{rise} kelvin} other {{rise} kelvin}}`,
                        },
                        {
                          energyCount: p(s.releasedEnergyKj, {
                            maximumFractionDigits: 2,
                          }),
                          riseCount: p(s.deltaTK, { maximumFractionDigits: 2 }),
                          mass: G(a, s.sample_mass_g),
                          massCount: p(s.sample_mass_g, {
                            maximumFractionDigits: 2,
                          }),
                          energy: G(a, s.releasedEnergyKj),
                          rise: G(a, s.deltaTK),
                        },
                      )
                    : a.formatMessage(
                        {
                          id: `learningBlock.bombCalorimetry.massValueBeforeAria`,
                          defaultMessage: `{massCount, plural, one {{mass} gram} other {{mass} grams}}, ready to release {energyCount, plural, one {{energy} kilojoule} other {{energy} kilojoules}} with an expected rise of {riseCount, plural, one {{rise} kelvin} other {{rise} kelvin}}`,
                        },
                        {
                          energyCount: p(s.releasedEnergyKj, {
                            maximumFractionDigits: 2,
                          }),
                          riseCount: p(s.deltaTK, { maximumFractionDigits: 2 }),
                          mass: G(a, s.sample_mass_g),
                          massCount: p(s.sample_mass_g, {
                            maximumFractionDigits: 2,
                          }),
                          energy: G(a, s.releasedEnergyKj),
                          rise: G(a, s.deltaTK),
                        },
                      ),
                  onChange: (e) =>
                    r(
                      (t) => M({ ...t, sample_mass_g: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, z.jsx)(te, {
              children: (0, z.jsx)(re, {
                "aria-label": a.formatMessage(
                  s.ignited
                    ? t({
                        id: `learningBlock.bombCalorimetry.resetActionAria`,
                        defaultMessage: `Reset the combustion sample`,
                      })
                    : t({
                        id: `learningBlock.bombCalorimetry.igniteActionAria`,
                        defaultMessage: `Ignite the combustion sample`,
                      }),
                ),
                onClick: () =>
                  r((e) => N(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: s.ignited
                  ? (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.resetButton`,
                      defaultMessage: `Reset sample`,
                    })
                  : (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.igniteButton`,
                      defaultMessage: `Ignite sample`,
                    }),
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = P(e),
          a = q(r.calorimeter_heat_capacity_kj_per_k, r.deltaTK, r.qCalKj);
        return (0, z.jsx)(d, {
          reserveLines: 2,
          children: r.ignited
            ? (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(l, {
                    format: `katex`,
                    children: String.raw`q_{\mathrm{cal}}=(${G(t, r.calorimeter_heat_capacity_kj_per_k)}\,\mathrm{kJ\,K^{-1}})(${G(t, r.deltaTK)}\,\mathrm{K})${a}+${G(t, r.qCalKj)}\,\mathrm{kJ}`,
                  }),
                  (0, z.jsx)(l, {
                    children: (0, z.jsx)(n, {
                      id: `learningBlock.bombCalorimetry.resultCaption`,
                      defaultMessage: `Reaction: ΔU = {rxn} kJ · {perGram} kJ/g released`,
                      values: {
                        rxn: G(t, r.qRxnKj),
                        perGram: G(t, r.combustion_energy_kj_per_g),
                      },
                    }),
                  }),
                ],
              })
            : (0, z.jsx)(l, {
                children: (0, z.jsx)(n, {
                  id: `learningBlock.bombCalorimetry.beforeCaption`,
                  defaultMessage: `{mass} g ready · {energy} kJ to release · initial {initial}°C`,
                  values: {
                    mass: G(t, r.sample_mass_g),
                    energy: G(t, r.releasedEnergyKj),
                    initial: G(t, r.initialTemperatureC),
                  },
                }),
              }),
        });
      }));
  }))();
}
$();
export {
  Q as BombCalorimetryCaption,
  Z as BombCalorimetryControls,
  X as BombCalorimetryVisualization,
};
//# sourceMappingURL=visualization-d48ad4ac466c.js.map
