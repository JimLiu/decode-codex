import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as n,
  Bvt as r,
  GJt as i,
  Gjt as a,
  Gvt as o,
  KJt as s,
  P7t as c,
  V0t as l,
  Wjt as u,
  ZG as d,
  f7t as f,
  k7t as p,
  lkt as m,
  mkt as h,
  rkt as g,
  vYt as _,
} from "./app-shared-122c56612a72.js";
import { D5t as v, Jen as y, Yen as b } from "./app-initial-69cd8dbddec5.js";
import { r as x, t as S } from "./use-workspace-users-ee9dc4da333e.js";
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((C = t(d(), 1)),
      f(),
      _(),
      h(),
      o(),
      v(),
      x(),
      s(),
      a(),
      (w = n(i, ({ accountId: e, userId: t }, { scope: n }) => {
        let i = null;
        return (a, o) => {
          o.throwIfAborted();
          let s = l();
          if (i?.account?.signal.aborted || i == null) {
            let c = { lookups: [{ accountUserId: a, signal: o, result: s }] };
            i = c;
            let l = b(n, e, t);
            ((c.account = l),
              setTimeout(() => {
                i === c && (i = null);
                let t = c.lookups.filter(
                  (e) =>
                    !e.signal.aborted || (e.result.reject(e.signal.reason), !1),
                );
                Promise.all(
                  (0, C.default)(t, 50).map(async (t) => {
                    try {
                      l.signal.throwIfAborted();
                      let n = await r.safeGet(`/spaces/people`, {
                        parameters: {
                          query: {
                            account_id: e,
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: l.signal,
                      });
                      l.signal.throwIfAborted();
                      for (let e of t)
                        e.result.resolve(
                          n.items.find(
                            (t) => t.account_user_id === e.accountUserId,
                          ) ?? null,
                        );
                    } catch (e) {
                      for (let n of t) n.result.reject(e);
                    }
                  }),
                ).finally(l.stop);
              }, 0));
          } else i.lookups.push({ accountUserId: a, signal: o, result: s });
          return s.promise;
        };
      })),
      (T = p(i, (e, { get: t }) => {
        let n = t(y),
          r = t(m),
          i = t(g),
          a = n == null ? null : t(w, { accountId: n, userId: r });
        return {
          enabled:
            n != null &&
            r != null &&
            i.status === `loaded` &&
            i.structure === `workspace`,
          queryKey: [`space-person`, n, r, e],
          staleTime: 3e5,
          retry: !1,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (a == null) throw Error(`account id is required`);
            let n = await a(e, t);
            return (t.throwIfAborted(), n);
          },
        };
      })),
      (E = p(i, (e, { get: t, scope: n }) => {
        let r = t(y),
          i = t(m);
        return {
          enabled: r != null && e.length > 0,
          queryKey: [`space-people`, r, i, e],
          staleTime: u.THIRTY_SECONDS,
          gcTime: u.ONE_MINUTE,
          retry: !1,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, n) => {
                let r = () => {
                    (clearTimeout(i),
                      n(new DOMException(`Aborted`, `AbortError`)));
                  },
                  i = setTimeout(() => {
                    (t.removeEventListener(`abort`, r), e());
                  }, 150);
                (t.addEventListener(`abort`, r, { once: !0 }),
                  t.aborted && r());
              }),
              r == null)
            )
              throw Error(`account id is required`);
            let a = b(n, r, i),
              o = AbortSignal.any([t, a.signal]);
            try {
              o.throwIfAborted();
              let t = await S(r, e, o);
              o.throwIfAborted();
              for (let e of t) {
                let t = n.query.snapshot(T, e.account_user_id);
                t.setData(
                  (t) => {
                    let n = { ...t, ...e, name: e.name ?? t?.name ?? null };
                    return ((n.avatar_url = n.avatar_url ?? t?.avatar_url), n);
                  },
                  {
                    updatedAt:
                      n.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ??
                      0,
                  },
                );
              }
              return t;
            } finally {
              a.stop();
            }
          },
        };
      })),
      (D = c(i, (e, { get: t }) =>
        e == null || t(y) == null ? null : (t(T, e).data?.avatar_url ?? null),
      )),
      (O = c(i, (e, { get: t }) =>
        e == null ? null : t(T, e).data?.name?.trim() || null,
      )));
  }))();
}
export { T as a, O as i, E as n, D as r, k as t };
//# sourceMappingURL=state-27db385514c4.js.map
