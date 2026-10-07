import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  Ckt as r,
  GJt as i,
  KJt as a,
  S4t as o,
  ZRt as s,
  eA as c,
  f7t as l,
  j7t as u,
  vYt as d,
} from "./app-shared-122c56612a72.js";
import { aT as f, iT as p, rT as m } from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./browser-session-probe-url-c27eb13aba00.js";
function _(e, t = {}) {
  S && v({ source: `renderer`, stage: e, details: t });
}
function v(e) {
  if (S) {
    (console.log(`[browser-session] ${JSON.stringify(e)}`),
      (C = [...C.slice(-49), e]));
    for (let e of w) e();
  }
}
function y() {
  if (S) {
    C = [];
    for (let e of w) e();
  }
}
function b(e) {
  return (
    w.add(e),
    () => {
      w.delete(e);
    }
  );
}
function x() {
  return C;
}
var S, C, w;
function T() {
  return (T = e(() => {
    (d(), (S = o.allowDebugMenu(r())), (C = []), (w = new Set()));
  }))();
}
var E, D;
function O() {
  return (O = e(() => {
    (f(),
      l(),
      s(),
      c(),
      a(),
      T(),
      h(),
      (E = u(i, ({ scope: e }) => ({
        gcTime: 1 / 0,
        queryFn: async () => {
          (y(),
            _(`eligibility_query_started`, {
              serviceAvailable: n.chatGptBrowserSession != null,
            }));
          let r =
            (await n.chatGptBrowserSession?.getLookupEligibility()) ?? null;
          return (
            _(`eligibility_query_completed`, {
              eligible: r?.eligible ?? !1,
              resultAvailable: r != null,
            }),
            r != null &&
              t(e, p, {
                arm64CheckPassed: r.arm64,
                browserHasVisibleWindow: r.browserHasVisibleWindow,
                browserIsRunning: r.browserIsRunning,
                eligible: r.eligible,
                macosCheckPassed: r.macOS,
              }),
            r
          );
        },
        queryKey: [`chatgpt-browser-session-lookup-eligibility`],
        retry: !1,
        staleTime: 1 / 0,
      }))),
      (D = u(i, ({ scope: e }) => ({
        gcTime: 1 / 0,
        queryFn: async ({ signal: r }) => {
          let i = n.chatGptBrowserSession;
          if (
            (_(`profile_query_started`, { serviceAvailable: i != null }),
            i == null)
          )
            return (
              _(`profile_query_skipped`, { reason: `service_unavailable` }),
              null
            );
          let a = crypto.randomUUID(),
            o = () => {
              i.cancelProbe(a);
            };
          if ((r.addEventListener(`abort`, o, { once: !0 }), r.aborted))
            return (_(`profile_query_aborted_before_probe`), o(), null);
          try {
            let { chatGptDesktopAuthOrigin: o } = await n.appInfo.get();
            if (r.aborted)
              return (_(`profile_query_aborted_before_probe`), null);
            let s = performance.now(),
              c = await i.probe(a, g(o), S ? v : void 0);
            return (
              r.aborted ||
                t(e, m, {
                  latencyMs: Math.round(performance.now() - s),
                  profileFound: c != null,
                }),
              _(`profile_query_completed`, { profileFound: c != null }),
              c
            );
          } catch (e) {
            throw (_(`profile_query_failed`), e);
          } finally {
            r.removeEventListener(`abort`, o);
          }
        },
        queryKey: [`chatgpt-browser-session-profile`],
        retry: !1,
        staleTime: 1 / 0,
      }))));
  }))();
}
export { T as a, x as i, D as n, b as o, O as r, E as t };
//# sourceMappingURL=browser-session-queries-d9fb0f8dda5d.js.map
