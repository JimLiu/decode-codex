import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  cfn as s,
  eln as c,
} from "./app-shared-122c56612a72.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
var y,
  b,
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
  ee,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  te,
  ne,
  B,
  V,
  re,
  H,
  U,
  W,
  ie,
  G,
  K,
  q,
  J,
  Y,
  ae,
  oe,
  se,
  X;
function Z() {
  return (Z = e(() => {
    (u(),
      o(),
      (y = s()),
      i(),
      d(),
      h(),
      _(),
      (b = c()),
      (x = 360),
      (S = 352),
      (C = 256),
      (w = { x: 27, y: 45, width: 306, height: 135 }),
      (T = { defaultValue: 25, min: 0, max: 100 }),
      (E = { defaultValue: 50, min: 0, max: 100 }),
      (D = { defaultValue: 75, min: 0, max: 100 }),
      (O = { defaultValue: 50, min: 0, max: 100 }),
      (k = { defaultValue: `B`, allowedValues: [`A`, `B`] }),
      (A = 1),
      (ee = 96),
      (j = 2),
      (M = 272),
      (N = (e, t) =>
        Math.max(Math.abs(e.max - t.min), Math.abs(t.max - e.min))),
      (P = Math.hypot((N(T, D) / 100) * w.width, (N(E, O) / 100) * w.height)),
      (F = Math.min(1, M / P)),
      (I = 12),
      (L = 22),
      (R = 13),
      (z = 0.01),
      (te = 24),
      (ne = 14),
      (B = 8),
      (V = (e, t, n) => Math.min(n, Math.max(t, e))),
      (re = ({ from: e, to: t, name: n, showTicks: r = !0 }) => {
        let i = Math.hypot(t.x - e.x, t.y - e.y),
          a = {
            x: i > 0 ? (-(t.y - e.y) / i) * B : 0,
            y: i > 0 ? ((t.x - e.x) / i) * B : 0,
          };
        return (0, b.jsxs)(`g`, {
          "data-measurement-ruler": n,
          children: [
            (0, b.jsx)(v, {
              "data-ruler-shaft": !0,
              from: e,
              to: t,
              variant: `solidAccent`,
              strokeWidth: 4,
            }),
            r
              ? (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsx)(v, {
                      "data-ruler-tick": `start`,
                      from: { x: e.x - a.x, y: e.y - a.y },
                      to: { x: e.x + a.x, y: e.y + a.y },
                      variant: `solidAccent`,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(v, {
                      "data-ruler-tick": `end`,
                      from: { x: t.x - a.x, y: t.y - a.y },
                      to: { x: t.x + a.x, y: t.y + a.y },
                      variant: `solidAccent`,
                      strokeWidth: 2,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (H = (e, t, n, r) =>
        V(typeof e == `number` && Number.isFinite(e) ? e : t, n, r)),
      (U = (e) => ({
        pointAX: H(e.pointAX, T.defaultValue, T.min, T.max),
        pointAY: H(e.pointAY, E.defaultValue, E.min, E.max),
        pointBX: H(e.pointBX, D.defaultValue, D.min, D.max),
        pointBY: H(e.pointBY, O.defaultValue, O.min, O.max),
        selectedPoint: k.allowedValues.includes(e.selectedPoint)
          ? e.selectedPoint
          : k.defaultValue,
      })),
      (W = (e, t) => ({
        x: w.x + (e / 100) * w.width,
        y: w.y + (t / 100) * w.height,
      })),
      (ie = (e, t) => {
        let n = t === `A` ? T : D,
          r = t === `A` ? E : O;
        return {
          x: V(((e.x - w.x) / w.width) * 100, n.min, n.max),
          y: V(((e.y - w.y) / w.height) * 100, r.min, r.max),
        };
      }),
      (G = (e) => {
        let t = W(e.pointAX, e.pointAY),
          n = W(e.pointBX, e.pointBY),
          r = Math.hypot(n.x - t.x, n.y - t.y);
        return { pointA: t, pointB: n, mapDistance: r, scaleBars: r / ee };
      }),
      (K = (e, t) =>
        t === `A`
          ? { x: e.pointAX, y: e.pointAY }
          : { x: e.pointBX, y: e.pointBY }),
      (q = (e, t, n) =>
        t === `A`
          ? { ...e, pointAX: n.x, pointAY: n.y, selectedPoint: `A` }
          : { ...e, pointBX: n.x, pointBY: n.y, selectedPoint: `B` }),
      (J = ({ values: e }) => {
        "use forget";
        let n = a(),
          r = G(U(e)),
          i = r.scaleBars > 0 && r.scaleBars < 0.1 ? 2 : 1,
          o = 10 ** i,
          s = Math.round(r.scaleBars * o) / o,
          c = s * j,
          l = n.formatNumber(s, {
            maximumFractionDigits: i,
            minimumFractionDigits: 0,
          }),
          u = n.formatNumber(c, {
            style: `unit`,
            unit: `kilometer`,
            unitDisplay: `short`,
            maximumFractionDigits: i,
            minimumFractionDigits: 0,
          });
        return (0, b.jsx)(m, {
          children: (0, b.jsx)(f, {
            children: n.formatMessage(
              t(
                s === 1
                  ? {
                      id: `learningBlock.mapMeasurement.captionOneScaleBar`,
                      defaultMessage: `A–B is about {scaleBars} scale bar, or {distance}.`,
                    }
                  : {
                      id: `learningBlock.mapMeasurement.captionScaleBars`,
                      defaultMessage: `A–B is about {scaleBars} scale bars, or {distance}.`,
                    },
              ),
              { scaleBars: l, distance: u },
            ),
          }),
        });
      }),
      (Y = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = U(e),
          o = i.selectedPoint,
          s = K(i, o),
          c = o === `A` ? T : D,
          u = o === `A` ? E : O,
          d = (e) =>
            n.formatNumber(Math.round(e), { maximumFractionDigits: 0 }),
          f = Array.from({ length: 10 }, (e, t) =>
            n.formatNumber(t, { useGrouping: !1 }),
          ),
          m = n.formatNumberToParts(-12345.6),
          h = m.find((e) => e.type === `group`)?.value,
          _ = m.find((e) => e.type === `decimal`)?.value,
          v = m.find((e) => e.type === `minusSign`)?.value,
          y = (e) => {
            let t = e.replace(/[\u061c\u200e\u200f]/g, ``).trim();
            return (
              f.forEach((e, n) => {
                t = t.replaceAll(e, String(n));
              }),
              h && (t = t.replaceAll(h, ``)),
              _ && _ !== `.` && (t = t.replaceAll(_, `.`)),
              v && v !== `-` && (t = t.replaceAll(v, `-`)),
              Number.parseFloat(t)
            );
          },
          x =
            n
              .formatNumberToParts(1, { style: `percent` })
              .find((e) => e.type === `percentSign`)?.value ?? `%`,
          S = (e) =>
            n.formatNumber(e / 100, {
              style: `percent`,
              maximumFractionDigits: 0,
            }),
          C = (e, n) => t(U(e), n),
          w = n.formatMessage({
            id: `learningBlock.mapMeasurement.pointA`,
            defaultMessage: `Point A`,
          }),
          k = n.formatMessage({
            id: `learningBlock.mapMeasurement.pointB`,
            defaultMessage: `Point B`,
          });
        return (0, b.jsx)(p, {
          screenReaderContent: (0, b.jsx)(r, {
            id: `learningBlock.mapMeasurement.controlsDescription`,
            defaultMessage: `Drag point A or point B on the map, or use the position sliders.`,
          }),
          children: (0, b.jsxs)(`div`, {
            className: `space-y-1 sm:space-y-3`,
            children: [
              (0, b.jsx)(g, {
                inputs: [
                  {
                    variable: n.formatMessage({
                      id: `learningBlock.mapMeasurement.moveLabel`,
                      defaultMessage: `Point`,
                    }),
                    variableFormat: `text`,
                    min: 0,
                    max: 1,
                    step: 1,
                    value: o === `A` ? 0 : 1,
                    options: [
                      { value: 0, label: `A`, ariaLabel: w },
                      { value: 1, label: `B`, ariaLabel: k },
                    ],
                    onChange: (e) =>
                      C(
                        { ...i, selectedPoint: e === 0 ? `A` : `B` },
                        l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ],
              }),
              (0, b.jsx)(g, {
                inputs: [
                  {
                    variable: n.formatMessage({
                      id: `learningBlock.mapMeasurement.leftRight`,
                      defaultMessage: `Horizontal`,
                    }),
                    variableFormat: `text`,
                    min: c.min,
                    max: c.max,
                    step: A,
                    value: s.x,
                    unit: x,
                    formatValueForInput: d,
                    parseInputValue: y,
                    ariaValueText: S(s.x),
                    ariaLabel: n.formatMessage(
                      {
                        id: `learningBlock.mapMeasurement.horizontalPosition`,
                        defaultMessage: `{point} horizontal position`,
                      },
                      { point: o },
                    ),
                    onChange: (e) =>
                      C(
                        q(i, o, { ...s, x: e }),
                        l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                  {
                    variable: n.formatMessage({
                      id: `learningBlock.mapMeasurement.upDown`,
                      defaultMessage: `Vertical`,
                    }),
                    variableFormat: `text`,
                    min: u.min,
                    max: u.max,
                    step: A,
                    value: s.y,
                    unit: x,
                    formatValueForInput: d,
                    parseInputValue: y,
                    ariaValueText: S(s.y),
                    ariaLabel: n.formatMessage(
                      {
                        id: `learningBlock.mapMeasurement.verticalPosition`,
                        defaultMessage: `{point} vertical position`,
                      },
                      { point: o },
                    ),
                    onChange: (e) =>
                      C(
                        q(i, o, { ...s, y: e }),
                        l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (ae = ({
        point: e,
        name: t,
        active: n,
        disabled: r,
        isDragging: i,
        onPointerDown: a,
      }) =>
        (0, b.jsxs)(`g`, {
          "data-map-marker": t,
          "data-map-marker-kind": `pin`,
          transform: `translate(${e.x} ${e.y - R})`,
          onPointerDown: r ? void 0 : a,
          pointerEvents: r ? `none` : void 0,
          style: r ? void 0 : { cursor: i ? `grabbing` : `grab` },
          children: [
            (0, b.jsx)(`circle`, {
              r: L,
              fill: n ? `var(--learning-block-accent)` : `transparent`,
              opacity: n ? 0.12 : void 0,
            }),
            (0, b.jsx)(`path`, {
              d: `M 0 13 C -3 8 -10 2 -10 -6 A 10 10 0 1 1 10 -6 C 10 2 3 8 0 13 Z`,
              fill:
                t === `A`
                  ? `var(--learning-block-accent)`
                  : `var(--text-primary)`,
            }),
            (0, b.jsx)(`circle`, {
              cy: -6,
              r: 7,
              fill: `var(--main-surface-primary)`,
            }),
            (0, b.jsx)(`text`, {
              y: -3,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill:
                t === `A`
                  ? `var(--learning-block-accent)`
                  : `var(--text-primary)`,
              pointerEvents: `none`,
              children: t,
            }),
          ],
        })),
      (oe = ({ point: e, disabled: t, isDragging: n, onPointerDown: r }) =>
        (0, b.jsxs)(`g`, {
          "data-map-marker": `A/B`,
          "data-map-marker-kind": `combined`,
          transform: `translate(${e.x} ${e.y - R})`,
          onPointerDown: t ? void 0 : r,
          pointerEvents: t ? `none` : void 0,
          style: t ? void 0 : { cursor: n ? `grabbing` : `grab` },
          children: [
            (0, b.jsx)(`circle`, {
              r: L,
              fill: `var(--learning-block-accent)`,
              opacity: 0.12,
            }),
            (0, b.jsx)(`path`, {
              d: `M 0 13 C -3 8 -13 2 -13 -6 A 13 13 0 1 1 13 -6 C 13 2 3 8 0 13 Z`,
              fill: `var(--learning-block-accent)`,
            }),
            (0, b.jsx)(`circle`, {
              cy: -6,
              r: 10,
              fill: `var(--main-surface-primary)`,
            }),
            (0, b.jsx)(`text`, {
              y: -2.5,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: `var(--learning-block-accent)`,
              pointerEvents: `none`,
              children: `A/B`,
            }),
          ],
        })),
      (se = ({
        point: e,
        labelPoint: t,
        name: n,
        active: r,
        disabled: i,
        isDragging: a,
        onPointerDown: o,
      }) => {
        let s =
          n === `A` ? `var(--learning-block-accent)` : `var(--text-primary)`;
        return (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(v, {
              "data-close-marker-leader": n,
              from: e,
              to: t,
              variant: `solidNeutral`,
              color: s,
              strokeWidth: 1.5,
            }),
            (0, b.jsx)(`circle`, { cx: e.x, cy: e.y, r: 2.5, fill: s }),
            (0, b.jsxs)(`g`, {
              transform: `translate(${t.x} ${t.y})`,
              onPointerDown: i ? void 0 : o,
              pointerEvents: i ? `none` : void 0,
              style: i ? void 0 : { cursor: a ? `grabbing` : `grab` },
              children: [
                (0, b.jsx)(`circle`, {
                  r: 13,
                  fill: r ? `var(--learning-block-accent)` : `transparent`,
                  opacity: r ? 0.12 : void 0,
                }),
                (0, b.jsx)(`circle`, { r: 9, fill: s }),
                (0, b.jsx)(`circle`, {
                  r: 6.5,
                  fill: `var(--main-surface-primary)`,
                }),
                (0, b.jsx)(`text`, {
                  y: 0.5,
                  textAnchor: `middle`,
                  dominantBaseline: `middle`,
                  className: `text-xs font-semibold`,
                  fill: s,
                  pointerEvents: `none`,
                  children: n,
                }),
              ],
            }),
          ],
        });
      }),
      (X = ({ values: e, setValues: r, presentationMode: i = `standard` }) => {
        "use forget";
        let o = a(),
          s = i === `thumbnail`,
          c = U(e),
          u = (0, y.useMemo)(
            () => G(c),
            [c.pointAX, c.pointAY, c.pointBX, c.pointBY],
          ),
          d = (0, y.useRef)(null),
          f = (0, y.useRef)(null),
          [p, m] = (0, y.useState)(null),
          h = u.mapDistance * F,
          g = ee * F,
          _ = (x - h) / 2,
          T = (x - g) / 2,
          E = u.scaleBars > 0 && u.scaleBars < 0.1 ? 2 : 1,
          D = 10 ** E,
          O = Math.round(u.scaleBars * D) / D,
          k = O * j,
          A = o.formatNumber(O, {
            maximumFractionDigits: E,
            minimumFractionDigits: 0,
          }),
          M = o.formatNumber(0),
          N = o.formatNumber(1),
          P = o.formatNumber(j, {
            style: `unit`,
            unit: `kilometer`,
            unitDisplay: `short`,
          }),
          L = o.formatNumber(k, {
            style: `unit`,
            unit: `kilometer`,
            unitDisplay: `short`,
            maximumFractionDigits: E,
            minimumFractionDigits: 0,
          }),
          R = o.formatMessage(
            t(
              O === 1
                ? {
                    id: `learningBlock.mapMeasurement.oneScaleBar`,
                    defaultMessage: `About {scaleBars} scale bar`,
                  }
                : {
                    id: `learningBlock.mapMeasurement.scaleBars`,
                    defaultMessage: `About {scaleBars} scale bars`,
                  },
            ),
            { scaleBars: A },
          ),
          B = s ? 202 : 280,
          H = s ? 210 : 288,
          W = o.formatMessage(
            {
              id: `learningBlock.mapMeasurement.visualizationDescription`,
              defaultMessage: `Map with draggable points A and B. Their straight-line distance is {scaleBarsText} long, and one scale bar represents {scaleDistance}, so the estimated real-world distance is {distance}.`,
            },
            { scaleBarsText: R, scaleDistance: P, distance: L },
          ),
          K = (e) => {
            let t = d.current;
            if (!t) return null;
            let n = t.getBoundingClientRect();
            return !n.width || !n.height
              ? null
              : {
                  x: (e.clientX - n.left) * (x / n.width),
                  y: (e.clientY - n.top) * (S / n.height),
                };
          },
          J = (e) => (t) => {
            ((f.current = { point: e, pointerId: t.pointerId }), m(e));
            try {
              d.current?.setPointerCapture(t.pointerId);
            } catch {}
            (t.preventDefault(), t.stopPropagation());
          },
          Y = (e) => {
            let t = f.current;
            if (!t || t.pointerId !== e.pointerId) return;
            let n = K(e);
            if (!n) return;
            let i = ie(n, t.point);
            (r(
              (e) => U(q(U(e), t.point, i)),
              l.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            ),
              e.preventDefault());
          },
          X = (e) => {
            if (f.current?.pointerId === e.pointerId) {
              ((f.current = null), m(null));
              try {
                d.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          },
          Z = c.selectedPoint,
          Q = {
            x: ((u.pointB.x - u.pointA.x) / Math.max(u.mapDistance, 1)) * ne,
            y: ((u.pointB.y - u.pointA.y) / Math.max(u.mapDistance, 1)) * ne,
          },
          ce = (e) => ({
            x: V(e.x, w.x + 14, w.x + w.width - 14),
            y: V(e.y, w.y + 14, w.y + w.height - 14),
          }),
          $ = (e) =>
            (0, b.jsx)(
              ae,
              {
                point: e === `A` ? u.pointA : u.pointB,
                name: e,
                active: Z === e,
                disabled: s,
                isDragging: p === e,
                onPointerDown: J(e),
              },
              e,
            );
        return (0, b.jsxs)(`svg`, {
          ref: d,
          viewBox: `0 0 ${x} ${s ? C : S}`,
          role: `img`,
          "aria-label": W,
          className: n(
            `h-auto max-h-full w-full touch-none select-none`,
            p && !s && `cursor-grabbing`,
          ),
          onPointerMove: s ? void 0 : Y,
          onPointerUp: s ? void 0 : X,
          onPointerCancel: s ? void 0 : X,
          onPointerLeave: s ? void 0 : X,
          children: [
            (0, b.jsxs)(`g`, {
              children: [
                (0, b.jsx)(`path`, {
                  d: `M 30 48 C 74 24 122 72 180 48 C 238 24 286 72 330 48 Q 338 56 330 64 C 286 88 238 40 180 64 C 122 88 74 40 30 64 Q 22 56 30 48 Z`,
                  fill: `var(--blue-300)`,
                  opacity: 0.68,
                }),
                (0, b.jsxs)(`g`, {
                  fill: `rgba(255, 255, 255, 0.08)`,
                  children: [
                    (0, b.jsx)(`rect`, {
                      x: 90,
                      y: 26,
                      width: 12,
                      height: 154,
                      rx: 6,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 258,
                      y: 26,
                      width: 12,
                      height: 154,
                      rx: 6,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 27,
                      y: 114,
                      width: 306,
                      height: 12,
                      rx: 6,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 178,
                      y: 80,
                      width: 4,
                      height: 100,
                      rx: 2,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 27,
                      y: 166,
                      width: 306,
                      height: 4,
                      rx: 2,
                    }),
                  ],
                }),
                (0, b.jsx)(`circle`, {
                  cx: 280,
                  cy: 144,
                  r: 4,
                  fill: `var(--green-600)`,
                }),
                (0, b.jsx)(`circle`, {
                  cx: 296,
                  cy: 152,
                  r: 5,
                  fill: `var(--green-600)`,
                }),
                (0, b.jsx)(`circle`, {
                  cx: 312,
                  cy: 144,
                  r: 4,
                  fill: `var(--green-600)`,
                }),
                (0, b.jsxs)(`g`, {
                  fill: `var(--text-secondary)`,
                  opacity: 0.12,
                  children: [
                    (0, b.jsx)(`rect`, {
                      x: 40,
                      y: 80,
                      width: 40,
                      height: 24,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 112,
                      y: 80,
                      width: 40,
                      height: 24,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 208,
                      y: 80,
                      width: 40,
                      height: 24,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 280,
                      y: 80,
                      width: 40,
                      height: 24,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 40,
                      y: 144,
                      width: 40,
                      height: 40,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 112,
                      y: 144,
                      width: 40,
                      height: 40,
                      rx: 3,
                    }),
                    (0, b.jsx)(`rect`, {
                      x: 208,
                      y: 144,
                      width: 40,
                      height: 40,
                      rx: 3,
                    }),
                  ],
                }),
                u.mapDistance > z
                  ? (0, b.jsx)(re, {
                      from: u.pointA,
                      to: u.pointB,
                      name: `map`,
                      showTicks: u.mapDistance >= I,
                    })
                  : null,
                u.mapDistance <= z
                  ? (0, b.jsx)(oe, {
                      point: {
                        x: (u.pointA.x + u.pointB.x) / 2,
                        y: (u.pointA.y + u.pointB.y) / 2,
                      },
                      disabled: s,
                      isDragging: p === Z,
                      onPointerDown: J(Z),
                    })
                  : u.mapDistance < te
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(se, {
                            point: u.pointA,
                            labelPoint: ce({
                              x: u.pointA.x - Q.x,
                              y: u.pointA.y - Q.y,
                            }),
                            name: `A`,
                            active: Z === `A`,
                            disabled: s,
                            isDragging: p === `A`,
                            onPointerDown: J(`A`),
                          }),
                          (0, b.jsx)(se, {
                            point: u.pointB,
                            labelPoint: ce({
                              x: u.pointB.x + Q.x,
                              y: u.pointB.y + Q.y,
                            }),
                            name: `B`,
                            active: Z === `B`,
                            disabled: s,
                            isDragging: p === `B`,
                            onPointerDown: J(`B`),
                          }),
                        ],
                      })
                    : Z === `A`
                      ? (0, b.jsxs)(b.Fragment, { children: [$(`B`), $(`A`)] })
                      : (0, b.jsxs)(b.Fragment, { children: [$(`A`), $(`B`)] }),
              ],
            }),
            s
              ? null
              : (0, b.jsxs)(`g`, {
                  children: [
                    (0, b.jsx)(`foreignObject`, {
                      x: w.x,
                      y: 200,
                      width: w.width,
                      height: 32,
                      pointerEvents: `none`,
                      children: (0, b.jsx)(`div`, {
                        className: `flex h-full w-full items-center justify-center px-2 text-center break-words`,
                        style: { color: `var(--text-secondary)` },
                        children: (0, b.jsx)(`span`, {
                          className: `text-xs font-semibold`,
                          children: R,
                        }),
                      }),
                    }),
                    u.mapDistance > z
                      ? (0, b.jsx)(re, {
                          from: { x: _, y: 244 },
                          to: { x: _ + h, y: 244 },
                          name: `comparison`,
                          showTicks: h >= I,
                        })
                      : null,
                  ],
                }),
            (0, b.jsxs)(`g`, {
              children: [
                (0, b.jsx)(`text`, {
                  x: T,
                  y: B,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  children: M,
                }),
                (0, b.jsx)(`text`, {
                  x: T + g / 2,
                  y: B,
                  textAnchor: `middle`,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  children: N,
                }),
                (0, b.jsx)(`text`, {
                  x: T + g,
                  y: B,
                  textAnchor: `end`,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  children: P,
                }),
                (0, b.jsx)(`rect`, {
                  x: T,
                  y: H,
                  width: g / 2,
                  height: 16,
                  rx: 2,
                  fill: `var(--text-primary)`,
                }),
                (0, b.jsx)(`rect`, {
                  x: T + g / 2,
                  y: H,
                  width: g / 2,
                  height: 16,
                  rx: 2,
                  fill: `var(--text-secondary)`,
                  opacity: 0.22,
                }),
                [0, 0.5, 1].map((e) =>
                  (0, b.jsx)(
                    v,
                    {
                      from: { x: T + g * e, y: H - 4 },
                      to: { x: T + g * e, y: H + 20 },
                      variant: `solidNeutral`,
                      strokeWidth: 1.2,
                    },
                    e,
                  ),
                ),
                s
                  ? null
                  : (0, b.jsx)(`text`, {
                      x: x / 2,
                      y: 322,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: L,
                    }),
              ],
            }),
          ],
        });
      }));
  }))();
}
Z();
export {
  J as MapMeasurementCaption,
  Y as MapMeasurementControls,
  X as MapMeasurementVisualization,
};
//# sourceMappingURL=visualization-6873f6228d70.js.map
