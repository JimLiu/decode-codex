import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $b as r,
  B7t as i,
  B9t as a,
  BPt as o,
  Bvt as s,
  D$ as c,
  Ev as l,
  FE as u,
  GJt as d,
  Gjt as f,
  Gvt as p,
  IE as m,
  J7t as h,
  KJt as g,
  LE as _,
  Lun as v,
  ME as y,
  Nin as b,
  Oin as x,
  P$ as S,
  P7t as C,
  PE as w,
  QT as T,
  Qcn as E,
  RE as D,
  Rin as O,
  TE as k,
  Tmt as A,
  UPt as j,
  W7t as M,
  W9t as N,
  Wjt as ee,
  XT as P,
  Y4 as F,
  Y5t as I,
  YPt as L,
  ZRt as R,
  _7t as z,
  cfn as B,
  cnt as V,
  dYt as H,
  eln as U,
  ex as W,
  f7t as G,
  g7t as te,
  i7t as K,
  ikt as q,
  jjt as ne,
  kjt as J,
  lkt as re,
  lnt as ie,
  m7t as ae,
  mkt as Y,
  nzt as oe,
  o9t as se,
  sfn as ce,
  u9t as le,
  uYt as ue,
  vtt as de,
  wE as X,
  wmt as fe,
  y7t as pe,
  zPt as me,
} from "./app-shared-122c56612a72.js";
import {
  Akn as he,
  D0 as ge,
  E0 as _e,
  Em as Z,
  Fh as ve,
  Ih as ye,
  Kf as be,
  Om as xe,
  SFn as Se,
  V7t as Ce,
  VAt as we,
  WAt as Te,
  Wxn as Ee,
  _Ln as De,
  ah as Oe,
  bFn as ke,
  ban as Ae,
  ch as je,
  dI as Me,
  ddn as Ne,
  dst as Pe,
  fI as Fe,
  fdn as Ie,
  gan as Le,
  hI as Re,
  hst as ze,
  iAn as Be,
  if as Ve,
  ih as He,
  j7t as Ue,
  km as We,
  oh as Ge,
  p8t as Ke,
  qf as qe,
  t8t as Je,
  tf as Ye,
  uAn as Xe,
  vLn as Ze,
} from "./app-initial-69cd8dbddec5.js";
import {
  $i as Qe,
  _c as $e,
  aa as et,
  da as tt,
  ea as nt,
  fa as rt,
  ia as it,
  ma as at,
  na as ot,
  oa as st,
  ra as ct,
  sa as lt,
  ta as ut,
  ua as dt,
  vc as ft,
  yc as pt,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as mt,
  d as ht,
  l as gt,
  n as _t,
  r as vt,
  s as yt,
  u as bt,
} from "./panel-state-1e9acefa7a03.js";
import { n as xt, t as St } from "./version-history-mutation-50182d8212b2.js";
import { n as Ct, t as wt } from "./library-file-metadata-f1f8e248f32e.js";
import { n as Tt, t as Et } from "./menu-items-e6f6a863c5c9.js";
import {
  i as Dt,
  r as Ot,
} from "./writing-block-markdown-editor-1e3393b3a69b.js";
import { n as kt, t as At } from "./editable-writing-block-ddbe880393a5.js";
import {
  n as jt,
  t as Mt,
} from "./writing-block-app-capabilities-9cc11163cc68.js";
import {
  i as Nt,
  n as Pt,
  t as Ft,
} from "./writing-block-surface-e355e6d61607.js";
import { n as It, t as Lt } from "./summary-77a8ff76a235.js";
import {
  n as Rt,
  r as zt,
  t as Bt,
} from "./library-multiplayer-access-7e10a82924f1.js";
import { n as Vt, t as Ht } from "./document-card-483afa786869.js";
import {
  a as Ut,
  i as Wt,
  r as Gt,
  t as Kt,
} from "./library-artifact-preview-chrome-e179db3a23d9.js";
import { n as qt, t as Jt } from "./pending-edits-dialog-2ad96c1d494d.js";
import { i as Yt, n as Xt } from "./entry-15b8c8d2728b.js";
import {
  a as Zt,
  i as Qt,
  n as $t,
  o as en,
  r as tn,
  t as nn,
} from "./preview-9053c5a8dce8.js";
function rn(e) {
  let t = (0, an.c)(94),
    {
      children: n,
      document: i,
      frameProps: a,
      hideHeader: o,
      onFlush: s,
      versionHistory: l,
    } = e,
    u = ae(c),
    d = O(),
    f = pe(q),
    p = pe(re),
    m = pe(ze),
    [h, g] = (0, on.useState)(!1),
    { libraryFileId: v } = i,
    y;
  t[0] !== i.editorKey || t[1] !== v
    ? ((y = v == null ? yt(i.editorKey) : gt(v)),
      (t[0] = i.editorKey),
      (t[1] = v),
      (t[2] = y))
    : (y = t[2]);
  let b = y,
    x = z(vt, b),
    S = l ?? x,
    C;
  t[3] !== f || t[4] !== v || t[5] !== p
    ? ((C = [`library-api`, f, p, `file`, v]),
      (t[3] = f),
      (t[4] = v),
      (t[5] = p),
      (t[6] = C))
    : (C = t[6]);
  let w;
  t[7] !== f || t[8] !== v
    ? ((w =
        f != null && v != null
          ? (e) => {
              let { signal: t } = e;
              return wt(v, f, t);
            }
          : le),
      (t[7] = f),
      (t[8] = v),
      (t[9] = w))
    : (w = t[9]);
  let T;
  t[10] !== C || t[11] !== w
    ? ((T = { queryKey: C, queryFn: w, staleTime: ee.ONE_MINUTE, retry: !1 }),
      (t[10] = C),
      (t[11] = w),
      (t[12] = T))
    : (T = t[12]);
  let { data: E } = H(T),
    D,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    R,
    B,
    V,
    U,
    W,
    G,
    te,
    K;
  if (
    t[13] !== f ||
    t[14] !== E ||
    t[15] !== i.editorKey ||
    t[16] !== i.serverConversationId ||
    t[17] !== i.title ||
    t[18] !== a.actions ||
    t[19] !== a.headerActions ||
    t[20] !== a.style ||
    t[21] !== a.viewerCopyMenuItem ||
    t[22] !== a.viewerDownloadControl ||
    t[23] !== a.viewerEditingControls ||
    t[24] !== a.viewerMenuItems ||
    t[25] !== a.viewerTitleControl ||
    t[26] !== a.viewerVersionHistoryMenuItem ||
    t[27] !== o ||
    t[28] !== d ||
    t[29] !== v ||
    t[30] !== s ||
    t[31] !== b ||
    t[32] !== u ||
    t[33] !== m ||
    t[34] !== p
  ) {
    let e;
    E != null && (e = `kind` in E ? { node: E } : Ce(E));
    let n;
    (t[52] !== i.title || t[53] !== d
      ? ((n =
          i.title ??
          d.formatMessage({
            id: `codex.writingBlock.documentTabTitle`,
            defaultMessage: `Document`,
            description: `Title of a document writing block tab when the document has no title.`,
          })),
        (t[52] = i.title),
        (t[53] = d),
        (t[54] = n))
      : (n = t[54]),
      (K = n));
    let c;
    t[55] !== i.serverConversationId || t[56] !== v || t[57] !== K
      ? ((c =
          v == null
            ? void 0
            : {
                conversationId: i.serverConversationId,
                identity: { type: `library`, libraryFileId: v },
                mimeType: `text/markdown`,
                name: K,
              }),
        (t[55] = i.serverConversationId),
        (t[56] = v),
        (t[57] = K),
        (t[58] = c))
      : (c = t[58]);
    let l = c;
    ((R = `h-full min-h-0`),
      (B = a.style),
      (D = Kt),
      (V = f),
      (U = b),
      (W =
        a.viewerTitleControl ??
        (e == null
          ? (0, sn.jsx)(r, {
              icon: (0, sn.jsx)(_, { asset: ie }),
              title: K,
              children: (0, sn.jsxs)(Et, {
                fileInfoSource: l,
                libraryFileId: v,
                versionHistoryAction: a.viewerVersionHistoryMenuItem,
                children: [a.viewerMenuItems, a.viewerCopyMenuItem],
              }),
            })
          : (0, sn.jsxs)(Wt, {
              entry: e,
              versionHistoryAction: a.viewerVersionHistoryMenuItem,
              children: [a.viewerMenuItems, a.viewerCopyMenuItem],
            }))),
      (G = !0),
      t[59] === a.viewerEditingControls
        ? (te = t[60])
        : ((te = { ...xe, editingControls: a.viewerEditingControls }),
          (t[59] = a.viewerEditingControls),
          (t[60] = te)),
      t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = Z(`text-document`)), (t[61] = k))
        : (k = t[61]),
      (A = a.viewerDownloadControl),
      (j = l),
      (M = a.headerActions),
      (N = a.headerActions == null ? a.actions : void 0),
      (P = o),
      t[62] !== i.editorKey || t[63] !== u
        ? ((F = Ae.singleTab ? () => Qe(u, i.editorKey) : void 0),
          (t[62] = i.editorKey),
          (t[63] = u),
          (t[64] = F))
        : (F = t[64]),
      (I =
        a.headerActions == null && m && f != null && e != null && ve(e)
          ? () => {
              (g(!0),
                Promise.resolve(s?.())
                  .then(() => {
                    if (u.get(q) === f && u.get(re) === p)
                      return je(u, { accountId: f, entry: e });
                  })
                  .catch(() => {
                    u.get(L).danger(
                      d.formatMessage({
                        id: `codex.writingBlock.share.failed`,
                        defaultMessage: `Couldn’t save this document for sharing. Try again`,
                        description: `Error when pending writing-block edits cannot be saved before opening sharing; local edits are preserved`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `codex.writingBlock.share.failed`,
                        },
                      },
                    );
                  })
                  .finally(() => g(!1)));
            }
          : void 0),
      (t[13] = f),
      (t[14] = E),
      (t[15] = i.editorKey),
      (t[16] = i.serverConversationId),
      (t[17] = i.title),
      (t[18] = a.actions),
      (t[19] = a.headerActions),
      (t[20] = a.style),
      (t[21] = a.viewerCopyMenuItem),
      (t[22] = a.viewerDownloadControl),
      (t[23] = a.viewerEditingControls),
      (t[24] = a.viewerMenuItems),
      (t[25] = a.viewerTitleControl),
      (t[26] = a.viewerVersionHistoryMenuItem),
      (t[27] = o),
      (t[28] = d),
      (t[29] = v),
      (t[30] = s),
      (t[31] = b),
      (t[32] = u),
      (t[33] = m),
      (t[34] = p),
      (t[35] = D),
      (t[36] = k),
      (t[37] = A),
      (t[38] = j),
      (t[39] = M),
      (t[40] = N),
      (t[41] = P),
      (t[42] = F),
      (t[43] = I),
      (t[44] = R),
      (t[45] = B),
      (t[46] = V),
      (t[47] = U),
      (t[48] = W),
      (t[49] = G),
      (t[50] = te),
      (t[51] = K));
  } else
    ((D = t[35]),
      (k = t[36]),
      (A = t[37]),
      (j = t[38]),
      (M = t[39]),
      (N = t[40]),
      (P = t[41]),
      (F = t[42]),
      (I = t[43]),
      (R = t[44]),
      (B = t[45]),
      (V = t[46]),
      (U = t[47]),
      (W = t[48]),
      (G = t[49]),
      (te = t[50]),
      (K = t[51]));
  let ne;
  t[65] === i.editorKey
    ? (ne = t[66])
    : ((ne = Ae.singleTab ? ot(i.editorKey) : void 0),
      (t[65] = i.editorKey),
      (t[66] = ne));
  let J = S ?? void 0,
    Y;
  t[67] !== D ||
  t[68] !== n ||
  t[69] !== a.status ||
  t[70] !== a.viewerPrimaryAction ||
  t[71] !== h ||
  t[72] !== k ||
  t[73] !== A ||
  t[74] !== j ||
  t[75] !== M ||
  t[76] !== N ||
  t[77] !== P ||
  t[78] !== F ||
  t[79] !== I ||
  t[80] !== ne ||
  t[81] !== J ||
  t[82] !== V ||
  t[83] !== U ||
  t[84] !== W ||
  t[85] !== G ||
  t[86] !== te ||
  t[87] !== K ||
  t[88] !== p
    ? ((Y = (0, sn.jsx)(D, {
        accountId: V,
        accessoryOwnerId: U,
        actions: W,
        contentFade: G,
        controls: te,
        placement: k,
        downloadControl: A,
        fileInfoSource: j,
        headerActions: M,
        historyControlGroup: N,
        hideHeader: P,
        onClose: F,
        onShare: I,
        primaryAction: a.viewerPrimaryAction,
        shareDisabled: h,
        status: a.status,
        tabId: ne,
        title: K,
        userId: p,
        versionHistory: J,
        children: n,
      })),
      (t[67] = D),
      (t[68] = n),
      (t[69] = a.status),
      (t[70] = a.viewerPrimaryAction),
      (t[71] = h),
      (t[72] = k),
      (t[73] = A),
      (t[74] = j),
      (t[75] = M),
      (t[76] = N),
      (t[77] = P),
      (t[78] = F),
      (t[79] = I),
      (t[80] = ne),
      (t[81] = J),
      (t[82] = V),
      (t[83] = U),
      (t[84] = W),
      (t[85] = G),
      (t[86] = te),
      (t[87] = K),
      (t[88] = p),
      (t[89] = Y))
    : (Y = t[89]);
  let oe;
  return (
    t[90] !== R || t[91] !== B || t[92] !== Y
      ? ((oe = (0, sn.jsx)(`div`, { className: R, style: B, children: Y })),
        (t[90] = R),
        (t[91] = B),
        (t[92] = Y),
        (t[93] = oe))
      : (oe = t[93]),
    oe
  );
}
var an, on, sn;
function cn() {
  return (cn = e(() => {
    ((an = ce()),
      V(),
      se(),
      ue(),
      G(),
      (on = B()),
      x(),
      Le(),
      We(),
      Y(),
      Tt(),
      bt(),
      D(),
      j(),
      ye(),
      Ge(),
      Ue(),
      Ct(),
      Ut(),
      Gt(),
      Pe(),
      S(),
      f(),
      l(),
      ct(),
      (sn = U()));
  }))();
}
function ln(e) {
  let t = e.proseMirrorStore.getSnapshot().editorView,
    n =
      t != null && !t.isDestroyed
        ? t.state.doc
        : _e({ shouldStripDirectives: !0 }).parse(
            e.displayedContent.slice(0, 65536),
          );
  return n
    .textBetween(
      0,
      Math.min(n.content.size, 600),
      `

`,
      `
`,
    )
    .trim();
}
function un() {
  return (un = e(() => {
    ge();
  }))();
}
function dn(e) {
  let t = (0, hn.c)(110),
    {
      auxiliaryContent: r,
      collapsedContent: i,
      closeTabOnUnmount: o,
      document: s,
      editorState: l,
      frameProps: u,
      hasPendingEdits: d,
      isStreaming: f,
      onClose: p,
      onFlush: m,
      previewOwnsHeader: h,
      previewContent: g,
      versionHistory: _,
    } = e,
    v = o === void 0 || o,
    b = ae(c),
    x = O(),
    S = z(et, s.editorKey),
    C = z(it, s.editorKey),
    w = pe(Ze),
    [T, E] = (0, gn.useState)(null),
    [D, k] = (0, gn.useState)(!1),
    A = (0, gn.useRef)(!1),
    j = (0, gn.useRef)(!1),
    M = (0, gn.useRef)(null),
    N = (0, gn.useRef)(null),
    ee = (0, gn.useRef)(null),
    I;
  t[0] !== s.title || t[1] !== u.title
    ? ((I = s.title?.replace(/\.md$/i, ``) || u.title),
      (t[0] = s.title),
      (t[1] = u.title),
      (t[2] = I))
    : (I = t[2]);
  let L = I,
    R;
  t[3] === x
    ? (R = t[4])
    : ((R = x.formatMessage({
        id: `codex.writingBlock.openEditor`,
        defaultMessage: `Open editor`,
        description: `Tooltip and accessible label for expanding a document writing block into the Codex side pane.`,
      })),
      (t[3] = x),
      (t[4] = R));
  let B = R,
    V;
  t[5] !== T || t[6] !== C
    ? ((V = () => {
        let e = (C ? N.current : M.current) ?? ee.current;
        if (e != null) {
          if (T == null) {
            let t = e.ownerDocument.createElement(`div`);
            (e.appendChild(t), E(t));
          } else T.parentElement !== e && e.appendChild(T);
        }
      }),
      (t[5] = T),
      (t[6] = C),
      (t[7] = V))
    : (V = t[7]);
  let H = V,
    U;
  t[8] === H
    ? (U = t[9])
    : ((U = (e) => {
        ((M.current = e), H());
      }),
      (t[8] = H),
      (t[9] = U));
  let G = U,
    te;
  t[10] === H
    ? (te = t[11])
    : ((te = (e) => {
        ((N.current = e), H());
      }),
      (t[10] = H),
      (t[11] = te));
  let K = te,
    q;
  t[12] === H
    ? (q = t[13])
    : ((q = (e) => {
        ((ee.current = e), H());
      }),
      (t[12] = H),
      (t[13] = q));
  let ne = q,
    J;
  t[14] !== s || t[15] !== m || t[16] !== b
    ? ((J = () => {
        (m?.().catch(mn),
          st(b, s),
          j.current ||
            ((j.current = !0),
            n(b, Je, {
              conversationId: s.serverConversationId,
              libraryFileId: s.libraryFileId,
              messageId: s.messageId,
              variant:
                Object.values(fe).find((e) => e === s.variant) ?? fe.UNKNOWN,
              writingBlockId: s.writingBlockId,
            })));
      }),
      (t[14] = s),
      (t[15] = m),
      (t[16] = b),
      (t[17] = J))
    : (J = t[17]);
  let re = J,
    ie;
  t[18] !== s.editorKey || t[19] !== b
    ? ((ie = () => {
        ((A.current = !0), Qe(b, s.editorKey));
      }),
      (t[18] = s.editorKey),
      (t[19] = b),
      (t[20] = ie))
    : (ie = t[20]);
  let Y = ie,
    oe = u.inlineControlsAppearance === `viewer`,
    se = oe ? W : y,
    ce = oe ? void 0 : `ghostActive`,
    le = oe ? void 0 : `imageToolbar`,
    ue;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Q.jsx)(F, {})), (t[21] = ue))
    : (ue = t[21]);
  let de;
  t[22] !== se ||
  t[23] !== f ||
  t[24] !== re ||
  t[25] !== B ||
  t[26] !== ce ||
  t[27] !== le
    ? ((de = (0, Q.jsx)(se, {
        "aria-label": B,
        color: ce,
        disabled: f,
        size: le,
        uniform: !0,
        onClick: re,
        children: ue,
      })),
      (t[22] = se),
      (t[23] = f),
      (t[24] = re),
      (t[25] = B),
      (t[26] = ce),
      (t[27] = le),
      (t[28] = de))
    : (de = t[28]);
  let X;
  t[29] !== B || t[30] !== de
    ? ((X = (0, Q.jsx)(P, { sideOffset: 0, tooltipContent: B, children: de })),
      (t[29] = B),
      (t[30] = de),
      (t[31] = X))
    : (X = t[31]);
  let me = X,
    he;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = []), (t[32] = he))
    : (he = t[32]);
  let ge = g != null,
    _e;
  t[33] === l?.proseMirrorStore
    ? (_e = t[34])
    : ((_e = (e) => {
        let t = l?.proseMirrorStore.getSnapshot().editorView;
        t != null &&
          !t.isDestroyed &&
          t.editable &&
          e.target instanceof Element &&
          e.target !== t.dom &&
          e.target.contains(t.dom) &&
          window.getSelection()?.isCollapsed !== !1 &&
          (t.dispatch(t.state.tr.setSelection(a.atEnd(t.state.doc))),
          t.focus());
      }),
      (t[33] = l?.proseMirrorStore),
      (t[34] = _e));
  let Z;
  t[35] === w
    ? (Z = t[36])
    : ((Z = w ? { paddingTop: Fe, paddingBottom: Me } : void 0),
      (t[35] = w),
      (t[36] = Z));
  let ve;
  t[37] === K
    ? (ve = t[38])
    : ((ve = (0, Q.jsx)(`div`, { ref: K })), (t[37] = K), (t[38] = ve));
  let ye;
  t[39] !== u.inlineContent || t[40] !== ve
    ? ((ye = (0, Q.jsx)(`div`, {
        className: `mx-auto w-full max-w-(--thread-content-max-width) px-toolbar pb-8 browser:p-0`,
        children: (0, Q.jsxs)(`div`, {
          className: `pt-16`,
          children: [u.inlineContent, ve],
        }),
      })),
      (t[39] = u.inlineContent),
      (t[40] = ve),
      (t[41] = ye))
    : (ye = t[41]);
  let be;
  t[42] !== s.editorKey ||
  t[43] !== ge ||
  t[44] !== _e ||
  t[45] !== Z ||
  t[46] !== ye
    ? ((be = (0, Q.jsx)(Ft, {
        className: `min-h-0 flex-1 overflow-y-auto`,
        "data-writing-block-expanded": s.editorKey,
        hidden: ge,
        onClick: _e,
        style: Z,
        children: ye,
      })),
      (t[42] = s.editorKey),
      (t[43] = ge),
      (t[44] = _e),
      (t[45] = Z),
      (t[46] = ye),
      (t[47] = be))
    : (be = t[47]);
  let xe;
  t[48] !== r || t[49] !== g || t[50] !== be
    ? ((xe = (0, Q.jsxs)(`div`, {
        className: `relative isolate flex h-full min-h-0 flex-col`,
        "data-writing-block-table-controls-container": !0,
        children: [g, r, be],
      })),
      (t[48] = r),
      (t[49] = g),
      (t[50] = be),
      (t[51] = xe))
    : (xe = t[51]);
  let Se;
  t[52] !== s ||
  t[53] !== u ||
  t[54] !== m ||
  t[55] !== h ||
  t[56] !== xe ||
  t[57] !== _
    ? ((Se = {
        headerRows: he,
        content: (0, Q.jsx)(rn, {
          document: s,
          frameProps: u,
          hideHeader: h,
          onFlush: m,
          versionHistory: _,
          children: xe,
        }),
      }),
      (t[52] = s),
      (t[53] = u),
      (t[54] = m),
      (t[55] = h),
      (t[56] = xe),
      (t[57] = _),
      (t[58] = Se))
    : (Se = t[58]);
  let Ce = Se,
    we;
  t[59] !== u.actions || t[60] !== u.headerActions
    ? ((we = u.actions ?? u.headerActions?.map(pn)),
      (t[59] = u.actions),
      (t[60] = u.headerActions),
      (t[61] = we))
    : (we = t[61]);
  let Te;
  t[62] !== me || t[63] !== we
    ? ((Te = (0, Q.jsxs)(Q.Fragment, { children: [we, me] })),
      (t[62] = me),
      (t[63] = we),
      (t[64] = Te))
    : (Te = t[64]);
  let Ee;
  t[65] === G
    ? (Ee = t[66])
    : ((Ee = (0, Q.jsx)(`div`, { ref: G })), (t[65] = G), (t[66] = Ee));
  let De;
  t[67] !== r || t[68] !== Ee
    ? ((De = (0, Q.jsxs)(Q.Fragment, { children: [r, Ee] })),
      (t[67] = r),
      (t[68] = Ee),
      (t[69] = De))
    : (De = t[69]);
  let Oe;
  t[70] !== u || t[71] !== Te || t[72] !== De
    ? ((Oe = (0, Q.jsx)(Pt, { ...u, actions: Te, children: De })),
      (t[70] = u),
      (t[71] = Te),
      (t[72] = De),
      (t[73] = Oe))
    : (Oe = t[73]);
  let ke = Oe,
    Ae;
  (t[74] !== s.editorKey ||
  t[75] !== l ||
  t[76] !== d ||
  t[77] !== ke ||
  t[78] !== C ||
  t[79] !== S ||
  t[80] !== H ||
  t[81] !== p ||
  t[82] !== m ||
  t[83] !== Ce ||
  t[84] !== b
    ? ((Ae = () => {
        (H(),
          b.set(
            nt,
            s.editorKey,
            S
              ? {
                  hasPendingEdits: d,
                  readPreviewText: () => (l == null ? null : ln(l)),
                  onBeforeClose: () => (d && !A.current ? (k(!0), !1) : !0),
                  onClose: () => {
                    ((A.current = !1), p?.(), m?.().catch(fn));
                  },
                  slots: Ce,
                  inlineContent: C ? null : ke,
                }
              : null,
          ));
      }),
      (t[74] = s.editorKey),
      (t[75] = l),
      (t[76] = d),
      (t[77] = ke),
      (t[78] = C),
      (t[79] = S),
      (t[80] = H),
      (t[81] = p),
      (t[82] = m),
      (t[83] = Ce),
      (t[84] = b),
      (t[85] = Ae))
    : (Ae = t[85]),
    (0, gn.useLayoutEffect)(Ae));
  let je, Ne;
  (t[86] !== v || t[87] !== s.editorKey || t[88] !== b
    ? ((je = () => () => {
        (b.set(nt, s.editorKey, null), v && Qe(b, s.editorKey));
      }),
      (Ne = [b, s.editorKey, v]),
      (t[86] = v),
      (t[87] = s.editorKey),
      (t[88] = b),
      (t[89] = je),
      (t[90] = Ne))
    : ((je = t[89]), (Ne = t[90])),
    (0, gn.useLayoutEffect)(je, Ne));
  let Pe;
  t[91] !== i || t[92] !== ke || t[93] !== C || t[94] !== ne || t[95] !== L
    ? ((Pe =
        i != null || C
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                i ?? (0, Q.jsx)(Ht, { title: L }),
                (0, Q.jsx)(`div`, { ref: ne, hidden: !0 }),
              ],
            })
          : ke),
      (t[91] = i),
      (t[92] = ke),
      (t[93] = C),
      (t[94] = ne),
      (t[95] = L),
      (t[96] = Pe))
    : (Pe = t[96]);
  let Ie;
  t[97] !== T || t[98] !== u.children
    ? ((Ie = T == null ? null : (0, _n.createPortal)(u.children, T)),
      (t[97] = T),
      (t[98] = u.children),
      (t[99] = Ie))
    : (Ie = t[99]);
  let Le;
  t[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = () => k(!1)), (t[100] = Le))
    : (Le = t[100]);
  let Re;
  t[101] === Y
    ? (Re = t[102])
    : ((Re = () => {
        (Y(), k(!1));
      }),
      (t[101] = Y),
      (t[102] = Re));
  let ze;
  t[103] !== D || t[104] !== Re
    ? ((ze = (0, Q.jsx)(Jt, { onCancel: Le, onConfirm: Re, open: D })),
      (t[103] = D),
      (t[104] = Re),
      (t[105] = ze))
    : (ze = t[105]);
  let Be;
  return (
    t[106] !== Pe || t[107] !== Ie || t[108] !== ze
      ? ((Be = (0, Q.jsxs)(Q.Fragment, { children: [Pe, Ie, ze] })),
        (t[106] = Pe),
        (t[107] = Ie),
        (t[108] = ze),
        (t[109] = Be))
      : (Be = t[109]),
    Be
  );
}
function fn() {}
function pn(e) {
  let { id: t, content: n } = e;
  return (0, Q.jsx)(gn.Fragment, { children: n }, t);
}
function mn() {}
var hn, gn, _n, Q;
function vn() {
  return (vn = e(() => {
    ((hn = ce()),
      Ke(),
      A(),
      G(),
      N(),
      (gn = B()),
      (_n = E()),
      x(),
      De(),
      w(),
      de(),
      T(),
      R(),
      S(),
      Re(),
      l(),
      Nt(),
      cn(),
      Vt(),
      qt(),
      un(),
      ct(),
      (Q = U()));
  }))();
}
function yn(e) {
  let t = (0, xn.c)(29),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]))
    : (({
        auxiliaryContent: n,
        collapsedContent: i,
        closeTabOnUnmount: r,
        earlierVersion: o,
        document: a,
        onPreviewClose: s,
        previewOwnsHeader: l,
        previewContent: c,
        versionHistory: d,
        ...u
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d));
  let f = (0, Sn.useContext)(ke),
    p = pe(we);
  if (
    f == null ||
    a == null ||
    u.variant === `email` ||
    u.variant === `slides`
  ) {
    let e;
    return (
      t[11] !== p || t[12] !== n || t[13] !== i || t[14] !== o || t[15] !== u
        ? ((e =
            o ??
            i ??
            (0, Cn.jsxs)(Cn.Fragment, {
              children: [
                (0, Cn.jsx)(Mt, {
                  ...u,
                  showMagicEditAction: u.showMagicEditAction && !p,
                }),
                n,
              ],
            })),
          (t[11] = p),
          (t[12] = n),
          (t[13] = i),
          (t[14] = o),
          (t[15] = u),
          (t[16] = e))
        : (e = t[16]),
      e
    );
  }
  let m = u.showMagicEditAction && !p,
    h;
  return (
    t[17] !== n ||
    t[18] !== r ||
    t[19] !== i ||
    t[20] !== a ||
    t[21] !== o ||
    t[22] !== s ||
    t[23] !== c ||
    t[24] !== l ||
    t[25] !== u ||
    t[26] !== m ||
    t[27] !== d
      ? ((h = (0, Cn.jsx)(bn, {
          ...u,
          auxiliaryContent: n,
          collapsedContent: i,
          closeTabOnUnmount: r,
          document: a,
          earlierVersion: o,
          onPreviewClose: s,
          previewOwnsHeader: l,
          previewContent: c,
          versionHistory: d,
          showMagicEditAction: m,
        })),
        (t[17] = n),
        (t[18] = r),
        (t[19] = i),
        (t[20] = a),
        (t[21] = o),
        (t[22] = s),
        (t[23] = c),
        (t[24] = l),
        (t[25] = u),
        (t[26] = m),
        (t[27] = d),
        (t[28] = h))
      : (h = t[28]),
    h
  );
}
function bn(e) {
  let t = (0, xn.c)(38),
    n,
    r,
    i,
    a,
    o,
    s,
    l,
    u,
    d,
    f;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]))
    : (({
        auxiliaryContent: n,
        collapsedContent: i,
        closeTabOnUnmount: r,
        earlierVersion: o,
        document: a,
        onPreviewClose: s,
        previewOwnsHeader: u,
        previewContent: l,
        versionHistory: f,
        ...d
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f));
  let p = ae(c),
    m = z(et, a.editorKey),
    h = z(it, a.editorKey),
    g,
    _;
  if (
    (t[11] !== a || t[12] !== o || t[13] !== p
      ? ((g = () => {
          o == null && p.value.routeKind === `chatgpt-thread` && ut(p, a);
        }),
        (_ = [a, o, p]),
        (t[11] = a),
        (t[12] = o),
        (t[13] = p),
        (t[14] = g),
        (t[15] = _))
      : ((g = t[14]), (_ = t[15])),
    (0, Sn.useLayoutEffect)(g, _),
    p.value.routeKind !== `chatgpt-thread`)
  ) {
    let e;
    return (
      t[16] !== n || t[17] !== i || t[18] !== o || t[19] !== d
        ? ((e =
            o ??
            i ??
            (0, Cn.jsxs)(Cn.Fragment, {
              children: [(0, Cn.jsx)(Mt, { ...d }), n],
            })),
          (t[16] = n),
          (t[17] = i),
          (t[18] = o),
          (t[19] = d),
          (t[20] = e))
        : (e = t[20]),
      e
    );
  }
  if (o != null && !m) return o;
  if (i != null && !m) return i;
  let v;
  t[21] !== n ||
  t[22] !== r ||
  t[23] !== i ||
  t[24] !== a ||
  t[25] !== o ||
  t[26] !== s ||
  t[27] !== l ||
  t[28] !== u ||
  t[29] !== d.context.state ||
  t[30] !== d.isStreaming ||
  t[31] !== d.onBeforeDocumentExport ||
  t[32] !== f
    ? ((v = (e, t, c) =>
        (0, Cn.jsx)(dn, {
          auxiliaryContent: n,
          collapsedContent: o ?? i,
          closeTabOnUnmount: r,
          document: a,
          editorState: d.context.state,
          frameProps: e,
          hasPendingEdits: t,
          isStreaming: d.isStreaming,
          onClose: () => {
            (c(), s?.());
          },
          onFlush: d.onBeforeDocumentExport,
          previewOwnsHeader: u,
          previewContent: l,
          versionHistory: f,
        })),
      (t[21] = n),
      (t[22] = r),
      (t[23] = i),
      (t[24] = a),
      (t[25] = o),
      (t[26] = s),
      (t[27] = l),
      (t[28] = u),
      (t[29] = d.context.state),
      (t[30] = d.isStreaming),
      (t[31] = d.onBeforeDocumentExport),
      (t[32] = f),
      (t[33] = v))
    : (v = t[33]);
  let y;
  return (
    t[34] !== h || t[35] !== d || t[36] !== v
      ? ((y = (0, Cn.jsx)(Mt, { ...d, isExpanded: h, renderFrame: v })),
        (t[34] = h),
        (t[35] = d),
        (t[36] = v),
        (t[37] = y))
      : (y = t[37]),
    y
  );
}
var xn, Sn, Cn;
function wn() {
  return (wn = e(() => {
    ((xn = ce()),
      G(),
      (Sn = B()),
      Se(),
      S(),
      Te(),
      jt(),
      vn(),
      ct(),
      (Cn = U()));
  }))();
}
function Tn(e, t) {
  return ft(e, t, `library`);
}
var En, Dn, On, kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (Dt(),
      (En = t(v(), 1)),
      G(),
      p(),
      Ee(),
      rt(),
      St(),
      g(),
      ne(),
      pt(),
      en(),
      (Dn = M(d, null)),
      (On = M(d, null)),
      (kn = C(
        d,
        ({ conversationId: e, libraryFileId: t }, { get: n }) => {
          let r = n(at, e);
          if (r == null || t == null) return null;
          let i = r.inlineOwnerByLibraryFileId.get(t);
          return i == null
            ? null
            : { messageId: i.messageId, instanceId: i.instanceId };
        },
        { isEqual: En.default },
      )),
      (An = C(
        d,
        (e, { get: t }) =>
          t(at, e.conversationId)?.latestByLibraryFileId.get(e.libraryFileId),
        { isEqual: En.default },
      )),
      (jn = C(d, ({ conversationId: e, libraryFileId: t }, { get: n }) => {
        if (t == null || !Xe(n(Be, e))) return !1;
        let r = n(at, e),
          i = r?.latestByLibraryFileId.get(t);
        return (
          r != null && i != null && r.currentTurnMessageIds.has(i.messageId)
        );
      })),
      (Mn = i(
        d,
        (
          {
            initialContent: e = null,
            initialEditorStore: t,
            libraryFileId: n,
            serverConversationId: r,
            conversationId: i,
          },
          { derived: a, signal: o, scope: c },
        ) => {
          if (n == null || r == null) return null;
          let l = {
              conversationId: i,
              libraryFileId: n,
              serverConversationId: r,
            },
            u = !1,
            d,
            f = null,
            p = !1,
            m = !1,
            g = null,
            _ = null,
            v = null,
            y = 0,
            b = o(
              {
                content: e,
                dirty: !1,
                error: null,
                externalUpdateKey: null,
                fileId: null,
                loading: !0,
                restoring: !1,
                saving: !1,
                versionNumber: null,
              },
              {
                onMount: (e) => {
                  u = !0;
                  let t = c.watch(({ get: t }) => {
                    let r = t(An, l),
                      a = t(jn, { conversationId: i, libraryFileId: n }),
                      o =
                        r == null
                          ? `initial`
                          : `${r.messageId}:${r.resourceUpdate?.content_revision_id ?? r.currentContentFileId ?? `current`}`;
                    (f !== o &&
                      ((m = r != null && a),
                      (f = o),
                      (d = r),
                      (p = !0),
                      (y = 0),
                      w()),
                      p && _ == null && v == null && T(e));
                  });
                  return () => {
                    ((u = !1),
                      t(),
                      queueMicrotask(() => {
                        u ||
                          (w(),
                          ft(c, i)
                            .then(() => {
                              let e = x();
                              !u &&
                                !e.dirty &&
                                !e.restoring &&
                                e.error == null &&
                                h(c, Mn, l);
                            })
                            .catch(() => void 0));
                      }));
                  };
                },
              },
            );
          function x() {
            return b.store.get(b.atom);
          }
          async function S(e, t) {
            let n = (
              await s.safeGet(
                `/files/library/files/{library_file_id}/versions`,
                {
                  parameters: {
                    path: { library_file_id: l.libraryFileId },
                    query: { limit: 1 },
                  },
                  signal: e,
                },
              )
            ).items.find((e) => e.is_current);
            if (n == null || (t != null && n.version_number !== t))
              throw Error(
                `The current Library document revision is unavailable.`,
              );
            return {
              content: await Zt({
                fileId: n.file_id,
                serverConversationId: l.serverConversationId,
                signal: e,
              }),
              fileId: n.file_id,
              versionNumber: n.version_number,
            };
          }
          function C(e, t) {
            u &&
              e != null &&
              t > e &&
              c.queryClient.invalidateQueries({
                queryKey: [`writing-block-library-history`, n],
              });
          }
          function w() {
            (_?.abort(),
              (_ = null),
              v != null && (clearTimeout(v), (v = null)));
          }
          async function T(e = b.set) {
            let n = x();
            if (!u || !p || n.dirty || n.saving || n.restoring) return;
            w();
            let r = new AbortController();
            _ = r;
            let a = d,
              o = a?.resourceUpdate,
              s = f,
              l = m,
              h = n.loading && n.versionNumber != null,
              E = l && (t == null || n.versionNumber != null);
            e({
              ...n,
              loading: n.loading || n.versionNumber == null,
              error: null,
            });
            try {
              t != null &&
                ((g ??= ft(c, i, `message`).catch((e) => {
                  throw ((g = null), e);
                })),
                await g,
                r.signal.throwIfAborted());
              let u =
                (!h &&
                E &&
                o?.content != null &&
                o.content_revision_id != null &&
                o.content_revision_id === a?.currentContentFileId &&
                a.currentVersionNumber != null
                  ? {
                      content: o.content,
                      fileId: o.content_revision_id,
                      versionNumber: a.currentVersionNumber,
                    }
                  : null) ?? (await S(r.signal));
              if (
                (r.signal.throwIfAborted(),
                (l &&
                  a?.currentVersionNumber != null &&
                  u.versionNumber < a.currentVersionNumber) ||
                  (h &&
                    n.versionNumber != null &&
                    u.versionNumber < n.versionNumber))
              )
                throw Error(
                  `The observed Library document revision is not available yet.`,
                );
              ((p = !1),
                e((e) => {
                  if (
                    e.versionNumber != null &&
                    u.versionNumber < e.versionNumber
                  )
                    return { ...e, loading: !1 };
                  let t = e.externalUpdateKey;
                  return (
                    (e.fileId !== u.fileId ||
                      e.versionNumber !== u.versionNumber ||
                      e.content !== u.content) &&
                      (h
                        ? (t = `current:${u.versionNumber}:${u.fileId}`)
                        : E && (t = s)),
                    {
                      ...e,
                      ...u,
                      externalUpdateKey: t,
                      loading: !1,
                      error: null,
                    }
                  );
                }),
                C(n.versionNumber, u.versionNumber));
            } catch {
              r.signal.aborted ||
                (e((e) => ({ ...e, loading: h, error: `load` })),
                l &&
                  y < 2 &&
                  ((y += 1),
                  (v = setTimeout(() => {
                    ((v = null), T());
                  }, 1e3))));
            } finally {
              _ === r && (_ = null);
            }
          }
          async function E(e) {
            let t = x();
            if (t.restoring)
              throw Error(`The Library document is being restored.`);
            let r = t.versionNumber;
            if (r == null)
              throw (
                b.set({ ...t, error: `save` }),
                Error(
                  `The Library document has no loaded revision to save against.`,
                )
              );
            if (t.loading)
              throw Error(`The Library document is still loading.`);
            (w(), b.set({ ...t, saving: !0, error: null }));
            try {
              let t = await xt(c, `create`, () =>
                  s.safePatch(`/files/library/files/{library_file_id}`, {
                    parameters: { path: { library_file_id: l.libraryFileId } },
                    requestBody: { inline_content: e },
                  }),
                ),
                n = t.current_version_number;
              if (n == null) {
                let e;
                do {
                  let i = await s.safeGet(
                    `/files/library/files/{library_file_id}/versions`,
                    {
                      parameters: {
                        path: { library_file_id: l.libraryFileId },
                        query: { cursor: e, limit: 20 },
                      },
                      signal: void 0,
                    },
                  );
                  if (
                    ((n = i.items.find(
                      (e) => e.file_id === t.file_id,
                    )?.version_number),
                    n != null || i.items.some((e) => e.version_number < r))
                  )
                    break;
                  e = i.cursor ?? void 0;
                } while (e != null);
              }
              if (n == null)
                throw Error(
                  `The saved Library document revision is unavailable.`,
                );
              (b.set((r) => ({
                ...r,
                fileId: t.file_id,
                versionNumber: n,
                dirty: r.content !== e,
                saving: !1,
              })),
                C(r, n),
                T());
            } catch (e) {
              throw (
                b.set((e) => ({ ...e, saving: !1, error: `save` })),
                e instanceof J &&
                  e.status === 409 &&
                  c.queryClient.invalidateQueries({
                    queryKey: [`writing-block-library-history`, n],
                  }),
                e
              );
            }
          }
          async function D(e) {
            let t = x(),
              n = t.versionNumber;
            if (n == null || t.loading || t.dirty || t.saving || t.restoring)
              throw Error(
                `The Library document must finish loading and saving before restoring.`,
              );
            (w(), b.set({ ...t, restoring: !0 }));
            try {
              let t = await xt(c, `restore`, () =>
                s.safePost(
                  `/files/library/files/{library_file_id}/versions/{version_number}/restore`,
                  {
                    parameters: {
                      path: {
                        library_file_id: l.libraryFileId,
                        version_number: e,
                      },
                    },
                    requestBody: { expected_current_version: n },
                  },
                ),
              );
              if (t.current_version_number == null)
                throw Error(
                  `The restored Library document revision is unavailable.`,
                );
              let r = await S(void 0, t.current_version_number);
              (d?.currentVersionNumber != null &&
                d.currentVersionNumber <= r.versionNumber &&
                (p = !1),
                b.set((e) => ({
                  ...e,
                  ...r,
                  dirty: !1,
                  error: null,
                  externalUpdateKey: `restore:${r.versionNumber}:${r.fileId}`,
                  loading: !1,
                  restoring: !1,
                })),
                C(n, r.versionNumber),
                T());
            } catch (e) {
              throw (
                (p = !0),
                (m = !1),
                b.set((e) => ({ ...e, restoring: !1, loading: !0 })),
                T(),
                e
              );
            }
          }
          return {
            state$: b,
            historyRequest$: o(null),
            historySelectedVersion$: o(null),
            historyRestoringVersion$: o(null),
            historyRestoreDisabled$: a((e) => {
              let t = e(b);
              return t.loading || t.restoring;
            }),
            proseMirrorStore: t ?? Ot(),
            document: {
              edit(e) {
                let t = x();
                t.versionNumber == null ||
                  t.loading ||
                  t.restoring ||
                  e === t.content ||
                  (w(),
                  b.set({ ...t, content: e, dirty: !0, error: null }),
                  c.get($e, `library`).schedule(i, n, n, () => E(e)));
              },
              save: E,
              restore: D,
              retry() {
                ((y = 0), (p = !0), w(), T());
              },
            },
          };
        },
        { excludeFieldsFromKey: [`initialContent`, `initialEditorStore`] },
      )));
  }))();
}
async function Pn(
  e,
  {
    conversationId: t,
    libraryFileId: n,
    onRestored: r,
    session: i,
    version: a,
  },
) {
  if (a.is_current || e.get(i.historyRestoringVersion$) != null) return;
  let s = e.get(i.historyRequest$)?.requestId,
    c = e.get(q);
  e.set(i.historyRestoringVersion$, a.version_number);
  try {
    (await Tn(e, t),
      await i.document.restore(a.version_number),
      await Promise.all([
        e.queryClient.invalidateQueries({
          queryKey: [`writing-block-library-history`, n],
        }),
        e.queryClient.invalidateQueries({ queryKey: [`space-asset-files`, c] }),
      ]),
      e.get(i.historyRequest$)?.requestId === s &&
        (e.set(i.historyRequest$, null), r()));
  } catch (t) {
    let r = t instanceof J && t.status === 409;
    (r &&
      (await e.queryClient.invalidateQueries({
        queryKey: [`writing-block-library-history`, n],
      })),
      e.get(L).danger(
        e.get(o).formatMessage(
          {
            id: `codex.writingBlock.history.restoreError`,
            defaultMessage: `{conflict, select, yes {The document changed. Review the latest version and try again.} other {Could not restore this version. Try again.}}`,
            description: `Error when restoring a saved writing-block revision fails; the selected historical preview stays open`,
          },
          { conflict: r ? `yes` : `no` },
        ),
        {
          errorAnalytics: {
            toastId: `codex.writingBlock.history.restoreError`,
          },
        },
      ));
  } finally {
    e.set(i.historyRestoringVersion$, null);
  }
}
function Fn() {
  return (Fn = e(() => {
    (Y(), j(), me(), ne(), Nn());
  }))();
}
function In(e) {
  let t = (0, Rn.c)(58),
    {
      conversationId: n,
      isStreaming: r,
      libraryFileId: i,
      ownerId: a,
      requestedVersionNumber: o,
      serverConversationId: s,
      session: c,
      onClose: l,
    } = e,
    u = ae(d),
    f = pe(c.historySelectedVersion$),
    p = pe(c.historyRestoringVersion$),
    m = pe(c.historyRestoreDisabled$),
    h;
  t[0] !== i || t[1] !== o || t[2] !== s
    ? ((h = {
        libraryFileId: i,
        requestedVersionNumber: o,
        serverConversationId: s,
      }),
      (t[0] = i),
      (t[1] = o),
      (t[2] = s),
      (t[3] = h))
    : (h = t[3]);
  let {
      data: g,
      fetchNextPage: _,
      hasNextPage: v,
      isError: y,
      isFetchNextPageError: x,
      isFetching: S,
      isFetchingNextPage: C,
      isPending: w,
      refetch: T,
    } = z(Qt, h),
    E;
  (t[4] === g?.pages
    ? (E = t[5])
    : ((E = () => g?.pages.flatMap(Ln)), (t[4] = g?.pages), (t[5] = E)),
    g?.pages);
  let D;
  t[6] === E ? (D = t[7]) : ((D = E()), (t[6] = E), (t[7] = D));
  let O = D,
    k;
  t[8] !== f || t[9] !== O
    ? ((k = O?.find((e) =>
        f == null ? e.is_current : e.version_number === f,
      )),
      (t[8] = f),
      (t[9] = O),
      (t[10] = k))
    : (k = t[10]);
  let A = k,
    j = p != null,
    M = m || r,
    N = v === !0,
    ee;
  t[11] === _
    ? (ee = t[12])
    : ((ee = () => void _()), (t[11] = _), (t[12] = ee));
  let P;
  t[13] !== _ || t[14] !== x || t[15] !== T
    ? ((P = () => void (x ? _() : T())),
      (t[13] = _),
      (t[14] = x),
      (t[15] = T),
      (t[16] = P))
    : (P = t[16]);
  let F;
  t[17] !== n ||
  t[18] !== r ||
  t[19] !== i ||
  t[20] !== l ||
  t[21] !== m ||
  t[22] !== u ||
  t[23] !== c
    ? ((F = (e) => {
        !m &&
          !r &&
          Pn(u, {
            conversationId: n,
            libraryFileId: i,
            onRestored: l,
            session: c,
            version: e,
          });
      }),
      (t[17] = n),
      (t[18] = r),
      (t[19] = i),
      (t[20] = l),
      (t[21] = m),
      (t[22] = u),
      (t[23] = c),
      (t[24] = F))
    : (F = t[24]);
  let I;
  t[25] !== p || t[26] !== u || t[27] !== c.historySelectedVersion$
    ? ((I = (e) => {
        p ??
          (u
            .get(oe)
            .trackCounter(
              Ne.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_SELECTED,
            ),
          u.set(
            c.historySelectedVersion$,
            e.is_current ? null : e.version_number,
          ));
      }),
      (t[25] = p),
      (t[26] = u),
      (t[27] = c.historySelectedVersion$),
      (t[28] = I))
    : (I = t[28]);
  let L;
  t[29] !== y ||
  t[30] !== S ||
  t[31] !== C ||
  t[32] !== w ||
  t[33] !== l ||
  t[34] !== A ||
  t[35] !== F ||
  t[36] !== I ||
  t[37] !== j ||
  t[38] !== M ||
  t[39] !== N ||
  t[40] !== ee ||
  t[41] !== P ||
  t[42] !== O
    ? ((L = {
        versions: O,
        selectedVersion: A,
        isOpen: !0,
        isPending: w,
        isError: y,
        isFetching: S,
        isFetchingNextPage: C,
        isRestoring: j,
        restoreDisabled: M,
        hasNextPage: N,
        fetchNextPage: ee,
        refetch: P,
        close: l,
        restore: F,
        select: I,
      }),
      (t[29] = y),
      (t[30] = S),
      (t[31] = C),
      (t[32] = w),
      (t[33] = l),
      (t[34] = A),
      (t[35] = F),
      (t[36] = I),
      (t[37] = j),
      (t[38] = M),
      (t[39] = N),
      (t[40] = ee),
      (t[41] = P),
      (t[42] = O),
      (t[43] = L))
    : (L = t[43]);
  let R = L,
    B,
    V;
  (t[44] !== R || t[45] !== a || t[46] !== u
    ? ((B = () => (
        u.set(vt, a, R),
        () => {
          u.get(vt, a) === R && u.set(vt, a, null);
        }
      )),
      (V = [R, a, u]),
      (t[44] = R),
      (t[45] = a),
      (t[46] = u),
      (t[47] = B),
      (t[48] = V))
    : ((B = t[47]), (V = t[48])),
    (0, zn.useLayoutEffect)(B, V));
  let H;
  t[49] !== A || t[50] !== s
    ? ((H =
        A == null
          ? null
          : (0, Bn.jsx)(
              nn,
              { serverConversationId: s, version: A },
              A.file_id,
            )),
      (t[49] = A),
      (t[50] = s),
      (t[51] = H))
    : (H = t[51]);
  let U;
  t[52] !== A || t[53] !== O
    ? ((U =
        O != null && A == null
          ? (0, Bn.jsx)(`p`, {
              className: `p-panel text-sm text-secondary select-none`,
              children: (0, Bn.jsx)(b, {
                id: `codex.writingBlock.history.versionUnavailable`,
                defaultMessage: `This version is no longer available`,
                description: `Shown when a requested saved writing-block revision is absent after checking the full version history; the live document is not substituted`,
              }),
            })
          : null),
      (t[52] = A),
      (t[53] = O),
      (t[54] = U))
    : (U = t[54]);
  let W;
  return (
    t[55] !== H || t[56] !== U
      ? ((W = (0, Bn.jsx)(`div`, {
          className: `relative min-h-0 flex-1 overflow-hidden bg-surface`,
          children: (0, Bn.jsxs)(`div`, {
            className: `h-full overflow-y-auto pt-24`,
            children: [H, U],
          }),
        })),
        (t[55] = H),
        (t[56] = U),
        (t[57] = W))
      : (W = t[57]),
    W
  );
}
function Ln(e) {
  return e.items;
}
var Rn, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    ((Rn = ce()),
      Ie(),
      G(),
      (zn = B()),
      x(),
      bt(),
      R(),
      g(),
      $t(),
      tn(),
      Fn(),
      (Bn = U()));
  }))();
}
function Hn(e) {
  let t = (0, tr.c)(22),
    n = ae(c),
    r =
      e.editorKey ??
      `${e.conversationId}\npatch\n${e.messageId}\n${e.instanceId}`,
    i,
    a;
  (t[0] !== r || t[1] !== n
    ? ((i = () => () => {
        (n.set(nt, r, null), Qe(n, r));
      }),
      (a = [n, r]),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a))
    : ((i = t[2]), (a = t[3])),
    (0, nr.useLayoutEffect)(i, a));
  let o;
  t[4] !== e.conversationId ||
  t[5] !== e.instanceId ||
  t[6] !== e.messageId ||
  t[7] !== e.refIndex
    ? ((o = {
        conversationId: e.conversationId,
        messageId: e.messageId,
        instanceId: e.instanceId,
        refIndex: e.refIndex,
      }),
      (t[4] = e.conversationId),
      (t[5] = e.instanceId),
      (t[6] = e.messageId),
      (t[7] = e.refIndex),
      (t[8] = o))
    : (o = t[8]);
  let s = z(tt, o),
    l = z(Ve, s?.libraryFileId),
    u = s?.libraryFileId ?? null,
    d;
  t[9] !== e.conversationId || t[10] !== u
    ? ((d = { conversationId: e.conversationId, libraryFileId: u }),
      (t[9] = e.conversationId),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let f = z(kn, d),
    p = pe(Rt),
    m = pe(zt);
  if (
    l != null &&
    s?.mode !== `collapsed` &&
    f?.messageId === e.messageId &&
    f.instanceId === e.instanceId
  ) {
    let e;
    return (
      t[12] === l.title
        ? (e = t[13])
        : ((e = (0, $.jsx)(Ht, { title: l.title })),
          (t[12] = l.title),
          (t[13] = e)),
      e
    );
  }
  if (s?.libraryFileId != null) {
    if (m) {
      let n;
      return (
        t[14] !== s.libraryFileId || t[15] !== e
          ? ((n = (0, $.jsx)(Gn, {
              writingBlockProps: e,
              libraryFileId: s.libraryFileId,
            })),
            (t[14] = s.libraryFileId),
            (t[15] = e),
            (t[16] = n))
          : (n = t[16]),
        n
      );
    }
    if (p) {
      let n;
      return (
        t[17] !== s.libraryFileId || t[18] !== e
          ? ((n = (0, $.jsx)(
              Un,
              { libraryFileId: s.libraryFileId, writingBlockProps: e },
              s.libraryFileId,
            )),
            (t[17] = s.libraryFileId),
            (t[18] = e),
            (t[19] = n))
          : (n = t[19]),
        n
      );
    }
  }
  let h;
  return (
    t[20] === e
      ? (h = t[21])
      : ((h = (0, $.jsx)(qn, { ...e })), (t[20] = e), (t[21] = h)),
    h
  );
}
function Un(e) {
  let t = (0, tr.c)(28),
    { libraryFileId: n, writingBlockProps: r } = e,
    i = pe(q),
    a = pe(re),
    o;
  t[0] !== i || t[1] !== n || t[2] !== a
    ? ((o = [`library-api`, i, a, `file`, n]),
      (t[0] = i),
      (t[1] = n),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== i || t[5] !== n
    ? ((s =
        i == null
          ? le
          : (e) => {
              let { signal: t } = e;
              return wt(n, i, t);
            }),
      (t[4] = i),
      (t[5] = n),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] !== o || t[8] !== s
    ? ((c = { queryKey: o, queryFn: s, staleTime: 0, gcTime: 0, retry: !1 }),
      (t[7] = o),
      (t[8] = s),
      (t[9] = c))
    : (c = t[9]);
  let { data: l, error: u, isPending: d, refetch: f } = H(c);
  if (d) {
    let e;
    return (
      t[10] !== n || t[11] !== r
        ? ((e = (0, $.jsx)(Gn, { writingBlockProps: r, libraryFileId: n })),
          (t[10] = n),
          (t[11] = r),
          (t[12] = e))
        : (e = t[12]),
      e
    );
  }
  if (u != null || l == null) {
    let e;
    t[13] === f
      ? (e = t[14])
      : ((e = (0, $.jsx)(er, { onRetry: () => void f() })),
        (t[13] = f),
        (t[14] = e));
    let i;
    t[15] !== e || t[16] !== r.title
      ? ((i = { title: r.title, children: e }),
        (t[15] = e),
        (t[16] = r.title),
        (t[17] = i))
      : (i = t[17]);
    let a;
    return (
      t[18] !== n || t[19] !== i || t[20] !== r
        ? ((a = (0, $.jsx)(Kn, {
            writingBlockProps: r,
            libraryFileId: n,
            frameProps: i,
          })),
          (t[18] = n),
          (t[19] = i),
          (t[20] = r),
          (t[21] = a))
        : (a = t[21]),
      a
    );
  }
  if (l.library_artifact_type !== `writing_block`) {
    let e;
    return (
      t[22] === r
        ? (e = t[23])
        : ((e = (0, $.jsx)(qn, { ...r })), (t[22] = r), (t[23] = e)),
      e
    );
  }
  let p = `file_name` in l ? l.file_name : l.name,
    m;
  return (
    t[24] !== n || t[25] !== p || t[26] !== r
      ? ((m = (0, $.jsx)(Wn, { ...r, libraryFileId: n, title: p })),
        (t[24] = n),
        (t[25] = p),
        (t[26] = r),
        (t[27] = m))
      : (m = t[27]),
    m
  );
}
function Wn(e) {
  let t = (0, tr.c)(46),
    {
      conversationId: n,
      editorKey: i,
      instanceId: a,
      libraryFileId: o,
      messageId: s,
      refIndex: c,
      title: l,
    } = e,
    u = K(),
    d = (0, nr.useContext)(ke),
    f = z(he, n),
    p;
  t[0] !== n || t[1] !== a || t[2] !== s || t[3] !== c
    ? ((p = { conversationId: n, messageId: s, instanceId: a, refIndex: c }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = s),
      (t[3] = c),
      (t[4] = p))
    : (p = t[4]);
  let m = z(tt, p),
    h;
  t[5] !== n || t[6] !== o
    ? ((h = { conversationId: n, libraryFileId: o }),
      (t[5] = n),
      (t[6] = o),
      (t[7] = h))
    : (h = t[7]);
  let g = z(kn, h),
    _;
  t[8] !== n || t[9] !== o
    ? ((_ = { conversationId: n, libraryFileId: o }),
      (t[8] = n),
      (t[9] = o),
      (t[10] = _))
    : (_ = t[10]);
  let v = z(rr, _),
    x = z(et, i ?? `${n}\npatch\n${s}\n${a}`),
    S = z(it, i ?? `${n}\npatch\n${s}\n${a}`),
    C;
  t[11] !== o || t[12] !== u
    ? ((C = () => {
        u(`/library/file/${encodeURIComponent(o)}`);
      }),
      (t[11] = o),
      (t[12] = u),
      (t[13] = C))
    : (C = t[13]);
  let w = C,
    T;
  if (
    t[14] !== g ||
    t[15] !== a ||
    t[16] !== s ||
    t[17] !== w ||
    t[18] !== m ||
    t[19] !== l
  ) {
    if (m?.mode === `collapsed`)
      T = (0, $.jsx)(Lt, { result: m.result, title: l, onView: w });
    else if (g?.messageId !== s || g.instanceId !== a) {
      let e;
      t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(b, {
            id: `multiplayer.openNote`,
            defaultMessage: `Open note`,
            description: `Open a shared note from an earlier conversation entry in the Library editor`,
          })),
          (t[21] = e))
        : (e = t[21]);
      let n;
      (t[22] === w
        ? (n = t[23])
        : ((n = (0, $.jsx)(y, { color: `ghost`, onClick: w, children: e })),
          (t[22] = w),
          (t[23] = n)),
        (T = (0, $.jsx)(Ht, { title: l, actions: n })));
    }
    ((t[14] = g),
      (t[15] = a),
      (t[16] = s),
      (t[17] = w),
      (t[18] = m),
      (t[19] = l),
      (t[20] = T));
  } else T = t[20];
  if (!x) {
    if (T != null) return T;
    if (v != null) {
      let e;
      return (
        t[24] !== v.editorKey || t[25] !== l
          ? ((e = (0, $.jsx)(Zn, { editorKey: v.editorKey, title: l })),
            (t[24] = v.editorKey),
            (t[25] = l),
            (t[26] = e))
          : (e = t[26]),
        e
      );
    }
  }
  let E;
  t[27] !== T || t[28] !== o || t[29] !== e
    ? ((E = (0, $.jsx)(Gn, {
        collapsedContent: T,
        writingBlockProps: e,
        libraryFileId: o,
      })),
      (t[27] = T),
      (t[28] = o),
      (t[29] = e),
      (t[30] = E))
    : (E = t[30]);
  let D = S ? `viewer` : void 0,
    O = d == null || f == null,
    k;
  t[31] !== T || t[32] !== o || t[33] !== e || t[34] !== l
    ? ((k = (t, n) =>
        n
          ? (0, $.jsx)(Gn, {
              collapsedContent: T,
              writingBlockProps: e,
              libraryFileId: o,
            })
          : (0, $.jsx)(Kn, {
              collapsedContent: T,
              writingBlockProps: e,
              libraryFileId: o,
              frameProps: {
                ...t,
                inlineContent: void 0,
                viewerPrimaryAction: t.inlineContent,
                leadingContent: (0, $.jsxs)($.Fragment, {
                  children: [
                    (0, $.jsx)(r, {
                      libraryBreadcrumb: (0, $.jsx)(He, { libraryFileId: o }),
                      title: l,
                      tooltipBreadcrumb: (0, $.jsx)(He, {
                        libraryFileId: o,
                        variant: `text`,
                      }),
                    }),
                    t.inlineContent,
                  ],
                }),
              },
            })),
      (t[31] = T),
      (t[32] = o),
      (t[33] = e),
      (t[34] = l),
      (t[35] = k))
    : (k = t[35]);
  let A;
  t[36] !== S ||
  t[37] !== o ||
  t[38] !== D ||
  t[39] !== O ||
  t[40] !== k ||
  t[41] !== l
    ? ((A = (0, $.jsx)(ir, {
        appearance: D,
        documentId: o,
        isExpanded: S,
        showOpenNote: O,
        title: l,
        renderFrame: k,
      })),
      (t[36] = S),
      (t[37] = o),
      (t[38] = D),
      (t[39] = O),
      (t[40] = k),
      (t[41] = l),
      (t[42] = A))
    : (A = t[42]);
  let j;
  return (
    t[43] !== E || t[44] !== A
      ? ((j = (0, $.jsx)(nr.Suspense, { fallback: E, children: A })),
        (t[43] = E),
        (t[44] = A),
        (t[45] = j))
      : (j = t[45]),
    j
  );
}
function Gn(e) {
  let t = (0, tr.c)(19),
    { collapsedContent: n, writingBlockProps: r, libraryFileId: i } = e,
    a = z(
      it,
      r.editorKey ??
        `${r.conversationId}\npatch\n${r.messageId}\n${r.instanceId}`,
    );
  if (r.initialContent == null) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)($n, {})), (t[0] = e))
      : (e = t[0]);
    let a;
    t[1] === r.title
      ? (a = t[2])
      : ((a = { title: r.title, children: e }), (t[1] = r.title), (t[2] = a));
    let o;
    return (
      t[3] !== n || t[4] !== i || t[5] !== a || t[6] !== r
        ? ((o = (0, $.jsx)(Kn, {
            collapsedContent: n,
            writingBlockProps: r,
            libraryFileId: i,
            frameProps: a,
          })),
          (t[3] = n),
          (t[4] = i),
          (t[5] = a),
          (t[6] = r),
          (t[7] = o))
        : (o = t[7]),
      o
    );
  }
  let o = a ? `viewer` : `inline`,
    s;
  t[8] !== n || t[9] !== i || t[10] !== r
    ? ((s = (e) =>
        (0, $.jsx)(Kn, {
          collapsedContent: n,
          writingBlockProps: r,
          libraryFileId: i,
          frameProps: e,
        })),
      (t[8] = n),
      (t[9] = i),
      (t[10] = r),
      (t[11] = s))
    : (s = t[11]);
  let c;
  return (
    t[12] !== o ||
    t[13] !== s ||
    t[14] !== r.editorKey ||
    t[15] !== r.initialContent ||
    t[16] !== r.initialEditorStore ||
    t[17] !== r.title
      ? ((c = (0, $.jsx)(At, {
          actionsPresentation: o,
          content: r.initialContent,
          editorKey: r.editorKey,
          emailMetadata: void 0,
          hideFormatToolbar: !0,
          hideSlashMenu: !0,
          isEditable: !1,
          proseMirrorStore: r.initialEditorStore,
          testId: `library-writing-block-loading`,
          renderFrame: s,
          title: r.title,
          variant: `document`,
        })),
        (t[12] = o),
        (t[13] = s),
        (t[14] = r.editorKey),
        (t[15] = r.initialContent),
        (t[16] = r.initialEditorStore),
        (t[17] = r.title),
        (t[18] = c))
      : (c = t[18]),
    c
  );
}
function Kn(e) {
  let t = (0, tr.c)(16),
    {
      collapsedContent: n,
      writingBlockProps: r,
      libraryFileId: i,
      frameProps: a,
    } = e,
    o = (0, nr.useContext)(ke),
    s = z(he, r.conversationId);
  if (o == null || s == null) {
    let e;
    return (
      t[0] === a
        ? (e = t[1])
        : ((e = (0, $.jsx)(Pt, { ...a })), (t[0] = a), (t[1] = e)),
      e
    );
  }
  let {
      conversationId: c,
      editorKey: l,
      messageId: u,
      instanceId: d,
      refIndex: f,
      title: p,
      turnId: m,
    } = r,
    h = l ?? `${c}\npatch\n${u}\n${d}`,
    g;
  t[2] !== c ||
  t[3] !== d ||
  t[4] !== i ||
  t[5] !== u ||
  t[6] !== f ||
  t[7] !== s ||
  t[8] !== h ||
  t[9] !== p ||
  t[10] !== m
    ? ((g = {
        conversationId: c,
        editorKey: h,
        libraryFileId: i,
        messageId: u,
        serverConversationId: s,
        title: p,
        turnId: m,
        variant: `document`,
        writingBlockId: d,
        writingBlockIndex: f,
      }),
      (t[2] = c),
      (t[3] = d),
      (t[4] = i),
      (t[5] = u),
      (t[6] = f),
      (t[7] = s),
      (t[8] = h),
      (t[9] = p),
      (t[10] = m),
      (t[11] = g))
    : (g = t[11]);
  let _;
  return (
    t[12] !== n || t[13] !== a || t[14] !== g
      ? ((_ = (0, $.jsx)(dn, {
          collapsedContent: n,
          closeTabOnUnmount: !1,
          document: g,
          editorState: void 0,
          frameProps: a,
          hasPendingEdits: !1,
          isStreaming: !1,
          onFlush: void 0,
        })),
        (t[12] = n),
        (t[13] = a),
        (t[14] = g),
        (t[15] = _))
      : (_ = t[15]),
    _
  );
}
function qn(e) {
  let t = (0, tr.c)(161),
    {
      conversationId: n,
      editorKey: r,
      fallback: i,
      initialContent: a,
      inlineLibraryControls: o,
      initialEditorStore: s,
      instanceId: l,
      isStreaming: u,
      messageId: f,
      onSuggestedFollowup: p,
      refIndex: m,
      suggestedFollowupIneligibilityReason: h,
      title: g,
      turnId: _,
    } = e,
    v = u !== void 0 && u,
    y = ae(c),
    b = ae(d),
    x = (0, nr.useContext)(ke),
    S = r ?? `${n}\npatch\n${f}\n${l}`,
    C = z(he, n),
    w;
  t[0] !== n || t[1] !== l || t[2] !== f || t[3] !== m
    ? ((w = { conversationId: n, messageId: f, instanceId: l, refIndex: m }),
      (t[0] = n),
      (t[1] = l),
      (t[2] = f),
      (t[3] = m),
      (t[4] = w))
    : (w = t[4]);
  let T = z(tt, w),
    E = T?.libraryFileId ?? null,
    D;
  t[5] === E
    ? (D = t[6])
    : ((D = E == null ? null : gt(E)), (t[5] = E), (t[6] = D));
  let O = D,
    k = z(O == null ? null : _t, O ?? ``),
    A;
  t[7] !== n || t[8] !== E
    ? ((A = { conversationId: n, libraryFileId: E }),
      (t[7] = n),
      (t[8] = E),
      (t[9] = A))
    : (A = t[9]);
  let j = z(jn, A),
    M;
  t[10] !== n || t[11] !== a || t[12] !== s || t[13] !== E || t[14] !== C
    ? ((M = {
        conversationId: n,
        libraryFileId: E,
        serverConversationId: C,
        initialContent: a,
        initialEditorStore: s,
      }),
      (t[10] = n),
      (t[11] = a),
      (t[12] = s),
      (t[13] = E),
      (t[14] = C),
      (t[15] = M))
    : (M = t[15]);
  let N = te(Mn, M),
    ee = pe(N?.historyRequest$ ?? On),
    P;
  t[16] !== n || t[17] !== E
    ? ((P = { conversationId: n, libraryFileId: E }),
      (t[16] = n),
      (t[17] = E),
      (t[18] = P))
    : (P = t[18]);
  let F = z(kn, P),
    I;
  t[19] !== n || t[20] !== E
    ? ((I = { conversationId: n, libraryFileId: E }),
      (t[19] = n),
      (t[20] = E),
      (t[21] = I))
    : (I = t[21]);
  let L = z(rr, I),
    R = z(et, S),
    B = z(it, S),
    V = F?.messageId === f && F.instanceId === l,
    H = R || (T?.mode !== `collapsed` && V && L == null),
    U = pe(H && N != null ? N.state$ : Dn),
    [W, G] = (0, nr.useState)(null);
  if (N == null || T == null || C == null || O == null) return i;
  let K = T.result,
    q = K?.fileName ?? T.writingBlock?.title ?? g,
    ne;
  t[22] !== n ||
  t[23] !== S ||
  t[24] !== l ||
  t[25] !== f ||
  t[26] !== T.libraryFileId ||
  t[27] !== m ||
  t[28] !== C ||
  t[29] !== q ||
  t[30] !== _
    ? ((ne = {
        conversationId: n,
        editorKey: S,
        libraryFileId: T.libraryFileId,
        messageId: f,
        serverConversationId: C,
        title: q,
        turnId: _,
        variant: `document`,
        writingBlockId: l,
        writingBlockIndex: m,
      }),
      (t[22] = n),
      (t[23] = S),
      (t[24] = l),
      (t[25] = f),
      (t[26] = T.libraryFileId),
      (t[27] = m),
      (t[28] = C),
      (t[29] = q),
      (t[30] = _),
      (t[31] = ne))
    : (ne = t[31]);
  let J = ne,
    re;
  t[32] !== b ||
  t[33] !== n ||
  t[34] !== J ||
  t[35] !== O ||
  t[36] !== x ||
  t[37] !== L ||
  t[38] !== T.libraryFileId ||
  t[39] !== y ||
  t[40] !== C ||
  t[41] !== N ||
  t[42] !== q
    ? ((re = (e) => {
        if (x == null) return;
        (L == null ? null : y.get(nt, L.editorKey))?.onClose();
        let t = y.get(at, n)?.latestByLibraryFileId.get(T.libraryFileId),
          r = L ?? J;
        (L == null &&
          t?.resourceUpdate != null &&
          (r = {
            ...J,
            editorKey: `${n}\npatch\n${t.messageId}\n${t.resourceUpdate.presentation.instance_id}`,
            messageId: t.messageId,
            title: t.fileName ?? q,
            writingBlockId: t.resourceUpdate.presentation.instance_id,
            writingBlockIndex: void 0,
          }),
          b.query
            .fetch(Qt, {
              libraryFileId: T.libraryFileId,
              requestedVersionNumber: e,
              serverConversationId: C,
            })
            .catch(Xn),
          y.set(N.historySelectedVersion$, e),
          y.set(N.historyRequest$, {
            versionNumber: e,
            requestId: crypto.randomUUID(),
          }),
          ht(b, O, `version-history`),
          st(y, r),
          y
            .get(oe)
            .trackCounter(
              Ne.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_OPENED,
            ));
      }),
      (t[32] = b),
      (t[33] = n),
      (t[34] = J),
      (t[35] = O),
      (t[36] = x),
      (t[37] = L),
      (t[38] = T.libraryFileId),
      (t[39] = y),
      (t[40] = C),
      (t[41] = N),
      (t[42] = q),
      (t[43] = re))
    : (re = t[43]);
  let ie = re,
    Y;
  t[44] !== L || t[45] !== y || t[46] !== ie
    ? ((Y = (e) => {
        L != null && y.get(nt, L.editorKey)?.hasPendingEdits
          ? G({ versionNumber: e })
          : ie(e);
      }),
      (t[44] = L),
      (t[45] = y),
      (t[46] = ie),
      (t[47] = Y))
    : (Y = t[47]);
  let se = Y,
    ce = K == null ? 0 : K.currentVersionNumber,
    le;
  t[48] !== x || t[49] !== se || t[50] !== ce
    ? ((le = x == null || ce == null ? void 0 : () => se(ce)),
      (t[48] = x),
      (t[49] = se),
      (t[50] = ce),
      (t[51] = le))
    : (le = t[51]);
  let ue = le,
    de;
  t[52] !== ue || t[53] !== K || t[54] !== q
    ? ((de = (0, $.jsx)(Lt, { result: K, title: q, onView: ue })),
      (t[52] = ue),
      (t[53] = K),
      (t[54] = q),
      (t[55] = de))
    : (de = t[55]);
  let X = de,
    fe = W != null,
    me;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = () => G(null)), (t[56] = me))
    : (me = t[56]);
  let ge;
  t[57] !== W || t[58] !== ie
    ? ((ge = () => {
        W != null && (ie(W.versionNumber), G(null));
      }),
      (t[57] = W),
      (t[58] = ie),
      (t[59] = ge))
    : (ge = t[59]);
  let _e;
  t[60] !== fe || t[61] !== ge
    ? ((_e = (0, $.jsx)(Jt, { open: fe, onCancel: me, onConfirm: ge })),
      (t[60] = fe),
      (t[61] = ge),
      (t[62] = _e))
    : (_e = t[62]);
  let Z = _e;
  if (T.mode === `collapsed` && !R) {
    let e;
    return (
      t[63] !== Z || t[64] !== X
        ? ((e = (0, $.jsxs)($.Fragment, { children: [X, Z] })),
          (t[63] = Z),
          (t[64] = X),
          (t[65] = e))
        : (e = t[65]),
      e
    );
  }
  if (!R && L != null && V) {
    let e;
    t[66] === q
      ? (e = t[67])
      : ((e = q ?? (0, $.jsx)(Qn, {})), (t[66] = q), (t[67] = e));
    let n;
    return (
      t[68] !== L.editorKey || t[69] !== e
        ? ((n = (0, $.jsx)(Zn, { editorKey: L.editorKey, title: e })),
          (t[68] = L.editorKey),
          (t[69] = e),
          (t[70] = n))
        : (n = t[70]),
      n
    );
  }
  if (!R && !V) {
    let e;
    t[71] === q
      ? (e = t[72])
      : ((e = q ?? (0, $.jsx)(Qn, {})), (t[71] = q), (t[72] = e));
    let n;
    return (
      t[73] === e
        ? (n = t[74])
        : ((n = (0, $.jsx)(Ht, { title: e })), (t[73] = e), (t[74] = n)),
      n
    );
  }
  if (U == null) return i;
  if (U.content == null && !R) {
    let e;
    t[75] !== U.error || t[76] !== X
      ? ((e = U.error === `load` ? X : (0, $.jsx)($n, {})),
        (t[75] = U.error),
        (t[76] = X),
        (t[77] = e))
      : (e = t[77]);
    let n;
    t[78] !== N || t[79] !== U.error
      ? ((n =
          U.error === `load`
            ? (0, $.jsx)(er, { onRetry: () => N.document.retry() })
            : null),
        (t[78] = N),
        (t[79] = U.error),
        (t[80] = n))
      : (n = t[80]);
    let r;
    return (
      t[81] !== Z || t[82] !== e || t[83] !== n
        ? ((r = (0, $.jsxs)($.Fragment, { children: [e, n, Z] })),
          (t[81] = Z),
          (t[82] = e),
          (t[83] = n),
          (t[84] = r))
        : (r = t[84]),
      r
    );
  }
  let ve;
  t[85] !== n || t[86] !== y
    ? ((ve = () => Tn(y, n)), (t[85] = n), (t[86] = y), (t[87] = ve))
    : (ve = t[87]);
  let ye = ve,
    be = v || j,
    xe = T.writingBlock?.metadata,
    Se;
  t[88] === xe
    ? (Se = t[89])
    : ((Se = {
        bcc: void 0,
        cc: void 0,
        recipient: void 0,
        subject: void 0,
        writingBlockMetadata: xe,
      }),
      (t[88] = xe),
      (t[89] = Se));
  let Ce = Se,
    we;
  t[90] !== b || t[91] !== O
    ? ((we = () => {
        mt(b, O, `version-history`);
      }),
      (t[90] = b),
      (t[91] = O),
      (t[92] = we))
    : (we = t[92]);
  let Te = we,
    Ee;
  if (t[93] !== V || t[94] !== T.mode || t[95] !== X || t[96] !== q) {
    if (T.mode === `collapsed`) Ee = X;
    else if (!V) {
      let e;
      (t[98] === q
        ? (e = t[99])
        : ((e = q ?? (0, $.jsx)(Qn, {})), (t[98] = q), (t[99] = e)),
        (Ee = (0, $.jsx)(Ht, { title: e })));
    }
    ((t[93] = V), (t[94] = T.mode), (t[95] = X), (t[96] = q), (t[97] = Ee));
  } else Ee = t[97];
  let De;
  t[100] !== k?.accessory ||
  t[101] !== Te ||
  t[102] !== n ||
  t[103] !== O ||
  t[104] !== ee ||
  t[105] !== be ||
  t[106] !== T.libraryFileId ||
  t[107] !== C ||
  t[108] !== N ||
  t[109] !== U.content ||
  t[110] !== U.error ||
  t[111] !== X
    ? (ee != null && k?.accessory === `version-history`
        ? (De = (0, $.jsx)(
            In,
            {
              conversationId: n,
              isStreaming: be,
              libraryFileId: T.libraryFileId,
              ownerId: O,
              requestedVersionNumber: ee.versionNumber,
              serverConversationId: C,
              session: N,
              onClose: Te,
            },
            ee.requestId,
          ))
        : (U.content ?? (De = U.error === `load` ? X : (0, $.jsx)($n, {}))),
      (t[100] = k?.accessory),
      (t[101] = Te),
      (t[102] = n),
      (t[103] = O),
      (t[104] = ee),
      (t[105] = be),
      (t[106] = T.libraryFileId),
      (t[107] = C),
      (t[108] = N),
      (t[109] = U.content),
      (t[110] = U.error),
      (t[111] = X),
      (t[112] = De))
    : (De = t[112]);
  let Oe = U.content ?? ``,
    Ae;
  t[113] === U.externalUpdateKey
    ? (Ae = t[114])
    : ((Ae = { key: U.externalUpdateKey }),
      (t[113] = U.externalUpdateKey),
      (t[114] = Ae));
  let je = U.versionNumber != null && !U.loading && !U.restoring && !be,
    Me;
  t[115] === ye
    ? (Me = t[116])
    : ((Me = () => void ye().catch(Yn)), (t[115] = ye), (t[116] = Me));
  let Pe;
  t[117] === N.document
    ? (Pe = t[118])
    : ((Pe = (e) => N.document.edit(e)), (t[117] = N.document), (t[118] = Pe));
  let Fe;
  t[119] !== Te ||
  t[120] !== Ee ||
  t[121] !== J ||
  t[122] !== S ||
  t[123] !== Ce ||
  t[124] !== ye ||
  t[125] !== o ||
  t[126] !== l ||
  t[127] !== B ||
  t[128] !== be ||
  t[129] !== f ||
  t[130] !== p ||
  t[131] !== T.libraryFileId ||
  t[132] !== T.writingBlock ||
  t[133] !== De ||
  t[134] !== se ||
  t[135] !== K ||
  t[136] !== C ||
  t[137] !== N.document ||
  t[138] !== U.content ||
  t[139] !== U.error ||
  t[140] !== U.loading ||
  t[141] !== U.restoring ||
  t[142] !== U.versionNumber ||
  t[143] !== h ||
  t[144] !== q
    ? ((Fe = (e) =>
        (0, $.jsx)(yn, {
          closeTabOnUnmount: !1,
          collapsedContent: Ee,
          context: e,
          document: J,
          editorKey: U.content == null ? void 0 : S,
          emailMetadata: Ce,
          isReadOnly: U.versionNumber == null || U.loading || U.restoring,
          isStreaming: be,
          librarySaveControls: { ...o, libraryFileId: T.libraryFileId },
          messageId: f,
          onBeforeDocumentExport: ye,
          onOpenVersionHistory: () => se(null),
          onPreviewClose: Te,
          previewContent: De,
          onSuggestedFollowup: p,
          auxiliaryContent:
            !B || U.error == null
              ? void 0
              : (0, $.jsx)(er, {
                  onRetry:
                    U.error === `save`
                      ? () => {
                          ye().catch(Jn);
                        }
                      : () => N.document.retry(),
                }),
          serverConversationId: C,
          suggestedFollowupIneligibilityReason: h,
          showMagicEditAction: !0,
          title: q,
          userEditedWritingBlock:
            K == null && T.writingBlock != null && T.writingBlock.edited !== !1,
          variant: `document`,
          writingBlockId: l,
          writingBlockIndex: T.writingBlock?.index ?? 0,
        })),
      (t[119] = Te),
      (t[120] = Ee),
      (t[121] = J),
      (t[122] = S),
      (t[123] = Ce),
      (t[124] = ye),
      (t[125] = o),
      (t[126] = l),
      (t[127] = B),
      (t[128] = be),
      (t[129] = f),
      (t[130] = p),
      (t[131] = T.libraryFileId),
      (t[132] = T.writingBlock),
      (t[133] = De),
      (t[134] = se),
      (t[135] = K),
      (t[136] = C),
      (t[137] = N.document),
      (t[138] = U.content),
      (t[139] = U.error),
      (t[140] = U.loading),
      (t[141] = U.restoring),
      (t[142] = U.versionNumber),
      (t[143] = h),
      (t[144] = q),
      (t[145] = Fe))
    : (Fe = t[145]);
  let Ie;
  t[146] !== S ||
  t[147] !== Ce ||
  t[148] !== T.libraryFileId ||
  t[149] !== N.proseMirrorStore ||
  t[150] !== Oe ||
  t[151] !== Ae ||
  t[152] !== je ||
  t[153] !== Me ||
  t[154] !== Pe ||
  t[155] !== Fe ||
  t[156] !== q
    ? ((Ie = (0, $.jsx)(At, {
        content: Oe,
        editorKey: S,
        emailMetadata: Ce,
        externalContentUpdate: Ae,
        isEditable: je,
        libraryFileId: T.libraryFileId,
        onBlur: Me,
        onContentChange: Pe,
        proseMirrorStore: N.proseMirrorStore,
        render: Fe,
        testId: `chatgpt-writing-block`,
        title: q,
        variant: `document`,
      })),
      (t[146] = S),
      (t[147] = Ce),
      (t[148] = T.libraryFileId),
      (t[149] = N.proseMirrorStore),
      (t[150] = Oe),
      (t[151] = Ae),
      (t[152] = je),
      (t[153] = Me),
      (t[154] = Pe),
      (t[155] = Fe),
      (t[156] = q),
      (t[157] = Ie))
    : (Ie = t[157]);
  let Le;
  return (
    t[158] !== Z || t[159] !== Ie
      ? ((Le = (0, $.jsxs)($.Fragment, { children: [Ie, Z] })),
        (t[158] = Z),
        (t[159] = Ie),
        (t[160] = Le))
      : (Le = t[160]),
    Le
  );
}
function Jn() {}
function Yn() {}
function Xn() {}
function Zn(e) {
  let t = (0, tr.c)(3),
    { editorKey: n, title: r } = e,
    i = z(nt, n),
    a;
  return (
    t[0] !== i?.inlineContent || t[1] !== r
      ? ((a = i?.inlineContent ?? (0, $.jsx)(Ht, { title: r })),
        (t[0] = i?.inlineContent),
        (t[1] = r),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
function Qn() {
  let e = (0, tr.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(b, {
          id: `codex.writingBlock.library.document`,
          defaultMessage: `Document`,
          description: `Fallback name for a Library writing block without a document title`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function $n() {
  let e = (0, tr.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(be, {
          className: `text-secondary`,
          padding: `offset`,
          children: (0, $.jsxs)(`span`, {
            className: `flex items-center gap-2 select-none`,
            role: `status`,
            children: [
              (0, $.jsx)(u, { className: `icon-xs` }),
              (0, $.jsx)(b, {
                id: `codex.writingBlock.library.loading`,
                defaultMessage: `Loading document…`,
                description: `Status while the current saved content of a Library writing block is loading`,
              }),
            ],
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function er(e) {
  let t = (0, tr.c)(2),
    { onRetry: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(be, {
          className: `text-secondary`,
          padding: `offset`,
          children: (0, $.jsx)(`span`, {
            className: `select-none`,
            role: `alert`,
            children: (0, $.jsx)(b, {
              id: `codex.writingBlock.library.syncError`,
              defaultMessage: `Couldn’t sync this document · <retry>Try again</retry>`,
              description: `A Library writing block could not load or save its current content. Local changes remain in the editor. The retry link repeats the failed operation`,
              values: {
                retry: (e) =>
                  (0, $.jsx)(y, {
                    className: `inline-flex`,
                    color: `ghostTertiary`,
                    size: `inline`,
                    onClick: n,
                    children: e,
                  }),
              },
            }),
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var tr, nr, $, rr, ir;
function ar() {
  return (ar = e(() => {
    ((tr = ce()),
      Xt(),
      Ie(),
      se(),
      ue(),
      G(),
      (nr = B()),
      x(),
      I(),
      Se(),
      Y(),
      Ee(),
      rt(),
      bt(),
      w(),
      X(),
      m(),
      Ct(),
      Bt(),
      Oe(),
      Ye(),
      qe(),
      R(),
      g(),
      S(),
      l(),
      kt(),
      wn(),
      Vt(),
      vn(),
      qt(),
      ct(),
      Nt(),
      Vn(),
      tn(),
      dt(),
      Nn(),
      It(),
      ($ = U()),
      (rr = C(c, ({ conversationId: e, libraryFileId: t }, { get: n }) =>
        t == null
          ? null
          : (n(lt).find(
              (r) =>
                r.conversationId === e &&
                (r.libraryFileId === t ||
                  n(tt, {
                    conversationId: e,
                    messageId: r.messageId,
                    instanceId: r.writingBlockId,
                    refIndex: r.writingBlockIndex,
                  })?.libraryFileId === t),
            ) ?? null),
      )),
      (ir = k(Yt, {
        suspendToParent: !0,
        errorFallback: ({ renderFrame: e, title: t }) =>
          e?.(
            {
              title: t,
              children: (0, $.jsx)(b, {
                id: `library.multiplayer.inlineLoadFailed`,
                defaultMessage: `Unable to load this note. Reload to try again`,
                description: `Error when a collaborative Library note in a conversation fails to load its editor`,
              }),
            },
            !1,
          ),
      })));
  }))();
}
export { wn as i, ar as n, yn as r, Hn as t };
//# sourceMappingURL=writing-block-8689b7e0605f.js.map
