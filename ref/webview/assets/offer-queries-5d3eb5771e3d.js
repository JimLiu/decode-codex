import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  S0t as r,
  sYt as i,
  vYt as a,
} from "./app-shared-122c56612a72.js";
import { nwt as o, swt as s } from "./app-initial-69cd8dbddec5.js";
function c({
  accountId: e,
  promoCode: t,
  planName: n,
  promotion: r,
  isLoading: i,
  error: a,
}) {
  let s = !!t && (n === `chatgptpro` || n === `chatgptprolite`),
    c = o(s && r?.is_eligible ? r.metadata : null),
    l = s && (e == null || i);
  return {
    lockedProPlanName: c,
    proPromotionPending: l,
    proSelectionBlocked: s && (l || a != null || (c != null && c !== n)),
  };
}
function l({ accountId: e, promoCode: t, planName: n }) {
  return i({
    queryKey: [`pro-checkout-promotion`, e, t],
    enabled: e != null && !!t && (n === `chatgptpro` || n === `chatgptprolite`),
    queryFn: ({ signal: n }) => {
      if (e == null || !t)
        throw Error(`Promotion requires an account and code`);
      return u({ accountId: e, code: t, kind: `promo`, signal: n });
    },
    staleTime: 0,
    retry: !1,
  });
}
async function u({ accountId: e, code: n, kind: i, signal: a }) {
  let o = {
      additionalHeaders: { "ChatGPT-Account-ID": e, [r]: e },
      parameters: { path: { code: n }, query: { type: i } },
      signal: a,
    },
    s = await t.safeGet(`/promotions/eligibility/{code}`, o);
  return (
    a.throwIfAborted(),
    s.is_eligible
      ? t.safeGet(`/promotions/metadata/{code}`, o)
      : { ...s, metadata: null }
  );
}
function d() {
  return (d = e(() => {
    (s(), a(), n());
  }))();
}
export { l as i, u as n, d as r, c as t };
//# sourceMappingURL=offer-queries-5d3eb5771e3d.js.map
