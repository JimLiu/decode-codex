import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, r as n } from "./multivariable-geometry-1d1450791b70.js";
import { n as r, t as i } from "./multivariable-values-7824504b85e5.js";
var a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      i(),
      (a = { kind: `number`, defaultValue: 0.63, min: 0, max: 1 }),
      (o = Math.PI * 2),
      (s = t(0, o, 96).map((e) => ({ x: Math.cos(e), y: Math.sin(e) }))),
      (c = [-1.3, 0, 1.3]),
      (l = c.flatMap((e) =>
        c.flatMap((t) =>
          e === 0 && t === 0
            ? []
            : [
                {
                  from: { x: e, y: t },
                  to: { x: e - 0.18 * t, y: t + 0.18 * e },
                  role: `neutral`,
                  arrow: !0,
                  opacity: 0.45,
                  width: 1.3,
                },
              ],
        ),
      )),
      (u = (e) => Number(e.toFixed(3))),
      (d = (e) => r(e, { progress: a })),
      (f = (e) => {
        let { progress: t } = d(e),
          n = t * o,
          r = { x: Math.cos(n), y: Math.sin(n) },
          i = { x: -Math.sin(n), y: Math.cos(n) },
          a = { x: -r.y, y: r.x };
        return {
          progress: t,
          angle: n,
          particle: r,
          tangent: i,
          field: a,
          tangentialProjection: a.x * i.x + a.y * i.y,
          work: n,
        };
      }),
      (p = (e) => {
        let {
            progress: n,
            angle: r,
            particle: i,
            tangent: a,
            field: o,
            work: c,
          } = f(e),
          d = t(0, r, Math.max(2, Math.ceil(n * 80))).map((e) => ({
            x: Math.cos(e),
            y: Math.sin(e),
          })),
          p = { x: i.x + a.x * 0.72, y: i.y + a.y * 0.72 };
        return {
          scene: {
            kind: `plane`,
            bounds: { xMin: -1.75, xMax: 1.75, yMin: -1.75, yMax: 1.75 },
            curves: [
              { points: s, role: `secondary`, width: 1.5, opacity: 0.55 },
              { points: d, role: `accent`, width: 4 },
            ],
            segments: [
              ...l,
              { from: i, to: p, role: `third`, arrow: !0, width: 5 },
              {
                from: i,
                to: { x: i.x + o.x * 0.72, y: i.y + o.y * 0.72 },
                role: `primary`,
                arrow: !0,
                width: 2.5,
              },
            ],
            points: [{ point: i, role: `accent` }],
          },
          formula: `W=\\int_{C_t}\\mathbf F\\cdot d\\mathbf r=${u(c)}`,
          state: `path progress=${u(n)}, work=${u(c)}`,
        };
      }));
  }))();
}
export { p as n, m as r, a as t };
//# sourceMappingURL=model-c7ef6fcdd27a.js.map
