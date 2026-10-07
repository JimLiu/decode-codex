import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Bvt as n,
  D7t as r,
  GJt as i,
  Gvt as a,
  KJt as o,
  P7t as s,
  QMt as c,
  R7t as l,
  T7t as u,
  W7t as d,
  aOt as f,
  cOt as p,
  f7t as m,
  fOt as h,
  iOt as g,
  lkt as _,
  mkt as v,
  pz as y,
  rz as b,
} from "./app-shared-122c56612a72.js";
import {
  D5t as x,
  Jen as S,
  Yen as C,
  dst as w,
  fst as T,
  gst as E,
  otn as D,
  stn as O,
} from "./app-initial-69cd8dbddec5.js";
function k(e) {
  return (
    e?.structure === `personal` ||
    (e?.structure === `workspace` &&
      h(e.plan_type) &&
      !f(e.plan_type) &&
      !p(e.plan_type))
  );
}
async function A(e, t, n) {
  if (n == null) return N(e, t);
  let r = e.get(S),
    i = e.get(_);
  if (
    r == null ||
    i == null ||
    n.accountId !== r ||
    n.userId !== i ||
    !e.get(R)
  )
    throw Error(`pages_disabled`);
  let a = e.get(F, {
    accountId: r,
    userId: i,
    target: t,
    requestId: n.requestId,
    recipient: n.recipient,
  });
  if (a.isPending) throw Error(`access_request_decision_pending`);
  let o = M(r, i, t),
    s = j(n.requestId, n.recipient);
  e.set(P, (e) => {
    let t = new Set(e.get(o));
    return (t.add(s), new Map(e).set(o, t));
  });
  try {
    await a.mutateAsync(n);
  } finally {
    e.set(P, (e) => {
      let t = new Set(e.get(o));
      t.delete(s);
      let n = new Map(e);
      return (t.size === 0 ? n.delete(o) : n.set(o, t), n);
    });
  }
}
function j(e, t) {
  return JSON.stringify([e, t?.principal_type, t?.principal_id]);
}
function M(e, t, n) {
  return JSON.stringify([e, t, n.kind, n.id]);
}
async function N(e, t, r) {
  let i = e.get(S),
    a = e.get(_);
  if (i == null || a == null || !e.get(r == null ? L : R))
    throw Error(`pages_disabled`);
  let o = C(e, i, a);
  try {
    (o.signal.throwIfAborted(),
      r == null
        ? t.kind === `page`
          ? await n.safePost(`/pages/{page_id}/access-requests`, {
              parameters: { path: { page_id: t.id } },
              signal: o.signal,
            })
          : await n.safePost(`/spaces/v2/{space_id}/access-requests`, {
              parameters: { path: { space_id: t.id } },
              signal: o.signal,
            })
        : r.decision === `approve` && t.kind === `page`
          ? await n.safePost(
              `/pages/{page_id}/access-requests/{request_id}/approve`,
              {
                parameters: {
                  path: { page_id: t.id, request_id: r.requestId },
                },
                requestBody: { role: r.role, recipient: r.recipient },
                signal: o.signal,
              },
            )
          : r.decision === `approve`
            ? await n.safePost(
                `/spaces/v2/{space_id}/access-requests/{request_id}/approve`,
                {
                  parameters: {
                    path: { space_id: t.id, request_id: r.requestId },
                  },
                  requestBody: { role: r.role, recipient: r.recipient },
                  signal: o.signal,
                },
              )
            : t.kind === `page`
              ? await n.safePost(
                  `/pages/{page_id}/access-requests/{request_id}/reject`,
                  {
                    parameters: {
                      path: { page_id: t.id, request_id: r.requestId },
                    },
                    requestBody:
                      r.recipient == null ? void 0 : { recipient: r.recipient },
                    signal: o.signal,
                  },
                )
              : await n.safePost(
                  `/spaces/v2/{space_id}/access-requests/{request_id}/reject`,
                  {
                    parameters: {
                      path: { space_id: t.id, request_id: r.requestId },
                    },
                    requestBody:
                      r.recipient == null ? void 0 : { recipient: r.recipient },
                    signal: o.signal,
                  },
                ),
      o.signal.throwIfAborted(),
      r == null
        ? O({ accountId: i, userId: a, target: t })
        : o.signal.aborted || (await e.query.invalidate(B, t)));
  } catch (n) {
    throw (
      r != null &&
        !o.signal.aborted &&
        e.query.invalidate(B, t).catch(() => {}),
      n
    );
  } finally {
    o.stop();
  }
}
var P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (m(),
      v(),
      a(),
      w(),
      b(),
      x(),
      o(),
      c(),
      g(),
      D(),
      (P = d(i, new Map())),
      (F = u(
        i,
        ({ accountId: e, userId: t, target: n }, { scope: r }) => ({
          mutationFn: (i) => {
            if (r.get(S) !== e || r.get(_) !== t) throw Error(`pages_disabled`);
            return N(r, n, i);
          },
        }),
        { autoDispose: !0 },
      )),
      (I = s(
        i,
        (e, { get: t }) => {
          let n = t(S),
            r = t(_);
          return n == null || r == null ? null : t(P).get(M(n, r, e));
        },
        { autoDispose: !0 },
      )),
      (L = l(i, ({ get: e }) => e(y) && e(t, `3412132362`))),
      (R = l(i, ({ get: e }) => e(L) && e(E))),
      (z = l(i, ({ get: e }) => e(L) && e(T))),
      (B = r(i, (e, { get: t, scope: r }) => {
        let i = t(S),
          a = t(_);
        return {
          enabled: t(R) && i != null && a != null,
          queryKey: [`space`, `access-requests`, a, i, e.kind, e.id],
          initialPageParam: ``,
          getNextPageParam: (e) => e.next_cursor ?? void 0,
          queryFn: async ({ signal: t, pageParam: o }) => {
            if (i == null || a == null || !r.get(R))
              throw Error(`pages_disabled`);
            let s = C(r, i, a),
              c = AbortSignal.any([t, s.signal]);
            try {
              c.throwIfAborted();
              let t =
                e.kind === `page`
                  ? await n.safeGet(`/pages/{page_id}/access-requests`, {
                      parameters: {
                        path: { page_id: e.id },
                        query: { cursor: o || void 0 },
                      },
                      signal: c,
                    })
                  : await n.safeGet(`/spaces/v2/{space_id}/access-requests`, {
                      parameters: {
                        path: { space_id: e.id },
                        query: { cursor: o || void 0 },
                      },
                      signal: c,
                    });
              return (c.throwIfAborted(), t);
            } finally {
              s.stop();
            }
          },
          gcTime: 0,
          staleTime: 0,
          retry: !1,
          refetchInterval: 3e4,
        };
      })));
  }))();
}
export { L as a, A as c, B as i, I as n, V as o, z as r, k as s, j as t };
//# sourceMappingURL=state-23564e76f3cf.js.map
