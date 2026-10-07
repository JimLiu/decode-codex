import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  S0t as r,
  vYt as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  return { "ChatGPT-Account-ID": e, [r]: e };
}
function o(e, t) {
  let n = e.name?.trim() || t,
    r = e.email?.trim();
  return r
    ? {
        name: n,
        email: r,
        phone_number: e.phone_number ?? null,
        relationship: e.relationship ?? null,
      }
    : null;
}
function s(e, n) {
  let r = [`trusted-contact`, e, n],
    i = a(n);
  return {
    enabled: {
      queryKey: [...r, `enabled`],
      queryFn: async ({ signal: e }) =>
        (
          await t.safeGet(`/trusted_contact/enabled`, {
            additionalHeaders: i,
            signal: e,
          })
        ).enabled,
      staleTime: 3e4,
      retry: !1,
    },
    list: {
      queryKey: [...r, `list`],
      queryFn: ({ signal: e }) =>
        t.safeGet(`/trusted_contact`, { additionalHeaders: i, signal: e }),
      staleTime: 3e4,
      retry: !1,
    },
  };
}
function c() {
  return (c = e(() => {
    (i(), n());
  }))();
}
export { s as i, o as n, c as r, a as t };
//# sourceMappingURL=client-f2e077159650.js.map
