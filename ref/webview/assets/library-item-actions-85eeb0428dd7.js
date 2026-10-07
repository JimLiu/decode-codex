const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./data-28d404eca465.js",
      "./data-3fdd62775ce0.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $un as r,
  BPt as i,
  Din as a,
  L7t as o,
  Oin as s,
  Qun as c,
  UPt as l,
  YPt as u,
  ZG as d,
  ZRt as f,
  f7t as ee,
  ikt as p,
  jjt as m,
  kjt as te,
  lkt as h,
  mkt as g,
  zPt as _,
} from "./app-shared-122c56612a72.js";
import {
  AAn as v,
  Ah as ne,
  Aot as y,
  C7t as re,
  CPt as b,
  Ch as x,
  Eat as S,
  Eh as ie,
  GPt as C,
  Got as w,
  Ih as T,
  Lat as E,
  Lh as D,
  Nh as ae,
  Oat as oe,
  Oz as se,
  Rh as ce,
  S7t as le,
  Sh as O,
  Th as k,
  V7t as ue,
  fot as A,
  iV as de,
  j7t as j,
  jAn as M,
  kh as N,
  kz as P,
  lot as F,
  oV as I,
  tot as L,
  wPt as R,
  wot as z,
  xh as B,
  zot as V,
} from "./app-initial-69cd8dbddec5.js";
import {
  f as fe,
  i as pe,
  n as me,
  r as he,
  t as ge,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as H } from "./reset-image-library-state-acd4cb23c6bc.js";
