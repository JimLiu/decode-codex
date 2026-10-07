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
import { n as v, t as y } from "./type-d92a49fbb130.js";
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
      (S = 416),
      (C = S),
      (w = (e, t, n) => Math.min(Math.max(e, t), n)),
      (T = (e) => ({
        objectDistanceMeters:
          typeof e.objectDistanceMeters == `number` &&
          Number.isFinite(e.objectDistanceMeters)
            ? w(e.objectDistanceMeters, x.min, x.max)
            : x.defaultValue,
      })),
      (E = (e) => {
        let t =
            (T({ objectDistanceMeters: e }).objectDistanceMeters - x.min) /
            (x.max - x.min),
          n = C - t ** 1.25 * 64,
          r = 120 - t * 80;
        return { distanceRatio: t, focusX: n, focusError: S - n, objectX: r };
      }),
      (D = (e) => (e <= 1 ? `clear` : e <= 24 ? `clearer` : `blurry`)),
      (O = (e) => {
        let t = T({ objectDistanceMeters: e }).objectDistanceMeters;
        return t <= x.min ? `farPoint` : t < 4.25 ? `farther` : `distant`;
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (f(),
      s(),
      (A = i()),
      n(),
      c(),
      m(),
      g(),
      k(),
      (j = a()),
      (M = { width: 480, height: 352 }),
      (N = 152),
      (P = 240),
      (F = 416),
      (I = 12.24),
      (L = `M 184 112 C 224 72 360 72 424 112 C 448 128 448 176 424 192 C 360 232 224 232 184 192 C 168 176 168 128 184 112 Z`),
      (R = [
        { corneaX: 184, corneaY: 112, lensY: 120 },
        { corneaX: 172, corneaY: 152, lensY: 152 },
        { corneaX: 184, corneaY: 192, lensY: 184 },
      ]),
      (z = ({
        x: e,
        width: t,
        targetX: n,
        targetY: r,
        color: i,
        children: a,
      }) =>
        (0, j.jsxs)(j.Fragment, {
          children: [
            (0, j.jsx)(_, {
              from: { x: e + t / 2, y: 72 },
              to: { x: n, y: r },
              variant: `solidNeutral`,
              color: i,
              opacity: 0.35,
            }),
            (0, j.jsx)(`foreignObject`, {
              x: e,
              y: `8`,
              width: t,
              height: `60`,
              overflow: `visible`,
              children: (0, j.jsx)(`div`, {
                className: `text-token-text-secondary flex h-full items-end justify-center px-1 pb-0.5 text-center text-xs [overflow-wrap:anywhere]`,
                children: a,
              }),
            }),
          ],
        })),
      (B = (e, t) => {
        switch (O(t)) {
          case `farPoint`:
            return e.formatMessage({
              id: `learningBlock.myopia.distance.farPoint`,
              defaultMessage: `Nearby, clear`,
            });
          case `farther`:
            return e.formatMessage({
              id: `learningBlock.myopia.distance.farther`,
              defaultMessage: `Farther`,
            });
          case `distant`:
            return e.formatMessage({
              id: `learningBlock.myopia.distance.distant`,
              defaultMessage: `Distant`,
            });
        }
      }),
      (V = ({ values: e }) => {
        "use forget";
        let n = T(e),
          r = D(E(n.objectDistanceMeters).focusError);
        return (0, j.jsx)(d, {
          children: (0, j.jsx)(l, {
            children:
              r === `clear`
                ? (0, j.jsx)(t, {
                    id: `learningBlock.myopia.caption.clear`,
                    defaultMessage: `Focus on the retina clears the view.`,
                  })
                : r === `clearer`
                  ? (0, j.jsx)(t, {
                      id: `learningBlock.myopia.caption.clearer`,
                      defaultMessage: `Focus nearing the retina sharpens the view.`,
                    })
                  : (0, j.jsx)(t, {
                      id: `learningBlock.myopia.caption.blurry`,
                      defaultMessage: `Focus before the retina blurs the view.`,
                    }),
          }),
        });
      }),
      (H = ({ x: e, y: t, scale: n = 1, opacity: r = 1 }) =>
        (0, j.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          opacity: r,
          children: [
            (0, j.jsx)(`rect`, {
              x: `-17`,
              y: `-18`,
              width: `34`,
              height: `30`,
              rx: `4`,
              fill: `var(--bg-primary)`,
              stroke: `var(--text-primary)`,
              strokeWidth: `2`,
            }),
            (0, j.jsx)(_, {
              from: { x: -8, y: -10 },
              to: { x: -8, y: 5 },
              variant: `solidNeutral`,
              strokeWidth: 3,
            }),
            [-9, -2, 5].map((e, t) =>
              (0, j.jsx)(
                _,
                {
                  from: { x: -8, y: e },
                  to: { x: t === 1 ? 5 : 8, y: e },
                  variant: `solidNeutral`,
                  strokeWidth: 3,
                },
                e,
              ),
            ),
            (0, j.jsx)(_, {
              from: { x: 0, y: 12 },
              to: { x: 0, y: 29 },
              variant: `solidNeutral`,
              strokeWidth: 3,
            }),
            (0, j.jsx)(_, {
              from: { x: -9, y: 29 },
              to: { x: 9, y: 29 },
              variant: `solidNeutral`,
              strokeWidth: 3,
            }),
          ],
        })),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          s = B(i, a.objectDistanceMeters);
        return (0, j.jsx)(u, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.myopia.controlsDescription`,
            defaultMessage: `Drag the object distance slider from Nearby to Distant. The focus and perceived view update. At the nearby end, light reaches the retina and the object appears clear.`,
          }),
          children: (0, j.jsx)(h, {
            inputs: [
              {
                before: (0, j.jsx)(t, {
                  id: `learningBlock.myopia.objectDistance`,
                  defaultMessage: `Object distance`,
                }),
                unit: `m`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.objectDistanceMeters,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.myopia.objectDistanceAria`,
                  defaultMessage: `Object distance from the eye`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.myopia.objectDistanceValue`,
                    defaultMessage: `{distanceCount, plural, one {{distance} meter} other {{distance} meters}}, {state}`,
                  },
                  {
                    distanceCount: p(a.objectDistanceMeters, {
                      maximumFractionDigits: 3,
                    }),
                    distance: i.formatNumber(a.objectDistanceMeters, {
                      maximumFractionDigits: 3,
                    }),
                    state: s,
                  },
                ),
                onChange: (e) =>
                  n(
                    { objectDistanceMeters: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, A.useId)().replace(/:/g, ``),
          a = T(e),
          o = E(a.objectDistanceMeters),
          s = D(o.focusError),
          c = t === `thumbnail`,
          l = Math.max(0, o.focusError / 12),
          u = c ? `translate(0 24)` : void 0,
          d = c ? `0 104 480 144` : `0 0 ${M.width} ${M.height}`,
          f = 76 + ((o.focusX - 352) / 64) * 24,
          p = B(n, a.objectDistanceMeters),
          m =
            s === `clear`
              ? n.formatMessage({
                  id: `learningBlock.myopia.focus.onRetina`,
                  defaultMessage: `The focus is on the retina`,
                })
              : n.formatMessage({
                  id: `learningBlock.myopia.focus.inFront`,
                  defaultMessage: `The focus is in front of the retina`,
                }),
          h = n.formatMessage(
            {
              id: `learningBlock.myopia.visualizationAriaLabel`,
              defaultMessage: `Schematic myopic eye with light bending through the cornea and lens. Object distance: {distance}. {focusDescription}. The perceived view appears {clarity}.`,
            },
            {
              distance: p,
              focusDescription: m,
              clarity:
                s === `clear`
                  ? n.formatMessage({
                      id: `learningBlock.myopia.clarity.clear`,
                      defaultMessage: `clear`,
                    })
                  : s === `clearer`
                    ? n.formatMessage({
                        id: `learningBlock.myopia.clarity.clearer`,
                        defaultMessage: `clearer`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.myopia.clarity.blurry`,
                        defaultMessage: `blurry`,
                      }),
            },
          );
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${c ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: d,
            role: `img`,
            "aria-label": h,
            className: `h-full w-full max-w-[620px]`,
            children: [
              (0, j.jsxs)(`defs`, {
                children: [
                  (0, j.jsx)(`clipPath`, {
                    id: `${i}-eye-clip`,
                    children: (0, j.jsx)(`path`, { d: L }),
                  }),
                  (0, j.jsx)(`filter`, {
                    id: `${i}-blur`,
                    x: `-40%`,
                    y: `-40%`,
                    width: `180%`,
                    height: `180%`,
                    children: (0, j.jsx)(`feGaussianBlur`, { stdDeviation: l }),
                  }),
                ],
              }),
              (0, j.jsxs)(`g`, {
                "data-myopia-region": `diagram`,
                transform: u,
                children: [
                  (0, j.jsx)(`g`, {
                    "aria-hidden": !0,
                    children: (0, j.jsx)(H, {
                      x: o.objectX,
                      y: 155,
                      scale: 0.72,
                    }),
                  }),
                  (0, j.jsx)(`path`, {
                    d: L,
                    fill: `none`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `2.4`,
                  }),
                  (0, j.jsx)(`path`, {
                    d: `M 184 112 C 168 128 168 176 184 192`,
                    fill: `none`,
                    stroke: `var(--blue-500)`,
                    strokeWidth: `6`,
                    strokeLinecap: `round`,
                    opacity: `0.65`,
                  }),
                  (0, j.jsx)(`ellipse`, {
                    cx: P,
                    cy: N,
                    rx: `12`,
                    ry: `48`,
                    fill: `var(--blue-100)`,
                    fillOpacity: `0.62`,
                    stroke: `var(--blue-500)`,
                    strokeWidth: `2`,
                  }),
                  (0, j.jsx)(`path`, {
                    d: `M 400 104 C 421 128 421 176 400 200`,
                    fill: `none`,
                    stroke: `var(--pink-500)`,
                    strokeWidth: `8`,
                    strokeLinecap: `round`,
                  }),
                  (0, j.jsx)(`g`, {
                    clipPath: `url(#${i}-eye-clip)`,
                    children: R.map(({ corneaX: e, corneaY: t, lensY: n }) => {
                      let r = N + ((F - o.focusX) / (o.focusX - P)) * (N - n);
                      return (0, j.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, j.jsx)(_, {
                              from: { x: e, y: t },
                              to: { x: P, y: n },
                              color: `var(--blue-500)`,
                            }),
                            (0, j.jsx)(_, {
                              from: { x: P, y: n },
                              to: { x: o.focusX, y: N },
                              color: `var(--blue-500)`,
                            }),
                            (0, j.jsx)(_, {
                              from: { x: o.focusX, y: N },
                              to: { x: F, y: r },
                              color: `var(--blue-500)`,
                            }),
                          ],
                        },
                        n,
                      );
                    }),
                  }),
                  R.map(({ corneaX: e, corneaY: t, lensY: n }) =>
                    (0, j.jsx)(
                      _,
                      {
                        from: { x: o.objectX + I, y: N },
                        to: { x: e, y: t },
                        color: `var(--blue-500)`,
                      },
                      `outside-${n}`,
                    ),
                  ),
                  (0, j.jsx)(`circle`, {
                    cx: o.focusX,
                    cy: N,
                    r: `5`,
                    fill: `var(--orange-500)`,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: `2`,
                  }),
                  c
                    ? null
                    : (0, j.jsxs)(`g`, {
                        children: [
                          (0, j.jsx)(z, {
                            x: 104,
                            width: 72,
                            targetX: 184,
                            targetY: 108,
                            color: `var(--blue-500)`,
                            children: n.formatMessage({
                              id: `learningBlock.myopia.label.cornea`,
                              defaultMessage: `Cornea`,
                            }),
                          }),
                          (0, j.jsx)(z, {
                            x: 176,
                            width: 88,
                            targetX: P,
                            targetY: 100,
                            color: `var(--blue-500)`,
                            children: n.formatMessage({
                              id: `learningBlock.myopia.label.lens`,
                              defaultMessage: `Lens`,
                            }),
                          }),
                          (0, j.jsx)(z, {
                            x: 264,
                            width: 72,
                            targetX: o.focusX,
                            targetY: f,
                            color: `var(--orange-500)`,
                            children: n.formatMessage({
                              id: `learningBlock.myopia.label.focalPoint`,
                              defaultMessage: `Focus`,
                            }),
                          }),
                          (0, j.jsx)(z, {
                            x: 336,
                            width: 72,
                            targetX: 400,
                            targetY: 100,
                            color: `var(--pink-500)`,
                            children: n.formatMessage({
                              id: `learningBlock.myopia.label.retina`,
                              defaultMessage: `Retina`,
                            }),
                          }),
                        ],
                      }),
                ],
              }),
              c
                ? null
                : (0, j.jsxs)(`g`, {
                    "data-myopia-region": `result`,
                    children: [
                      (0, j.jsx)(`foreignObject`, {
                        x: `120`,
                        y: `252`,
                        width: `240`,
                        height: `48`,
                        overflow: `visible`,
                        children: (0, j.jsx)(`div`, {
                          className: `text-token-text-secondary flex h-full items-end justify-center px-2 pb-1 text-center text-xs [overflow-wrap:anywhere]`,
                          children: n.formatMessage({
                            id: `learningBlock.myopia.label.view`,
                            defaultMessage: `Perceived view`,
                          }),
                        }),
                      }),
                      (0, j.jsx)(`g`, {
                        filter: `url(#${i}-blur)`,
                        children: (0, j.jsx)(H, {
                          x: 240,
                          y: 312,
                          scale: 0.56,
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
G();
export { V as MyopiaCaption, U as MyopiaControls, W as MyopiaVisualization };
//# sourceMappingURL=visualization-da43fa433f26.js.map
