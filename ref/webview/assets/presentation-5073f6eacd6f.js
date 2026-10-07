const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./surface-eee300785328.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./invitations-1bc197facdea.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./phone-number-input-8bb61c0f730d.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./withMetadataArgument-52cb9379cde9.js",
      "./formatIncompletePhoneNumber-64e801fcc109.js",
      "./prop-types-1ebacf647ac7.js",
      "./withMetadataArgument-66f337837d55.js",
      "./radio-group-3acd6424cfd1.js",
      "./radio-group-22b16070e00a.css",
      "./parental-controls-invitation-background-c88ddd8be059.js",
      "./persona-7c9307bbd718.js",
      "./u18-banner-logging-54262cc6acda.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  IKt as o,
  KJt as s,
  LKt as c,
  NPt as l,
  PKt as u,
  Qun as d,
  R7t as f,
  RKt as p,
  Wjt as m,
  Zft as h,
  cfn as g,
  cft as _,
  djt as v,
  f7t as y,
  fjt as b,
  ikt as x,
  jjt as S,
  kjt as C,
  lkt as w,
  mkt as T,
  sfn as E,
  ujt as D,
} from "./app-shared-122c56612a72.js";
import { lp as O, up as k } from "./app-initial-69cd8dbddec5.js";
function A(e, t) {
  let n = e.get(O);
  return (
    n.status === `allowed` &&
    n.userId === t.userId &&
    n.accountId === t.accountId
  );
}
function j() {
  return (j = e(() => {
    k();
  }))();
}
function M(e, t, r = v()) {
  let i = [`chatgpt-parental-controls`, e, t],
    a = [`chatgpt-family-notifications`, e, t],
    o = { "ChatGPT-Account-ID": t };
  return {
    current: {
      queryKey: [...i, `current`],
      queryFn: (e) =>
        N(
          n.safeGet(`/amphora`, { additionalHeaders: o, signal: e.signal }),
          e,
          i,
        ),
      staleTime: m.ONE_MINUTE,
      retry: !1,
    },
    notifications: (e) => ({
      queryKey: e == null ? a : [...a, e],
      queryFn: async ({ signal: t, client: r, queryKey: i }) => {
        let a = r.getQueryData(i),
          s = await n.safeGet(`/amphora/notifications`, {
            additionalHeaders: o,
            parameters: { query: { limit: 20, cursor: e } },
            signal: t,
          }),
          c = r.getQueryData(i);
        return {
          ...s,
          items: [
            ...s.items.map((e) => {
              let t = c?.items.find(({ id: t }) => t === e.id);
              return t == null
                ? e
                : {
                    ...e,
                    seen_at: e.seen_at ?? t.seen_at,
                    reacted_to_at: e.reacted_to_at ?? t.reacted_to_at,
                  };
            }),
            ...(c?.items.filter(
              (e) =>
                !s.items.some(({ id: t }) => t === e.id) &&
                !a?.items.some(({ id: t }) => t === e.id),
            ) ?? []),
          ],
        };
      },
      staleTime: m.ONE_MINUTE,
      retry: !1,
    }),
    layout: {
      queryKey: [...i, `layout`, r],
      queryFn: ({ signal: e }) =>
        n.safeGet(`/amphora/settings_layout`, {
          additionalHeaders: { ...o, [D]: r },
          signal: e,
        }),
      staleTime: m.ONE_MINUTE,
      retry: !1,
    },
    settings: (e, t) => ({
      queryKey: [...i, e, t, `settings`],
      queryFn: ({ signal: r }) =>
        n.safeGet(`/amphora/{amphora_id}/members/{user_id}/settings`, {
          additionalHeaders: o,
          parameters: {
            path: {
              amphora_id: encodeURIComponent(e),
              user_id: encodeURIComponent(t),
            },
          },
          signal: r,
        }),
      staleTime: m.ONE_MINUTE,
      retry: !1,
    }),
    members: (e) => ({
      queryKey: [...i, e, `members`],
      queryFn: (t) =>
        N(
          n.safeGet(`/amphora/{amphora_id}/members`, {
            additionalHeaders: o,
            parameters: { path: { amphora_id: encodeURIComponent(e) } },
            signal: t.signal,
          }),
          t,
          i,
          e,
        ),
      staleTime: m.ONE_MINUTE,
      retry: !1,
    }),
  };
}
async function N(e, { client: t, queryKey: n, signal: r }, i, a) {
  try {
    return await e;
  } catch (e) {
    if (!r.aborted && e instanceof C && [401, 403, 404].includes(e.status)) {
      let r =
          e.status === 404 &&
          a != null &&
          t.getQueryData([...i, `current`])?.id !== a
            ? [...i, a]
            : i,
        o = t.getQueryCache().find({ queryKey: n, exact: !0 });
      t.cancelQueries({ queryKey: r, predicate: (e) => e !== o });
      for (let e of t.getQueryCache().findAll({ queryKey: r }))
        e.setState({ data: void 0, dataUpdatedAt: 0 });
    }
    throw e;
  }
}
function P() {
  return (P = e(() => {
    (a(), i(), b(), S());
  }))();
}
function F(e) {
  Z.get(e.node)?.forEach((e) => e());
}
function I(e, t) {
  return (
    e.get(w) === t.userId &&
    e.get(x) === t.accountId &&
    e.get(h) === t.accountId
  );
}
function L(e, t) {
  return e.get(O).status === `loading` && I(e, t);
}
function R(e, t, n, r) {
  if (!A(e, n) || (t.type === `family-invite` && e.get(q))) return !1;
  if (c(e, Q)) {
    let i = J.get(e.node);
    return (
      r === `info` &&
      i?.notificationId === t.item.id &&
      i.account.userId === n.userId &&
      i.account.accountId === n.accountId &&
      (z(e, t, n, `info`), !0)
    );
  }
  (J.get(e.node)?.stop(), J.delete(e.node));
  let i = Y.get(e.node);
  (i?.account.userId === n.userId && i.account.accountId === n.accountId
    ? i.ids.add(t.item.id)
    : Y.set(e.node, { account: n, ids: new Set([t.item.id]) }),
    z(e, t, n, r));
  let a = e.watch((r) => {
    (t.type === `family-invite` && r.get(q) && u(e, Q),
      (!A(r, n) || !c(r, Q)) && W(e, n));
  });
  return (
    J.set(e.node, { account: n, notificationId: t.item.id, stop: a }),
    !0
  );
}
function z(e, t, n, r) {
  p(
    e,
    Q,
    {
      notification: t,
      account: n,
      initialSurface: r,
      onClose: () => {
        let r = J.get(e.node);
        r?.notificationId === t.item.id &&
          r.account.userId === n.userId &&
          r.account.accountId === n.accountId &&
          (r.stop(), J.delete(e.node));
      },
    },
    { blocksOtherModals: r === `info` },
  );
}
function B(e, t, n) {
  let r = Y.get(e.node);
  return (
    r?.account.userId === t.userId &&
    r.account.accountId === t.accountId &&
    r.ids.has(n)
  );
}
function V(e, t, n) {
  let r = X.get(e.node);
  return I(e, t) &&
    r?.account.userId === t.userId &&
    r.account.accountId === t.accountId
    ? r.decisions.get(n)
    : void 0;
}
function H(e, t, n) {
  let r = (0, G.c)(7),
    { userId: i, accountId: a } = t,
    o;
  r[0] === e.node
    ? (o = r[1])
    : ((o = (t) => {
        let n = Z.get(e.node);
        return (
          n ?? ((n = new Set()), Z.set(e.node, n)),
          n.add(t),
          () => {
            (n.delete(t), n.size === 0 && Z.delete(e.node));
          }
        );
      }),
      (r[0] = e.node),
      (r[1] = o));
  let s = o,
    c;
  r[2] !== a || r[3] !== n || r[4] !== e || r[5] !== i
    ? ((c = () => V(e, { userId: i, accountId: a }, n)),
      (r[2] = a),
      (r[3] = n),
      (r[4] = e),
      (r[5] = i),
      (r[6] = c))
    : (c = r[6]);
  let l = c;
  return (0, K.useSyncExternalStore)(s, l, l);
}
function U(e, t, n, r) {
  if (!I(e, t)) return;
  let i = X.get(e.node);
  if (i?.account.userId === t.userId && i.account.accountId === t.accountId) {
    (i.decisions.set(n, r), F(e));
    return;
  }
  i?.stop();
  let a = { account: t, decisions: new Map([[n, r]]), stop: () => {} };
  (X.set(e.node, a),
    F(e),
    (a.stop = e.watch((n) => {
      !I(n, t) && X.get(e.node) === a && (X.delete(e.node), a.stop(), F(e));
    })));
}
function W(e, t) {
  let n = !A(e, t) && !L(e, t),
    r = X.get(e.node);
  n &&
    r?.account.userId === t.userId &&
    r.account.accountId === t.accountId &&
    (r.stop(), X.delete(e.node), F(e));
  let i = Y.get(e.node);
  n &&
    i?.account.userId === t.userId &&
    i.account.accountId === t.accountId &&
    Y.delete(e.node);
  let a = J.get(e.node);
  a?.account.userId === t.userId &&
    a.account.accountId === t.accountId &&
    (n
      ? (a.stop(), J.delete(e.node), u(e, Q))
      : c(e, Q) || (a.stop(), J.delete(e.node)));
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((G = E()),
      y(),
      (K = g()),
      T(),
      _(),
      o(),
      l(),
      s(),
      k(),
      j(),
      t(),
      (q = f(r, ({ get: e }) => !1)),
      (J = new WeakMap()),
      (Y = new WeakMap()),
      (X = new WeakMap()),
      (Z = new WeakMap()),
      (Q = (0, K.lazy)(() =>
        d(
          async () => {
            let { FamilyNotification: e } = await import(
              `./surface-eee300785328.js`
            );
            return { FamilyNotification: e };
          },
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19,
          ]),
          import.meta.url,
        ).then(({ FamilyNotification: e }) => ({ default: e })),
      )));
  }))();
}
export {
  $ as a,
  H as c,
  M as d,
  j as f,
  V as i,
  B as l,
  W as n,
  R as o,
  A as p,
  q as r,
  U as s,
  Q as t,
  P as u,
};
//# sourceMappingURL=presentation-5073f6eacd6f.js.map
