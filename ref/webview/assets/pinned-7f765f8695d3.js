import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  F7t as t,
  GJt as n,
  JB as r,
  KJt as i,
  O$ as a,
  O5t as o,
  O6t as s,
  P$ as c,
  P7t as l,
  XB as u,
  _7t as d,
  eln as f,
  f7t as p,
  gJt as m,
  hJt as h,
  kqt as g,
  sfn as _,
  vYt as v,
  x8t as y,
} from "./app-shared-122c56612a72.js";
import {
  But as b,
  Iut as x,
  Lut as S,
  Uan as C,
  Vut as w,
  Wan as T,
  _in as E,
  aon as D,
  gin as O,
  lon as k,
  son as A,
  zut as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, t as N } from "./registered-8e451c18f24e.js";
function P(e) {
  let t = (0, F.c)(4),
    { pin: n, fallback: r } = e,
    i = d(R, n.id),
    a;
  return (
    t[0] !== r || t[1] !== i || t[2] !== n.title
      ? ((a =
          i == null
            ? r
            : (0, I.jsx)(
                N,
                { sessionId: i.sessionId, title: n.title },
                i.sessionId,
              )),
        (t[0] = r),
        (t[1] = i),
        (t[2] = n.title),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var F, I, L, R;
function z() {
  return (z = e(() => {
    ((F = _()),
      p(),
      v(),
      T(),
      O(),
      r(),
      i(),
      c(),
      g(),
      S(),
      b(),
      D(),
      h(),
      M(),
      (I = f()),
      (L = t(
        n,
        (e) => !1,
        ({ conversationId: e, sessionId: t }, { set: n }) => {
          let r = () =>
              n(
                m.getConversationSnapshot(e)?.sessionIds.includes(t) === !0 &&
                  m.isSessionAttached(t) &&
                  m.getRenderedOutput(t) != null,
              ),
            i = m.subscribeToConversation(e, r),
            a = m.subscribeToSessionSnapshot(t, r);
          return (
            r(),
            () => {
              (i(), a());
            }
          );
        },
        { autoDispose: !0 },
      )),
      (R = l(n, (e, { get: t }) => {
        let n = t(u, e);
        if (n == null || !t(E).includes(e)) return null;
        let r = a({
          pathname: n.routePath,
          routeTemplate: s,
          search: n.routeSearch,
        });
        if (
          r.routeKind !== `local-thread` ||
          r.conversationId !== n.threadId ||
          (r.hostId ?? `local`) !== n.hostId ||
          t(C).some(
            (e) => e.sourceThreadId === n.clientThreadId && e.tabId === n.tabId,
          )
        )
          return null;
        let i = A(t(k, o(n.threadId))),
          c = i?.routes.find((e) => e.tabId === n.tabId && e.kind === j.kind);
        if (
          c == null ||
          c.payloadVersion !== j.durableRoute.version ||
          !(
            i?.topology.right.tabIds.includes(n.tabId) ||
            i?.topology.bottom.tabIds.includes(n.tabId)
          )
        )
          return null;
        let l = w.safeParse(c.params);
        return !l.success ||
          (l.data.hostId ?? `local`) !== n.hostId ||
          x(l.data.sessionId) !== n.tabId
          ? null
          : t(L, {
                conversationId: y(n.clientThreadId)
                  ? n.clientThreadId
                  : o(n.threadId),
                sessionId: l.data.sessionId,
              })
            ? l.data
            : null;
      })));
  }))();
}
z();
export { P as PinnedTerminalThumbnail };
//# sourceMappingURL=pinned-7f765f8695d3.js.map
