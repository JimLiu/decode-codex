const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./self-removal-dialog-9fc34e186fe4.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  DCt as r,
  IKt as i,
  Qun as a,
  RKt as o,
  TE as s,
  UPt as c,
  YPt as l,
  kCt as u,
  lkt as d,
  mkt as f,
  wE as p,
  zPt as m,
} from "./app-shared-122c56612a72.js";
import {
  Bh as h,
  Ih as g,
  Mh as _,
  Vh as v,
  Xun as y,
  fdn as b,
  fot as x,
  lot as S,
  qun as C,
} from "./app-initial-69cd8dbddec5.js";
import { n as w, r as T } from "./library-item-actions-85eeb0428dd7.js";
import { a as E, i as D, t as O } from "./analytics-dcba967bc85d.js";
import { n as k, t as A } from "./session-6dfe015a2645.js";
function j(e, t) {
  let r = e.get(d),
    i = () => k(e, e.value.accountId, r);
  if (!i() || !_(t, e.value.directoryId)) return;
  let a = JSON.stringify([e.value.accountId, r]),
    s = async () =>
      i()
        ? M(e, t)
        : (e.get(l).danger(
            e.get(n).formatMessage({
              id: `librarySharing.selfRemoval.sessionChanged`,
              defaultMessage: `Your sharing session changed. Close this dialog and try again`,
              description: `Error when the account or sharing availability changes before confirming removal`,
            }),
            {
              errorAnalytics: {
                toastId: `librarySharing.selfRemoval.sessionChanged`,
              },
            },
          ),
          !1);
  if (t.node.direct_share_id == null || e.get(F, a)) {
    s();
    return;
  }
  o(e, P, {
    name: t.node.name,
    onRemove: s,
    onCancel: () => {
      let n = t.node.kind === `directory` ? h(t.node.id)?.[0] : t.node.id;
      n != null && N(e, t, n)(y.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_CANCELED);
    },
    onRemember: () => e.set(F, a, !0),
  });
}
async function M(e, t) {
  let { node: r } = t;
  if (!_(t, e.value.directoryId) || e.get(T, r.id)) return !1;
  let i = h(r.id),
    a = r.kind === `directory` ? i?.[+(r.direct_share_id == null)] : r.id;
  if (a == null) return !1;
  let o = e.get(x),
    s = r.direct_share_id,
    c = N(e, t, a);
  (e.set(T, r.id, !0), c(y.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED));
  let u = e.get(l).info(
    e.get(n).formatMessage({
      id: `librarySharing.selfRemoval.pending`,
      defaultMessage: `Removing access…`,
      description: `Persistent progress notification while removing a shared Library item`,
    }),
    { duration: 1 / 0, hasCloseButton: !1 },
  );
  try {
    s == null
      ? r.kind === `directory`
        ? await o.safeDelete(
            `/files/library/directories/{directory_id}/shared-with-me`,
            { parameters: { path: { directory_id: a } } },
          )
        : await o.safeDelete(
            `/files/library/files/{library_file_id}/shared-with-me`,
            { parameters: { path: { library_file_id: a } } },
          )
      : r.kind === `directory`
        ? await o.safeDelete(
            `/files/library/directories/{directory_id}/shares/{share_id}`,
            { parameters: { path: { directory_id: a, share_id: s } } },
          )
        : await o.safeDelete(
            `/files/library/files/{library_file_id}/shares/{share_id}`,
            { parameters: { path: { library_file_id: a, share_id: s } } },
          );
  } catch (t) {
    return (
      c(
        y.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED,
        t instanceof Error ? t : void 0,
      ),
      e.get(l).danger(
        e.get(n).formatMessage({
          id: `librarySharing.selfRemoval.failed`,
          defaultMessage: `Couldn’t remove this item. Please try again.`,
          description: `Error after removing a received Library share or Shared With Me entry fails; the user can retry`,
        }),
        { errorAnalytics: { toastId: `librarySharing.selfRemoval.failed` } },
      ),
      !1
    );
  } finally {
    (u.close(), e.set(T, r.id, !1));
  }
  let d = {
    queryKey: [`library-api`, e.value.accountId],
    predicate: ({ queryKey: t }) =>
      t[2] === (e.value.userId ?? null) && t[3] === `browse`,
  };
  await e.queryClient.cancelQueries(d);
  let f = r.kind === `directory` && s != null ? i?.[0] : void 0;
  return (
    e.queryClient.setQueriesData(d, (e) =>
      e == null
        ? e
        : {
            ...e,
            pages: e.pages.map((e) => ({
              ...e,
              items: e.items.filter(
                (e) =>
                  e.node.id !== r.id &&
                  (f == null ||
                    (h(e.node.id)?.[0] !== f &&
                      h(e.node.parent_directory_id)?.[0] !== f)),
              ),
            })),
          },
    ),
    c(y.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED),
    e.get(l).success(
      s == null
        ? e.get(n).formatMessage({
            id: `librarySharing.removeOpened.success`,
            defaultMessage: `Removed from Shared With Me`,
            description: `Success toast after hiding an opened workspace-shared Library item; workspace access remains unchanged`,
          })
        : e.get(n).formatMessage({
            id: `librarySharing.selfRemoval.success`,
            defaultMessage: `You no longer have access`,
            description: `Success toast after removing the current recipient's direct Library share`,
          }),
    ),
    await Promise.all([
      e.queryClient.invalidateQueries({
        queryKey: [`library-api`, e.value.accountId],
        predicate: ({ queryKey: e }) => e[3] !== `browse`,
      }),
      e.queryClient.invalidateQueries({
        queryKey: [`library-sharing`, e.value.accountId],
      }),
    ]),
    !0
  );
}
function N(e, t, n) {
  let { node: r } = t,
    i = r.direct_share_id,
    a = {
      sharingScope: {
        accountId: e.value.accountId,
        accountUserId: e.get(d) ?? ``,
        libraryFileId: n,
        resourceKind: r.kind === `directory` ? `folder` : `file`,
      },
      shareSessionId: crypto.randomUUID(),
      isOwner: !1,
    },
    o = crypto.randomUUID();
  return (t, n) => {
    i != null &&
      E(e, a, {
        action: C.CHATGPT_FILE_LIBRARY_SHARING_ACTION_LEAVE_SHARE,
        operationId: o,
        outcome: t,
        error: O(n),
      });
  };
}
var P, F;
function I() {
  return (I = e(() => {
    (b(),
      f(),
      p(),
      i(),
      c(),
      m(),
      w(),
      g(),
      S(),
      v(),
      r(),
      D(),
      A(),
      t(),
      (P = s(
        async () =>
          (
            await a(
              async () => {
                let { RemoveLibraryAccessDialog: e } = await import(
                  `./self-removal-dialog-9fc34e186fe4.js`
                );
                return { RemoveLibraryAccessDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3]),
              import.meta.url,
            )
          ).RemoveLibraryAccessDialog,
      )),
      (F = u((e) => `library-self-removal-confirmation:${e}`, !1)));
  }))();
}
I();
export { j as openLibrarySelfRemoval };
//# sourceMappingURL=self-removal-ee5e1da3b426.js.map
