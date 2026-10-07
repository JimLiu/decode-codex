import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ajt as t, cjt as n, sYt as r } from "./app-shared-122c56612a72.js";
import { r as i, t as a } from "./pure-98fbcd3a7769.js";
function o(e) {
  let t = getComputedStyle(document.body);
  return {
    theme: e ? `night` : `stripe`,
    labels: `floating`,
    variables: {
      colorPrimary: t.getPropertyValue(`--color-text`).trim() || void 0,
      colorText: t.color || void 0,
      colorTextPlaceholder:
        t.getPropertyValue(`--color-text-tertiary`).trim() || void 0,
      colorBackground:
        t.getPropertyValue(`--color-background-primary-soft`).trim() || void 0,
      colorDanger: t.getPropertyValue(`--color-text-danger`).trim() || void 0,
      fontFamily: t.fontFamily || void 0,
      fontSizeBase: t.getPropertyValue(`--text-sm`).trim() || void 0,
      borderRadius: t.getPropertyValue(`--radius-md`).trim() || void 0,
      spacingUnit: t.getPropertyValue(`--spacing`).trim() || void 0,
    },
  };
}
function s(e) {
  return r({
    queryKey: [`consumer-billing-setup`, e, `stripe-client`],
    queryFn: async ({ signal: n }) => {
      let r = await t.safeGet(`/payments/stripe_client_bootstrap`, {
          parameters: { query: { account_id: e } },
          signal: n,
        }),
        a = await i(r.publishable_key);
      if (a == null) throw Error(`Could not load payment form`);
      return { stripe: a, currency: r.currency };
    },
    staleTime: 1 / 0,
    retry: !1,
  });
}
function c() {
  return (c = e(() => {
    (a(), n());
  }))();
}
export { c as n, s as r, o as t };
//# sourceMappingURL=stripe-client-5b76b0755c70.js.map
