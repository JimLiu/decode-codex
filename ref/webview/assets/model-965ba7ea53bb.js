import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `REFLECTION_TRANSFORMATION_COORDINATE_PLANE`),
      (n = `reflection-transformation-coordinate-plane-v1`),
      (r = {
        objectMode: {
          kind: `enum`,
          defaultValue: `triangle`,
          allowedValues: [`point`, `triangle`],
        },
        reflectionLine: {
          kind: `enum`,
          defaultValue: `y_equals_x`,
          allowedValues: [
            `x_axis`,
            `y_axis`,
            `y_equals_x`,
            `y_equals_negative_x`,
          ],
        },
        ax: { kind: `number`, defaultValue: -3.5, min: -5.5, max: 5.5 },
        ay: { kind: `number`, defaultValue: 0.25, min: -5.5, max: 5.5 },
        triangleCenterX: { kind: `number`, defaultValue: -2, min: -2, max: 2 },
        triangleCenterY: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
        triangleWidth: { kind: `number`, defaultValue: 3, min: 1, max: 4 },
        triangleHeight: { kind: `number`, defaultValue: 2.5, min: 1, max: 4 },
        triangleRotationDegrees: {
          kind: `number`,
          defaultValue: 0,
          min: -90,
          max: 90,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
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
  j,
  M;
function N() {
  return (N = e(() => {
    (a(),
      (o = { point: `point`, triangle: `triangle` }),
      (s = {
        xAxis: `x_axis`,
        yAxis: `y_axis`,
        yEqualsX: `y_equals_x`,
        yEqualsNegativeX: `y_equals_negative_x`,
      }),
      (c = i.parameters),
      (l = -5.5),
      (u = 5.5),
      (d = 0.25),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (m = (e, t, n) =>
        typeof e == `number` && Number.isFinite(e)
          ? f(Math.round(e), 0, t)
          : n),
      (h = (e, t) => f(p(e, t.defaultValue), t.min, t.max)),
      (g = (e) => ({
        triangleCenterX: h(e.triangleCenterX, c.triangleCenterX),
        triangleCenterY: h(e.triangleCenterY, c.triangleCenterY),
        triangleWidth: h(e.triangleWidth, c.triangleWidth),
        triangleHeight: h(e.triangleHeight, c.triangleHeight),
        triangleRotationDegrees: h(
          e.triangleRotationDegrees,
          c.triangleRotationDegrees,
        ),
      })),
      (_ = (e, t) => {
        switch (t) {
          case s.xAxis:
            return Math.abs(e.y);
          case s.yAxis:
            return Math.abs(e.x);
          case s.yEqualsNegativeX:
            return Math.abs(e.x + e.y) / Math.SQRT2;
          case s.yEqualsX:
          default:
            return Math.abs(e.y - e.x) / Math.SQRT2;
        }
      }),
      (v = ({
        triangleCenterX: e,
        triangleCenterY: t,
        triangleWidth: n,
        triangleHeight: r,
        triangleRotationDegrees: i,
      }) => {
        let a = (i * Math.PI) / 180,
          o = Math.cos(a),
          s = Math.sin(a),
          c = (n) => ({ x: e + n.x * o - n.y * s, y: t + n.x * s + n.y * o });
        return [
          c({ x: -n / 2, y: -r / 3 }),
          c({ x: n / 2, y: -r / 3 }),
          c({ x: -n / 4, y: (2 * r) / 3 }),
        ];
      }),
      (y = g({})),
      (b = v(y)),
      (x = c.reflectionLine.defaultValue),
      (S = (e, t) => {
        let n = 0,
          r = -1;
        for (let [i, a] of e.entries()) {
          let e = _(a, t);
          e > r && ((n = i), (r = e));
        }
        return n;
      }),
      (C = {
        objectMode: o.triangle,
        reflectionLine: x,
        activePointIndex: S(b, x),
        ...y,
        ax: b[0].x,
        ay: b[0].y,
        bx: b[1].x,
        by: b[1].y,
        cx: b[2].x,
        cy: b[2].y,
      }),
      (w = (e, t, n) => (typeof e == `string` && t.includes(e) ? e : n)),
      (T = (e, t = l, n = u) =>
        Number((Math.round(f(e, t, n) / d) * d).toFixed(2))),
      (E = (e) => {
        let t = w(e.objectMode, Object.values(o), C.objectMode),
          n = w(
            e.reflectionLine,
            c.reflectionLine.allowedValues,
            C.reflectionLine,
          ),
          r = g(e),
          i = v(r),
          a = (e, t) => f(p(e, t), l, u),
          s = a(e.ax, i[0].x),
          d = a(e.ay, i[0].y),
          h = a(e.bx, i[1].x),
          _ = a(e.by, i[1].y),
          y = a(e.cx, i[2].x),
          b = a(e.cy, i[2].y),
          x =
            t === o.point
              ? [{ x: s, y: d }]
              : [
                  { x: s, y: d },
                  { x: h, y: _ },
                  { x: y, y: b },
                ],
          T = S(x, n);
        return {
          objectMode: t,
          reflectionLine: n,
          activePointIndex: m(e.activePointIndex, x.length - 1, T),
          ...r,
          ax: s,
          ay: d,
          bx: h,
          by: _,
          cx: y,
          cy: b,
        };
      }),
      (D = (e = {}) => {
        let t = w(e.objectMode, Object.values(o), C.objectMode),
          n = g(e),
          [r, i, a] = v(n),
          s = [e.ax, e.ay, e.bx, e.by, e.cx, e.cy].every(
            (e) => typeof e == `number` && Number.isFinite(e),
          );
        return E(
          t === o.triangle && !s
            ? {
                ...e,
                objectMode: t,
                ...n,
                ax: r.x,
                ay: r.y,
                bx: i.x,
                by: i.y,
                cx: a.x,
                cy: a.y,
              }
            : { ...e, objectMode: t, ...n },
        );
      }),
      (O = (e, t) => {
        switch (t) {
          case s.xAxis:
            return { x: e.x, y: -e.y };
          case s.yAxis:
            return { x: -e.x, y: e.y };
          case s.yEqualsNegativeX:
            return { x: -e.y, y: -e.x };
          case s.yEqualsX:
          default:
            return { x: e.y, y: e.x };
        }
      }),
      (k = (e, t) => ({ x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 })),
      (A = (e, t) => _(e, t)),
      (j = (e, t, n = 1e-9) => A(e, t) <= n),
      (M = (e) => {
        switch (e) {
          case s.yAxis:
            return { x: 0, y: 1 };
          case s.yEqualsX:
            return { x: Math.SQRT1_2, y: Math.SQRT1_2 };
          case s.yEqualsNegativeX:
            return { x: Math.SQRT1_2, y: -Math.SQRT1_2 };
          case s.xAxis:
          default:
            return { x: 1, y: 0 };
        }
      }));
  }))();
}
export {
  S as a,
  N as c,
  E as d,
  T as f,
  k as i,
  j as l,
  i as m,
  s as n,
  A as o,
  a as p,
  D as r,
  M as s,
  o as t,
  O as u,
};
//# sourceMappingURL=model-965ba7ea53bb.js.map
