import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $Rt as t, ZRt as n, nzt as r } from "./app-shared-122c56612a72.js";
import {
  BT as i,
  LT as a,
  RT as o,
  YT as s,
  obt as c,
  sbt as l,
  zT as u,
} from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let t = e.pathname.split(`/`).filter(Boolean);
  if (t.length !== 2 || t[0] !== `purchase`) return null;
  switch (t[1]) {
    case `go`:
    case `plus`:
    case `pro`:
    case `pro5x`:
      return t[1];
    default:
      return null;
  }
}
async function f(e) {
  await e
    .get(r)
    .flush(1e3)
    .catch(() => {});
}
async function p(e) {
  (t(e, a, {
    authSessionLoggingId: crypto.randomUUID(),
    actionType: o.ACCESS_FLOW_ENTRY_ACTION_TYPE_LOGIN,
    entryPoint: u.ACCESS_FLOW_ENTRY_POINT_CHAT_HEADER,
    entryTrigger: i.ACCESS_FLOW_ENTRY_TRIGGER_CTA,
  }),
    await f(e));
}
function m(e, n, r) {
  (t(e, a, {
    authSessionLoggingId: n,
    actionType: o.ACCESS_FLOW_ENTRY_ACTION_TYPE_PAGE_LOADED,
    entryPoint: u.ACCESS_FLOW_ENTRY_POINT_AUTH_LOGIN_PAGE,
    entryTrigger: i.ACCESS_FLOW_ENTRY_TRIGGER_AUTOMATIC,
    cta:
      r == null || r === `none`
        ? `auto-triggerred`
        : `selected-plan-intent:${r}`,
    selectedPlanType: r,
  }),
    c.count(`default`, `business.auth_entrypoint_opened`, {
      action: `page_loaded`,
      entry_point: `auth_login_page`,
      entry_trigger: `automatic`,
      surface: `core_web`,
    }));
}
function h() {
  return (h = e(() => {
    (s(), l(), n());
  }))();
}
export { m as a, p as i, d as n, h as r, f as t };
//# sourceMappingURL=login-analytics-26eda34b7181.js.map
