import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BHt as n,
  FHt as r,
  KHt as i,
  MKt as a,
  PHt as o,
  VHt as s,
  ZRt as c,
  zHt as l,
} from "./app-shared-122c56612a72.js";
var u, d, f;
function p() {
  return (p = e(() => {
    ((u = {
      $type: `protobuf_analytics_events.v1.CodexOnboardingEntrypointLoginSucceeded`,
    }),
      (d = {
        $type: `protobuf_analytics_events.v1.CodexOnboardingEntrypointStarted`,
      }),
      (f = {
        $type: `protobuf_analytics_events.v1.CodexOnboardingEntrypointCompleted`,
      }));
  }))();
}
function m(e) {
  return e == null ? {} : { onboardingEntrypoint: S[e] };
}
function h(e, n) {
  t(e, u, { onboardingEntrypoint: S[n] });
}
function g(e, n) {
  (t(e, o, { ...m(n) }), n != null && t(e, d, { onboardingEntrypoint: S[n] }));
}
function _(e, n, r) {
  t(e, s, { step: n, ...m(r) });
}
function v(e, n, r) {
  t(e, l, { step: n, ...m(r) });
}
function y(e, r, i) {
  t(e, n, { step: r, ...m(i) });
}
function b(e, n, r) {
  t(e, i, { phase: n, action: r });
}
function x(e, n) {
  t(e, f, { onboardingEntrypoint: S[n] });
}
var S;
function C() {
  return (C = e(() => {
    (a(),
      p(),
      c(),
      (S = { life_sciences: r.CODEX_ONBOARDING_ENTRYPOINT_LIFE_SCIENCES }));
  }))();
}
export {
  h as a,
  _ as c,
  x as i,
  b as l,
  C as n,
  v as o,
  g as r,
  y as s,
  m as t,
};
//# sourceMappingURL=onboarding-analytics-efc98dd76c40.js.map
