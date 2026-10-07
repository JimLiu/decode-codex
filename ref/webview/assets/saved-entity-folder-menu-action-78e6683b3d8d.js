import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Hpt as n,
  Nin as r,
  Oin as i,
  UPt as a,
  Upt as o,
  YPt as s,
  ZRt as c,
  _7t as l,
  cfn as u,
  eln as d,
  f7t as f,
  ikt as ee,
  lkt as p,
  m7t as m,
  mkt as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  Akn as _,
  CPt as v,
  Ch as y,
  GPt as b,
  Sh as x,
  UDn as S,
  WDn as C,
  Wxn as w,
  fot as T,
  lot as E,
  tot as D,
  wPt as O,
  xh as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  f as A,
  i as j,
  n as M,
  r as N,
  t as P,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as F, t as I } from "./favorite-folder-menu-fa34ac8b7c74.js";
import { n as L, r as R, t as z } from "./data-3fdd62775ce0.js";
function B(e, n, r, i, a, o) {
  let s, c;
  o === `save`
    ? ((s = j.CHATGPT_ENTITY_AFFORDANCE_SAVE_BUTTON),
      (c = O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_CLICKED))
    : o === `unsave`
      ? ((s = j.CHATGPT_ENTITY_AFFORDANCE_UNSAVE_BUTTON),
        (c =
          O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED))
      : ((s = j.CHATGPT_ENTITY_AFFORDANCE_SAVED_ENTITY_TOAST_ACTION),
        (c =
          O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_TOAST_ACTION_CLICKED));
  let l = r === `client-created-root` ? void 0 : (r ?? void 0),
    u = M.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_FULLSCREEN_MAP;
  (o === `toast_action`
    ? (u = M.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SAVE_TOAST)
    : (a === `entity_sidebar` || a === `product_sidebar`) &&
      (u = M.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR),
    a === `product_card` &&
      o !== `toast_action` &&
      (u = M.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE),
    t(e, N, {
      actionType: P.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      surfaceLocation: u,
      entityAffordance: s,
      entityId: n.saved_target.identity?.key,
      entityCategory: U(n),
      messageId: l,
      assistantMessageId: l,
      conversationId: i ?? void 0,
      contentReferenceType: `entity`,
    }),
    V(e, n, {
      eventType: c,
      action: o === `toast_action` ? void 0 : o,
      surface: o === `toast_action` ? `save_toast` : a,
    }));
}
function V(e, n, r) {
  t(e, v, { ...r, entityKind: U(n) });
}
function H(e, n, r, i, a) {
  let o = {
    operationId: crypto.randomUUID(),
    entityKind: U(n),
    surface: r,
    source: i,
    action: a,
  };
  return (
    t(e, k, {
      ...o,
      eventType:
        a === `save`
          ? x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_CLICKED
          : x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED,
    }),
    (n) => {
      let r;
      ((r =
        a === `save`
          ? n === `success`
            ? x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_SUCCESS
            : x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_SAVE_ERROR
          : n === `success`
            ? x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS
            : x.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR),
        t(e, k, { ...o, eventType: r, result: n }));
    }
  );
}
function U(e) {
  return e.saved_target.sidebar_params.category ===
    `product_rationale_and_reviews`
    ? `product`
    : `local_business`;
}
function W() {
  return (W = e(() => {
    (A(), y(), b(), c());
  }))();
}
function G(e) {
  let t = (0, J.c)(6),
    n;
  t[0] !== e.request.saved_target.identity ||
  t[1] !== e.request.saved_target.sidebar_params
    ? ((n = JSON.stringify(
        e.request.saved_target.identity ??
          e.request.saved_target.sidebar_params,
      )),
      (t[0] = e.request.saved_target.identity),
      (t[1] = e.request.saved_target.sidebar_params),
      (t[2] = n))
    : (n = t[2]);
  let r = n,
    i;
  return (
    t[3] !== r || t[4] !== e
      ? ((i =
          e.conversationId == null
            ? (0, X.jsx)(q, { ...e, sourceConversationId: null }, r)
            : (0, X.jsx)(K, { ...e, conversationId: e.conversationId }, r)),
        (t[3] = r),
        (t[4] = e),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function K(e) {
  let t = (0, J.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ conversationId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = l(_, n),
    a;
  t[3] !== n || t[4] !== i
    ? ((a = i ?? (o(n) ? null : n)), (t[3] = n), (t[4] = i), (t[5] = a))
    : (a = t[5]);
  let s;
  return (
    t[6] !== r || t[7] !== a
      ? ((s = (0, X.jsx)(q, { ...r, sourceConversationId: a })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
function q(e) {
  let t = (0, J.c)(53),
    {
      sourceConversationId: n,
      messageId: i,
      request: a,
      surface: o,
      onOpenLibrary: c,
      appearance: u,
      className: d,
    } = e,
    f = m(D),
    { data: h, isPending: g, isError: _ } = l(R, a.saved_target),
    v = (h?.saved_targets.length ?? 0) > 0,
    y = h?.saved_entities?.[0]?.library_file_id,
    [b, x] = (0, Y.useState)(),
    C =
      b === void 0 ? (h?.saved_entities?.[0]?.library_directory_id ?? null) : b,
    [w, E] = (0, Y.useState)(!1),
    k = (0, Y.useRef)(null),
    A = (0, Y.useRef)(!1),
    j = (0, Y.useRef)(null);
  if (_ || (!v && i != null && n == null)) return null;
  let M;
  t[0] === f
    ? (M = t[1])
    : ((M = () =>
        f.get(ee) === f.value.accountId && f.get(p) === f.value.userId),
      (t[0] = f),
      (t[1] = M));
  let N = M,
    P;
  t[2] !== f.queryClient || t[3] !== f.value.accountId
    ? ((P = () => {
        (f.queryClient.invalidateQueries({
          queryKey: [`library-api`, f.value.accountId],
        }),
          f.queryClient.invalidateQueries({
            queryKey: [`library-favorites-status`, f.value.accountId],
          }));
      }),
      (t[2] = f.queryClient),
      (t[3] = f.value.accountId),
      (t[4] = P))
    : (P = t[4]);
  let F = P,
    z;
  t[5] !== N || t[6] !== f || t[7] !== o
    ? ((z = () => {
        N() &&
          f.get(s).danger(
            (0, X.jsx)(r, {
              id: `chatgpt.savedEntity.saveFailed`,
              defaultMessage: `Could not update bookmark`,
              description: `Error shown when saving or removing an item from Favorites fails`,
            }),
            {
              errorAnalytics: {
                toastId:
                  o === `map_card` || o === `entity_sidebar`
                    ? `chatgpt.immersiveMap.saveFailed`
                    : `chatgpt.savedEntity.saveFailed`,
              },
            },
          );
      }),
      (t[5] = N),
      (t[6] = f),
      (t[7] = o),
      (t[8] = z))
    : (z = t[8]);
  let U = z,
    W;
  t[9] !== F ||
  t[10] !== N ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== f ||
  t[14] !== n ||
  t[15] !== o
    ? ((W = (e) => {
        if (k.current != null)
          return (
            (k.current.claimedByFolder = k.current.claimedByFolder || e),
            k.current
          );
        let t = S();
        B(f, a, i, n, o, `save`);
        let r = e
            ? void 0
            : H(f, a, o, n == null ? `library` : `conversation`, `save`),
          s = f
            .get(L)
            .safePost(`/chat/frontend/v1/saved-entities`, {
              requestBody: {
                ...a,
                origin:
                  n != null && i != null
                    ? { conversation_id: n, message_id: i }
                    : a.origin,
              },
            })
            .then(async (e) =>
              !N() || (await f.query.cancel(R, a.saved_target), !N())
                ? e
                : (f.query.setData(R, a.saved_target, {
                    saved_targets: [e.saved_target],
                    saved_entities: [e],
                  }),
                  F(),
                  r?.(`success`),
                  V(f, a, {
                    eventType:
                      O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_SUCCESS,
                    surface: o,
                    action: `save`,
                    result: `success`,
                    mutationDurationMs: Math.max(0, S() - t),
                  }),
                  e),
            )
            .catch((e) => {
              throw N()
                ? (r?.(`error`),
                  V(f, a, {
                    eventType:
                      O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SAVE_ERROR,
                    surface: o,
                    action: `save`,
                    result: `error`,
                    mutationDurationMs: Math.max(0, S() - t),
                  }),
                  e)
                : e;
            })
            .finally(() => {
              k.current?.promise === s && (k.current = null);
            }),
          c = { claimedByFolder: e, promise: s, startedAtMs: t };
        return ((k.current = c), c);
      }),
      (t[9] = F),
      (t[10] = N),
      (t[11] = i),
      (t[12] = a),
      (t[13] = f),
      (t[14] = n),
      (t[15] = o),
      (t[16] = W))
    : (W = t[16]);
  let G = W,
    K;
  t[17] !== g ||
  t[18] !== U ||
  t[19] !== F ||
  t[20] !== N ||
  t[21] !== i ||
  t[22] !== c ||
  t[23] !== a ||
  t[24] !== v ||
  t[25] !== f ||
  t[26] !== n ||
  t[27] !== G ||
  t[28] !== o
    ? ((K = () => {
        if (!N() || g || A.current || k.current != null) return;
        if (!v) {
          let e = G(!1);
          e.promise.then(
            () => {
              N() &&
                !e.claimedByFolder &&
                (V(f, a, {
                  eventType:
                    O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_SUCCESS_TOAST_RENDERED,
                  surface: `save_toast`,
                  action: `save`,
                  clickToSuccessToastMs: Math.max(0, S() - e.startedAtMs),
                }),
                j.current?.close(),
                (j.current = f.get(s).success(
                  (0, X.jsx)(r, {
                    id: `chatgpt.savedEntity.saved`,
                    defaultMessage: `Added to Favorites`,
                    description: `Success message after saving the selected item to Favorites`,
                  }),
                  {
                    id: `saved-entities-save-success`,
                    variant: `successNeutral`,
                    hasCloseButton: !1,
                    primaryAction: {
                      label: (0, X.jsx)(r, {
                        id: `chatgpt.savedEntity.viewSavedPlace`,
                        defaultMessage: `View`,
                        description: `Action opening Library from the confirmation that an item was saved to Favorites`,
                      }),
                      onClick: () => {
                        N() &&
                          (B(f, a, i, n, o, `toast_action`),
                          j.current?.close(),
                          (j.current = null),
                          c(null));
                      },
                    },
                  },
                )));
            },
            () => {
              e.claimedByFolder || U();
            },
          );
          return;
        }
        let e = S();
        B(f, a, i, n, o, `unsave`);
        let t = H(f, a, o, n == null ? `library` : `conversation`, `unsave`);
        ((A.current = !0),
          E(!0),
          f
            .get(L)
            .safePost(`/chat/frontend/v1/saved-entities/remove`, {
              requestBody: { saved_target: a.saved_target },
            })
            .then(async () => {
              N() &&
                (await f.query.cancel(R, a.saved_target),
                N() &&
                  (f.query.setData(R, a.saved_target, {
                    saved_targets: [],
                    saved_entities: [],
                  }),
                  t(`success`),
                  V(f, a, {
                    eventType:
                      O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS,
                    surface: o,
                    action: `unsave`,
                    result: `success`,
                    mutationDurationMs: Math.max(0, S() - e),
                  }),
                  F(),
                  j.current?.close(),
                  (j.current = f.get(s).success(
                    (0, X.jsx)(r, {
                      id: `chatgpt.savedEntity.removed`,
                      defaultMessage: `Removed from Favorites`,
                      description: `Success message after removing the selected item from Favorites and Library folders`,
                    }),
                    { variant: `successNeutral`, hasCloseButton: !1 },
                  ))));
            })
            .catch(() => {
              N() &&
                (t(`error`),
                V(f, a, {
                  eventType:
                    O.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR,
                  surface: o,
                  action: `unsave`,
                  result: `error`,
                  mutationDurationMs: Math.max(0, S() - e),
                }),
                U());
            })
            .finally(() => {
              ((A.current = !1), E(!1));
            }));
      }),
      (t[17] = g),
      (t[18] = U),
      (t[19] = F),
      (t[20] = N),
      (t[21] = i),
      (t[22] = c),
      (t[23] = a),
      (t[24] = v),
      (t[25] = f),
      (t[26] = n),
      (t[27] = G),
      (t[28] = o),
      (t[29] = K))
    : (K = t[29]);
  let q = K,
    Z;
  t[30] !== U ||
  t[31] !== F ||
  t[32] !== N ||
  t[33] !== y ||
  t[34] !== i ||
  t[35] !== c ||
  t[36] !== a ||
  t[37] !== v ||
  t[38] !== f ||
  t[39] !== C ||
  t[40] !== n ||
  t[41] !== G ||
  t[42] !== o
    ? ((Z = async (e, t) => {
        if (!N() || A.current) return;
        ((A.current = !0), E(!0));
        let l = C === e.id ? null : e.id;
        x(l);
        let u = k.current ?? (!v || y == null ? G(!0) : null);
        (u != null && (u.claimedByFolder = !0),
          await Promise.resolve(u?.promise ?? null)
            .then(async (u) => {
              if (!N()) return;
              let d = u?.library_file_id ?? y;
              if (d == null)
                throw Error(
                  `Saved entity response did not include a Library file ID`,
                );
              (await f
                .get(T)
                .safePatch(`/files/library/files/{library_file_id}/move`, {
                  parameters: { path: { library_file_id: d } },
                  requestBody: { directory_id: l },
                }),
                await f.query.cancel(R, a.saved_target),
                N() &&
                  (f.query.setData(R, a.saved_target, (e) =>
                    e == null
                      ? e
                      : {
                          ...e,
                          saved_entities: e.saved_entities?.map((e) =>
                            e.library_file_id === d
                              ? { ...e, library_directory_id: l }
                              : e,
                          ),
                        },
                  ),
                  F(),
                  f.query.invalidate(R, a.saved_target),
                  j.current?.close(),
                  (j.current = null),
                  l != null &&
                    (j.current = f.get(s).success(
                      (0, X.jsx)(r, {
                        id: `chatgpt.savedEntity.addedToFolder`,
                        defaultMessage: `{created, select, yes {Created} other {Added to}} {folder}`,
                        description: `Success message after placing a saved item in a Library folder; folder is the user's folder name`,
                        values: { created: t ? `yes` : `no`, folder: e.name },
                      }),
                      {
                        variant: `successNeutral`,
                        hasCloseButton: !1,
                        primaryAction: {
                          label: (0, X.jsx)(r, {
                            id: `chatgpt.savedEntity.viewPlaceFolder`,
                            defaultMessage: `View`,
                            description: `Action opening the Library folder from the confirmation that a saved item was added to it`,
                          }),
                          onClick: () => {
                            N() &&
                              (B(f, a, i, n, o, `toast_action`),
                              j.current?.close(),
                              (j.current = null),
                              c(l));
                          },
                        },
                      },
                    ))));
            }, U)
            .catch(() => {
              N() &&
                f.get(s).danger(
                  (0, X.jsx)(r, {
                    id: `chatgpt.savedEntity.folderFailed`,
                    defaultMessage: `Could not update folder`,
                    description: `Error after adding an item to a Library folder fails; the item may still be saved in Favorites`,
                  }),
                  {
                    errorAnalytics: {
                      toastId:
                        o === `map_card` || o === `entity_sidebar`
                          ? `chatgpt.immersiveMap.folderFailed`
                          : `chatgpt.savedEntity.folderFailed`,
                    },
                  },
                );
            })
            .finally(() => {
              ((A.current = !1), E(!1), x(void 0));
            }));
      }),
      (t[30] = U),
      (t[31] = F),
      (t[32] = N),
      (t[33] = y),
      (t[34] = i),
      (t[35] = c),
      (t[36] = a),
      (t[37] = v),
      (t[38] = f),
      (t[39] = C),
      (t[40] = n),
      (t[41] = G),
      (t[42] = o),
      (t[43] = Z))
    : (Z = t[43]);
  let Q = Z,
    $;
  return (
    t[44] !== u ||
    t[45] !== w ||
    t[46] !== g ||
    t[47] !== d ||
    t[48] !== v ||
    t[49] !== Q ||
    t[50] !== C ||
    t[51] !== q
      ? (($ = (0, X.jsx)(I, {
          className: d,
          appearance: u,
          isSaved: v,
          isBusy: w,
          isCheckingStatus: g,
          selectedFolderId: C,
          onToggleFavorite: q,
          onSelectFolder: Q,
        })),
        (t[44] = u),
        (t[45] = w),
        (t[46] = g),
        (t[47] = d),
        (t[48] = v),
        (t[49] = Q),
        (t[50] = C),
        (t[51] = q),
        (t[52] = $))
      : ($ = t[52]),
    $
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = g()),
      b(),
      f(),
      (Y = u()),
      i(),
      h(),
      a(),
      F(),
      E(),
      C(),
      n(),
      w(),
      W(),
      z(),
      (X = d()));
  }))();
}
export { Z as n, G as t };
//# sourceMappingURL=saved-entity-folder-menu-action-78e6683b3d8d.js.map
