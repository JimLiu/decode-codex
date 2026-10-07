import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gdn as n,
  Gvt as r,
  Hdn as i,
  IKt as a,
  LKt as o,
  M_t as s,
  Ndn as c,
  Odn as l,
  P_t as u,
  Rdn as d,
  Tdn as f,
  _dn as p,
  aqt as m,
  cft as h,
  oft as g,
  udn as _,
} from "./app-shared-122c56612a72.js";
import {
  a as v,
  d as y,
  f as b,
  l as x,
  n as S,
  o as C,
  p as w,
  r as T,
  t as E,
  u as D,
} from "./presentation-5073f6eacd6f.js";
import { n as O, t as k } from "./u18-banner-logging-54262cc6acda.js";
function A(e) {
  let t = P.safeParse({
    type: e.notification_type,
    notification_id: e.id,
    payload: e.payload,
  });
  return (
    t.success &&
    !(t.data.type === `setting-updated` && t.data.payload.clear_cache_only)
  );
}
function j(e, n, r) {
  let i = new AbortController(),
    a = e.queryClient,
    c = y(n, r),
    l = c.notifications(),
    u = { userId: n, accountId: r },
    d = e.query.snapshot(g),
    f = new Set(),
    p = new Map(),
    m = new Set(),
    h = new Map(),
    _ = !1,
    v,
    b = s(
      `app_notifications`,
      () =>
        t
          .safeGet(`/celsius/ws/user`, {
            additionalHeaders: { "ChatGPT-Account-ID": r },
            signal: i.signal,
          })
          .then((e) => e.websocket_url),
      JSON.stringify([`parental-controls`, n, r]),
    );
  function D() {
    let e = [],
      t = new Set(),
      n;
    for (;;) {
      let r = n == null ? l : c.notifications(n),
        i = a.getQueryData(r.queryKey);
      if (i == null) return e;
      e.push(...i.items);
      let o = i.cursor ?? void 0;
      if (o == null || t.has(o)) return e;
      (t.add(o), (n = o));
    }
  }
  function k() {
    if (i.signal.aborted) return;
    let t = D();
    for (let n of t)
      if (A(n) && !p.has(n.id)) {
        let t;
        ((t =
          n.reacted_to_at != null || x(e, u, n.id)
            ? `shown`
            : n.notification_type !== `family-invite` || m.has(n.id)
              ? `banner`
              : `info`),
          p.set(n.id, t));
      }
    if (w(e, u) && !o(e, E))
      for (let [n, r] of p) {
        if (r === `shown`) continue;
        if (x(e, u, n)) {
          p.set(n, `shown`);
          continue;
        }
        let i = t.find((e) => e.id === n);
        if (i?.reacted_to_at != null) {
          (h.delete(n), p.set(n, `shown`));
          continue;
        }
        let a = i ?? h.get(n);
        if (
          a != null &&
          A(a) &&
          C(e, { type: a.notification_type, item: a }, u, r)
        ) {
          (h.delete(n),
            p.set(n, `shown`),
            a.notification_type === `setting-defaulted` && O(e, u));
          return;
        }
      }
  }
  let j = e.watch((e) => {
      (e.get(T), w(e, u) && !o(e, E) && k());
    }),
    L = (e) => Array.isArray(e) && l.queryKey.every((t, n) => e[n] === t),
    R = a.getQueryCache().subscribe((e) => {
      e.type === `updated` && L(e.query.queryKey) && k();
    });
  function z(e, t, n) {
    let r = P.safeParse({ notification_id: e, type: t, payload: n });
    if (!r.success) return;
    let o = { id: e, notification_type: r.data.type, payload: r.data.payload };
    if (!A(o)) return;
    (h.delete(e), h.set(e, o));
    let s = Array.from(h.values()).filter((e) => e.notification_type === t),
      c = s[0];
    (s.length > F && c != null && h.delete(c.id),
      a.cancelQueries({ queryKey: l.queryKey, exact: !0 }).then(() => {
        i.signal.aborted ||
          (a.setQueryData(l.queryKey, (t) => {
            let n = D().filter((t) => t.id === e);
            return {
              ...t,
              items: [
                ...(t?.items.filter((t) => t.id !== e) ?? []),
                {
                  ...o,
                  seen_at: n.find((e) => e.seen_at != null)?.seen_at,
                  reacted_to_at: n.find((e) => e.reacted_to_at != null)
                    ?.reacted_to_at,
                },
              ],
              cursor: t?.cursor ?? null,
            };
          }),
          k(),
          U());
      }));
  }
  async function B() {
    if (!i.signal.aborted) {
      try {
        await Promise.all([
          d.cancel(),
          a.cancelQueries({ queryKey: [`chatgpt-parental-controls`, n, r] }),
        ]);
      } catch {
        return;
      }
      i.signal.aborted ||
        (await Promise.all([
          d.invalidate(),
          a.invalidateQueries({
            queryKey: [`chatgpt-parental-controls`, n, r],
          }),
        ]).catch(() => {}));
    }
  }
  function V() {
    if (i.signal.aborted || v != null || !_) return;
    _ = !1;
    let e = !1;
    v = t
      .safePost(`/amphora/clear_settings_cache`, {
        additionalHeaders: { "ChatGPT-Account-ID": r },
        signal: i.signal,
      })
      .then(() => {
        e = !0;
      })
      .catch(() => {
        _ = !0;
      })
      .then(B)
      .finally(() => {
        ((v = void 0), e && V());
      });
  }
  async function H() {}
  async function U(e = !1) {
    e && (H(), (_ = !0), V());
    try {
      if (
        e &&
        (await a
          .getQueryCache()
          .find({ queryKey: l.queryKey, exact: !0 })
          ?.promise?.catch(() => {}),
        i.signal.aborted)
      )
        return;
      let t = [],
        n = new Set(),
        r;
      for (let e = 0; e < I; e += 1) {
        let e = r == null ? l : c.notifications(r),
          i = await a.fetchQuery({ ...e, staleTime: 0 }).catch(() => void 0);
        if (i == null) break;
        t.push(i);
        let o = i.cursor ?? void 0;
        if (o == null || n.has(o)) break;
        (n.add(o), (r = o));
      }
      if (i.signal.aborted) return;
      let o = !1;
      for (let e of t)
        for (let t of e.items)
          (h.delete(t.id),
            !f.has(t.id) &&
              M.includes(t.notification_type) &&
              (f.add(t.id),
              t.reacted_to_at == null &&
                (t.notification_type === `family-unlink` ||
                  t.notification_type === `setting-updated` ||
                  t.notification_type === `setting-defaulted`) &&
                (o = !0)));
      (o && !e && (await B()), k());
    } catch {}
  }
  let W = b.onMessage((e) => {
      let t = N.safeParse(e);
      if (!t.success || i.signal.aborted) return;
      let { notification_id: n, type: r } = t.data;
      (r === `family-invite` && H(),
        !f.has(n) &&
          (f.add(n),
          r === `family-invite`
            ? (m.add(n),
              p.has(n) || p.set(n, `banner`),
              z(n, r, t.data.payload))
            : (m.add(n), z(n, r, t.data.payload)),
          r === `setting-updated`
            ? (_ = !0)
            : (r === `family-unlink` || r === `setting-defaulted`) && B(),
          V(),
          U()));
    }),
    G = !1,
    K = () => {
      G ||
        i.signal.aborted ||
        ((G = !0),
        queueMicrotask(() => {
          ((G = !1), i.signal.aborted || U(!0));
        }));
    },
    q = b.onPotentialMissedMessages(K),
    J = b.onSubscribed(K);
  return (
    b.subscribe(),
    U(),
    () => {
      (i.abort(),
        j(),
        R(),
        S(e, u),
        W(),
        q(),
        J(),
        b.unsubscribe(),
        a.cancelQueries({ queryKey: l.queryKey }),
        a.removeQueries({ queryKey: l.queryKey }),
        f.clear(),
        p.clear(),
        m.clear(),
        h.clear(),
        (_ = !1));
    }
  );
}
var M, N, P, F, I;
function L() {
  return (L = e(() => {
    (_(),
      u(),
      r(),
      h(),
      a(),
      m(),
      b(),
      v(),
      D(),
      k(),
      (M = [
        `family-invite`,
        `family-unlink`,
        `self-harm`,
        `setting-defaulted`,
        `setting-updated`,
      ]),
      (N = d({
        notification_id: i().min(1),
        type: p(M),
        payload: n().optional(),
      })),
      (P = l(`type`, [
        d({
          type: c(`family-invite`),
          notification_id: i().min(1),
          payload: d({
            family_group_id: i().min(1),
            role: p([
              `owner`,
              `member_role`,
              `child`,
              `parent`,
              `teen`,
            ]).transform((e) =>
              e === `parent` ? `owner` : e === `teen` ? `member_role` : e,
            ),
            inviter_name: i()
              .nullish()
              .transform((e) => e ?? ``),
            inviter_identifier: i()
              .nullish()
              .transform((e) => e ?? ``),
          }),
        }),
        d({
          type: c(`family-unlink`),
          notification_id: i().min(1),
          payload: d({
            removed_user_name: i(),
            removed_user_role: p([`owner`, `member_role`, `child`]),
          }),
        }),
        d({
          type: c(`setting-updated`),
          notification_id: i().min(1),
          payload: d({
            triggering_user_name: i().nullish(),
            clear_cache_only: f().optional(),
          })
            .nullish()
            .transform((e) => ({
              triggering_user_name: e?.triggering_user_name ?? ``,
              clear_cache_only: e?.clear_cache_only,
            })),
        }),
        d({
          type: c(`setting-defaulted`),
          notification_id: i().min(1),
          payload: d({
            name: c(`3VyEPC5dTP_model_instructions_enabled`),
            value: c(!0),
          }),
        }),
        d({
          type: c(`self-harm`),
          notification_id: i().min(1),
          payload: d({
            triggering_user_name: i(),
            account_paused: f(),
            content: i(),
            banner_title: i().nullish(),
            banner_copy: i().nullish(),
            safety_type: p([`self-harm`, `account-banned`]).optional(),
            parent_facing_ban_reason: i().nullish(),
          }),
        }),
      ])),
      (F = 16),
      (I = 20));
  }))();
}
L();
export { j as listenForParentalControlNotifications };
//# sourceMappingURL=notifications-runtime-82b5fe62d666.js.map
