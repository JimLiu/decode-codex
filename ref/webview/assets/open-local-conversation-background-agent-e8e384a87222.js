import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  G1t as t,
  ZA as n,
  aM as r,
  eln as i,
  qA as a,
  vA as o,
  vYt as s,
} from "./app-shared-122c56612a72.js";
import {
  AL as c,
  DL as l,
  Gp as u,
  OL as d,
  Wp as f,
  gan as p,
  jL as m,
  kL as h,
  van as g,
} from "./app-initial-69cd8dbddec5.js";
import { vm as _, ym as v } from "./app-primary-1a9a7a89414a.js";
import { r as y } from "./open-target-7e097268a7f2.js";
async function b(
  e,
  {
    revealAndFocus: n = !0,
    backgroundAgent: r,
    hostId: i,
    insertPosition: a,
    shouldResume: s = !t(i),
    tabId: c,
  },
) {
  e.get(o, i)?.activateThreadSummary(r.conversationId, { addToRecent: !1 });
  let l = _(e, r.conversationId, i);
  return l !== !0 && !(await l)
    ? null
    : x(e, {
        revealAndFocus: n,
        backgroundAgent: r,
        hostId: i,
        insertPosition: a,
        shouldResume: s,
        tabId: c,
      });
}
function x(
  e,
  {
    revealAndFocus: t = !0,
    backgroundAgent: n,
    hostId: i,
    insertPosition: o,
    shouldResume: s,
    tabId: l,
  },
) {
  if (!e.get(a, n.conversationId) || e.get(r, i).includes(n.conversationId))
    return null;
  let u = l ?? c(n.conversationId);
  return g(e, C, {
    revealAndFocus: t,
    durableRoute: {
      kind: h,
      params: { conversationId: n.conversationId },
      payloadVersion: 1,
    },
    icon: (0, S.jsx)(f, { className: `icon-sm`, seed: n.conversationId }),
    id: u,
    insertPosition: o,
    props: {
      canInteract: n.canInteract,
      conversationId: n.conversationId,
      hostId: i,
      shouldResume: s,
      onOpenBackgroundAgent: (t) => {
        b(e, { backgroundAgent: t, hostId: i, shouldResume: s });
      },
    },
    title: n.displayName,
  });
}
var S, C;
function w() {
  return (w = e(() => {
    (s(), n(), p(), l(), u(), m(), v(), (S = i()), y(), (C = d({ open: b })));
  }))();
}
export { w as n, b as r, C as t };
//# sourceMappingURL=open-local-conversation-background-agent-e8e384a87222.js.map
