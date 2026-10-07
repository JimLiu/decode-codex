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
import { i as f, r as ee } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as te, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as v,
  i as ne,
  n as y,
  o as re,
  r as b,
  s as x,
  t as ie,
} from "./model-5fdcbc5a8461.js";
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-cloud-v1@3x-895fcf56f38a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function ae() {
  return (ae = e(() => {
    w =
      `` +
      new URL(
        `image-icon-dry-shrub-v1@3x-ba675050ff20.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-tree-healthy-v1@3x-e3875719925c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    (C(),
      ae(),
      E(),
      (D = {
        cloud: { colorMode: `semantic`, source: S },
        dryShrub: { colorMode: `semantic`, source: w },
        tree: { colorMode: `semantic`, source: T },
      }));
  }))();
}
var k,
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
  oe,
  se,
  ce;
function le() {
  return (le = e(() => {
    (s(),
      (k = i()),
      n(),
      c(),
      p(),
      g(),
      te(),
      O(),
      re(),
      f(),
      (A = a()),
      (j = { x: -4, y: -4, width: 392, height: 300 }),
      (M = { x: -4, y: -28, width: 392, height: 330 }),
      (N = `var(--text-primary, #0d0d0d)`),
      (P = `var(--text-secondary, #5d5d5d)`),
      (F = `var(--blue-400, #0285ff)`),
      (I = `var(--gray-500, #737373)`),
      (L = `var(--gray-300, #b4b4b4)`),
      (R = `var(--green-500, #00a240)`),
      (z = `var(--green-300, #33bd6a)`),
      (B = `var(--orange-300, #ffb366)`),
      (V = `var(--orange-500, #f26d21)`),
      (H = `var(--gray-100, #ececec)`),
      (U = `var(--blue-500, #006dd7)`),
      (W = `var(--blue-600, #0055ad)`),
      (G = `var(--orange-600, #c94d0c)`),
      (K = (e) => Array.from(e).length * 12 * 0.62),
      (q = ({ maxWidth: e, measuredWidth: t }) =>
        !Number.isFinite(t) || t <= e ? {} : { textLength: e }),
      (J = ({ children: e, maxWidth: t, ...n }) => {
        let r = (0, k.useRef)(null),
          [i, a] = (0, k.useState)(() =>
            q({ maxWidth: t, measuredWidth: K(e) }),
          );
        return (
          (0, k.useEffect)(() => {
            let e = r.current,
              n = e?.parentElement;
            if (!e || !n) return;
            let i = e.cloneNode(!0);
            (i.setAttribute(`aria-hidden`, `true`),
              i.setAttribute(`visibility`, `hidden`),
              i.removeAttribute(`textLength`),
              i.removeAttribute(`lengthAdjust`),
              n.appendChild(i));
            let o = q({
              maxWidth: t,
              measuredWidth: i.getComputedTextLength(),
            });
            (i.remove(), a((e) => (e.textLength === o.textLength ? e : o)));
          }, [e, t]),
          (0, A.jsx)(`text`, {
            ...n,
            ref: r,
            "data-max-width": t,
            lengthAdjust: i.textLength ? `spacingAndGlyphs` : void 0,
            textLength: i.textLength,
            children: e,
          })
        );
      }),
      (Y = ({ activeStage: e, children: t, stage: n }) =>
        (0, A.jsx)(`g`, {
          "aria-hidden": `true`,
          opacity: +(e === n),
          style: { transition: `opacity 180ms ease-out` },
          children: t,
        })),
      (X = ({ color: e, dashed: t = !1, points: n, strokeWidth: r }) =>
        (0, A.jsx)(`g`, {
          children: n.slice(1).map((i, a) => {
            let o =
              a === n.length - 2
                ? `roundedArrowAccent`
                : t
                  ? `guideDashed`
                  : `solidAccent`;
            return (0, A.jsx)(
              h,
              {
                from: n[a],
                to: i,
                variant: o,
                color: e,
                dashArray: t ? `5 6` : void 0,
                opacity: 1,
                strokeWidth: r,
                arrowHeadLength: 10,
                arrowHeadHalfWidth: 8,
              },
              `${i.x}-${i.y}`,
            );
          }),
        })),
      (Z = ({ illustrated: e = !1, x: t = 0, y: n = 0 }) =>
        (0, A.jsx)(`g`, {
          transform: `translate(${t} ${n})`,
          children: e
            ? (0, A.jsx)(_, { asset: D.cloud, height: 52, width: 88 })
            : (0, A.jsx)(`path`, {
                d: `M0 32c0-9 7-16 16-17C19 6 27 0 37 0c12 0 22 8 25 19 2-1 5-2 8-2 10 0 18 8 18 18S80 52 70 52H17C8 52 0 44 0 32Z`,
                fill: H,
              }),
        })),
      (Q = ({ illustrated: e = !1, x: t, y: n, scale: r = 1 }) =>
        (0, A.jsx)(`g`, {
          "data-rain-shadow-element": `windward-tree`,
          transform: `translate(${t - 8 * r} ${n - 33 * r}) scale(${r})`,
          children: e
            ? (0, A.jsx)(_, {
                asset: D.tree,
                height: 35,
                width: 19,
                x: -1,
                y: -1,
              })
            : (0, A.jsxs)(A.Fragment, {
                children: [
                  (0, A.jsx)(`path`, {
                    d: `M0 19 8 0l8 19c0 5-4 8-8 8s-8-3-8-8Z`,
                    fill: R,
                  }),
                  (0, A.jsx)(`rect`, {
                    x: 7,
                    y: 25,
                    width: 2,
                    height: 8,
                    rx: 1,
                    fill: P,
                  }),
                ],
              }),
        })),
      ($ = ({ illustrated: e = !1, x: t, y: n, scale: r = 1 }) =>
        (0, A.jsx)(`g`, {
          "data-rain-shadow-element": `leeward-plant`,
          transform: `translate(${t - 7 * r} ${n - 18 * r}) scale(${r})`,
          children: e
            ? (0, A.jsx)(_, {
                asset: D.dryShrub,
                height: 33,
                width: 22,
                x: -4,
                y: -15,
              })
            : (0, A.jsxs)(A.Fragment, {
                children: [
                  (0, A.jsx)(h, {
                    from: { x: 7, y: 18 },
                    to: { x: 7, y: 4 },
                    color: V,
                    strokeWidth: 1.5,
                  }),
                  (0, A.jsx)(h, {
                    from: { x: 7, y: 10 },
                    to: { x: 2, y: 6 },
                    color: V,
                    strokeWidth: 1.5,
                  }),
                  (0, A.jsx)(h, {
                    from: { x: 7, y: 14 },
                    to: { x: 13, y: 9 },
                    color: V,
                    strokeWidth: 1.5,
                  }),
                  (0, A.jsx)(h, {
                    from: { x: 1, y: 18 },
                    to: { x: 13, y: 18 },
                    color: V,
                    strokeWidth: 1.5,
                  }),
                ],
              }),
        })),
      (oe = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, A.jsx)(d, {
          children: (0, A.jsx)(l, { children: ne(e, t) }),
        });
      }),
      (se = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = ee(i),
          s = x(e),
          c = b(s),
          l = i.formatMessage({
            id: `learningBlock.rainShadow.stageSelectorLabel`,
            defaultMessage: `Stage`,
          });
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.rainShadow.controlsDescription`,
            defaultMessage: `Move the stage slider to follow moist ocean air up a mountain and see how a dry rain shadow forms on the other side.`,
          }),
          children: (0, A.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, A.jsx)(m, {
              inputs: [
                {
                  ariaLabel: l,
                  ariaValueText: v(c, i),
                  min: y.min + 1,
                  max: y.max + 1,
                  step: y.step,
                  sliderStyle: `stepped`,
                  value: s.stageIndex + 1,
                  onChange: (e) =>
                    n(
                      x({ stageIndex: Math.round(e) - 1 }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  ...a,
                },
              ],
            }),
          }),
        });
      }),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, k.useId)().replace(/:/g, ``),
          a = x(e),
          o = b(a),
          s = v(o, n),
          c = t === `thumbnail`,
          l = c ? M : j,
          u = a.stageIndex >= 2,
          d = a.stageIndex >= 3,
          f = n.formatMessage({
            id: `learningBlock.rainShadow.label.ocean`,
            defaultMessage: `Ocean`,
          }),
          ee = n.formatMessage({
            id: `learningBlock.rainShadow.label.windward`,
            defaultMessage: `Windward side`,
          }),
          p = n.formatMessage({
            id: `learningBlock.rainShadow.label.leeward`,
            defaultMessage: `Leeward side`,
          }),
          m = n.formatMessage({
            id: `learningBlock.rainShadow.label.moistAir`,
            defaultMessage: `Warm, moist air`,
          }),
          te = n.formatMessage({
            id: `learningBlock.rainShadow.label.airCools`,
            defaultMessage: `Rising air cools`,
          }),
          g = n.formatMessage({
            id: `learningBlock.rainShadow.label.dryAir`,
            defaultMessage: `Descending air warms`,
          }),
          _ = n.formatMessage(
            {
              id: `learningBlock.rainShadow.visualizationAriaLabel`,
              defaultMessage: `Rain shadow effect, stage {stageNumber} of {stageCount}: {stageTitle}.`,
            },
            {
              stageNumber: a.stageIndex + 1,
              stageCount: ie.length,
              stageTitle: s,
            },
          );
        return (0, A.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${c ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, A.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `${l.x} ${l.y} ${l.width} ${l.height}`,
            role: `img`,
            "aria-label": _,
            className: `h-full w-full max-w-[560px]`,
            "data-rain-shadow-stage": a.stageIndex + 1,
            children: [
              (0, A.jsx)(`defs`, {
                children: (0, A.jsxs)(`linearGradient`, {
                  id: `${i}-mountain`,
                  x1: `0`,
                  y1: `0`,
                  x2: `1`,
                  y2: `1`,
                  children: [
                    (0, A.jsx)(`stop`, { offset: `0`, stopColor: L }),
                    (0, A.jsx)(`stop`, { offset: `1`, stopColor: I }),
                  ],
                }),
              }),
              (0, A.jsx)(`path`, {
                d: `M24 216h64c16 0 24 8 32 24H24Z`,
                fill: F,
                opacity: 0.9,
              }),
              (0, A.jsx)(`path`, {
                d: `M64 240c48-32 88-88 120-152 4-8 12-8 16 0 32 64 72 120 120 152Z`,
                fill: `url(#${i}-mountain)`,
              }),
              (0, A.jsx)(`path`, {
                d: `M64 240c48-32 88-88 120-152 2-4 5-6 8-6v158Z`,
                fill: z,
                opacity: u ? 0.78 : 0,
                style: { transition: `opacity 180ms ease-out` },
              }),
              (0, A.jsx)(`path`, {
                d: `M192 82c3 0 6 2 8 6 32 64 72 120 120 152H192Z`,
                fill: B,
                opacity: d ? 0.76 : 0,
                style: { transition: `opacity 180ms ease-out` },
              }),
              (0, A.jsxs)(`g`, {
                "aria-hidden": `true`,
                opacity: +!!u,
                style: { transition: `opacity 180ms ease-out` },
                children: [
                  (0, A.jsx)(Q, {
                    illustrated: !c,
                    x: 92,
                    y: 219,
                    scale: 0.64,
                  }),
                  (0, A.jsx)(Q, {
                    illustrated: !c,
                    x: 124,
                    y: 184,
                    scale: 0.56,
                  }),
                  (0, A.jsx)(Q, {
                    illustrated: !c,
                    x: 147,
                    y: 152,
                    scale: 0.48,
                  }),
                  (0, A.jsx)(Q, {
                    illustrated: !c,
                    x: 166,
                    y: 122,
                    scale: 0.4,
                  }),
                ],
              }),
              (0, A.jsxs)(`g`, {
                "aria-hidden": `true`,
                opacity: +!!d,
                style: { transition: `opacity 180ms ease-out` },
                children: [
                  (0, A.jsx)($, {
                    illustrated: !c,
                    x: 210,
                    y: 107,
                    scale: 0.4,
                  }),
                  (0, A.jsx)($, {
                    illustrated: !c,
                    x: 237,
                    y: 152,
                    scale: 0.48,
                  }),
                  (0, A.jsx)($, {
                    illustrated: !c,
                    x: 266,
                    y: 191,
                    scale: 0.56,
                  }),
                  (0, A.jsx)($, {
                    illustrated: !c,
                    x: 295,
                    y: 220,
                    scale: 0.64,
                  }),
                ],
              }),
              c
                ? null
                : (0, A.jsxs)(`g`, {
                    fill: P,
                    "aria-hidden": `true`,
                    children: [
                      (0, A.jsx)(J, {
                        className: `text-xs`,
                        x: 48,
                        y: 232,
                        textAnchor: `middle`,
                        maxWidth: 48,
                        "data-i18n-label": `ocean`,
                        children: f,
                      }),
                      (0, A.jsx)(J, {
                        className: `text-xs`,
                        x: 128,
                        y: 264,
                        textAnchor: `middle`,
                        maxWidth: 104,
                        "data-i18n-label": `windward`,
                        children: ee,
                      }),
                      (0, A.jsx)(J, {
                        className: `text-xs`,
                        x: 256,
                        y: 264,
                        textAnchor: `middle`,
                        maxWidth: 104,
                        "data-i18n-label": `leeward`,
                        children: p,
                      }),
                    ],
                  }),
              (0, A.jsxs)(Y, {
                activeStage: o,
                stage: `moist-air-rises`,
                children: [
                  (0, A.jsxs)(`g`, {
                    fill: U,
                    children: [
                      (0, A.jsx)(`circle`, { cx: 56, cy: 200, r: 4 }),
                      (0, A.jsx)(`circle`, { cx: 72, cy: 192, r: 3 }),
                      (0, A.jsx)(`circle`, { cx: 88, cy: 200, r: 4 }),
                    ],
                  }),
                  (0, A.jsx)(`g`, {
                    "data-rain-shadow-element": `moist-airflow`,
                    children: (0, A.jsx)(X, {
                      color: U,
                      points: [
                        { x: 64, y: 184 },
                        { x: 84, y: 181 },
                        { x: 104, y: 174 },
                        { x: 124, y: 160 },
                        { x: 142, y: 141 },
                        { x: 156, y: 121 },
                        { x: 168, y: 104 },
                      ],
                      strokeWidth: 7,
                    }),
                  }),
                  c
                    ? null
                    : (0, A.jsx)(`g`, {
                        "aria-hidden": `true`,
                        fill: N,
                        children: (0, A.jsx)(J, {
                          className: `text-xs font-semibold`,
                          x: 88,
                          y: 144,
                          textAnchor: `middle`,
                          maxWidth: 112,
                          "data-i18n-label": `moist-air`,
                          children: m,
                        }),
                      }),
                ],
              }),
              (0, A.jsxs)(Y, {
                activeStage: o,
                stage: `clouds-form`,
                children: [
                  (0, A.jsx)(`g`, {
                    "data-rain-shadow-element": `cooling-airflow`,
                    children: (0, A.jsx)(X, {
                      color: U,
                      dashed: !0,
                      points: [
                        { x: 104, y: 184 },
                        { x: 120, y: 171 },
                        { x: 136, y: 153 },
                        { x: 150, y: 134 },
                        { x: 164, y: 112 },
                        { x: 176, y: 92 },
                      ],
                      strokeWidth: 3,
                    }),
                  }),
                  (0, A.jsx)(Z, { illustrated: !c, x: 112, y: 32 }),
                  c
                    ? null
                    : (0, A.jsx)(`g`, {
                        "aria-hidden": `true`,
                        fill: N,
                        children: (0, A.jsx)(J, {
                          className: `text-xs font-semibold`,
                          x: 288,
                          y: 72,
                          textAnchor: `middle`,
                          maxWidth: 136,
                          "data-i18n-label": `air-cools`,
                          children: te,
                        }),
                      }),
                ],
              }),
              (0, A.jsxs)(Y, {
                activeStage: o,
                stage: `rain-falls`,
                children: [
                  (0, A.jsx)(Z, { illustrated: !c, x: 112, y: 32 }),
                  (0, A.jsx)(`g`, {
                    children: [
                      [128, 96],
                      [144, 96],
                      [160, 96],
                      [176, 96],
                      [136, 120],
                      [152, 120],
                      [168, 120],
                      [184, 120],
                    ].map(([e, t]) =>
                      (0, A.jsx)(
                        h,
                        {
                          from: { x: e, y: t },
                          to: { x: e - 8, y: t + 16 },
                          color: W,
                          strokeWidth: 3,
                        },
                        `${e}-${t}`,
                      ),
                    ),
                  }),
                ],
              }),
              (0, A.jsxs)(Y, {
                activeStage: o,
                stage: `dry-air-descends`,
                children: [
                  (0, A.jsx)(`g`, {
                    "data-rain-shadow-element": `descending-airflow`,
                    children: (0, A.jsx)(X, {
                      color: G,
                      points: [
                        { x: 210, y: 94 },
                        { x: 225, y: 110 },
                        { x: 238, y: 128 },
                        { x: 250, y: 146 },
                        { x: 270, y: 160 },
                        { x: 290, y: 172 },
                        { x: 312, y: 180 },
                      ],
                      strokeWidth: 7,
                    }),
                  }),
                  c
                    ? null
                    : (0, A.jsx)(`g`, {
                        "aria-hidden": `true`,
                        fill: N,
                        children: (0, A.jsx)(J, {
                          className: `text-xs font-semibold`,
                          x: 288,
                          y: 64,
                          textAnchor: `middle`,
                          maxWidth: 144,
                          "data-i18n-label": `dry-air`,
                          children: g,
                        }),
                      }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
le();
export {
  oe as RainShadowCaption,
  se as RainShadowControls,
  ce as RainShadowVisualization,
};
//# sourceMappingURL=visualization-17f58d4ca8f5.js.map
