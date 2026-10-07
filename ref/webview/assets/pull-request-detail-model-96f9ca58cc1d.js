import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  GJt as r,
  KJt as i,
  R7t as a,
  eA as o,
  f7t as s,
  wH as c,
} from "./app-shared-122c56612a72.js";
var l;
function u() {
  return (u = e(() => {
    (s(), o(), i(), (l = a(r, () => n == null || n.github != null)));
  }))();
}
function d(e, t) {
  if (e.reviewThreadId != null) {
    let n = t.byReviewThreadId.get(e.reviewThreadId);
    if (n != null) return n;
  }
  return (e.url == null ? null : t.byUrl.get(e.url)) ?? null;
}
function f(e) {
  let t = new Map(),
    n = new Map();
  for (let r of e ?? [])
    (r.reviewThreadId != null &&
      !t.has(r.reviewThreadId) &&
      t.set(r.reviewThreadId, r),
      r.url != null && !n.has(r.url) && n.set(r.url, r));
  return { byReviewThreadId: t, byUrl: n };
}
function p(e) {
  return e.filter((e) => e.type !== `event` && e.type !== `commit_group`);
}
function m(e, t) {
  return t == null
    ? e.line == null || e.path == null || e.side == null
      ? null
      : {
          line: e.line,
          path: e.path,
          side: e.side,
          start_line: e.startLine ?? void 0,
          start_side: e.startSide ?? void 0,
        }
    : t.position;
}
function h(e, t, n) {
  switch (t) {
    case `closed`:
      return `close`;
    case `draft`:
      return `mark-draft`;
    case `open`:
      return e === `closed` ? (n ? `reopen-ready` : `reopen`) : `mark-ready`;
  }
}
function g(e) {
  return (0, v.default)([
    ...e.requested,
    ...e.requestedTeams,
    ...e.approved,
    ...e.changesRequested,
    ...e.commented,
  ]).map((t) => ({
    avatarUrl: e.avatarUrlsByLogin?.[t] ?? null,
    kind: e.requestedTeams.includes(t) ? `team` : `user`,
    label: t,
    status: _(e, t),
  }));
}
function _(e, t) {
  return e.changesRequested.includes(t)
    ? `changes_requested`
    : e.approved.includes(t)
      ? `approved`
      : `waiting`;
}
var v;
function y() {
  return (y = e(() => {
    v = t(c(), 1);
  }))();
}
export { g as a, u as c, m as i, l, d as n, h as o, p as r, y as s, f as t };
//# sourceMappingURL=pull-request-detail-model-96f9ca58cc1d.js.map
