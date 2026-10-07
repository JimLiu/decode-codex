const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./receipt-132da1e923d3.js",
      "./receipt-9e710275efeb.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { readCreditPurchaseReceipt: e } = await import(
          `./receipt-132da1e923d3.js`
        );
        return { readCreditPurchaseReceipt: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
      import.meta.url,
    )
  ).readCreditPurchaseReceipt();
}
async function i(e) {
  (
    await n(
      async () => {
        let { clearCreditPurchaseTask: e } = await import(
          `./receipt-132da1e923d3.js`
        );
        return { clearCreditPurchaseTask: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
      import.meta.url,
    )
  ).clearCreditPurchaseTask(e);
}
function a() {
  return (a = e(() => {
    t();
  }))();
}
a();
export { i as clearCreditPurchaseTask, r as readCreditPurchaseReceipt };
//# sourceMappingURL=credit-checkout-795f868a6cbe.js.map
