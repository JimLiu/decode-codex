import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return (
    !e.id.startsWith(`system_`) &&
    (e.permissions?.can_write ?? (e.creator_id != null && e.creator_id === t))
  );
}
function n(e, t) {
  if (
    !(Date.parse(e.updated_at) > Date.parse(t.enabledFrom)) ||
    e.safety_check_status === `approved`
  )
    return null;
  let n = e.safety_scan?.risk_score;
  return n == null || Number.isNaN(n)
    ? null
    : n >= t.blockedScore
      ? `blocked`
      : n >= t.warningScore
        ? `needsReview`
        : null;
}
function r(e, t) {
  return !e.surfaces?.length || e.surfaces.includes(t);
}
function i(e) {
  return e.display_name?.trim() || e.name;
}
function a(e, t) {
  return e.id !== `system_699a14cbc6e4819181b9a89478de1733` || t;
}
var o;
function s() {
  return (s = e(() => {
    o = `system_699a14cbc6e4819181b9a89478de1733`;
  }))();
}
export { n as a, i, t as n, s as o, a as r, r as s, o as t };
//# sourceMappingURL=policy-7a95f76d2f92.js.map
