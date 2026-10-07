import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  Rdn as r,
  _dn as i,
  sYt as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { TCt as s, lWt as c, uWt as l } from "./app-initial-69cd8dbddec5.js";
import { n as u, t as d } from "./billing-pricing-3e016ebd634c.js";
function f(e, t, n) {
  let r = p(t);
  return a({
    queryKey: [
      `consumer-billing`,
      e,
      `subscription-pricing`,
      r,
      t?.billing_currency,
    ],
    queryFn: async ({ signal: e }) => {
      if (r == null) return null;
      let i = await d({
          country:
            t?.pricing_scope === `country`
              ? (t.price_country ?? void 0)
              : void 0,
          currency: t?.billing_currency,
          isPricingEnabled: n,
          signal: e,
        }),
        a = v.safeParse(i);
      if (!a.success) return null;
      let o = a.data;
      return o.currency_config.symbol_code === t?.billing_currency ? o : null;
    },
    enabled: r != null,
    staleTime: 0,
    retry: !1,
  });
}
function p(e) {
  return e?.pricing_scope === `country` && e.price_country != null
    ? e.price_country
    : e?.pricing_scope === "default" && e.price_country === null
      ? e.billing_currency
      : null;
}
function m(e, t) {
  return (
    e != null &&
    p(e) != null &&
    t.currency_config.symbol_code === e.billing_currency &&
    (e.pricing_scope !== `country` || t.country_code === e.price_country)
  );
}
function h(e, t, n, r = Date.now()) {
  let i = e.entitlement.discount?.discount_expires_at,
    a = e.entitlement.renews_at;
  if (i == null || a == null || t == null || n == null) return;
  let o = Math.ceil((Date.parse(i) - r) / 864e5),
    s = Math.ceil((Date.parse(a) - r) / 864e5);
  if (!Number.isFinite(o) || !Number.isFinite(s) || Math.abs(o - s) > 1) return;
  let c = e.account.plan_type;
  if (!l(c)) return;
  let u =
    t.scheduled_billing_period ??
    t.billing_period ??
    e.entitlement.billing_period;
  if (u == null || !m(t, n)) return;
  let d =
    u === `yearly` ? n.currency_config[c]?.year : n.currency_config[c]?.month;
  if (d != null)
    return {
      amount: u === `yearly` ? Math.round(d.amount * 12) : d.amount,
      currency: t.billing_currency,
      period: u,
    };
}
var g, _, v;
function y() {
  return (y = e(() => {
    (o(),
      c(),
      u(),
      s(),
      (g = r({
        amount: n().nonnegative(),
        tax: i([`inclusive`, `exclusive`]).optional(),
      })),
      (_ = r({ month: g.optional(), year: g.optional() })),
      (v = r({
        country_code: t(),
        currency_config: r({
          symbol_code: t().min(1),
          minor_unit_exponent: n().int().nonnegative().nullish(),
          pricing_rollout_gate: t().nullish(),
          go: _.optional(),
          plus: _.optional(),
          prolite: _.optional(),
          pro: _.optional(),
          promax: _.optional(),
          business: _.optional(),
          business_prolite: _.optional(),
          business_non_profit: _.optional(),
        }),
      })));
  }))();
}
export { m as a, y as i, h as n, f as o, p as r, v as t };
//# sourceMappingURL=queries-8d4ea6590a83.js.map
