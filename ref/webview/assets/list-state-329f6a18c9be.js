import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  ED as n,
  GJt as r,
  HE as i,
  KJt as a,
  NPt as o,
  P7t as s,
  PD as c,
  QMt as l,
  R7t as u,
  VD as d,
  VE as f,
  a_t as ee,
  cD as te,
  cO as p,
  dkt as m,
  eD as h,
  f7t as g,
  fvt as ne,
  iO as _,
  ikt as v,
  lvt as y,
  mkt as b,
  pD as x,
  qD as re,
  rNt as ie,
  tD as ae,
  u_t as oe,
  ukt as S,
  vD as C,
  yD as w,
} from "./app-shared-122c56612a72.js";
import {
  lgn as T,
  n8 as E,
  r8 as D,
  ugn as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as se,
  d as k,
  g as ce,
  h as le,
  i as A,
  l as ue,
  m as de,
  n as j,
  r as M,
  s as N,
} from "./state-bd6292c4e270.js";
import { n as P, t as F } from "./team-state-537c4b834b6b.js";
function I(e) {
  return e.aeon_id != null;
}
var L;
function R() {
  return (R = e(() => {
    (g(),
      D(),
      ne(),
      ee(),
      a(),
      l(),
      (L = u(r, ({ get: e }) => !e(ie) && e(E).isCapable && (e(oe) || e(y)))));
  }))();
}
function z(e) {
  return k(e).map((e) => {
    switch (e) {
      case `active`:
        return `scheduled`;
      case `paused`:
        return `paused`;
      case `completed`:
        return `finished`;
    }
  });
}
async function B(e, t) {
  if (!e.get(E).isCapable) return;
  let n = e.get(h);
  await Promise.all(
    z(t).map(async (t) => {
      try {
        for (await e.query.getOrFetch(x, t); e.get(h) === n; ) {
          let n = e.get(x, t);
          if (!n.hasNextPage || n.isError) return;
          await n.fetchNextPage({ cancelRefetch: !1 });
        }
      } catch {}
    }),
  );
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (g(),
      i(),
      b(),
      T(),
      p(),
      te(),
      D(),
      o(),
      a(),
      le(),
      R(),
      j(),
      F(),
      C(),
      n(),
      (V = u(r, ({ get: e }) => {
        if (e(E).isLoading || e(m).accountLoading || e(S).status === `loading`)
          return null;
        let t = e(h);
        if (t == null || !e(E).isCapable || !e(c, t)) return !1;
        let n = e(d, t).data;
        return n == null ? null : n.length > 0;
      })),
      (H = u(r, ({ get: e }) => {
        let t = e(h),
          n = e(A, t);
        if (n === `orbit`) return e(L) ? n : `all`;
        if ((n === `team` || typeof n == `object`) && e(c, t)) {
          let r = typeof n == `object` ? n.teamId : null,
            i = e(d, t).data;
          return i?.length === 0
            ? `all`
            : r == null || i == null || i.some((e) => e.id === r)
              ? `team`
              : `all`;
        }
        return n === `personal` ? n : `all`;
      })),
      (U = u(r, ({ get: e }) => {
        let t = e(f, { name: `automations.local` }).isCapable
            ? e(O).data
            : void 0,
          n = e(E).isCapable ? e(x, `scheduled`).data : void 0;
        return (
          (t?.items.some((e) => e.status === `ACTIVE`) ?? !1) ||
          (n?.pages.some((e) =>
            e.items.some(
              (e) => e.team_id == null && !I(e) && _(e) === `active`,
            ),
          ) ??
            !1)
        );
      })),
      (W = u(r, ({ get: e }) => e(ue, e(v)) ?? `all`)),
      (G = u(r, ({ get: e }) => {
        let n = de(e(t)),
          r = e(h);
        if (
          n?.source !== `cloud` ||
          r == null ||
          (n.accountId != null && n.accountId !== r) ||
          !e(E).isCapable
        )
          return;
        let i = e(ae, n.automationId).data;
        return i != null && _(i.automation) === `paused` ? i : void 0;
      })),
      (K = s(r, (e, { get: t }) => {
        let n = t(w, e.accountId).data;
        return (
          n?.accountId === e.accountId &&
          n.items.some(
            (t) => t.teamId === e.teamId && _(t.automation) === `active`,
          )
        );
      })),
      (q = s(r, (e, { get: n }) => {
        let r = n(G);
        return (r != null &&
          e.accountId === n(h) &&
          (r.teamId ?? void 0) === e.teamId &&
          !!e.assistant === (r.teamId == null && I(r.automation))) ||
          (e.teamId == null &&
            !e.assistant &&
            n(f, { name: `automations.local` }).isCapable &&
            n(O).data?.items.some(
              (e) => e.status === `PAUSED` && ce(n(t), e.id, `local`),
            ))
          ? !1
          : e.assistant
            ? n(M, e.accountId)
            : e.teamId == null
              ? (n(se, e.accountId) ?? (n(V) === !0 && !n(U)))
              : (n(P, e.accountId)[e.teamId] ??
                !n(K, { accountId: e.accountId, teamId: e.teamId }));
      })),
      (J = s(r, (e, { get: t }) => {
        let n = t(E).isCapable ? z(e).map((e) => t(x, e)) : [];
        return {
          items:
            k(e).length === 0 || n.some(({ data: e }) => e != null)
              ? n.flatMap(
                  ({ data: e }) => e?.pages.flatMap((e) => e.items) ?? [],
                )
              : void 0,
          isLoading: n.some(({ isLoading: e }) => e),
          isError: n.some(({ error: e }) => e != null),
          isIdle: n.every(({ fetchStatus: e }) => e === `idle`),
          isExhausted: n.every(
            ({ data: e, hasNextPage: t }) => e != null && !t,
          ),
          hasNextPage: n.some(({ hasNextPage: e }) => e),
          isFetchingNextPage: n.some(({ isFetchingNextPage: e }) => e),
          fetchNextPage: async () => {
            await n.find(({ hasNextPage: e }) => e)?.fetchNextPage();
          },
          retry: async () => {
            await Promise.all(
              n.map(
                ({ isFetchNextPageError: e, fetchNextPage: t, refetch: n }) =>
                  e ? t() : n(),
              ),
            );
          },
        };
      })),
      (Y = s(r, (e, { get: t }) => {
        let n = t(h);
        if (n == null || !t(E).isCapable) return;
        let { items: r } = t(J, e),
          i = t(w, n).data,
          a = t(G);
        if (r == null && i == null && a == null) return;
        let o = t(c, n),
          s = o && i?.accountId === n ? i.items : [],
          l = new Map(s.map(({ automation: e, teamId: t }) => [e.id, t]));
        return re(
          [...(r ?? []), ...(a == null ? [] : [a.automation])],
          s.map(({ automation: e }) => e),
        )
          .map((e) => ({
            ...e,
            teamId: l.get(e.automation.id) ?? e.automation.team_id ?? void 0,
          }))
          .filter((t) => {
            if (t.teamId != null && !o) return !1;
            let n = _(t.automation),
              r = k(e);
            return (
              r.includes(n) ||
              (r.length > 0 &&
                n === `paused` &&
                t.automation.id === a?.automation.id)
            );
          });
      })),
      (X = u(r, ({ get: e }) => {
        let t = e(h);
        if (!e(c, t)) return;
        let n = e(d, t).data,
          r = e(Y, e(W));
        return n?.filter((e) => r?.some((t) => t.teamId === e.id));
      })),
      (Z = u(r, ({ get: e }) => {
        if (k(e(W)).length !== 3) return !0;
        if (e(H) === `personal`) return !1;
        let t = e(N, e(h));
        return t != null && (e(X)?.some((e) => !t.includes(e.id)) ?? !1);
      })),
      (Q = s(r, (e, { get: t }) => {
        let n = t(h),
          r = t(H),
          i = t(N, n),
          a = t(A, n),
          o = typeof a == `object` ? a.teamId : null,
          s = t(L);
        return t(Y, e)?.filter((e) => {
          if (e.teamId == null && I(e.automation)) {
            if (!s) return !1;
          } else if (r === `orbit`) return !1;
          return e.teamId != null && i != null && !i.includes(e.teamId)
            ? !1
            : !(
                (r === `personal` && e.teamId != null) ||
                (r === `team` &&
                  (e.teamId == null || (o != null && e.teamId !== o)))
              );
        });
      })));
  }))();
}
export {
  H as a,
  V as c,
  q as d,
  R as f,
  Q as i,
  J as l,
  L as m,
  B as n,
  X as o,
  I as p,
  z as r,
  Z as s,
  $ as t,
  W as u,
};
//# sourceMappingURL=list-state-329f6a18c9be.js.map
