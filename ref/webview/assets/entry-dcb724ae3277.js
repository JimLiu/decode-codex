const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-6bfd945eeca6.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./profile-avatar-b44e1907dc25.js",
      "./link-copied-toast-6adfe4dfed19.js",
      "./modal-footer-c48180e4f58a.js",
      "./modal-permission-dropdown-954b1f549c6b.js",
      "./recipient-picker-3a3675addd8b.js",
      "./workspace-team-recipient-suggestions-84253aeb11f2.js",
      "./use-workspace-users-ee9dc4da333e.js",
      "./team-avatar-fef5b0ac6318.js",
      "./permission-dropdown-818e6d64545b.js",
      "./model-a47df9af7c52.js",
      "./recipient-picker-41556596f637.css",
      "./access-dropdown-7fd5248706cb.js",
      "./analytics-dcba967bc85d.js",
      "./api-2e6cca895945.js",
      "./dialog-shell-ad3fd12a25bd.js",
      "./dialog-shell-a08fd04a0163.js",
      "./session-6dfe015a2645.js",
      "./share-link-419ecfe36eef.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  KS as r,
  Nin as i,
  Oin as a,
  Qun as o,
  RKt as s,
  TE as c,
  YS as l,
  cfn as u,
  eln as d,
  f7t as f,
  gsn as p,
  ikt as m,
  lkt as h,
  mkt as g,
  pkt as _,
  qin as v,
  sfn as y,
  wE as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  $R as S,
  QR as C,
  dst as w,
  hst as T,
  nZt as E,
  tZt as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as k } from "./dialog-shell-ad3fd12a25bd.js";
import { n as A, t as j } from "./session-6dfe015a2645.js";
function M(e) {
  let t = (0, N.c)(3),
    n = x(m),
    a = x(h),
    o = x(_),
    s = x(T),
    c = n === e.accountId && a === e.authenticatedUserId && o && s,
    l;
  return (
    t[0] !== c || t[1] !== e
      ? ((l = c
          ? (0, F.jsx)(P.Suspense, {
              fallback: (0, F.jsx)(k, {
                isLoading: !0,
                onClose: e.onClose,
                title: (0, F.jsx)(i, {
                  id: `librarySharing.fileTitle`,
                  defaultMessage: `Share {fileName}`,
                  description: `Title of the Library file or folder sharing dialog; fileName is the item's title`,
                  values: { fileName: e.fileName },
                }),
              }),
              children: (0, F.jsx)(I, { ...e }),
            })
          : (0, F.jsx)(k, {
              onClose: e.onClose,
              title: (0, F.jsx)(i, {
                id: `librarySharing.title`,
                defaultMessage: `Share`,
                description: `Title of the Library sharing dialog while account information is loading or no longer available`,
              }),
              footer: (0, F.jsx)(p, {
                size: `xl`,
                type: `button`,
                color: `secondary`,
                onClick: e.onClose,
                children: (0, F.jsx)(i, {
                  id: `librarySharing.close`,
                  defaultMessage: `Close`,
                  description: `Button closing the Library sharing dialog`,
                }),
              }),
              children: (0, F.jsx)(r, {
                children: (0, F.jsx)(D, {
                  type: `error`,
                  role: `alert`,
                  content: (0, F.jsx)(i, {
                    id: `librarySharing.sessionUnavailable`,
                    defaultMessage: `Sharing is unavailable in this session. Reopen the dialog in the original account`,
                    description: `Error when an open Library sharing dialog no longer matches the authenticated account, or required account information is unavailable; no file data is shown`,
                  }),
                }),
              }),
            })),
        (t[0] = c),
        (t[1] = e),
        (t[2] = l))
      : (l = t[2]),
    l
  );
}
var N, P, F, I;
function L() {
  return (L = e(() => {
    ((N = y()),
      v(),
      f(),
      (P = u()),
      a(),
      g(),
      E(),
      l(),
      b(),
      S(),
      w(),
      O(),
      (F = d()),
      t(),
      (I = c(
        () =>
          o(
            () =>
              import(`./dialog-6bfd945eeca6.js`).then(
                (e) => e.LibraryShareDialogBody,
              ),
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23,
            ]),
            import.meta.url,
          ),
        {
          suspendToParent: !0,
          errorFallback: (e) =>
            (0, F.jsx)(k, {
              onClose: e.onClose,
              title: (0, F.jsx)(i, {
                id: `librarySharing.title`,
                defaultMessage: `Share`,
                description: `Title of the Library sharing dialog while account information is loading or no longer available`,
              }),
              children: (0, F.jsx)(C, { isLoading: !1 }),
            }),
        },
      )));
  }))();
}
function R(e, t) {
  let n = e.get(h);
  A(e, t.accountId, n) &&
    e.get(T) &&
    s(e, M, {
      ...t,
      authenticatedUserId: n,
      shareSessionId: crypto.randomUUID(),
    });
}
function z() {
  return (z = e(() => {
    (g(), n(), w(), L(), j());
  }))();
}
export { R as n, z as t };
//# sourceMappingURL=entry-dcb724ae3277.js.map
