import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Bvt as n,
  E0t as r,
  Ejt as i,
  GJt as a,
  Gvt as o,
  Igt as s,
  KJt as c,
  P7t as l,
  QMt as u,
  R7t as d,
  T7t as f,
  _dn as p,
  f7t as m,
  ikt as h,
  k7t as g,
  kjt as _,
  lkt as v,
  mkt as y,
  udn as b,
  vYt as x,
  zgt as S,
} from "./app-shared-122c56612a72.js";
function C(e, t) {
  return n.safeGet(`/tbo/{tbo_id}/channels/email`, {
    parameters: { path: { tbo_id: e } },
    signal: t,
  });
}
function w(e, t) {
  return n.safeGet(`/tbo/{tbo_id}/channels/email/options`, {
    parameters: { path: { tbo_id: e } },
    signal: t,
  });
}
function T(e, t) {
  return n.safePost(`/tbo/{tbo_id}/channels/email/claim`, {
    parameters: { path: { tbo_id: e } },
    requestBody: t,
  });
}
function E(e, t) {
  return n.safePut(`/tbo/{tbo_id}/channels/email`, {
    parameters: { path: { tbo_id: e } },
    requestBody: t,
  });
}
function D(e) {
  return n.safeDelete(`/tbo/{tbo_id}/channels/email`, {
    parameters: { path: { tbo_id: e } },
  });
}
function O(e) {
  if (!(e instanceof _)) return { code: `unavailable` };
  let t = k.safeParse(e.errorCode ?? r(e.message));
  return t.success
    ? { code: t.data }
    : [401, 403, 404].includes(e.status)
      ? { code: `access_denied` }
      : e.status === 409
        ? { code: `conflict` }
        : { code: e.status === 422 ? `invalid_address` : `unavailable` };
}
var k;
function A() {
  return (A = e(() => {
    (x(),
      b(),
      o(),
      i(),
      (k = p([
        `ineligible`,
        `workspace_disabled`,
        `invalid_address`,
        `disallowed_address`,
        `address_unavailable`,
        `quota_exceeded`,
        `workspace_setup`,
        `permission_required`,
        `conflict`,
        `access_denied`,
        `unavailable`,
      ])));
  }))();
}
var j;
function M() {
  return (M = e(() => {
    (m(), c(), u(), (j = d(a, ({ get: e }) => e(t, `2208356192`))));
  }))();
}
var N, P, F, I;
function L() {
  return (L = e(() => {
    (m(),
      y(),
      c(),
      S(),
      A(),
      M(),
      (N = g(a, (e, { get: t }) => {
        let n = t(h),
          r = t(v);
        return {
          enabled: n != null && r != null,
          queryKey: [`cloud-aeon-email`, n, r, e],
          queryFn: ({ signal: t }) => C(e, t),
          retry: !1,
          staleTime: 0,
        };
      })),
      (P = g(a, (e, { get: t }) => {
        let n = t(h),
          r = t(v);
        return {
          enabled: n != null && r != null,
          queryKey: [`cloud-aeon-email-options`, n, r, e],
          queryFn: ({ signal: t }) => w(e, t),
          retry: !1,
          refetchOnMount: !0,
          staleTime: 0,
        };
      })),
      (F = l(a, (e, { get: t }) => {
        if (!t(j)) return !1;
        let n = t(s, e).data;
        if (n == null) return !1;
        let r = t(N, n.id);
        if (!r.isSuccess || r.data.status !== `linked`) return !1;
        if (r.data.narrow_email_consent_version === 1) return !0;
        let i = t(P, n.id);
        return i.isSuccess && !i.data.narrow_email_enabled;
      })),
      (I = f(a, (e, { get: t }) => {
        let n = t(h),
          r = t(v),
          i = [`cloud-aeon-email`, n, r, e];
        return {
          mutationKey: [`cloud-aeon-email`, n, r, e, `update`],
          mutationFn: async (t) => {
            switch (t.type) {
              case `claim`:
                return T(e, t.body);
              case `link`:
                return E(e, t.body);
              case `unlink`:
                await D(e);
                return;
            }
          },
          retry: !1,
          onSuccess: async (e, t, n, { client: r }) => {
            (await r.cancelQueries({ queryKey: i, exact: !0 }),
              e == null
                ? await r.invalidateQueries({ queryKey: i, exact: !0 })
                : r.setQueryData(i, e));
          },
          onError: async (e, t, n, { client: r }) => {
            (await r.cancelQueries({ queryKey: i, exact: !0 }),
              await r.invalidateQueries({ queryKey: i, exact: !0 }));
          },
          onSettled: (e, t, i, a, { client: o }) => {
            o.invalidateQueries({
              queryKey: [`cloud-aeon-email-options`, n, r],
            });
          },
        };
      })));
  }))();
}
export {
  I as a,
  O as c,
  F as i,
  A as l,
  P as n,
  M as o,
  L as r,
  j as s,
  N as t,
};
//# sourceMappingURL=state-fa2d5afea299.js.map
