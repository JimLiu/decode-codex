import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Ndn as r,
  Rdn as i,
  Sdn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { i as s, r as c } from "./phone-number-input-8bb61c0f730d.js";
function l(...e) {
  return [...new Set(e.flat())].filter((e) => typeof e == `string` && u.has(e));
}
var u;
function d() {
  return (d = e(() => {
    (s(), (u = new Set(c())));
  }))();
}
async function f(e, n, r) {
  return m.parse(
    await t.safePost(`/accounts/mfa/factor_decision`, {
      requestBody: { entrypoint: n },
      additionalHeaders: { "ChatGPT-Account-ID": e },
      signal: r,
      retry: !1,
    }),
  );
}
function p(e, t) {
  return {
    queryKey: [`chatgpt-security`, e, `factor-decision`, t],
    queryFn: ({ signal: t }) => f(e, `security_settings`, t),
    staleTime: 0,
    gcTime: 0,
    retry: !1,
    placeholderData: void 0,
  };
}
var m;
function h() {
  return (h = e(() => {
    (o(), n(), (m = i({ recommended_factors: a(r(`sms`)) })));
  }))();
}
export { d as i, p as n, l as r, h as t };
//# sourceMappingURL=recommendation-status-5237b1b78546.js.map
