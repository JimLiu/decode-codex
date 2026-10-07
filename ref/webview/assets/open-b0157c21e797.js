const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./tab-4bb185bcfae0.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./composer-replacement-8411798564f0.js",
      "./composer-replacement-state-7e1e5df00e18.js",
      "./loading-7b932bf0fc21.js",
      "./chatgpt-project-appearance-button-eee5cdc8a41c.js",
      "./library-masonry-994352c5ca28.js",
      "./library-list-skeleton-74266bb64ed2.js",
      "./library-item-layout-4b6fd15870ae.js",
      "./library-item-layout-8b55815a7c75.css",
      "./library-browse-layout-44c7ded66565.js",
      "./page-header-button-8eeebfda4589.js",
      "./share-button-6ee7eb92b65a.js",
      "./load-metrics-eb3e95905409.js",
      "./load-metrics-state-38aecad8acfa.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  A$ as r,
  APt as i,
  BF as a,
  BPt as o,
  C3 as s,
  Cet as ee,
  Din as c,
  E7 as te,
  HF as l,
  Hdn as u,
  Iet as d,
  J2 as f,
  KF as p,
  LF as m,
  N9 as ne,
  NPt as h,
  Oin as g,
  P$ as _,
  Qun as v,
  Rdn as re,
  TE as y,
  UF as b,
  Uet as ie,
  V9 as ae,
  VF as oe,
  W6 as se,
  WF as ce,
  Y2 as le,
  eln as ue,
  net as de,
  ntt as fe,
  oun as pe,
  u9 as me,
  udn as he,
  v7 as ge,
  vtt as x,
  w3 as S,
  wE as C,
  zF as w,
  zPt as T,
} from "./app-shared-122c56612a72.js";
import {
  $N as E,
  Bp as D,
  D5t as O,
  Gin as k,
  Ian as A,
  Jen as j,
  Lan as M,
  Lk as N,
  Mk as P,
  Q5t as F,
  Rk as I,
  Uin as L,
  Vp as R,
  Win as z,
  bZt as _e,
  bk as ve,
  eP as ye,
  gan as be,
  gen as B,
  jk as xe,
  men as Se,
  van as Ce,
  vk as we,
  xZt as Te,
  zp as V,
} from "./app-initial-69cd8dbddec5.js";
function Ee(e) {
  return H(e, `all`);
}
function H(e, t, n) {
  let r = V(e),
    i = W(e);
  i != null && t === `all` && e.get(B) && Te(e);
  let a =
    i != null &&
    G(
      e,
      { accountId: i, kind: `collection`, collection: t },
      {
        ...n,
        resetBrowseState: t === `all` && !n?.reuseBrowseTab && e.get(B),
        tabId: n?.reuseBrowseTab ? `spaces-workspace-content:${i}:all` : void 0,
      },
    );
  return (a && n?.addToHistory !== !1 && R(e, r), a);
}
function U(e, t, n, r) {
  let i = W(e);
  return (
    i != null &&
    G(
      e,
      { accountId: i, kind: `space`, spaceId: t, title: n },
      {
        pageOptions: r,
        pageNavigationKey: r?.navigationKey,
        insertPosition: r?.insertPosition,
        target: r?.target,
      },
    )
  );
}
function W(e) {
  let t = e.get(j),
    n = e.value.persistentWorkspace,
    i = e.get(ye),
    o = i == null ? n?.session : i.getSession(e);
  return e.get(a) &&
    r(e.value, e.value.clientThreadId) != null &&
    (n == null ||
      (o?.clientThreadId === e.value.clientThreadId && o.accountId === t))
    ? t
    : null;
}
function G(
  e,
  t,
  {
    collectionHref: n,
    collectionNavigationKey: r,
    insertPosition: i,
    pageOptions: a,
    pageNavigationKey: c = a == null ? void 0 : crypto.randomUUID(),
    revealAndFocus: l = !0,
    resetBrowseState: u = !1,
    tabId:
      p = `${m}:${t.accountId}:${t.kind === `space` ? `space:${t.spaceId}` : t.collection}`,
    target: h = `right`,
  } = {},
) {
  if (b.isAvailable(e, { content: t }) !== !0 || e.get(j) !== t.accountId)
    return !1;
  let g = z(e, p) ?? h;
  l && g === `right` && I(e);
  let _ = t.kind === `space` ? null : t.collection,
    v =
      t.kind === `space`
        ? (e.query.getData(F, t.spaceId)?.name ?? t.title)
        : void 0;
  return (
    Ce(e, Z, {
      onClose: () => xe(e, { accountId: t.accountId, tabId: p }),
      defaultState: () =>
        _ != null && n != null ? { collectionHrefs: { [_]: n } } : null,
      id: p,
      icon: {
        all: (0, J.jsx)(S, {}),
        personal: (0, J.jsx)(ge, {}),
        images: (0, J.jsx)(te, {}),
        files: (0, J.jsx)(se, {}),
        sites: (0, J.jsx)(ne, {}),
        pages: (0, J.jsx)(ie, {}),
        trash: (0, J.jsx)(fe, {}),
        templates: (0, J.jsx)(de, {}),
        "google-drive": (0, J.jsx)(f, {
          className: `icon-leading`,
          "aria-hidden": `true`,
        }),
        favorites: (0, J.jsx)(s, {}),
        documents: (0, J.jsx)(d, {}),
        spreadsheets: (0, J.jsx)(ee, {}),
        presentations: (0, J.jsx)(me, {}),
        space: (0, J.jsx)(ae, {}),
      }[_ ?? `space`],
      insertPosition: i,
      onMove: (e, n, r) => ({ props: { ...r.props, ...K(e, t, p) } }),
      props: {
        content: t,
        ...K(e, t, p),
        pageOptions: a,
        pageNavigationKey: c,
        collectionHref: n,
        collectionNavigationKey: r,
      },
      requiresWorkspaceReady: !1,
      revealAndFocus: l,
      target: g,
      title: v?.trim() ? v : e.get(o).formatMessage(Q[_ ?? `space`]),
    }),
    u && L(g).resetTabState(e, p),
    z(e, p) != null
  );
}
function K(e, t, n) {
  let r = () => ({
    insertPosition: { type: `after`, tabId: n },
    target: z(e, n) ?? `right`,
  });
  return {
    navigation: {
      onOpenPage: (n, i) => {
        if (e.get(j) === t.accountId) {
          let t = V(e);
          ve(e, n, { ...i, ...r() }) && R(e, t);
        }
      },
      onOpenSpace: (n) => {
        e.get(j) === t.accountId && U(e, n.id, n.name, r());
      },
      onOpenPersonal: () => {
        e.get(j) === t.accountId && H(e, `personal`, r());
      },
    },
    onOpenAll: () => {
      H(e, `all`, { reuseBrowseTab: !0 });
    },
  };
}
var q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((q = t(pe(), 1)),
      g(),
      he(),
      be(),
      A(),
      x(),
      C(),
      le(),
      T(),
      h(),
      P(),
      _e(),
      Se(),
      we(),
      O(),
      _(),
      ce(),
      k(),
      E(),
      N(),
      D(),
      w(),
      (J = ue()),
      n(),
      (Y = re({ content: l, href: u().nullable() })),
      (X = y(
        async () =>
          (
            await v(
              async () => {
                let { SpacesWorkspaceContentTab: e } = await import(
                  `./tab-4bb185bcfae0.js`
                );
                return { SpacesWorkspaceContentTab: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18,
              ]),
              import.meta.url,
            )
          ).SpacesWorkspaceContentTab,
      )),
      (Z = M(m, X, {
        durableRoute: {
          version: 1,
          serialize: (e, { content: t }) => ({
            kind: m,
            params: t,
            payloadVersion: 1,
          }),
          restore: async ({
            scope: e,
            descriptor: t,
            insertPosition: n,
            isDisconnected: r,
            revealAndFocus: i,
            target: a,
          }) => {
            let o = l.safeParse(t.params);
            return t.payloadVersion !== 1 || !o.success
              ? !1
              : (b.isAvailable(e) === void 0 &&
                  (await e.when((e) => b.isAvailable(e) !== void 0)),
                r() || e.get(j) !== o.data.accountId
                  ? !0
                  : b.isAvailable(e) === !0
                    ? o.data.kind === `collection` &&
                      b.isAvailable(e, { content: o.data }) === void 0 &&
                      (await e.when(
                        (e) =>
                          b.isAvailable(e, { content: o.data }) !== void 0 ||
                          e.get(j) !== o.data.accountId,
                      ),
                      r() || e.get(j) !== o.data.accountId)
                      ? !0
                      : G(
                          e,
                          o.data.kind === `collection` &&
                            b.isAvailable(e, { content: o.data }) === !1
                            ? { ...o.data, collection: `all` }
                            : o.data,
                          {
                            insertPosition: n,
                            revealAndFocus: i,
                            tabId: t.tabId,
                            target: a,
                          },
                        )
                    : !1);
          },
        },
        navigation: {
          capture: ({ content: e, collectionHref: t }, n) => ({
            content:
              e.kind === `space` && e.title == null
                ? (0, q.default)(e, `title`)
                : e,
            href:
              e.kind === `collection`
                ? (n()?.collectionHrefs?.[e.collection] ??
                  t ??
                  (e.collection === `personal` ? null : oe[e.collection]))
                : null,
          }),
          restore: (e, t, n) => {
            let r = Y.safeParse(n);
            if (!r.success) return !1;
            let { content: a, href: o } = r.data,
              s = z(e, t);
            return s == null ||
              !G(e, a, {
                collectionHref: o ?? void 0,
                collectionNavigationKey: e.get(i)?.key,
                revealAndFocus: !1,
                tabId: t,
                target: s,
              })
              ? !1
              : (a.kind === `collection` &&
                  L(s).updateTabState(e, t, (e) => ({
                    ...e,
                    collectionHrefs: {
                      ...e?.collectionHrefs,
                      [a.collection]: o ?? void 0,
                    },
                  })),
                !0);
          },
        },
        isAvailable: (e, t) => b.isAvailable(e, t),
        isAvailableInApp: b.isAvailable,
        retainWhileInactive: (e, { content: t }) =>
          e(j) === t.accountId && e(a) && e(p),
        open: G,
      })),
      (Q = c({
        personal: {
          id: `space.personal.title`,
          defaultMessage: `Personal`,
          description: `Title of the Personal collection of Pages outside any Space`,
        },
        all: {
          id: `spaces.workspace.allTab`,
          defaultMessage: `All`,
          description: `Tab title for the Spaces landing page`,
        },
        images: {
          id: `libraryNext.filters.images`,
          defaultMessage: `Images`,
          description: `Library image category, shown as a tab, filter menu option, or selected filter chip`,
        },
        files: {
          id: `codex.space.files.title`,
          defaultMessage: `Files`,
          description: `Heading for external files of all types in Space`,
        },
        sites: {
          id: `codex.space.sites.title`,
          defaultMessage: `Sites`,
          description: `Title of the built-in Sites page in Spaces`,
        },
        pages: {
          id: `space.list.pagesTab`,
          defaultMessage: `Pages`,
          description: `Filter showing all Pages`,
        },
        trash: {
          id: `libraryNext.title.trash`,
          defaultMessage: `Trash`,
          description: `Library trash heading`,
        },
        "google-drive": {
          id: `space.sidebar.googleDrive`,
          defaultMessage: `Google Drive`,
          description: `Sidebar destination for browsing connected Google Drive files in Space`,
        },
        templates: {
          id: `space.templates.title`,
          defaultMessage: `Templates`,
          description: `Title of the Space template gallery`,
        },
        favorites: {
          id: `library.tabs.favorites`,
          defaultMessage: `Favorites`,
          description: `Library tab for items the user saved as favorites`,
        },
        documents: {
          id: `libraryNext.filters.documents`,
          defaultMessage: `Documents`,
          description: `Library document category in the filter menu, selected filter chips, and Shared with me file-type tabs`,
        },
        spreadsheets: {
          id: `space.sidebar.sheets`,
          defaultMessage: `Sheets`,
          description: `Space sidebar navigation to the Library spreadsheet category`,
        },
        presentations: {
          id: `space.sidebar.slides`,
          defaultMessage: `Slides`,
          description: `Space sidebar navigation to the Library presentation category`,
        },
        space: {
          id: `sidebarElectron.spaceRouteNavLink`,
          defaultMessage: `Space`,
          description: `Nav link that opens Space, the area for shared Pages and files. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
      })));
  }))();
}
export { U as i, H as n, Ee as r, $ as t };
//# sourceMappingURL=open-b0157c21e797.js.map
