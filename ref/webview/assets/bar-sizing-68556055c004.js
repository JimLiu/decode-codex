import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, sfn as n } from "./app-shared-122c56612a72.js";
import { UXt as r, WXt as i } from "./app-initial-69cd8dbddec5.js";
function a({ dataLength: e, defaultGapPx: t }) {
  return e >= y ? Math.min(t, v) : e >= _ ? Math.min(t, g) : t;
}
function o({ dataLength: e, isHorizontalBarChart: t, series: n }) {
  if (e !== 2 || d(n) !== 2) return t ? w : C;
}
function s({ containerSize: e, dataLength: t, series: n }) {
  if (e == null || e <= 0 || t <= 0) return b;
  let r = (e / t / d(n)) * 0.65;
  for (let e of S) if (r >= e.minEstimatedBarThickness) return e.radius;
  return x;
}
function c() {
  let e = (0, f.c)(5),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = {
        barCategoryGapPx: m,
        barContainerHeight: null,
        barContainerWidth: null,
      }),
      (e[0] = t))
    : (t = e[0]);
  let [n, i] = (0, p.useState)(t),
    a = (0, p.useRef)(void 0),
    o;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (e, t) => {
        i((n) => {
          let r = u(e);
          return n.barCategoryGapPx === r &&
            n.barContainerHeight === t &&
            n.barContainerWidth === e
            ? n
            : {
                barCategoryGapPx: r,
                barContainerHeight: t,
                barContainerWidth: e,
              };
        });
      }),
      (e[1] = o))
    : (o = e[1]);
  let s = o,
    c;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (e) => {
        if ((a.current?.(), (a.current = void 0), e == null)) return;
        let { height: t, width: n } = e.getBoundingClientRect();
        (s(n, t),
          (a.current = r({
            axis: `both`,
            initialSize: !1,
            onChange: (e) => {
              let { height: t, width: n } = e;
              s(n, t);
            },
            target: e,
          })));
      }),
      (e[2] = c))
    : (c = e[2]);
  let l = c,
    d;
  return (
    e[3] === n
      ? (d = e[4])
      : ((d = { ...n, setBarContainer: l }), (e[3] = n), (e[4] = d)),
    d
  );
}
function l(e) {
  if (e.chartType !== `bar` || e.layout !== `vertical`) return;
  let t = e.data.length * d(e.series);
  if (!(t <= E)) return { height: `${T + (t - E) * D}rem` };
}
function u(e) {
  for (let t of h) if (e >= t.minWidth) return t.gapPx;
  return m;
}
function d(e) {
  let t = new Set(),
    n = 0;
  for (let r of e) r.stack == null ? (n += 1) : t.add(r.stack);
  return Math.max(1, t.size + n);
}
var f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((f = n()),
      (p = t()),
      i(),
      (m = 8),
      (h = [{ minWidth: 768, gapPx: 12 }]),
      (g = 6),
      (_ = 16),
      (v = 3),
      (y = 24),
      (b = 8),
      (x = 2),
      (S = [
        { minEstimatedBarThickness: 56, radius: 8 },
        { minEstimatedBarThickness: 36, radius: 6 },
        { minEstimatedBarThickness: 16, radius: 4 },
        { minEstimatedBarThickness: 0, radius: 2 },
      ]),
      (C = 120),
      (w = 48),
      (T = 27),
      (E = 20),
      (D = 1.5));
  }))();
}
export { O as a, s as i, l as n, c as o, a as r, o as t };
//# sourceMappingURL=bar-sizing-68556055c004.js.map
