import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Qpt as n,
  ZRt as r,
  nMt as i,
} from "./app-shared-122c56612a72.js";
import { Mw as a, jw as o } from "./app-initial-69cd8dbddec5.js";
function s(e, { failure: n, ...r }) {
  t(e, o, {
    ...r,
    failedAttemptCount:
      r.failedAttemptCount == null ? void 0 : i(r.failedAttemptCount),
    failureReason: n?.failureReason,
    navigationPhase: n?.navigationPhase,
    navigationErrorCode:
      n?.navigationErrorCode == null ? void 0 : i(n.navigationErrorCode),
  });
}
function c() {
  return (c = e(() => {
    (n(), a(), r());
  }))();
}
export { s as n, c as t };
//# sourceMappingURL=analytics-9d1b45125117.js.map
