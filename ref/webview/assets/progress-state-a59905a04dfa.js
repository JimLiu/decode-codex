import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  FW as n,
  GJt as r,
  Gvt as i,
  Hdn as a,
  KJt as o,
  Rdn as s,
  W7t as c,
  Zft as l,
  bW as u,
  cD as d,
  cft as f,
  f7t as p,
  jjt as m,
  k7t as h,
  kjt as g,
  lD as _,
  lkt as v,
  mkt as y,
  oft as b,
  udn as x,
} from "./app-shared-122c56612a72.js";
import {
  Ayn as S,
  Byt as C,
  Hpn as w,
  Hyt as T,
  Ryt as E,
  Wjn as D,
  eMn as ee,
  jyn as O,
  v4t as k,
  y4t as A,
  zpn as j,
} from "./app-initial-69cd8dbddec5.js";
import { i as M, t as N } from "./chatgpt-saved-memory-state-2695a0ca20db.js";
function P() {
  try {
    return window.sessionStorage.getItem(I);
  } catch {
    return null;
  }
}
function F(e) {
  try {
    e == null
      ? window.sessionStorage.removeItem(I)
      : window.sessionStorage.setItem(I, e);
  } catch {}
}
var I;
function L() {
  return (L = e(() => {
    I = `personal-migration-progress-session`;
  }))();
}
function R(e, t) {
  let n = H[t],
    r = e.resources[n];
  if (!(z(e.status) || (r !== `succeeded` && r !== `succeeded_with_errors`)))
    return e.copied_counts?.[n];
}
function z(e) {
  return e === `pending` || e === `running`;
}
function B(e, t) {
  let n = V[t].flatMap((t) => (e[t] == null ? [] : [e[t]]));
  if (n.length === 0) return null;
  if (n.some(z)) return `running`;
  for (let e of [`unknown`, `failed`, `succeeded_with_errors`, `skipped`])
    if (n.includes(e)) return e;
  return `succeeded`;
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = {
      chats: [`CONVERSATIONS`],
      files: [`LIBRARY`, `GIZMOS`, `CONVERSATIONS`],
      memory: [`MEMORIES`],
      automations: [`AUTOMATIONS`],
      plugins: [`CONNECTOR_AUTH`, `SKILLS`, `PLUGIN_INSTALLS`],
    }),
      (H = {
        chats: `CONVERSATIONS`,
        files: `LIBRARY`,
        memory: `MEMORIES`,
        automations: `AUTOMATIONS`,
        plugins: `PLUGIN_INSTALLS`,
      }));
  }))();
}
function W(e, t, n) {
  let r = q.get(e.queryClient),
    i = r ?? new BroadcastChannel(J);
  (i.postMessage({ userId: t, accountId: n }), r ?? i.close());
}
function G(e) {
  let t = new BroadcastChannel(J);
  return (
    q.set(e.queryClient, t),
    (t.onmessage = (t) => {
      let n = Y.safeParse(t.data);
      n.success &&
        e.get(v) === n.data.userId &&
        e.get(l) === n.data.accountId &&
        (A(e), K(e, n.data.accountId));
    }),
    () => {
      (q.delete(e.queryClient), t.close());
    }
  );
}
function K(e, t) {
  Promise.all([
    e.query.invalidate(j),
    e.query.invalidate(E),
    e.query.invalidate(C),
    e.query.invalidate(N, t),
    e.query.invalidate(b),
    _(e, t),
    O((t) => e.queryClient.invalidateQueries({ queryKey: t })),
    ...[
      [`library-api`, t],
      [`chatgpt-composer-library-files`, t],
      [`4231797315`],
      D,
      u,
    ].map((t) => e.queryClient.invalidateQueries({ queryKey: t })),
  ]);
}
var q, J, Y;
function X() {
  return (X = e(() => {
    (x(),
      n(),
      ee(),
      y(),
      d(),
      T(),
      w(),
      M(),
      f(),
      k(),
      S(),
      (q = new WeakMap()),
      (J = `chatgpt-personal-migration-content-refresh`),
      (Y = s({ userId: a(), accountId: a() })));
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (p(),
      y(),
      i(),
      f(),
      k(),
      o(),
      m(),
      U(),
      L(),
      X(),
      (Z = c(r, P, { getServerSnapshot: () => null })),
      (Q = h(r, ({ userId: e, accountId: n }, { scope: r }) => ({
        queryKey: [`personal-migration-progress`, e, n],
        queryFn: async ({ signal: i }) => {
          let a = await t.safeGet(`/accounts/transfer/status`, {
            additionalHeaders: { "ChatGPT-Account-ID": n },
            parameters: { query: { workspace_id: n } },
            signal: i,
            expectedErrorStatuses: [401, 403, 404, 503],
          });
          return (
            i.throwIfAborted(),
            r.get(v) !== e || r.get(l) !== n || r.get(Z) !== `${e}:${n}`
              ? a
              : (a != null &&
                  (A(r, { cancelRefetch: !z(a.status) }),
                  z(a.status) || (K(r, n), W(r, e, n))),
                a == null && P() === `${e}:${n}` && F(null),
                a)
          );
        },
        staleTime: 5e3,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        refetchInterval: (e) =>
          e.state.status === `error`
            ? e.state.error instanceof g &&
              e.state.error.status >= 400 &&
              e.state.error.status < 500
              ? !1
              : 3e4
            : e.state.data != null && z(e.state.data.status)
              ? 5e3
              : !1,
      }))));
  }))();
}
export {
  G as a,
  R as c,
  F as d,
  X as i,
  B as l,
  Q as n,
  U as o,
  Z as r,
  z as s,
  $ as t,
  L as u,
};
//# sourceMappingURL=progress-state-a59905a04dfa.js.map
