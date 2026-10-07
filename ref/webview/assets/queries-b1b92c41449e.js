import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  f7t as a,
  k7t as o,
  nOt as s,
  rOt as c,
  sYt as l,
} from "./app-shared-122c56612a72.js";
function u(e) {
  return l({
    queryKey: s(e),
    queryFn: ({ signal: e }) =>
      t.safeGet(`/accounts/check/{version}`, {
        parameters: { path: { version: `v4-2023-04-27` } },
        signal: e,
      }),
    staleTime: 0,
    refetchOnMount: `always`,
    refetchOnWindowFocus: `always`,
    retry: !1,
    retryOnMount: !1,
    select: (t) => t.accounts[e],
  });
}
function d(e) {
  let n = [`consumer-billing`, e, `wallet`];
  return l({
    queryKey: n,
    queryFn: async ({ signal: r, client: i }) => {
      let a = await t.safeGet(`/accounts/{account_id}/customer-balance`, {
        parameters: {
          path: { account_id: e },
          query: { include_redemption_status: !0 },
        },
        signal: r,
      });
      return i.getQueryData(n)?.has_redeemed_gift_card === !0 &&
        a.has_redeemed_gift_card == null
        ? { ...a, has_redeemed_gift_card: !0 }
        : a;
    },
    staleTime: 0,
    gcTime: 0,
    retry: !1,
    retryOnMount: !1,
    refetchOnMount: `always`,
    refetchOnReconnect: `always`,
    refetchOnWindowFocus: `always`,
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (a(), c(), r(), i(), (f = o(n, u)), (p = o(n, d)));
  }))();
}
export { m as i, u as n, p as r, f as t };
//# sourceMappingURL=queries-b1b92c41449e.js.map
