import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  D7t as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  HE as o,
  KJt as s,
  R7t as c,
  VE as l,
  Wjt as u,
  dkt as d,
  f7t as f,
  k7t as p,
  mkt as m,
  ukt as h,
} from "./app-shared-122c56612a72.js";
import { Xwn as g } from "./app-initial-69cd8dbddec5.js";
import { t as _ } from "./content-disposition-f5891d5ac038.js";
async function v(e, n, r) {
  C(e, n);
  let i = await t.safePatch(`/cme/account`, {
    requestBody: r,
    additionalHeaders: { "ChatGPT-Account-Id": n.accountId },
  });
  return (
    C(e, n),
    e.query.setData(T, n, i),
    await e.query.invalidate(T, n),
    C(e, n),
    i
  );
}
async function y(e, n, r) {
  C(e, n);
  let i = await t.safePost(`/cme/claims`, {
    requestBody: r,
    additionalHeaders: { "ChatGPT-Account-Id": n.accountId },
  });
  return (
    C(e, n),
    await Promise.all([e.query.invalidate(E, n), e.query.invalidate(D, n)]),
    C(e, n),
    i
  );
}
async function b(e, n, r) {
  (C(e, n),
    await t.safePost(`/cme/conversations/{conversation_id}/remove`, {
      parameters: { path: { conversation_id: r } },
      additionalHeaders: { "ChatGPT-Account-Id": n.accountId },
    }),
    C(e, n),
    await e.query.invalidate(E, n),
    C(e, n));
}
async function x(e, n, r) {
  C(e, n);
  let i = await t.getResponse(`/cme/credits/{calendar_year}/artifact`, {
      parameters: { path: { calendar_year: r } },
      additionalHeaders: { "ChatGPT-Account-Id": n.accountId },
    }),
    a = await i.blob();
  (C(e, n),
    g(a, _(i.headers.get(`Content-Disposition`)) ?? `cme-transcript-${r}.pdf`));
}
function S(e, t) {
  return e.accountId === t?.accountId && e.userId === t.userId;
}
function C(e, t) {
  if (!S(t, e.get(w)))
    throw Error(`CME workspace or user changed during the request.`);
}
var w, T, E, D;
function O() {
  return (O = e(() => {
    (f(),
      o(),
      m(),
      a(),
      s(),
      i(),
      (w = c(r, ({ get: e }) => {
        if (!e(l, { name: `chatgpt.cme` }).isCapable) return null;
        let t = e(h),
          { userId: n } = e(d);
        return t.status === `allowed` &&
          `accountId` in t &&
          t.accountId != null &&
          n != null
          ? { accountId: t.accountId, userId: n }
          : null;
      })),
      (T = p(r, (e, { get: n, scope: r }) => ({
        queryKey: [`cme-account`, e.accountId, e.userId],
        enabled: S(e, n(w)),
        staleTime: u.FIVE_MINUTES,
        queryFn: async ({ signal: n }) => {
          C(r, e);
          let i = await t.safeGet(`/cme/account`, {
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: n,
          });
          return (C(r, e), i);
        },
      }))),
      (E = n(r, (e, { get: n, scope: r }) => ({
        queryKey: [`cme-conversations`, e.accountId, e.userId],
        enabled: S(e, n(w)),
        staleTime: 0,
        gcTime: 0,
        initialPageParam: 1,
        getNextPageParam: (e) => e.next_page ?? void 0,
        queryFn: async ({ pageParam: n, signal: i }) => {
          C(r, e);
          let a = await t.safeGet(`/cme/conversations`, {
            parameters: { query: { page: n, page_size: 25 } },
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: i,
          });
          return (C(r, e), a);
        },
      }))),
      (D = n(r, (e, { get: n, scope: r }) => ({
        queryKey: [`cme-credits`, e.accountId, e.userId],
        enabled: S(e, n(w)),
        staleTime: 0,
        gcTime: 0,
        initialPageParam: 1,
        getNextPageParam: (e) => e.next_page ?? void 0,
        queryFn: async ({ pageParam: n, signal: i }) => {
          C(r, e);
          let a = await t.safeGet(`/cme/credits`, {
            parameters: { query: { page: n, page_size: 25 } },
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: i,
          });
          return (C(r, e), a);
        },
      }))));
  }))();
}
export {
  x as a,
  y as c,
  w as i,
  v as l,
  E as n,
  O as o,
  D as r,
  b as s,
  T as t,
};
//# sourceMappingURL=state-3798730096d5.js.map
