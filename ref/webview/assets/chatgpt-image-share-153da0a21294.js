import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  IKt as n,
  RKt as r,
  ZRt as i,
} from "./app-shared-122c56612a72.js";
import {
  AEt as a,
  CEt as o,
  DEt as s,
  SEt as c,
  TEt as l,
  jEt as u,
  xEt as d,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as f,
  t as p,
} from "./chatgpt-conversation-share-dialog-c26bfdde9bfb.js";
function m(
  e,
  {
    additionalImages: n,
    alt: i,
    image: u,
    isDirectLightboxShare: f,
    previewSrc: m,
    serverConversationId: h,
    source: g = a.CHATGPT_SHARE_FLOW_SOURCE_IMAGE_PREVIEW_INLINE_ACTION,
    title: _,
  },
) {
  let v = crypto.randomUUID();
  (t(e, s, {
    action: d.CHATGPT_SHARE_FLOW_ACTION_ENTRY_POINT_SELECTED,
    actor: c.CHATGPT_SHARE_FLOW_ACTOR_SHARER,
    attachmentType: o.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE,
    contentType: l.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE,
    conversationId: h,
    shareSessionId: v,
    source: g,
  }),
    r(e, p, {
      currentNodeId: u.id,
      image: {
        additionalImages: n,
        alt: i,
        isDirectLightboxShare: f,
        item: u,
        previewSrc: m,
      },
      serverConversationId: h,
      shareSessionId: v,
      source: g,
      title: _,
    }));
}
function h() {
  return (h = e(() => {
    (u(), n(), i(), f());
  }))();
}
export { m as n, h as t };
//# sourceMappingURL=chatgpt-image-share-153da0a21294.js.map
