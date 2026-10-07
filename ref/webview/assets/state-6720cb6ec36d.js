import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  D7t as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  HE as o,
  KJt as s,
  QMt as c,
  S0t as l,
  VE as u,
  Wjt as d,
  ZMt as f,
  Zft as p,
  cft as m,
  f7t as h,
  lkt as g,
  mkt as _,
  oft as v,
  vYt as y,
} from "./app-shared-122c56612a72.js";
import { Cfn as b, Sfn as x } from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./availability-4c6c997f349a.js";
async function w(e, n, r, i = `settings`) {
  let a = e.get(g),
    o = e.query.snapshot(v),
    s = o.getData();
  if (
    e.get(p) !== n ||
    (i === `consent`
      ? !e.get(u, { name: `chatgpt.ads` }).isCapable
      : !e.get(C)) ||
    s == null ||
    (r.feature === `bazaar_personalization_enabled` &&
      s.bazaarPersonalizationUnavailable &&
      !(i === `consent` && f(e, `3274900344`))) ||
    (r.feature === `free_ads_opt_out` && !f(e, `1613860123`))
  )
    return !1;
  let c = e.query.snapshot(D, n);
  try {
    return (
      await t.safePatch(`/settings/account_user_setting`, {
        parameters: { query: r },
        additionalHeaders: { "ChatGPT-Account-ID": n, [l]: n },
      }),
      await o.cancel(),
      o.setData((e) =>
        e == null
          ? e
          : {
              ...e,
              ...(r.feature === `bazaar_personalization_enabled`
                ? { bazaarPersonalizationEnabled: r.value }
                : { freeAdsOptOut: r.value }),
            },
      ),
      r.feature === `bazaar_personalization_enabled` &&
        (await c.cancel(),
        e.queryClient.removeQueries({
          queryKey: c.getOptions().queryKey,
          exact: !0,
        })),
      e.get(p) !== n ||
      e.get(g) !== a ||
      (r.feature === `free_ads_opt_out` &&
        !r.value &&
        (await b(e, n), e.get(p) !== n || e.get(g) !== a))
        ? !1
        : (await o.invalidate(), e.get(p) === n && e.get(g) === a)
    );
  } catch {
    return !1;
  }
}
async function T(e, n) {
  let r = e.get(g);
  if (e.get(p) !== n || !e.get(C)) return !1;
  let i = e.query.snapshot(E, n),
    a = e.query.snapshot(D, n);
  try {
    return (
      await t.safeDelete(`/bazaar/profile`, {
        additionalHeaders: { "ChatGPT-Account-ID": n, [l]: n },
      }),
      await Promise.all([i.cancel(), a.cancel()]),
      i.setData((e) =>
        e == null
          ? e
          : {
              ...e,
              pages: [{ history: [], cursor: void 0 }],
              pageParams: [void 0],
            },
      ),
      a.setData((e) =>
        e == null
          ? e
          : {
              ...e,
              pages: [{ preferences: [], cursor: void 0 }],
              pageParams: [void 0],
            },
      ),
      await Promise.all([i.invalidate(), a.invalidate()]),
      e.get(p) === n && e.get(g) === r
    );
  } catch {
    return !1;
  }
}
var E, D;
function O() {
  return (O = e(() => {
    (h(),
      y(),
      o(),
      _(),
      a(),
      m(),
      x(),
      s(),
      c(),
      i(),
      S(),
      (E = n(r, (e, { get: n }) => ({
        queryKey: [`chatgpt-ads`, e, n(g), `history`],
        enabled: e === n(p) && n(C),
        initialPageParam: void 0,
        getNextPageParam: (e) => e.cursor ?? void 0,
        staleTime: d.ONE_MINUTE,
        retry: !1,
        queryFn: ({ pageParam: n, signal: r }) =>
          t.safeGet(`/bazaar/history`, {
            additionalHeaders: { "ChatGPT-Account-ID": e, [l]: e },
            parameters: { query: { cursor: n } },
            signal: r,
          }),
      }))),
      (D = n(r, (e, { get: n }) => {
        let { data: r } = n(v);
        return {
          queryKey: [`chatgpt-ads`, e, n(g), `topics`],
          enabled:
            e === n(p) &&
            n(C) &&
            r != null &&
            r.bazaarPersonalizationEnabled !== !1 &&
            !r.bazaarPersonalizationUnavailable,
          initialPageParam: void 0,
          getNextPageParam: (e) => e.cursor ?? void 0,
          staleTime: d.ONE_MINUTE,
          retry: !1,
          queryFn: ({ pageParam: n, signal: r }) =>
            t.safeGet(`/bazaar/preferences`, {
              additionalHeaders: { "ChatGPT-Account-ID": e, [l]: e },
              parameters: { query: { cursor: n } },
              signal: r,
            }),
        };
      })));
  }))();
}
export { w as a, O as i, D as n, T as r, E as t };
//# sourceMappingURL=state-6720cb6ec36d.js.map
