const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./library-item-dialogs-1315219e5e7a.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./library-delete-analytics-a140048572e2.js",
      "./library-item-actions-85eeb0428dd7.js",
      "./chatgpt_engagement-c4bdc2e975a1.js",
      "./reset-image-library-state-acd4cb23c6bc.js",
      "./library-file-download-16ba4737cabb.js",
      "./library-trash-analytics-6e28c0d49116.js",
      "./library-page-actions-7277082babd0.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $b as n,
  $un as r,
  APt as i,
  Bvt as a,
  Ejt as o,
  Ev as s,
  GJt as c,
  Gs as l,
  Gvt as u,
  IKt as d,
  KJt as f,
  Ks as p,
  LE as m,
  NPt as h,
  Nin as g,
  Oin as _,
  P9 as v,
  Qcn as y,
  Qun as b,
  RE as x,
  RKt as S,
  Rin as C,
  Rtn as w,
  Rtt as T,
  UT as E,
  WT as D,
  Y5t as O,
  ZRt as k,
  _7t as A,
  _E as j,
  _s as M,
  b7t as N,
  cC as P,
  cfn as F,
  cnt as I,
  dDt as L,
  dYt as ee,
  eln as R,
  f7t as z,
  gs as te,
  hE as ne,
  hs as re,
  iFt as ie,
  ikt as B,
  kjt as ae,
  lkt as V,
  lnt as oe,
  m7t as H,
  mkt as U,
  pC as se,
  pDt as ce,
  rFt as le,
  sfn as W,
  t7t as ue,
  tFt as de,
  uYt as fe,
  ukt as pe,
  vs as me,
  vtt as he,
  y7t as G,
  ztn as ge,
  ztt as _e,
} from "./app-shared-122c56612a72.js";
import {
  Eun as ve,
  Ih as ye,
  Oh as be,
  Om as xe,
  Vun as Se,
  ah as Ce,
  fdn as we,
  fh as Te,
  iV as Ee,
  ih as De,
  kh as Oe,
  km as ke,
  lot as Ae,
  lst as je,
  mh as Me,
  oV as K,
  ph as Ne,
  tot as Pe,
  ust as Fe,
  ym as Ie,
} from "./app-initial-69cd8dbddec5.js";
import { r as Le, t as Re } from "./artifact-accessories-c70444a0fe5f.js";
import { n as ze, t as Be } from "./menu-items-e6f6a863c5c9.js";
import { n as Ve, t as He } from "./header-6a0a28b1ff98.js";
import { d as Ue, f as We } from "./chatgpt_image_lightbox-600530866e50.js";
import { t as Ge } from "./library-file-display-title-92397dfb60f6.js";
import { n as Ke, t as qe } from "./library-delete-analytics-a140048572e2.js";
import { n as Je, r as Ye } from "./library-item-actions-85eeb0428dd7.js";
function Xe(e) {
  let t = (0, Ze.c)(6),
    { entry: n, prefetch: r, surface: i, onView: a } = e,
    o = r !== void 0 && r,
    s = i === void 0 ? `file_preview` : i;
  if (G(pe).status !== `allowed` || !be(n) || !Oe(n)) return null;
  if (o) {
    let e;
    return (
      t[0] === n.node.id
        ? (e = t[1])
        : ((e = (0, q.jsx)(Ne, { libraryFileId: n.node.id })),
          (t[0] = n.node.id),
          (t[1] = e)),
      e
    );
  }
  let c;
  return (
    t[2] !== n.node.id || t[3] !== a || t[4] !== s
      ? ((c = (0, q.jsx)(Te, {
          libraryFileId: n.node.id,
          surface: s,
          onView: a,
        })),
        (t[2] = n.node.id),
        (t[3] = a),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
var Ze, q;
function Qe() {
  return (Qe = e(() => {
    ((Ze = W()), z(), U(), ye(), Me(), (q = R()));
  }))();
}
function $e(e) {
  return e === `writing_block`
    ? (0, J.jsx)(m, { asset: oe })
    : e === `flashcards`
      ? (0, J.jsx)(m, { asset: M })
      : e === `site_preview`
        ? (0, J.jsx)(v, {})
        : void 0;
}
var J;
function Y() {
  return (Y = e(() => {
    (me(), I(), x(), he(), (J = R()));
  }))();
}
function et(e) {
  return {
    conversationId: e.origination_thread_id,
    createdAt: e.record_creation_time,
    externalAccount: e.external_account,
    gizmoId: e.gizmo_id,
    identity: { type: `library`, libraryFileId: e.id, fileId: e.file_id },
    mimeType: e.mime_type,
    name: e.name,
    parentDirectoryId: e.parent_directory_id,
    sizeBytes: e.file_size_bytes,
    sourceUrl: e.cloud_doc_url ?? void 0,
    updatedAt: e.updated_at,
  };
}
function tt() {
  return (tt = e(() => {}))();
}
function nt(e) {
  let t = (0, it.c)(8),
    n = G(Fe),
    r = G(pe),
    i = G(B),
    a = G(V);
  if (
    r.status !== `allowed` ||
    i == null ||
    a == null ||
    e.entry.node.trashed_at ||
    (n && e.entry.node.library_artifact_type === `saved_web_image`) ||
    !Oe(e.entry)
  )
    return null;
  let o;
  t[0] !== i || t[1] !== a
    ? ((o = { accountId: i, userId: a }), (t[0] = i), (t[1] = a), (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === e
    ? (s = t[4])
    : ((s = (0, X.jsx)(rt, { ...e })), (t[3] = e), (t[4] = s));
  let c;
  return (
    t[5] !== o || t[6] !== s
      ? ((c = (0, X.jsx)(N, { scope: Pe, value: o, children: s })),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function rt(e) {
  let t = (0, it.c)(11),
    { analyticsContext: n, disabled: r, entry: i, onDeleted: a } = e,
    o = H(Pe),
    s = A(Ye, i.node.id),
    c = r || s,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(ne, { icon: { assets: { 16: ge, 20: _e } } })),
      (t[0] = l))
    : (l = t[0]);
  let u;
  t[1] !== n || t[2] !== r || t[3] !== i || t[4] !== a || t[5] !== o
    ? ((u = () => {
        r ||
          o.get(Ye, i.node.id) ||
          (Ke(
            o,
            [i],
            n,
            ve.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_INITIATED,
            !1,
            Se.CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW,
          ),
          S(o, ot, {
            accountId: o.value.accountId,
            userId: o.value.userId,
            analyticsContext: n,
            libraryOrigin: Se.CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW,
            entries: [i],
            onCompleted: (e) => {
              e.includes(i.node.id) &&
                o.get(B) === o.value.accountId &&
                o.get(V) === o.value.userId &&
                a?.();
            },
          }));
      }),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(g, {
        id: `libraryNext.actions.delete`,
        defaultMessage: `Delete`,
        description: `Menu action to delete a Library item after confirmation`,
      })),
      (t[7] = d))
    : (d = t[7]);
  let f;
  return (
    t[8] !== c || t[9] !== u
      ? ((f = (0, X.jsx)(P.Item, {
          disabled: c,
          tone: `destructive`,
          leftIcon: l,
          onSelect: u,
          children: d,
        })),
        (t[8] = c),
        (t[9] = u),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
var it, at, X, ot;
function st() {
  return (st = e(() => {
    ((it = W()),
      we(),
      w(),
      T(),
      z(),
      (at = F()),
      _(),
      U(),
      se(),
      d(),
      j(),
      qe(),
      Je(),
      ye(),
      Ae(),
      je(),
      (X = R()),
      r(),
      (ot = (0, at.lazy)(() =>
        b(
          () =>
            import(`./library-item-dialogs-1315219e5e7a.js`).then((e) => ({
              default: e.ConfirmLibraryItemsDialog,
            })),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
          import.meta.url,
        ),
      )));
  }))();
}
function ct(e) {
  let n = (0, ut.c)(30),
    { children: r, conversationId: i, messageId: o, disabled: s } = e,
    u = H(c),
    d = G(B),
    f = G(V),
    p;
  n[0] !== d || n[1] !== i || n[2] !== f
    ? ((p = [`library-image-original-chat`, d, f, i]),
      (n[0] = d),
      (n[1] = i),
      (n[2] = f),
      (n[3] = p))
    : (p = n[3]);
  let m;
  n[4] !== d || n[5] !== i
    ? ((m = async (e) => {
        let { signal: t } = e;
        return (
          await a.safeGet(`/conversation/{conversation_id}`, {
            parameters: { path: { conversation_id: i } },
            expectedErrorStatuses: [403, 404],
            additionalHeaders: d == null ? void 0 : { "ChatGPT-Account-ID": d },
            signal: t,
          }),
          !0
        );
      }),
      (n[4] = d),
      (n[5] = i),
      (n[6] = m))
    : (m = n[6]);
  let h;
  n[7] !== p || n[8] !== m
    ? ((h = {
        queryKey: p,
        queryFn: m,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 0,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[7] = p),
      (n[8] = m),
      (n[9] = h))
    : (h = n[9]);
  let { isSuccess: _, error: v, isFetching: y } = ee(h),
    b = s || !_ || y,
    x;
  n[10] === i ? (x = n[11]) : ((x = L(i)), (n[10] = i), (n[11] = x));
  let S;
  n[12] === o
    ? (S = n[13])
    : ((S = new URLSearchParams({ messageId: o })), (n[12] = o), (n[13] = S));
  let C = `${x}?${S}`,
    w = ue(C),
    T;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(g, {
        id: `library.image.viewOriginalChat`,
        defaultMessage: `View original chat`,
        description: `Image menu action that opens the chat and message where the image originated`,
      })),
      (n[14] = T))
    : (T = n[14]);
  let E = T;
  if (v instanceof ae && v.errorCode === `conversation_deleted`) {
    let e;
    (n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(g, {
          id: `library.image.originalChatDeleted`,
          defaultMessage: `This chat was deleted`,
          description: `Disabled image menu action when the image's original chat has been deleted`,
        })),
        (n[15] = e))
      : (e = n[15]),
      (E = e));
  } else if (v != null) {
    let e;
    (n[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(g, {
          id: `library.image.originalChatUnavailable`,
          defaultMessage: `This chat is unavailable`,
          description: `Disabled image menu action when the image's original chat could not be loaded`,
        })),
        (n[16] = e))
      : (e = n[16]),
      (E = e));
  }
  let O = b ? void 0 : w,
    k;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(ne, { icon: { assets: { 16: re, 20: l } } })),
      (n[17] = k))
    : (k = n[17]);
  let A;
  n[18] !== u || n[19] !== b || n[20] !== C
    ? ((A = (e) => {
        if (b) return;
        (t(u, Ue, {}), e.preventDefault(), e.stopPropagation());
        let n =
            !u.get(D) &&
            document.visibilityState !== `hidden` &&
            typeof document.startViewTransition == `function`,
          r = u.get(de).prepareNavigation(C, {
            preventScrollReset: !0,
            viewTransition: n,
          });
        r != null &&
          (n
            ? document
                .startViewTransition(() => (0, dt.flushSync)(r))
                .ready.catch(lt)
            : r());
      }),
      (n[18] = u),
      (n[19] = b),
      (n[20] = C),
      (n[21] = A))
    : (A = n[21]);
  let j;
  n[22] !== E || n[23] !== O || n[24] !== A || n[25] !== b
    ? ((j = (0, Z.jsx)(P.Item, {
        disabled: b,
        href: O,
        leftIcon: k,
        onClick: A,
        children: E,
      })),
      (n[22] = E),
      (n[23] = O),
      (n[24] = A),
      (n[25] = b),
      (n[26] = j))
    : (j = n[26]);
  let M;
  return (
    n[27] !== r || n[28] !== j
      ? ((M = r(j)), (n[27] = r), (n[28] = j), (n[29] = M))
      : (M = n[29]),
    M
  );
}
function lt() {}
var ut, dt, Z;
function ft() {
  return (ft = e(() => {
    ((ut = W()),
      We(),
      te(),
      p(),
      fe(),
      z(),
      (dt = y()),
      _(),
      O(),
      le(),
      U(),
      u(),
      ce(),
      se(),
      j(),
      k(),
      f(),
      E(),
      o(),
      (Z = R()));
  }))();
}
function pt(e, t, n = e.get(i)) {
  let r = e.get(K);
  if (n == null || r == null || r.entry?.node.saved_entity != null) return;
  let a = n.state;
  ie(e, n, {
    replace: a?.libraryPreview != null,
    preventScrollReset: !0,
    state: {
      ...a,
      libraryPreview: {
        ...t,
        request:
          r.entry == null ? r : { ...r, verifiedProviderFileAccess: void 0 },
        returnLocation: a?.libraryPreview?.returnLocation ?? n,
      },
    },
  });
}
function mt(e, t, n) {
  let r = e.get(i)?.state?.libraryPreview;
  r?.request.entry?.node.id === t.node.id &&
    e.get(K)?.entry?.node.id === t.node.id &&
    (e.set(K, null),
    n === `delete` &&
      ie(e, r.returnLocation, { replace: !0, state: r.returnLocation.state }));
}
function ht() {
  return (ht = e(() => {
    (le(), h(), Ee());
  }))();
}
function gt(e) {
  let t = (0, _t.c)(37),
    {
      analyticsContext: r,
      children: i,
      enableDelete: a,
      entry: o,
      fileType: s,
      footer: l,
      knownParentDirectories: u,
      mimeType: d,
      navigationDisabled: f,
      onDeleted: p,
      onOpenLibrary: m,
      open: h,
      onOpenChange: g,
      versionHistoryAction: _,
      versionHistoryFile: v,
    } = e,
    y = a !== void 0 && a,
    b = f !== void 0 && f,
    x = H(c),
    S = C(),
    w;
  t[0] !== o || t[1] !== m || t[2] !== x
    ? ((w =
        m == null
          ? void 0
          : () => {
              (mt(x, o, `navigate`), m());
            }),
      (t[0] = o),
      (t[1] = m),
      (t[2] = x),
      (t[3] = w))
    : (w = t[3]);
  let T = w,
    E;
  t[4] !== o.node.library_artifact_type || t[5] !== o.node.name || t[6] !== S
    ? ((E = Ge(o.node.name, o.node.library_artifact_type, S)),
      (t[4] = o.node.library_artifact_type),
      (t[5] = o.node.name),
      (t[6] = S),
      (t[7] = E))
    : (E = t[7]);
  let D = E,
    O;
  t[8] !== r ||
  t[9] !== i ||
  t[10] !== D ||
  t[11] !== y ||
  t[12] !== o ||
  t[13] !== s ||
  t[14] !== l ||
  t[15] !== u ||
  t[16] !== d ||
  t[17] !== b ||
  t[18] !== p ||
  t[19] !== g ||
  t[20] !== T ||
  t[21] !== h ||
  t[22] !== x ||
  t[23] !== _ ||
  t[24] !== v
    ? ((O = (e) =>
        (0, Q.jsx)(n, {
          fileName: o.node.name,
          fileType: s,
          icon: $e(o.node.library_artifact_type),
          menuTitle: D,
          mimeType: d ?? o.node.mime_type ?? void 0,
          title: D,
          libraryBreadcrumb: b
            ? null
            : (0, Q.jsx)(De, {
                externalAccount: o.node.external_account,
                libraryFileId: o.node.id,
                knownParentDirectories: u,
                parentDirectoryId: o.node.parent_directory_id,
                onNavigate: T,
              }),
          tooltipBreadcrumb: b
            ? null
            : (0, Q.jsx)(De, {
                externalAccount: o.node.external_account,
                libraryFileId: o.node.id,
                knownParentDirectories: u,
                parentDirectoryId: o.node.parent_directory_id,
                variant: `text`,
              }),
          open: h,
          onOpenChange: g,
          children: (0, Q.jsxs)(Be, {
            favoriteAction: (0, Q.jsx)(Xe, {
              entry: o,
              onView: T,
              surface: s === `image` ? `image_lightbox` : `file_preview`,
            }),
            file: v,
            fileInfoSource: et(o.node),
            libraryFileId: o.node.id,
            openInLibraryDisabled: b,
            onOpenLibrary: T,
            versionHistoryAction: _,
            children: [
              i,
              e,
              y
                ? (0, Q.jsx)(nt, {
                    analyticsContext: r,
                    disabled: b,
                    entry: o,
                    onDeleted: () => {
                      (mt(x, o, `delete`), p?.());
                    },
                  })
                : null,
              l,
            ],
          }),
        })),
      (t[8] = r),
      (t[9] = i),
      (t[10] = D),
      (t[11] = y),
      (t[12] = o),
      (t[13] = s),
      (t[14] = l),
      (t[15] = u),
      (t[16] = d),
      (t[17] = b),
      (t[18] = p),
      (t[19] = g),
      (t[20] = T),
      (t[21] = h),
      (t[22] = x),
      (t[23] = _),
      (t[24] = v),
      (t[25] = O))
    : (O = t[25]);
  let k = O,
    A;
  t[26] === o
    ? (A = t[27])
    : ((A = (0, Q.jsx)(Xe, { entry: o, prefetch: !0 })),
      (t[26] = o),
      (t[27] = A));
  let j;
  t[28] !== o.node.origination_message_id ||
  t[29] !== o.node.origination_thread_id ||
  t[30] !== s ||
  t[31] !== b ||
  t[32] !== k
    ? ((j =
        s === `image` &&
        o.node.origination_thread_id &&
        o.node.origination_message_id
          ? (0, Q.jsx)(ct, {
              conversationId: o.node.origination_thread_id,
              messageId: o.node.origination_message_id,
              disabled: b,
              children: k,
            })
          : k()),
      (t[28] = o.node.origination_message_id),
      (t[29] = o.node.origination_thread_id),
      (t[30] = s),
      (t[31] = b),
      (t[32] = k),
      (t[33] = j))
    : (j = t[33]);
  let M;
  return (
    t[34] !== A || t[35] !== j
      ? ((M = (0, Q.jsxs)(Q.Fragment, { children: [A, j] })),
        (t[34] = A),
        (t[35] = j),
        (t[36] = M))
      : (M = t[36]),
    M
  );
}
var _t, Q;
function vt() {
  return (vt = e(() => {
    ((_t = W()),
      z(),
      _(),
      ze(),
      Qe(),
      Ce(),
      Y(),
      f(),
      s(),
      st(),
      ft(),
      ht(),
      (Q = R()));
  }))();
}
function yt(e) {
  let t = (0, xt.c)(35),
    {
      accountId: n,
      accessoryOwnerId: r,
      actions: i,
      children: a,
      contentFade: o,
      placement: s,
      controls: c,
      downloadDisabled: l,
      filePreviewKind: u,
      fileInfoSource: d,
      downloadControl: f,
      historyControlGroup: p,
      hideHeader: m,
      headerActions: h,
      onClose: g,
      onDownload: _,
      onShare: v,
      primaryAction: y,
      shareDisabled: b,
      status: x,
      supplementalActions: S,
      tabId: C,
      title: w,
      userId: T,
      versionHistory: E,
      versionHistoryEnabled: D,
    } = e,
    O = l !== void 0 && l,
    k = m !== void 0 && m,
    A = b !== void 0 && b,
    j = D !== void 0 && D,
    M;
  t[0] === u ? (M = t[1]) : ((M = Ie(u)), (t[0] = u), (t[1] = M));
  let N = `relative flex h-full min-h-0 flex-col ${M}`,
    P;
  t[2] !== i ||
  t[3] !== o ||
  t[4] !== c ||
  t[5] !== f ||
  t[6] !== O ||
  t[7] !== h ||
  t[8] !== k ||
  t[9] !== p ||
  t[10] !== g ||
  t[11] !== _ ||
  t[12] !== v ||
  t[13] !== s ||
  t[14] !== y ||
  t[15] !== A ||
  t[16] !== x ||
  t[17] !== S ||
  t[18] !== C ||
  t[19] !== w ||
  t[20] !== E ||
  t[21] !== j
    ? ((P =
        !k &&
        (0, $.jsx)(bt, {
          actions: i,
          contentFade: o,
          placement: s,
          controls: c,
          downloadControl: f,
          historyControlGroup: p,
          headerActions: h,
          status: x,
          downloadDisabled: O,
          onClose: g,
          onDownload: _,
          onShare: v,
          primaryAction: y,
          shareDisabled: A,
          supplementalActions: S,
          tabId: C,
          title: w,
          versionHistory: E,
          versionHistoryEnabled: j,
        })),
      (t[2] = i),
      (t[3] = o),
      (t[4] = c),
      (t[5] = f),
      (t[6] = O),
      (t[7] = h),
      (t[8] = k),
      (t[9] = p),
      (t[10] = g),
      (t[11] = _),
      (t[12] = v),
      (t[13] = s),
      (t[14] = y),
      (t[15] = A),
      (t[16] = x),
      (t[17] = S),
      (t[18] = C),
      (t[19] = w),
      (t[20] = E),
      (t[21] = j),
      (t[22] = P))
    : (P = t[22]);
  let F = s === `overlay`,
    I;
  t[23] !== r ||
  t[24] !== n ||
  t[25] !== a ||
  t[26] !== d ||
  t[27] !== F ||
  t[28] !== T ||
  t[29] !== E
    ? ((I = (0, $.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, $.jsx)(Re, {
          accountId: n,
          fileInfoSource: d,
          ownerId: r,
          panelClearsHeader: F,
          userId: T,
          versionHistory: E,
          children: a,
        }),
      })),
      (t[23] = r),
      (t[24] = n),
      (t[25] = a),
      (t[26] = d),
      (t[27] = F),
      (t[28] = T),
      (t[29] = E),
      (t[30] = I))
    : (I = t[30]);
  let L;
  return (
    t[31] !== N || t[32] !== P || t[33] !== I
      ? ((L = (0, $.jsxs)(`section`, { className: N, children: [P, I] })),
        (t[31] = N),
        (t[32] = P),
        (t[33] = I),
        (t[34] = L))
      : (L = t[34]),
    L
  );
}
function bt(e) {
  let t = (0, xt.c)(22),
    {
      actions: n,
      contentFade: r,
      placement: i,
      controls: a,
      downloadDisabled: o,
      downloadControl: s,
      historyControlGroup: c,
      headerActions: l,
      onClose: u,
      onDownload: d,
      onShare: f,
      primaryAction: p,
      shareDisabled: m,
      status: h,
      supplementalActions: g,
      tabId: _,
      title: v,
      versionHistory: y,
      versionHistoryEnabled: b,
    } = e,
    x = o !== void 0 && o,
    S = m !== void 0 && m,
    C = b !== void 0 && b,
    w = a ?? xe,
    T;
  t[0] !== w || t[1] !== g
    ? ((T =
        g == null
          ? w
          : {
              ...w,
              supplementalActions:
                w.supplementalActions == null
                  ? g
                  : (0, $.jsxs)($.Fragment, {
                      children: [w.supplementalActions, g],
                    }),
            }),
      (t[0] = w),
      (t[1] = g),
      (t[2] = T))
    : (T = t[2]);
  let E;
  return (
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== s ||
    t[6] !== x ||
    t[7] !== l ||
    t[8] !== c ||
    t[9] !== u ||
    t[10] !== d ||
    t[11] !== f ||
    t[12] !== i ||
    t[13] !== p ||
    t[14] !== S ||
    t[15] !== h ||
    t[16] !== T ||
    t[17] !== _ ||
    t[18] !== v ||
    t[19] !== y ||
    t[20] !== C
      ? ((E = (0, $.jsx)(He, {
          enabled: C,
          actions: n,
          contentFade: r,
          placement: i,
          historyControlGroup: c,
          downloadDisabled: x,
          headerActions: l,
          controls: T,
          onClose: u,
          downloadControl: s,
          onDownload: d,
          onShare: f,
          primaryAction: p,
          shareDisabled: S,
          status: h,
          tabId: _,
          title: v,
          versionHistory: y,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = s),
        (t[6] = x),
        (t[7] = l),
        (t[8] = c),
        (t[9] = u),
        (t[10] = d),
        (t[11] = f),
        (t[12] = i),
        (t[13] = p),
        (t[14] = S),
        (t[15] = h),
        (t[16] = T),
        (t[17] = _),
        (t[18] = v),
        (t[19] = y),
        (t[20] = C),
        (t[21] = E))
      : (E = t[21]),
    E
  );
}
var xt, $;
function St() {
  return (St = e(() => {
    ((xt = W()), Le(), ke(), Ve(), ($ = R()));
  }))();
}
export {
  vt as a,
  et as c,
  Y as d,
  gt as i,
  tt as l,
  bt as n,
  ht as o,
  St as r,
  pt as s,
  yt as t,
  $e as u,
};
//# sourceMappingURL=library-artifact-preview-chrome-e179db3a23d9.js.map
