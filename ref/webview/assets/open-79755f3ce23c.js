import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $k as r,
  BPt as i,
  Bpt as a,
  Bvt as o,
  D$ as s,
  GJt as c,
  Gvt as l,
  HSt as u,
  Hpt as d,
  KJt as f,
  L7t as p,
  LSt as m,
  Lun as h,
  ME as g,
  Nin as _,
  Oin as v,
  P$ as y,
  P7t as b,
  PE as x,
  QJt as ee,
  Qht as te,
  Qpt as ne,
  Rin as S,
  UPt as re,
  YPt as ie,
  ZJt as ae,
  ZRt as oe,
  Zht as se,
  _7t as C,
  _Q as ce,
  _T as w,
  cfn as le,
  dw as ue,
  eA as de,
  eln as T,
  f7t as E,
  gQ as fe,
  iMt as D,
  iT as pe,
  ikt as O,
  k7t as me,
  lkt as k,
  m7t as A,
  mT as he,
  mkt as j,
  sfn as M,
  uw as ge,
  vtt as _e,
  w3 as ve,
  y7t as N,
  zPt as ye,
} from "./app-shared-122c56612a72.js";
import {
  Aun as P,
  Awn as be,
  BEn as xe,
  Bat as Se,
  Bwn as Ce,
  Cun as we,
  DOt as Te,
  EOt as Ee,
  Eun as De,
  Fj as Oe,
  Gin as ke,
  Hd as Ae,
  Hun as je,
  Ian as Me,
  Ij as Ne,
  JY as F,
  Jd as Pe,
  KFn as Fe,
  Kkn as Ie,
  Lan as Le,
  Lkn as Re,
  Mun as ze,
  Mwn as Be,
  REn as Ve,
  Rwn as He,
  Sun as Ue,
  Tun as We,
  Ud as Ge,
  Vat as Ke,
  Vun as qe,
  Win as Je,
  Wxn as I,
  Xkn as Ye,
  Xwn as Xe,
  YY as Ze,
  avn as Qe,
  bKt as $e,
  fdn as et,
  gan as tt,
  hun as nt,
  iKt as rt,
  ivn as L,
  mDn as it,
  mun as at,
  ngn as ot,
  ort as st,
  pDn as ct,
  qFn as lt,
  qd as ut,
  rKt as dt,
  rrt as ft,
  tgn as pt,
  udn as mt,
  van as ht,
  xKt as gt,
  xun as _t,
  zat as vt,
  zkn as yt,
} from "./app-initial-69cd8dbddec5.js";
import { Ar as bt, jr as xt, kr as St } from "./app-primary-1a9a7a89414a.js";
async function Ct(e, t, n) {
  let r = new Map(),
    i = new Set(),
    a;
  do {
    n.throwIfAborted();
    let s = await o.safeGet(`/conversations/{conversation_id}/files`, {
      parameters: {
        path: { conversation_id: e },
        query: { limit: 200, cursor: a },
      },
      additionalHeaders: { "ChatGPT-Account-ID": t },
      expectedErrorStatuses: [401, 403, 404],
      signal: n,
    });
    n.throwIfAborted();
    for (let e of s.items) r.has(e.file_id) || r.set(e.file_id, e);
    if (((a = s.cursor ?? void 0), a == null || i.has(a))) break;
    i.add(a);
  } while (a != null);
  return [...r.values()];
}
var R;
function z() {
  return (z = e(() => {
    (E(),
      j(),
      l(),
      f(),
      (R = me(c, (e, { get: t }) => ({
        enabled: e.accountId === t(O) && e.userId === t(k),
        queryKey: [
          `conversation-files`,
          e.accountId,
          e.userId,
          e.serverConversationId,
        ],
        queryFn: ({ signal: t }) => Ct(e.serverConversationId, e.accountId, t),
        staleTime: 3e4,
        retry: !1,
      }))));
  }))();
}
function wt(e, t, n) {
  let r = new Set();
  for (let t of e)
    if (t.content.content_type === `gizmo_instructions_context`)
      for (let e of Ve(t.metadata)) e.fileId != null && r.add(e.fileId);
  let i = e.filter(
      (e) =>
        e.content.content_type !== `gizmo_instructions_context` &&
        e.author.role !== `system` &&
        e.author.role !== `developer` &&
        e.author.role !== `tool` &&
        e.recipient === `all` &&
        (!e.metadata?.is_visually_hidden_from_conversation ||
          !!e.metadata?.targeted_reply_label),
    ),
    a = new Set(i.map(u)),
    o = Ee(i),
    s = [...o.inputs, ...o.outputs],
    c = new Map(s.flatMap((e) => (e.fileId == null ? [] : [[e.fileId, e]]))),
    l = new Map();
  for (let e of t ?? []) {
    let t = c.get(e.file_id),
      i = e.origination_message_id != null && a.has(e.origination_message_id);
    ((!r.has(e.file_id) &&
      ((e.gizmo_id == null && e.is_project !== !0) ||
        e.origination_thread_id === n)) ||
      t != null ||
      i) &&
      l.set(e.file_id, {
        file: {
          downloadTarget:
            t?.downloadTarget?.type === `mounted-library`
              ? t.downloadTarget
              : Be(
                  {
                    file_id: e.file_id,
                    library_file_id: e.id,
                    mime_type: e.mime_type,
                  },
                  { fileName: e.file_name },
                ),
          fileId: e.file_id,
          key: e.file_id,
          kind: `file`,
          libraryFileId: e.id,
          messageId:
            t?.messageId ??
            (i || e.origination_thread_id === n
              ? (e.origination_message_id ?? ``)
              : ``),
          mimeType: e.mime_type ?? t?.mimeType ?? null,
          mountedLibraryFileId: t?.mountedLibraryFileId,
          sourceMimeType: t?.sourceMimeType,
          materializedMimeType: e.mime_type ?? t?.materializedMimeType,
          sourceUrl: t?.sourceUrl ?? e.cloud_doc_url,
          name: e.file_name,
          sandboxPath: t?.sandboxPath ?? null,
          sizeBytes: e.file_size_bytes ?? t?.sizeBytes ?? null,
        },
        gizmoId: e.gizmo_id,
        libraryArtifactType: e.library_artifact_type,
      });
  }
  for (let e of s) {
    let t = e.fileId ?? `${e.messageId}:${e.name}`;
    l.has(t) || l.set(t, { file: e });
  }
  return [...l.values()];
}
function B() {
  return (B = e(() => {
    (xe(), Ce(), Te());
  }))();
}
var Tt, V;
function H() {
  return (H = e(() => {
    ((Tt = t(h(), 1)),
      E(),
      I(),
      f(),
      B(),
      z(),
      (V = b(
        c,
        (e, { get: t }) => {
          let { data: n } = t(R, e),
            r = t(Ie, e.conversationId);
          return wt(
            r == null
              ? []
              : m({ mapping: r, current_node: t(yt, e.conversationId) }),
            n,
            e.serverConversationId,
          );
        },
        { isEqual: Tt.default },
      )));
  }))();
}
function Et(e, t, r) {
  let i = U(e, t, r);
  n(e, at, {
    ...i,
    action: nt.CHATGPT_FILE_LIBRARY_ACTION_SHOWN,
    entryPoint: we.CHATGPT_FILE_LIBRARY_ENTRY_POINT_CONVERSATION_MENU,
  });
  let a = null,
    o,
    s = e.watch((e) => {
      if (e.get(O) !== t.accountId || e.get(k) !== t.userId) return;
      let {
          dataUpdatedAt: s,
          error: c,
          errorUpdatedAt: l,
          fetchStatus: u,
          status: d,
        } = e.get(R, t),
        f = e.get(V, t),
        p = { ...i, loadType: ze.CHATGPT_FILE_LIBRARY_LOAD_TYPE_REFRESH };
      if (u === `fetching` && a == null)
        ((a = {
          operationId: crypto.randomUUID(),
          dataUpdatedAt: s,
          errorUpdatedAt: l,
        }),
          n(e, P, {
            ...p,
            operationId: a.operationId,
            trigger: St(
              e.queryClient.getQueryCache().find({
                queryKey: e.query.getOptions(R, t).queryKey,
                exact: !0,
              }),
            ),
          }));
      else if (u === `idle` && a != null) {
        let t = a.operationId;
        (d === `success` && s > a.dataUpdatedAt
          ? n(e, P, {
              ...p,
              operationId: t,
              success: !0,
              itemCount: D(f.length),
            })
          : d === `error` &&
            l > a.errorUpdatedAt &&
            n(e, P, {
              ...p,
              operationId: t,
              success: !1,
              itemCount: D(f.length),
              errorType: `request_failed`,
              error: vt(c),
            }),
          (a = null));
      }
      let m = JSON.stringify(
        f.map(({ file: e }) => e.libraryFileId ?? e.fileId ?? e.messageId),
      );
      (f.length > 0 || (d === `success` && u === `idle`)) &&
        m !== o &&
        ((o = m),
        n(e, je, {
          sessionId: r,
          libraryVariant: i.libraryVariant,
          productExperience: i.productExperience,
          visibleItemCount: D(f.length),
          emptyReason:
            f.length === 0
              ? Ue.CHATGPT_FILE_LIBRARY_EMPTY_REASON_NO_LIBRARY_FILES
              : void 0,
        }));
    });
  return () => {
    (s(),
      e.get(O) === t.accountId &&
        e.get(k) === t.userId &&
        n(e, at, { ...i, action: nt.CHATGPT_FILE_LIBRARY_ACTION_DISMISSED }));
  };
}
function Dt(e, t, r, { file: i }) {
  if (
    i.fileId == null ||
    (i.libraryFileId == null &&
      !i.fileId.startsWith(`file-`) &&
      !i.fileId.startsWith(`file_`))
  )
    return;
  let a = i.mimeType,
    o = `other`;
  (a?.startsWith(`image/`)
    ? (o = `image`)
    : a?.startsWith(`video/`)
      ? (o = `video`)
      : a?.startsWith(`audio/`)
        ? (o = `audio`)
        : a === `application/pdf`
          ? (o = `pdf`)
          : a?.startsWith(`text/`) && (o = `text`),
    n(e, We, {
      ...U(e, t, r),
      interactionType: De.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_OPENED,
      libraryFileIds: i.libraryFileId == null ? void 0 : [i.libraryFileId],
      fileCategory: o,
    }));
}
function Ot(e, t, r, { file: i }) {
  if (e.get(O) !== t.accountId || e.get(k) !== t.userId) return;
  let a =
    i.downloadTarget?.type === `mounted-library`
      ? i.downloadTarget.mountedLibraryFileId
      : i.libraryFileId;
  if (a == null) return;
  let o = JSON.stringify({ libraryFileIds: [a] }).length <= 2e3 ? [a] : [],
    s = qe.CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW;
  (n(e, _t, {
    artifactIds: o,
    itemCount: D(1),
    libraryOrigin: s,
    conversationId: t.serverConversationId,
  }),
    n(e, We, {
      ...U(e, t, r),
      libraryOrigin: s,
      interactionType: De.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DOWNLOAD,
      libraryFileIds: o.length > 0 ? o : void 0,
      provider: Se(a),
      selectedCount: D(1),
    }));
}
function U(e, t, n) {
  let r = e.get(Re, t.conversationId);
  return {
    conversationId: t.serverConversationId,
    libraryOrigin: qe.CHATGPT_FILE_LIBRARY_ORIGIN_CONVERSATION_MENU,
    libraryVariant: mt.CHATGPT_FILE_LIBRARY_VARIANT_CONVERSATION_FILES,
    productExperience: r === `tpp` || r === `flora` ? `work` : `chat`,
    sessionId: n,
  };
}
function kt() {
  return (kt = e(() => {
    (ne(), et(), j(), I(), Ke(), bt(), oe(), z(), H());
  }))();
}
function At(e) {
  let t = (0, jt.c)(31),
    { conversationKey: n, onOpenFile: r } = e,
    i = A(c),
    a = S(),
    o = C(L, n.conversationId),
    s = C(V, n),
    { isPending: l, isError: u, isFetching: d, refetch: f } = C(R, n),
    p;
  t[0] === l
    ? (p = t[1])
    : ((p = l
        ? (0, W.jsxs)(`div`, {
            className: `px-4 py-4 text-sm text-codex-description select-none`,
            role: `status`,
            children: [
              (0, W.jsx)(`span`, {
                className: `sr-only`,
                children: (0, W.jsx)(_, {
                  id: `chatgptConversations.files.loading`,
                  defaultMessage: `Loading files…`,
                  description: `Screen reader status while the Files in chat panel loads files referenced in the current conversation`,
                }),
              }),
              (0, W.jsx)(Fe, { lines: 3 }),
            ],
          })
        : null),
      (t[0] = l),
      (t[1] = p));
  let m;
  t[2] !== n || t[3] !== u || t[4] !== d || t[5] !== f || t[6] !== i
    ? ((m = u
        ? (0, W.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3 px-4 py-4 text-sm text-codex-description select-none`,
            role: `alert`,
            children: [
              (0, W.jsx)(`span`, {
                children: (0, W.jsx)(_, {
                  id: `chatgptConversations.files.loadError`,
                  defaultMessage: `Couldn’t load files`,
                  description: `Error message in the Files in chat panel when the conversation file list fails to load; a nearby button retries the request`,
                }),
              }),
              (0, W.jsx)(g, {
                color: `secondary`,
                loading: d,
                size: `compact`,
                onClick: () =>
                  void xt(i.queryClient, i.query.getOptions(R, n).queryKey, f),
                children: (0, W.jsx)(_, {
                  id: `chatgptConversations.files.retry`,
                  defaultMessage: `Try again`,
                  description: `Compact button that retries a failed file-list request in the Files in chat panel`,
                }),
              }),
            ],
          })
        : null),
      (t[2] = n),
      (t[3] = u),
      (t[4] = d),
      (t[5] = f),
      (t[6] = i),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== s.length || t[9] !== u || t[10] !== l
    ? ((h =
        s.length === 0 && !l && !u
          ? (0, W.jsx)(`div`, {
              className: `px-4 py-4 text-sm text-codex-description select-none`,
              children: (0, W.jsx)(_, {
                id: `chatgptConversations.files.empty`,
                defaultMessage: `No files referenced yet`,
                description: `Empty state in the Files in chat panel after the current conversation’s file list loads successfully with no visible references`,
              }),
            })
          : null),
      (t[8] = s.length),
      (t[9] = u),
      (t[10] = l),
      (t[11] = h))
    : (h = t[11]);
  let v;
  t[12] === a
    ? (v = t[13])
    : ((v = a.formatMessage({
        id: `chatgptConversations.files.listLabel`,
        defaultMessage: `Files in chat`,
        description: `Accessible label of the list of files referenced in the current ChatGPT conversation`,
      })),
      (t[12] = a),
      (t[13] = v));
  let y;
  if (t[14] !== s || t[15] !== a || t[16] !== o || t[17] !== r) {
    let e;
    (t[19] !== a || t[20] !== o || t[21] !== r
      ? ((e = (e) =>
          (0, W.jsx)(
            F.SourceDetails,
            {
              label: e.file.name,
              meta:
                fe(e.file.name) ??
                a.formatMessage(
                  he(
                    w({
                      fileName: e.file.name,
                      mimeType: e.file.mimeType ?? void 0,
                    }).category,
                  ),
                ),
              icon: (0, W.jsx)(ge, {
                fileName: e.file.name,
                mimeType:
                  e.file.materializedMimeType ?? e.file.mimeType ?? void 0,
                mountedLibraryFileId:
                  e.file.mountedLibraryFileId ?? e.file.libraryFileId,
                sourceMimeType: e.file.sourceMimeType ?? void 0,
                sourceUrl: e.file.sourceUrl ?? void 0,
                libraryArtifactType: e.libraryArtifactType,
                size: 16,
              }),
              onOpen: o ? void 0 : () => r(e),
            },
            e.file.key,
          )),
        (t[19] = a),
        (t[20] = o),
        (t[21] = r),
        (t[22] = e))
      : (e = t[22]),
      (y = s.map(e)),
      (t[14] = s),
      (t[15] = a),
      (t[16] = o),
      (t[17] = r),
      (t[18] = y));
  } else y = t[18];
  let b;
  t[23] !== v || t[24] !== y
    ? ((b = (0, W.jsx)(F.SourcesSidePanelList, { label: v, children: y })),
      (t[23] = v),
      (t[24] = y),
      (t[25] = b))
    : (b = t[25]);
  let x;
  return (
    t[26] !== p || t[27] !== m || t[28] !== h || t[29] !== b
      ? ((x = (0, W.jsxs)(F.SourcesSidePanel, { children: [p, m, h, b] })),
        (t[26] = p),
        (t[27] = m),
        (t[28] = h),
        (t[29] = b),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
var jt, W;
function Mt() {
  return (Mt = e(() => {
    ((jt = M()),
      pe(),
      E(),
      v(),
      Qe(),
      x(),
      lt(),
      ce(),
      ue(),
      bt(),
      f(),
      Ze(),
      z(),
      H(),
      (W = T()));
  }))();
}
function Nt(e) {
  let t = (0, K.c)(5),
    n = N(O),
    r = N(k);
  if (!e.isActive || e.accountId !== n || e.userId !== r) {
    let n;
    return (
      t[0] === e.renderSlots
        ? (n = t[1])
        : ((n = e.renderSlots({ headerRows: [], content: null })),
          (t[0] = e.renderSlots),
          (t[1] = n)),
      n
    );
  }
  let i = `${n}:${r}:${e.conversationId}`,
    a;
  return (
    t[2] !== e || t[3] !== i
      ? ((a = (0, J.jsx)(Pt, { ...e }, i)), (t[2] = e), (t[3] = i), (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Pt(e) {
  let t = (0, K.c)(35),
    {
      accountId: n,
      userId: r,
      conversationId: i,
      serverConversationId: o,
      onClose: c,
      onOpenMessage: l,
      renderSlots: u,
    } = e,
    d = A(s),
    f = S(),
    p;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== r
    ? ((p = {
        accountId: n,
        userId: r,
        conversationId: i,
        serverConversationId: o,
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = r),
      (t[4] = p))
    : (p = t[4]);
  let m = p,
    [h] = (0, q.useState)(Ft),
    g,
    _;
  (t[5] !== n ||
  t[6] !== i ||
  t[7] !== d ||
  t[8] !== o ||
  t[9] !== h ||
  t[10] !== r
    ? ((g = () =>
        Et(
          d,
          {
            accountId: n,
            userId: r,
            conversationId: i,
            serverConversationId: o,
          },
          h,
        )),
      (_ = [d, n, r, i, o, h]),
      (t[5] = n),
      (t[6] = i),
      (t[7] = d),
      (t[8] = o),
      (t[9] = h),
      (t[10] = r),
      (t[11] = g),
      (t[12] = _))
    : ((g = t[11]), (_ = t[12])),
    (0, q.useEffect)(g, _));
  let v;
  if (
    t[13] !== i ||
    t[14] !== f ||
    t[15] !== m ||
    t[16] !== c ||
    t[17] !== l ||
    t[18] !== u ||
    t[19] !== d ||
    t[20] !== o ||
    t[21] !== h
  ) {
    let e;
    t[23] !== i ||
    t[24] !== f ||
    t[25] !== m ||
    t[26] !== c ||
    t[27] !== l ||
    t[28] !== d ||
    t[29] !== o ||
    t[30] !== h
      ? ((e = (e) => {
          if (G(d, m)) return;
          let { file: t } = e,
            n = t.downloadTarget;
          if (
            n == null ||
            (n.type === `file-id` &&
              t.libraryFileId == null &&
              !n.fileId.startsWith(`file-`) &&
              !n.fileId.startsWith(`file_`))
          ) {
            t.messageId && (c(), st(d, d.get(gt).chat), l(t.messageId));
            return;
          }
          (Dt(d, m, h, e),
            c(),
            Ge(d, {
              connectedFileIntent: `open`,
              conversationId: a(o),
              fileName:
                n.type === `mounted-library` ? He(t.name, n.mimeType) : t.name,
              gizmoId: e.gizmoId ?? d.get(Ye, i),
              target: n,
              isAccessBlocked: (e) => G(e, m),
              headerActions: (0, J.jsx)(It, {
                conversationKey: m,
                item: e,
                sessionId: h,
              }),
              tabKey: t.key,
              browserPreview: !0,
              onDownload: (t) => Lt(d, m, e, h, t),
            }).catch(() => {
              G(d, m) ||
                d.get(ie).danger(
                  f.formatMessage({
                    id: `chatgptConversations.files.openError`,
                    defaultMessage: `Couldn’t open file`,
                    description: `Error toast after selecting a file in the Files in chat panel when its preview or download fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `chatgptConversations.files.openError`,
                    },
                  },
                );
            }));
        }),
        (t[23] = i),
        (t[24] = f),
        (t[25] = m),
        (t[26] = c),
        (t[27] = l),
        (t[28] = d),
        (t[29] = o),
        (t[30] = h),
        (t[31] = e))
      : (e = t[31]);
    let n;
    (t[32] !== m || t[33] !== e
      ? ((n = (0, J.jsx)(At, { conversationKey: m, onOpenFile: e })),
        (t[32] = m),
        (t[33] = e),
        (t[34] = n))
      : (n = t[34]),
      (v = u({ headerRows: [], content: n })),
      (t[13] = i),
      (t[14] = f),
      (t[15] = m),
      (t[16] = c),
      (t[17] = l),
      (t[18] = u),
      (t[19] = d),
      (t[20] = o),
      (t[21] = h),
      (t[22] = v));
  } else v = t[22];
  return v;
}
function Ft() {
  return crypto.randomUUID();
}
function It(e) {
  let t = (0, K.c)(19),
    { conversationKey: n, item: r, sessionId: i } = e,
    a = A(s),
    o = S(),
    c = C(L, n.conversationId),
    l;
  t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i
    ? ((l = () => Lt(a, n, r, i)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = i),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== n || t[6] !== o || t[7] !== a
    ? ((u = () => {
        G(a, n) ||
          a.get(ie).danger(
            o.formatMessage({
              id: `chatgptConversations.files.downloadError`,
              defaultMessage: `Couldn’t download file`,
              description: `Error toast after the user selects Download in a file preview opened from Files in chat and the download fails`,
            }),
            {
              errorAnalytics: {
                toastId: `chatgptConversations.files.downloadError`,
              },
            },
          );
      }),
      (t[5] = n),
      (t[6] = o),
      (t[7] = a),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] !== l || t[10] !== u
    ? ((d = { mutationFn: l, onError: u }),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let { mutate: f, isPending: p } = ee(d),
    m;
  t[12] === f ? (m = t[13]) : ((m = () => f()), (t[12] = f), (t[13] = m));
  let h;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, J.jsx)(_, {
        id: `chatgptConversations.files.download`,
        defaultMessage: `Download`,
        description: `Button in a preview opened from Files in chat that downloads the original file to the user's device`,
      })),
      (t[14] = h))
    : (h = t[14]);
  let v;
  return (
    t[15] !== c || t[16] !== p || t[17] !== m
      ? ((v = (0, J.jsx)(g, {
          color: `secondary`,
          disabled: c,
          size: `toolbar`,
          loading: p,
          onClick: m,
          children: h,
        })),
        (t[15] = c),
        (t[16] = p),
        (t[17] = m),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
async function Lt(e, t, n, i, o) {
  if (n.file.downloadTarget == null) return;
  let s = new AbortController(),
    c = e.watch((e) => (G(e, t) && s.abort(), () => s.abort()));
  try {
    if ((s.signal.throwIfAborted(), o == null))
      await be({
        conversationId: a(t.serverConversationId),
        fileName: n.file.name,
        gizmoId: n.gizmoId ?? e.get(Ye, t.conversationId),
        signal: s.signal,
        target: ut(e, t.conversationId, n.file.downloadTarget),
      });
    else {
      let e = await r.workspaceFiles.read({
        hostId: o.hostId,
        path: o.path,
        representation: `blob`,
      });
      (s.signal.throwIfAborted(),
        Xe(
          new Blob([`blob` in e ? te(e.blob) : e.text]),
          o.fileName ?? n.file.name,
        ));
    }
    s.signal.aborted || Ot(e, t, i, n);
  } catch (e) {
    if (!s.signal.aborted) throw e;
  } finally {
    c();
  }
}
function G(e, t) {
  return (
    e.get(O) !== t.accountId ||
    e.get(k) !== t.userId ||
    e.get(L, t.conversationId)
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = M()),
      ae(),
      E(),
      (q = le()),
      v(),
      j(),
      Ce(),
      d(),
      I(),
      Qe(),
      Pe(),
      Ae(),
      x(),
      re(),
      de(),
      y(),
      ft(),
      $e(),
      se(),
      kt(),
      Mt(),
      (J = T()));
  }))();
}
function Rt(e) {
  let t = (0, X.c)(8),
    {
      title: n,
      accountId: r,
      userId: i,
      conversationId: a,
      serverConversationId: o,
    } = e,
    s = N(O),
    c = N(k),
    l;
  t[0] !== r || t[1] !== a || t[2] !== o || t[3] !== i
    ? ((l = {
        accountId: r,
        userId: i,
        conversationId: a,
        serverConversationId: o,
      }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o),
      (t[3] = i),
      (t[4] = l))
    : (l = t[4]);
  let u = C(Vt, l);
  if (r !== s || i !== c || u == null) return null;
  let d;
  return (
    t[5] !== u || t[6] !== n
      ? ((d = (0, Z.jsx)(zt, { title: n, ...u })),
        (t[5] = u),
        (t[6] = n),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function zt(e) {
  let t = (0, X.c)(10),
    { title: n, files: r, hasCompleteCount: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(ve, {})), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== r.length || t[2] !== i
    ? ((o = i
        ? (0, Z.jsx)(_, {
            id: `tabThumbnail.conversationFiles.count`,
            defaultMessage: `{count, plural, =0 {No files referenced yet} one {# file} other {# files}}`,
            description: `Number of files in a Files in chat tab preview with a complete cached file list`,
            values: { count: r.length },
          })
        : null),
      (t[1] = r.length),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s = r.slice(0, 4).map(Bt)), (t[4] = r), (t[5] = s));
  let c;
  return (
    t[6] !== o || t[7] !== s || t[8] !== n
      ? ((c = (0, Z.jsx)(Oe, { icon: a, title: n, subtitle: o, sections: s })),
        (t[6] = o),
        (t[7] = s),
        (t[8] = n),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Bt(e) {
  let { file: t, libraryArtifactType: n } = e;
  return {
    kind: `block`,
    content: (0, Z.jsxs)(`div`, {
      className: `flex min-w-0 items-center gap-1.5 text-sm leading-5`,
      children: [
        (0, Z.jsx)(ge, {
          fileName: t.name,
          mimeType: t.mimeType ?? void 0,
          libraryArtifactType: n,
          size: 16,
        }),
        (0, Z.jsx)(`span`, {
          className: `min-w-0 flex-1 truncate`,
          children: t.name,
        }),
        (0, Z.jsx)(`span`, {
          className: `shrink-0 text-xs text-codex-description`,
          children:
            fe(t.name) ??
            (0, Z.jsx)(_, {
              ...he(
                w({ fileName: t.name, mimeType: t.mimeType ?? void 0 })
                  .category,
              ),
            }),
        }),
      ],
    }),
  };
}
var X, Z, Vt;
function Ht() {
  return (Ht = e(() => {
    ((X = M()),
      pe(),
      E(),
      v(),
      Ne(),
      rt(),
      j(),
      ot(),
      it(),
      _e(),
      ce(),
      ue(),
      B(),
      z(),
      (Z = T()),
      (Vt = p(dt, (e, { scope: t }) => {
        if (t.get(O) !== e.accountId || t.get(k) !== e.userId) return null;
        let n = t.get(pt, e.conversationId),
          r = t.query.getData(R, e);
        return {
          files: wt(n ?? [], r, e.serverConversationId),
          hasCompleteCount:
            r != null &&
            n != null &&
            t.get(ct, e.conversationId)?.complete !== !1,
        };
      })));
  }))();
}
function Ut(e, t) {
  let n = e.get(O),
    r = e.get(k);
  n != null &&
    r != null &&
    ht(e, Wt, {
      revealAndFocus: !0,
      id: $,
      kind: $,
      icon: (0, Q.jsx)(ve, {}),
      props: { ...t, accountId: n, userId: r },
      target: Je(e, $) ?? `right`,
      title: e.get(i).formatMessage({
        id: `chatgptConversations.files.title`,
        defaultMessage: `Files in chat`,
        description: `Title of the side panel listing files referenced in the current ChatGPT conversation, opened from the header overflow menu`,
      }),
    });
}
var Q, $, Wt;
function Gt() {
  return (Gt = e(() => {
    (tt(),
      Me(),
      j(),
      _e(),
      ye(),
      ke(),
      Y(),
      Ht(),
      (Q = T()),
      ($ = `chatgpt-conversation-files`),
      (Wt = Le($, Nt, {
        getId: () => $,
        isAvailable: (e) => e.value.routeKind === `chatgpt-thread`,
        open: Ut,
        showInNewTabLauncher: !1,
        renderThumbnail: (e, t) => (0, Q.jsx)(Rt, { ...e, title: t.title }),
      })));
  }))();
}
Gt();
export { Ut as openConversationFiles };
//# sourceMappingURL=open-79755f3ce23c.js.map
