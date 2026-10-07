import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  f7t as o,
  ikt as s,
  lkt as c,
  mkt as l,
  sfn as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import { YAn as f, ZAn as p } from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let r = (0, g.c)(3),
    { info: i, includeSaveFailure: a, disabled: o } = e,
    l = a === void 0 || a,
    u = o !== void 0 && o,
    f = d(i),
    p = d(s),
    m = d(c);
  if (
    (Array.isArray(f) ? f : [f]).flatMap((e) =>
      e?.observedAt != null &&
      e.accountId === p &&
      e.userId === m &&
      (l || e.action !== `Save`)
        ? [e]
        : [],
    ).length === 0
  )
    return null;
  let v;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, _.jsx)(n, {
        id: `environmentSetup.reportIssue`,
        defaultMessage: `Report issue`,
        description: `Opens an empty feedback dialog for a Cloud Environment save or publish failure`,
      })),
      (r[0] = v))
    : (v = r[0]);
  let y;
  return (
    r[1] === u
      ? (y = r[2])
      : ((y = (0, _.jsx)(t, {
          color: `ghost`,
          size: `compact`,
          type: `button`,
          disabled: u,
          onClick: h,
          children: v,
        })),
        (r[1] = u),
        (r[2] = y)),
    y
  );
}
function h() {
  p(`feedback`, `cloud_environment_failure`, { feedbackTarget: `app` });
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = u()), o(), r(), l(), f(), i(), (_ = a()));
  }))();
}
export { v as n, m as t };
//# sourceMappingURL=report-issue-button-22217eb390a5.js.map
