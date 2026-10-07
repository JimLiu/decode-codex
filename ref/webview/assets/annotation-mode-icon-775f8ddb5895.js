import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cm as t,
  Hcn as n,
  Sm as r,
  Ucn as i,
  _E as a,
  bm as o,
  cfn as s,
  eln as c,
  hE as l,
  sfn as u,
  xm as d,
} from "./app-shared-122c56612a72.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    ((f = `_entering_ivzvx_2`),
      (p = `_cursorPulse_ivzvx_55`),
      (m = `_frameTilt_ivzvx_55`),
      (h = { entering: f, cursorPulse: p, frameTilt: m }));
  }))();
}
function _(e) {
  let t = (0, v.c)(8),
    { active: i, size: a } = e,
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = { active: i, entering: !1 }), (t[0] = i), (t[1] = s));
  let [c, u] = (0, y.useState)(s);
  c.active !== i && u({ active: i, entering: i });
  let d = c.entering && h.entering,
    f;
  t[2] === d
    ? (f = t[3])
    : ((f = n(`pointer-events-none shrink-0`, d)), (t[2] = d), (t[3] = f));
  let p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { assets: { 16: r, 20: o } }), (t[4] = p))
    : (p = t[4]);
  let m;
  return (
    t[5] !== a || t[6] !== f
      ? ((m = (0, b.jsx)(l, { className: f, icon: p, size: a })),
        (t[5] = a),
        (t[6] = f),
        (t[7] = m))
      : (m = t[7]),
    m
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = u()), t(), d(), i(), (y = s()), a(), g(), (b = c()));
  }))();
}
export { x as n, _ as t };
//# sourceMappingURL=annotation-mode-icon-775f8ddb5895.js.map
