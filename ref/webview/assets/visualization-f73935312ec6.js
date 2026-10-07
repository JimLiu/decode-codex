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
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./type-ba89e7f5dcc4.js";
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    (y(),
      (b = (e, t) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : t.defaultValue),
      (x = (e) => (Object.is(e, -0) ? 0 : e)),
      (S = (e) => ({
        sphereDiopters: x(b(e.sphereDiopters, v.parameters.sphereDiopters)),
        cylinderDiopters: x(
          b(e.cylinderDiopters, v.parameters.cylinderDiopters),
        ),
        axisDegrees: b(e.axisDegrees, v.parameters.axisDegrees),
      })),
      (C = (e) => {
        let t = S(e);
        return {
          ...t,
          axisMeridianDiopters: t.sphereDiopters,
          powerMeridianDiopters: x(t.sphereDiopters + t.cylinderDiopters),
          perpendicularAxisDegrees: x((t.axisDegrees + 90) % 180),
        };
      }),
      (w = (e) => (Math.abs(e) < 1e-6 ? `on` : e > 0 ? `before` : `behind`)));
  }))();
}
var E,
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
  Q,
  $,
  ee,
  te;
function ne() {
  return (ne = e(() => {
    (s(),
      (E = i()),
      n(),
      c(),
      f(),
      g(),
      m(),
      T(),
      y(),
      (D = a()),
      (O = {
        min: v.parameters.sphereDiopters.min,
        max: v.parameters.sphereDiopters.max,
        step: 0.25,
        formatValueForInput: (e) => e.toFixed(2),
      }),
      (k = {
        min: v.parameters.cylinderDiopters.min,
        max: v.parameters.cylinderDiopters.max,
        step: 0.25,
        formatValueForInput: (e) => e.toFixed(2),
      }),
      (A = {
        min: v.parameters.axisDegrees.min,
        max: v.parameters.axisDegrees.max,
        step: 1,
        formatValueForInput: (e) => Math.round(e).toString(),
      }),
      (j = { width: 500, height: 270 }),
      (M = 136),
      (N = 145),
      (P = 345),
      (F = 8),
      (I = { x: 440, y: 72 }),
      (L = 44),
      (R = 1e-6),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-secondary)`),
      (V = `var(--learning-block-color-third)`),
      (H = `var(--text-primary)`),
      (U = `var(--text-secondary)`),
      (W = (e) => (e * Math.PI) / 180),
      (G = (e) => {
        let t = W(e);
        return { x: Math.cos(t), y: -Math.sin(t) };
      }),
      (K = (e, t) => {
        let n = G(e);
        return {
          from: { x: I.x - n.x * t, y: I.y - n.y * t },
          to: { x: I.x + n.x * t, y: I.y + n.y * t },
        };
      }),
      (q = (e) => P - e * F),
      (J = (e, t) =>
        e.formatNumber(Math.abs(t) < R ? 0 : t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          signDisplay: `exceptZero`,
          useGrouping: !1,
        })),
      (Y = (e, t) => {
        switch (t) {
          case `before`:
            return e.formatMessage({
              id: `learningBlock.eyePrescriptionV2.focusRelation.before`,
              defaultMessage: `in front of the retina`,
            });
          case `on`:
            return e.formatMessage({
              id: `learningBlock.eyePrescriptionV2.focusRelation.on`,
              defaultMessage: `on the retina`,
            });
          case `behind`:
            return e.formatMessage({
              id: `learningBlock.eyePrescriptionV2.focusRelation.behind`,
              defaultMessage: `behind the retina`,
            });
        }
      }),
      (X = ({ children: e, height: t, width: n, x: r, y: i }) =>
        (0, D.jsx)(`foreignObject`, {
          x: r,
          y: i,
          width: n,
          height: t,
          children: (0, D.jsx)(`div`, {
            className: `text-token-text-secondary flex size-full items-center justify-center text-center text-xs`,
            children: e,
          }),
        })),
      (Z = ({ color: e, children: t, dashed: n = !1 }) =>
        (0, D.jsxs)(`div`, {
          className: `text-token-text-secondary flex min-w-0 items-center gap-2 text-xs`,
          children: [
            (0, D.jsx)(`span`, {
              className: `w-6 shrink-0 border-t-2`,
              style: { borderColor: e, borderTopStyle: n ? `dashed` : `solid` },
            }),
            (0, D.jsx)(`span`, { className: `text-center`, children: t }),
          ],
        })),
      (Q = ({ color: e, meridian: t, x: n }) =>
        t === `axis`
          ? (0, D.jsx)(`circle`, {
              "data-eye-prescription-focus": `axis`,
              cx: n,
              cy: M,
              r: 5,
              fill: e,
            })
          : (0, D.jsx)(`path`, {
              "data-eye-prescription-focus": `power`,
              d: `M ${n} 130 L ${n + 6} ${M} L ${n} 142 L ${n - 6} ${M} Z`,
              fill: e,
            })),
      ($ = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = S(e),
          s = (e) => n(S(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.eyePrescriptionV2.controlsDescription`,
            defaultMessage: `Adjust sphere to move both focal positions, cylinder to separate the focal positions, and axis to rotate the two principal meridians.`,
          }),
          children: (0, D.jsx)(p, {
            inputs: [
              {
                ...O,
                value: a.sphereDiopters,
                variable: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.sphereLabel`,
                  defaultMessage: `Sphere`,
                }),
                variableFormat: `text`,
                unit: `D`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.sphereControlAriaLabel`,
                  defaultMessage: `Sphere power in diopters`,
                }),
                onChange: (e) => s({ ...a, sphereDiopters: e }),
              },
              {
                ...k,
                value: a.cylinderDiopters,
                variable: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.cylinderLabel`,
                  defaultMessage: `Cylinder`,
                }),
                variableFormat: `text`,
                unit: `D`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.cylinderControlAriaLabel`,
                  defaultMessage: `Cylinder power in diopters`,
                }),
                onChange: (e) => s({ ...a, cylinderDiopters: e }),
              },
              {
                ...A,
                value: a.axisDegrees,
                variable: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.axisLabel`,
                  defaultMessage: `Axis`,
                }),
                variableFormat: `text`,
                unit: `°`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.eyePrescriptionV2.axisControlAriaLabel`,
                  defaultMessage: `Cylinder axis in degrees`,
                }),
                onChange: (e) => s({ ...a, axisDegrees: e }),
              },
            ],
          }),
        });
      }),
      (ee = ({ values: e }) => {
        "use forget";
        let n = r(),
          { axisMeridianDiopters: i, cylinderDiopters: a } = C(e),
          o = w(i);
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            children:
              Math.abs(a) < R
                ? (0, D.jsx)(t, {
                    id: `learningBlock.eyePrescriptionV2.equalFocusCaption`,
                    defaultMessage: `Both principal meridians focus {relation}`,
                    values: { relation: Y(n, o) },
                  })
                : a > 0
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.eyePrescriptionV2.powerFocusBeforeCaption`,
                      defaultMessage: `The power meridian focuses in front of the axis meridian`,
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.eyePrescriptionV2.powerFocusBehindCaption`,
                      defaultMessage: `The power meridian focuses behind the axis meridian`,
                    }),
          }),
        });
      }),
      (te = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = (0, E.useId)().replace(/:/g, ``),
          {
            sphereDiopters: o,
            cylinderDiopters: s,
            axisDegrees: c,
            axisMeridianDiopters: l,
            powerMeridianDiopters: u,
            perpendicularAxisDegrees: d,
          } = C(e),
          f = n === `thumbnail`,
          p = Math.abs(s) < R,
          m = q(l),
          g = q(u),
          y = K(c, 33),
          b = K(d, 33),
          x = Math.min(
            1,
            Math.abs(s) /
              Math.max(
                Math.abs(v.parameters.cylinderDiopters.min),
                Math.abs(v.parameters.cylinderDiopters.max),
              ),
          ),
          S = 35 - Math.sign(s) * x * 10,
          T = w(l),
          O = w(u),
          k = Y(i, T),
          A = Y(i, O),
          P = p
            ? i.formatMessage(
                {
                  id: `learningBlock.eyePrescriptionV2.sphericalVisualAriaLabel`,
                  defaultMessage: `Eye cross-section with sphere power {sphere} diopters and zero cylinder. Both principal meridians focus {relation}. The front view is rotationally symmetric, so axis has no optical effect.`,
                },
                { relation: k, sphere: J(i, o) },
              )
            : i.formatMessage(
                {
                  id: `learningBlock.eyePrescriptionV2.visualAriaLabel`,
                  defaultMessage: `Eye cross-section with sphere power {sphere} diopters, cylinder power {cylinder} diopters, and axis {axisCount, plural, one {{axis} degree} other {{axis} degrees}}. The axis meridian focuses {axisRelation}. The perpendicular power meridian focuses {powerRelation}. The front view shows the two meridians at {axisCount, plural, one {{axis} degree} other {{axis} degrees}} and {perpendicularAxisCount, plural, one {{perpendicularAxis} degree} other {{perpendicularAxis} degrees}}.`,
                },
                {
                  axisCount: Number(c.toFixed(1)),
                  axis: i.formatNumber(c, {
                    maximumFractionDigits: 1,
                    useGrouping: !1,
                  }),
                  axisRelation: k,
                  cylinder: J(i, s),
                  perpendicularAxisCount: Number(d.toFixed(1)),
                  perpendicularAxis: i.formatNumber(d, {
                    maximumFractionDigits: 1,
                    useGrouping: !1,
                  }),
                  powerRelation: A,
                  sphere: J(i, o),
                },
              );
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col justify-center gap-2 ${f ? `h-[236px] p-6` : `learning-block-wide-height-344 learning-block-wide-safe-spacing h-[320px] p-6`}`,
          "data-eye-prescription-visualization": f ? `thumbnail` : `standard`,
          role: `img`,
          "aria-label": P,
          children: [
            (0, D.jsx)(`div`, {
              className: `flex min-w-0 items-center justify-center gap-x-5`,
              children: p
                ? (0, D.jsx)(Z, {
                    color: z,
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.eyePrescriptionV2.equalMeridiansLabel`,
                      defaultMessage: `Equal meridians`,
                    }),
                  })
                : (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(Z, {
                        color: z,
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.eyePrescriptionV2.axisMeridianLabel`,
                          defaultMessage: `Axis meridian`,
                        }),
                      }),
                      (0, D.jsx)(Z, {
                        color: B,
                        dashed: !0,
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.eyePrescriptionV2.powerMeridianLabel`,
                          defaultMessage: `Power meridian`,
                        }),
                      }),
                    ],
                  }),
            }),
            (0, D.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `min-h-0 w-full min-w-0 flex-1 overflow-visible`,
              viewBox: `0 0 ${j.width} ${j.height}`,
              children: [
                (0, D.jsxs)(`defs`, {
                  children: [
                    (0, D.jsxs)(`linearGradient`, {
                      id: `${a}-eye-fill`,
                      x1: `0%`,
                      x2: `100%`,
                      y1: `0%`,
                      y2: `0%`,
                      children: [
                        (0, D.jsx)(`stop`, {
                          offset: `0%`,
                          stopColor: z,
                          stopOpacity: 0.05,
                        }),
                        (0, D.jsx)(`stop`, {
                          offset: `100%`,
                          stopColor: z,
                          stopOpacity: 0.16,
                        }),
                      ],
                    }),
                    (0, D.jsxs)(`linearGradient`, {
                      id: `${a}-lens-fill`,
                      x1: `0%`,
                      x2: `100%`,
                      children: [
                        (0, D.jsx)(`stop`, {
                          offset: `0%`,
                          stopColor: B,
                          stopOpacity: 0.08,
                        }),
                        (0, D.jsx)(`stop`, {
                          offset: `50%`,
                          stopColor: B,
                          stopOpacity: 0.3,
                        }),
                        (0, D.jsx)(`stop`, {
                          offset: `100%`,
                          stopColor: B,
                          stopOpacity: 0.08,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, D.jsx)(`path`, {
                  "data-eye-prescription-element": `eye`,
                  d: `M 103 64 C 82 82 75 108 75 136 C 75 164 82 190 103 208 C 174 236 294 218 356 164 C 366 156 366 116 356 108 C 294 54 174 36 103 64 Z`,
                  fill: `url(#${a}-eye-fill)`,
                  stroke: H,
                  strokeWidth: 2,
                  strokeLinejoin: `round`,
                }),
                (0, D.jsx)(`path`, {
                  "data-eye-prescription-element": `cornea`,
                  d: `M 103 70 C 88 88 83 112 83 136 C 83 160 88 184 103 202`,
                  fill: `none`,
                  stroke: z,
                  strokeWidth: 5,
                  strokeLinecap: `round`,
                  opacity: 0.58,
                }),
                (0, D.jsx)(`path`, {
                  "data-eye-prescription-element": `iris`,
                  d: `M 115 100 C 110 114 110 126 110 136 C 110 146 110 158 115 172`,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: 7,
                  strokeLinecap: `round`,
                }),
                (0, D.jsx)(`ellipse`, {
                  "data-eye-prescription-element": `lens`,
                  cx: N,
                  cy: M,
                  rx: 13,
                  ry: 51,
                  fill: `url(#${a}-lens-fill)`,
                  stroke: B,
                  strokeWidth: 2,
                }),
                (0, D.jsx)(`path`, {
                  "data-eye-prescription-element": `retina`,
                  d: `M 326 76 C 345 94 353 114 353 136 C 353 158 345 178 326 196`,
                  fill: `none`,
                  stroke: V,
                  strokeWidth: 6,
                  strokeLinecap: `round`,
                }),
                (0, D.jsx)(_, {
                  "data-eye-prescription-ray": `axis-upper`,
                  points: [
                    { x: 12, y: 110 },
                    { x: N, y: 110 },
                    { x: m, y: M },
                  ],
                  color: z,
                  strokeWidth: 3,
                }),
                (0, D.jsx)(_, {
                  "data-eye-prescription-ray": `axis-lower`,
                  points: [
                    { x: 12, y: 162 },
                    { x: N, y: 162 },
                    { x: m, y: M },
                  ],
                  color: z,
                  strokeWidth: 3,
                }),
                p
                  ? null
                  : (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)(_, {
                          "data-eye-prescription-ray": `power-upper`,
                          points: [
                            { x: 12, y: 119 },
                            { x: N, y: 119 },
                            { x: g, y: M },
                          ],
                          variant: `guideDashed`,
                          color: B,
                          opacity: 1,
                          strokeWidth: 2.5,
                        }),
                        (0, D.jsx)(_, {
                          "data-eye-prescription-ray": `power-lower`,
                          points: [
                            { x: 12, y: 153 },
                            { x: N, y: 153 },
                            { x: g, y: M },
                          ],
                          variant: `guideDashed`,
                          color: B,
                          opacity: 1,
                          strokeWidth: 2.5,
                        }),
                      ],
                    }),
                (0, D.jsx)(Q, { color: z, meridian: `axis`, x: m }),
                p ? null : (0, D.jsx)(Q, { color: B, meridian: `power`, x: g }),
                f
                  ? null
                  : (0, D.jsx)(X, {
                      x: 309,
                      y: 211,
                      width: 76,
                      height: 28,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.eyePrescriptionV2.retinaLabel`,
                        defaultMessage: `Retina`,
                      }),
                    }),
                (0, D.jsx)(h, {
                  from: { x: 376, y: 108 },
                  to: { x: 400, y: 88 },
                  variant: `guideDashed`,
                  color: U,
                  opacity: 0.55,
                }),
                (0, D.jsx)(`circle`, {
                  "data-eye-prescription-front-view": !0,
                  cx: I.x,
                  cy: I.y,
                  r: L,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: 1.5,
                  opacity: 0.48,
                }),
                p
                  ? (0, D.jsxs)(`g`, {
                      "data-eye-prescription-equal-meridians": !0,
                      children: [
                        (0, D.jsx)(`circle`, {
                          cx: I.x,
                          cy: I.y,
                          r: 35,
                          fill: z,
                          fillOpacity: 0.1,
                          stroke: z,
                          strokeWidth: 2,
                        }),
                        [0, 30, 60, 90, 120, 150].map((e) => {
                          let t = K(e, 30);
                          return (0, D.jsx)(
                            h,
                            {
                              from: t.from,
                              to: t.to,
                              color: z,
                              opacity: 0.24,
                              strokeWidth: 2,
                            },
                            e,
                          );
                        }),
                      ],
                    })
                  : (0, D.jsxs)(`g`, {
                      "data-eye-prescription-oriented-meridians": !0,
                      children: [
                        (0, D.jsx)(`ellipse`, {
                          "data-eye-prescription-toric-contour": !0,
                          cx: I.x,
                          cy: I.y,
                          rx: 35,
                          ry: S,
                          fill: B,
                          fillOpacity: 0.1 + x * 0.08,
                          stroke: B,
                          strokeWidth: 2,
                          transform: `rotate(${-c} ${I.x} ${I.y})`,
                        }),
                        (0, D.jsx)(h, {
                          "data-eye-prescription-meridian": `axis`,
                          from: y.from,
                          to: y.to,
                          color: z,
                          strokeWidth: 3.5,
                        }),
                        (0, D.jsx)(h, {
                          "data-eye-prescription-meridian": `power`,
                          from: b.from,
                          to: b.to,
                          color: B,
                          strokeWidth: 3.5 + x * 2,
                        }),
                      ],
                    }),
                (0, D.jsx)(`circle`, { cx: I.x, cy: I.y, r: 3.5, fill: H }),
                f
                  ? null
                  : (0, D.jsx)(X, {
                      x: 391,
                      y: 119,
                      width: 98,
                      height: 34,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.eyePrescriptionV2.frontViewLabel`,
                        defaultMessage: `Front view`,
                      }),
                    }),
              ],
            }),
          ],
        });
      }));
  }))();
}
ne();
export {
  ee as EyePrescriptionCaption,
  $ as EyePrescriptionControls,
  te as EyePrescriptionVisualization,
};
//# sourceMappingURL=visualization-f73935312ec6.js.map
