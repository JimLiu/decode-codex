import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  GJt as r,
  Gjt as i,
  KJt as a,
  P7t as o,
  QMt as s,
  Wjt as c,
  eA as l,
  f7t as u,
  fTt as d,
  j7t as f,
  jJt as p,
  mPt as m,
  pPt as h,
  yTt as g,
} from "./app-shared-122c56612a72.js";
import {
  n as _,
  r as v,
} from "./remote-control-connections-visibility-3412f332f0a7.js";
var y;
function b() {
  return (b = e(() => {
    (u(),
      g(),
      _(),
      a(),
      m(),
      s(),
      (y = o(
        r,
        (e, { get: n }) =>
          n(t, `2296472986`) &&
          v({
            remoteControlConnectionsState: h(
              n,
              `remote_control_connections_state`,
            ),
            slingshotEnabled: n(t, `1042620455`),
          }) &&
          n(d, { hostId: e }).data?.requirements?.computerUse
            ?.allowLockedComputerUse !== !1,
      )));
  }))();
}
async function x(e) {
  return p(n.computerUseSettings.removeAppApproval(e));
}
async function S(e, t) {
  let r = A.then(
    () => (t.throwIfAborted(), p(n.computerUseSettings.searchMessagesChats(e))),
  );
  A = r.then(
    () => void 0,
    () => void 0,
  );
  let i = await r;
  return (t.throwIfAborted(), i);
}
async function C(e) {
  return p(n.computerUseSettings.setMessagesReadAccessPolicy(e));
}
async function w(e, t, r) {
  return p(n.computerUseSettings.setMessagesReadDecision(e, t, r));
}
async function T(e) {
  return p(n.computerUseSettings.removeMessagesReadDecision(e));
}
async function E(e) {
  return p(n.computerUseSettings.setMessagesSendAllowAllChats(e));
}
async function D(e) {
  return p(n.computerUseSettings.removeMessagesSendApproval(e));
}
async function O(e) {
  return p(n.computerUseSettings.setSoundMode(e));
}
async function k(e) {
  return p(n.computerUseSettings.setLockedUseEnabled(e));
}
var A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (u(),
      l(),
      a(),
      i(),
      (A = Promise.resolve()),
      (j = f(r, () => ({
        queryFn: ({ signal: e }) =>
          p(n.computerUseSettings.getAppApprovals(), e),
        queryKey: [`computer-use-app-approvals`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        staleTime: c.ONE_MINUTE,
      }))),
      (M = f(r, () => ({
        queryFn: ({ signal: e }) =>
          p(n.computerUseSettings.getMessagesReadDecisions(), e),
        queryKey: [`messages-read-decisions`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        staleTime: c.ONE_MINUTE,
      }))),
      (N = f(r, () => ({
        queryFn: ({ signal: e }) =>
          p(n.computerUseSettings.getMessagesSendApprovals(), e),
        queryKey: [`messages-send-approvals`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        staleTime: c.ONE_MINUTE,
      }))),
      (P = f(r, () => ({
        queryFn: ({ signal: e }) => p(n.computerUseSettings.getSoundMode(), e),
        queryKey: [`computer-use-sound-mode`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        staleTime: c.FIVE_SECONDS,
      }))),
      (F = f(r, () => ({
        queryFn: ({ signal: e }) =>
          p(n.computerUseSettings.getLockedUseState(), e),
        queryKey: [`locked-computer-use`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        staleTime: c.FIVE_SECONDS,
      }))));
  }))();
}
export {
  b as _,
  M as a,
  T as c,
  k as d,
  C as f,
  y as g,
  O as h,
  F as i,
  D as l,
  E as m,
  P as n,
  N as o,
  w as p,
  I as r,
  x as s,
  j as t,
  S as u,
};
//# sourceMappingURL=computer-use-app-approvals-query-24d042e23f51.js.map
