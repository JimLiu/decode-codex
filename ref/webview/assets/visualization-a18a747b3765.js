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
import { n as h, t as g } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as _,
  i as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-cb61e61a81ef.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`image-icon-book-v1@3x-fca485544934.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    (w(), (T = { book: { colorMode: `semantic`, source: C } }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (o(),
      (D = r()),
      t(),
      s(),
      d(),
      p(),
      h(),
      E(),
      y(),
      (O = i()),
      (k = { width: 384, height: 320 }),
      (A = 128),
      (j = 160),
      (M = 332),
      (N = 320),
      (P = 88),
      (F = 104),
      (I = 40),
      (L = 48),
      (R = `var(--yellow-400, #e5a000)`),
      (z = `var(--text-primary)`),
      (B = `var(--text-secondary)`),
      (V = `var(--green-500, #168a55)`),
      (H = `var(--orange-500, #d66a1f)`),
      (U = `color-mix(in srgb, var(--blue-300, #78bdf2) 48%, transparent)`),
      (W = `color-mix(in srgb, var(--blue-100, #dceeff) 36%, var(--bg-primary))`),
      (G = ({
        x: e,
        y: t,
        width: n,
        height: r,
        text: i,
        color: a,
        align: o = `center`,
        className: s,
        locale: c,
        region: l,
      }) => {
        "use forget";
        return (0, O.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          "data-i18n-region": l,
          style: { overflow: `visible` },
          children: (0, O.jsx)(`div`, {
            className: s,
            dir: `auto`,
            lang: c,
            style: {
              alignItems: `center`,
              color: a,
              display: `flex`,
              height: `100%`,
              hyphens: `auto`,
              justifyContent: o,
              overflowWrap: `break-word`,
              textAlign: o,
              whiteSpace: `normal`,
              width: `100%`,
            },
            children: i,
          }),
        });
      }),
      (K = (e, t) =>
        t === `typical`
          ? e.formatMessage({
              id: `learningBlock.presbyopia.condition.typical`,
              defaultMessage: `Typical`,
            })
          : e.formatMessage({
              id: `learningBlock.presbyopia.condition.presbyopia`,
              defaultMessage: `Presbyopic`,
            })),
      (q = (e, t) =>
        t === `typical`
          ? e.formatMessage({
              id: `learningBlock.presbyopia.conditionDescription.typical`,
              defaultMessage: `Typical lens`,
            })
          : e.formatMessage({
              id: `learningBlock.presbyopia.conditionDescription.presbyopia`,
              defaultMessage: `Presbyopic lens`,
            })),
      (J = (e, t) => {
        switch (t) {
          case `near`:
            return e.formatMessage({
              id: `learningBlock.presbyopia.distance.near`,
              defaultMessage: `Near object`,
            });
          case `far`:
            return e.formatMessage({
              id: `learningBlock.presbyopia.distance.far`,
              defaultMessage: `Farther object`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.presbyopia.distance.middle`,
              defaultMessage: `Intermediate object`,
            });
        }
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = _(e).isClear
            ? t.formatMessage({
                id: `learningBlock.presbyopia.caption.clear`,
                defaultMessage: `Focus on the retina creates a clear image.`,
              })
            : t.formatMessage({
                id: `learningBlock.presbyopia.caption.blurry`,
                defaultMessage: `Focus behind the retina blurs the image.`,
              });
        return (0, O.jsx)(u, { children: (0, O.jsx)(c, { children: r }) });
      }),
      (X = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = _(e),
          o = r.formatMessage({
            id: `learningBlock.presbyopia.control.condition`,
            defaultMessage: `Lens`,
          }),
          s = r.formatMessage({
            id: `learningBlock.presbyopia.control.objectDistance`,
            defaultMessage: `Object distance`,
          }),
          c = J(r, i.distanceCategory),
          u = r.formatMessage(
            {
              id: `learningBlock.presbyopia.control.objectDistanceValue`,
              defaultMessage: `{distanceCategory}, {distanceCm, number} {unit}`,
            },
            {
              distanceCategory: c,
              distanceCm: i.safeValues.objectDistanceCentimeters,
              unit: `cm`,
            },
          );
        return (0, O.jsxs)(l, {
          children: [
            (0, O.jsx)(f, {
              inputs: [
                {
                  ariaLabel: o,
                  variable: o,
                  variableFormat: `text`,
                  ...S,
                  value: v.indexOf(i.safeValues.condition),
                  options: v.map((e, t) => ({
                    value: t,
                    label: K(r, e),
                    ariaLabel: q(r, e),
                  })),
                  onChange: (e) => {
                    (0, D.startTransition)(() => {
                      t(
                        (t) =>
                          x({
                            ...t,
                            condition: v[e] ?? i.safeValues.condition,
                          }),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
            (0, O.jsx)(f, {
              inputs: [
                {
                  variable: s,
                  variableFormat: `text`,
                  unit: `cm`,
                  ...b,
                  value: i.safeValues.objectDistanceCentimeters,
                  ariaValueText: u,
                  onChange: (e) => {
                    (0, D.startTransition)(() => {
                      t(
                        (t) => x({ ...t, objectDistanceCentimeters: e }),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = n(),
          i = (0, D.useDeferredValue)(e),
          a = (0, D.useMemo)(
            () => _(i),
            [i.condition, i.objectDistanceCentimeters],
          ),
          o = t === `thumbnail`,
          s = `presbyopia-blur-${(0, D.useId)().replace(/:/g, ``)}`,
          c = M + a.focusOffset,
          l =
            (a.safeValues.objectDistanceCentimeters - b.min) / (b.max - b.min),
          u = I - l * 24,
          d = Math.round(u / 4) * 4,
          f = d + L,
          p = 96 + 32 * (172 / (c - j)),
          h = 160 + -32 * (172 / (c - j)),
          v = a.isClear ? V : H,
          y = q(r, a.safeValues.condition),
          x = J(r, a.distanceCategory),
          S = a.isClear
            ? r.formatMessage({
                id: `learningBlock.presbyopia.focus.onRetina`,
                defaultMessage: `Focus on retina`,
              })
            : r.formatMessage({
                id: `learningBlock.presbyopia.focus.behindRetina`,
                defaultMessage: `Focus behind retina`,
              }),
          C = a.isClear
            ? r.formatMessage({
                id: `learningBlock.presbyopia.clarity.clear`,
                defaultMessage: `Clear`,
              })
            : r.formatMessage({
                id: `learningBlock.presbyopia.clarity.blurry`,
                defaultMessage: `Blurry`,
              }),
          w = r.formatMessage({
            id: `learningBlock.presbyopia.diagram.lens`,
            defaultMessage: `Lens`,
          }),
          E = r.formatMessage({
            id: `learningBlock.presbyopia.diagram.retina`,
            defaultMessage: `Retina`,
          }),
          K = r.formatMessage({
            id: `learningBlock.presbyopia.diagram.whatYouSee`,
            defaultMessage: `What you see`,
          }),
          Y = r.formatMessage(
            {
              id: `learningBlock.presbyopia.visualizationAriaLabel`,
              defaultMessage: `{condition}, {distance}, {distanceCm, plural, one {# centimeter} other {# centimeters}} away. {focusResult}. The simulated view is {clarity}.`,
            },
            {
              condition: y,
              distance: x,
              distanceCm: a.safeValues.objectDistanceCentimeters,
              focusResult: S,
              clarity: C,
            },
          ),
          X = [
            `M ${j} 96`,
            `C ${j - a.lensBulge} 104,`,
            `${j - a.lensBulge} 152,`,
            `${j} 160`,
            `C ${j + a.lensBulge} 152,`,
            `${j + a.lensBulge} 104,`,
            `${j} 96`,
            `Z`,
          ].join(` `);
        return (0, O.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center${o ? `` : ` learning-block-wide-safe-spacing p-6`}`,
          "data-presbyopia-visualization-frame": o ? `thumbnail` : `standard`,
          children: (0, O.jsxs)(`svg`, {
            viewBox: o ? `0 32 ${k.width} 192` : `0 0 ${k.width} ${k.height}`,
            width: `100%`,
            height: `100%`,
            role: `img`,
            "aria-label": Y,
            className: `h-full w-full max-w-[440px]`,
            "data-presbyopia-visualization": o ? `thumbnail` : `standard`,
            children: [
              (0, O.jsx)(`defs`, {
                children: (0, O.jsx)(`filter`, {
                  id: s,
                  x: `-40%`,
                  y: `-40%`,
                  width: `180%`,
                  height: `180%`,
                  children: (0, O.jsx)(`feGaussianBlur`, {
                    stdDeviation: a.blurAmount,
                  }),
                }),
              }),
              (0, O.jsx)(`path`, {
                d: `M ${F} ${A} C 112 72, 200 48, 280 72 C 328 88, 352 104, 352 ${A} C 352 152, 328 168, 280 184 C 200 208, 112 184, ${F} ${A} Z`,
                fill: W,
              }),
              (0, O.jsx)(`path`, {
                d: `M 112 86 C 94 103, 94 153, 112 170 L 114 166 C 100 151, 100 105, 114 90 Z`,
                fill: `color-mix(in srgb, var(--blue-400, #3b8dcc) 65%, transparent)`,
              }),
              (0, O.jsx)(`path`, {
                d: `M 135 84 C 123 103, 123 153, 135 172 L 142 165 C 134 151, 134 105, 142 91 Z`,
                fill: `var(--brown-500, #9a6843)`,
              }),
              (0, O.jsx)(m, {
                from: { x: 136, y: A },
                to: { x: 152, y: A },
                variant: `solidNeutral`,
                color: z,
                strokeWidth: 8,
              }),
              (0, O.jsx)(`path`, {
                d: X,
                "data-presbyopia-element": `lens`,
                fill: U,
                style: { transition: `d 260ms ease` },
              }),
              (0, O.jsx)(`path`, {
                d: `M 320 86 C 338 103, 338 153, 320 170 L 316 166 C 330 151, 330 105, 316 90 Z`,
                "data-presbyopia-element": `retina`,
                fill: `var(--red-400, #d76161)`,
              }),
              (0, O.jsxs)(`g`, {
                transform: `translate(${d} 0)`,
                "data-presbyopia-element": `object`,
                style: { transition: `transform 220ms ease` },
                children: [
                  o
                    ? (0, O.jsxs)(O.Fragment, {
                        children: [
                          (0, O.jsx)(`path`, {
                            d: `M 0 96 Q 12 88 24 96 L 24 160 Q 12 152 0 160 Z`,
                            fill: `color-mix(in srgb, var(--blue-400, #4a9ad4) 35%, transparent)`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M 24 96 Q 36 88 48 96 L 48 160 Q 36 152 24 160 Z`,
                            fill: `color-mix(in srgb, var(--blue-400, #4a9ad4) 35%, transparent)`,
                          }),
                          (0, O.jsx)(m, {
                            from: { x: 24, y: 96 },
                            to: { x: 24, y: 160 },
                            color: `var(--blue-500, #287cb7)`,
                            strokeWidth: 2,
                          }),
                        ],
                      })
                    : (0, O.jsx)(g, {
                        asset: T.book,
                        x: 0,
                        y: 94,
                        width: L,
                        height: 68,
                      }),
                  (0, O.jsx)(`text`, {
                    x: 24,
                    y: 136,
                    textAnchor: `middle`,
                    className: `text-xs font-semibold`,
                    fill: z,
                    children: `A`,
                  }),
                ],
              }),
              (0, O.jsx)(m, {
                from: { x: f, y: A },
                to: { x: j, y: 96 },
                color: R,
                strokeWidth: 2.4,
                "data-presbyopia-element": `upper-ray-incoming`,
              }),
              (0, O.jsx)(m, {
                from: { x: j, y: 96 },
                to: { x: M, y: p },
                color: R,
                strokeWidth: 2.4,
                "data-presbyopia-element": `upper-ray`,
              }),
              (0, O.jsx)(m, {
                from: { x: f, y: A },
                to: { x: j, y: 160 },
                color: R,
                strokeWidth: 2.4,
                "data-presbyopia-element": `lower-ray-incoming`,
              }),
              (0, O.jsx)(m, {
                from: { x: j, y: 160 },
                to: { x: M, y: h },
                color: R,
                strokeWidth: 2.4,
                "data-presbyopia-element": `lower-ray`,
              }),
              (0, O.jsx)(m, {
                from: { x: f, y: A },
                to: { x: M, y: A },
                color: R,
                strokeWidth: 2.4,
                opacity: 0.55,
                "data-presbyopia-element": `central-ray`,
              }),
              a.isClear
                ? null
                : (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(m, {
                        from: { x: M, y: p },
                        to: { x: c, y: A },
                        variant: `guideDashed`,
                        color: R,
                        strokeWidth: 2.4,
                        opacity: 0.75,
                        "data-presbyopia-element": `upper-ray-extension`,
                      }),
                      (0, O.jsx)(m, {
                        from: { x: M, y: h },
                        to: { x: c, y: A },
                        variant: `guideDashed`,
                        color: R,
                        strokeWidth: 2.4,
                        opacity: 0.75,
                        "data-presbyopia-element": `lower-ray-extension`,
                      }),
                    ],
                  }),
              a.isClear
                ? null
                : (0, O.jsx)(m, {
                    from: { x: M, y: A - a.retinalSpread },
                    to: { x: M, y: A + a.retinalSpread },
                    "data-presbyopia-element": `retinal-light-spread`,
                    color: R,
                    strokeWidth: 5,
                    opacity: 0.72,
                  }),
              (0, O.jsx)(`circle`, {
                cx: c,
                cy: A,
                "data-presbyopia-element": `focus-point`,
                r: a.isClear ? 4.5 : 4,
                fill: v,
              }),
              o
                ? null
                : (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(m, {
                        from: { x: j, y: 184 },
                        to: { x: j, y: 160 },
                        "data-presbyopia-element": `lens-callout`,
                        variant: `solidNeutral`,
                        color: B,
                      }),
                      (0, O.jsx)(G, {
                        x: 96,
                        y: 188,
                        width: 128,
                        height: 40,
                        text: w,
                        color: B,
                        className: `text-xs`,
                        locale: r.locale,
                        region: `lens-label`,
                      }),
                      (0, O.jsx)(m, {
                        from: { x: 304, y: 60 },
                        to: { x: N, y: P },
                        "data-presbyopia-element": `retina-callout`,
                        variant: `solidNeutral`,
                        color: B,
                      }),
                      (0, O.jsx)(G, {
                        x: 240,
                        y: 16,
                        width: 128,
                        height: 40,
                        text: E,
                        color: B,
                        className: `text-xs`,
                        locale: r.locale,
                        region: `retina-label`,
                      }),
                      (0, O.jsx)(`g`, {
                        transform: `translate(16 240)`,
                        children: (0, O.jsx)(`text`, {
                          x: 72,
                          y: 64,
                          textAnchor: `middle`,
                          className: `text-xs font-semibold`,
                          fill: z,
                          filter: `url(#${s})`,
                          children: `A`,
                        }),
                      }),
                      (0, O.jsx)(G, {
                        x: 16,
                        y: 228,
                        width: 144,
                        height: 48,
                        text: K,
                        color: B,
                        className: `text-xs font-semibold`,
                        locale: r.locale,
                        region: `perception-label`,
                      }),
                      (0, O.jsx)(`g`, {
                        transform: `translate(192 252)`,
                        children: (0, O.jsx)(`circle`, {
                          cx: 0,
                          cy: 0,
                          r: 4,
                          fill: v,
                        }),
                      }),
                      (0, O.jsx)(G, {
                        x: 208,
                        y: 224,
                        width: 160,
                        height: 56,
                        text: S,
                        color: z,
                        align: `start`,
                        className: `text-xs font-semibold`,
                        locale: r.locale,
                        region: `focus-label`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
Q();
export {
  Y as PresbyopiaCaption,
  X as PresbyopiaControls,
  Z as PresbyopiaVisualization,
};
//# sourceMappingURL=visualization-a18a747b3765.js.map
