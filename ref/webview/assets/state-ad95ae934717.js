import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  DCt as n,
  GJt as r,
  KJt as i,
  OCt as a,
  P7t as o,
  QMt as s,
  f7t as c,
  fP as l,
  mP as u,
} from "./app-shared-122c56612a72.js";
var d, f;
function p() {
  return (p = e(() => {
    (c(),
      i(),
      s(),
      n(),
      l(),
      (d = a(`voice-reasoning-notice-v3`, {
        impressions: 0,
        lastSessionId: null,
        dismissed: !1,
      })),
      (f = o(r, ({ conversationId: e, hostId: n }, { get: r }) => {
        if (!r(t, `714010102`)) return null;
        let i = r(u),
          a = r(d);
        return i.phase !== `active` ||
          i.locator.conversationId !== e ||
          i.locator.hostId !== n ||
          a == null ||
          a.dismissed ||
          (a.impressions >= 3 && a.lastSessionId !== i.sessionId)
          ? null
          : i.sessionId;
      })));
  }))();
}
export { d as n, f as r, p as t };
//# sourceMappingURL=state-ad95ae934717.js.map
