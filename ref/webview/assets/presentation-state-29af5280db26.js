import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  COn as t,
  EOn as n,
  Hyt as r,
  QDn as i,
  TOn as a,
  ZDn as o,
  zyt as s,
} from "./app-initial-69cd8dbddec5.js";
async function c(e, r) {
  let i = e.get(t, r);
  if (i?.status !== `ready`) return;
  let { gizmo: a } = await e.query.fetch(s, {
      gizmoId: i.context.gizmoId,
      conversationId: r,
    }),
    c = e.get(t, r);
  c?.status === `ready` &&
    c.accountId === i.accountId &&
    c.context.interactionId === i.context.interactionId &&
    (n(e, r, {
      ...c,
      context: {
        ...c.context,
        businessName:
          c.context.businessName ?? (a.display.name.trim() || void 0),
        logoUrl:
          c.context.logoUrl ??
          (a.display.profile_picture_url?.trim() || void 0),
      },
    }),
    c.context.logoUrl == null &&
      a.display.profile_picture_url?.trim() &&
      o(
        e,
        r,
        { ...c.context, logoUrl: a.display.profile_picture_url.trim() },
        !0,
      ));
}
function l() {
  return (l = e(() => {
    (r(), i(), a());
  }))();
}
l();
export { c as restoreBusinessAgentPresentation };
//# sourceMappingURL=presentation-state-29af5280db26.js.map
