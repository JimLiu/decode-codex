import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ajt as t,
  cjt as n,
  o9t as r,
  sYt as i,
  u9t as a,
} from "./app-shared-122c56612a72.js";
function o(e) {
  return i({
    queryKey: [`consumer-billing`, e, `payment-methods`],
    queryFn:
      e == null
        ? a
        : ({ signal: n }) =>
            t.safeGet(`/payments/payment_methods`, {
              parameters: { query: { account_id: e } },
              signal: n,
            }),
    staleTime: 0,
    retry: !1,
  });
}
function s() {
  return (s = e(() => {
    (r(), n());
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=payment-methods-cafa99dd62be.js.map
