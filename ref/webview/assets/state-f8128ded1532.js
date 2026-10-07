import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  UPt as i,
  W$t as a,
  YPt as o,
  f7t as s,
} from "./app-shared-122c56612a72.js";
import { n as c, r as l, t as u } from "./start-36f2edf134ba.js";
async function d(e, t, n) {
  let r = {
      hostId: t.target.hostId,
      conversationId: t.target.conversationId,
      requestId: t.target.pendingElicitationReply.requestId,
    },
    i = e.get(f, r);
  if (i !== t || i.submittingAction != null) return;
  let s = { ...t, submittingAction: n };
  e.set(f, r, s);
  try {
    if (n === `skip`) await u(e, t.target);
    else {
      let n = await l(e, t);
      if (n.status === `failed`) throw Error(n.message);
      n.message != null &&
        e.get(o).danger(n.message, {
          errorAnalytics: {
            toastId: `plugins.onboarding.sendOutcomeUnknown`,
          },
        });
    }
    e.get(f, r) === s && e.set(f, r, null);
  } catch (t) {
    e.get(o).danger(a(t), {
      errorAnalytics: { toastId: `plugins.onboarding.submitFailed` },
    });
  } finally {
    e.get(f, r) === s && e.set(f, r, t);
  }
}
var f;
function p() {
  return (p = e(() => {
    (s(), i(), n(), c(), (f = r(t, (e) => null)));
  }))();
}
export { f as n, d as r, p as t };
//# sourceMappingURL=state-f8128ded1532.js.map
