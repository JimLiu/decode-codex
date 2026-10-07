import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, s.c)(5),
    { children: r, className: i } = e,
    a;
  n[0] === i
    ? (a = n[1])
    : ((a = t(i, `@container/skills-grid`)), (n[0] = i), (n[1] = a));
  let o;
  return (
    n[2] !== r || n[3] !== a
      ? ((o = (0, c.jsx)(`div`, { className: a, children: r })),
        (n[2] = r),
        (n[3] = a),
        (n[4] = o))
      : (o = n[4]),
    o
  );
}
function o(e) {
  let n = (0, s.c)(7),
    { children: r, className: i, gap: a, isSingleColumn: o } = e,
    u = a === void 0 ? `default` : a,
    d = o !== void 0 && o,
    f = l[u],
    p = !d && `@min-[581px]/skills-grid:grid-cols-2`,
    m;
  n[0] !== i || n[1] !== f || n[2] !== p
    ? ((m = t(`grid grid-cols-1`, f, p, i)),
      (n[0] = i),
      (n[1] = f),
      (n[2] = p),
      (n[3] = m))
    : (m = n[3]);
  let h;
  return (
    n[4] !== r || n[5] !== m
      ? ((h = (0, c.jsx)(`div`, { className: m, children: r })),
        (n[4] = r),
        (n[5] = m),
        (n[6] = h))
      : (h = n[6]),
    h
  );
}
var s, c, l;
function u() {
  return (u = e(() => {
    ((s = i()),
      n(),
      (c = r()),
      (l = { catalog: `gap-x-6 gap-y-2`, compact: `gap-2`, default: `gap-4` }));
  }))();
}
export { o as n, u as r, a as t };
//# sourceMappingURL=skills-page-grid-df9fa3ff862f.js.map
