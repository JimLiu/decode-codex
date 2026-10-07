import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BPt as n,
  Nin as r,
  Oin as i,
  Sg as a,
  UPt as o,
  YPt as s,
  ZRt as c,
  _E as l,
  _ct as u,
  _g as d,
  bg as f,
  cC as p,
  eln as m,
  gct as h,
  hE as g,
  ikt as _,
  lkt as v,
  mkt as y,
  pC as b,
  sfn as x,
  vg as S,
  xg as C,
  yg as w,
  zPt as T,
} from "./app-shared-122c56612a72.js";
import {
  CPt as E,
  DZt as D,
  GPt as O,
  OZt as k,
  gh as A,
  hh as j,
  wPt as M,
  yh as N,
} from "./app-initial-69cd8dbddec5.js";
import {
  f as P,
  i as F,
  n as I,
  r as L,
  t as R,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as z, r as B } from "./favorite-folders-e097d21259fe.js";
function V(e) {
  let t = (0, H.c)(9),
    { isFavorited: n, disabled: i, onSelect: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = (0, U.jsx)(g, {
        icon: { assets: n ? { 16: C, 20: w } : { 16: h, 20: d } },
      })),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === n
    ? (s = t[3])
    : ((s = n
        ? (0, U.jsx)(r, {
            id: `library.favorites.remove`,
            defaultMessage: `Remove from Favorites`,
            description: `Action in a Library item menu or preview to remove the item from Favorites`,
          })
        : (0, U.jsx)(r, {
            id: `library.favorites.add`,
            defaultMessage: `Add to Favorites`,
            description: `Action to save a Library file as a favorite`,
          })),
      (t[2] = n),
      (t[3] = s));
  let c;
  return (
    t[4] !== i || t[5] !== a || t[6] !== o || t[7] !== s
      ? ((c = (0, U.jsx)(p.Item, {
          disabled: i,
          leftIcon: o,
          onSelect: a,
          children: s,
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = x()), a(), f(), u(), S(), i(), b(), l(), (U = m()));
  }))();
}
async function G(
  e,
  {
    image: t,
    conversationId: n,
    libraryFileId: r,
    status: i,
    folder: a,
    created: o,
    onView: s,
    surface: c = `image_tile`,
  },
) {
  return K(e, {
    conversationId: n,
    messageId: t.chatGptMessageId,
    libraryFileId: r,
    status: i,
    surface: c,
    folder: a,
    created: o,
    onView: s,
    updateFavorite: async (t, n, a) =>
      (await N(e, {
        libraryFileId: r,
        favoriteId: i.favoriteId,
        isFavorited: t,
        surface: c,
        entityKind: `image`,
        source: `conversation`,
        showToast: n,
        onView: a,
      }))
        ? r
        : null,
  });
}
async function K(
  e,
  {
    conversationId: t,
    messageId: r,
    libraryFileId: i,
    status: a,
    surface: o,
    folder: c,
    created: l,
    onView: u,
    updateFavorite: d,
  },
) {
  let f = () => e.get(_) === e.value.accountId && e.get(v) === e.value.userId;
  if (!f() || a.isUnavailable) return;
  let p = e.get(n),
    m = (n) => {
      f() && (q(e, t, r, `toast_action`, o), u?.(D(n, `banner`)));
    },
    h = i,
    g = c != null || !a.isFavorited,
    y = c == null || !a.isFavorited,
    b = g ? `save` : `unsave`,
    x = performance.now();
  if (y) {
    (q(e, t, r, b, o),
      (h = await d(
        g,
        c == null,
        u == null ? void 0 : () => m(`/library?tab=favorites`),
      )));
    let n = h != null;
    if (!f()) return;
    let i;
    if (
      ((i = n
        ? g
          ? M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_SUCCESS
          : M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS
        : g
          ? M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_ERROR
          : M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR),
      J(e, {
        eventType: i,
        action: b,
        result: n ? `success` : `error`,
        surface: o,
        mutationDurationMs: n ? performance.now() - x : void 0,
      }),
      !n)
    )
      return;
  }
  if (f()) {
    if (c != null) {
      try {
        if (h == null) throw Error(`Image Library file ID is missing.`);
        await B(e, h, c.id);
      } catch {
        f() &&
          e.get(s).danger(
            p.formatMessage({
              id: `library.favoriteFolder.moveFailed`,
              defaultMessage: `Could not add to folder`,
              description: `Error toast when the saved image could not be moved into the selected Library folder. The image remains in Favorites`,
            }),
            {
              errorAnalytics: {
                toastId: `library.favoriteFolder.moveFailed`,
              },
            },
          );
        return;
      }
      if (!f()) return;
      (j(e),
        e.get(s).success(
          l
            ? p.formatMessage(
                {
                  id: `library.favoriteFolder.created`,
                  defaultMessage: `{folderName} successfully created`,
                  description: `Success toast after creating a Library folder and moving the saved image into it. folderName is the user's folder name`,
                },
                { folderName: c.name },
              )
            : p.formatMessage(
                {
                  id: `library.favoriteFolder.added`,
                  defaultMessage: `Added to {folderName}`,
                  description: `Success toast after moving the saved image into a Library folder. folderName is the user's folder name`,
                },
                { folderName: c.name },
              ),
          {
            primaryAction: {
              label: p.formatMessage({
                id: `library.favoriteFolder.view`,
                defaultMessage: `View`,
                description: `Toast action that opens the Library folder which now contains the saved image`,
              }),
              onClick: () => m(`/library/d/${encodeURIComponent(c.id)}`),
            },
          },
        ));
    }
    y &&
      g &&
      J(e, {
        eventType:
          M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SUCCESS_TOAST_RENDERED,
        surface: `save_toast`,
        action: b,
        clickToSuccessToastMs: performance.now() - x,
      });
  }
}
function q(e, n, r, i, a) {
  let o = r === `client-created-root` ? void 0 : (r ?? void 0),
    s,
    c;
  i === `save`
    ? ((s = F.CHATGPT_ENTITY_AFFORDANCE_SAVE_BUTTON),
      (c = M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_CLICKED))
    : i === `unsave`
      ? ((s = F.CHATGPT_ENTITY_AFFORDANCE_UNSAVE_BUTTON),
        (c =
          M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED))
      : ((s = F.CHATGPT_ENTITY_AFFORDANCE_SAVED_ENTITY_TOAST_ACTION),
        (c =
          M.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_TOAST_ACTION_CLICKED));
  let l = I.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE;
  (i === `toast_action`
    ? (l = I.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SAVE_TOAST)
    : a === `image_lightbox` &&
      (l = I.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_FULLSCREEN_IMAGE_GALLERY),
    t(e, L, {
      actionType: R.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      surfaceLocation: l,
      entityAffordance: s,
      entityCategory: `image`,
      conversationId: n,
      messageId: o,
      assistantMessageId: o,
      contentReferenceType: `entity`,
    }),
    J(e, {
      eventType: c,
      action: i === `toast_action` ? void 0 : i,
      surface: i === `toast_action` ? `save_toast` : a,
    }));
}
function J(e, n) {
  t(e, E, { ...n, entityKind: `image` });
}
function Y() {
  return (Y = e(() => {
    (P(), O(), y(), o(), T(), z(), A(), k(), c());
  }))();
}
export { W as a, V as i, G as n, K as r, Y as t };
//# sourceMappingURL=image-favorite-actions-ec1c3210c660.js.map
