import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gjt as t,
  Gvt as n,
  Uvt as r,
  Wjt as i,
  cjt as a,
  ojt as o,
} from "./app-shared-122c56612a72.js";
function s(e, { includeTrustedDevices: t = !1 } = {}) {
  let n = { "ChatGPT-Account-ID": e };
  return {
    addPassword: {
      queryKey: [`chatgpt-security`, e, `add-password-eligibility`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/accounts/add_password/eligibility`, {
          additionalHeaders: n,
          signal: e,
        }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    changePassword: {
      queryKey: [`chatgpt-security`, e, `change-password-eligibility`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/accounts/change_password/eligibility`, {
          additionalHeaders: n,
          signal: e,
        }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    mfa: {
      queryKey: [`chatgpt-security`, e, `mfa`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/accounts/mfa_info`, { additionalHeaders: n, signal: e }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    sessions: {
      queryKey: [
        `chatgpt-security`,
        e,
        `sessions`,
        { includeTrustedDevices: t },
      ],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/accounts/sessions`, {
          additionalHeaders: n,
          parameters: { query: { include_trusted_devices: t || void 0 } },
          signal: e,
        }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    linkedApps: {
      queryKey: [`chatgpt-security`, e, `linked-apps`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/client_applications`, { additionalHeaders: n, signal: e }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    cyber: {
      queryKey: [`chatgpt-security`, e, `cyber`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/cyber_verification/status`, {
          additionalHeaders: n,
          signal: e,
        }),
      staleTime: i.ONE_MINUTE,
      retry: !1,
    },
    protection: {
      queryKey: [`chatgpt-security`, e, `protection`],
      queryFn: ({ signal: e }) =>
        c.safeGet(`/accounts/security_settings/info`, {
          additionalHeaders: n,
          signal: e,
        }),
      staleTime: i.ONE_MINUTE,
      refetchOnWindowFocus: `always`,
      retry: !1,
    },
  };
}
var c;
function l() {
  return (l = e(() => {
    (n(), t(), a(), (c = new o({ getAdditionalHeaders: r })));
  }))();
}
export { s as n, c as r, l as t };
//# sourceMappingURL=client-d1fa5314848a.js.map
