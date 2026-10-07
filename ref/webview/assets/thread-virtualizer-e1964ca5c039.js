import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({
  collapseEmptyRows: e = !1,
  entries: t,
  gapPx: n,
  measuredHeightsByKey: r,
  pixelScale: i,
}) {
  let a = new Set(),
    o = [],
    s = [],
    l = [],
    u = new Map(),
    d = [],
    f = 0;
  for (let [p, m] of t.entries()) {
    let t = m.turnKey,
      h = Math.max(m.minHeightPx ?? 0, r[t] ?? m.estimatedHeightPx ?? c);
    i != null && (h = Math.round(h * i) / i);
    let g = (e ? f > 0 && h > 0 : p > 0) ? (m.gapBeforePx ?? n) : 0;
    (i != null && (g = Math.round(g * i) / i),
      (f += g),
      o.push(g),
      m.type === `gap` && a.add(t),
      u.set(t, p),
      d.push(t),
      l.push(f),
      s.push(h),
      (f += h));
  }
  return {
    bottomOffsetsPx: l.map((e, t) => f - e - (s[t] ?? 0)),
    collapseEmptyRows: e,
    gapKeys: a,
    gapsBeforePx: o,
    heightsPx: s,
    topOffsetsPx: l,
    totalHeightPx: f,
    turnIndexByKey: u,
    turnKeys: d,
  };
}
function n({
  distanceFromBottomPx: e,
  layout: t,
  overscanCount: n,
  viewportHeightPx: r,
}) {
  if (t.turnKeys.length === 0) return { startIndex: 0, endIndex: 0 };
  let i = Math.min(Math.max(0, e), t.totalHeightPx),
    a = Math.min(i + Math.max(0, r), t.totalHeightPx),
    c =
      t.collapseEmptyRows && a === t.totalHeightPx
        ? 0
        : o(t.bottomOffsetsPx, a),
    l =
      t.collapseEmptyRows && i === 0
        ? t.turnKeys.length
        : s(t.bottomOffsetsPx, t.heightsPx, i);
  return {
    startIndex: Math.max(0, c - n),
    endIndex: Math.min(t.turnKeys.length, Math.max(l, c + 1) + n),
  };
}
function r({ anchorKey: e, layout: t, previousRange: n }) {
  let r = t.turnIndexByKey.get(e);
  return r == null
    ? null
    : {
        startIndex: r,
        endIndex: Math.min(t.turnKeys.length, r + n.endIndex - n.startIndex),
      };
}
function i({
  anchorKey: e,
  distanceFromBottomPx: t,
  nextLayout: n,
  previousLayout: r,
}) {
  let i = r.turnIndexByKey.get(e),
    a = n.turnIndexByKey.get(e);
  if (i == null || a == null) return null;
  let o = (r.bottomOffsetsPx[i] ?? 0) + (r.heightsPx[i] ?? 0),
    s = (n.bottomOffsetsPx[a] ?? 0) + (n.heightsPx[a] ?? 0);
  return Math.max(0, t + s - o);
}
function a({ layout: e, turnKey: t, viewportHeightPx: n }) {
  let r = e.turnIndexByKey.get(t);
  return r == null
    ? null
    : Math.max(
        0,
        (e.bottomOffsetsPx[r] ?? 0) - n / 2 + (e.heightsPx[r] ?? 0) / 2,
      );
}
function o(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r; ) {
    let i = Math.floor((n + r) / 2);
    (e[i] ?? 0) < t ? (r = i) : (n = i + 1);
  }
  return n;
}
function s(e, t, n) {
  let r = 0,
    i = e.length;
  for (; r < i; ) {
    let a = Math.floor((r + i) / 2);
    (e[a] ?? 0) + (t[a] ?? 0) <= n ? (i = a) : (r = a + 1);
  }
  return r;
}
var c;
function l() {
  return (l = e(() => {
    c = 280;
  }))();
}
export { r as a, n as i, i as n, l as o, a as r, t };
//# sourceMappingURL=thread-virtualizer-e1964ca5c039.js.map
