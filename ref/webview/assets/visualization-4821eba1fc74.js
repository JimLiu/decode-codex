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
import {
  a as g,
  i as _,
  n as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./type-42a870b7bbdb.js";
var x,
  S,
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
  Y;
function X() {
  return (X = e(() => {
    (s(),
      (x = i()),
      n(),
      v(),
      c(),
      f(),
      m(),
      b(),
      (S = a()),
      (C = y.parameters.objectDistanceMeters),
      (w = { baseMin: C.min, baseMax: C.max, step: 0.05 }),
      (T = { width: 416, height: 232 }),
      (E = 120),
      (D = 280),
      (O = { x: 384, topY: 120, bottomY: 152 }),
      (k = { nearX: 160, farX: 32, topY: 64, bottomY: 176 }),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary, #ffffff))`),
      (j = `var(--text-primary, #0d0d0d)`),
      (M = `var(--text-secondary, #5d5d5d)`),
      (N = `var(--learning-block-accent, #0285ff)`),
      (P = `var(--blue-75, #cce6ff)`),
      (F = `var(--blue-100, #99ceff)`),
      (I = `var(--orange-400, #f9703e)`),
      (L = `var(--yellow-500, #d89b00)`),
      (R = 96),
      (z = 72),
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e, t, n) => (n === t ? 0 : B((e - t) / (n - t), 0, 1))),
      (H = ({ children: e, locale: t, width: n, x: r }) =>
        (0, S.jsx)(`foreignObject`, {
          x: r,
          y: 192,
          width: n,
          height: 40,
          children: (0, S.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-start justify-center px-1 text-center [overflow-wrap:anywhere] hyphens-auto`,
            children: (0, S.jsx)(`span`, {
              className: `text-xs`,
              "data-eye-accommodation-label": !0,
              dir: `auto`,
              lang: t,
              children: e,
            }),
          }),
        })),
      (U = (e) => {
        let t = _(e.objectDistanceMeters, C),
          n = 1 / t,
          r = 1 / C.max,
          i = 1 / C.min,
          a = V(n, r, i),
          o = V(t, C.min, C.max);
        return {
          accommodationDemand: n,
          demandRatio: a,
          distance: t,
          focusRange: t <= 0.75 ? `near` : t >= 3 ? `far` : `intermediate`,
          lensHalfHeight: 48 - a * 4,
          lensHalfWidth: 8 + a * 8,
          objectX: k.nearX + (k.farX - k.nearX) * o,
        };
      }),
      (W = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.focusRange.near`,
              defaultMessage: `Near object`,
            });
          case `intermediate`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.focusRange.intermediate`,
              defaultMessage: `Intermediate object`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.focusRange.far`,
              defaultMessage: `Distant object`,
            });
        }
      }),
      (G = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.lensShape.rounder`,
              defaultMessage: `thicker and more rounded`,
            });
          case `intermediate`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.lensShape.adjusted`,
              defaultMessage: `moderately curved`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.lensShape.flatter`,
              defaultMessage: `flatter and thinner`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.summary.near`,
              defaultMessage: `The lens is thicker and rounder.`,
            });
          case `intermediate`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.summary.intermediate`,
              defaultMessage: `The lens is moderately curved.`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.eyeAccommodation.summary.far`,
              defaultMessage: `The lens is flatter and thinner.`,
            });
        }
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = U(e);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, { content: K(t, n.focusRange) }),
        });
      }),
      (J = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = U(e),
          { inputSelectorProps: c } = g({
            allowed: C,
            control: w,
            onChange: (t) => {
              (0, x.startTransition)(() => {
                i(
                  { ...e, objectDistanceMeters: t },
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: s.distance,
            valuesVersion: n,
          }),
          l = a.formatMessage({
            id: `learningBlock.eyeAccommodation.control.objectDistance`,
            defaultMessage: `Distance`,
          }),
          d = a.formatMessage({
            id: `learningBlock.eyeAccommodation.control.objectDistanceAriaLabel`,
            defaultMessage: `Object distance`,
          }),
          f = W(a, s.focusRange);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.eyeAccommodation.controlsDescription`,
            defaultMessage: `Change the object distance to see the lens become thicker and more rounded for near objects, and flatter and thinner for distant objects, while the image stays focused on the retina.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                variable: l,
                variableFormat: `text`,
                unit: `m`,
                ariaLabel: d,
                ariaValueText: a.formatMessage(
                  {
                    id: `learningBlock.eyeAccommodation.control.distanceValue`,
                    defaultMessage: `{distance, plural, one {# meter} other {# meters}}, {range}`,
                  },
                  { distance: s.distance, range: f },
                ),
                ...c,
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, x.useDeferredValue)(e),
          a = U(i),
          o = t === `thumbnail`,
          s = n.formatMessage({
            id: `learningBlock.eyeAccommodation.visual.object`,
            defaultMessage: `Object`,
          }),
          c = n.formatMessage({
            id: `learningBlock.eyeAccommodation.visual.lens`,
            defaultMessage: `Lens`,
          }),
          l = n.formatMessage({
            id: `learningBlock.eyeAccommodation.visual.retina`,
            defaultMessage: `Retina`,
          }),
          u = G(n, a.focusRange),
          d = n.formatMessage(
            {
              id: `learningBlock.eyeAccommodation.visualizationDescription`,
              defaultMessage: `Eye accommodation diagram with the object {distance, plural, one {# meter} other {# meters}} away. The lens is {lensShape}, and simplified light rays form a small inverted image on the retina.`,
            },
            { distance: a.distance, lensShape: u },
          ),
          f = E - a.lensHalfHeight,
          p = E + a.lensHalfHeight,
          m = [
            `M ${D} ${f}`,
            `C ${D - a.lensHalfWidth} ${f + 16},`,
            `${D - a.lensHalfWidth} ${p - 16},`,
            `${D} ${p}`,
            `C ${D + a.lensHalfWidth} ${p - 16},`,
            `${D + a.lensHalfWidth} ${f + 16},`,
            `${D} ${f}`,
            `Z`,
          ].join(` `),
          g = (a.lensHalfHeight * 2) / 3,
          _ = [E - g, E, E + g],
          v = B(a.objectX - R / 2, 0, T.width - R);
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, S.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${T.width} ${T.height}`,
            role: `img`,
            "aria-label": d,
            className: `h-full w-full max-w-[520px]`,
            "data-eye-accommodation-range": a.focusRange,
            "data-eye-accommodation-distance": a.distance,
            "data-eye-accommodation-object-x": a.objectX,
            children: [
              (0, S.jsx)(h, {
                from: { x: 16, y: E },
                to: { x: 400, y: E },
                variant: `guideDashed`,
                color: M,
                opacity: 0.35,
                dashArray: `4 5`,
              }),
              (0, S.jsx)(`path`, {
                d: `M 208 120 C 208 72 256 48 320 56 C 360 60 384 88 384 120 C 384 152 360 180 320 184 C 256 192 208 168 208 120 Z`,
                fill: P,
                fillOpacity: 0.36,
                stroke: M,
                strokeOpacity: 0.7,
                strokeWidth: 2,
              }),
              (0, S.jsx)(`path`, {
                d: `M 208 120 C 208 88 224 64 240 56`,
                fill: `none`,
                stroke: M,
                strokeWidth: 2.2,
                strokeLinecap: `round`,
              }),
              (0, S.jsx)(`path`, {
                d: `M 208 120 C 208 152 224 176 240 184`,
                fill: `none`,
                stroke: M,
                strokeWidth: 2.2,
                strokeLinecap: `round`,
              }),
              _.map((e) =>
                (0, S.jsxs)(
                  `g`,
                  {
                    "data-eye-accommodation-ray": !0,
                    children: [
                      (0, S.jsx)(h, {
                        from: { x: a.objectX, y: k.topY },
                        to: { x: D, y: e },
                        variant: `solidAccent`,
                        color: L,
                        strokeWidth: 2,
                      }),
                      (0, S.jsx)(h, {
                        from: { x: D, y: e },
                        to: { x: O.x, y: O.bottomY },
                        variant: `solidAccent`,
                        color: L,
                        strokeWidth: 2,
                      }),
                    ],
                  },
                  `ray-${e}`,
                ),
              ),
              (0, S.jsx)(`path`, {
                "data-eye-accommodation-lens": !0,
                d: m,
                fill: F,
                fillOpacity: 0.72,
                stroke: N,
                strokeWidth: 2.2,
              }),
              (0, S.jsx)(`path`, {
                "data-eye-accommodation-retina": !0,
                d: `M 360 64 C 384 80 392 96 392 120 C 392 144 384 160 360 176`,
                fill: `none`,
                stroke: I,
                strokeWidth: 5,
                strokeLinecap: `round`,
              }),
              (0, S.jsx)(`circle`, {
                "data-eye-accommodation-focus": !0,
                cx: O.x,
                cy: O.bottomY,
                r: 5.5,
                fill: I,
              }),
              (0, S.jsx)(`circle`, { cx: O.x, cy: O.bottomY, r: 3.5, fill: A }),
              (0, S.jsx)(`circle`, { cx: O.x, cy: O.bottomY, r: 2, fill: I }),
              (0, S.jsx)(h, {
                "data-eye-accommodation-retinal-image": !0,
                from: { x: O.x, y: O.topY },
                to: { x: O.x, y: O.bottomY },
                variant: `roundedArrowAccent`,
                color: I,
                strokeWidth: 3,
                arrowHeadLength: 8,
                arrowHeadHalfWidth: 5,
              }),
              (0, S.jsx)(h, {
                "data-eye-accommodation-object": !0,
                from: { x: a.objectX, y: k.bottomY },
                to: { x: a.objectX, y: k.topY },
                variant: `roundedArrowAccent`,
                color: j,
                strokeWidth: 3,
                arrowHeadLength: 16,
                arrowHeadHalfWidth: 8,
              }),
              (0, S.jsx)(h, {
                from: { x: a.objectX - 12, y: k.bottomY },
                to: { x: a.objectX + 12, y: k.bottomY },
                variant: `solidNeutral`,
                color: j,
                strokeWidth: 3,
              }),
              o
                ? null
                : (0, S.jsxs)(S.Fragment, {
                    children: [
                      (0, S.jsx)(H, {
                        locale: n.locale,
                        width: R,
                        x: v,
                        children: s,
                      }),
                      (0, S.jsx)(H, {
                        locale: n.locale,
                        width: 80,
                        x: 240,
                        children: c,
                      }),
                      (0, S.jsx)(H, {
                        locale: n.locale,
                        width: z,
                        x: O.x - z / 2,
                        children: l,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
X();
export {
  q as EyeAccommodationCaption,
  J as EyeAccommodationControls,
  Y as EyeAccommodationVisualization,
};
//# sourceMappingURL=visualization-4821eba1fc74.js.map
