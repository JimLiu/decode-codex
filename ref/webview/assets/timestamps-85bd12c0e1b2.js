import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t = Date.now()) {
  let r = null,
    i = !1;
  return e.map((e) => {
    if (e == null) return ((r = null), (i = !0), null);
    let a = null;
    for (let o of e)
      (o.breaksPreviousAdjacency && (r = null),
        a == null &&
          n({
            current: o,
            previous: r,
            isFirstUserTurn: o.role === `user` && !i,
            nowMs: t,
          }) &&
          (a = o.sentAtMs),
        (i ||= o.role === `user`),
        (r = o));
    return a;
  });
}
function n({ current: e, previous: t, isFirstUserTurn: n, nowMs: r }) {
  return e.sentAtMs == null || !Number.isFinite(e.sentAtMs)
    ? !1
    : n && r - e.sentAtMs > o
      ? !0
      : t?.role === `assistant` &&
        t.sentAtMs != null &&
        Number.isFinite(t.sentAtMs) &&
        e.sentAtMs - t.sentAtMs > (e.role === `user` ? o : s);
}
function r(e, t) {
  return (
    (Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) -
      Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) /
    864e5
  );
}
function i(e, t) {
  let n = e.formatRelativeTime(t, `day`, { numeric: `auto` });
  return e.locale.startsWith(`en`) ? n.charAt(0).toUpperCase() + n.slice(1) : n;
}
function a(e, t, n) {
  let a = Math.max(r(n, t), 0),
    o;
  return (
    (o =
      a <= 1
        ? i(e, -a)
        : a <= 7
          ? e.formatDate(t, { weekday: `long` })
          : a <= 365
            ? e.formatDate(t, {
                weekday: `short`,
                month: `short`,
                day: `numeric`,
              })
            : e.formatDate(t, {
                month: `short`,
                day: `numeric`,
                year: `numeric`,
              })),
    {
      date: o,
      time: e.formatTime(t, { hour: `numeric`, minute: `2-digit` }),
      includeAt: a > 7,
    }
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = 36e5), (s = 6e5));
  }))();
}
export { c as a, t as i, i as n, a as r, r as t };
//# sourceMappingURL=timestamps-85bd12c0e1b2.js.map
