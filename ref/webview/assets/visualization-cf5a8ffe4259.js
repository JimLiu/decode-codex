import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as p, t as m } from "./type-aa70f27546d0.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      (h = r()),
      t(),
      l(),
      s(),
      d(),
      m(),
      (g = i()),
      (_ = {
        mm: { factorFromCm: 10, decimals: 0, intlUnit: `millimeter` },
        cm: { factorFromCm: 1, decimals: 0, intlUnit: `centimeter` },
        m: { factorFromCm: 0.01, decimals: 2, intlUnit: `meter` },
        km: { factorFromCm: 1e-5, decimals: 5, intlUnit: `kilometer` },
      }),
      (v = (e) => typeof e == `string` && e in _),
      (y = p.parameters.unit.allowedValues.filter(v)),
      (b = p.parameters.lengthCm),
      (x = 1),
      (S = v(p.parameters.unit.defaultValue)
        ? p.parameters.unit.defaultValue
        : `cm`),
      (C = { width: 384, height: 272 }),
      (w = { x: 48, y: 136, width: 288, height: 48 }),
      (T = {
        objectY: 48,
        objectHeight: 32,
        measurementLabelY: 32,
        dimensionY: 104,
        dimensionCapHalfHeight: 8,
        conversionY: 224,
        selectionUnderlineY: 232,
      }),
      (E = {
        accent: `var(--learning-block-accent, var(--icon-accent))`,
        ruler: `var(--yellow-300)`,
        rulerInk: `var(--black)`,
        text: `var(--text-primary)`,
      }),
      (D = [72, 152, 232, 312]),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t, n, r, i) => {
        if (!Number.isFinite(e)) return i;
        let a = O(e ?? i, t, n),
          o = Math.round((a - t) / r);
        return O(t + o * r, t, n);
      }),
      (A = (e) => ({
        lengthCm: O(
          Number.isFinite(e.lengthCm) ? e.lengthCm : b.defaultValue,
          b.min,
          b.max,
        ),
        unit: v(e.unit) ? e.unit : S,
      })),
      (j = (e, t) => e * _[t].factorFromCm),
      (M = (e) => (t) => (Number.isFinite(t) ? t.toFixed(_[e].decimals) : ``)),
      (N = (e, t, n) =>
        e.formatNumber(t, {
          maximumFractionDigits: _[n].decimals,
          minimumFractionDigits: 0,
          useGrouping: !0,
        })),
      (P = (e, t, n) => `${N(e, j(t, n), n)} ${n}`),
      (F = (e, t, n) =>
        e.formatNumber(j(t, n), {
          style: `unit`,
          unit: _[n].intlUnit,
          unitDisplay: `long`,
          maximumFractionDigits: _[n].decimals,
          minimumFractionDigits: 0,
          useGrouping: !0,
        })),
      (I = (e, t) => {
        switch (t) {
          case `mm`:
            return e.formatMessage({
              id: `learningBlock.metricDistance.unit.millimeters`,
              defaultMessage: `millimeters`,
            });
          case `cm`:
            return e.formatMessage({
              id: `learningBlock.metricDistance.unit.centimeters`,
              defaultMessage: `centimeters`,
            });
          case `m`:
            return e.formatMessage({
              id: `learningBlock.metricDistance.unit.meters`,
              defaultMessage: `meters`,
            });
          case `km`:
            return e.formatMessage({
              id: `learningBlock.metricDistance.unit.kilometers`,
              defaultMessage: `kilometers`,
            });
        }
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = A(e),
          o = _[i.unit],
          s = j(i.lengthCm, i.unit),
          l = r.formatMessage({
            id: `learningBlock.metricDistance.lengthControlLabel`,
            defaultMessage: `Length`,
          }),
          d = r.formatMessage({
            id: `learningBlock.metricDistance.unitControlLabel`,
            defaultMessage: `Unit`,
          });
        return (0, g.jsx)(c, {
          children: (0, g.jsxs)(`div`, {
            className: `grid gap-y-4 max-sm:[&>div]:pb-0`,
            children: [
              (0, g.jsx)(u, {
                inputs: [
                  {
                    variable: l,
                    unit: i.unit,
                    min: b.min * o.factorFromCm,
                    max: b.max * o.factorFromCm,
                    step: x * o.factorFromCm,
                    value: s,
                    ariaLabel: l,
                    ariaValueText: F(r, i.lengthCm, i.unit),
                    formatValueForInput: M(i.unit),
                    onChange: (e) => {
                      t(
                        {
                          ...i,
                          lengthCm: k(
                            e / o.factorFromCm,
                            b.min,
                            b.max,
                            x,
                            b.defaultValue,
                          ),
                        },
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    },
                  },
                ],
              }),
              (0, g.jsx)(u, {
                inputs: [
                  {
                    variable: d,
                    min: 0,
                    max: y.length - 1,
                    step: 1,
                    value: y.indexOf(i.unit),
                    ariaLabel: d,
                    ariaValueText: I(r, i.unit),
                    options: y.map((e, t) => ({
                      value: t,
                      label: e,
                      ariaLabel: I(r, e),
                    })),
                    onChange: (e) => {
                      let n = y[Math.round(e)] ?? S;
                      t(
                        { ...i, unit: n },
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    },
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = t === `thumbnail`,
          a = A(e),
          o = w.x + (a.lengthCm / b.max) * w.width,
          s = o - w.x,
          c = w.x + s / 2,
          l = P(r, a.lengthCm, a.unit),
          u = (0, h.useMemo)(
            () =>
              y.map((e) => ({
                unit: e,
                label: P(r, a.lengthCm, e),
                accessibleLabel: F(r, a.lengthCm, e),
              })),
            [r, a.lengthCm],
          ),
          d = r.formatMessage(
            {
              id: `learningBlock.metricDistance.visualizationAriaLabel`,
              defaultMessage: `The object's length is {millimeters}, which equals {centimeters}, {meters}, and {kilometers}. The measurement scale is labeled in {selectedUnit}.`,
            },
            {
              millimeters: u[0]?.accessibleLabel,
              centimeters: u[1]?.accessibleLabel,
              meters: u[2]?.accessibleLabel,
              kilometers: u[3]?.accessibleLabel,
              selectedUnit: I(r, a.unit),
            },
          ),
          p = Array.from({ length: Math.round(b.max / x) + 1 }, (e, t) => {
            let n = t * x,
              r = w.x + (n / b.max) * w.width,
              i = n % 10 == 0,
              a = n % 5 == 0;
            return {
              index: t,
              lengthCm: n,
              x: r,
              height: i ? 24 : a ? 16 : 8,
              isMajor: i,
            };
          });
        return (0, g.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center px-6 pb-6`,
          children: (0, g.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `0 32 ${C.width} 176` : `0 0 ${C.width} ${C.height}`,
            role: `img`,
            "aria-label": d,
            "data-metric-distance-unit": a.unit,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[336px] max-w-[448px]`,
            children: [
              (0, g.jsx)(`title`, { children: d }),
              (0, g.jsx)(`rect`, {
                "data-metric-distance-element": `object`,
                x: w.x,
                y: T.objectY,
                width: s,
                height: T.objectHeight,
                rx: T.objectHeight / 2,
                fill: E.accent,
              }),
              (0, g.jsx)(f, {
                "data-metric-distance-element": `start-guide`,
                from: { x: w.x, y: T.objectY + T.objectHeight / 2 },
                to: { x: w.x, y: w.y },
                variant: `guideDashed`,
                color: E.accent,
                opacity: 1,
                strokeWidth: 1.5,
              }),
              (0, g.jsx)(f, {
                "data-metric-distance-element": `endpoint-guide`,
                from: { x: o, y: T.objectY + T.objectHeight / 2 },
                to: { x: o, y: w.y },
                variant: `guideDashed`,
                color: E.accent,
                opacity: 1,
                strokeWidth: 1.5,
              }),
              (0, g.jsx)(f, {
                "data-metric-distance-element": `dimension-line`,
                from: { x: w.x, y: T.dimensionY },
                to: { x: o, y: T.dimensionY },
                variant: `cappedNeutral`,
                color: E.accent,
                strokeWidth: 2,
                capLength: T.dimensionCapHalfHeight * 2,
              }),
              i
                ? null
                : (0, g.jsx)(`text`, {
                    "data-metric-distance-element": `measurement-label`,
                    x: c,
                    y: T.measurementLabelY,
                    textAnchor: `middle`,
                    fill: E.text,
                    className: `text-xs font-semibold`,
                    direction: `ltr`,
                    style: { fontVariantNumeric: `tabular-nums` },
                    children: l,
                  }),
              (0, g.jsx)(`rect`, {
                "data-metric-distance-element": `ruler`,
                x: w.x,
                y: w.y,
                width: w.width,
                height: w.height,
                rx: 4,
                fill: E.ruler,
              }),
              p.map((e) =>
                (0, g.jsx)(
                  f,
                  {
                    from: { x: e.x, y: w.y },
                    to: { x: e.x, y: w.y + e.height },
                    variant: `solidNeutral`,
                    color: E.rulerInk,
                    strokeWidth: e.isMajor ? 1.2 : 0.75,
                    opacity: e.isMajor ? 0.85 : 0.58,
                  },
                  e.index,
                ),
              ),
              p
                .filter(
                  (e) => e.isMajor && (a.unit !== `km` || e.lengthCm % 20 == 0),
                )
                .map((e) => {
                  let t = N(r, j(e.lengthCm, a.unit), a.unit);
                  return (0, g.jsx)(
                    `text`,
                    {
                      "data-metric-distance-element": `scale-label`,
                      x: e.x,
                      y: w.y + 32,
                      textAnchor:
                        e.lengthCm === 0
                          ? `start`
                          : e.lengthCm === b.max
                            ? `end`
                            : `middle`,
                      fill: E.rulerInk,
                      className: `text-xs`,
                      direction: `ltr`,
                      style: { fontVariantNumeric: `tabular-nums` },
                      children: t,
                    },
                    `label-${e.index}`,
                  );
                }),
              (0, g.jsx)(`text`, {
                x: w.x + w.width - 5,
                y: w.y + w.height - 4,
                textAnchor: `end`,
                fill: E.rulerInk,
                className: `text-xs`,
                direction: `ltr`,
                children: a.unit,
              }),
              i
                ? null
                : (0, g.jsxs)(g.Fragment, {
                    children: [
                      u.map((e, t) => {
                        let n = D[t],
                          r = e.unit === a.unit,
                          i = O(e.label.length * 3.8, 18, 36);
                        return (0, g.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, g.jsx)(`text`, {
                                "data-metric-distance-element": `conversion`,
                                "data-metric-distance-conversion-unit": e.unit,
                                x: n,
                                y: T.conversionY,
                                textAnchor: `middle`,
                                fill: r ? E.accent : E.text,
                                className: r
                                  ? `text-xs font-semibold`
                                  : `text-xs`,
                                direction: `ltr`,
                                style: { fontVariantNumeric: `tabular-nums` },
                                children: e.label,
                              }),
                              r
                                ? (0, g.jsx)(f, {
                                    "data-metric-distance-element": `selection-underline`,
                                    from: {
                                      x: n - i,
                                      y: T.selectionUnderlineY,
                                    },
                                    to: { x: n + i, y: T.selectionUnderlineY },
                                    variant: `solidAccent`,
                                    color: E.accent,
                                  })
                                : null,
                            ],
                          },
                          e.unit,
                        );
                      }),
                      D.slice(0, -1).map((e, t) =>
                        (0, g.jsx)(
                          `text`,
                          {
                            "data-metric-distance-element": `equals`,
                            x: (e + D[t + 1]) / 2,
                            y: T.conversionY,
                            textAnchor: `middle`,
                            fill: E.text,
                            className: `text-xs`,
                            direction: `ltr`,
                            opacity: 0.45,
                            children: `=`,
                          },
                          `equals-${t}`,
                        ),
                      ),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
z();
export { L as MetricDistanceControls, R as MetricDistanceVisualization };
//# sourceMappingURL=visualization-cf5a8ffe4259.js.map
