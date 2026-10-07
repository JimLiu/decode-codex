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
import { i as g, n as _, r as v, t as y } from "./model-b128078a1c67.js";
var b,
  x,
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
  ee,
  te,
  K,
  q,
  J;
function Y() {
  return (Y = e(() => {
    (s(),
      (b = i()),
      n(),
      c(),
      f(),
      m(),
      v(),
      (x = a()),
      (S = -24),
      (C = -16),
      (w = 448),
      (T = 296),
      (E = 100),
      (D = 300),
      (O = 36),
      (k = { x: E, y: 144 }),
      (A = 10),
      (j = { left: 224, right: 376, top: 72, bottom: 216 }),
      (M = 40),
      (N = 0.25),
      (P = y.min),
      (F = y.max),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--text-primary)`),
      (z = `var(--text-secondary)`),
      (B = `color-mix(in srgb, var(--learning-block-color-primary) 22%, transparent)`),
      (V = `var(--bg-primary)`),
      (H = ({ children: e, maxWidth: t, ...n }) => {
        let r = (0, b.useRef)(null),
          [i, a] = (0, b.useState)(!1);
        return (
          (0, b.useLayoutEffect)(() => {
            let e = r.current,
              n = e?.parentNode;
            if (!e || !n) return;
            let i = e.cloneNode(!0);
            (i.removeAttribute(`textLength`),
              i.removeAttribute(`lengthAdjust`),
              i.setAttribute(`visibility`, `hidden`),
              n.appendChild(i));
            let o = i.getComputedTextLength();
            (i.remove(), a(o > t));
          }, [e, t]),
          (0, x.jsx)(`text`, {
            ref: r,
            textLength: i ? t : void 0,
            lengthAdjust: i ? `spacingAndGlyphs` : void 0,
            ...n,
            children: e,
          })
        );
      }),
      (U = (e) => j.left + ((e - P) / (F - P)) * (j.right - j.left)),
      (W = (e) => j.bottom - (e / M) * (j.bottom - j.top)),
      (G = () => {
        let e = [];
        for (let t = P; t <= F; t += N) {
          let n = t * (12 - t);
          e.push({ x: U(t), y: W(n) });
        }
        return e.slice(1).map((t, n) => ({ from: e[n], to: t }));
      }),
      (ee = G()),
      (te = (e, t) => {
        if (!t) return null;
        let n = t.getScreenCTM();
        if (!n) return null;
        let r = t.createSVGPoint();
        return (
          (r.x = e.clientX),
          (r.y = e.clientY),
          r.matrixTransform(n.inverse()).x
        );
      }),
      (K = ({ values: e }) => {
        "use forget";
        let { width: n, height: r, area: i } = _(e.width);
        return (0, x.jsx)(d, {
          children: (0, x.jsx)(l, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.fixedPerimeterRectangleArea.currentAreaCaption`,
              defaultMessage: `A = w × h = {width, number} × {height, number} = {area, plural, one {# square unit} other {# square units}}.`,
              values: { width: n, height: r, area: i },
            }),
          }),
        });
      }),
      (q = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          { width: i } = _(e.width),
          a = n.formatMessage({
            id: `learningBlock.fixedPerimeterRectangleArea.widthControlLabel`,
            defaultMessage: `Rectangle width`,
          }),
          s = n.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.widthControlValue`,
              defaultMessage: `{width, plural, one {# unit} other {# units}}`,
            },
            { width: i },
          );
        return (0, x.jsx)(u, {
          children: (0, x.jsx)(p, {
            inputs: [
              {
                variable: `w`,
                variableFormat: `katex`,
                unit: n.formatMessage(
                  {
                    id: `learningBlock.fixedPerimeterRectangleArea.widthUnit`,
                    defaultMessage: `{width, plural, one {unit} other {units}}`,
                  },
                  { width: i },
                ),
                min: y.min,
                max: y.max,
                step: y.step,
                value: i,
                ariaLabel: a,
                ariaValueText: s,
                onChange: (n) => {
                  t(
                    { ...e, width: g(n) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (J = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, b.useRef)(null),
          s = (0, b.useRef)(null),
          [c, l] = (0, b.useState)(!1),
          u = n === `thumbnail`,
          { width: d, height: f, area: p, isMaximum: m } = _(e.width),
          v = d * A,
          y = f * A,
          M = k.x - v / 2,
          N = k.y - y / 2,
          G = M + v,
          K = N + y,
          q = Math.min(G + 14, 168),
          J = U(d),
          Y = W(p),
          X = U(6),
          Z = W(36),
          Q = m ? L : I,
          ne = Number(p.toFixed(1)),
          re = i.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.perimeterLabel`,
              defaultMessage: `Perimeter = {perimeter} units`,
            },
            { perimeter: 24 },
          ),
          ie = i.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.areaLabel`,
              defaultMessage: `Area = {area, plural, one {# square unit} other {# square units}}`,
            },
            { area: ne },
          ),
          ae = i.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.widthDimensionLabel`,
              defaultMessage: `{variable} = {width, plural, one {# unit} other {# units}}`,
            },
            { variable: `w`, width: d },
          ),
          oe = i.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.heightDimensionLabel`,
              defaultMessage: `{variable} = {height, plural, one {# unit} other {# units}}`,
            },
            { variable: `h`, height: f },
          ),
          se = i.formatMessage({
            id: `learningBlock.fixedPerimeterRectangleArea.maximumLabel`,
            defaultMessage: `Maximum`,
          }),
          ce = i.formatMessage({
            id: `learningBlock.fixedPerimeterRectangleArea.widthAxisLabel`,
            defaultMessage: `Width (units)`,
          }),
          le = i.formatMessage({
            id: `learningBlock.fixedPerimeterRectangleArea.areaAxisLabel`,
            defaultMessage: `Area (square units)`,
          }),
          ue = i.formatMessage({
            id: `learningBlock.fixedPerimeterRectangleArea.dragLabel`,
            defaultMessage: `Drag`,
          }),
          de = i.formatMessage(
            {
              id: `learningBlock.fixedPerimeterRectangleArea.visualizationDescription`,
              defaultMessage: `Fixed-perimeter rectangle and area graph. The perimeter is {perimeter} units. Width is {width, plural, one {# unit} other {# units}}, height is {height, plural, one {# unit} other {# units}}, and area is {area, plural, one {# square unit} other {# square units}}. {maximumStatus} Drag the handle on the rectangle's right side to change its width.`,
            },
            {
              perimeter: 24,
              width: d,
              height: f,
              area: ne,
              maximumStatus: m
                ? i.formatMessage({
                    id: `learningBlock.fixedPerimeterRectangleArea.atMaximum`,
                    defaultMessage: `This is the maximum area.`,
                  })
                : i.formatMessage(
                    {
                      id: `learningBlock.fixedPerimeterRectangleArea.belowMaximum`,
                      defaultMessage: `The maximum area is {maximumArea} square units at a {sideLength} by {sideLength} square.`,
                    },
                    { maximumArea: 36, sideLength: 6 },
                  ),
            },
          ),
          fe = (e) => {
            let n = te(e, a.current);
            if (n === null) return;
            let r = g(((n - k.x) * 2) / A);
            t((e) => {
              let t = g(e.width);
              return r === t ? e : { ...e, width: r };
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          pe = (e) => {
            if (!u) {
              ((s.current = e.pointerId), l(!0));
              try {
                a.current?.setPointerCapture(e.pointerId);
              } catch {}
              (e.preventDefault(), e.stopPropagation());
            }
          },
          me = (e) => {
            s.current === e.pointerId && (fe(e), e.preventDefault());
          },
          $ = (e) => {
            if (s.current === e.pointerId) {
              ((s.current = null), l(!1));
              try {
                a.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          };
        return (0, x.jsxs)(`svg`, {
          ref: a,
          viewBox: `${S} ${C} ${w} ${T}`,
          role: `img`,
          "aria-label": de,
          className: `h-auto max-h-full w-full ${c && !u ? `cursor-grabbing` : ``}`,
          onPointerMove: me,
          onPointerUp: $,
          onPointerCancel: $,
          onPointerLeave: $,
          children: [
            (0, x.jsx)(H, {
              x: E,
              y: O,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: R,
              maxWidth: 184,
              children: re,
            }),
            (0, x.jsx)(H, {
              x: 272,
              y: O,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: R,
              maxWidth: 128,
              children: ie,
            }),
            (0, x.jsx)(`rect`, {
              x: M,
              y: N,
              width: v,
              height: y,
              rx: m ? 5 : 3,
              fill: `color-mix(in srgb, ${m ? L : I} ${m ? 25 : 18}%, transparent)`,
              stroke: Q,
              strokeWidth: m ? 3 : 2.25,
            }),
            !u &&
              (0, x.jsx)(h, {
                from: { x: M, y: K + 8 },
                to: { x: G, y: K + 8 },
                variant: `cappedNeutral`,
                color: Q,
                opacity: 0.7,
                strokeWidth: 1,
                capLength: 10,
              }),
            (0, x.jsx)(H, {
              x: k.x,
              y: K + 24,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: Q,
              maxWidth: 136,
              children: ae,
            }),
            !u &&
              (0, x.jsx)(h, {
                from: { x: M - 8, y: N },
                to: { x: M - 8, y: K },
                variant: `cappedNeutral`,
                color: Q,
                opacity: 0.7,
                strokeWidth: 1,
                capLength: 10,
              }),
            (0, x.jsx)(H, {
              x: M - 20,
              y: k.y,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              className: `text-xs font-semibold`,
              fill: Q,
              transform: `rotate(-90 ${M - 20} ${k.y})`,
              maxWidth: 88,
              children: oe,
            }),
            (0, x.jsx)(`circle`, {
              cx: G,
              cy: k.y,
              r: 7,
              fill: V,
              stroke: Q,
              strokeWidth: 3,
            }),
            !u &&
              (0, x.jsxs)(x.Fragment, {
                children: [
                  (0, x.jsx)(h, {
                    from: { x: G + 5, y: k.y - 5 },
                    to: { x: q - 4, y: k.y - 12 },
                    color: Q,
                    strokeWidth: 0.9,
                    opacity: 0.7,
                  }),
                  (0, x.jsx)(H, {
                    x: q,
                    y: k.y - 10,
                    textAnchor: `start`,
                    className: `text-xs font-semibold`,
                    fill: Q,
                    maxWidth: 44,
                    children: ue,
                  }),
                ],
              }),
            (0, x.jsx)(`circle`, {
              cx: G,
              cy: k.y,
              r: 22,
              fill: `transparent`,
              pointerEvents: u ? `none` : void 0,
              onPointerDown: u ? void 0 : pe,
              style: u
                ? void 0
                : { cursor: c ? `grabbing` : `ew-resize`, touchAction: `none` },
            }),
            [0, 18, 36].map((e) => {
              let t = W(e);
              return (0, x.jsxs)(
                `g`,
                {
                  children: [
                    !u &&
                      (0, x.jsx)(h, {
                        from: { x: j.left, y: t },
                        to: { x: j.right, y: t },
                        variant: e === 0 ? `solidAccent` : `guideDashed`,
                        color: e === 0 ? B : I,
                        opacity: e === 0 ? void 0 : 0.22,
                        strokeWidth: e === 0 ? 1.4 : 0.8,
                        dashArray: `3 4`,
                      }),
                    (0, x.jsx)(`text`, {
                      x: j.left - 6,
                      y: t + 3,
                      textAnchor: `end`,
                      className: `text-xs`,
                      fill: z,
                      children: i.formatNumber(e),
                    }),
                  ],
                },
                e,
              );
            }),
            [P, 6, F].map((e) => {
              let t = U(e);
              return (0, x.jsx)(
                `g`,
                {
                  children: (0, x.jsx)(`text`, {
                    x: t,
                    y: j.bottom + 14,
                    textAnchor: `middle`,
                    className: `text-xs`,
                    fill: z,
                    children: i.formatNumber(e),
                  }),
                },
                e,
              );
            }),
            ee.map((e, t) =>
              (0, x.jsx)(
                h,
                { from: e.from, to: e.to, color: I, strokeWidth: 2.5 },
                t,
              ),
            ),
            !u &&
              (0, x.jsx)(h, {
                from: { x: J, y: Y },
                to: { x: J, y: j.bottom },
                variant: `guideDashed`,
                color: Q,
                strokeWidth: 1.2,
                dashArray: `4 3`,
                opacity: 0.75,
              }),
            (0, x.jsx)(`path`, {
              d: `M ${X} ${Z - 5} L ${X + 5} ${Z} L ${X} ${Z + 5} L ${X - 5} ${Z} Z`,
              fill: L,
              display: m ? `none` : void 0,
            }),
            (0, x.jsx)(H, {
              x: X,
              y: Z - 12,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: L,
              maxWidth: 72,
              children: se,
            }),
            (0, x.jsx)(`circle`, { cx: J, cy: Y, r: 6, fill: Q }),
            (0, x.jsx)(H, {
              x: D,
              y: 248,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: R,
              maxWidth: 152,
              children: ce,
            }),
            (0, x.jsx)(H, {
              x: 216,
              y: 52,
              className: `text-xs font-semibold`,
              fill: z,
              maxWidth: 160,
              children: le,
            }),
          ],
        });
      }));
  }))();
}
Y();
export {
  K as FixedPerimeterRectangleAreaCaption,
  q as FixedPerimeterRectangleAreaControls,
  J as FixedPerimeterRectangleAreaVisualization,
};
//# sourceMappingURL=visualization-8558267eec2c.js.map
