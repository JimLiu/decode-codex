import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ajt as t, cjt as n, sYt as r } from "./app-shared-122c56612a72.js";
import { t as i } from "./payment-methods-cafa99dd62be.js";
function a(e) {
  return r({
    queryKey: [`consumer-billing`, e, `billing-info`],
    queryFn: ({ signal: n }) =>
      t.safeGet(`/payments/billing_info`, {
        parameters: { query: { account_id: e } },
        signal: n,
      }),
    staleTime: 0,
    retry: !1,
  });
}
async function o(e, t) {
  await Promise.all([
    e.queryClient.invalidateQueries({ queryKey: [`consumer-billing`, t] }),
    e.queryClient.invalidateQueries({ queryKey: [`accounts`] }),
    e.queryClient.invalidateQueries({ queryKey: [`usage-settings`] }),
  ]);
}
function s() {
  return (s = e(() => {
    (n(), i());
  }))();
}
export { s as n, o as r, a as t };
//# sourceMappingURL=queries-89fe9d2a29ee.js.map
