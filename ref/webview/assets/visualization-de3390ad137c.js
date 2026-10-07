import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as g } from "./type-9f5bb286483b.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (g(),
      ({
        carbonDioxidePartialPressureMmHg: _,
        ph: v,
        oxygenPartialPressureMmHg: y,
        temperatureCelsius: b,
      } = h.parameters),
      (x = {
        oxygenPartialPressureMmHg: {
          min: y.min,
          max: y.max,
          step: 1,
          defaultValue: y.defaultValue,
        },
        ph: {
          min: v.min,
          max: v.max,
          step: 0.05,
          defaultValue: v.defaultValue,
        },
        carbonDioxidePartialPressureMmHg: {
          min: _.min,
          max: _.max,
          step: 1,
          defaultValue: _.defaultValue,
        },
        temperatureCelsius: {
          min: b.min,
          max: b.max,
          step: 0.5,
          defaultValue: b.defaultValue,
        },
      }),
      (S = {
        oxygenPartialPressureMmHg: x.oxygenPartialPressureMmHg.defaultValue,
        ph: x.ph.defaultValue,
        carbonDioxidePartialPressureMmHg:
          x.carbonDioxidePartialPressureMmHg.defaultValue,
        temperatureCelsius: x.temperatureCelsius.defaultValue,
      }),
      (C = 26.6),
      (w = 2.7),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e, t) =>
        Number.isFinite(e) ? T(e, t.min, t.max) : t.defaultValue),
      (D = (e) => ({
        oxygenPartialPressureMmHg: E(
          e.oxygenPartialPressureMmHg,
          x.oxygenPartialPressureMmHg,
        ),
        ph: E(e.ph, x.ph),
        carbonDioxidePartialPressureMmHg: E(
          e.carbonDioxidePartialPressureMmHg,
          x.carbonDioxidePartialPressureMmHg,
        ),
        temperatureCelsius: E(e.temperatureCelsius, x.temperatureCelsius),
      })),
      (O = (e) => {
        let t = D({ ...S, ...e }),
          n =
            1.25 * (7.4 - t.ph) +
            0.012 * (t.carbonDioxidePartialPressureMmHg - 40) +
            0.035 * (t.temperatureCelsius - 37);
        return T(C * Math.exp(n), 15, 48);
      }),
      (k = (e, t = C) => {
        let n = T(Number.isFinite(e) ? e : 0, 0, 120),
          r = T(Number.isFinite(t) ? t : C, 15, 48);
        if (n === 0) return 0;
        let i = n ** +w;
        return i / (r ** +w + i);
      }),
      (A = (e) => (e > 27.35 ? `right` : e < 25.85 ? `left` : `normal`)),
      (j = (e) => {
        let t = D(e),
          n = O(t),
          r = k(t.oxygenPartialPressureMmHg, n),
          i = k(40, n),
          a = k(100, n);
        return {
          safeValues: t,
          p50: n,
          shift: A(n),
          selectedSaturation: r,
          tissueSaturation: i,
          lungSaturation: a,
          oxygenUnloadedFraction: Math.max(0, a - i),
        };
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, ee;
function te() {
  return (te = e(() => {
    (o(),
      (N = r()),
      t(),
      s(),
      d(),
      p(),
      M(),
      (P = i()),
      (F = { width: 400, height: 320 }),
      (I = 288),
      (L = { left: 56, top: 80, width: 320, height: 176 }),
      (R = `var(--text-secondary)`),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-secondary)`),
      (V = z),
      (H = B),
      (U = `color-mix(in srgb, var(--learning-block-color-primary) 30%, var(--learning-block-visualization-surface))`),
      (W = `color-mix(in srgb, var(--learning-block-color-primary) 45%, var(--learning-block-visualization-surface))`),
      (G = (e, t) =>
        t
          ? t.formatNumber(e, { style: `percent`, maximumFractionDigits: 0 })
          : `${Math.round(e * 100)}%`),
      (K = (e) => L.left + (e / 120) * L.width),
      (q = (e) => L.top + L.height * (1 - e)),
      (J = (e, t = 2) =>
        Array.from({ length: 120 / t + 1 }, (e, n) => n * t).map((t) => ({
          x: K(t),
          y: q(k(t, e)),
        }))),
      (Y = ({ color: e, dashArray: t, points: n, strokeWidth: r }) =>
        (0, P.jsx)(`g`, {
          children: n.slice(1).map((i, a) =>
            (0, P.jsx)(
              m,
              {
                from: n[a],
                to: i,
                variant: t ? `guideDashed` : `solidAccent`,
                color: e,
                dashArray: t,
                opacity: t ? 1 : void 0,
                strokeWidth: r,
              },
              `${i.x}-${i.y}`,
            ),
          ),
        })),
      (X = (e, t) => {
        switch (t) {
          case `right`:
            return e.formatMessage({
              id: `learningBlock.hemoglobinCurve.shift.right`,
              defaultMessage: `Right shift · releases O₂ more easily`,
            });
          case `left`:
            return e.formatMessage({
              id: `learningBlock.hemoglobinCurve.shift.left`,
              defaultMessage: `Left shift · holds O₂ more tightly`,
            });
          case `normal`:
            return e.formatMessage({
              id: `learningBlock.hemoglobinCurve.shift.normal`,
              defaultMessage: `Standard curve`,
            });
        }
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = j(e),
          i = t.formatMessage(
            {
              id: `learningBlock.hemoglobinCurve.caption.state`,
              defaultMessage: `At {pressure} {pressureUnit} {oxygenSymbol}, saturation is {saturation}.`,
            },
            {
              oxygenSymbol: `O₂`,
              pressure: t.formatNumber(r.safeValues.oxygenPartialPressureMmHg, {
                maximumFractionDigits: 0,
              }),
              pressureUnit: `mmHg`,
              saturation: G(r.selectedSaturation, t),
            },
          );
        return (0, P.jsx)(u, { children: (0, P.jsx)(c, { children: i }) });
      }),
      (Q = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = j(e),
          o = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.temperature`,
            defaultMessage: `Temperature`,
          }),
          s = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.oxygenPressure`,
            defaultMessage: `O₂ pressure`,
          }),
          c = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.carbonDioxidePressure`,
            defaultMessage: `CO₂ pressure`,
          }),
          u = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.ph`,
            defaultMessage: `Blood pH`,
          }),
          d = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.pco2`,
            defaultMessage: `Carbon dioxide partial pressure`,
          }),
          p = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.control.temperatureAriaLabel`,
            defaultMessage: `Blood temperature`,
          }),
          m = (e) => {
            (0, N.startTransition)(() => {
              t(
                (t) => D({ ...t, ...e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, P.jsx)(l, {
          children: (0, P.jsx)(f, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                unit: `mmHg`,
                ...x.oxygenPartialPressureMmHg,
                value: i.safeValues.oxygenPartialPressureMmHg,
                onChange: (e) => m({ oxygenPartialPressureMmHg: e }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.hemoglobinCurve.control.po2`,
                  defaultMessage: `Oxygen partial pressure`,
                }),
              },
              {
                variable: `pH`,
                variableFormat: `text`,
                ...x.ph,
                value: i.safeValues.ph,
                onChange: (e) => m({ ph: e }),
                ariaLabel: u,
              },
              {
                variable: c,
                variableFormat: `text`,
                unit: `mmHg`,
                ...x.carbonDioxidePartialPressureMmHg,
                value: i.safeValues.carbonDioxidePartialPressureMmHg,
                onChange: (e) => m({ carbonDioxidePartialPressureMmHg: e }),
                ariaLabel: d,
              },
              {
                variable: o,
                variableFormat: `text`,
                unit: `°C`,
                ...x.temperatureCelsius,
                value: i.safeValues.temperatureCelsius,
                onChange: (e) => m({ temperatureCelsius: e }),
                ariaLabel: p,
              },
            ],
          }),
        });
      }),
      ($ = ({
        className: e,
        color: t,
        height: n,
        text: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, P.jsx)(`foreignObject`, {
          x: a,
          y: o,
          width: i,
          height: n,
          children: (0, P.jsx)(`div`, {
            "data-i18n-text-block": !0,
            className: e,
            style: {
              alignItems: `center`,
              color: t,
              display: `flex`,
              height: `100%`,
              justifyContent: `center`,
              overflow: `visible`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: r,
          }),
        })),
      (ee = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, N.useDeferredValue)(e),
          a = j(i),
          o = t === `thumbnail`,
          s = J(a.p50),
          c = J(C, 5),
          l = K(a.safeValues.oxygenPartialPressureMmHg),
          u = q(a.selectedSaturation),
          d = l < L.left + 32,
          f = l > L.left + L.width - 32,
          p = d ? l + 8 : f ? l - 8 : l,
          h = d ? `start` : f ? `end` : `middle`,
          g = u < L.top + 20 ? u + 17 : u - 10,
          _ = X(r, a.shift),
          v = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.zone.bodyTissues`,
            defaultMessage: `Tissue range`,
          }),
          y = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.zone.lungs`,
            defaultMessage: `Lung range`,
          }),
          b = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.axis.oxygenPressure`,
            defaultMessage: `O₂ pressure (mmHg)`,
          }),
          x = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.axis.oxygenSaturation`,
            defaultMessage: `O₂ saturation (%)`,
          }),
          S = r.formatMessage({
            id: `learningBlock.hemoglobinCurve.standardCurveLegend`,
            defaultMessage: `Dashed line: standard curve`,
          }),
          w = r.formatMessage(
            {
              id: `learningBlock.hemoglobinCurve.compactVisualizationDescription`,
              defaultMessage: `Hemoglobin oxygen dissociation curve. At an oxygen pressure of {pressure} {pressureUnit}, saturation is {selected}. The curve is {shift}.`,
            },
            {
              pressure: r.formatNumber(a.safeValues.oxygenPartialPressureMmHg, {
                maximumFractionDigits: 0,
              }),
              pressureUnit: `mmHg`,
              selected: G(a.selectedSaturation, r),
              shift: _,
            },
          );
        return (0, P.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, P.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${F.width} ${o ? I : F.height}`,
            role: `img`,
            "aria-label": w,
            className: o
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[320px] max-w-[480px]`,
            children: [
              o
                ? null
                : (0, P.jsx)($, {
                    x: L.left,
                    y: 2,
                    width: L.width,
                    height: 28,
                    className: `text-xs font-semibold`,
                    color: `var(--text-primary)`,
                    text: _,
                  }),
              !o && a.shift !== `normal`
                ? (0, P.jsx)($, {
                    x: L.left,
                    y: 30,
                    width: L.width,
                    height: 16,
                    className: `text-xs`,
                    color: R,
                    text: S,
                  })
                : null,
              o
                ? null
                : (0, P.jsxs)(P.Fragment, {
                    children: [
                      (0, P.jsx)(m, {
                        from: { x: K(20), y: 72 },
                        to: { x: K(20), y: 68 },
                        color: V,
                        strokeWidth: 1.2,
                      }),
                      (0, P.jsx)(m, {
                        from: { x: K(20), y: 68 },
                        to: { x: K(50), y: 68 },
                        color: V,
                        strokeWidth: 1.2,
                      }),
                      (0, P.jsx)(m, {
                        from: { x: K(50), y: 68 },
                        to: { x: K(50), y: 72 },
                        color: V,
                        strokeWidth: 1.2,
                      }),
                      (0, P.jsx)(m, {
                        from: { x: K(80), y: 72 },
                        to: { x: K(80), y: 68 },
                        color: H,
                        strokeWidth: 1.2,
                      }),
                      (0, P.jsx)(m, {
                        from: { x: K(80), y: 68 },
                        to: { x: K(110), y: 68 },
                        color: H,
                        strokeWidth: 1.2,
                      }),
                      (0, P.jsx)(m, {
                        from: { x: K(110), y: 68 },
                        to: { x: K(110), y: 72 },
                        color: H,
                        strokeWidth: 1.2,
                      }),
                    ],
                  }),
              [0, 0.5, 1].map((e) =>
                (0, P.jsxs)(
                  `g`,
                  {
                    children: [
                      e === 0
                        ? (0, P.jsx)(m, {
                            from: { x: L.left, y: q(e) },
                            to: { x: L.left + L.width, y: q(e) },
                            color: U,
                            strokeWidth: 1,
                          })
                        : null,
                      o
                        ? null
                        : (0, P.jsx)(`text`, {
                            x: L.left - 8,
                            y: q(e) + 3.5,
                            textAnchor: `end`,
                            fill: R,
                            className: `text-xs`,
                            children: r.formatNumber(e * 100, {
                              maximumFractionDigits: 0,
                            }),
                          }),
                    ],
                  },
                  `y-${e}`,
                ),
              ),
              [0, 20, 40, 60, 80, 100, 120].map((e) =>
                (0, P.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, P.jsx)(m, {
                        from: { x: K(e), y: L.top + L.height },
                        to: { x: K(e), y: L.top + L.height + 4 },
                        color: U,
                        strokeWidth: 1,
                      }),
                      o
                        ? null
                        : (0, P.jsx)(`text`, {
                            x: K(e),
                            y: L.top + L.height + 16,
                            textAnchor: `middle`,
                            fill: R,
                            className: `text-xs`,
                            children: r.formatNumber(e),
                          }),
                    ],
                  },
                  `x-${e}`,
                ),
              ),
              o
                ? null
                : (0, P.jsxs)(P.Fragment, {
                    children: [
                      (0, P.jsx)($, {
                        x: K(20) - 20,
                        y: 46,
                        width: K(50) - K(20) + 40,
                        height: 20,
                        className: `text-xs`,
                        color: V,
                        text: v,
                      }),
                      (0, P.jsx)($, {
                        x: K(80) - 20,
                        y: 46,
                        width: K(110) - K(80) + 40,
                        height: 20,
                        className: `text-xs`,
                        color: H,
                        text: y,
                      }),
                      (0, P.jsx)(`text`, {
                        x: L.left + L.width / 2,
                        y: 296,
                        textAnchor: `middle`,
                        fill: R,
                        className: `text-xs`,
                        children: b,
                      }),
                      (0, P.jsx)(`text`, {
                        x: 16,
                        y: L.top + L.height / 2,
                        textAnchor: `middle`,
                        fill: R,
                        className: `text-xs`,
                        transform: `rotate(-90 16 ${L.top + L.height / 2})`,
                        children: x,
                      }),
                    ],
                  }),
              a.shift === `normal`
                ? null
                : (0, P.jsx)(Y, {
                    points: c,
                    color: W,
                    dashArray: `5 4`,
                    strokeWidth: 1.8,
                  }),
              (0, P.jsx)(Y, { points: s, color: z, strokeWidth: 3 }),
              o
                ? null
                : (0, P.jsx)(m, {
                    from: { x: l, y: u },
                    to: { x: l, y: L.top + L.height },
                    variant: `guideDashed`,
                    color: B,
                    dashArray: `2.5 3`,
                    opacity: 1,
                    strokeWidth: 1.2,
                  }),
              (0, P.jsx)(`circle`, { cx: l, cy: u, r: o ? 3.5 : 4.5, fill: B }),
              o
                ? null
                : (0, P.jsx)(`text`, {
                    x: p,
                    y: g + 1.5,
                    textAnchor: h,
                    fill: B,
                    className: `text-xs font-semibold`,
                    children: G(a.selectedSaturation, r),
                  }),
            ],
          }),
        });
      }));
  }))();
}
te();
export {
  Z as HemoglobinCurveCaption,
  Q as HemoglobinCurveControls,
  ee as HemoglobinCurveVisualization,
};
//# sourceMappingURL=visualization-de3390ad137c.js.map
