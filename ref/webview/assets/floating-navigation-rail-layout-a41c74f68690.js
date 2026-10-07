import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
var a, o, s, c;
function l() {
  return (l = e(() => {
    ((a = `_Marker_k7ebw_2`),
      (o = `_BookmarkDot_k7ebw_2`),
      (s = `_MarkerLine_k7ebw_2`),
      (c = { Marker: a, BookmarkDot: o, MarkerLine: s }));
  }))();
}
function u(e) {
  let n = (0, f.c)(19),
    r,
    i,
    a,
    o,
    s;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (o = n[4]), (s = n[5]))
    : (({
        className: r,
        bookmarked: s,
        hierarchyLevel: i,
        neighborDistance: a,
        ...o
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o),
      (n[5] = s));
  let l = s !== void 0 && s,
    u;
  n[6] === r
    ? (u = n[7])
    : ((u = t(`flex h-0.5 w-[30px] items-center`, r)), (n[6] = r), (n[7] = u));
  let d;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, p.jsx)(`span`, { className: c.MarkerLine })), (n[8] = d))
    : (d = n[8]);
  let m;
  n[9] === l
    ? (m = n[10])
    : ((m = l
        ? (0, p.jsx)(`span`, {
            "aria-hidden": !0,
            className: t(c.BookmarkDot, `size-0.5 rounded-full`),
          })
        : null),
      (n[9] = l),
      (n[10] = m));
  let h;
  n[11] !== i || n[12] !== a || n[13] !== m
    ? ((h = (0, p.jsxs)(`span`, {
        className: c.Marker,
        "data-hierarchy-level": i,
        "data-neighbor-distance": a,
        children: [d, m],
      })),
      (n[11] = i),
      (n[12] = a),
      (n[13] = m),
      (n[14] = h))
    : (h = n[14]);
  let g;
  return (
    n[15] !== o || n[16] !== u || n[17] !== h
      ? ((g = (0, p.jsx)(`span`, { ...o, className: u, children: h })),
        (n[15] = o),
        (n[16] = u),
        (n[17] = h),
        (n[18] = g))
      : (g = n[18]),
    g
  );
}
function d(e) {
  let n = (0, f.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(
        `w-80 max-w-[calc(100vw-1rem)] rounded-xl bg-surface-elevated-secondary p-2 text-sm leading-5 text-default shadow-xl-spread ring-[0.5px] ring-border`,
        r,
      )),
      (n[3] = r),
      (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, p.jsx)(`div`, { ...i, className: a })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), n(), l(), (p = r()));
  }))();
}
function h(e, t, n = 0) {
  let r = e.getBoundingClientRect(),
    i = t.getBoundingClientRect(),
    a = e.offsetWidth > 0 ? r.width / e.offsetWidth : 1;
  return (i.left - r.left) / (a > 0 ? a : 1) >= 48 + n;
}
function g(e, t) {
  if (e == null || t == null) return;
  let n = t.offsetTop;
  for (
    let r = t.offsetParent;
    r instanceof HTMLElement && r !== e && r !== e.offsetParent;
    r = r.offsetParent
  )
    n += r.offsetTop;
  n < e.scrollTop
    ? (e.scrollTop = n)
    : n + t.offsetHeight > e.scrollTop + e.clientHeight &&
      (e.scrollTop = n + t.offsetHeight - e.clientHeight + 1);
}
function _() {
  return (_ = e(() => {}))();
}
export { d as a, u as i, _ as n, m as o, g as r, h as t };
//# sourceMappingURL=floating-navigation-rail-layout-a41c74f68690.js.map
