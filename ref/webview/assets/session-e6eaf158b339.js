import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  S0t as r,
  Sjt as i,
  hjt as a,
  pjt as o,
  vYt as s,
  vjt as c,
} from "./app-shared-122c56612a72.js";
import { dF as l, fF as u } from "./app-initial-69cd8dbddec5.js";
async function d({
  accountId: e,
  requestBody: n,
  appearance: a,
  cancelUrl: s,
  purchaseAttemptId: c,
  signal: u,
}) {
  let d = new URLSearchParams(window.location.search),
    f = o(d),
    [p, m] = await Promise.all([n, l(`chatgpt_checkout`)]);
  u.throwIfAborted();
  let h = p.checkout_source ?? (f === `unknown` ? null : f),
    g = await t.safePost(`/payments/checkout`, {
      additionalHeaders: { ...m, "ChatGPT-Account-ID": e, [r]: e },
      signal: u,
      requestBody: {
        ...p,
        checkout_source: h,
        checkout_appearance: a,
        cancel_url: s,
        purchase_attempt_id: c,
      },
    });
  return (
    `checkout_session_id` in g &&
      i(g.checkout_session_id, h, d.get(`checkout_from`)),
    g
  );
}
function f() {
  return (f = e(() => {
    (c(), s(), u(), n(), a());
  }))();
}
export { f as n, d as t };
//# sourceMappingURL=session-e6eaf158b339.js.map
