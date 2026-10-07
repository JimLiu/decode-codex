import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as r,
  Bvt as i,
  DCt as a,
  Din as o,
  E5 as s,
  FG as c,
  GJt as l,
  GS as u,
  Gdn as d,
  Gjt as f,
  Gvt as p,
  HMt as m,
  Hcn as ee,
  JJt as h,
  Jw as g,
  KJt as _,
  Kw as v,
  ME as y,
  Nin as b,
  OCt as x,
  Oin as te,
  PE as S,
  PG as C,
  QMt as w,
  QT as T,
  R7t as ne,
  Rin as re,
  Ry as ie,
  Sdn as ae,
  T8 as oe,
  US as se,
  Ucn as ce,
  W7t as E,
  WMt as D,
  WS as le,
  Wjt as O,
  XT as ue,
  YS as k,
  Yw as A,
  ZS as de,
  _7t as fe,
  _T as pe,
  _Yt as me,
  bx as he,
  bz as ge,
  cfn as j,
  dYt as _e,
  dun as ve,
  dw as M,
  eC as ye,
  eln as N,
  f7t as be,
  g6 as xe,
  gYt as Se,
  iT as Ce,
  kAt as P,
  m7t as we,
  m9t as Te,
  pz as Ee,
  q4 as De,
  qJt as Oe,
  rz as ke,
  sfn as F,
  tC as Ae,
  tet as je,
  uYt as Me,
  udn as I,
  uw as L,
  vtt as Ne,
  y7t as Pe,
  zy as Fe,
} from "./app-shared-122c56612a72.js";
import {
  CJ as Ie,
  Cst as Le,
  DV as Re,
  EV as ze,
  GTn as Be,
  HTn as R,
  Jf as Ve,
  KTn as He,
  Mqt as Ue,
  OV as We,
  PMn as Ge,
  Q7 as Ke,
  SMn as qe,
  Sst as z,
  UTn as Je,
  WTn as Ye,
  X7 as Xe,
  XL as Ze,
  Yf as Qe,
  Z7 as $e,
  ZL as et,
  a2t as B,
  afn as tt,
  bst as nt,
  cfn as rt,
  d9 as it,
  dst as at,
  dxt as ot,
  efn as st,
  f9 as ct,
  fTn as lt,
  fst as ut,
  fxt as dt,
  hxt as ft,
  jfn as pt,
  jqt as mt,
  lfn as ht,
  lxt as V,
  mln as gt,
  mxt as _t,
  o2t as vt,
  pTn as yt,
  sfn as bt,
  t9 as xt,
  uEn as St,
  uTn as Ct,
  uxt as wt,
  vln as Tt,
  wJ as Et,
  wMn as Dt,
  wst as Ot,
  xst as kt,
  yst as At,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ar as jt,
  Cr as Mt,
  Dr as Nt,
  Lo as Pt,
  Or as Ft,
  Ro as It,
  Sr as Lt,
  kr as Rt,
} from "./app-primary-1a9a7a89414a.js";
import { t as zt } from "./library-file-display-title-92397dfb60f6.js";
import {
  i as H,
  n as Bt,
  r as U,
  t as Vt,
} from "./library-account-selection-b68e5f302854.js";
import { n as W, t as Ht } from "./library-file-thumbnail-821fa6e44ca1.js";
var Ut = n((e, t) => {
  var n = ve(),
    r = Ge();
  function i(e) {
    return r(n(e).toLowerCase());
  }
  t.exports = i;
});
function Wt({ provider: e, connectorLinks: t }) {
  return kt(e, t, !0).flatMap((t) =>
    t.accountKey == null
      ? []
      : [{ ...t, provider: e, externalAccountKey: t.accountKey }],
  );
}
function Gt({
  availableProviders: e,
  baseSelectedProviders: t,
  accountFilterOptions: n,
  accountSelection: r,
}) {
  let i = new Set(),
    a = {};
  for (let o of e) {
    if (!Kt(o)) continue;
    let e = n.filter((e) => e.provider === o),
      s = r?.[o];
    if (e.length <= 1 && s == null) continue;
    i.add(o);
    let c = new Set(
        e
          .filter(
            ({ externalAccountKey: e }) =>
              t.includes(o) && (s == null || s.includes(e)),
          )
          .map(({ id: e }) => e),
      ),
      { externalAccountKeys: l } = z(e, c);
    a[o] = l?.[o] ?? [];
  }
  let o = t.filter((e) => !Kt(e) || !i.has(e) || (a[e]?.length ?? 0) > 0),
    s = H(
      i.size > 0
        ? Object.fromEntries(
            [...i].filter((e) => o.includes(e)).map((e) => [e, a[e] ?? []]),
          )
        : void 0,
    ),
    c = e.flatMap((e) =>
      Kt(e) && i.has(e)
        ? n.filter((t) => t.provider === e)
        : [{ id: e, provider: e }],
    ),
    l = c
      .filter((e) =>
        e.externalAccountKey == null
          ? o.includes(e.provider)
          : Kt(e.provider) && a[e.provider]?.includes(e.externalAccountKey),
      )
      .map((e) => e.id);
  return {
    availableProviderOptions: c,
    externalAccountKeys: s,
    externalAccountKeysKey: s == null ? void 0 : JSON.stringify(s),
    selectedExternalAccountKeys: a,
    selectedProviderOptionIds: l,
    selectedProviders: o,
    accountProviders: i,
  };
}
function Kt(e) {
  return Vt.some((t) => t === e);
}
function qt() {
  return (qt = e(() => {
    (U(), Le());
  }))();
}
function Jt({
  availableProviders: e,
  pendingProviders: t,
  persistedProviders: n,
  pickerProviders: r,
  selection: i,
  isLoading: a,
}) {
  let o = e.filter((e) => e === `box` || e === `dropbox`),
    s = r != null && r.length > 0 && r.every((e) => t.includes(e)),
    c = ((a || o.length === 0) && !s ? n : (r ?? [...n, ...o])).filter(
      (t) => e.includes(t) || (a && G(t)) || s,
    ),
    l = c.length > 0 ? c : [`native`],
    u = [...l, ...e.filter((e) => !Xt(e))],
    d = i ?? u,
    f = d.filter(Xt),
    p = f.length > 0 ? f : d,
    m = p.length > 0 && p.every((e) => t.includes(e)),
    ee = i?.filter((n) => e.includes(n) || (m && t.includes(n))) ?? u;
  return {
    selectedProviders: ee.length > 0 || i?.length === 0 ? ee : l,
    shouldWaitForProviders: m,
  };
}
function Yt(e, t, n) {
  if (!Xt(t)) return;
  let r = n.filter(Xt);
  r.length !== 0 &&
    Te(e, (e) => {
      e.set($t, r);
      let n = r.filter(G);
      G(t) && n.length > 0 && e.set(Qt, n);
    });
}
function G(e) {
  return e === `native` || e === `google_drive`;
}
function Xt(e) {
  return G(e) || e === `box` || e === `dropbox`;
}
var Zt, Qt, $t;
function en() {
  return (en = e(() => {
    (be(),
      I(),
      _(),
      a(),
      (Zt = [`native`, `google_drive`]),
      (Qt = x(`library-picker-recent-providers`, Zt, {
        coerceStoredValue(e) {
          let t = ae(d()).safeParse(e),
            n = Zt.filter((e) => t.data?.includes(e));
          return n.length > 0 ? n : Zt;
        },
      })),
      ($t = E(l, () => null)));
  }))();
}
function tn(e) {
  let t = (0, Pn.c)(23),
    n = re(),
    { accountId: r, userId: i } = c(),
    a;
  t[0] !== r || t[1] !== i
    ? ((a = JSON.stringify([r, i])), (t[0] = r), (t[1] = i), (t[2] = a))
    : (a = t[2]);
  let o = a,
    s;
  t[3] === o
    ? (s = t[4])
    : ((s = { scopeKey: o, selection: null }), (t[3] = o), (t[4] = s));
  let [l, u] = (0, q.useState)(s);
  l.scopeKey !== o && u({ scopeKey: o, selection: null });
  let d = l.scopeKey === o ? l.selection : null,
    [f, p] = (0, q.useState)(`list`),
    [m, ee] = (0, q.useState)(null),
    h;
  t[5] === e.onCloseAutoFocus
    ? (h = t[6])
    : ((h = { onCloseAutoFocus: e.onCloseAutoFocus }),
      (t[5] = e.onCloseAutoFocus),
      (t[6] = h));
  let g;
  t[7] === n
    ? (g = t[8])
    : ((g = n.formatMessage({
        id: `libraryPicker.close`,
        defaultMessage: `Close`,
        description: `Accessible label for closing the Add from library dialog`,
      })),
      (t[7] = n),
      (t[8] = g));
  let _;
  t[9] === o
    ? (_ = t[10])
    : ((_ = (e) => u({ scopeKey: o, selection: e })), (t[9] = o), (t[10] = _));
  let v;
  t[11] !== d || t[12] !== e || t[13] !== m || t[14] !== _ || t[15] !== f
    ? ((v = (0, J.jsx)(nn, {
        ...e,
        accountSelection: d,
        providerSelection: m,
        viewMode: f,
        onAccountSelectionChange: _,
        onProviderSelectionChange: ee,
        onViewModeChange: p,
      })),
      (t[11] = d),
      (t[12] = e),
      (t[13] = m),
      (t[14] = _),
      (t[15] = f),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== e.onOpenChange ||
    t[18] !== e.open ||
    t[19] !== h ||
    t[20] !== g ||
    t[21] !== v
      ? ((y = (0, J.jsx)(de, {
          contentProps: h,
          dialogCloseLabel: g,
          open: e.open,
          size: `xwide`,
          variant: `chatgpt`,
          onOpenChange: e.onOpenChange,
          children: v,
        })),
        (t[17] = e.onOpenChange),
        (t[18] = e.open),
        (t[19] = h),
        (t[20] = g),
        (t[21] = v),
        (t[22] = y))
      : (y = t[22]),
    y
  );
}
function nn(e) {
  let t = (0, Pn.c)(131),
    {
      acceptsFile: n,
      accountSelection: a,
      allowMountedLibraryLiveReferences: o,
      analytics: d,
      attachmentTarget: f,
      categories: p,
      attachments: m,
      attachedFileIds: _,
      attachedLibraryFileIds: x,
      attachedFileCount: te,
      conversationId: S,
      disabled: C,
      providerSelection: w,
      open: T,
      onAccountSelectionChange: ne,
      onProviderSelectionChange: ae,
      onOpenChange: oe,
      onAttachFiles: ce,
      onAttachItems: E,
      sharedAttachmentState: k,
      skipChatAttachmentLimits: A,
      selectionMode: de,
      onUploadFiles: pe,
      onViewModeChange: he,
      viewMode: j,
    } = e,
    ve = o !== void 0 && o,
    M = f === void 0 ? `chat` : f,
    N = C !== void 0 && C,
    be = A !== void 0 && A,
    Se = de === void 0 ? `multiple` : de,
    Ce = we(l),
    P = Tt(),
    Te = fe(S === void 0 ? null : pt, S ?? null),
    Oe = fe(S === void 0 ? null : st, S ?? null),
    ke = Pe(ut),
    F = re(),
    Ae = me(),
    Me = Pe(Ln),
    { accountId: I, userId: L } = c(),
    Ne = D(`3001618585`),
    Fe = D(`3224986812`),
    Le = D(`2060455659`),
    Re = D(`2561885426`),
    Be = D(`523386142`),
    Ve = D(`3583034603`),
    Ue = Pe(Ot),
    We = fe(r, `283315982`),
    Ge = Pe(At),
    z = D(`3941040396`),
    Je = Pe(Ee),
    Ye = Pe(ge),
    Xe = fe(r, `chatgpt-global-search-files-index-first`),
    Ze = M === `chat` && Je,
    Qe;
  Ze && (Xe ? (Qe = `files`) : Ye && (Qe = `space`));
  let $e = M === `chat` && (z || Ze),
    et = Ze ? { includePages: !0, spaceSearchSource: Qe } : {},
    B = T && M === `chat` && z && I != null && L != null,
    nt;
  t[0] !== I || t[1] !== L
    ? ((nt = qe({ accountId: I, userId: L })),
      (t[0] = I),
      (t[1] = L),
      (t[2] = nt))
    : (nt = t[2]);
  let at = nt,
    ct;
  t[3] !== at || t[4] !== B
    ? ((ct = { ...at, enabled: B, staleTime: O.FIVE_MINUTES }),
      (t[3] = at),
      (t[4] = B),
      (t[5] = ct))
    : (ct = t[5]);
  let { data: dt, error: ht, isFetching: V } = _e(ct),
    gt = B && !V && ht == null ? dt : void 0,
    _t = (0, q.useId)(),
    bt = ot({
      connectorLinks: gt,
      googleDriveEnabled: Ne,
      boxEnabled: Fe,
      dropboxEnabled: Le,
      sharePointEnabled: Be,
      oneDriveEnabled: Ve,
    }),
    xt;
  t[6] !== We || t[7] !== Ue || t[8] !== B
    ? ((xt = (e) => B && (e === `google_drive` ? We : Ue.has(e))),
      (t[6] = We),
      (t[7] = Ue),
      (t[8] = B),
      (t[9] = xt))
    : (xt = t[9]);
  let St = Vt.filter(xt),
    Ct = JSON.stringify([
      I,
      L,
      Bt({ accountId: I, accountUserId: L, connectorLinks: dt }),
      bt,
      St,
      [...Ge].sort(),
      B,
      V,
      ht == null,
    ]),
    wt;
  t[10] === gt
    ? (wt = t[11])
    : ((wt = (e) => Wt({ provider: e, connectorLinks: gt ?? [] })),
      (t[10] = gt),
      (t[11] = wt));
  let Et = St.flatMap(wt),
    Dt =
      a == null
        ? null
        : Object.fromEntries(
            St.flatMap((e) => (a[e] == null ? [] : [[e, a[e]]])),
          ),
    kt = Pe(Qt),
    jt = Pe($t),
    Nt = Jt({
      availableProviders: bt,
      pendingProviders:
        B && V
          ? [
              ...(Ne ? [`google_drive`] : []),
              ...(Fe ? [`box`] : []),
              ...(Le ? [`dropbox`] : []),
            ]
          : [],
      persistedProviders: Ne ? kt : [`native`],
      pickerProviders: jt,
      selection: w,
      isLoading: B && V,
    }),
    It = Object.keys(Dt ?? {}).length > 0,
    Lt;
  t[12] !== Ge || t[13] !== It || t[14] !== w
    ? ((Lt = (e) => !Ge.has(e) && (!It || w == null || w.includes(e))),
      (t[12] = Ge),
      (t[13] = It),
      (t[14] = w),
      (t[15] = Lt))
    : (Lt = t[15]);
  let zt = Nt.selectedProviders.filter(Lt),
    H = Gt({
      availableProviders: bt,
      baseSelectedProviders: zt.length === 0 && !It ? [`native`] : zt,
      accountFilterOptions: Et,
      accountSelection: Dt,
    }),
    U = H.selectedProviders,
    [W, Ht] = (0, q.useState)(``),
    Ut;
  t[16] === W ? (Ut = t[17]) : ((Ut = W.trim()), (t[16] = W), (t[17] = Ut));
  let Kt = vt(Ut, 300),
    qt;
  t[18] !== Kt || t[19] !== W
    ? ((qt = W.trim() === `` ? `` : Kt),
      (t[18] = Kt),
      (t[19] = W),
      (t[20] = qt))
    : (qt = t[20]);
  let G = qt,
    Xt = { ...H.externalAccountKeys };
  for (let e of Vt) e !== `google_drive` && Dt?.[e] == null && delete Xt[e];
  let Zt = H.externalAccountKeys;
  G.length > 0 && (Zt = Object.keys(Xt).length > 0 ? Xt : void 0);
  let en = JSON.stringify([Ct, U, H.externalAccountKeysKey]),
    tn = (e) => {
      let t = R(e.id);
      if (t == null || t === `unknown` || t === `onedrive`) return !0;
      let n = Zt?.[t];
      if (n == null) return !0;
      let r = g(e.external_account?.key) ?? v(e.id);
      return r != null && n.includes(r);
    },
    [nn, K] = (0, q.useState)(wn),
    [Fn, Y] = (0, q.useState)(Cn),
    X = M === `chat` && E != null && ke && U.includes(`native`),
    Hn;
  t[21] === Re
    ? (Hn = t[22])
    : ((Hn = (e) => He(e) && (e !== `dropbox` || Re)),
      (t[21] = Re),
      (t[22] = Hn));
  let Un = U.filter(Hn),
    Wn = M === `chat` && E != null && z && Un.length > 0,
    Gn;
  t[23] !== k?.fileIds || t[24] !== k?.folderIds
    ? ((Gn = (e) =>
        (e.kind === `directory` ? k?.folderIds : k?.fileIds)?.has(e.id) === !0),
      (t[23] = k?.fileIds),
      (t[24] = k?.folderIds),
      (t[25] = Gn))
    : (Gn = t[25]);
  let Kn = Gn,
    qn = (e) => {
      let t = R(e.id);
      return t == null
        ? X
        : Wn && tn(e) && e.kind === `directory` && He(t) && Un.includes(t);
    },
    Jn = [...Fn.values()].filter((e) => !Kn(e) && qn(e)),
    [Yn, Xn] = (0, q.useState)(en);
  Yn !== en && (Xn(en), K(new Map()), Y(new Map()));
  let Zn = (e) =>
      (p == null || p.includes(e.library_file_category)) &&
      (n == null || n(e)) &&
      !_?.has(e.id) &&
      !_?.has(e.file_id) &&
      ft(e, U) &&
      tn(e) &&
      (M === `chat` ||
        (e.state === `ready` &&
          (e.access_kind == null || e.access_kind === `owned`) &&
          R(e.file_id) == null)),
    Z = Array.from(nn.values()).filter(Zn),
    Qn = Z.length + Jn.length,
    $n = Z.filter(
      (e) =>
        !m?.some(
          (t) =>
            t.status !== `error` &&
            (t.libraryFileId === e.id ||
              (t.status === `ready` &&
                (t.id === e.file_id || t.mountedLibraryFileId === e.id))),
        ),
    ),
    er = Pt(Ce, m ?? [], $n, ve),
    tr = Jn.filter(Sn).length,
    nr = $n.length + tr,
    rr = te ?? m?.filter(xn).length ?? 0,
    ir = tt({
      currentAttachmentCount: rr + (k?.sharedFileCount ?? 0),
      currentNativeAttachmentCount: m == null ? rr : rt(m),
      maxUploads: Me,
      metadata: Te,
      nowMs: Oe ?? void 0,
      requestedFileCount: nr,
      requestedNativeFileCount: $n.length - er.size,
    }),
    ar = ir.acceptedCount,
    Q = M === `chat` && !be && nr > 0 && (ir.blocked || nr > ar),
    or = new Set(Z.map(bn)),
    sr;
  t[26] !== T || t[27] !== j
    ? ((sr = { open: T, viewMode: j }), (t[26] = T), (t[27] = j), (t[28] = sr))
    : (sr = t[28]);
  let [cr, lr] = (0, q.useState)(sr);
  cr.open !== T && lr({ open: T, viewMode: j });
  let ur = [
      `library-file-picker-files`,
      I,
      L,
      M,
      p,
      z,
      Ze,
      Qe,
      Wn,
      G,
      U.join(`,`),
      Un.join(`,`),
      Ct,
      Zt,
    ],
    {
      data: dr,
      fetchNextPage: fr,
      hasNextPage: pr,
      isError: mr,
      isFetching: hr,
      isFetchingNextPage: gr,
      refetch: _r,
    } = h({
      queryKey: ur,
      enabled:
        T && I != null && L != null && !Nt.shouldWaitForProviders && !(B && V),
      initialPageParam: null,
      staleTime:
        M === `project` && G.length === 0 ? O.TEN_MINUTES : O.FIVE_SECONDS,
      queryFn: async (e) => {
        let { pageParam: t, signal: n } = e,
          r =
            Rt(Ae.getQueryCache().find({ queryKey: ur, exact: !0 })) == null
              ? d?.startLoad(
                  t == null ? `refresh` : `append`,
                  M === `chat` && z ? U : [`native`],
                )
              : void 0;
        try {
          let e = G && $e ? (t?.queryId ?? crypto.randomUUID()) : void 0,
            a;
          if (M === `project` && p == null && G.length === 0)
            a = {
              items: (
                await i.safeGet(`/files/library/recents`, {
                  parameters: { query: { limit: Rn, providers: [`native`] } },
                  signal: n,
                })
              ).items.map(yn),
              cursor: null,
            };
          else if (Wn)
            a = await lt({
              query: G,
              queryId: e,
              cursor: t?.cursor ?? null,
              signal: n,
              limit: Rn,
              providers: U,
              folderProviders: Un,
              externalAccountKeys: Zt,
              ...et,
            });
          else {
            let r = await yt({
              categories: p,
              entrypoint: `composer`,
              query: G,
              queryId: e,
              cursor: t?.cursor.files ?? null,
              signal: n,
              limit: M === `project` ? 10 : Rn,
              providers: $e ? U : void 0,
              externalAccountKeys: Zt,
              ...et,
            });
            a = {
              items: r.items.map(vn),
              isSearchResult: r.isSearchResult,
              partialResults: r.partialResults,
              searchQueryId: r.searchQueryId,
              cursor:
                r.cursor == null ? null : { files: r.cursor, folders: null },
            };
          }
          return (
            n.aborted || r?.({ success: !0, files: a.items.flatMap(_n) }),
            a
          );
        } catch (e) {
          let t = e;
          throw (n.aborted || r?.({ success: !1 }), t);
        }
      },
      getNextPageParam: gn,
    }),
    vr;
  t[29] === G
    ? (vr = t[30])
    : ((vr = (e) => {
        let { pageParam: t, signal: n } = e;
        return Mt(G, t, n);
      }),
      (t[29] = G),
      (t[30] = vr));
  let {
      data: yr,
      fetchNextPage: br,
      hasNextPage: xr,
      isError: Sr,
      isFetching: Cr,
      isFetchingNextPage: wr,
      refetch: Tr,
    } = h({
      queryKey: [`library-picker-shared`, I, L, G],
      enabled: T && X && I != null && L != null,
      initialPageParam: null,
      staleTime: O.FIVE_SECONDS,
      queryFn: vr,
      getNextPageParam: hn,
    }),
    Er = mr || (X && Sr),
    Dr = hr || (X && Cr),
    Or = gr || (X && wr),
    kr = pr || (X && xr),
    Ar = async () => {
      await Promise.all([...(pr ? [fr()] : []), ...(X && xr ? [br()] : [])]);
    },
    jr = async () => {
      await Promise.all([
        Ft(Ae, ur, d, M === `chat` && z ? U : [`native`], () =>
          mr && pr ? fr() : _r(),
        ),
        ...(X ? [Sr && xr ? br() : Tr()] : []),
      ]);
    },
    Mr = dr?.pages.flatMap(mn),
    Nr = Mr?.flatMap(pn),
    Pr = Nr?.filter(Zn),
    Fr = (0, In.default)(
      [
        ...(Mr?.flatMap((e) =>
          e.kind === `folder` && qn(e.folder) ? [e.folder] : [],
        ) ?? []),
        ...(X ? (yr?.pages.flatMap(fn) ?? []) : []),
      ],
      `id`,
    ),
    Ir = (Pr?.length ?? 0) + Fr.length,
    Lr;
  t[31] === W ? (Lr = t[32]) : ((Lr = W.trim()), (t[31] = W), (t[32] = Lr));
  let Rr = Lr !== G || (!mr && Pr == null) || (X && !Sr && yr == null),
    zr = !Rr && Er && Ir === 0,
    Br = !Rr && !zr && !kr && Ir === 0,
    Vr = !Rr && !zr && (Ir > 0 || kr),
    Hr = G.length === 0 ? zn : Bn,
    Ur = (0, q.useEffectEvent)(() =>
      d?.shown(
        cr.viewMode,
        M === `chat` && z ? U : [`native`],
        M === `chat` && z && bt.includes(`google_drive`),
      ),
    ),
    Wr;
  t[33] !== V || t[34] !== T || t[35] !== Ur || t[36] !== B
    ? ((Wr = () => {
        !T || (B && V) || Ur();
      }),
      (t[33] = V),
      (t[34] = T),
      (t[35] = Ur),
      (t[36] = B),
      (t[37] = Wr))
    : (Wr = t[37]);
  let Gr;
  (t[38] !== d || t[39] !== V || t[40] !== T || t[41] !== B
    ? ((Gr = [d, T, B, V]),
      (t[38] = d),
      (t[39] = V),
      (t[40] = T),
      (t[41] = B),
      (t[42] = Gr))
    : (Gr = t[42]),
    (0, q.useEffect)(Wr, Gr));
  let Kr, qr;
  (t[43] !== d || t[44] !== T
    ? ((Kr = () => {
        if (T) return () => d?.dismissed();
      }),
      (qr = [d, T]),
      (t[43] = d),
      (t[44] = T),
      (t[45] = Kr),
      (t[46] = qr))
    : ((Kr = t[45]), (qr = t[46])),
    (0, q.useEffect)(Kr, qr));
  let Jr =
      H.selectedProviderOptionIds.length < H.availableProviderOptions.length,
    Yr = dr?.pages[0]?.isSearchResult === !0,
    Xr;
  t[47] === dr?.pages
    ? (Xr = t[48])
    : ((Xr = dr?.pages.some(dn)), (t[47] = dr?.pages), (t[48] = Xr));
  let Zr = Xr === !0,
    Qr = dr?.pages[0]?.searchQueryId,
    $r = (0, q.useEffectEvent)((e, t) => {
      d?.resultsShown({
        query: G,
        files: e,
        loadedFiles: t,
        sharedItems: Fr,
        hasProviderFilter: Jr,
        hasNextPage: kr,
        isSearchResult: Yr,
        partialResults: Zr,
        searchQueryId: Qr,
      });
    });
  (0, q.useEffect)(() => {
    T && !Rr && !Dr && !Er && Pr != null && Nr != null && $r(Pr, Nr);
  }, [d, G, Pr, kr, Jr, X, Er, Dr, Yr, Nr, T, Zr, Qr, yr, Rr]);
  let ei;
  t[49] !== oe || t[50] !== K || t[51] !== Y
    ? ((ei = (e) => {
        (e || (Ht(``), K(new Map()), Y(new Map())), oe(e));
      }),
      (t[49] = oe),
      (t[50] = K),
      (t[51] = Y),
      (t[52] = ei))
    : (ei = t[52]);
  let ti = ei,
    ni = (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        !(N || Q || Qn === 0) &&
          (Jn.length > 0 && E?.(Jn),
          Z.length > 0 && ce(Z, d?.startAttachment(Z.map(un))),
          ti(!1)));
    },
    ri = (e, t) => {
      if (N) return;
      let n = bt.filter((n) => (n === e ? t : U.includes(n))),
        r = n.length === 0 ? [`native`] : n;
      ((r.length !== U.length || r.some((e) => !U.includes(e))) &&
        d?.providersChanged(e, r),
        K(new Map()),
        Y(new Map()),
        ae(r),
        Yt(Ce, e, r));
    },
    ii = (e, t) => {
      if (N || Ge.has(e.provider)) return;
      let n = Et.find((t) => t.id === e.id);
      if (n == null) {
        ri(e.provider, t);
        return;
      }
      let { provider: r, externalAccountKey: i } = n,
        o = H.selectedExternalAccountKeys[r] ?? [],
        s = Et.filter((e) => e.provider === r)
          .filter((e) =>
            e.externalAccountKey === i ? t : o.includes(e.externalAccountKey),
          )
          .map(ln),
        c = s.length > 0;
      (c || !U.every((e) => e === r)) &&
        (ne({ ...a, [r]: s }),
        K(new Map()),
        Y(new Map()),
        U.includes(r) === c ? ae(U) : ri(r, c));
    },
    ai;
  t[53] !== d ||
  t[54] !== x ||
  t[55] !== rr ||
  t[56] !== k?.fileIds ||
  t[57] !== k?.folderIds ||
  t[58] !== k?.sharedFileCount
    ? ((ai = (e, t, n, r) => {
        d?.selectionChanged({
          item: r,
          changedItems: e,
          selectedCount:
            rr +
            (k?.sharedFileCount ?? 0) +
            (k?.folderIds.size ?? 0) +
            t.length +
            n.length,
          libraryFileIds: [
            ...new Set([
              ...(x ?? []),
              ...(k?.fileIds ?? []),
              ...t.map(cn),
              ...n.filter(sn).map(on),
            ]),
          ],
          folderIds: [
            ...new Set([...(k?.folderIds ?? []), ...n.filter(an).map(rn)]),
          ],
        });
      }),
      (t[53] = d),
      (t[54] = x),
      (t[55] = rr),
      (t[56] = k?.fileIds),
      (t[57] = k?.folderIds),
      (t[58] = k?.sharedFileCount),
      (t[59] = ai))
    : (ai = t[59]);
  let oi = ai,
    si = (e) => {
      if (N || !Zn(e)) return;
      let t = new Map(nn);
      (t.has(e.id)
        ? t.delete(e.id)
        : (Se === `single` && (t.clear(), Y(new Map())), t.set(e.id, e)),
        K(t),
        oi(
          [e],
          Array.from(t.values()).filter(Zn),
          Se === `single` ? [] : Jn,
          e,
        ));
    },
    $ = j === `list` ? `grid` : `list`,
    ci;
  t[60] !== F || t[61] !== $
    ? ((ci =
        $ === `grid`
          ? F.formatMessage({
              id: `libraryPicker.view.grid`,
              defaultMessage: `Grid view`,
              description: `Accessible label for showing files as a grid in the Add from library dialog`,
            })
          : F.formatMessage({
              id: `libraryPicker.view.list`,
              defaultMessage: `List view`,
              description: `Accessible label for showing files as a list in the Add from library dialog`,
            })),
      (t[60] = F),
      (t[61] = $),
      (t[62] = ci))
    : (ci = t[62]);
  let li = ci,
    ui = se,
    di;
  t[63] === P
    ? (di = t[64])
    : ((di = (0, J.jsx)(u, {
        className: `px-5 pt-5`,
        title: (0, J.jsx)(ye, {
          children: P
            ? (0, J.jsx)(b, {
                id: `libraryPicker.title.space`,
                defaultMessage: `Add from Space`,
                description: `Short title for the dialog where a ChatGPT user selects one or more Space files to add to the current chat or project. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              })
            : (0, J.jsx)(b, {
                id: `libraryPicker.title`,
                defaultMessage: `Add from Library`,
                description: `Short title for the dialog where a ChatGPT user selects one or more Library files to add to the current chat or project`,
              }),
        }),
      })),
      (t[63] = P),
      (t[64] = di));
  let fi;
  t[65] !== F || t[66] !== P
    ? ((fi = P
        ? F.formatMessage({
            id: `libraryPicker.search.ariaLabel.space`,
            defaultMessage: `Search Space`,
            description: `Accessible label for the search field in the dialog where a ChatGPT user selects Space files. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : F.formatMessage({
            id: `libraryPicker.search.ariaLabel`,
            defaultMessage: `Search Library`,
            description: `Accessible label for the search field in the dialog where a ChatGPT user selects Library files`,
          })),
      (t[65] = F),
      (t[66] = P),
      (t[67] = fi))
    : (fi = t[67]);
  let pi;
  t[68] !== F || t[69] !== P
    ? ((pi = P
        ? F.formatMessage({
            id: `libraryPicker.search.placeholder.space`,
            defaultMessage: `Search Space`,
            description: `Short placeholder in the search field used to filter Space files before adding them to a chat or project. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : F.formatMessage({
            id: `libraryPicker.search.placeholder`,
            defaultMessage: `Search Library`,
            description: `Short placeholder in the search field used to filter Library files before adding them to a chat or project`,
          })),
      (t[68] = F),
      (t[69] = P),
      (t[70] = pi))
    : (pi = t[70]);
  let mi;
  t[71] !== N || t[72] !== W || t[73] !== fi || t[74] !== pi
    ? ((mi = (0, J.jsx)(it, {
        id: `library-file-picker-search`,
        className: `min-w-0 flex-1`,
        autoFocus: !0,
        inputRole: `searchbox`,
        isClearable: !1,
        label: fi,
        placeholder: pi,
        readOnly: N,
        searchQuery: W,
        variant: `toolbar`,
        onSearchQueryChange: Ht,
      })),
      (t[71] = N),
      (t[72] = W),
      (t[73] = fi),
      (t[74] = pi),
      (t[75] = mi))
    : (mi = t[75]);
  let hi;
  t[76] !== d || t[77] !== $ || t[78] !== he
    ? ((hi = () => {
        (he($), d?.layoutChanged($));
      }),
      (t[76] = d),
      (t[77] = $),
      (t[78] = he),
      (t[79] = hi))
    : (hi = t[79]);
  let gi;
  t[80] === $
    ? (gi = t[81])
    : ((gi = $ === `grid` ? (0, J.jsx)(je, {}) : (0, J.jsx)(s, {})),
      (t[80] = $),
      (t[81] = gi));
  let _i;
  t[82] !== hi || t[83] !== gi || t[84] !== li
    ? ((_i = (0, J.jsx)(y, {
        "aria-label": li,
        color: `ghost`,
        radius: `full`,
        size: `inputIcon`,
        type: `button`,
        onClick: hi,
        children: gi,
      })),
      (t[82] = hi),
      (t[83] = gi),
      (t[84] = li),
      (t[85] = _i))
    : (_i = t[85]);
  let vi;
  t[86] !== _i || t[87] !== li
    ? ((vi = (0, J.jsx)(ue, { tooltipContent: li, children: _i })),
      (t[86] = _i),
      (t[87] = li),
      (t[88] = vi))
    : (vi = t[88]);
  let yi =
      M !== `page` && bt.length > 1
        ? (0, J.jsx)(ze, {
            availableProviders: bt,
            availableProviderOptions: H.availableProviderOptions,
            disabled: N,
            selectedProviders: U,
            selectedProviderOptionIds: H.selectedProviderOptionIds,
            onCheckedChange: ri,
            onOptionCheckedChange: ii,
            onOpen: d?.providerMenuShown,
          })
        : null,
    bi;
  t[89] !== vi || t[90] !== yi
    ? ((bi = (0, J.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1.5`,
        children: [vi, yi],
      })),
      (t[89] = vi),
      (t[90] = yi),
      (t[91] = bi))
    : (bi = t[91]);
  let xi;
  t[92] !== mi || t[93] !== bi
    ? ((xi = (0, J.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2 px-5`,
        children: [mi, bi],
      })),
      (t[92] = mi),
      (t[93] = bi),
      (t[94] = xi))
    : (xi = t[94]);
  let Si;
  t[95] !== d || t[96] !== N || t[97] !== pe
    ? ((Si =
        pe == null
          ? null
          : (0, J.jsx)(`div`, {
              className: `px-5`,
              children: (0, J.jsxs)(y, {
                color: `ghostSecondary`,
                disabled: N,
                onClick: () => {
                  (d?.upload(), pe());
                },
                type: `button`,
                children: [
                  (0, J.jsx)(De, {}),
                  (0, J.jsx)(b, {
                    id: `libraryPicker.uploadFiles`,
                    defaultMessage: `Upload files`,
                    description: `Alternative action in the Library picker that opens the existing project file-upload dialog and closes the Library picker`,
                  }),
                ],
              }),
            })),
      (t[95] = d),
      (t[96] = N),
      (t[97] = pe),
      (t[98] = Si))
    : (Si = t[98]);
  let Ci =
      j === `grid`
        ? `grid min-h-full grid-cols-1 gap-3 py-2 sm:grid-cols-2 lg:grid-cols-3`
        : `flex min-h-full flex-col gap-0.5 py-2`,
    wi = Rr
      ? (0, J.jsx)(Tn, {
          count: Hr,
          loadingLabel: (0, J.jsx)(b, {
            id: `libraryPicker.loading`,
            defaultMessage: `Loading recent files…`,
            description: `Screen-reader-only status announced in the Add from library dialog while recent Library files or search results are loading. The audience is an end user using assistive technology. Keep this as a short, neutral status with no placeholders or formatting.`,
          }),
          viewMode: j,
        })
      : null,
    Ti = zr
      ? (0, J.jsx)(mt, {
          title: P
            ? (0, J.jsx)(b, {
                id: `libraryPicker.error.title.space`,
                defaultMessage: `Unable to load files`,
                description: `Short error-state heading shown to an end user when the Add from space dialog cannot load any files. Keep the tone neutral and concise.`,
              })
            : (0, J.jsx)(b, {
                id: `libraryPicker.error.title`,
                defaultMessage: `Unable to load Library files`,
                description: `Short error-state heading shown to an end user when the Add from library dialog cannot load any files. Keep the tone neutral and concise.`,
              }),
          description: (0, J.jsx)(b, {
            id: `libraryPicker.error.description`,
            defaultMessage: `Try again in a moment`,
            description: `Brief recovery guidance shown below the error heading when the Add from library dialog cannot load files. It reassures the end user that retrying shortly may work.`,
          }),
          actions: (0, J.jsx)(y, {
            color: `outline`,
            onClick: () => {
              jr();
            },
            children: (0, J.jsx)(b, {
              id: `libraryPicker.error.retry`,
              defaultMessage: `Retry`,
              description: `Short button label in the Add from library error state. Activating it retries loading Library files for the end user.`,
            }),
          }),
        })
      : null,
    Ei;
  t[99] !== G.length || t[100] !== Br
    ? ((Ei = Br
        ? (0, J.jsx)(`div`, {
            className: `col-span-full flex min-h-60 flex-1 items-center justify-center px-0 py-6 text-sm text-tertiary`,
            children:
              G.length > 0
                ? (0, J.jsx)(b, {
                    id: `libraryPicker.empty.searchTitle`,
                    defaultMessage: `No matching files`,
                    description: `Concise empty-state message shown to an end user when a search in the Add from library dialog returns no matching files.`,
                  })
                : (0, J.jsx)(b, {
                    id: `libraryPicker.empty.title`,
                    defaultMessage: `No recent files yet`,
                    description: `Concise empty-state message shown to an end user when the Add from library dialog has no recent files to display.`,
                  }),
          })
        : null),
      (t[99] = G.length),
      (t[100] = Br),
      (t[101] = Ei))
    : (Ei = t[101]);
  let Di = Vr
      ? (0, J.jsxs)(J.Fragment, {
          children: [
            Fr.map((e, t) => {
              let n = Fn.has(e.id),
                r = jn(e, gt),
                i = e.kind === `directory` ? e.name : Mn(e, F),
                a = Nn(F, i, R(e.id), r),
                o =
                  N ||
                  Kn(e) ||
                  (!n &&
                    Jn.filter((t) => t.kind === e.kind).length >=
                      10 -
                        (e.kind === `directory`
                          ? (k?.folderIds.size ?? 0)
                          : (k?.sharedFileCount ?? 0))),
                s = () => {
                  if (o) return;
                  let t = new Map(Fn);
                  (t.has(e.id)
                    ? t.delete(e.id)
                    : (Se === `single` && (t.clear(), K(new Map())),
                      t.set(e.id, e)),
                    Y(t),
                    oi(
                      [e],
                      Se === `single` ? [] : Z,
                      [...t.values()].filter((e) => !Kn(e) && qn(e)),
                      e,
                    ));
                };
              return j === `grid`
                ? (0, J.jsx)(
                    On,
                    {
                      accessibleName: a,
                      accountLabel: r,
                      disabled: o,
                      file: e,
                      selected: n,
                      onToggle: s,
                    },
                    e.id,
                  )
                : (0, J.jsx)(
                    Ke,
                    {
                      ariaCurrent: n || void 0,
                      ariaDescribedBy: `${_t}-item-${t}`,
                      ariaLabel: a,
                      compactSecondLine: !0,
                      density: `row`,
                      icon:
                        e.kind === `directory`
                          ? (0, J.jsx)(Dn, { folder: e })
                          : (0, J.jsx)(En, { file: e }),
                      isDisabled: o,
                      isSelected: n,
                      rightText: n ? (0, J.jsx)(xe, {}) : null,
                      rightTextPosition: `center`,
                      secondLine:
                        e.kind === `directory`
                          ? (0, J.jsx)(kn, {
                              id: `${_t}-item-${t}`,
                              accountLabel: r,
                              folder: e,
                            })
                          : (0, J.jsx)(An, {
                              id: `${_t}-item-${t}`,
                              accountLabel: r,
                              file: e,
                            }),
                      title: i,
                      onSelect: s,
                    },
                    e.id,
                  );
            }),
            Pr?.map((e, t) => {
              let n = or.has(e.id),
                r = jn(e, gt),
                i = Mn(e, F),
                a = Nn(F, i, R(e.id), r);
              return j === `grid`
                ? (0, J.jsx)(
                    On,
                    {
                      accessibleName: a,
                      accountLabel: r,
                      disabled: N,
                      file: e,
                      selected: n,
                      onToggle: () => si(e),
                    },
                    e.id,
                  )
                : (0, J.jsx)(
                    Ke,
                    {
                      ariaCurrent: n || void 0,
                      ariaDescribedBy: `${_t}-file-${t}`,
                      ariaLabel: a,
                      compactSecondLine: !0,
                      density: `row`,
                      hasInteractiveContent: !0,
                      icon: (0, J.jsx)(En, { file: e }),
                      isDisabled: N,
                      isSelected: n,
                      rightText: (0, J.jsx)(`span`, {
                        className: ee(
                          `relative flex size-5 shrink-0 items-center justify-center`,
                          !n && `opacity-0`,
                          !n &&
                            !N &&
                            `group-hover:opacity-100 group-focus-within:opacity-100`,
                        ),
                        children: n
                          ? (0, J.jsx)(ie, {
                              className: `pointer-events-auto`,
                              "aria-label": F.formatMessage(Vn.selectFile, {
                                fileDescription: a,
                              }),
                              checked: !0,
                              disabled: N,
                              variant: `overlay`,
                              onCheckedChange: () => si(e),
                            })
                          : (0, J.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `size-5 rounded-full ring-1 ring-border ring-inset`,
                            }),
                      }),
                      rightTextPosition: `center`,
                      secondLine: (0, J.jsx)(An, {
                        id: `${_t}-file-${t}`,
                        accountLabel: r,
                        file: e,
                      }),
                      title: i,
                      onSelect: () => si(e),
                    },
                    e.id,
                  );
            }),
            Er && Ir > 0
              ? (0, J.jsxs)(`div`, {
                  className: `col-span-full flex items-center justify-center gap-2 p-3 text-sm text-chart-red`,
                  children: [
                    (0, J.jsx)(b, {
                      id: `libraryPicker.inlineError`,
                      defaultMessage: `Some results may be stale`,
                      description: `Short inline warning shown to an end user when a later page of results fails to load in the Add from library dialog, while already loaded files remain visible.`,
                    }),
                    (0, J.jsx)(y, {
                      color: `outline`,
                      disabled: Or,
                      size: `toolbar`,
                      onClick: () => {
                        jr();
                      },
                      children: (0, J.jsx)(b, {
                        id: `libraryPicker.inlineErrorRetry`,
                        defaultMessage: `Retry`,
                        description: `Short button label beside the pagination warning in the Add from library dialog. Activating it retries loading more file results.`,
                      }),
                    }),
                  ],
                })
              : null,
            (0, J.jsx)(Ie, {
              hasNextPage: kr && !Er,
              isFetchingNextPage: Or,
              onLoadNextPage: () => {
                Ar();
              },
            }),
          ],
        })
      : null,
    Oi;
  t[102] !== Ci ||
  t[103] !== wi ||
  t[104] !== Ti ||
  t[105] !== Ei ||
  t[106] !== Di
    ? ((Oi = (0, J.jsxs)(`div`, { className: Ci, children: [wi, Ti, Ei, Di] })),
      (t[102] = Ci),
      (t[103] = wi),
      (t[104] = Ti),
      (t[105] = Ei),
      (t[106] = Di),
      (t[107] = Oi))
    : (Oi = t[107]);
  let ki;
  t[108] !== Rr || t[109] !== Oi
    ? ((ki = (0, J.jsx)(`div`, {
        className: `flex min-h-0 flex-1 flex-col`,
        children: (0, J.jsx)(`div`, {
          "aria-busy": Rr,
          className: `min-h-0 flex-1 overflow-y-auto px-5`,
          children: Oi,
        }),
      })),
      (t[108] = Rr),
      (t[109] = Oi),
      (t[110] = ki))
    : (ki = t[110]);
  let Ai;
  t[111] !== M ||
  t[112] !== N ||
  t[113] !== F ||
  t[114] !== Q ||
  t[115] !== ar ||
  t[116] !== oi ||
  t[117] !== Qn ||
  t[118] !== Z ||
  t[119] !== Jn ||
  t[120] !== K ||
  t[121] !== Y
    ? ((Ai =
        Qn > 0
          ? (0, J.jsxs)(le, {
              className: `px-5 pb-5`,
              expandSingleButton: !1,
              children: [
                (0, J.jsx)(`span`, {
                  "aria-live": `polite`,
                  className: `me-auto text-sm text-secondary`,
                  children: (0, J.jsx)(b, {
                    id: `libraryPicker.selectedCount`,
                    defaultMessage: `{count, plural, one {# selected} other {# selected}}`,
                    description: `Compact status in the Add from library dialog footer showing how many files the end user selected. {count} is the integer number of selected Library files and controls pluralization.`,
                    values: { count: Qn },
                  }),
                }),
                (0, J.jsx)(y, {
                  color: `ghost`,
                  type: `button`,
                  onClick: () => {
                    (oi([...Z, ...Jn], [], []), K(new Map()), Y(new Map()));
                  },
                  children: (0, J.jsx)(b, {
                    id: `libraryPicker.cancelSelection`,
                    defaultMessage: `Cancel`,
                    description: `Secondary button label in the Add from library dialog footer. Activating it clears every selected file without closing the dialog.`,
                  }),
                }),
                (0, J.jsx)(ue, {
                  tooltipContent: Q
                    ? (0, J.jsx)(b, {
                        ...Vn.attachmentLimit,
                        values: { max: ar },
                      })
                    : void 0,
                  children: (0, J.jsx)(`span`, {
                    role: Q ? `button` : void 0,
                    "aria-disabled": Q || void 0,
                    tabIndex: Q ? 0 : void 0,
                    "aria-label": Q
                      ? F.formatMessage(Vn.attachmentLimit, { max: ar })
                      : void 0,
                    children: (0, J.jsxs)(y, {
                      "aria-hidden": Q || void 0,
                      color: `primary`,
                      size: `medium`,
                      disabled: N || Q,
                      type: `submit`,
                      children: [
                        M === `page`
                          ? (0, J.jsx)(b, {
                              id: `libraryPicker.addToPage`,
                              defaultMessage: `Add to page`,
                              description: `Primary button label in the Library picker for adding the selected file to the current Page`,
                            })
                          : null,
                        M === `project`
                          ? (0, J.jsx)(b, {
                              id: `libraryPicker.addToProject`,
                              defaultMessage: `Add to project`,
                              description: `Primary button label in the Add from library dialog footer. Activating it adds all selected Library files as sources in the current ChatGPT project.`,
                            })
                          : null,
                        M === `chat`
                          ? (0, J.jsx)(b, {
                              id: `libraryPicker.addToChat`,
                              defaultMessage: `Add to chat`,
                              description: `Primary button label in the Add from library dialog footer. Activating it attaches all selected Library files to the current ChatGPT conversation.`,
                            })
                          : null,
                      ],
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[111] = M),
      (t[112] = N),
      (t[113] = F),
      (t[114] = Q),
      (t[115] = ar),
      (t[116] = oi),
      (t[117] = Qn),
      (t[118] = Z),
      (t[119] = Jn),
      (t[120] = K),
      (t[121] = Y),
      (t[122] = Ai))
    : (Ai = t[122]);
  let ji;
  return (
    t[123] !== ui ||
    t[124] !== ni ||
    t[125] !== di ||
    t[126] !== xi ||
    t[127] !== Si ||
    t[128] !== ki ||
    t[129] !== Ai
      ? ((ji = (0, J.jsxs)(ui, {
          as: `form`,
          className: `h-[560px] gap-4`,
          size: `tall`,
          variant: `chatgpt`,
          onSubmit: ni,
          children: [di, xi, Si, ki, Ai],
        })),
        (t[123] = ui),
        (t[124] = ni),
        (t[125] = di),
        (t[126] = xi),
        (t[127] = Si),
        (t[128] = ki),
        (t[129] = Ai),
        (t[130] = ji))
      : (ji = t[130]),
    ji
  );
}
function rn(e) {
  return e.id;
}
function an(e) {
  return e.kind === `directory`;
}
function on(e) {
  return e.id;
}
function sn(e) {
  return e.kind === `file`;
}
function cn(e) {
  return e.id;
}
function ln(e) {
  return e.externalAccountKey;
}
function un(e) {
  return e.id;
}
function dn(e) {
  return e.partialResults === !0;
}
function fn(e) {
  return e.items;
}
function pn(e) {
  return e.kind === `file` ? [e.file] : [];
}
function mn(e) {
  return e.items;
}
function hn(e) {
  return e.cursor ?? void 0;
}
function gn(e) {
  return e.cursor == null
    ? void 0
    : { cursor: e.cursor, queryId: e.searchQueryId };
}
function _n(e) {
  return e.kind === `file` ? [e.file] : [];
}
function vn(e) {
  return { kind: `file`, file: e };
}
function yn(e) {
  return { kind: `file`, file: e };
}
function bn(e) {
  return e.id;
}
function xn(e) {
  let { status: t } = e;
  return t !== `error`;
}
function Sn(e) {
  return e.kind === `file`;
}
function Cn() {
  return new Map();
}
function wn() {
  return new Map();
}
function Tn(e) {
  let t = (0, Pn.c)(10),
    { count: n, loadingLabel: r, viewMode: i } = e;
  if (i === `grid`) {
    let e;
    t[0] === r
      ? (e = t[1])
      : ((e = (0, J.jsx)(`output`, {
          className: `sr-only col-span-full`,
          children: r,
        })),
        (t[0] = r),
        (t[1] = e));
    let i;
    t[2] === n
      ? (i = t[3])
      : ((i = Array.from({ length: n }).map(K)), (t[2] = n), (t[3] = i));
    let a;
    return (
      t[4] !== e || t[5] !== i
        ? ((a = (0, J.jsxs)(J.Fragment, { children: [e, i] })),
          (t[4] = e),
          (t[5] = i),
          (t[6] = a))
        : (a = t[6]),
      a
    );
  }
  let a;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, J.jsx)(`div`, {
        className: `size-8 shrink-0 rounded-lg bg-text/10`,
      })),
      (t[7] = a))
    : (a = t[7]);
  let o;
  return (
    t[8] === r
      ? (o = t[9])
      : ((o = (0, J.jsx)(Xe, { density: `row`, icon: a, loadingLabel: r })),
        (t[8] = r),
        (t[9] = o)),
    o
  );
}
function K(e, t) {
  return (0, J.jsx)(
    Ve,
    {
      className: `aspect-square w-full rounded-2xl`,
      "aria-hidden": !0,
      variant: `prominent`,
    },
    `library-picker-grid-skeleton-${t}`,
  );
}
function En(e) {
  let t = (0, Pn.c)(18),
    { file: n } = e,
    r;
  t[0] === n.id ? (r = t[1]) : ((r = R(n.id)), (t[0] = n.id), (t[1] = r));
  let i = r,
    a = `name` in n ? n.name : n.file_name,
    o = n.mime_type ?? void 0,
    s = n.cloud_doc_url ?? void 0,
    c;
  t[2] !== n.file_extension ||
  t[3] !== n.id ||
  t[4] !== n.library_artifact_type ||
  t[5] !== i ||
  t[6] !== a ||
  t[7] !== o ||
  t[8] !== s
    ? ((c = (0, J.jsx)(Ze, {
        fileExtension: n.file_extension,
        fileName: a,
        libraryArtifactType: n.library_artifact_type,
        mimeType: o,
        mountedLibraryFileId: n.id,
        provider: i,
        sourceUrl: s,
        style: `row`,
      })),
      (t[2] = n.file_extension),
      (t[3] = n.id),
      (t[4] = n.library_artifact_type),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o),
      (t[8] = s),
      (t[9] = c))
    : (c = t[9]);
  let l;
  t[10] === i
    ? (l = t[11])
    : ((l =
        i == null
          ? null
          : (0, J.jsx)(`span`, {
              className: `pointer-events-none absolute -end-1 -bottom-1 flex size-3 items-center justify-center`,
              children: (0, J.jsx)(Re, { provider: i, size: `badge` }),
            })),
      (t[10] = i),
      (t[11] = l));
  let u;
  t[12] !== c || t[13] !== l
    ? ((u = (0, J.jsxs)(`span`, {
        className: `relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-default bg-surface dark:bg-surface-tertiary`,
        children: [c, l],
      })),
      (t[12] = c),
      (t[13] = l),
      (t[14] = u))
    : (u = t[14]);
  let d;
  return (
    t[15] !== n || t[16] !== u
      ? ((d = (0, J.jsx)(Ht, {
          className: `size-8 shrink-0 rounded-lg object-cover`,
          file: n,
          fallback: u,
        })),
        (t[15] = n),
        (t[16] = u),
        (t[17] = d))
      : (d = t[17]),
    d
  );
}
function Dn(e) {
  let t = (0, Pn.c)(7),
    { folder: n } = e,
    r;
  t[0] === n.id ? (r = t[1]) : ((r = R(n.id)), (t[0] = n.id), (t[1] = r));
  let i = r,
    a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, J.jsx)(oe, {})), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === i
    ? (o = t[4])
    : ((o =
        i == null
          ? null
          : (0, J.jsx)(`span`, {
              className: `pointer-events-none absolute -end-1 -bottom-1 flex size-3 items-center justify-center`,
              children: (0, J.jsx)(Re, { provider: i, size: `badge` }),
            })),
      (t[3] = i),
      (t[4] = o));
  let s;
  return (
    t[5] === o
      ? (s = t[6])
      : ((s = (0, J.jsxs)(`span`, {
          className: `relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-default bg-surface dark:bg-surface-tertiary`,
          children: [a, o],
        })),
        (t[5] = o),
        (t[6] = s)),
    s
  );
}
function On(e) {
  let t = (0, Pn.c)(84),
    {
      accessibleName: n,
      accountLabel: r,
      disabled: i,
      file: a,
      selected: o,
      onToggle: s,
    } = e,
    c = re(),
    l = `kind` in a && a.kind === `directory`,
    u = `name` in a ? a.name : a.file_name,
    d;
  t[0] === a.id ? (d = t[1]) : ((d = R(a.id)), (t[0] = a.id), (t[1] = d));
  let f = d,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    x,
    te,
    S,
    C,
    w,
    T,
    ne,
    ae,
    se;
  if (
    t[2] !== n ||
    t[3] !== i ||
    t[4] !== a ||
    t[5] !== u ||
    t[6] !== l ||
    t[7] !== c ||
    t[8] !== s ||
    t[9] !== o
  ) {
    let e = pe({ fileName: u, mimeType: a.mime_type ?? void 0 }),
      r;
    t[26] !== a || t[27] !== u || t[28] !== l || t[29] !== c
      ? ((r = l ? u : Mn(a, c)),
        (t[26] = a),
        (t[27] = u),
        (t[28] = l),
        (t[29] = c),
        (t[30] = r))
      : (r = t[30]);
    let d = r,
      f;
    (t[31] !== n || t[32] !== c
      ? ((f = c.formatMessage(Vn.selectFile, { fileDescription: n })),
        (t[31] = n),
        (t[32] = c),
        (t[33] = f))
      : (f = t[33]),
      (m = f),
      (x = `min-w-0`),
      (y = `group relative aspect-square min-w-0`),
      (ae = n),
      (se = o));
    let re = o
      ? `border-transparent bg-primary-soft-active`
      : `border-subtle hover:bg-primary-ghost-hover`;
    (t[34] === re
      ? (h = t[35])
      : ((h = ee(
          `relative block size-full cursor-interaction overflow-hidden rounded-2xl border bg-surface-elevated text-start shadow-card outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface`,
          re,
        )),
        (t[34] = re),
        (t[35] = h)),
      (g = i),
      (_ = `button`),
      (v = s),
      (p = Ht),
      (T = `absolute inset-0 size-full object-cover`),
      (ne = a),
      t[36] === d
        ? (C = t[37])
        : ((C = (0, J.jsx)(`span`, {
            className: `absolute inset-x-4 top-4 line-clamp-2 text-sm leading-5 font-medium [overflow-wrap:anywhere] break-words`,
            children: d,
          })),
          (t[36] = d),
          (t[37] = C)),
      t[38] !== a.cloud_doc_url ||
      t[39] !== a.file_extension ||
      t[40] !== a.id ||
      t[41] !== a.mime_type ||
      t[42] !== u ||
      t[43] !== l
        ? ((w = (0, J.jsx)(`span`, {
            className: `absolute start-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center`,
            children: l
              ? (0, J.jsx)(oe, {})
              : (0, J.jsx)(L, {
                  className: `size-10`,
                  fileExtension: a.file_extension,
                  fileName: u,
                  mimeType: a.mime_type ?? void 0,
                  mountedLibraryFileId: a.id,
                  sourceUrl: a.cloud_doc_url ?? void 0,
                  size: 32,
                }),
          })),
          (t[38] = a.cloud_doc_url),
          (t[39] = a.file_extension),
          (t[40] = a.id),
          (t[41] = a.mime_type),
          (t[42] = u),
          (t[43] = l),
          (t[44] = w))
        : (w = t[44]),
      (te = `absolute inset-x-4 bottom-4 truncate pe-8 text-xs leading-4 text-tertiary`),
      (S = l
        ? (0, J.jsx)(b, {
            id: `libraryPicker.folderType`,
            defaultMessage: `Folder`,
            description: `Type label for a shared folder in the Add from library picker`,
          })
        : (0, Fn.default)(e.label)),
      (t[2] = n),
      (t[3] = i),
      (t[4] = a),
      (t[5] = u),
      (t[6] = l),
      (t[7] = c),
      (t[8] = s),
      (t[9] = o),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _),
      (t[15] = v),
      (t[16] = y),
      (t[17] = x),
      (t[18] = te),
      (t[19] = S),
      (t[20] = C),
      (t[21] = w),
      (t[22] = T),
      (t[23] = ne),
      (t[24] = ae),
      (t[25] = se));
  } else
    ((p = t[10]),
      (m = t[11]),
      (h = t[12]),
      (g = t[13]),
      (_ = t[14]),
      (v = t[15]),
      (y = t[16]),
      (x = t[17]),
      (te = t[18]),
      (S = t[19]),
      (C = t[20]),
      (w = t[21]),
      (T = t[22]),
      (ne = t[23]),
      (ae = t[24]),
      (se = t[25]));
  let ce;
  t[45] !== te || t[46] !== S
    ? ((ce = (0, J.jsx)(`span`, { className: te, children: S })),
      (t[45] = te),
      (t[46] = S),
      (t[47] = ce))
    : (ce = t[47]);
  let E;
  t[48] !== ce || t[49] !== C || t[50] !== w
    ? ((E = (0, J.jsxs)(J.Fragment, { children: [C, w, ce] })),
      (t[48] = ce),
      (t[49] = C),
      (t[50] = w),
      (t[51] = E))
    : (E = t[51]);
  let D;
  t[52] !== p || t[53] !== E || t[54] !== T || t[55] !== ne
    ? ((D = (0, J.jsx)(p, { className: T, file: ne, fallback: E })),
      (t[52] = p),
      (t[53] = E),
      (t[54] = T),
      (t[55] = ne),
      (t[56] = D))
    : (D = t[56]);
  let le;
  t[57] === o
    ? (le = t[58])
    : ((le = o
        ? (0, J.jsx)(`span`, {
            className: `pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-text ring-inset`,
          })
        : null),
      (t[57] = o),
      (t[58] = le));
  let O;
  t[59] !== h ||
  t[60] !== g ||
  t[61] !== _ ||
  t[62] !== v ||
  t[63] !== D ||
  t[64] !== le ||
  t[65] !== ae ||
  t[66] !== se
    ? ((O = (0, J.jsxs)(`button`, {
        "aria-label": ae,
        "aria-pressed": se,
        className: h,
        disabled: g,
        type: _,
        onClick: v,
        children: [D, le],
      })),
      (t[59] = h),
      (t[60] = g),
      (t[61] = _),
      (t[62] = v),
      (t[63] = D),
      (t[64] = le),
      (t[65] = ae),
      (t[66] = se),
      (t[67] = O))
    : (O = t[67]);
  let ue;
  t[68] !== i || t[69] !== s || t[70] !== f || t[71] !== m || t[72] !== o
    ? ((ue = (0, J.jsx)(`div`, {
        className: `pointer-events-none absolute inset-px`,
        children: (0, J.jsx)(`div`, {
          className: `absolute end-4 bottom-4 z-10 grid size-5 place-items-center`,
          children: o
            ? (0, J.jsx)(`div`, {
                className: `pointer-events-auto relative flex size-5 items-center justify-center`,
                children: (0, J.jsx)(ie, {
                  "aria-label": m,
                  checked: !0,
                  disabled: i,
                  variant: `overlay`,
                  onCheckedChange: s,
                }),
              })
            : (0, J.jsxs)(J.Fragment, {
                children: [
                  f == null
                    ? null
                    : (0, J.jsx)(`span`, {
                        className: ee(
                          `col-start-1 row-start-1 flex size-5 items-center justify-center`,
                          !i &&
                            `group-hover:opacity-0 group-focus-within:opacity-0`,
                        ),
                        children: (0, J.jsx)(Re, {
                          provider: f,
                          size: `cardBadge`,
                        }),
                      }),
                  (0, J.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: ee(
                      `col-start-1 row-start-1 size-5 rounded-full opacity-0 ring-1 ring-border ring-inset`,
                      !i &&
                        `group-hover:opacity-100 group-focus-within:opacity-100`,
                    ),
                  }),
                ],
              }),
        }),
      })),
      (t[68] = i),
      (t[69] = s),
      (t[70] = f),
      (t[71] = m),
      (t[72] = o),
      (t[73] = ue))
    : (ue = t[73]);
  let k;
  t[74] !== y || t[75] !== O || t[76] !== ue
    ? ((k = (0, J.jsxs)(`div`, { className: y, children: [O, ue] })),
      (t[74] = y),
      (t[75] = O),
      (t[76] = ue),
      (t[77] = k))
    : (k = t[77]);
  let A;
  t[78] === r
    ? (A = t[79])
    : ((A =
        r == null
          ? null
          : (0, J.jsx)(`div`, {
              className: `truncate ps-1 pt-2 text-xs text-secondary`,
              title: r,
              children: r,
            })),
      (t[78] = r),
      (t[79] = A));
  let de;
  return (
    t[80] !== x || t[81] !== k || t[82] !== A
      ? ((de = (0, J.jsxs)(`div`, { className: x, children: [k, A] })),
        (t[80] = x),
        (t[81] = k),
        (t[82] = A),
        (t[83] = de))
      : (de = t[83]),
    de
  );
}
function kn(e) {
  let t = (0, Pn.c)(10),
    { id: n, accountLabel: r, folder: i } = e,
    a;
  if (r == null) {
    let e;
    (t[0] === i.display_path
      ? (e = t[1])
      : ((e =
          i.display_path ||
          (0, J.jsx)(b, {
            id: `libraryPicker.folder`,
            defaultMessage: `Folder`,
            description: `File type label beneath a folder name in the Add from library picker when no path is available`,
          })),
        (t[0] = i.display_path),
        (t[1] = e)),
      (a = e));
  } else if (i.display_path) {
    let e;
    (t[2] !== r || t[3] !== i.display_path
      ? ((e = (0, J.jsx)(b, {
          id: `libraryPicker.folder.pathWithAccount`,
          defaultMessage: `{path} · {account}`,
          description: `Metadata beneath a connected folder in Add from library. Path is the folder's display path and account is its nickname or email, distinguishing folders from multiple connected accounts.`,
          values: { path: i.display_path, account: r },
        })),
        (t[2] = r),
        (t[3] = i.display_path),
        (t[4] = e))
      : (e = t[4]),
      (a = e));
  } else {
    let e;
    (t[5] === r
      ? (e = t[6])
      : ((e = (0, J.jsx)(b, {
          id: `libraryPicker.folder.typeWithAccount`,
          defaultMessage: `Folder · {account}`,
          description: `Metadata beneath a connected folder without a display path in Add from library. Account is its nickname or email, distinguishing folders from multiple connected accounts.`,
          values: { account: r },
        })),
        (t[5] = r),
        (t[6] = e)),
      (a = e));
  }
  let o;
  return (
    t[7] !== n || t[8] !== a
      ? ((o = (0, J.jsx)(`span`, {
          id: n,
          className: `block truncate`,
          children: a,
        })),
        (t[7] = n),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function An(e) {
  let t = (0, Pn.c)(9),
    { id: n, accountLabel: r, file: i } = e,
    a = re(),
    o;
  t[0] !== i.file_upload_time || t[1] !== a
    ? ((o =
        i.file_upload_time == null
          ? null
          : a.formatDate(i.file_upload_time, {
              day: `numeric`,
              hour: `numeric`,
              minute: `2-digit`,
              month: `short`,
            })),
      (t[0] = i.file_upload_time),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] !== r || t[4] !== s
    ? ((c =
        r == null
          ? (s ??
            (0, J.jsx)(b, {
              defaultMessage: `—`,
              description: `Placeholder shown in the Add from library dialog when a file has no upload date. This is a single em dash with no placeholders or formatting.`,
              id: `library.filePicker.missingUploadDate`,
            }))
          : (0, J.jsx)(b, {
              id: `libraryPicker.file.dateWithAccount`,
              defaultMessage: `{date} · {account}`,
              description: `Metadata beneath a connected file in Add from library when multiple accounts for its storage provider are connected. {date} is the formatted file date or an em dash when unavailable; {account} is the connected account nickname or email.`,
              values: { date: s ?? `—`, account: r },
            })),
      (t[3] = r),
      (t[4] = s),
      (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] !== n || t[7] !== c
      ? ((l = (0, J.jsx)(`span`, {
          id: n,
          className: `block truncate`,
          children: c,
        })),
        (t[6] = n),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function jn(e, t) {
  let n = R(e.id);
  return n == null ||
    n === `unknown` ||
    new Set(
      t
        ?.filter((e) => e.connector_id === dt(n) && e.auth_status === `ACTIVE`)
        .map((e) => g(e.owner_profile?.id))
        .filter((e) => e != null),
    ).size < 2
    ? null
    : Ye(e.external_account, n);
}
function Mn(e, t) {
  let n = `name` in e ? e.name : e.file_name;
  if (e.library_artifact_type != null) {
    let r = zt(n, e.library_artifact_type, t);
    if (r !== n) return r;
  }
  return he(n, e.mime_type);
}
function Nn(e, t, n, r) {
  let i = Je(n);
  if (i != null && r != null)
    return e.formatMessage(
      {
        id: `libraryPicker.item.providerAccountAriaLabel`,
        defaultMessage: `{name}, {provider}, {account}`,
        description: `Accessible name of a connected file or folder in Add from library. Name is its title, provider is the storage service, and account is its nickname or email. This distinguishes same-named results before selecting them.`,
      },
      { name: t, provider: i, account: r },
    );
  let a = V(e, n);
  return a == null
    ? t
    : e.formatMessage(
        {
          id: `libraryPicker.file.providerAriaLabel`,
          defaultMessage: `{fileName}, {providerName}`,
          description: `Accessible name for a provider-backed Library file. fileName is the filename and providerName is the connected storage service, such as Google Drive`,
        },
        { fileName: t, providerName: a },
      );
}
var Pn, Fn, In, q, J, Ln, Rn, zn, Bn, Vn;
function Y() {
  return (Y = e(() => {
    ((Pn = F()),
      Ce(),
      A(),
      Oe(),
      Me(),
      Se(),
      ce(),
      (Fn = t(Ut(), 1)),
      (In = t(P(), 1)),
      be(),
      (q = j()),
      te(),
      Dt(),
      C(),
      ht(),
      p(),
      S(),
      Fe(),
      Ae(),
      k(),
      Ne(),
      Et(),
      Ue(),
      Qe(),
      ct(),
      xt(),
      $e(),
      T(),
      M(),
      gt(),
      It(),
      St(),
      Be(),
      et(),
      qt(),
      U(),
      Le(),
      nt(),
      _t(),
      W(),
      Ct(),
      en(),
      We(),
      wt(),
      jt(),
      at(),
      ke(),
      _(),
      m(),
      w(),
      f(),
      B(),
      Nt(),
      Lt(),
      (J = N()),
      (Ln = ne(l, ({ scope: e }) => bt(e))),
      (Rn = 25),
      (zn = 6),
      (Bn = 3),
      (Vn = o({
        attachmentLimit: {
          id: `libraryPicker.attachmentLimit`,
          defaultMessage: `Select {max, plural, one {# file} other {# or fewer files}} to add to chat`,
          description: `Tooltip on the disabled Add to chat button in the Library picker. The selection exceeds the remaining attachment slots. {max} is how many additional files can fit after files already attached to the chat are counted.`,
        },
        selectFile: {
          id: `libraryPicker.file.selectWithDescription`,
          defaultMessage: `Select {fileDescription}`,
          description: `Accessible label for selecting a Library file in the Add from library dialog. fileDescription contains the filename and source provider when applicable`,
        },
      })));
  }))();
}
Y();
export { tn as LibraryFilePickerDialog };
//# sourceMappingURL=library-file-picker-dialog-content-3f74e21a32ba.js.map
