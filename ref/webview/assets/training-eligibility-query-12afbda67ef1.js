import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  o9t as r,
  u9t as i,
} from "./app-shared-122c56612a72.js";
function a({ account: e, userId: n, settingsAccountId: r, enabled: a = !0 }) {
  return {
    queryKey: [`chatgpt-training-eligibility`, n, e?.id],
    queryFn:
      e == null
        ? i
        : () =>
            t.safeGet(`/accounts/data_usage_for_training`, {
              additionalHeaders: { "ChatGPT-Account-ID": e.id },
            }),
    enabled: a && e?.structure === `workspace` && r === e.id,
    staleTime: 0,
  };
}
function o() {
  return (o = e(() => {
    (r(), n());
  }))();
}
export { o as n, a as t };
//# sourceMappingURL=training-eligibility-query-12afbda67ef1.js.map
