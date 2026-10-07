import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  HE as n,
  VE as r,
  XI as i,
  ZI as a,
  cdn as o,
  dkt as s,
  eA as c,
  ldn as l,
  mkt as u,
} from "./app-shared-122c56612a72.js";
import { t as d } from "./enroll-project-ac6b39e5ab63.js";
function f(e) {
  let n = e.get(s),
    i = t?.projectChatGptProvisioning,
    o = e.get(a);
  if (
    i != null &&
    e.get(r, { name: `chatgpt` }).isCapable &&
    o != null &&
    !n.authLoading &&
    n.authMethod === `chatgpt` &&
    n.hasChatGptToken === !0
  )
    return async function (n) {
      let c = e.get(a),
        u = e.get(s);
      if (
        t?.projectChatGptProvisioning != null &&
        e.get(r, { name: `chatgpt` }).isCapable &&
        !u.authLoading &&
        u.authMethod === `chatgpt` &&
        u.hasChatGptToken === !0 &&
        c?.accountId === o.accountId &&
        c.userId === o.userId
      )
        try {
          await d(i, { localProjectId: n, ...o });
        } catch (e) {
          l.debug(`ChatGPT project enrollment deferred`, {
            safe: {},
            sensitive: { error: e },
          });
        }
    };
}
function p() {
  return (p = e(() => {
    (n(), u(), c(), o(), i());
  }))();
}
export { f as n, p as t };
//# sourceMappingURL=enroll-new-project-5c09237a45b5.js.map
