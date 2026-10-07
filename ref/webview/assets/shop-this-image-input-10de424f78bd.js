import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Bvt as t, Gvt as n } from "./app-shared-122c56612a72.js";
import {
  Er as r,
  Tr as i,
  _Tn as a,
  gTn as o,
  hTn as s,
} from "./app-initial-69cd8dbddec5.js";
async function c({
  image: e,
  sharedConversationId: n,
  appUri: r,
  accountId: i,
  signal: o,
}) {
  let c = l(e);
  if (c == null) throw Error(`This image is not available for shopping`);
  let { assetPointer: u, purchaseHints: d } = c;
  o.throwIfAborted();
  let f = { "ChatGPT-Account-ID": i },
    p = u.slice(11),
    m = a(p),
    h = n ?? m?.sharedConversationId,
    g;
  if (h != null) {
    let e = await s(
      () =>
        t.safeGet(`/share/{shared_conversation_id}/file/{file_id}`, {
          additionalHeaders: f,
          signal: o,
          parameters: {
            path: { shared_conversation_id: h, file_id: m?.fileId ?? p },
          },
        }),
      `The shared image is not ready to download`,
      o,
    );
    if (e.requestHeaders != null)
      throw Error(`The shopping app requires a public image URL`);
    g = e.downloadUrl;
  } else
    (await t.safePost(`/ecosystem/file_authorize_app`, {
      additionalHeaders: f,
      signal: o,
      requestBody: { file_ids: [u], authorized_app_uri: r },
    }),
      o.throwIfAborted(),
      (g = (
        await t.safePost(`/ecosystem/file_download_url`, {
          additionalHeaders: f,
          signal: o,
          requestBody: { file_id: u, app_uri: r },
        })
      ).download_url));
  if ((o.throwIfAborted(), new URL(g).protocol !== `https:`))
    throw Error(`The shopping app requires a public HTTPS image URL`);
  let _ = c.generationDimensions?.width ?? e.width,
    v = c.generationDimensions?.height ?? e.height;
  return {
    checkout_session: {
      items: [
        {
          quantity: 1,
          generated_images: [
            {
              ...(c.generationId == null ? {} : { id: c.generationId }),
              ...(_ != null && _ > 0 ? { width: _ } : {}),
              ...(v != null && v > 0 ? { height: v } : {}),
              ...(c.mimeType == null ? {} : { mime_type: c.mimeType }),
              ...(c.transparentBackground == null
                ? {}
                : { transparent_background: c.transparentBackground }),
              ...(c.isSticker == null ? {} : { is_sticker: c.isSticker }),
              url: g,
              generated_caption: d,
            },
          ],
        },
      ],
    },
  };
}
function l(e) {
  let t = e.chatGptImageMetadata,
    n = e.src,
    r = t?.purchaseHints?.trim();
  return e.status !== `completed` ||
    e.isPreview ||
    !i({ isAnimated: e.isAnimated, mimeType: t?.mimeType }).canShop ||
    !n?.startsWith(`sediment://`) ||
    !r
    ? null
    : { ...t, assetPointer: n, purchaseHints: r };
}
function u() {
  return (u = e(() => {
    (r(), n(), o());
  }))();
}
export { u as n, c as r, l as t };
//# sourceMappingURL=shop-this-image-input-10de424f78bd.js.map
