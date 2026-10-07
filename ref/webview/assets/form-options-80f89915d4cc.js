import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Gdn as t, Sdn as n, udn as r } from "./app-shared-122c56612a72.js";
import { ho as i, po as a } from "./app-primary-1a9a7a89414a.js";
import { a as o, c as s } from "./policy-1fcace2828ea.js";
function c(e, t) {
  let n = l.safeParse(
      e.getLayer(`1461259566`).get(`payment_method_order`, null),
    ),
    r = n.success ? n.data : void 0;
  if (r == null || r.length === 0) {
    let t = l.safeParse(
      e.getDynamicConfig(`247832287`).get(`payment_method_order`, null),
    );
    r = t.success && t.data.length > 0 ? t.data : void 0;
  }
  let i = e.getLayer(`2160290604`).get(`pe_layout_mode`, `tabs`),
    o = e.getLayer(`4224149292`).get(`hide_payment_element_name`, !1);
  return a(
    {
      ...(t?.isPaypalPromoCheckout ? s : {}),
      defaultValues: t?.email ? { billingDetails: { email: t.email } } : void 0,
    },
    {
      checkoutSessionId: t?.checkoutSessionId,
      isNewStripeCustomer: t?.isNewStripeCustomer,
      nativeSaveDefault: t?.nativeSaveDefault,
      useMinimalBillingAddress: t?.useMinimalBillingAddress,
      minimalBillingAddress: t?.minimalBillingAddress,
      paymentMethodOrder: r,
      paymentElementLayoutMode: i,
      shouldHidePaymentElementName: o || t?.isPaypalPromoCheckout,
      isGooglePayEnabled:
        t?.isNewStripeCustomer === !0 &&
        e.getLayer(`2160290604`).get(`is_google_pay_pe_enabled`, !1),
    },
  );
}
var l;
function u() {
  return (u = e(() => {
    (o(),
      i(),
      r(),
      (l = n(t()).transform((e) => e.filter((e) => typeof e == `string`))));
  }))();
}
export { u as n, c as t };
//# sourceMappingURL=form-options-80f89915d4cc.js.map
