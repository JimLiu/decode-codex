import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fmt as t,
  kmt as n,
  l0t as r,
  sfn as i,
  vYt as a,
} from "./app-shared-122c56612a72.js";
function o(e, n, i, a) {
  let o = (0, s.c)(17),
    c;
  o[0] === a
    ? (c = o[1])
    : ((c = a === void 0 ? {} : a), (o[0] = a), (o[1] = c));
  let l = c,
    u = e ?? ``,
    d;
  o[2] === u ? (d = o[3]) : ((d = r(u)), (o[2] = u), (o[3] = d));
  let f;
  o[4] === n ? (f = o[5]) : ((f = !1), (o[4] = n), (o[5] = f));
  let p;
  o[6] !== i || o[7] !== d || o[8] !== f
    ? ((p = { cwd: d, includeUntrackedFiles: f, operationSource: i }),
      (o[6] = i),
      (o[7] = d),
      (o[8] = f),
      (o[9] = p))
    : (p = o[9]);
  let m = p,
    h;
  o[10] === m
    ? (h = o[11])
    : ((h = { ...m, includeUntrackedFiles: !0 }), (o[10] = m), (o[11] = h));
  let g = h,
    _;
  o[12] === g
    ? (_ = o[13])
    : ((_ = { method: `status-summary`, params: g }), (o[12] = g), (o[13] = _));
  let v;
  return (
    o[14] !== l || o[15] !== _
      ? ((v = { liveQuery: _, staleTime: 1 / 0, ...l }),
        (o[14] = l),
        (o[15] = _),
        (o[16] = v))
      : (v = o[16]),
    t(e, n, `status-summary`, m, i, v)
  );
}
var s;
function c() {
  return (c = e(() => {
    ((s = i()), a(), n());
  }))();
}
function l({ disabled: e, hasNoCommits: t, statusSummary: n }) {
  return {
    branchSelectionDisabled: e,
    createAndCheckoutDisabled: t || e,
    uncommittedFileCount: u(n),
  };
}
function u(e) {
  return e?.type === `success`
    ? Math.max(e.stagedCount, e.unstagedCount) + (e.untrackedCount ?? 0)
    : 0;
}
function d() {
  return (d = e(() => {}))();
}
export { o as a, c as i, u as n, d as r, l as t };
//# sourceMappingURL=git-branch-switcher-state-ff8df93405e4.js.map
