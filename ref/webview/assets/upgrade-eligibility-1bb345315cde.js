import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { QMt as t, tNt as n } from "./app-shared-122c56612a72.js";
import { FWt as r, PWt as i } from "./app-initial-69cd8dbddec5.js";
function a(e, t, i) {
  let a = e.get(n);
  return (
    o(t) &&
    a != null &&
    r(
      a,
      i === `banner`
        ? `library_storage_limit_banner`
        : `Library storage limit ${i}`,
    )
  );
}
function o(e) {
  return e.limit_tier === `free`
    ? e.plan_type === `free` || e.plan_type === `free_workspace`
    : e.limit_tier === `go` ||
        e.limit_tier === `plus` ||
        e.limit_tier === `prolite`;
}
function s() {
  return (s = e(() => {
    (i(), t());
  }))();
}
export { s as n, o as r, a as t };
//# sourceMappingURL=upgrade-eligibility-1bb345315cde.js.map
