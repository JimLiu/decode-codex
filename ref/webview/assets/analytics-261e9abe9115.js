import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $St as n,
  Hdn as r,
  Ldn as i,
  Qpt as a,
  Rdn as o,
  Wdn as s,
  ZRt as c,
  _dn as l,
  nMt as u,
  udn as d,
  wdn as f,
} from "./app-shared-122c56612a72.js";
import {
  Akn as p,
  Ckn as m,
  GPt as h,
  Kkn as g,
  Wxn as _,
  bPt as v,
  lkn as y,
  vPt as b,
  yPt as x,
} from "./app-initial-69cd8dbddec5.js";
import { $o as S, es as C } from "./app-primary-1a9a7a89414a.js";
import { _ as w, g as T } from "./chatgpt-markdown-view-fb5dea5e8060.js";
import {
  a as E,
  d as D,
  f as O,
  i as k,
  n as A,
  o as j,
  r as M,
  t as N,
  u as P,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as F, t as I } from "./engagement-54cf2eb47ec4.js";
var L;
function R() {
  return (R = e(() => {
    L = { $type: `protobuf_analytics_events.v1.ChatgptElicitationEvent` };
  }))();
}
var z;
function B() {
  return (B = e(() => {
    z = { $type: `protobuf_analytics_events.v1.ChatgptLearningQuizPresented` };
  }))();
}
function V(e, { eventName: n, eventData: a, messageId: o }) {
  if (n === `chatgpt_learning_quiz_presented`)
    try {
      t(e, z, {
        questionCount: u(i().safeParse(a?.question_count).data),
        attemptBucket: r().safeParse(a?.attempt_bucket).data,
        turnMessageId: o,
      });
    } catch {}
}
function H() {
  return (H = e(() => {
    (a(), B(), d(), c());
  }))();
}
function U(
  e,
  {
    conversationId: r,
    messageId: i,
    widgetRefId: a,
    widgetName: o,
    eventName: s,
    eventData: c,
    payload: d,
    blockExternalEgress: f,
    contentReferenceStartIndex: m,
  },
) {
  if (
    ![
      `chatgpt_widget_action`,
      `chatgpt_entity_action`,
      `chatgpt_image_action`,
    ].includes(s.toLowerCase())
  )
    return;
  let h = c ?? {},
    _ = (e, t) => h[e] ?? h[t],
    v = r == null || i == null ? void 0 : e.get(g, r)?.[i]?.message,
    b = n(n(v?.metadata?.model_dil)?.dil)?.type != null,
    x = a?.match(/:(\d+)$/)?.[1],
    S = x == null ? void 0 : y(v?.metadata)[Number(x)],
    C = K.parse(S?.start_idx) ?? m,
    w = b ? `model_written_dil` : void 0,
    T = b ? void 0 : (o ?? void 0),
    O = {
      conversationId: r == null ? void 0 : (e.get(p, r) ?? void 0),
      messageId: i,
      assistantMessageId: i,
      turnOrdinal: I(e, r, i),
      contentReferenceStartIndex: C == null ? void 0 : u(C),
      contentReferenceType:
        G.parse(_(`content_reference_type`, `contentReferenceType`)) ?? `dil`,
      actionType: N.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      isGenui: b,
    },
    F = l(A).safeParse(
      W(
        _(`surface_location`, `surfaceLocation`),
        `CHATGPT_ENGAGEMENT_SURFACE_LOCATION_`,
      ),
    ),
    L = F.success ? F.data : A.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE;
  switch (s.toLowerCase()) {
    case `chatgpt_widget_action`: {
      let n = l(D).safeParse(
          W(
            _(`widget_affordance`, `widgetAffordance`),
            `CHATGPT_WIDGET_AFFORDANCE_`,
          ),
        ),
        r = n.success ? n.data : D.CHATGPT_WIDGET_AFFORDANCE_UNSPECIFIED,
        i = _(`feedback_reasons`, `feedbackReasons`),
        a = Array.isArray(i)
          ? i.map((e) => G.parse(e)).filter((e) => e != null)
          : void 0;
      t(e, P, {
        ...O,
        surfaceLocation: n.success
          ? L
          : A.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
        widgetType: w,
        widgetName: T,
        widgetAffordance: r,
        widgetActionTarget: n.success
          ? G.parse(_(`widget_action_target`, `widgetActionTarget`))
          : void 0,
        widgetActionValue:
          n.success && r !== D.CHATGPT_WIDGET_AFFORDANCE_VALUE_INPUT
            ? G.parse(_(`widget_action_value`, `widgetActionValue`))
            : void 0,
        feedbackReasons: n.success && a?.length ? a : void 0,
        contentReferenceType: n.success ? O.contentReferenceType : `dil`,
      });
      break;
    }
    case `chatgpt_entity_action`: {
      let n = l(k).safeParse(
        W(
          _(`entity_affordance`, `entityAffordance`),
          `CHATGPT_ENTITY_AFFORDANCE_`,
        ),
      );
      t(e, M, {
        ...O,
        surfaceLocation: L,
        entityAffordance: n.success
          ? n.data
          : k.CHATGPT_ENTITY_AFFORDANCE_UNSPECIFIED,
        entityId: G.parse(_(`entity_id`, `entityId`)),
        entityCategory: G.parse(_(`entity_category`, `entityCategory`)),
      });
      break;
    }
    case `chatgpt_image_action`: {
      let r = l(j).safeParse(
          W(
            _(`image_affordance`, `imageAffordance`),
            `CHATGPT_IMAGE_AFFORDANCE_`,
          ),
        ),
        a =
          K.parse(d?.selected_index) ?? K.parse(_(`image_index`, `imageIndex`)),
        o = a == null || !Array.isArray(d?.images) ? null : n(d.images[a]),
        s = n(_(`parent_context`, `parentContext`)),
        c = (e, t) => G.parse(s?.[e] ?? s?.[t]),
        p =
          K.parse(
            s?.content_reference_start_index ?? s?.contentReferenceStartIndex,
          ) ?? C;
      t(e, E, {
        ...O,
        surfaceLocation: L,
        imageAffordance: r.success
          ? r.data
          : j.CHATGPT_IMAGE_AFFORDANCE_UNSPECIFIED,
        imageIndex: a == null ? void 0 : u(a),
        parentContext:
          s == null
            ? void 0
            : {
                entityId: c(`entity_id`, `entityId`),
                entityCategory: c(`entity_category`, `entityCategory`),
                widgetType: c(`widget_type`, `widgetType`) ?? w,
                widgetName: c(`widget_name`, `widgetName`) ?? T,
                messageId: c(`message_id`, `messageId`) ?? i,
                contentReferenceStartIndex: p == null ? void 0 : u(p),
              },
        url: f ? void 0 : G.parse(o?.url),
        contentUrl: f ? void 0 : G.parse(o?.content_url),
        originalContentUrl: f ? void 0 : G.parse(o?.original_content_url),
        tags: [],
      });
      break;
    }
    default:
      return;
  }
}
function W(e, t) {
  let n = G.parse(e)?.toUpperCase();
  return n == null ? void 0 : `${t}${n.replace(RegExp(`^${t}`), ``)}`;
}
var G, K;
function q() {
  return (q = e(() => {
    (a(),
      O(),
      m(),
      d(),
      c(),
      _(),
      F(),
      (G = r()
        .trim()
        .min(1)
        .optional()
        .catch(void 0)),
      (K = s([i(), r(), f()])
        .transform(Number)
        .pipe(i())
        .optional()
        .catch(void 0)));
  }))();
}
function J(
  e,
  {
    conversationId: n,
    messageId: r,
    eventName: i,
    eventData: a,
    widgetRefId: o,
    widgetName: s,
    payload: c,
    blockExternalEgress: l,
    contentReferenceStartIndex: u,
  },
  d,
) {
  if (i === `ChatgptConversationFollowupSuggestionInteraction`) {
    s === `conversation_follow_up_action_list` &&
      w(e, {
        data: a,
        surface: `action_list`,
        conversationId: n,
        messageId: r,
      });
    return;
  }
  if (i === `link_action`) return;
  let f = { ...a },
    m = f.widget_affordance ?? f.widgetAffordance;
  if (
    (typeof m == `string` &&
      m.toUpperCase().replace(/^CHATGPT_WIDGET_AFFORDANCE_/, ``) ===
        `VALUE_INPUT` &&
      (delete f.widget_action_value, delete f.widgetActionValue),
    i.toLowerCase() === `chatgpt_image_action`)
  )
    for (let e of [
      `url`,
      `content_url`,
      `contentUrl`,
      `original_content_url`,
      `originalContentUrl`,
    ])
      delete f[e];
  try {
    let m = n == null ? null : e.get(p, n),
      h = d?.get(i);
    if (h != null) {
      let n = h({
        serverConversationId: m,
        messageId: r,
        contentReferenceStartIndex: u,
        eventData: a,
      });
      n != null && t(e, S, { eventName: i, eventData: JSON.stringify(n) });
      return;
    }
    U(e, {
      conversationId: n,
      messageId: r,
      widgetRefId: o,
      widgetName: s,
      eventName: i,
      eventData: a,
      payload: c,
      blockExternalEgress: l,
      contentReferenceStartIndex: u,
    });
    let g = Y.safeParse(a?.elicitation_metadata);
    if (
      g.success &&
      m &&
      r &&
      (g.data.stage === `shown` || g.data.action != null)
    ) {
      let n = X.safeParse(a?.requested_kind);
      t(e, L, {
        conversationId: m,
        messageId: r,
        elicitationType: g.data.elicitation_type,
        stage: g.data.stage,
        action: g.data.stage === `interacted` ? g.data.action : void 0,
        uploadKind: n.success ? n.data : void 0,
      });
    }
    let _ = {
      requestedKind: X.safeParse(a?.requested_kind).data,
      turnMessageId: r,
    };
    switch (i) {
      case `ChatgptWebPhotoUploadActionClicked`:
      case `chatgpt_web_photo_upload_action_clicked`:
        t(e, b, {
          ..._,
          impressionEvent:
            a?.impression_event ===
            `chatgpt_web_photo_upload_action_enabled_impression`
              ? a.impression_event
              : void 0,
        });
        return;
      case `ChatgptWebPhotoUploadActionEnabledImpression`:
      case `chatgpt_web_photo_upload_action_enabled_impression`:
        t(e, x, _);
        return;
      case `ChatgptWebPhotoUploadActionImpression`:
      case `chatgpt_web_photo_upload_action_impression`:
        t(e, v, _);
        return;
    }
    t(e, S, {
      eventName: i,
      eventData:
        r == null && a == null
          ? void 0
          : JSON.stringify({
              ...(r == null ? {} : { turn_message_id: r }),
              ...f,
            }),
    });
  } catch {}
  V(e, { eventName: i, eventData: a, messageId: r });
}
var Y, X;
function Z() {
  return (Z = e(() => {
    (R(),
      h(),
      C(),
      d(),
      c(),
      _(),
      T(),
      H(),
      q(),
      (Y = o({
        elicitation_type: l([
          `connector_install`,
          `automation_schedule`,
          `thinking_effort_change`,
          `file_upload`,
        ]),
        stage: l([`shown`, `interacted`]),
        action: l([`accept`, `decline`, `dismiss`])
          .optional()
          .catch(void 0),
      })),
      (X = l([`camera`, `image`, `photo`, `video`, `media`, `file`])));
  }))();
}
export { R as i, J as n, L as r, Z as t };
//# sourceMappingURL=analytics-261e9abe9115.js.map
