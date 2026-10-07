import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
var n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((n = t()),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = 1.1),
      (a = 1e-6),
      (o = (e, t) => (Number.isFinite(e) ? e : t)),
      (s = ({ xMin: e, xMax: t, yMin: n, yMax: r }) => {
        let i = o(e, 0),
          a = o(t, i + 1),
          s = o(n, 0),
          c = o(r, s + 1);
        return {
          xMin: Math.min(i, a),
          xMax: Math.max(i, a),
          yMin: Math.min(s, c),
          yMax: Math.max(s, c),
        };
      }),
      (c = ({ center: e, ySpan: t, canvasSize: n, minYSpan: r = 2 }) => {
        let i = Math.max(1, n.width - n.padding * 2),
          s = Math.max(1, n.height - n.padding * 2),
          c = Math.max(a, Math.abs(r)),
          l = Math.max(Math.abs(o(t, 0)), c),
          u = (i / s) * l,
          d = { x: o(e.x, 0), y: o(e.y, 0) };
        return {
          xDomain: [d.x - u / 2, d.x + u / 2],
          yDomain: [d.y - l / 2, d.y + l / 2],
        };
      }),
      (l = ({
        points: e,
        fractionOfDiagonal: t = 0.35,
        minUnitSpan: n = 4,
        canvasSize: s,
      }) => {
        let l =
            e.length === 0
              ? { x: 0, y: 0 }
              : {
                  x: e.reduce((e, t) => e + t.x, 0) / e.length,
                  y: e.reduce((e, t) => e + t.y, 0) / e.length,
                },
          u = Math.max(0, ...e.map((e) => Math.hypot(e.x - l.x, e.y - l.y))),
          d =
            Math.max(1, s.width - s.padding * 2) /
            Math.max(1, s.height - s.padding * 2),
          f = r(o(t, 0.35), 0.05, 0.95),
          p = Math.max(a, Math.abs(o(n, 4))),
          m = u / (f * Math.hypot(d, 1)),
          h = Math.max(0, ...e.map((e) => Math.abs(e.x - l.x))),
          g = Math.max(0, ...e.map((e) => Math.abs(e.y - l.y))),
          _ = Math.max((h * 2) / d, g * 2) * i;
        return c({
          center: l,
          ySpan: Math.max(p, m, _),
          canvasSize: s,
          minYSpan: p,
        });
      }),
      (u = ({
        bounds: e,
        paddingUnits: t,
        paddingFraction: n,
        equalScale: i = !0,
        equalScaleMode: l = `expand`,
        canvasSize: u,
      }) => {
        let d = s(e),
          f = Math.max(a, d.xMax - d.xMin),
          p = Math.max(a, d.yMax - d.yMin),
          m = Math.max(0, o(t ?? (n == null ? 2.5 : 0), 0)),
          h = r(o(n ?? 0, 0), 0, 1),
          g = m + f * h,
          _ = m + p * h,
          v = f + g * 2,
          y = p + _ * 2,
          b = { x: (d.xMin + d.xMax) / 2, y: (d.yMin + d.yMax) / 2 };
        if (!i || l === `preserve-bounds`)
          return {
            xDomain: [b.x - v / 2, b.x + v / 2],
            yDomain: [b.y - y / 2, b.y + y / 2],
          };
        let x =
            v /
            (Math.max(1, u.width - u.padding * 2) /
              Math.max(1, u.height - u.padding * 2)),
          S = Math.max(y, x);
        return c({
          center: b,
          ySpan: S,
          canvasSize: u,
          minYSpan: Math.max(2, S),
        });
      }),
      (d = (e, t) =>
        e
          ? e.mode === `points`
            ? l({ ...e, canvasSize: t })
            : u({ ...e, canvasSize: t })
          : null),
      (f = ({ viewport: e, canvasSize: t }) => {
        let r = e?.refreshOnDataChange ?? !1,
          i = (0, n.useMemo)(() => d(e, t), [t, e]),
          a = (0, n.useRef)(null);
        return e
          ? r
            ? ((a.current = null), i)
            : ((a.current ??= i), a.current)
          : ((a.current = null), null);
      }));
  }))();
}
export { f as n, p as t };
//# sourceMappingURL=math-block-viewport-65322be98479.js.map
