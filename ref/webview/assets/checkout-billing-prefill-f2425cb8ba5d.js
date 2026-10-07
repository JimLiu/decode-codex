import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Bwt as t, Vwt as n, zwt as r } from "./app-initial-69cd8dbddec5.js";
function i({
  usesBillingAddressSection: e,
  isWalletPaymentOptional: t,
  hasRevealedBillingAddress: n,
  hasInlineSavedPayment: r = !1,
  isBillingPrefillPending: i = !1,
  shouldHideExpressCheckoutFallbackForm: a = !1,
}) {
  return e && !r && !i && !a && (t || n);
}
function a({
  hasCompleteBillingAddress: e,
  hasCompleteExpressCheckoutBillingAddress: t = !1,
  shouldExpandPrefilledBillingDetails: n,
  shouldWaitForSavedCardBillingAddress: r,
  hasSeenBillingAddressIncomplete: i,
}) {
  return e || (n && !r && !i) || t;
}
function o(e, t) {
  return !t && e?.minimal_billing_address_us === `treatment`;
}
function s({
  checkoutSessionId: e,
  initialSelectedContact: t,
  shouldUseBillingAddressContactPrefill: n,
  initialBillingAddress: i,
  initialBillingCountry: a,
  initialBillingName: o,
  shouldPrefillBillingCountry: s,
  showSavedAddressSummary: c = !1,
}) {
  let l = e.startsWith(`oaics_`),
    u = { mode: `billing`, ...(l ? { allowedCountries: [...r] } : {}) };
  if (n && t)
    return {
      ...u,
      ...(c && l ? { contacts: [], defaultValues: t } : { contacts: [t] }),
    };
  let d = a ?? i?.country;
  return !s || d == null
    ? u
    : {
        ...u,
        defaultValues: {
          ...(o == null ? {} : { name: o }),
          address: { ...(i ?? {}), country: d },
        },
      };
}
function c(e) {
  return typeof e == `string` && e.trim().length > 0;
}
function l(e) {
  return e?.trim().toUpperCase() || null;
}
function u(e) {
  return {
    country: l(e.country) ?? `KR`,
    postal_code: e.postal_code || void 0,
  };
}
function d(e, t) {
  return c(e) && (!y.has(e.trim().toUpperCase()) || c(t));
}
function f({ billingName: e, billingAddress: t }) {
  return !!(
    c(e) &&
    c(t?.line1) &&
    c(t?.city) &&
    c(t?.country) &&
    c(t?.postal_code)
  );
}
function p({ billingName: e, billingAddress: t }) {
  let n = t?.country;
  if (!c(e) || !c(t?.line1) || !c(n)) return !1;
  switch (n.trim().toUpperCase()) {
    case `AG`:
    case `GI`:
    case `MO`:
    case `VG`:
      return !0;
    case `SG`:
    case `SM`:
      return c(t.postal_code);
    case `AE`:
    case `CO`:
    case `HK`:
    case `ID`:
    case `KY`:
    case `NR`:
      return c(t.state);
    case `CR`:
    case `HN`:
    case `IE`:
    case `IQ`:
    case `JM`:
    case `KN`:
    case `PG`:
    case `SO`:
    case `SV`:
    case `VE`:
      return c(t.city) && c(t.state);
    case `AU`:
    case `BR`:
    case `CA`:
    case `CN`:
    case `ES`:
    case `IN`:
    case `IT`:
    case `JP`:
    case `KR`:
    case `MX`:
    case `PF`:
    case `RU`:
    case `TW`:
    case `US`:
      return c(t.city) && c(t.state) && c(t.postal_code);
    case `AT`:
    case `AX`:
    case `BE`:
    case `BL`:
    case `CH`:
    case `CZ`:
    case `DE`:
    case `DK`:
    case `EE`:
    case `FI`:
    case `FK`:
    case `FR`:
    case `GB`:
    case `GF`:
    case `GG`:
    case `GL`:
    case `GP`:
    case `GR`:
    case `GS`:
    case `GU`:
    case `HU`:
    case `IM`:
    case `IO`:
    case `JE`:
    case `LI`:
    case `LT`:
    case `LU`:
    case `LV`:
    case `MF`:
    case `MQ`:
    case `MY`:
    case `NC`:
    case `NL`:
    case `NO`:
    case `NZ`:
    case `PL`:
    case `PM`:
    case `PN`:
    case `PR`:
    case `PT`:
    case `RE`:
    case `RO`:
    case `SE`:
    case `SH`:
    case `SJ`:
    case `SK`:
    case `TC`:
    case `TR`:
    case `UA`:
    case `WF`:
    case `YT`:
    case `ZA`:
      return c(t.city) && c(t.postal_code);
    default:
      return c(t.city);
  }
}
function m(e, t) {
  let n = e?.address;
  return n == null ||
    !(t
      ? d(n.country, n.postal_code)
      : p({ billingName: e?.name, billingAddress: n }))
    ? null
    : {
        elementType: `address`,
        elementMode: `billing`,
        empty: !1,
        complete: !0,
        isNewAddress: !1,
        value: {
          name: e?.name ?? ``,
          address: {
            country: n.country ?? ``,
            line1: n.line1 ?? ``,
            line2: n.line2 ?? ``,
            city: n.city ?? ``,
            state: n.state ?? ``,
            postal_code: n.postal_code ?? ``,
          },
        },
      };
}
function h({
  initialBillingAddress: e,
  isContactPrefillEnabled: t,
  isExpandedPrefillEnabled: n,
  isNewStripeCustomer: r,
  isOpenAICheckoutSession: i,
  isStandardCheckout: a,
  selectedPaymentMethodType: o,
}) {
  let s = a && i,
    { address: c, name: l } = e ?? {},
    u =
      c != null &&
      (s ? p : f)({ billingName: l, billingAddress: c }) &&
      l != null &&
      c.country != null &&
      c.line1 != null
        ? {
            name: l,
            address: {
              city: c.city ?? ``,
              country: c.country,
              line1: c.line1,
              line2: c.line2 ?? ``,
              postal_code: c.postal_code ?? ``,
              state: c.state ?? ``,
            },
          }
        : void 0,
    d = t && u != null && !s;
  return {
    initialBillingAddressSelectedContact: u,
    initialBillingCountry: e?.address.country?.trim() || null,
    initialOaicsBillingName: (s && l?.trim()) || null,
    initialOaicsBillingAddressPrefill: s ? (u ?? null) : null,
    shouldExpandPrefilledBillingDetails: (d || (s && u != null)) && n,
    shouldPrefillBillingCountry: !d && i,
    shouldWaitForSavedCardBillingAddress:
      s && r !== !0 && (o == null || o === `card`),
    shouldUseBillingAddressContactPrefill: d,
    shouldUseOaicsBillingAddressPrefill: s,
  };
}
function g({
  initialBillingAddressSelectedContact: e,
  initialBillingCountry: t,
  initialOaicsBillingName: n,
  isPayPalPromoCheckout: r,
  oaicsBillingAddressPrefill: i,
  shouldPrefillBillingCountry: a,
  shouldUseBillingAddressContactPrefill: o,
}) {
  return {
    initialBillingAddress: i?.address ?? null,
    initialBillingCountry: i?.address.country ?? t,
    initialBillingName: i?.name ?? n,
    initialSelectedContact: e,
    shouldPrefillBillingCountry: a || i != null,
    shouldUseBillingAddressContactPrefill: o || (r && e != null),
  };
}
function _(e, t) {
  if (e != null && e.type === `card` && e.id.trim().length !== 0)
    return v(e.billing_details, t);
}
function v(e, t) {
  let { address: r, name: i } = e ?? {};
  if (r == null) return;
  let { city: a, country: o, line1: s, postal_code: c, state: l } = r,
    u = o?.trim().toUpperCase();
  if (
    p({ billingName: i, billingAddress: r }) &&
    i != null &&
    s != null &&
    u != null &&
    n(u) &&
    (t == null || u === t.trim().toUpperCase())
  )
    return {
      name: i,
      address: {
        city: a ?? ``,
        country: u,
        line1: s,
        line2: r.line2 ?? ``,
        postal_code: c ?? ``,
        state: l ?? ``,
      },
    };
}
var y;
function b() {
  return (b = e(() => {
    (t(), (y = new Set([`US`, `CA`, `IN`])));
  }))();
}
function x({
  country: e,
  localCurrency: t,
  promotionCurrency: n,
  hasPaidSubscription: r,
  isNoPaymentTrial: i,
  useSubscriptionCurrency: a,
  getSubscriptionCurrency: o,
  businessCurrencyOverride: s,
}) {
  if (n != null) return { country: e, currency: n };
  if (r && !i && a) {
    let e = o();
    if (e !== t) return { currency: e };
  }
  return { country: e, currency: s ?? t };
}
function S({
  checkout: e,
  checkoutSessionId: t,
  value: r,
  complete: i,
  options: a,
  state: o,
  hasMountedAddressRef: s,
  allowedCountry: c,
  currentPrefill: l,
  allowSavedCardPrefill: u,
  allowPreview: d,
  setPrefill: f,
  setOptions: p,
  setRevealed: m,
  isPaymentCompleteRef: h,
  onBillingPrefillResolved: g,
}) {
  let { type: y, billingDetails: b, payment_method: x } = r ?? {},
    S = u && !s.current && _(x, c);
  S && (f(S), g?.(x?.billing_details ?? null));
  let C = b?.address.country?.trim().toUpperCase(),
    w = o.run;
  if (
    (w != null &&
      (!i || y !== `card` || x != null || C !== w.country) &&
      (w.valid = !1),
    !d ||
      !i ||
      y !== `card` ||
      x != null ||
      C == null ||
      !n(C) ||
      l != null ||
      s.current ||
      o.hasAttempted ||
      e.prepareBillingPrefill == null)
  )
    return;
  let T = { checkoutId: t, country: C, valid: !0 };
  ((o.run = T),
    (o.hasAttempted = !0),
    p(a),
    e
      .prepareBillingPrefill(a, () => T.valid && o.run === T && !s.current)
      .then((e) => {
        if (!T.valid || s.current) return;
        g?.(e);
        let t = v(e, c);
        t != null && f(t);
      })
      .catch(() => void 0)
      .finally(() => {
        o.run === T &&
          ((o.run = null),
          p(null),
          (e.getLatestCheckoutState?.().id ?? e.id) === T.checkoutId &&
            m(h.current));
      }));
}
function C() {
  return (C = e(() => {
    (b(), t());
  }))();
}
export {
  h as a,
  m as c,
  b as d,
  d as f,
  i as h,
  g as i,
  a as l,
  l as m,
  S as n,
  s as o,
  o as p,
  C as r,
  u as s,
  x as t,
  p as u,
};
//# sourceMappingURL=checkout-billing-prefill-f2425cb8ba5d.js.map
