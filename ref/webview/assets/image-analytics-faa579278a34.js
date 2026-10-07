import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  Cen as r,
  Gvt as i,
  Qpt as a,
  Sen as o,
  ZRt as s,
  cdn as c,
  ldn as l,
  nMt as u,
  nzt as d,
} from "./app-shared-122c56612a72.js";
import {
  BDt as f,
  HDt as p,
  KDt as m,
  UDt as h,
  WDt as g,
  XDt as _,
  ZDt as v,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as y,
  c as b,
  f as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O,
} from "./chatgpt_image_lightbox-600530866e50.js";
function k(e, r, i) {
  let a = i.chatGptMessageId;
  if (i.src == null || a == null) return;
  let {
      generationId: o,
      parentGenerationId: s,
      imageIndex: c,
    } = i.chatGptImageMetadata ?? {},
    u = {
      mimeType: i.chatGptImageMetadata?.mimeType,
      conversationId: r,
      messageId: a,
      generationId: o,
      parentGenerationId: s,
      imageIndex: c,
      fileId: i.src.match(/^(?:file-service|sediment):\/\/(.+)$/)?.[1],
      source: `chat`,
      model: `gpt-4o`,
    },
    f = {};
  i.chatGptImageMetadata?.mimeType &&
    (f.mime_type = i.chatGptImageMetadata.mimeType);
  for (let [e, t] of Object.entries(u))
    typeof t == `string` && e !== `mimeType` && (f[e] = t);
  let m = e.get(d);
  (t(
    e,
    p,
    {
      legacyStatsigEventName: `chatgpt_image_download`,
      metadata: u,
      isParagen: !1,
    },
    void 0,
    (e) => {
      m.logEventWithStatsig?.(`chatgpt_image_download`, f, void 0, {
        eventId: e,
        data: { ...f, origin: `chat` },
      });
    },
  ),
    m.logEventWithStatsig?.(`chatgpt_dalle_image_download`, f, void 0, {
      statsigValue: `click`,
      data: { ...f, origin: `chat` },
    }),
    r &&
      a &&
      o &&
      n
        .safePost(`/unified_user_signals`, {
          requestBody: {
            signal_type: `image_download`,
            product_surface: `CHAT`,
            signal_metadata: {},
            user_metadata: {},
            signal_detail: {
              common_metadata: {
                conversation_id: r,
                message_id: a,
                image_generation_id: o,
              },
            },
          },
        })
        .catch((e) => {
          l.warning(`Failed to record shared image download`, {
            safe: {},
            sensitive: { error: e },
          });
        }));
}
function A(e, n, r, i, a) {
  if (i === `share`) {
    t(e, D, {
      button: C.CHATGPT_IMAGE_LIGHTBOX_BUTTON_TYPE_SHARE,
      selectionState: _.CHATGPT_IMAGEGEN_SELECTION_STATE_PENDING_SELECTION,
      imageSeriesCount: u(a),
    });
    return;
  }
  let {
    generationId: o,
    parentGenerationId: s,
    model: c,
    imageIndex: l,
    sourceOperation: d,
  } = r.chatGptImageMetadata ?? {};
  t(e, f, {
    metadata: {
      mimeType: r.chatGptImageMetadata?.mimeType,
      conversationId: n,
      messageId: r.chatGptMessageId,
      generationId: o,
      parentGenerationId: s,
      model: c,
      imageIndex: l,
      sourceOperation: d,
      source: `chat`,
      fileId: r.src?.match(/^(?:file-service|sediment):\/\/(.+)$/)?.[1],
    },
    downloadableImageCount: u(a),
    selectionState: `pending_selection`,
  });
}
function j(e, n, r, i, a = `chat`) {
  if (r.chatGptMessageId == null) return;
  let {
      generationId: o,
      parentGenerationId: s,
      model: c,
      sourceOperation: l,
      imageIndex: u,
    } = r.chatGptImageMetadata ?? {},
    f = /^(file-service|sediment):\/\//.test(r.src ?? ``)
      ? (r.src ?? void 0)
      : void 0,
    _ = r.src?.match(/^(?:file-service|sediment):\/\/(.+)$/)?.[1],
    v = i === `open` || i === `view` || i.startsWith(`360`) ? M() : void 0;
  if (
    ((i === `open` || i === `view`) &&
      (v != null &&
        t(e, T, {
          metadata: {
            sessionId: v,
            conversationId: n,
            messageId: r.chatGptMessageId,
            generationId: o,
            parentGenerationId: s,
            fileId: f,
          },
          source: y.CHATGPT_IMAGE_LIGHTBOX_SOURCE_TYPE_CONVERSATION,
        }),
      i === `view`)) ||
    (i.startsWith(`360`) && v == null)
  )
    return;
  let x = {
    metadata: {
      sessionId: v,
      conversationId: n,
      messageId: r.chatGptMessageId,
      generationId: o,
      parentGenerationId: s,
      fileId: f,
    },
    source: y.CHATGPT_IMAGE_LIGHTBOX_SOURCE_TYPE_CONVERSATION,
  };
  switch (i) {
    case `360Impression`:
      t(e, w, x);
      return;
    case `360Opened`:
      t(e, E, x);
      return;
    case `360Loaded`:
      t(e, O, x);
      return;
    case `360DependencyFailed`:
    case `360ImageFailed`:
      t(e, b, {
        ...x,
        failureType:
          i === `360DependencyFailed`
            ? S.CHATGPT_IMAGE_LIGHTBOX_THREE_SIXTY_VIEWER_LOAD_FAILURE_TYPE_DEPENDENCY_LOAD
            : S.CHATGPT_IMAGE_LIGHTBOX_THREE_SIXTY_VIEWER_LOAD_FAILURE_TYPE_PANORAMA_LOAD,
      });
      return;
  }
  let C = a === `paragen`,
    D = {
      mimeType: r.chatGptImageMetadata?.mimeType,
      conversationId: n,
      messageId: r.chatGptMessageId,
      generationId: o,
      parentGenerationId: s,
      fileId: _,
      source: a,
      model: C ? `gpt-4o` : c,
      imageIndex: u,
      hasParent: C && i !== `open` ? !!s : void 0,
    };
  if (i === `open`) {
    (t(e, m, { metadata: { ...D, sourceOperation: l ?? `none` } }),
      C && N(e, n, r));
    return;
  }
  let k = i === `thumbsUp`,
    A =
      i === `download`
        ? `chatgpt_imagegen_image_paragen_download`
        : `chatgpt_imagegen_image_paragen_rating`,
    j = C
      ? (t) => {
          let n = { origin: `chat` };
          D.mimeType && (n.mime_type = D.mimeType);
          for (let [e, t] of Object.entries(D))
            t != null && e !== `hasParent` && e !== `mimeType` && (n[e] = t);
          let a = {
            hasParent: s ? `true` : `false`,
            ...(r.chatGptImageMetadata?.mimeType
              ? { mime_type: r.chatGptImageMetadata.mimeType }
              : {}),
          };
          (i !== `download` &&
            ((n.liked = k), (a.liked = k ? `like` : `dislike`)),
            e
              .get(d)
              .logEventWithStatsig?.(A, a, void 0, { eventId: t, data: n }));
        }
      : void 0;
  (i === `download`
    ? t(
        e,
        p,
        { legacyStatsigEventName: C ? A : void 0, metadata: D, isParagen: C },
        void 0,
        j,
      )
    : t(
        e,
        h,
        {
          legacyStatsigEventName: C ? A : void 0,
          ratingType: C
            ? g.CHATGPT_IMAGEGEN_IMAGE_RATING_TYPE_PARAGEN
            : g.CHATGPT_IMAGEGEN_IMAGE_RATING_TYPE_IMAGEGEN,
          metadata: D,
          liked: k,
        },
        void 0,
        j,
      ),
    C && P(n, r, i));
}
function M() {
  try {
    let e = sessionStorage.getItem(`_sli`);
    if (e) return e;
    let t = r();
    return (sessionStorage.setItem(`_sli`, t), t);
  } catch {
    return;
  }
}
function N(e, t, n) {
  let r = n.chatGptMessageId;
  if (r == null) return;
  let {
      generationId: i,
      parentGenerationId: a,
      sourceOperation: o,
      imageIndex: s,
    } = n.chatGptImageMetadata ?? {},
    c = {
      conversationId: t,
      messageId: r,
      source: `paragen`,
      model: `gpt-4o`,
      sourceOperation: o ?? `none`,
    };
  for (let [e, t] of Object.entries({
    generationId: i,
    parentGenerationId: a,
    imageIndex: s,
    mime_type: n.chatGptImageMetadata?.mimeType,
    fileId: /^(file-service|sediment):\/\//.test(n.src ?? ``)
      ? n.src?.split(`://`)[1]
      : void 0,
  }))
    t != null && (c[e] = t);
  let l = e.get(d);
  (l.logEventWithStatsig?.(`chatgpt_dalle_image_view_full`, c),
    l.logEventWithStatsig?.(`chatgpt_image_view_full`, c),
    P(t, n, `open`));
}
function P(e, t, r) {
  let i = t.chatGptImageMetadata?.generationId,
    a = t.chatGptMessageId;
  if (!i || !e || !a) return;
  let o =
    r === `open`
      ? `image_view_full`
      : r === `download`
        ? `imagegen_image_paragen_download`
        : `imagegen_image_paragen_rating`;
  n.safePost(`/unified_user_signals`, {
    requestBody: {
      signal_type: o,
      product_surface: `CHAT`,
      signal_metadata: {},
      user_metadata: {},
      signal_detail: {
        common_metadata: {
          conversation_id: e,
          message_id: a,
          image_generation_id: i,
        },
        imagegen_image_paragen_rating:
          o === `imagegen_image_paragen_rating`
            ? { rating: r === `thumbsUp` ? `thumbs_up` : `thumbs_down` }
            : void 0,
      },
    },
  }).catch((e) => {
    l.warning(`Failed to record Paragen image interaction`, {
      safe: { interaction: r },
      sensitive: { error: e },
    });
  });
}
function F() {
  return (F = e(() => {
    (a(), x(), v(), o(), s(), c(), i());
  }))();
}
export { k as a, A as i, F as n, j as r, M as t };
//# sourceMappingURL=image-analytics-faa579278a34.js.map
