import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  C$ as n,
  G7t as r,
  P8t as i,
  UPt as a,
  Uyt as o,
  YPt as s,
  ebt as c,
  f7t as l,
  ikt as u,
  mkt as ee,
  vYt as d,
  vv as f,
  x8t as p,
  y$ as m,
  y2t as h,
  zPt as g,
} from "./app-shared-122c56612a72.js";
import {
  $In as _,
  ALn as v,
  Fk as te,
  Gan as ne,
  HIn as re,
  HPn as ie,
  II as ae,
  IZt as y,
  Ik as b,
  JL as x,
  KPn as S,
  LI as C,
  MFn as w,
  PLn as T,
  Wan as E,
  YL as D,
  Zin as O,
  _Kt as k,
  _Ln as A,
  _rt as j,
  aI as M,
  aon as N,
  ban as P,
  dan as F,
  fon as I,
  gKt as L,
  gan as R,
  grt as z,
  iFn as B,
  iI as V,
  ion as H,
  lFn as oe,
  lLn as U,
  lon as W,
  man as G,
  oI as K,
  oon as q,
  pan as se,
  pon as ce,
  ran as le,
  sFn as ue,
  sLn as J,
  son as de,
  tct as fe,
  vLn as Y,
  zFn as pe,
  zI as me,
  zQt as he,
} from "./app-initial-69cd8dbddec5.js";
import { km as ge, wm as X } from "./app-primary-1a9a7a89414a.js";
function _e(e) {
  let t = e.value.persistentWorkspace?.session;
  if (t == null || t.conversationId != null) return !1;
  let n = r(e, re, t.clientThreadId);
  return (
    F(t.clientThreadId, () => ``),
    n != null && y(n),
    e.set(X, { conversationId: null, isCreating: !1 }),
    p(t.clientThreadId) && c(e, t.clientThreadId, null),
    requestAnimationFrame(() => {
      O(t.clientThreadId);
    }),
    !0
  );
}
function Z() {
  return (Z = e(() => {
    (l(), d(), he(), le(), ge(), _(), o());
  }))();
}
function ve(e) {
  return new Set(
    G(e)
      .filter((t) => !ne(e, t.tabId))
      .map((e) => e.tabId),
  );
}
function ye(e, n, r) {
  let i = e.value.persistentWorkspace,
    a = n.value.persistentWorkspace,
    o = ve(e),
    c = [P, se];
  if (
    i == null ||
    a == null ||
    i.key !== a.key ||
    i.session.accountKey !== a.session.accountKey
  )
    return !1;
  if (!c.every((t) => t.canTransferTabsToScope(e, n, o)))
    return (
      e.get(s).info(
        e.get(t).formatMessage({
          id: `workspace.newChat.waitForTabs`,
          defaultMessage: `Wait for tabs to finish opening or moving, then try New chat again`,
          description: `Shown when a workspace cannot start a fresh chat until its tab operation finishes`,
        }),
      ),
      !1
    );
  (r(o), n.set(k, e.get(k)));
  for (let t of G(e)) o.has(t.tabId) && b(e, n, t);
  let l = e.get(pe) === `ready`;
  for (let t of c) t.transferTabsToScope(e, n, o, l);
  return (
    n.set(v, e.get(v)),
    n.set(Y, e.get(Y)),
    oe(n, e.get(S), { animate: !1 }),
    ue(n, e.get(ie)),
    K(n, V(e)),
    n.set(T, e.get(T)),
    n.set(J, e.get(J)),
    n.set(U, e.get(U)),
    !0
  );
}
function Q() {
  return (Q = e(() => {
    (E(), A(), R(), B(), a(), g(), w(), M(), te(), L());
  }))();
}
function be(e, t, n) {
  let r = me(de(e.get(W, t)), x(e, m(e)), e.get(u)),
    a = new Map(),
    o = r.routes.flatMap((e) => {
      if (!n.has(e.tabId)) return (a.set(e.tabId, e.tabId), [e]);
      if (e.kind === `browser`) {
        let t = j(e);
        if (t?.restoreUrl == null || t.restoreUrl.trim() === ``) return [];
        let n = i(crypto.randomUUID());
        return (
          a.set(e.tabId, n),
          [
            {
              ...e,
              tabId: n,
              params: {
                ...t,
                browserConversationId: void 0,
                browserStorageId: h(crypto.randomUUID()),
                browserTabId: n,
              },
            },
          ]
        );
      }
      let t =
        e.kind === `artifact` ? `${e.kind}:${crypto.randomUUID()}` : e.tabId;
      return (a.set(e.tabId, t), [{ ...e, tabId: t }]);
    }),
    s = new Set([
      ...e.get(H),
      ...G(e)
        .filter((e) => e.kind === `browser` && n.has(e.tabId))
        .map((e) => e.tabId),
    ]),
    c = (e) => {
      let t = e.tabIds.flatMap((e) => {
        let t = a.get(e);
        return t == null ? [] : [t];
      });
      return {
        activeTabId:
          e.activeTabId == null ? null : (a.get(e.activeTabId) ?? t[0] ?? null),
        open: e.open && t.length > 0,
        tabIds: t,
      };
    },
    l = {
      ...r,
      excludedBrowserTabIds: [...s],
      routes: o,
      topology: {
        ...r.topology,
        right: c(r.topology.right),
        bottom: c(r.topology.bottom),
      },
    };
  (e.set(I, null),
    e.set(H, s),
    e.set(ce, null),
    e.set(ae, !1),
    e.get(q) && e.set(W, t, l));
}
function $() {
  return ($ = e(() => {
    (d(), R(), fe(), ee(), f(), n(), z(), D(), N(), C());
  }))();
}
export { _e as a, ye as i, be as n, Z as o, Q as r, $ as t };
//# sourceMappingURL=outgoing-chat-checkpoint-a83a053e5266.js.map
