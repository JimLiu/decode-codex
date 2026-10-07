import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({
  isFreeWorkspace: e,
  workspaceMemberCount: t,
  minimumSeats: n = 0,
}) {
  let r = e && t != null && t > 0 ? t : void 0;
  return {
    minimumSeats: Math.max(r ?? v, n),
    defaultSeats: Math.max(r ?? y, n),
  };
}
function n(e) {
  let t = new URLSearchParams(e),
    n = t.get(`promoCode`)?.trim() || null,
    r = (n == null && t.get(`promo_campaign`)?.trim()) || null,
    i =
      t.get(`price_interval`) ??
      t.get(`selectedPlan`) ??
      (r == null ? h.ANNUAL : h.FLEXIBLE),
    a = Number.parseInt(t.get(`numSeats`) ?? ``, 10);
  return {
    promoCode: n,
    promoCampaign: r,
    priceInterval: i === h.FLEXIBLE ? h.FLEXIBLE : h.ANNUAL,
    requestedSeatQuantity: Number.isSafeInteger(a) && a > 0 ? a : null,
  };
}
function r({ input: e, metadata: t, eligibleCampaign: n }) {
  return e.promoCode != null && t?.plan_name === `chatgptteamplan`
    ? { promo_code: e.promoCode }
    : e.promoCode == null && n != null && e.priceInterval === h.FLEXIBLE
      ? {
          promo_campaign: {
            promo_campaign_id: n,
            is_coupon_from_query_param: !0,
          },
        }
      : {};
}
function i(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `id` in e &&
    typeof e.id == `string` &&
    `seatType` in e &&
    (e.seatType === m.STANDARD || e.seatType === m.PREMIUM)
  );
}
function a(e) {
  if (e.info_by_stripe_line_item_id != null)
    return e.info_by_stripe_line_item_id;
  if (
    e.checkout_provider !== `open_ai` ||
    (e.plan_name !== `chatgptteamplan` &&
      e.plan_name !== `self_serve_business_prolite`)
  )
    return null;
  let t = e.checkout_state;
  if (t == null || !Array.isArray(t.lineItems)) return null;
  let n = {};
  for (let e of t.lineItems)
    i(e) &&
      e.lineRole !== `initial_invoice` &&
      e.recurring != null &&
      (n[e.id] = { seat_type: e.seatType });
  return Object.keys(n).length > 0 ? n : null;
}
function o({
  currentPlan: e,
  nextPlan: t,
  hasFreeTrialPromo: n,
  hideSeatPickerLayerEnabled: r,
}) {
  return r && n && e === h.ANNUAL && t === h.FLEXIBLE;
}
function s({
  isFreeTrial: e,
  isStandardBusinessCheckout: t,
  serverEnabled: n,
  isEnabledForCheckout: r,
}) {
  return !e && t && (n === `true` || (n == null && r()));
}
function c({ businessSeatLineItems: e, lineItems: t, subtotalMinorUnits: n }) {
  if (e == null || t.length === 0) return null;
  let r = w(t, e);
  if (
    r == null ||
    !r.isMapped ||
    r.quantity <= 0 ||
    r.standardAmountMinorUnits + r.premiumAmountMinorUnits !== n
  )
    return null;
  let i = [];
  return (
    r.standardQuantity > 0 &&
      i.push({
        amountMinorUnits: r.standardAmountMinorUnits,
        quantity: r.standardQuantity,
        type: `standard`,
      }),
    r.premiumQuantity > 0 &&
      i.push({
        amountMinorUnits: r.premiumAmountMinorUnits,
        quantity: r.premiumQuantity,
        type: `premium`,
      }),
    i.length > 0 ? i : null
  );
}
function l({
  standardQuantity: e,
  premiumQuantity: t,
  minimumSeats: n,
  maximumSeats: r,
  assignedStandardMinimum: i = 0,
  assignedPremiumMinimum: a = 0,
}) {
  let o = Math.max(i, n - t, 0),
    s = Math.max(a, n - e, 0);
  return {
    standardMinimum: o,
    premiumMinimum: s,
    standardMaximum: Math.max(o, r - t),
    premiumMaximum: Math.max(s, r - e),
  };
}
function u({
  configuredDefaultSeats: e,
  fallbackDefaultSeats: t,
  maxSeats: n,
  minimumSeats: r,
}) {
  let i = p(e) ?? t;
  return Math.max(r, Math.min(n, i));
}
function d({ configuredSeatQuantities: e, maxSeats: t, minimumSeats: n }) {
  let r =
      p(typeof e == `object` && e && `default` in e ? e.default : void 0) ??
      b.standardSeats,
    i =
      p(typeof e == `object` && e && `prolite` in e ? e.prolite : void 0) ??
      b.premiumSeats,
    a = r + i;
  return r < 0 || i < 0 || a < n || a > t
    ? { ...b }
    : { standardSeats: r, premiumSeats: i };
}
function f(
  e,
  {
    checkoutUiMode: t,
    isPremiumSeatsEnabled: n,
    getConfiguredDefaultSeats: r,
    getConfiguredSeatQuantities: i,
  },
) {
  let a = e.team_plan_data,
    o =
      typeof e.promo_campaign == `string`
        ? e.promo_campaign
        : e.promo_campaign?.promo_campaign_id;
  if (
    t !== `custom` ||
    e.plan_name !== `chatgptteamplan` ||
    a?.price_interval !== `month` ||
    a.existing_workspace_id != null ||
    a.seat_quantities != null ||
    o === `team-1-month-free` ||
    !n() ||
    (a.seat_quantity !== y &&
      a.seat_quantity !==
        u({
          configuredDefaultSeats: r(),
          fallbackDefaultSeats: y,
          maxSeats: 200,
          minimumSeats: v,
        }))
  )
    return a;
  let { standardSeats: s, premiumSeats: c } = d({
    configuredSeatQuantities: i(),
    maxSeats: 200,
    minimumSeats: v,
  });
  return {
    ...a,
    seat_quantity: s + c,
    seat_quantities: [
      { seat_type: m.STANDARD, quantity: s },
      { seat_type: m.PREMIUM, quantity: c },
    ],
  };
}
function p(e) {
  let t = typeof e == `string` && e.trim() !== `` ? Number(e) : e;
  return typeof t == `number` && Number.isSafeInteger(t) ? t : null;
}
var m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((m = { STANDARD: `default`, PREMIUM: `prolite` }),
      (h = (function (e) {
        return ((e.FLEXIBLE = `month`), (e.ANNUAL = `year`), e);
      })({})),
      (g = `https://openai.com/contact-sales/?utm_medium=product&utm_source=website&utm_campaign=PLG-Business-201-seats`),
      (_ = `https://openai.com/contact-sales/?utm_medium=product&utm_source=website&utm_campaign=PLG-Business-999-seats`),
      (v = 2),
      (y = 5),
      (b = { standardSeats: 5, premiumSeats: 0 }),
      (x = () => v),
      (S = () => y),
      (C = [`us`, `eu`, `jp`, `ca`, `kr`, `au`, `sg`, `in`, `ae`, `gb`]),
      (w = (e, t) => {
        let n = e.filter((e) => e.recurring?.interval != null),
          r = n.flatMap((e) => {
            if (e.id == null) return [];
            let n = t?.[e.id]?.seat_type;
            return n !== m.STANDARD && n !== m.PREMIUM
              ? []
              : [{ lineItem: e, seatType: n }];
          }),
          i = r.length > 0,
          a = !i && n.length === 1 ? n[0] : void 0,
          o = r[0]?.lineItem ?? a;
        if (!o?.recurring?.interval) return;
        let s = r.filter(({ seatType: e }) => e === m.STANDARD),
          c = r.filter(({ seatType: e }) => e === m.PREMIUM),
          l = (e) => e.reduce((e, { lineItem: t }) => e + (t.quantity ?? 0), 0),
          u = (e) =>
            e.reduce(
              (e, { lineItem: t }) => e + t.subtotal.minorUnitsAmount,
              0,
            ),
          d = i ? l(s) : (a?.quantity ?? 0),
          f = l(c),
          p = i ? u(s) : (a?.subtotal.minorUnitsAmount ?? 0),
          g = u(c);
        return {
          interval: o.recurring.interval === `month` ? h.FLEXIBLE : h.ANNUAL,
          quantity: d + f,
          standardQuantity: d,
          premiumQuantity: f,
          standardAmountMinorUnits: p,
          premiumAmountMinorUnits: g,
          isMapped: i,
        };
      }));
  }))();
}
export {
  T as _,
  h as a,
  n as c,
  a as d,
  c as f,
  x as g,
  w as h,
  m as i,
  r as l,
  S as m,
  C as n,
  u as o,
  t as p,
  _ as r,
  f as s,
  g as t,
  l as u,
  o as v,
  s as y,
};
//# sourceMappingURL=business-checkout-a788e1236aa6.js.map
