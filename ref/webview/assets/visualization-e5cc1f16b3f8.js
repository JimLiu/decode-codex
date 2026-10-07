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
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-9f359e6ad739.js";
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (y(),
      (b = v.parameters.objectDistanceMeters),
      (x = {
        min: b.min,
        max: b.max,
        step: 0.25,
        defaultValue: b.defaultValue,
      }),
      (S = 17),
      (C = 16),
      (w = 1e3),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e) => {
        let t = e.objectDistanceMeters,
          n = typeof t == `number` && Number.isFinite(t) ? t : x.defaultValue;
        return { objectDistanceMeters: T(n, x.min, x.max) };
      }),
      (D = (e) => (e < 0.9 ? `near` : e < 3 ? `middle` : `far`)),
      (O = (e) => {
        let { objectDistanceMeters: t } = E(e),
          n = t * w,
          r = 1 / (1 / S - 1 / n);
        return {
          objectDistanceMeters: t,
          imageDistanceMm: r,
          focusBehindRetinaMm: r - C,
          distanceState: D(t),
        };
      }));
  }))();
}
var A,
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
  te,
  ne;
function re() {
  return (re = e(() => {
    (f(),
      s(),
      (A = i()),
      n(),
      c(),
      m(),
      k(),
      g(),
      (j = a()),
      (M = { width: 384, height: 296 }),
      (N = 152),
      (P = 9),
      (F = 88),
      (I = 0.9),
      (L = 192),
      (R = 30),
      (z = 336),
      (B = 304),
      (V = 216),
      (H = 16),
      (U = 8),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary, #ffffff))`),
      (G = `var(--blue-400, #0285ff)`),
      (K = `var(--learning-block-color-orange, var(--orange-400, #fb6a22))`),
      (q = `var(--blue-100, #99ceff)`),
      (J = `var(--blue-300, #339dff)`),
      (Y = `var(--blue-600, #0066cc)`),
      (X = ({
        children: e,
        dataLayout: t,
        height: n,
        horizontalAlignment: r = `center`,
        width: i,
        x: a,
        y: o,
      }) => {
        "use forget";
        return (0, j.jsx)(`foreignObject`, {
          "data-hyperopia-layout": t,
          x: a,
          y: o,
          width: i,
          height: n,
          style: { overflow: `visible` },
          children: (0, j.jsx)(`div`, {
            dir: `auto`,
            className: `text-token-text-secondary flex h-full w-full items-center text-balance [overflow-wrap:anywhere] break-words`,
            style: {
              justifyContent:
                r === `start`
                  ? `flex-start`
                  : r === `end`
                    ? `flex-end`
                    : `center`,
              textAlign: r,
            },
            children: (0, j.jsx)(`span`, { className: `text-xs`, children: e }),
          }),
        });
      }),
      (Z = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Q = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.distance.near`,
              defaultMessage: `Near object`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.distance.middle`,
              defaultMessage: `Across the room`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.distance.far`,
              defaultMessage: `Far object`,
            });
        }
      }),
      ($ = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.focus.wellBehind`,
              defaultMessage: `The focus is well behind the retina.`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.focus.movingCloser`,
              defaultMessage: `The focus moves closer to the retina.`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.hyperopia.focus.closer`,
              defaultMessage: `Far light focuses closer to the retina, so it can look clearer.`,
            });
        }
      }),
      (ee = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(e);
        return (0, j.jsx)(d, {
          children: (0, j.jsx)(l, { children: $(t, n.distanceState) }),
        });
      }),
      (te = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = E(e),
          s = O(a),
          c = Q(i, s.distanceState);
        return (0, j.jsx)(u, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.hyperopia.controlsDescription`,
            defaultMessage: `Move the distance slider to see where light comes together. This is a simplified view of an eye that is not actively adjusting its focus.`,
          }),
          children: (0, j.jsx)(h, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.hyperopia.objectDistance`,
                  defaultMessage: `Distance`,
                }),
                variableFormat: `text`,
                unit: `m`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.objectDistanceMeters,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hyperopia.objectDistanceAria`,
                  defaultMessage: `Object distance in meters`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.hyperopia.objectDistanceValue`,
                    defaultMessage: `{distanceCount, plural, one {{distance} meter} other {{distance} meters}}, {state}`,
                  },
                  {
                    distanceCount: p(a.objectDistanceMeters, {
                      maximumFractionDigits: 2,
                    }),
                    distance: Z(i, a.objectDistanceMeters),
                    state: c,
                  },
                ),
                formatValueForInput: (e) =>
                  i.formatNumber(e, {
                    maximumFractionDigits: 2,
                    useGrouping: !1,
                  }),
                onChange: (e) =>
                  n(
                    E({ objectDistanceMeters: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, A.useId)(),
          a = (0, A.useId)(),
          o = t === `thumbnail`,
          s = O(e),
          c = $(n, s.distanceState),
          l = n.formatMessage({
            id: `learningBlock.hyperopia.object`,
            defaultMessage: `Object`,
          }),
          u = n.formatMessage({
            id: `learningBlock.hyperopia.retina`,
            defaultMessage: `Retina`,
          }),
          d = n.formatMessage({
            id: `learningBlock.hyperopia.focusBehindRetina`,
            defaultMessage: `Focus`,
          }),
          f = (s.objectDistanceMeters - x.min) / (x.max - x.min),
          m = F + f * -56,
          h = Math.max(24, m - 40),
          g = z + s.focusBehindRetinaMm * H,
          v = (R * (g - z)) / (g - L),
          y = m + P * I,
          b = s.focusBehindRetinaMm * U,
          S = n.formatMessage(
            {
              id: `learningBlock.hyperopia.visualizationAria`,
              defaultMessage: `Simplified farsighted eye diagram for an object {distanceCount, plural, one {{distance} meter} other {{distance} meters}} away. Light rays are still coming together when they reach the retina and would meet behind it. {summary}`,
            },
            {
              distanceCount: p(s.objectDistanceMeters, {
                maximumFractionDigits: 2,
              }),
              distance: Z(n, s.objectDistanceMeters),
              summary: c,
            },
          );
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M.width} ${M.height}`,
            role: `img`,
            "aria-label": S,
            className: `max-h-[336px] max-w-[440px]`,
            children: [
              (0, j.jsxs)(`defs`, {
                children: [
                  (0, j.jsxs)(`radialGradient`, {
                    id: i,
                    cx: `58%`,
                    cy: `45%`,
                    r: `65%`,
                    children: [
                      (0, j.jsx)(`stop`, { offset: `0%`, stopColor: W }),
                      (0, j.jsx)(`stop`, {
                        offset: `70%`,
                        stopColor: q,
                        stopOpacity: 0.58,
                      }),
                      (0, j.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: q,
                        stopOpacity: 0.95,
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`linearGradient`, {
                    id: a,
                    x1: `0%`,
                    x2: `100%`,
                    children: [
                      (0, j.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: G,
                        stopOpacity: 0.14,
                      }),
                      (0, j.jsx)(`stop`, {
                        offset: `50%`,
                        stopColor: G,
                        stopOpacity: 0.36,
                      }),
                      (0, j.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: G,
                        stopOpacity: 0.14,
                      }),
                    ],
                  }),
                ],
              }),
              (0, j.jsxs)(`g`, {
                "data-hyperopia-element": `object`,
                transform: `translate(${m} ${N}) scale(${I})`,
                children: [
                  (0, j.jsx)(`circle`, {
                    cx: `-6`,
                    cy: `-11`,
                    r: `9`,
                    fill: `var(--green-400, #19c37d)`,
                  }),
                  (0, j.jsx)(`circle`, {
                    cx: `5`,
                    cy: `-13`,
                    r: `10`,
                    fill: `var(--green-500, #00a240)`,
                  }),
                  (0, j.jsx)(`circle`, {
                    cx: `0`,
                    cy: `-4`,
                    r: `10`,
                    fill: `var(--green-300, #4ed99a)`,
                  }),
                  (0, j.jsx)(_, {
                    "data-hyperopia-element": `object-trunk`,
                    from: { x: 0, y: 4 },
                    to: { x: 0, y: 24 },
                    variant: `solidAccent`,
                    color: `var(--green-700, #075f32)`,
                    strokeWidth: 3,
                  }),
                  (0, j.jsx)(_, {
                    "data-hyperopia-element": `object-left-branch`,
                    from: { x: 0, y: 12 },
                    to: { x: -8, y: 4 },
                    variant: `solidAccent`,
                    color: `var(--green-700, #075f32)`,
                    strokeWidth: 3,
                  }),
                  (0, j.jsx)(_, {
                    "data-hyperopia-element": `object-right-branch`,
                    from: { x: 0, y: 12 },
                    to: { x: 8, y: 4 },
                    variant: `solidAccent`,
                    color: `var(--green-700, #075f32)`,
                    strokeWidth: 3,
                  }),
                ],
              }),
              !o &&
                (0, j.jsx)(X, {
                  dataLayout: `object-label`,
                  x: h,
                  y: 244,
                  width: 80,
                  height: 44,
                  children: l,
                }),
              (0, j.jsx)(`path`, {
                "data-hyperopia-layout": `eye`,
                d: `M 160 80 C 136 96 128 124 128 152 C 128 180 136 208 160 224 C 216 248 296 232 336 184 C 344 176 344 128 336 120 C 296 72 216 56 160 80 Z`,
                fill: `url(#${i})`,
                stroke: `var(--text-primary)`,
                strokeWidth: `2`,
                strokeLinejoin: `round`,
              }),
              (0, j.jsx)(`path`, {
                d: `M 160 88 C 144 104 136 128 136 152 C 136 176 144 200 160 216`,
                fill: `none`,
                stroke: J,
                strokeWidth: `5`,
                strokeLinecap: `round`,
                opacity: `0.7`,
              }),
              (0, j.jsx)(`path`, {
                d: `M 168 112 C 160 128 160 140 160 152 C 160 164 160 176 168 192`,
                fill: `none`,
                stroke: Y,
                strokeWidth: `8`,
                strokeLinecap: `round`,
              }),
              (0, j.jsx)(`rect`, {
                x: `164`,
                y: `136`,
                width: `8`,
                height: `32`,
                rx: `4`,
                fill: `var(--text-primary)`,
              }),
              (0, j.jsx)(`ellipse`, {
                cx: L,
                cy: N,
                rx: `12`,
                ry: `48`,
                fill: `url(#${a})`,
                stroke: G,
                strokeWidth: `2`,
              }),
              (0, j.jsx)(`path`, {
                "data-hyperopia-element": `retina`,
                d: `M 304 88 C 328 104 336 128 336 152 C 336 176 328 200 304 216`,
                fill: `none`,
                stroke: `var(--red-500, #e02e2a)`,
                strokeWidth: `5`,
                strokeLinecap: `round`,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `upper-ray`,
                from: { x: y, y: N },
                to: { x: L, y: 122 },
                variant: `solidAccent`,
                color: G,
                strokeWidth: 3,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `upper-retina-ray`,
                from: { x: L, y: 122 },
                to: { x: z, y: N - v },
                variant: `solidAccent`,
                color: G,
                strokeWidth: 3,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `lower-ray`,
                from: { x: y, y: N },
                to: { x: L, y: 182 },
                variant: `solidAccent`,
                color: G,
                strokeWidth: 3,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `lower-retina-ray`,
                from: { x: L, y: 182 },
                to: { x: z, y: N + v },
                variant: `solidAccent`,
                color: G,
                strokeWidth: 3,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `upper-focus-guide`,
                from: { x: z, y: N - v },
                to: { x: g, y: N },
                variant: `guideDashed`,
                color: G,
                strokeWidth: 3,
                opacity: 1,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `lower-focus-guide`,
                from: { x: z, y: N + v },
                to: { x: g, y: N },
                variant: `guideDashed`,
                color: G,
                strokeWidth: 3,
                opacity: 1,
              }),
              (0, j.jsx)(_, {
                "data-hyperopia-element": `retinal-blur`,
                from: { x: z, y: N - b / 2 },
                to: { x: z, y: N + b / 2 },
                variant: `solidAccent`,
                color: K,
                strokeWidth: 7,
              }),
              (0, j.jsx)(`circle`, {
                "data-hyperopia-element": `focus`,
                cx: g,
                cy: N,
                r: `6`,
                fill: K,
              }),
              !o &&
                (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsx)(_, {
                      "data-hyperopia-element": `retina-callout`,
                      from: { x: B, y: V },
                      to: { x: B, y: 236 },
                      variant: `solidAccent`,
                      color: `var(--red-500, #e02e2a)`,
                      strokeWidth: 1.5,
                    }),
                    (0, j.jsx)(X, {
                      dataLayout: `retina-label`,
                      x: 248,
                      y: 244,
                      width: 112,
                      height: 44,
                      children: u,
                    }),
                    (0, j.jsx)(_, {
                      "data-hyperopia-element": `focus-callout`,
                      from: { x: g, y: 142 },
                      to: { x: g, y: 80 },
                      variant: `solidAccent`,
                      color: K,
                      strokeWidth: 1.5,
                    }),
                    (0, j.jsx)(X, {
                      dataLayout: `focus-label`,
                      x: 288,
                      y: 56,
                      width: 88,
                      height: 24,
                      horizontalAlignment: `end`,
                      children: d,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
re();
export {
  ee as HyperopiaCaption,
  te as HyperopiaControls,
  ne as HyperopiaVisualization,
};
//# sourceMappingURL=visualization-e5cc1f16b3f8.js.map
