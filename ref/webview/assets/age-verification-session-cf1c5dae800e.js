import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Zft as r,
  cft as i,
  ckt as a,
  lkt as o,
  mkt as s,
  n9t as c,
  oft as l,
  t9t as u,
} from "./app-shared-122c56612a72.js";
import { IAn as d, RAn as f } from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./persona-7c9307bbd718.js";
function h(e, n, i, s) {
  let c = e.get(a),
    f = e.query.snapshot(d),
    m = e.query.snapshot(l),
    h = new u(e.queryClient, f.getOptions()),
    g = new u(e.queryClient, m.getOptions()),
    _ = new AbortController(),
    v = !1,
    y = !1,
    b = !1,
    x,
    S = () =>
      !v && e.get(r) === n.accountId && e.get(a) === c && e.get(o) === n.userId,
    C = () => {
      w();
    };
  async function w() {
    if (S() && !y) {
      ((y = !0), i({ phase: `refreshing` }));
      try {
        if (
          (await t.safePost(`/settings/clear_is_adult_caches`, {
            additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
            signal: _.signal,
          }),
          !S() || (await Promise.all([f.cancel(), m.cancel()]), !S()))
        )
          return;
        let [e] = await Promise.all([
          h.refetch({ cancelRefetch: !1, throwOnError: !0 }),
          g.refetch({ cancelRefetch: !1, throwOnError: !0 }),
        ]);
        S() &&
          i(
            e.data?.has_verified_age_or_dob === !0
              ? { phase: `redirect` }
              : { phase: `pending`, retry: C },
          );
      } catch {
        S() && i({ phase: `refresh-error`, retry: C });
      } finally {
        y = !1;
      }
    }
  }
  function T() {
    if (S() && !y) {
      if (b) {
        C();
        return;
      }
      ((y = !0),
        i({ phase: `loading` }),
        s?.(),
        (x = p({
          accountId: n.accountId,
          onLoad: () => {
            S() && i({ phase: `active` });
          },
          onComplete: () => {
            S() && ((x = void 0), (y = !1), (b = !0), C());
          },
          onCancel: () => {
            ((x = void 0), (y = !1), S() && i({ phase: `canceled`, retry: T }));
          },
          onError: () => {
            ((x = void 0), (y = !1), S() && i({ phase: `error`, retry: T }));
          },
        })));
    }
  }
  return {
    start: T,
    dispose() {
      ((v = !0),
        h.destroy(),
        g.destroy(),
        _.abort(),
        f.cancel(),
        m.cancel(),
        x?.());
    },
  };
}
function g() {
  return (g = e(() => {
    (c(), s(), f(), n(), i(), m());
  }))();
}
export { g as n, h as t };
//# sourceMappingURL=age-verification-session-cf1c5dae800e.js.map
