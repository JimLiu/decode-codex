import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Fmt as t, kmt as n, sfn as r } from "./app-shared-122c56612a72.js";
function i(e, n, r, i) {
  let s = (0, o.c)(4),
    c;
  s[0] === r
    ? (c = s[1])
    : ((c = (e) => {
        let { root: t } = e;
        return { operationSource: r, root: t };
      }),
      (s[0] = r),
      (s[1] = c));
  let l;
  return (
    s[2] === i
      ? (l = s[3])
      : ((l = { liveQuery: a, staleTime: 1 / 0, ...i }),
        (s[2] = i),
        (s[3] = l)),
    t(e, n, `base-branch`, c, r, l)
  );
}
function a(e) {
  return { method: `base-branch`, params: e };
}
var o;
function s() {
  return (s = e(() => {
    ((o = r()), n());
  }))();
}
function c(e, n, r, i) {
  let a = (0, d.c)(10),
    o;
  a[0] === i ? (o = a[1]) : ((o = i ?? {}), (a[0] = i), (a[1] = o));
  let s, c;
  a[2] === o
    ? ((s = a[3]), (c = a[4]))
    : (({ limit: c, ...s } = o), (a[2] = o), (a[3] = s), (a[4] = c));
  let f = c === void 0 ? 100 : c,
    p;
  a[5] !== f || a[6] !== r
    ? ((p = (e) => {
        let { root: t } = e;
        return { operationSource: r, root: t, limit: f };
      }),
      (a[5] = f),
      (a[6] = r),
      (a[7] = p))
    : (p = a[7]);
  let m;
  return (
    a[8] === s
      ? (m = a[9])
      : ((m = { liveQuery: u, select: l, staleTime: 1 / 0, ...s }),
        (a[8] = s),
        (a[9] = m)),
    t(e, n, `recent-branches`, p, r, m)
  );
}
function l(e) {
  return e.branches;
}
function u(e) {
  return { method: `recent-branches`, params: e };
}
var d;
function f() {
  return (f = e(() => {
    ((d = r()), n());
  }))();
}
export { i, c as n, s as r, f as t };
//# sourceMappingURL=use-git-recent-branches-5c8b29b30f7f.js.map
