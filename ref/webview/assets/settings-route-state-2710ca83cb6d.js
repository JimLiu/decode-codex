import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ndn as n,
  Rdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = u.safeParse(e);
  return t.success && t.data.passkeyEnrollmentCompleted === !0;
}
function o(e) {
  let t = u.safeParse(e);
  return t.success && t.data.pepperOnboardingPersonalization === !0
    ? (t.data.pepperOnboardingAccountId ?? null)
    : null;
}
function s(e) {
  let t = u.safeParse(e);
  return t.success && t.data.returnToPreviousHistoryEntry === !0;
}
function c(e) {
  let t = u.safeParse(e);
  return t.success && t.data.securitySubviewHasParent === !0;
}
function l(e) {
  let t = u.safeParse(e);
  return !t.success || !Object.hasOwn(t.data, `workspaceRoot`)
    ? { hasValue: !1, workspaceRoot: null }
    : { hasValue: !0, workspaceRoot: t.data.workspaceRoot ?? null };
}
var u;
function d() {
  return (d = e(() => {
    (i(),
      (u = r({
        passkeyEnrollmentCompleted: n(!0).optional(),
        pepperOnboardingPersonalization: n(!0).optional(),
        pepperOnboardingAccountId: t().optional(),
        returnToPreviousHistoryEntry: n(!0).optional(),
        securitySubviewHasParent: n(!0).optional(),
        workspaceRoot: t().min(1).nullable().optional(),
      }).loose()));
  }))();
}
export { l as a, s as i, a as n, d as o, o as r, c as t };
//# sourceMappingURL=settings-route-state-2710ca83cb6d.js.map
