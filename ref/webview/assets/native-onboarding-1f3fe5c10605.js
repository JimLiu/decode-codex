import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { BJt as t } from "./app-shared-122c56612a72.js";
function n() {
  let e = t().trim();
  return (
    (/iPad|iPhone|iPod/.test(e) && !/Safari/.test(e)) ||
    (/Android/.test(e) && /Version\/\d+\.\d+/.test(e)) ||
    /; wv|webview|fbav|fb_iab|fban|instagram|line\/|kakaotalk|snapchat|tiktok/i.test(
      e,
    )
  );
}
function r(e) {
  return typeof window > `u` || !n()
    ? !1
    : window.webkit?.messageHandlers?.hmpWorkspaceCreated !== void 0 ||
        new URLSearchParams(e).get(`native_deferred_persona_verification`) ===
          `true`;
}
function i(e) {
  if (typeof window > `u` || !n()) return !1;
  let r = window,
    i = t(),
    a = btoa(JSON.stringify(e)),
    o;
  if (/iPad|iPhone|iPod/.test(i)) {
    let t = r.webkit?.messageHandlers;
    o = {
      enterprise_onboarding_complete: t?.onboardingComplete,
      hmp_workspace_created: t?.hmpWorkspaceCreated,
      hmp_verification_complete: t?.hmpVerificationComplete,
    }[e.type];
  } else
    /Android/.test(i) &&
      (o =
        e.type === `enterprise_onboarding_complete`
          ? (r.openai ?? r.Android)
          : r.openai);
  return o?.postMessage != null && (o.postMessage(a), !0);
}
function a() {
  return (a = e(() => {}))();
}
export { r as i, n, i as r, a as t };
//# sourceMappingURL=native-onboarding-1f3fe5c10605.js.map
