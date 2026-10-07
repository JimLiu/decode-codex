import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  IKt as n,
  RKt as r,
  X5t as i,
  Y5t as a,
  ZRt as o,
} from "./app-shared-122c56612a72.js";
import {
  AEt as s,
  Akn as c,
  CEt as l,
  DEt as u,
  SEt as d,
  TEt as f,
  Wxn as p,
  jEt as m,
  xEt as h,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as g,
  t as _,
} from "./chatgpt-conversation-share-dialog-c26bfdde9bfb.js";
function v(
  e,
  {
    serverId: t,
    pathname: n,
    messageId: r,
    contentReferenceIndex: a,
    nativeWidgetResolutionId: o,
  },
) {
  return (
    t != null &&
    !e.isStreaming &&
    !e.isTemporaryChat &&
    !e.shouldBlockExternalEgress &&
    e.shareEnabled === !0 &&
    i(`/s/:postId`, n) == null &&
    i(`/share/:shareId`, n) == null &&
    r.length > 0 &&
    (o == null
      ? a != null && Number.isSafeInteger(a) && a >= 0
      : o.length > 0 && a == null)
  );
}
function y(
  e,
  n,
  {
    messageId: i,
    contentReferenceIndex: a,
    nativeWidgetResolutionId: o,
    metadata: p,
    preview: m,
    title: g,
  },
) {
  let y = e.get(c, n.conversationId);
  if (
    y == null ||
    !v(n, {
      serverId: y,
      pathname: e.value.pathname,
      messageId: i,
      ...(o == null
        ? { contentReferenceIndex: a }
        : { nativeWidgetResolutionId: o }),
    })
  )
    return;
  let b = crypto.randomUUID();
  (t(e, u, {
    action: h.CHATGPT_SHARE_FLOW_ACTION_ENTRY_POINT_SELECTED,
    actor: d.CHATGPT_SHARE_FLOW_ACTOR_SHARER,
    attachmentType: l.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_WIDGET,
    contentType: f.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE,
    source: s.CHATGPT_SHARE_FLOW_SOURCE_WIDGET_INLINE_ACTION,
    widgetMetadata: p,
    shareSessionId: b,
  }),
    r(e, _, {
      shareSessionId: b,
      currentNodeId: i,
      serverConversationId: y,
      title: g ?? null,
      widget: {
        metadata: p,
        attachment: {
          kind: `widget`,
          conversation_id: y,
          message_id: i,
          ...(o == null
            ? { content_reference_index: a }
            : { native_widget_resolution_id: o }),
        },
        preview: m,
      },
    }));
}
function b() {
  return (b = e(() => {
    (m(), a(), n(), o(), g(), p());
  }))();
}
export { b as n, y as r, v as t };
//# sourceMappingURL=widget-share-870641ac86cb.js.map
