import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Cjt as n,
  Gvt as r,
  Hdn as i,
  Rdn as a,
  _dn as o,
  bjt as s,
  hjt as c,
  pjt as l,
  sYt as u,
  udn as d,
  vjt as f,
} from "./app-shared-122c56612a72.js";
import {
  $wt as p,
  DTt as m,
  Wwt as h,
  dTt as g,
  kTt as _,
} from "./app-initial-69cd8dbddec5.js";
import { Ev as v, Tv as y } from "./app-primary-1a9a7a89414a.js";
import { a as b } from "./policy-1fcace2828ea.js";
function x(e) {
  return `${T}/${e}`;
}
function S(e) {
  let t = typeof e == `string` ? new URLSearchParams(e) : e,
    n = new URLSearchParams();
  for (let [e, r] of t.entries())
    (/^utm_/i.test(e) || E.has(e)) && n.append(e, r);
  return n;
}
function C(e, t) {
  if (typeof window > `u`) return;
  let n = S(t);
  if (n.size !== 0)
    try {
      window.sessionStorage.setItem(x(e), n.toString());
    } catch {}
}
function w(e, t) {
  if (typeof window > `u`) return t;
  try {
    let n = window.sessionStorage.getItem(x(e));
    if (n == null) return t;
    for (let [e, r] of S(n).entries()) t.append(e, r);
  } catch {}
  return t;
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = `oai/apps/paypalPromoCheckoutAttribution`),
      (E = new Set([
        `ad_id`,
        `campaign_id`,
        `channel_id`,
        `click_id`,
        `is_test_mode`,
        `partner_id`,
        `partner_user_id`,
        `placement_id`,
        `promo_campaign`,
        `promoCode`,
        `referral_ts`,
        `trace_id`,
        `ts`,
        `uuid`,
      ])));
  }))();
}
function O(e) {
  return u({
    queryKey: [`checkout-workspace-members`, e],
    enabled: e != null,
    queryFn: ({ signal: n }) => {
      if (e == null) throw Error(`Checkout workspace missing`);
      return t.safeGet(`/accounts/{account_id}/users`, {
        parameters: { path: { account_id: e }, query: { limit: 1, offset: 0 } },
        signal: n,
      });
    },
    staleTime: 0,
    retry: !1,
  });
}
function k(e, n) {
  return u({
    queryKey: [
      `subscription-checkout`,
      e,
      n.processorEntity,
      n.checkoutSessionId,
    ],
    queryFn: ({ signal: e }) =>
      t.safeGet(`/payments/checkout/{processor_entity}/{checkout_session_id}`, {
        parameters: {
          path: {
            processor_entity: n.processorEntity,
            checkout_session_id: n.checkoutSessionId,
          },
        },
        signal: e,
      }),
    staleTime: 0,
    gcTime: 0,
    retry: !1,
    refetchOnWindowFocus: !1,
    refetchOnReconnect: !1,
  });
}
function A(e, t) {
  let r = new URLSearchParams({
      stripe_session_id: e.checkout_session_id,
      processor_entity: e.processor_entity,
      source: l(t),
    }),
    i =
      e.confirm_return_url == null
        ? null
        : new URL(e.confirm_return_url, window.location.origin).searchParams,
    a = i?.get(`account_id`);
  for (let e of [`plan_type`, `campaign`]) {
    let t = i?.get(e);
    t != null && r.set(e, t);
  }
  if ((a != null && r.set(`account_id`, a), t != null)) {
    (s(t, r), v(t, r));
    let n = new URLSearchParams(t).get(`return_to`);
    e.checkout_kind === h.RateLimitReset
      ? n != null && r.set(`return_to`, n)
      : e.checkout_kind === h.StandaloneCredit &&
        n != null &&
        _(n) &&
        r.set(`return_to`, m(n, `/settings/usage`));
  }
  if (e.entry_point === `paypal_promo_checkout`) {
    let n = w(e.checkout_session_id, new URLSearchParams()),
      i = S(t ?? ``),
      a = new Set(i.keys());
    (n.forEach((e, t) => {
      a.has(t) || i.append(t, e);
    }),
      i.forEach((e, t) => r.append(t, e)));
  }
  return (
    n(e.checkout_session_id, r),
    `${e.checkout_kind === h.RateLimitReset && e.status === `complete` ? `/payments/success-rate-limit-reset` : `/checkout/verify`}?${r.toString()}`
  );
}
function j(e, t, n) {
  let r = p(e, new URLSearchParams(t), n);
  if (r == null) return A(e, t);
  let i = new URL(r, window.location.origin);
  return (v(t, i.searchParams), `${i.pathname}${i.search}`);
}
var M, N, P;
function F() {
  return (F = e(() => {
    (g(),
      f(),
      D(),
      b(),
      d(),
      r(),
      y(),
      c(),
      (M = a({
        processorEntity: o([`openai_llc`, `openai_ie`]),
        checkoutSessionId: i().regex(/^(cs_|oaics_)[A-Za-z0-9_]+$/),
      })),
      (N = o([`plus`, `go`, `pro5x`, `pro`, `team`])),
      (P = {
        plus: `chatgptplusplan`,
        go: `chatgptgoplan`,
        pro5x: `chatgptprolite`,
        pro: `chatgptpro`,
        team: `chatgptteamplan`,
      }));
  }))();
}
export {
  k as a,
  N as c,
  C as d,
  w as f,
  M as i,
  S as l,
  P as n,
  O as o,
  A as r,
  F as s,
  j as t,
  D as u,
};
//# sourceMappingURL=session-3d8f3afe963f.js.map