import { a as _e, t as ve } from "./library-file-download-16ba4737cabb.js";
async function ye(e, t, r = e.get(V)) {
  let { node: i } = t,
    a = i.saved_entity?.saved_target,
    o = e.get(A);
  if (a == null) {
    let { items: e } = await o.safePost(`/files/library/favorites/status`, {
        requestBody: {
          target_refs: [{ type: `library_file`, library_file_id: i.id }],
        },
      }),
      t = e.find((e) => e.target_ref.library_file_id === i.id);
    if (t?.availability !== `available`)
      throw Error(`Library favorite status is unavailable`);
    if (t.favorite == null) return;
  }
  let s = r === `grid` ? `library_grid` : `library_list`,
    l = a?.sidebar_params.category,
    u = `assistant_response`;
  a != null &&
    ((u =
      l === `image`
        ? `image`
        : l === `product` || l === `product_rationale_and_reviews`
          ? `product`
          : [
                `local_business`,
                `restaurant`,
                `hotel`,
                `point_of_interest`,
              ].includes(l ?? ``)
            ? `local_business`
            : `generic_entity`),
    n(e, he, {
      actionType: ge.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      surfaceLocation: me.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_LIBRARY,
      entityAffordance: pe.CHATGPT_ENTITY_AFFORDANCE_UNSAVE_BUTTON,
      entityId: a.identity?.key,
      entityCategory: u,
      contentReferenceType: `entity`,
    }),
    n(e, b, {
      eventType:
        R.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED,
      entityKind: u,
      surface: s,
      action: `unsave`,
    }));
  let d = {
    entityKind: u,
    surface: s,
    viewMode: r,
    source: `library`,
    action: `unsave`,
    operationId: crypto.randomUUID(),
  };
  n(e, B, {
    ...d,
    eventType: O.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_CLICKED,
  });
  let f = !1;
  try {
    if (a != null) {
      let { savedEntitiesApi$: t, savedEntityStatus$: n } = await c(
        async () => {
          let { savedEntitiesApi$: e, savedEntityStatus$: t } = await import(
            `./data-28d404eca465.js`
          );
          return { savedEntitiesApi$: e, savedEntityStatus$: t };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
        import.meta.url,
      );
      (await e.get(t).safePost(`/chat/frontend/v1/saved-entities/remove`, {
        requestBody: { saved_target: a },
      }),
        await e.query.cancel(n, a),
        e.query.setData(n, a, { saved_targets: [], saved_entities: [] }));
    } else if (
      !(
        await o.safeDelete(`/files/library/files/{library_file_id}`, {
          parameters: {
            path: { library_file_id: i.id },
            query: { soft_delete: !1 },
          },
        })
      ).success
    )
      throw Error(`Library snapshot removal was not completed`);
    f = !0;
  } finally {
    (n(e, B, {
      ...d,
      eventType: f
        ? O.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS
        : O.CHATGPT_GLOBAL_FAVORITES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR,
      result: f ? `success` : `error`,
    }),
      a != null &&
        n(e, b, {
          eventType: f
            ? R.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_SUCCESS
            : R.CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_UNSAVE_ERROR,
          entityKind: u,
          surface: s,
          action: `unsave`,
          result: f ? `success` : `error`,
        }));
  }
}
function U() {
  return (U = e(() => {
    (fe(), x(), C(), f(), F(), r());
  }))();
}
async function W(e, t, n, r = !1) {
  let { node: i } = t;
  if (!J(t, n) || e.get(Z, i.id)) return !1;
  e.set(Z, i.id, !0);
  let a = e.get(A),
    o;
  try {
    switch (n.type) {
      case `rename`: {
        let t = e.get(p),
          r = e.get(h);
        if (i.kind === `directory`) {
          let e = await a.safePatch(
            `/files/library/directories/{directory_id}`,
            {
              parameters: { path: { directory_id: i.id } },
              requestBody: { name: n.name },
              expectedErrorStatuses: [409],
            },
          );
          o = { ...i, ...e };
        } else {
          let s = await a.safePatch(`/files/library/files/{library_file_id}`, {
            parameters: { path: { library_file_id: i.id } },
            requestBody: { file_name: n.name },
          });
          ((o = ue(s).node),
            e.get(p) === t &&
              e.get(h) === r &&
              e.queryClient.setQueryData(
                [`library-api`, t, r, `file`, i.id],
                s,
              ));
        }
        await e.queryClient.cancelQueries({
          queryKey: [
            `library-api`,
            e.value.accountId,
            e.value.userId,
            `browse`,
          ],
        });
        let s = o;
        (await re(e, (e) =>
          e.node.id === i.id && e.node.name === i.name
            ? { ...e, node: { ...e.node, ...s } }
            : e,
        ),
          K(e, i, s),
          e.set(I, (n) =>
            n?.entry?.node.id === i.id && e.get(p) === t && e.get(h) === r
              ? { ...n, entry: { ...n.entry, node: s } }
              : n,
          ));
        break;
      }
      case `delete`:
        if (D(t)) {
          (await ye(e, t, n.viewMode), await P(e, [i.id]));
          break;
        }
        if (
          !(
            i.kind === `directory`
              ? await a.safeDelete(
                  `/files/library/directories/{directory_id}`,
                  { parameters: { path: { directory_id: i.id } } },
                )
              : await a.safeDelete(`/files/library/files/{library_file_id}`, {
                  parameters: {
                    path: { library_file_id: i.id },
                    query: {
                      file_id: i.file_id,
                      parent_directory_id: i.parent_directory_id,
                      file_name: i.name,
                      soft_delete: !n.permanently,
                    },
                  },
                })
          ).success
        )
          throw Error(`Library deletion was not completed`);
        (n.permanently
          ? e.set(y, (e) => e.filter((e) => e.node.id !== i.id))
          : w(e, [t]),
          await P(e, [i.id]),
          H(
            e.queryClient,
            i.kind === `file` && i.file_id != null ? [i.file_id] : void 0,
          ));
        break;
      case `restore`:
        (await a.safePost(`/files/library/files/{library_file_id}/restore`, {
          parameters: { path: { library_file_id: i.id } },
        }),
          e.set(y, (e) => e.filter((e) => e.node.id !== i.id)),
          H(e.queryClient, i.file_id == null ? void 0 : [i.file_id]));
        break;
      case `move`:
        if (i.kind === `directory`)
          await a.safePatch(`/files/library/directories/{directory_id}`, {
            parameters: { path: { directory_id: i.id } },
            requestBody: { parent_directory_id: n.directoryId },
          });
        else if (
          !(
            await a.safePatch(`/files/library/files/{library_file_id}/move`, {
              parameters: { path: { library_file_id: i.id } },
              requestBody: { directory_id: n.directoryId },
            })
          ).success
        )
          throw Error(`Library move was not completed`);
        break;
      case `download`:
        await ve({
          file_id:
            i.id.startsWith(`external-`) || ce(t) ? i.id : (i.file_id ?? i.id),
          file_name: i.name,
          mime_type: i.mime_type,
        });
    }
    return (
      n.type === `download` && !r && E(e, [i.id], S, n.analyticsContext),
      !r &&
        n.type !== `download` &&
        (await q(e, n, [t]), o != null && K(e, i, o)),
      !0
    );
  } catch (i) {
    return ((!r || n.type !== `delete` || !D(t)) && Y(e, t, n, i), !1);
  } finally {
    e.set(Z, i.id, !1);
  }
}
async function be(e, t, n) {
  let r = t.filter((e) => J(e, n)),
    a = n.type === `delete` && !n.permanently ? r.filter((t) => G(e, t)) : [],
    o = new Set(a.map(({ node: e }) => e.id)),
    s = [],
    c = !1;
  for (let { node: t } of a) (e.set(Z, t.id, !0), e.set(z, t.id, !0));
  try {
    for (let t of (0, X.default)(a, 25)) {
      let n = await e.get(A).safePost(`/files/library/files/delete-batch`, {
          requestBody: {
            files: t.map(({ node: e }) => ({
              library_file_id: e.id,
              file_id: e.file_id,
              parent_directory_id: e.parent_directory_id,
              file_name: e.name,
            })),
          },
        }),
        r = new Set(
          n.files.filter((e) => e.success).map((e) => e.library_file_id),
        );
      (s.push(
        ...t.filter(({ node: e }) => r.has(e.id)).map(({ node: e }) => e.id),
      ),
        w(
          e,
          t.filter(({ node: e }) => r.has(e.id)),
        ),
        await P(e, [...r]));
      for (let { node: n } of t) e.set(z, n.id, !1);
      (H(
        e.queryClient,
        t.flatMap(({ node: e }) =>
          r.has(e.id) && e.file_id != null ? [e.file_id] : [],
        ),
      ),
        (c ||= t.some(({ node: e }) => !r.has(e.id))));
    }
  } catch {
    c = !0;
  } finally {
    for (let { node: t } of a) (e.set(Z, t.id, !1), e.set(z, t.id, !1));
  }
  c && Y(e, a[0], n);
  for (let t of r)
    o.has(t.node.id) ||
      ((await W(e, t, n, n.type !== `rename`)) && s.push(t.node.id));
  if (n.type === `delete`) {
    let t = r.filter(D),
      n = t.filter(({ node: e }) => !s.includes(e.id)).length;
    n > 0
      ? e
          .get(u)
          .danger(
            e.get(i).formatMessage(Q.removeFavoritesFailed, { count: n }),
            {
              errorAnalytics: {
                toastId: `libraryItemActions.runLibraryBulkAction.removeFavoritesFailed`,
              },
            },
          )
      : t.length > 0 &&
        e.get(u).success(e.get(i).formatMessage(Q.removedFavorites), {
          variant: `successNeutral`,
          hasCloseButton: !1,
        });
  }
  return (
    n.type === `download`
      ? E(e, s, S, {
          ...n.analyticsContext,
          entityKind: void 0,
          isFavorited: void 0,
        })
      : s.length > 0 &&
        n.type !== `rename` &&
        (await q(
          e,
          n,
          r.filter(({ node: e }) => s.includes(e.id)),
        )),
    s
  );
}
function G(e, t) {
  return (
    k(t) &&
    !D(t) &&
    t.node.kind === `file` &&
    t.node.file_id != null &&
    !t.node.id.startsWith(`external-`) &&
    !e.get(Z, t.node.id)
  );
}
function K(e, t, n) {
  let r = e.queryClient.getQueriesData({
    queryKey: [`library-api`, e.value.accountId, e.value.userId, `browse`],
  });
  for (let [i] of r) {
    let r = i[4],
      a =
        typeof r == `object` &&
        r &&
        `tab` in r &&
        r.tab === `favorites` &&
        `directoryId` in r &&
        r.directoryId == null &&
        `search` in r &&
        typeof r.search == `string`
          ? r.search.trim().toLocaleLowerCase()
          : ``;
    e.queryClient.setQueryData(i, (e) =>
      e == null
        ? e
        : {
            ...e,
            pages: e.pages.map((e) => ({
              ...e,
              items: e.items.flatMap((e) => {
                if (e.node.id !== t.id) return [e];
                let r =
                  e.node.name === t.name
                    ? { ...e, node: { ...e.node, ...n } }
                    : e;
                return a && !r.node.name.toLocaleLowerCase().includes(a)
                  ? []
                  : [r];
              }),
            })),
          },
    );
  }
}
async function q(e, t, n) {
  let r = [[`library-api`, e.value.accountId]];
  (t.type === `restore` &&
    r.push([`chatgpt-composer-library-files`, e.value.accountId]),
    ((t.type === `delete` && t.permanently) ||
      (t.type === `move` && t.directoryId?.startsWith(`external-gdrive:`))) &&
      r.push([`4231797315`]),
    await Promise.all(
      r.map((r) =>
        e.queryClient.invalidateQueries({
          queryKey: r,
          predicate:
            t.type === `delete` &&
            !n.some(({ node: e }) => e.kind === `directory`)
              ? ({ queryKey: e }) => e[3] !== `browse`
              : void 0,
        }),
      ),
    ));
}
function J(e, t) {
  return t.type === `download`
    ? ie(e)
    : t.type === `move`
      ? ne(e)
      : t.type === `rename`
        ? ae(e)
        : t.type === `restore`
          ? e.node.kind === `file` && N(e)
          : t.type === `delete` && !t.permanently
            ? k(e)
            : N(e);
}
function Y(e, t, n, r) {
  if (
    n.type === `rename` &&
    t.node.kind === `directory` &&
    r instanceof te &&
    r.status === 409
  ) {
    let t = v(r);
    if (t != null) {
      e.get(u).danger(t, {
        hasCloseButton: !1,
        errorAnalytics: {
          toastId: `libraryItemActions.showLibraryItemActionError`,
        },
      });
      return;
    }
  }
  let a = Q.downloadFile;
  (n.type === `restore`
    ? (a = Q.restoreFile)
    : n.type === `move`
      ? (a = Q.moveItem)
      : n.type === `rename`
        ? (a = t.node.kind === `directory` ? Q.renameFolder : Q.renameFile)
        : n.type === `delete` &&
          (a = D(t)
            ? Q.removeFavoriteFailed
            : t.node.kind === `directory`
              ? Q.deleteFolder
              : Q.deleteFile),
    e.get(u).danger(e.get(i).formatMessage(a, { fileName: t.node.name }), {
      errorAnalytics: {
        toastId: `libraryItemActions.showLibraryItemActionError`,
      },
    }));
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = t(d(), 1)),
      ee(),
      s(),
      g(),
      M(),
      l(),
      _(),
      _e(),
      le(),
      m(),
      oe(),
      j(),
      F(),
      de(),
      T(),
      U(),
      se(),
      (Z = o(L, (e) => !1)),
      (Q = a({
        removeFavoriteFailed: {
          id: `libraryNext.actions.removeFavoriteFailed`,
          defaultMessage: `Couldn't remove favorite`,
          description: `Error when removing a saved entity or saved response from Favorites and Library fails`,
        },
        removeFavoritesFailed: {
          id: `libraryNext.actions.removeFavoritesFailed`,
          defaultMessage: `{count, plural, one {Couldn't remove # favorite} other {Couldn't remove # favorites}}`,
          description: `One error toast after bulk favorite removal. count is the number of failed saved entities or saved responses, which can be retried.`,
        },
        removedFavorites: {
          id: `libraryNext.actions.removedFavorites`,
          defaultMessage: `Removed from Favorites`,
          description: `One success toast after a batch of saved entities or saved responses is removed from Favorites and Library`,
        },
        restoreFile: {
          id: `libraryNext.actions.restoreFileFailed`,
          defaultMessage: `Couldn't restore file`,
          description: `Error when restoring a file from Library Trash fails`,
        },
        moveItem: {
          id: `libraryNext.actions.moveItemFailed`,
          defaultMessage: `Couldn't move {fileName}`,
          description: `Error when moving a Library file or folder to another folder fails; fileName is the item name`,
        },
        renameFile: {
          id: `libraryNext.actions.renameFileFailed`,
          defaultMessage: `Failed to rename {fileName}.`,
          description: `Error toast when renaming a Library file fails; fileName is its original name`,
        },
        renameFolder: {
          id: `libraryNext.actions.renameFolderFailed`,
          defaultMessage: `Failed to rename folder.`,
          description: `Error toast when renaming a Library folder fails`,
        },
        deleteFile: {
          id: `libraryNext.actions.deleteFileFailed`,
          defaultMessage: `Failed to delete file.`,
          description: `Error toast when deleting a Library file fails`,
        },
        deleteFolder: {
          id: `libraryNext.actions.deleteFolderFailed`,
          defaultMessage: `Failed to delete folder.`,
          description: `Error toast when deleting a Library folder fails`,
        },
        downloadFile: {
          id: `libraryNext.actions.downloadFileFailed`,
          defaultMessage: `Failed to download file.`,
          description: `Error toast when downloading a Library file fails`,
        },
      })));
  }))();
}
export { W as a, be as i, $ as n, Z as r, G as t };
//# sourceMappingURL=library-item-actions-85eeb0428dd7.js.map
