import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  BG as n,
  C5t as r,
  CDt as i,
  Cst as a,
  Ein as o,
  GJt as s,
  HMt as c,
  Hcn as l,
  Hnt as u,
  IDt as d,
  IKt as f,
  Ix as p,
  JJt as m,
  KF as h,
  KJt as g,
  Ktn as _,
  LE as v,
  Lx as y,
  ME as b,
  MM as x,
  Nin as S,
  OM as C,
  Oat as w,
  Oin as T,
  PE as E,
  Q7 as D,
  QT as O,
  R7t as k,
  RC as A,
  RDt as j,
  RE as M,
  RKt as N,
  Rin as ee,
  Sst as P,
  UPt as F,
  Ucn as I,
  Unt as L,
  VG as R,
  W4 as z,
  WF as B,
  WMt as te,
  XI as V,
  XT as H,
  Y5t as U,
  YPt as W,
  Z7 as G,
  ZA as K,
  ZI as q,
  _4 as J,
  _7t as Y,
  _Yt as ne,
  a1 as re,
  aC as ie,
  ait as ae,
  c1 as oe,
  cC as se,
  cfn as ce,
  d7t as le,
  dDt as ue,
  eln as de,
  f7t as fe,
  gYt as pe,
  gtt as me,
  i7t as he,
  iC as ge,
  iit as _e,
  kat as ve,
  kqt as ye,
  m7t as be,
  nL as xe,
  oC as Se,
  oit as Ce,
  pC as we,
  pDt as Te,
  qJt as Ee,
  qtn as De,
  rF as Oe,
  sfn as ke,
  sit as Ae,
  tF as je,
  tL as Me,
  vOt as Ne,
  vYt as Pe,
  vtt as Fe,
  w8 as Ie,
  y7t as Le,
  yOt as Re,
  z8 as ze,
  zC as Be,
} from "./app-shared-122c56612a72.js";
import {
  $mt as Ve,
  AAn as He,
  AM as Ue,
  AXt as We,
  Amn as Ge,
  Art as Ke,
  Asn as qe,
  BJ as Je,
  BSn as Ye,
  Bsn as Xe,
  CK as Ze,
  Cq as Qe,
  Dhn as $e,
  Dmn as et,
  E4t as tt,
  Ehn as nt,
  Esn as rt,
  FM as it,
  GSn as at,
  Gq as ot,
  Hpt as st,
  IM as ct,
  Imn as lt,
  KFn as ut,
  KN as dt,
  Khn as ft,
  Lnn as pt,
  MM as mt,
  Mmn as ht,
  Mqt as gt,
  NM as _t,
  OXt as vt,
  Ort as yt,
  PM as bt,
  Pmn as xt,
  Rmn as St,
  Rnn as Ct,
  SK as wt,
  SM as Tt,
  TK as Et,
  TXt as Dt,
  TY as Ot,
  Tj as kt,
  Tsn as At,
  U2t as jt,
  Uq as Mt,
  VSn as Nt,
  Vpt as Pt,
  Vsn as Ft,
  W2t as It,
  WSn as Lt,
  Whn as Rt,
  Wq as zt,
  X$t as Bt,
  Xhn as Vt,
  Y$t as Ht,
  Yhn as Ut,
  ZYt as Wt,
  _4t as Gt,
  _Dn as Kt,
  _j as qt,
  _on as Jt,
  _sn as Yt,
  a2t as Xt,
  a9 as Zt,
  aW as Qt,
  aXt as $t,
  bC as en,
  bJ as tn,
  bj as nn,
  bsn as rn,
  cU as an,
  eXt as on,
  f4t as sn,
  fP as cn,
  fX as ln,
  fsn as un,
  gj as dn,
  gon as fn,
  hAn as pn,
  hin as mn,
  hon as hn,
  hsn as gn,
  iXt as _n,
  ign as vn,
  jAn as yn,
  jM as bn,
  jXt as xn,
  jmn as Sn,
  jqt as Cn,
  jrt as wn,
  jsn as Tn,
  kM as En,
  kXt as Dn,
  krt as On,
  lN as kn,
  lXt as An,
  m8t as jn,
  min as Mn,
  nXt as Nn,
  o2t as Pn,
  oW as Fn,
  oxn as In,
  pP as Ln,
  qFn as Rn,
  qN as zn,
  rXt as Bn,
  rgn as Vn,
  s9 as Hn,
  sU as Un,
  sxn as Wn,
  tht as Gn,
  uN as Kn,
  uX as qn,
  uXt as Jn,
  v4t as Yn,
  vC as Xn,
  vY as Zn,
  von as Qn,
  vsn as $n,
  w4t as er,
  wK as tr,
  wXt as nr,
  wY as rr,
  wj as ir,
  wpn as ar,
  wq as or,
  xj as sr,
  yDn as cr,
  yJ as lr,
  yY as ur,
  ypn as dr,
  zJ as fr,
} from "./app-initial-69cd8dbddec5.js";
import { n as pr, t as mr } from "./page-header-button-8eeebfda4589.js";
import { n as hr, t as gr } from "./thread-emoji-e4b1f31276e2.js";
import { n as _r, t as vr } from "./thread-overflow-menu-a4ccd491bd66.js";
function yr(e) {
  let t = (0, br.c)(18),
    {
      projectId: n,
      projectName: i,
      threadKeys: a,
      itemWrapper: o,
      rowOptions: s,
      variant: c,
      maxItems: l,
    } = e,
    u = ee(),
    { data: d } = R(r.LOCAL_PROJECTS),
    f = Le(q),
    p;
  t[0] !== f || t[1] !== d || t[2] !== n
    ? ((p = Me(n, d, f)), (t[0] = f), (t[1] = d), (t[2] = n), (t[3] = p))
    : (p = t[3]);
  let m = p ?? n,
    h;
  t[4] !== n || t[5] !== m
    ? ((h = { localProjectId: m, projectId: n }),
      (t[4] = n),
      (t[5] = m),
      (t[6] = h))
    : (h = t[6]);
  let g = Y(Kn, h);
  if (g == null && a.length === 0) return null;
  let _;
  t[7] !== u || t[8] !== i
    ? ((_ = u.formatMessage(
        {
          id: `projectsIndex.chatGpt.localTasks.ariaLabel`,
          defaultMessage: `Local chats in {projectName}`,
          description: `Accessible label for local Codex tasks in an expanded ChatGPT project`,
        },
        { projectName: i },
      )),
      (t[7] = u),
      (t[8] = i),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  return (
    t[10] !== g ||
    t[11] !== o ||
    t[12] !== l ||
    t[13] !== s ||
    t[14] !== _ ||
    t[15] !== a ||
    t[16] !== c
      ? ((v = (0, xr.jsx)(Un, {
          catalogPageScope: g,
          ariaLabel: _,
          itemWrapper: o,
          rowOptions: s,
          threadKeys: a,
          variant: c,
          maxItems: l,
        })),
        (t[10] = g),
        (t[11] = o),
        (t[12] = l),
        (t[13] = s),
        (t[14] = _),
        (t[15] = a),
        (t[16] = c),
        (t[17] = v))
      : (v = t[17]),
    v
  );
}
var br, xr;
function Sr() {
  return (Sr = e(() => {
    ((br = ke()), fe(), Pe(), T(), n(), V(), an(), kn(), (xr = de()));
  }))();
}
function Cr(e) {
  let t = (0, Er.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = l(X, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Dr.jsx)(b, {
          ...r,
          className: i,
          color: `ghostSecondary`,
          size: `icon`,
        })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function wr(e) {
  let t = (0, Er.c)(5),
    { modifiedAt: n } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Dr.jsx)(S, {
            id: `projectsIndex.modified.never`,
            defaultMessage: `-`,
            description: `Projects index modified value when there are no tasks`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r;
  t[1] === n
    ? (r = t[2])
    : ((r = new Date(Tr(n)).toISOString()), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] === r
      ? (i = t[4])
      : ((i = (0, Dr.jsx)(qn, { dateString: r })), (t[3] = r), (t[4] = i)),
    i
  );
}
function Tr(e) {
  return e < 0xe8d4a51000 ? e * 1e3 : e;
}
var Er, Dr, Or, kr, Ar, jr, Mr, X;
function Nr() {
  return (Nr = e(() => {
    ((Er = ke()),
      I(),
      T(),
      E(),
      ln(),
      (Dr = de()),
      (Or = `grid grid-cols-[minmax(0,1fr)_4rem_8rem] gap-x-4 max-[680px]:grid-cols-[minmax(0,1fr)_8rem]`),
      (kr = `relative before:pointer-events-none before:absolute before:-inset-x-3 before:rounded-lg before:bg-primary-ghost-hover before:opacity-0 hover:before:opacity-100`),
      (Ar = `after:pointer-events-none after:absolute after:-top-px after:-inset-x-3 after:h-px after:bg-surface after:opacity-0 hover:after:opacity-100`),
      (jr = `border-b border-default [&:has(+_[data-project-row-wrapper]:has(>_[data-project-row]:hover))]:border-b-transparent`),
      (Mr = `relative z-10`),
      (X = `h-8 w-8 shrink-0 rounded-lg !p-1 hover:text-default focus-visible:text-default data-[state=open]:text-default`));
  }))();
}
function Pr(e) {
  let t = (0, Ir.c)(46),
    {
      isPinned: n,
      linkedLocalProjectId: r,
      onNewLocalTask: i,
      onPinnedChange: a,
      project: o,
      projectCrudStatus: c,
      projectName: l,
    } = e,
    u = be(s),
    d = ee(),
    f = he(),
    p = ne(),
    [m, h] = (0, Lr.useState)(!1),
    [g, y] = (0, Lr.useState)(!1),
    [b, x] = (0, Lr.useState)(!1),
    [S, C] = (0, Lr.useState)(!1),
    w = o.gizmo.current_user_permission?.can_delete,
    T;
  t[0] !== o.gizmo.gizmo_snorlax_type || t[1] !== c || t[2] !== w
    ? ((T = at(w, o.gizmo.gizmo_snorlax_type, c)),
      (t[0] = o.gizmo.gizmo_snorlax_type),
      (t[1] = c),
      (t[2] = w),
      (t[3] = T))
    : (T = t[3]);
  let E = T,
    D;
  t[4] !== E || t[5] !== c
    ? ((D = E ? void 0 : cn({ action: `delete`, projectCrudStatus: c })),
      (t[4] = E),
      (t[5] = c),
      (t[6] = D))
    : (D = t[6]);
  let O = D,
    k;
  t[7] !== E || t[8] !== f || t[9] !== o.gizmo.id || t[10] !== p || t[11] !== u
    ? ((k = () => {
        E &&
          (C(!0),
          Gt({
            scope: u,
            activeProjectId: null,
            navigate: f,
            projectId: o.gizmo.id,
            queryClient: p,
          })
            .catch(Fr)
            .finally(() => {
              C(!1);
            }),
          y(!1));
      }),
      (t[7] = E),
      (t[8] = f),
      (t[9] = o.gizmo.id),
      (t[10] = p),
      (t[11] = u),
      (t[12] = k))
    : (k = t[12]);
  let A = k,
    j;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Rr.jsx)(Cr, {
        children: (0, Rr.jsx)(v, { "aria-hidden": !1, asset: _ }),
      })),
      (t[13] = j))
    : (j = t[13]);
  let M;
  t[14] !== o.gizmo.id || t[15] !== u
    ? ((M = () => {
        (ar({ scope: u, projectType: `cloud`, projectId: o.gizmo.id }), y(!0));
      }),
      (t[14] = o.gizmo.id),
      (t[15] = u),
      (t[16] = M))
    : (M = t[16]);
  let N;
  t[17] !== d || t[18] !== o || t[19] !== c || t[20] !== u
    ? ((N = () => {
        x(!0);
      }),
      (t[17] = d),
      (t[18] = o),
      (t[19] = c),
      (t[20] = u),
      (t[21] = N))
    : (N = t[21]);
  let P;
  t[22] !== E ||
  t[23] !== O ||
  t[24] !== m ||
  t[25] !== n ||
  t[26] !== r ||
  t[27] !== i ||
  t[28] !== a ||
  t[29] !== l ||
  t[30] !== M ||
  t[31] !== N
    ? ((P = (0, Rr.jsx)(_t, {
        align: `end`,
        canDeleteProject: E,
        deleteDisabledMessage: O,
        isPinned: n,
        linkedLocalProjectId: r,
        open: m,
        projectTitle: l,
        triggerButton: j,
        onDelete: M,
        onNewLocalTask: i,
        onOpenChange: h,
        onPinnedChange: a,
        onSettings: N,
      })),
      (t[22] = E),
      (t[23] = O),
      (t[24] = m),
      (t[25] = n),
      (t[26] = r),
      (t[27] = i),
      (t[28] = a),
      (t[29] = l),
      (t[30] = M),
      (t[31] = N),
      (t[32] = P))
    : (P = t[32]);
  let F = Nt(o) ? o : void 0,
    I;
  t[33] !== A || t[34] !== g || t[35] !== S || t[36] !== F
    ? ((I = (0, Rr.jsx)(bn, {
        isDeleting: S,
        open: g,
        project: F,
        onConfirm: A,
        onOpenChange: y,
      })),
      (t[33] = A),
      (t[34] = g),
      (t[35] = S),
      (t[36] = F),
      (t[37] = I))
    : (I = t[37]);
  let L;
  t[38] !== b || t[39] !== o || t[40] !== c
    ? ((L =
        b && Nt(o)
          ? (0, Rr.jsx)(En, {
              project: o,
              projectCrudStatus: c,
              onOpenChange: x,
            })
          : null),
      (t[38] = b),
      (t[39] = o),
      (t[40] = c),
      (t[41] = L))
    : (L = t[41]);
  let R;
  return (
    t[42] !== I || t[43] !== L || t[44] !== P
      ? ((R = (0, Rr.jsxs)(Rr.Fragment, { children: [P, I, L] })),
        (t[42] = I),
        (t[43] = L),
        (t[44] = P),
        (t[45] = R))
      : (R = t[45]),
    R
  );
}
function Fr() {}
var Ir, Lr, Rr;
function zr() {
  return (zr = e(() => {
    ((Ir = ke()),
      De(),
      pe(),
      fe(),
      (Lr = ce()),
      T(),
      U(),
      bt(),
      mt(),
      Ye(),
      Ue(),
      it(),
      Tt(),
      Yn(),
      M(),
      F(),
      dr(),
      Nr(),
      g(),
      Ln(),
      (Rr = de()));
  }))();
}
function Br({
  groups: e,
  localProjects: t,
  showLocalProjects: n,
  showChatGptProjects: r,
  showRemoteProjects: i = !r,
  linkedChatGptProjectIdByLocalProjectId: a,
}) {
  return n
    ? r
      ? e.filter((e) => {
          if (e.projectKind !== `local`) return i;
          if (a?.has(e.projectId)) return !1;
          let n = t?.[e.projectId];
          return n == null || !Tn(n);
        })
      : e.filter((e) => !rt(e))
    : [];
}
function Vr({
  hasConversationSearchError: e,
  hasProjectListError: t,
  isConversationSearchFetching: n,
  isProjectListLoading: r,
  query: i,
  showChatGptProjects: a,
}) {
  return !a || i.trim().length === 0
    ? null
    : r || n
      ? `searching`
      : t || e
        ? `error`
        : null;
}
function Hr({
  chatGptSearchStatus: e,
  hasProjectListError: t,
  isProjectCatalogLoading: n,
  rowCount: r,
}) {
  return t
    ? `project-error`
    : r === 0
      ? n || e === `searching`
        ? `loading`
        : e === `error`
          ? `error`
          : `empty`
      : e === `error`
        ? `partial-error`
        : e;
}
function Ur({
  cloudRows: e = [],
  groups: t,
  query: n,
  sortDirection: r,
  sortKey: i,
  tasks: a,
  getSearchTitle: o,
}) {
  let s = new Map(a.map((e) => [e.key, e])),
    c = n.trim().toLowerCase();
  return [
    ...t.map((e) => Wr(e, s, c, o)),
    ...e.map((e) => ({
      ...e,
      matchingConversations: Kr(e.conversationSearchResults, c),
      matchingThreadKeys: Gr(e.localThreadKeys, s, c, o),
    })),
  ]
    .filter(
      (e) =>
        c.length === 0 ||
        `${e.name} ${e.sourceSearchText}`.toLowerCase().includes(c) ||
        e.matchingThreadKeys.length > 0 ||
        (e.kind === `cloud` && e.matchingConversations.length > 0),
    )
    .sort((e, t) => {
      let n = qr(e, t, i);
      return r === `ascending` ? n : -n;
    });
}
function Wr(e, t, n, r) {
  let i = e.threadKeys.flatMap((e) => {
      let n = t.get(e);
      return n == null ? [] : [n.at];
    }),
    a = e.projectUpdatedAt == null ? i : [...i, e.projectUpdatedAt];
  return {
    group: e,
    id: `codex:${e.projectId}`,
    kind: `codex`,
    matchingThreadKeys: Gr(e.threadKeys, t, n, r),
    modifiedAt: a.length === 0 ? null : Math.max(...a),
    name: e.label,
    projectId: e.projectId,
    recentThreadKeys: [...e.threadKeys].sort(
      (e, n) => (t.get(n)?.at ?? 0) - (t.get(e)?.at ?? 0),
    ),
    sourceSearchText: e.projectKind === `local` ? Xe(e).join(` `) : e.path,
  };
}
function Gr(e, t, n, r) {
  return n.length === 0
    ? []
    : e.filter((e) => {
        let i = t.get(e);
        if (i == null) return !1;
        let a;
        return (
          (a =
            i.kind === `remote`
              ? i.task.title
              : i.summary == null
                ? (i.pendingThreadStart?.title ??
                  i.pendingWorktree?.label ??
                  ``)
                : r(i.summary)),
          jn(a, n)
        );
      });
}
function Kr(e, t) {
  return t.length === 0 ? [] : e.filter((e) => jn(e.title, t));
}
function qr(e, t, n) {
  switch (n) {
    case `modified`:
      return (e.modifiedAt ?? 0) - (t.modifiedAt ?? 0) || Jr(e, t);
    case `name`:
      return Jr(e, t);
  }
}
function Jr(e, t) {
  return Yr.compare(e.name, t.name) || e.id.localeCompare(t.id);
}
var Yr;
function Xr() {
  return (Xr = e(() => {
    (qe(),
      Ft(),
      At(),
      (Yr = new Intl.Collator(void 0, { sensitivity: `base` })));
  }))();
}
function Zr(e) {
  return (
    e instanceof Element &&
    e.closest(`button,a,input,textarea,select,[role='button']`) != null
  );
}
function Qr(e) {
  let t = (0, ti.c)(12),
    { isRetrying: n, onRetry: r, status: i } = e;
  if (i === `loading` || i === `searching`) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = (0, Z.jsx)($r, { status: i })), (t[0] = i), (t[1] = e)),
      e
    );
  }
  if (i === `project-error`) {
    let e;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(S, {
          id: `projectsIndex.chatGpt.loadError`,
          defaultMessage: `Unable to load projects`,
          description: `Error shown on the Projects page when the ChatGPT project list fails to load. Previously loaded projects may remain visible above this message`,
        })),
        (t[2] = e))
      : (e = t[2]);
    let i;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Z.jsx)(S, {
          id: `projectsIndex.chatGpt.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading the ChatGPT project list after a request fails`,
        })),
        (t[3] = i))
      : (i = t[3]);
    let a;
    return (
      t[4] !== n || t[5] !== r
        ? ((a = (0, Z.jsx)(`div`, {
            className: `select-none`,
            role: `alert`,
            children: (0, Z.jsx)(Cn, {
              title: e,
              actions: (0, Z.jsx)(b, {
                color: `secondary`,
                loading: n,
                onClick: r,
                children: i,
              }),
            }),
          })),
          (t[4] = n),
          (t[5] = r),
          (t[6] = a))
        : (a = t[6]),
      a
    );
  }
  let a;
  bb0: switch (i) {
    case `empty`: {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `projectsIndex.empty`,
            defaultMessage: `No projects`,
            description: `Empty state for projects index`,
          })),
          (t[7] = e))
        : (e = t[7]),
        (a = e));
      break bb0;
    }
    case `error`: {
      let e;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `projectsIndex.search.chatGpt.error.full`,
            defaultMessage: `Couldn’t search ChatGPT chats`,
            description: `Full error state below the Projects table when searching returns no ChatGPT chats because the backend request failed. This does not mean there are no matching chats`,
          })),
          (t[8] = e))
        : (e = t[8]),
        (a = e));
      break bb0;
    }
    case `partial-error`: {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(S, {
            id: `projectsIndex.search.chatGpt.error.partial`,
            defaultMessage: `Some ChatGPT chats may be missing`,
            description: `Warning below matching rows on the Projects page when backend ChatGPT chat search failed after some results loaded. It tells the user that displayed results may be incomplete`,
          })),
          (t[9] = e))
        : (e = t[9]),
        (a = e));
    }
  }
  let o;
  return (
    t[10] === a
      ? (o = t[11])
      : ((o = (0, Z.jsx)(`div`, {
          className: `px-0 py-10 text-center text-sm text-codex-description`,
          children: a,
        })),
        (t[10] = a),
        (t[11] = o)),
    o
  );
}
function $r(e) {
  let t = (0, ti.c)(5),
    { status: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, Z.jsx)(`span`, {
        className: `sr-only`,
        children:
          n === `searching`
            ? (0, Z.jsx)(S, {
                id: `projectsIndex.search.chatGpt.loading`,
                defaultMessage: `Searching ChatGPT chats…`,
                description: `Screen-reader status for skeleton rows below existing Projects search results while ChatGPT chat search continues`,
              })
            : (0, Z.jsx)(S, {
                id: `projectsIndex.loading`,
                defaultMessage: `Loading projects`,
                description: `Screen-reader status for skeleton rows below the Projects table header while project data or search results load`,
              }),
      })),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = Array.from({ length: 4 }, ei)), (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, Z.jsxs)(`div`, {
          "aria-live": `polite`,
          role: `status`,
          children: [r, i],
        })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
function ei(e, t) {
  return (0, Z.jsxs)(
    `div`,
    {
      className: l(Or, jr, `min-h-[70px] items-center py-2`),
      children: [
        (0, Z.jsx)(ut, {
          className: `max-w-64`,
          lines: 1,
          maxWidth: 88,
          minWidth: 52,
          seed: `projects-index-loading-name-${t}`,
        }),
        (0, Z.jsx)(ut, {
          className: `max-w-20 max-[680px]:hidden`,
          lines: 1,
          maxWidth: 92,
          minWidth: 64,
          seed: `projects-index-loading-updated-${t}`,
          size: `sm`,
        }),
        (0, Z.jsx)(`span`, {}),
      ],
    },
    t,
  );
}
var ti, Z;
function ni() {
  return (ni = e(() => {
    ((ti = ke()), I(), T(), E(), gt(), Rn(), Nr(), (Z = de()));
  }))();
}
var ri, ii;
function ai() {
  return (ai = e(() => {
    (ce(),
      (ri = de()),
      (ii = (e) =>
        (0, ri.jsx)(`svg`, {
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ri.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M4.75488 2.1416C5.30942 2.14164 5.74594 2.23705 6.11816 2.38965C6.48323 2.53934 6.76728 2.73817 7.00391 2.9043L7.02148 2.91699C7.47057 3.23238 7.8162 3.47463 8.55176 3.47461H11.333C12.7194 3.47484 13.8311 4.61217 13.8311 6L13.875 6.38281H13.8594C14.8729 6.38292 15.5982 7.3629 15.3018 8.33203L14.0068 12.5586C13.7703 13.3297 13.0576 13.8563 12.251 13.8564H3.83984C3.4199 13.8564 3.04144 13.7174 2.73828 13.4883L2.67383 13.4346C1.99907 12.9811 1.55577 12.2065 1.55566 11.3311L0.941406 4.66699C0.941406 3.2792 2.05315 2.1419 3.43945 2.1416H4.75488ZM4.7627 7.42969C4.56039 7.42972 4.3807 7.5625 4.32129 7.75586L3.08594 11.7891C2.96123 12.1965 3.18214 12.6072 3.54883 12.7529C3.63476 12.7768 3.74102 12.7958 3.88184 12.8086H12.251C12.5974 12.8085 12.9033 12.5821 13.0049 12.251L14.2998 8.02539C14.3901 7.72947 14.1688 7.42979 13.8594 7.42969H4.7627ZM3.43945 3.19141C2.64724 3.1917 1.99121 3.84481 1.99121 4.66699L2.49316 10.1201L3.32031 7.44922C3.51452 6.81571 4.10008 6.38284 4.7627 6.38281H12.8252L12.7812 6C12.7812 5.22902 12.2045 4.607 11.4795 4.53223L11.333 4.52441H8.55176C8.05756 4.52442 7.64464 4.44062 7.2666 4.2793C6.91453 4.12896 6.6274 3.92345 6.41797 3.77637L6.40039 3.76367C6.16212 3.59639 5.96404 3.46151 5.71973 3.36133C5.54113 3.28812 5.32754 3.2289 5.05176 3.2041L4.75488 3.19141H3.43945Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function oi() {
  let e = (0, Q.c)(64),
    t = ee(),
    [n] = le(),
    [a, o] = (0, zi.useState)(``),
    c = Le(i),
    u = Le(d),
    f = Le(j),
    p = Le(Qn),
    m = !c || p === `work`,
    h = m ? f : c,
    g = !c || (m && !u) ? `chats` : `all`,
    _;
  e[0] === g
    ? (_ = e[1])
    : ((_ = { conversationFilter: g }), (e[0] = g), (e[1] = _));
  let v = Ot(_),
    { data: y } = R(r.LOCAL_PROJECTS),
    b = Le(q),
    x = [...v.pinnedProjects, ...v.projects.map(pi)],
    C = new Map(xe(y, x.map(fi), b)),
    w;
  e[2] === n
    ? (w = e[3])
    : ((w = n.get(`localProjectId`)), (e[2] = n), (e[3] = w));
  let T = w,
    E = T == null ? void 0 : C.get(T);
  T != null && C.delete(T);
  let D = m || C.size > 0,
    O = Le(St),
    A,
    M,
    N;
  e[4] !== h || e[5] !== m || e[6] !== O || e[7] !== u || e[8] !== f
    ? ((N = m
        ? je({ cloudThreadsAllowed: u, localThreadsAllowed: f, threadKeys: O })
        : O),
      (A = Le),
      (M = Yt({ enabled: h, threadKeys: N })),
      (e[4] = h),
      (e[5] = m),
      (e[6] = O),
      (e[7] = u),
      (e[8] = f),
      (e[9] = A),
      (e[10] = M),
      (e[11] = N))
    : ((A = e[9]), (M = e[10]), (N = e[11]));
  let { groups: P, isWorkspaceRootOptionsLoading: F } = A(M),
    I = Br({
      groups: P,
      localProjects: y,
      showLocalProjects: h,
      showChatGptProjects: D,
      showRemoteProjects: !m,
      linkedChatGptProjectIdByLocalProjectId: C,
    }),
    { data: L } = R(r.THREAD_PROJECT_ASSIGNMENTS),
    z;
  e[12] === N ? (z = e[13]) : ((z = ht(N)), (e[12] = N), (e[13] = z));
  let B = Le(z),
    { chatGptProjectIdByThreadKey: te } = Mn({
      localProjects: y,
      resolvedProjectsWithThreads: P,
      tasks: B,
      threadProjectAssignments: L,
      linkedChatGptProjectIdByLocalProjectId: C,
    }),
    V = new Map();
  for (let [e, t] of te) {
    let n = V.get(t) ?? [];
    (n.push(e), V.set(t, n));
  }
  let [H, U] = (0, zi.useState)(`modified`),
    [W, G] = (0, zi.useState)(`descending`),
    [K, J] = (0, zi.useState)(di),
    [ne, re] = (0, zi.useState)(ui),
    ie = D
      ? x.filter(
          (e) =>
            e.gizmo.id !== E &&
            (m || Array.from(C.values()).includes(e.gizmo.id)),
        )
      : [],
    ae;
  e[14] === a
    ? (ae = e[15])
    : ((ae = a.trim().toLowerCase()), (e[14] = a), (e[15] = ae));
  let oe = ae,
    se = Pn(oe, Hi),
    ce = D && oe.length > 0 && se.length > 0 && !v.isProjectLoading,
    ue;
  e[16] === ce
    ? (ue = e[17])
    : ((ue = { enabled: ce }), (e[16] = ce), (e[17] = ue));
  let {
      hasError: de,
      isFetching: fe,
      projectResults: pe,
    } = Y(sn, { projectIds: ie.map(li), query: se }, ue),
    me;
  e[18] === g
    ? (me = e[19])
    : ((me = (e) => {
        let { conversations: t, projectId: n } = e;
        return [n, t.filter((e) => pn(e.conversation_origin, g))];
      }),
      (e[18] = g),
      (e[19] = me));
  let he = new Map(pe.map(me)),
    ge = new Map(ie.map(ci)),
    _e;
  e[20] === v.pinnedProjects
    ? (_e = e[21])
    : ((_e = new Set(v.pinnedProjects.map(si))),
      (e[20] = v.pinnedProjects),
      (e[21] = _e));
  let ve = _e,
    ye = Le(
      k(s, (e) => {
        let { get: t } = e;
        return Ur({
          getSearchTitle: (e) => Zn(t, e),
          cloudRows: ie.map((e) => ({
            id: `chatgpt:${e.gizmo.id}`,
            kind: `cloud`,
            modifiedAt: gi(e),
            name: e.gizmo.display.name.trim() || e.gizmo.id,
            projectId: e.gizmo.id,
            conversationSearchResults: he.get(e.gizmo.id) ?? [],
            localThreadKeys: h ? (V.get(e.gizmo.id) ?? []) : [],
            sourceSearchText: `ChatGPT`,
          })),
          groups: I,
          query: a,
          sortDirection: W,
          sortKey: H,
          tasks: B,
        });
      }),
    ),
    be;
  e[22] !== v.isProjectError ||
  e[23] !== v.isProjectListError ||
  e[24] !== v.isProjectListLoading ||
  e[25] !== v.isProjectLoading ||
  e[26] !== se ||
  e[27] !== de ||
  e[28] !== fe ||
  e[29] !== F ||
  e[30] !== oe ||
  e[31] !== a ||
  e[32] !== ye.length ||
  e[33] !== D
    ? ((be = Hr({
        chatGptSearchStatus: Vr({
          hasConversationSearchError: de,
          isConversationSearchFetching: fe || se !== oe,
          isProjectListLoading: v.isProjectLoading,
          hasProjectListError: v.isProjectError,
          query: a,
          showChatGptProjects: D,
        }),
        hasProjectListError: D && oe.length === 0 && v.isProjectListError,
        isProjectCatalogLoading:
          F || (D && (v.isProjectLoading || v.isProjectListLoading)),
        rowCount: ye.length,
      })),
      (e[22] = v.isProjectError),
      (e[23] = v.isProjectListError),
      (e[24] = v.isProjectListLoading),
      (e[25] = v.isProjectLoading),
      (e[26] = se),
      (e[27] = de),
      (e[28] = fe),
      (e[29] = F),
      (e[30] = oe),
      (e[31] = a),
      (e[32] = ye.length),
      (e[33] = D),
      (e[34] = be))
    : (be = e[34]);
  let Se = be,
    Ce = Se === `empty` && I.length === 0 && ie.length === 0,
    we;
  e[35] === t
    ? (we = e[36])
    : ((we = t.formatMessage({
        id: `projectsIndex.search.placeholder`,
        defaultMessage: `Search projects`,
        description: `Accessible label and placeholder for projects index search`,
      })),
      (e[35] = t),
      (e[36] = we));
  let Te = we,
    Ee;
  e[37] !== G || e[38] !== U || e[39] !== W || e[40] !== H
    ? ((Ee = (e) => {
        if (H !== e) {
          (U(e), G(Vi[e]));
          return;
        }
        G(W === `ascending` ? `descending` : `ascending`);
      }),
      (e[37] = G),
      (e[38] = U),
      (e[39] = W),
      (e[40] = H),
      (e[41] = Ee))
    : (Ee = e[41]);
  let De = Ee,
    Oe;
  e[42] === J
    ? (Oe = e[43])
    : ((Oe = (e) => {
        J((t) => {
          let n = new Set(t);
          return (n.has(e) ? n.delete(e) : n.add(e), n);
        });
      }),
      (e[42] = J),
      (e[43] = Oe));
  let ke = Oe,
    Ae;
  e[44] === re
    ? (Ae = e[45])
    : ((Ae = (e, t) => {
        re((n) => {
          let r = new Set(n);
          return (t ? r.add(e) : r.delete(e), r);
        });
      }),
      (e[44] = re),
      (e[45] = Ae));
  let Me = Ae,
    Ne;
  e[46] !== v.handleCreateProjectOpen ||
  e[47] !== v.projectCrudStatus ||
  e[48] !== D ||
  e[49] !== Ce
    ? ((Ne = Ce
        ? void 0
        : (0, $.jsx)(mi, {
            compact: !0,
            chatGptProjectCrudStatus: v.projectCrudStatus,
            onCreateChatGptProject: D ? v.handleCreateProjectOpen : void 0,
            sidebarMode: D ? `chatgpt` : `codex`,
          })),
      (e[46] = v.handleCreateProjectOpen),
      (e[47] = v.projectCrudStatus),
      (e[48] = D),
      (e[49] = Ce),
      (e[50] = Ne))
    : (Ne = e[50]);
  let Pe;
  e[51] !== a || e[52] !== Te || e[53] !== Ce
    ? ((Pe = Ce
        ? void 0
        : {
            id: `projects-index-search`,
            label: Te,
            onSearchQueryChange: o,
            placeholder: Te,
            searchQuery: a,
            variant: `toolbar-compact`,
          }),
      (e[51] = a),
      (e[52] = Te),
      (e[53] = Ce),
      (e[54] = Pe))
    : (Pe = e[54]);
  let Fe;
  e[55] !== D || e[56] !== Ce
    ? ((Fe = Ce
        ? D
          ? (0, $.jsx)(S, {
              id: `projectsIndex.chatGpt.empty.subtitle`,
              defaultMessage: `Create a ChatGPT project to keep related chats, files, and instructions together`,
              description: `Subtitle explaining ChatGPT projects when the Work mode projects index is empty`,
            })
          : (0, $.jsx)(S, {
              id: `projectsIndex.empty.subtitle`,
              defaultMessage: `Create a project to organize chats and give ChatGPT access to folders on your computer.`,
              description: `Subtitle explaining the purpose of projects when the projects index is empty`,
            })
        : void 0),
      (e[55] = D),
      (e[56] = Ce),
      (e[57] = Fe))
    : (Fe = e[57]);
  let Ie;
  e[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, $.jsx)(S, {
        id: `projectsIndex.title`,
        defaultMessage: `Projects`,
        description: `Title for the projects index page`,
      })),
      (e[58] = Ie))
    : (Ie = e[58]);
  let Re = Ce
      ? (0, $.jsx)(`div`, {
          className: `flex flex-1 items-center justify-center`,
          children: (0, $.jsx)(mi, {
            chatGptProjectCrudStatus: v.projectCrudStatus,
            onCreateChatGptProject: D ? v.handleCreateProjectOpen : void 0,
            sidebarMode: D ? `chatgpt` : `codex`,
          }),
        })
      : (0, $.jsxs)(`div`, {
          className: `-mx-5 min-h-0 overflow-visible px-5`,
          children: [
            (0, $.jsxs)(`div`, {
              "data-projects-header": !0,
              className: l(Or, Bi),
              children: [
                (0, $.jsx)(hi, {
                  active: H === `name`,
                  direction: W,
                  onClick: () => De(`name`),
                  children: (0, $.jsx)(S, {
                    id: `projectsIndex.column.name`,
                    defaultMessage: `Name`,
                    description: `Projects index name column header`,
                  }),
                }),
                (0, $.jsx)(hi, {
                  active: H === `modified`,
                  className: `max-[680px]:hidden`,
                  direction: W,
                  onClick: () => De(`modified`),
                  children: (0, $.jsx)(S, {
                    id: `projectsIndex.column.modified`,
                    defaultMessage: `Updated`,
                    description: `Projects index modified column header`,
                  }),
                }),
                (0, $.jsx)(`span`, {}),
              ],
            }),
            (0, $.jsxs)(`div`, {
              "data-projects-rows": !0,
              className: `min-w-0`,
              children: [
                ye.map((e) => {
                  let t = K.has(e.id);
                  if (e.kind === `cloud`) {
                    let n = ge.get(e.projectId),
                      r =
                        e.matchingThreadKeys.length > 0 ||
                        e.matchingConversations.length > 0;
                    return n == null
                      ? null
                      : (0, $.jsx)(
                          vi,
                          {
                            expanded: t || r,
                            isPinned: ve.has(e.projectId),
                            onToggleExpanded: () => ke(e.id),
                            project: n,
                            projectCrudStatus: v.projectCrudStatus,
                            row: e,
                            searchForcedExpanded: r,
                            canStartLocalTask: h,
                            conversationFilter: g,
                          },
                          e.id,
                        );
                  }
                  return (0, $.jsx)(
                    Di,
                    {
                      expanded: t || e.matchingThreadKeys.length > 0,
                      onShowAllChange: (t) => Me(e.projectId, t),
                      onToggleExpanded: () => ke(e.id),
                      row: e,
                      searchForcedExpanded: e.matchingThreadKeys.length > 0,
                      showAll: ne.has(e.projectId),
                      showLocalBadge: D,
                    },
                    e.id,
                  );
                }),
                Se == null
                  ? null
                  : (0, $.jsx)(Qr, {
                      isRetrying: v.isProjectListRequestInProgress,
                      onRetry: v.refetchProjectList,
                      status: Se,
                    }),
              ],
            }),
          ],
        }),
    ze;
  return (
    e[59] !== Ne || e[60] !== Pe || e[61] !== Fe || e[62] !== Re
      ? ((ze = (0, $.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface text-default`,
          children: (0, $.jsx)(Zt, {
            animateContentLayout: !1,
            collapseHeaderOnScroll: !0,
            expandSearchWhenWrapped: !0,
            contentWidth: `extraWide`,
            headerPlacement: `sticky`,
            headerVariant: `compact`,
            headerAction: Ne,
            search: Pe,
            subtitle: Fe,
            title: Ie,
            children: Re,
          }),
        })),
        (e[59] = Ne),
        (e[60] = Pe),
        (e[61] = Fe),
        (e[62] = Re),
        (e[63] = ze))
      : (ze = e[63]),
    ze
  );
}
function si(e) {
  return e.gizmo.id;
}
function ci(e) {
  return [e.gizmo.id, e];
}
function li(e) {
  return e.gizmo.id;
}
function ui() {
  return new Set();
}
function di() {
  return new Set();
}
function fi(e) {
  return e.gizmo.id;
}
function pi(e) {
  return e.gizmo;
}
function mi(e) {
  let t = (0, Q.c)(12),
    {
      chatGptProjectCrudStatus: n,
      compact: r,
      onCreateChatGptProject: i,
      sidebarMode: a,
    } = e,
    o = r !== void 0 && r,
    s = Le(h) && o,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { 16: G, 20: D }), (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] !== o || t[2] !== s
    ? ((l = o
        ? (0, $.jsx)(`span`, {
            className: s ? `browser:max-md:sr-only` : void 0,
            children: (0, $.jsx)(S, {
              id: `projectsIndex.newProject`,
              defaultMessage: `Create`,
              description: `Button label to create a new project from the projects index`,
            }),
          })
        : (0, $.jsx)(S, {
            id: `projectsIndex.empty.newProject`,
            defaultMessage: `New project`,
            description: `Empty state button label to create a new project from the projects index`,
          })),
      (t[1] = o),
      (t[2] = s),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== s || t[5] !== l
    ? ((u = (0, $.jsx)(mr, {
        color: `primary`,
        icon: c,
        squareOnMobile: s,
        children: l,
      })),
      (t[4] = s),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== n || t[8] !== i || t[9] !== a || t[10] !== u
      ? ((d = (0, $.jsx)(dn, {
          chatGptProjectCrudStatus: n,
          customTriggerButton: u,
          mode: `project`,
          onCreateChatGptProject: i,
          sidebarMode: a,
          showOrganizeControl: !1,
        })),
        (t[7] = n),
        (t[8] = i),
        (t[9] = a),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function hi(e) {
  let t = (0, Q.c)(13),
    { active: n, children: r, className: i, direction: a, onClick: o } = e,
    s = n && `text-default`,
    c;
  t[0] !== i || t[1] !== s
    ? ((c = l(
        `cursor-interaction flex w-max min-w-0 items-center gap-1 text-start text-xs leading-[18px] text-tertiary hover:text-default`,
        s,
        i,
      )),
      (t[0] = i),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let u;
  t[3] === r
    ? (u = t[4])
    : ((u = (0, $.jsx)(`span`, { className: `truncate`, children: r })),
      (t[3] = r),
      (t[4] = u));
  let d;
  t[5] !== n || t[6] !== a
    ? ((d = n
        ? (0, $.jsx)(z, {
            className: l(
              `transition-transform`,
              a === `descending` && `rotate-180`,
            ),
          })
        : null),
      (t[5] = n),
      (t[6] = a),
      (t[7] = d))
    : (d = t[7]);
  let f;
  return (
    t[8] !== o || t[9] !== c || t[10] !== u || t[11] !== d
      ? ((f = (0, $.jsxs)(`button`, {
          type: `button`,
          className: c,
          onClick: o,
          children: [u, d],
        })),
        (t[8] = o),
        (t[9] = c),
        (t[10] = u),
        (t[11] = d),
        (t[12] = f))
      : (f = t[12]),
    f
  );
}
function gi(e) {
  let t = Date.parse(e.gizmo.updated_at);
  return Number.isFinite(t) ? t : null;
}
function _i(e) {
  let t = (0, Q.c)(32),
    {
      actions: n,
      expandedContent: r,
      isExpanded: i,
      leading: a,
      name: o,
      nameTrailing: s,
      updated: c,
      onClick: u,
      onDoubleClick: d,
    } = e,
    f = i !== void 0 && i,
    p = r !== void 0,
    m = u != null || d != null,
    h = p && !f && `[&:has(>_[data-project-row]:hover)]:border-b-transparent`,
    g;
  t[0] === h ? (g = t[1]) : ((g = l(jr, h)), (t[0] = h), (t[1] = g));
  let _ = m && `group/project-row cursor-interaction`,
    v;
  t[2] === _
    ? (v = t[3])
    : ((v = l(
        Or,
        kr,
        Ar,
        `before:inset-y-0 min-h-[70px] items-center px-0 py-2 text-base`,
        _,
      )),
      (t[2] = _),
      (t[3] = v));
  let y;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = l(Mr, `flex min-w-0 items-center gap-3`)), (t[4] = y))
    : (y = t[4]);
  let b;
  t[5] === a
    ? (b = t[6])
    : ((b = (0, $.jsx)(`div`, {
        className: `flex size-7 shrink-0 items-center justify-center`,
        children: a,
      })),
      (t[5] = a),
      (t[6] = b));
  let x;
  t[7] === o
    ? (x = t[8])
    : ((x = (0, $.jsx)(`span`, {
        className: `block min-w-0 truncate text-default`,
        children: o,
      })),
      (t[7] = o),
      (t[8] = x));
  let S;
  t[9] !== s || t[10] !== x
    ? ((S = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-3`,
        children: [x, s],
      })),
      (t[9] = s),
      (t[10] = x),
      (t[11] = S))
    : (S = t[11]);
  let C;
  t[12] !== b || t[13] !== S
    ? ((C = (0, $.jsxs)(`div`, { className: y, children: [b, S] })),
      (t[12] = b),
      (t[13] = S),
      (t[14] = C))
    : (C = t[14]);
  let w;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = l(Mr, `text-secondary max-[680px]:hidden`)), (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] === c
    ? (T = t[17])
    : ((T = (0, $.jsx)(`div`, { className: w, children: c })),
      (t[16] = c),
      (t[17] = T));
  let E;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = l(Mr, `flex min-w-0 justify-end gap-1`)), (t[18] = E))
    : (E = t[18]);
  let D;
  t[19] === n
    ? (D = t[20])
    : ((D = (0, $.jsx)(`div`, { className: E, children: n })),
      (t[19] = n),
      (t[20] = D));
  let O;
  t[21] !== u ||
  t[22] !== d ||
  t[23] !== C ||
  t[24] !== T ||
  t[25] !== D ||
  t[26] !== v
    ? ((O = (0, $.jsxs)(`div`, {
        "data-project-row": !0,
        role: `presentation`,
        className: v,
        onClick: u,
        onDoubleClick: d,
        children: [C, T, D],
      })),
      (t[21] = u),
      (t[22] = d),
      (t[23] = C),
      (t[24] = T),
      (t[25] = D),
      (t[26] = v),
      (t[27] = O))
    : (O = t[27]);
  let k;
  return (
    t[28] !== r || t[29] !== O || t[30] !== g
      ? ((k = (0, $.jsxs)(`div`, {
          "data-project-row-wrapper": !0,
          className: g,
          children: [O, r],
        })),
        (t[28] = r),
        (t[29] = O),
        (t[30] = g),
        (t[31] = k))
      : (k = t[31]),
    k
  );
}
function vi(e) {
  let t = (0, Q.c)(90),
    {
      canStartLocalTask: n,
      conversationFilter: i,
      expanded: a,
      isPinned: o,
      onToggleExpanded: c,
      project: u,
      projectCrudStatus: d,
      row: f,
      searchForcedExpanded: p,
    } = e,
    m = be(s),
    h = ee(),
    g = he(),
    _ = ne(),
    { data: y } = R(r.LOCAL_PROJECTS),
    x = Le(q),
    C;
  t[0] !== x || t[1] !== y || t[2] !== u.gizmo.id
    ? ((C = Me(u.gizmo.id, y, x)),
      (t[0] = x),
      (t[1] = y),
      (t[2] = u.gizmo.id),
      (t[3] = C))
    : (C = t[3]);
  let w = C,
    T;
  t[4] !== u || t[5] !== _ || t[6] !== m
    ? ((T = (e) => {
        tt({ scope: m, isPinned: e, project: u, queryClient: _ }).catch((e) => {
          m.get(W).warning(
            (e instanceof Error ? He(e)?.trim() : null) ||
              (0, $.jsx)(S, { ...ct.failed }),
            { duration: 2 },
          );
        });
      }),
      (t[4] = u),
      (t[5] = _),
      (t[6] = m),
      (t[7] = T))
    : (T = t[7]);
  let E = T,
    D = te(`2929091547`),
    O;
  t[8] !== n || t[9] !== w || t[10] !== u || t[11] !== m
    ? ((O =
        n && w == null
          ? () => {
              Gn(m, u);
            }
          : void 0),
      (t[8] = n),
      (t[9] = w),
      (t[10] = u),
      (t[11] = m),
      (t[12] = O))
    : (O = t[12]);
  let k = O,
    A;
  t[13] !== h || t[14] !== o
    ? ((A = h.formatMessage(
        o
          ? {
              id: `projectsIndex.chatGpt.unpinProject`,
              defaultMessage: `Unpin project`,
              description: `Button label to unpin a ChatGPT project from the projects index`,
            }
          : {
              id: `projectsIndex.chatGpt.pinProject`,
              defaultMessage: `Pin project`,
              description: `Button label to pin a ChatGPT project from the projects index`,
            },
      )),
      (t[13] = h),
      (t[14] = o),
      (t[15] = A))
    : (A = t[15]);
  let j = A,
    M = f.matchingThreadKeys.length > 0 || f.matchingConversations.length > 0,
    N;
  if (a) {
    let e;
    (t[16] !== n ||
    t[17] !== i ||
    t[18] !== M ||
    t[19] !== w ||
    t[20] !== u.gizmo.id ||
    t[21] !== f.localThreadKeys ||
    t[22] !== f.matchingConversations ||
    t[23] !== f.matchingThreadKeys ||
    t[24] !== f.name
      ? ((e = M
          ? (0, $.jsx)(yi, {
              conversations: f.matchingConversations,
              projectName: f.name,
              threadKeys: f.matchingThreadKeys,
            })
          : (0, $.jsx)(xi, {
              conversationFilter: i,
              hideEmptyState: w != null && n && f.localThreadKeys.length > 0,
              localThreadKeys: f.localThreadKeys,
              projectId: u.gizmo.id,
              projectName: f.name,
              showLocalTasks: n,
            })),
        (t[16] = n),
        (t[17] = i),
        (t[18] = M),
        (t[19] = w),
        (t[20] = u.gizmo.id),
        (t[21] = f.localThreadKeys),
        (t[22] = f.matchingConversations),
        (t[23] = f.matchingThreadKeys),
        (t[24] = f.name),
        (t[25] = e))
      : (e = t[25]),
      (N = e));
  }
  let F;
  t[26] !== E ||
  t[27] !== k ||
  t[28] !== o ||
  t[29] !== w ||
  t[30] !== u ||
  t[31] !== d ||
  t[32] !== f.name
    ? ((F = (0, $.jsx)(Pr, {
        isPinned: o,
        linkedLocalProjectId: w,
        project: u,
        projectName: f.name,
        projectCrudStatus: d,
        onNewLocalTask: k,
        onPinnedChange: E,
      })),
      (t[26] = E),
      (t[27] = k),
      (t[28] = o),
      (t[29] = w),
      (t[30] = u),
      (t[31] = d),
      (t[32] = f.name),
      (t[33] = F))
    : (F = t[33]);
  let I;
  t[34] !== E || t[35] !== o
    ? ((I = () => {
        E(!o);
      }),
      (t[34] = E),
      (t[35] = o),
      (t[36] = I))
    : (I = t[36]);
  let z;
  t[37] === o
    ? (z = t[38])
    : ((z = o
        ? (0, $.jsx)(v, { "aria-hidden": !1, asset: Ae })
        : (0, $.jsx)(v, { "aria-hidden": !1, asset: ae })),
      (t[37] = o),
      (t[38] = z));
  let B;
  t[39] !== j || t[40] !== I || t[41] !== z
    ? ((B = (0, $.jsx)(b, {
        "aria-label": j,
        className: X,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: I,
        children: z,
      })),
      (t[39] = j),
      (t[40] = I),
      (t[41] = z),
      (t[42] = B))
    : (B = t[42]);
  let V;
  t[43] !== k ||
  t[44] !== h ||
  t[45] !== w ||
  t[46] !== g ||
  t[47] !== u.gizmo.id ||
  t[48] !== D ||
  t[49] !== m
    ? ((V =
        k == null
          ? (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(b, {
                "aria-label": h.formatMessage({
                  id: `projectsIndex.chatGpt.startProjectChat`,
                  defaultMessage: `Start new chat in project`,
                  description: `Button label to start a new ChatGPT chat from the projects index`,
                }),
                className: X,
                color: `ghostSecondary`,
                size: `icon`,
                onClick: () => {
                  if (
                    (Ct(
                      m,
                      w == null ? null : { projectId: w, projectKind: `local` },
                    ),
                    D || w != null)
                  ) {
                    g(re(u.gizmo.id));
                    return;
                  }
                  g(`/`, { state: { chatGptProjectId: u.gizmo.id } });
                },
                children: (0, $.jsx)(v, { "aria-hidden": !1, asset: L }),
              }),
            })
          : null),
      (t[43] = k),
      (t[44] = h),
      (t[45] = w),
      (t[46] = g),
      (t[47] = u.gizmo.id),
      (t[48] = D),
      (t[49] = m),
      (t[50] = V))
    : (V = t[50]);
  let H;
  t[51] !== k || t[52] !== h
    ? ((H =
        k == null
          ? null
          : (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(b, {
                "aria-label": h.formatMessage({
                  id: `projectsIndex.chatGpt.startLocalProjectTask`,
                  defaultMessage: `Start new local chat in project`,
                  description: `Button label to start a local Codex task in a ChatGPT project from the projects index`,
                }),
                className: X,
                color: `ghostSecondary`,
                size: `icon`,
                onClick: k,
                children: (0, $.jsx)(v, { "aria-hidden": !1, asset: L }),
              }),
            })),
      (t[51] = k),
      (t[52] = h),
      (t[53] = H))
    : (H = t[53]);
  let U;
  t[54] !== H || t[55] !== F || t[56] !== B || t[57] !== V
    ? ((U = (0, $.jsxs)($.Fragment, { children: [F, B, V, H] })),
      (t[54] = H),
      (t[55] = F),
      (t[56] = B),
      (t[57] = V),
      (t[58] = U))
    : (U = t[58]);
  let G;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(Ie, {})), (t[59] = G))
    : (G = t[59]);
  let K;
  t[60] === u
    ? (K = t[61])
    : ((K = Lt(u) ? (0, $.jsx)(dt, { className: `icon-xs` }) : void 0),
      (t[60] = u),
      (t[61] = K));
  let J;
  t[62] !== u.gizmo.display.emoji ||
  t[63] !== u.gizmo.display.theme ||
  t[64] !== K
    ? ((J = (0, $.jsx)(Ht, {
        className: `icon-xs`,
        size: 16,
        color: u.gizmo.display.theme,
        fallbackIcon: G,
        icon: u.gizmo.display.emoji,
        sharedIcon: K,
      })),
      (t[62] = u.gizmo.display.emoji),
      (t[63] = u.gizmo.display.theme),
      (t[64] = K),
      (t[65] = J))
    : (J = t[65]);
  let Y;
  t[66] !== a || t[67] !== h || t[68] !== c || t[69] !== p
    ? ((Y = p
        ? null
        : (0, $.jsx)(b, {
            className: `group/project-toggle`,
            "aria-label": h.formatMessage({
              id: `projectsIndex.chatGpt.toggleProject`,
              defaultMessage: `Toggle project`,
              description: `Accessible label for expanding or collapsing a ChatGPT project row`,
            }),
            "aria-expanded": a,
            color: `ghostMuted`,
            size: `inline`,
            onClick: (e) => {
              (e.stopPropagation(), c());
            },
            children: (0, $.jsx)(v, {
              className: l(
                `shrink-0 text-secondary opacity-0 transition-transform group-hover/project-row:opacity-100 group-focus-visible/project-toggle:opacity-100`,
                a ? `rotate-0 opacity-100` : `-rotate-90`,
              ),
              asset: P,
            }),
          })),
      (t[66] = a),
      (t[67] = h),
      (t[68] = c),
      (t[69] = p),
      (t[70] = Y))
    : (Y = t[70]);
  let ie;
  t[71] === f.modifiedAt
    ? (ie = t[72])
    : ((ie = (0, $.jsx)(wr, { modifiedAt: f.modifiedAt })),
      (t[71] = f.modifiedAt),
      (t[72] = ie));
  let oe;
  t[73] !== c || t[74] !== p
    ? ((oe = p
        ? void 0
        : (e) => {
            e.defaultPrevented || e.detail > 1 || Zr(e.target) || c();
          }),
      (t[73] = c),
      (t[74] = p),
      (t[75] = oe))
    : (oe = t[75]);
  let se;
  t[76] !== w || t[77] !== g || t[78] !== u.gizmo.id
    ? ((se =
        w == null
          ? void 0
          : (e) => {
              e.defaultPrevented || Zr(e.target) || g(re(u.gizmo.id));
            }),
      (t[76] = w),
      (t[77] = g),
      (t[78] = u.gizmo.id),
      (t[79] = se))
    : (se = t[79]);
  let ce;
  return (
    t[80] !== a ||
    t[81] !== N ||
    t[82] !== f.name ||
    t[83] !== U ||
    t[84] !== J ||
    t[85] !== Y ||
    t[86] !== ie ||
    t[87] !== oe ||
    t[88] !== se
      ? ((ce = (0, $.jsx)(_i, {
          actions: U,
          expandedContent: N,
          isExpanded: a,
          leading: J,
          name: f.name,
          nameTrailing: Y,
          updated: ie,
          onClick: oe,
          onDoubleClick: se,
        })),
        (t[80] = a),
        (t[81] = N),
        (t[82] = f.name),
        (t[83] = U),
        (t[84] = J),
        (t[85] = Y),
        (t[86] = ie),
        (t[87] = oe),
        (t[88] = se),
        (t[89] = ce))
      : (ce = t[89]),
    ce
  );
}
function yi(e) {
  let t = (0, Q.c)(13),
    { conversations: n, projectName: r, threadKeys: i } = e,
    a = ee(),
    o;
  t[0] !== a || t[1] !== r
    ? ((o = a.formatMessage(
        {
          id: `projectsIndex.search.matches.ariaLabel`,
          defaultMessage: `Search matches in {projectName}`,
          description: `Accessible label for matching tasks and chats in a project search result`,
        },
        { projectName: r },
      )),
      (t[0] = a),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== a || t[4] !== r || t[5] !== i
    ? ((s =
        i.length > 0
          ? (0, $.jsx)(Un, {
              ariaLabel: a.formatMessage(
                {
                  id: `projectsIndex.search.localTasks.ariaLabel`,
                  defaultMessage: `Matching local chats in {projectName}`,
                  description: `Accessible label for local Codex tasks matching a projects search`,
                },
                { projectName: r },
              ),
              itemWrapper: Ai,
              rowOptions: {
                canPin: !1,
                hideTimestamp: !0,
                variant: `tableRow`,
              },
              threadKeys: i,
              variant: `tableRow`,
            })
          : null),
      (t[3] = a),
      (t[4] = r),
      (t[5] = i),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === n ? (c = t[8]) : ((c = n.map(bi)), (t[7] = n), (t[8] = c));
  let l;
  return (
    t[9] !== o || t[10] !== s || t[11] !== c
      ? ((l = (0, $.jsxs)(`div`, {
          className: `pb-3`,
          "aria-label": o,
          role: `list`,
          children: [s, c],
        })),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
function bi(e) {
  return (0, $.jsx)(
    `div`,
    { role: `listitem`, children: (0, $.jsx)(Ei, { conversation: e }) },
    e.id,
  );
}
function xi(e) {
  let t = (0, Q.c)(30),
    {
      conversationFilter: n,
      hideEmptyState: r,
      localThreadKeys: i,
      projectId: a,
      projectName: o,
      showLocalTasks: s,
    } = e,
    c = ee(),
    l;
  t[0] !== n || t[1] !== a
    ? ((l = In(a, { conversationFilter: n, surface: `sidebar` })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = l))
    : (l = t[2]);
  let {
      data: u,
      fetchNextPage: d,
      hasNextPage: f,
      isError: p,
      isFetchingNextPage: h,
      isLoading: g,
    } = m(l),
    _;
  if (
    t[3] !== n ||
    t[4] !== u?.pages ||
    t[5] !== r ||
    t[6] !== p ||
    t[7] !== g
  ) {
    let e = u?.pages.flatMap(Ci).filter((e) => pn(e.conversation_origin, n));
    if (g) {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ti, {
            children: (0, $.jsx)(Xn, {
              children: (0, $.jsx)(S, {
                id: `projectsIndex.chatGpt.chats.loading`,
                defaultMessage: `Loading chats`,
                description: `Loading state for an expanded ChatGPT project on the projects index`,
              }),
            }),
          })),
          (t[9] = e))
        : (e = t[9]),
        (_ = e));
    } else if (p) {
      let e;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ti, {
            children: (0, $.jsx)(S, {
              id: `projectsIndex.chatGpt.chats.error`,
              defaultMessage: `Could not load chats`,
              description: `Error state for an expanded ChatGPT project on the projects index`,
            }),
          })),
          (t[10] = e))
        : (e = t[10]),
        (_ = e));
    } else if (e?.length === 0) {
      let e;
      (t[11] === r
        ? (e = t[12])
        : ((e = r
            ? null
            : (0, $.jsx)(Ti, {
                children: (0, $.jsx)(S, {
                  id: `projectsIndex.chatGpt.chats.empty`,
                  defaultMessage: `No chats`,
                  description: `Empty state for an expanded ChatGPT project on the projects index`,
                }),
              })),
          (t[11] = r),
          (t[12] = e)),
        (_ = e));
    } else _ = e?.map(Si);
    ((t[3] = n),
      (t[4] = u?.pages),
      (t[5] = r),
      (t[6] = p),
      (t[7] = g),
      (t[8] = _));
  } else _ = t[8];
  let v;
  t[13] !== c || t[14] !== o
    ? ((v = c.formatMessage(
        {
          id: `projectsIndex.chatGpt.chats.ariaLabel`,
          defaultMessage: `Chats in {projectName}`,
          description: `Accessible label for chats in an expanded ChatGPT project on the projects index`,
        },
        { projectName: o },
      )),
      (t[13] = c),
      (t[14] = o),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== i || t[17] !== a || t[18] !== o || t[19] !== s
    ? ((y = s
        ? (0, $.jsx)(wi, { projectId: a, projectName: o, threadKeys: i })
        : null),
      (t[16] = i),
      (t[17] = a),
      (t[18] = o),
      (t[19] = s),
      (t[20] = y))
    : (y = t[20]);
  let x;
  t[21] !== d || t[22] !== f || t[23] !== h
    ? ((x = f
        ? (0, $.jsx)(b, {
            className: `mt-1`,
            color: `ghostMuted`,
            disabled: h,
            onClick: () => {
              d();
            },
            children: h
              ? (0, $.jsx)(S, {
                  id: `projectsIndex.chatGpt.chats.loadingMore`,
                  defaultMessage: `Loading…`,
                  description: `Button label while loading more ChatGPT project chats`,
                })
              : (0, $.jsx)(S, {
                  id: `projectsIndex.chatGpt.chats.showMore`,
                  defaultMessage: `Show more`,
                  description: `Button label to load more ChatGPT project chats`,
                }),
          })
        : null),
      (t[21] = d),
      (t[22] = f),
      (t[23] = h),
      (t[24] = x))
    : (x = t[24]);
  let C;
  return (
    t[25] !== _ || t[26] !== v || t[27] !== y || t[28] !== x
      ? ((C = (0, $.jsxs)(`div`, {
          className: `pb-3`,
          "aria-label": v,
          role: `list`,
          children: [y, _, x],
        })),
        (t[25] = _),
        (t[26] = v),
        (t[27] = y),
        (t[28] = x),
        (t[29] = C))
      : (C = t[29]),
    C
  );
}
function Si(e) {
  return (0, $.jsx)(
    `div`,
    { role: `listitem`, children: (0, $.jsx)(Ei, { conversation: e }) },
    e.id,
  );
}
function Ci(e) {
  return e.items;
}
function wi(e) {
  let t = (0, Q.c)(5),
    { projectId: n, projectName: r, threadKeys: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { canPin: !1, hideTimestamp: !0, variant: `tableRow` }), (t[0] = a))
    : (a = t[0]);
  let o;
  return (
    t[1] !== n || t[2] !== r || t[3] !== i
      ? ((o = (0, $.jsx)(yr, {
          projectId: n,
          projectName: r,
          itemWrapper: Ai,
          rowOptions: a,
          threadKeys: i,
          variant: `tableRow`,
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = i),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Ti(e) {
  let t = (0, Q.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`div`, {
          className: `py-1 ps-7 text-base text-secondary`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ei(e) {
  let t = (0, Q.c)(57),
    { conversation: n } = e,
    r = be(s),
    i = ee(),
    a = he(),
    o;
  t[0] !== n.mapping || t[1] !== n.title
    ? ((o = Kt(n.title, n.mapping)),
      (t[0] = n.mapping),
      (t[1] = n.title),
      (t[2] = o))
    : (o = t[2]);
  let c = o,
    u;
  t[3] !== i || t[4] !== c
    ? ((u = c ?? i.formatMessage(Vn.newChat)),
      (t[3] = i),
      (t[4] = c),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  t[6] !== n.create_time || t[7] !== n.update_time
    ? ((f = et({ createTime: n.create_time, updateTime: n.update_time })),
      (t[6] = n.create_time),
      (t[7] = n.update_time),
      (t[8] = f))
    : (f = t[8]);
  let p = f,
    m;
  t[9] !== n.gizmo_id || t[10] !== n.id || t[11] !== a
    ? ((m = () => {
        a(ue(n.id, { gizmoId: n.gizmo_id }));
      }),
      (t[9] = n.gizmo_id),
      (t[10] = n.id),
      (t[11] = a),
      (t[12] = m))
    : (m = t[12]);
  let h = m,
    g;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = l(
        Or,
        kr,
        `before:inset-y-0 group/thread-row cursor-interaction h-9 items-center text-base leading-9`,
      )),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === h
    ? (_ = t[15])
    : ((_ = (e) => {
        e.defaultPrevented || Zr(e.target) || h();
      }),
      (t[14] = h),
      (t[15] = _));
  let y, x;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = l(Mr, `flex min-w-0 items-center gap-3`)),
      (x = (0, $.jsx)(`span`, { className: `w-4 shrink-0` })),
      (t[16] = y),
      (t[17] = x))
    : ((y = t[16]), (x = t[17]));
  let S;
  t[18] === n.id
    ? (S = t[19])
    : ((S = (0, $.jsx)(gr, { threadId: n.id })), (t[18] = n.id), (t[19] = S));
  let C;
  t[20] === d
    ? (C = t[21])
    : ((C = (0, $.jsx)(`span`, { className: `min-w-0 truncate`, children: d })),
      (t[20] = d),
      (t[21] = C));
  let w;
  t[22] !== C || t[23] !== S
    ? ((w = (0, $.jsxs)(`div`, {
        className: y,
        children: [
          x,
          (0, $.jsxs)(`span`, {
            className: `flex min-w-0 items-center gap-1 truncate`,
            children: [S, C],
          }),
        ],
      })),
      (t[22] = C),
      (t[23] = S),
      (t[24] = w))
    : (w = t[24]);
  let T;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = l(Mr, `text-secondary max-[680px]:hidden`)), (t[25] = T))
    : (T = t[25]);
  let E;
  t[26] === p
    ? (E = t[27])
    : ((E = (0, $.jsx)(`span`, {
        className: T,
        children: (0, $.jsx)(wr, { modifiedAt: p }),
      })),
      (t[26] = p),
      (t[27] = E));
  let D;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = l(Mr, `flex min-w-0 justify-end gap-1`)), (t[28] = D))
    : (D = t[28]);
  let O;
  t[29] !== n.is_starred || t[30] !== i
    ? ((O = i.formatMessage(n.is_starred === !0 ? ot : zt)),
      (t[29] = n.is_starred),
      (t[30] = i),
      (t[31] = O))
    : (O = t[31]);
  let k;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = l(
        X,
        `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100`,
      )),
      (t[32] = k))
    : (k = t[32]);
  let j;
  t[33] !== n || t[34] !== r
    ? ((j = () => {
        er({ scope: r, conversation: n, isPinned: n.is_starred !== !0 });
      }),
      (t[33] = n),
      (t[34] = r),
      (t[35] = j))
    : (j = t[35]);
  let M;
  t[36] === n.is_starred
    ? (M = t[37])
    : ((M =
        n.is_starred === !0
          ? (0, $.jsx)(v, { "aria-hidden": !1, asset: Ae })
          : (0, $.jsx)(v, { "aria-hidden": !1, asset: ae })),
      (t[36] = n.is_starred),
      (t[37] = M));
  let N;
  t[38] !== O || t[39] !== j || t[40] !== M
    ? ((N = (0, $.jsx)(b, {
        "aria-label": O,
        className: k,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: j,
        children: M,
      })),
      (t[38] = O),
      (t[39] = j),
      (t[40] = M),
      (t[41] = N))
    : (N = t[41]);
  let P;
  t[42] === i
    ? (P = t[43])
    : ((P = i.formatMessage({
        id: `projectsIndex.chatGpt.openChat`,
        defaultMessage: `Open chat`,
        description: `Button label to open a chat from an expanded ChatGPT project row`,
      })),
      (t[42] = i),
      (t[43] = P));
  let F;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = l(
        X,
        `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100`,
      )),
      (t[44] = F))
    : (F = t[44]);
  let I;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(A, { className: `icon-xs` })), (t[45] = I))
    : (I = t[45]);
  let L;
  t[46] !== h || t[47] !== P
    ? ((L = (0, $.jsx)(b, {
        "aria-label": P,
        className: F,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: h,
        children: I,
      })),
      (t[46] = h),
      (t[47] = P),
      (t[48] = L))
    : (L = t[48]);
  let R;
  t[49] !== N || t[50] !== L
    ? ((R = (0, $.jsxs)(`span`, { className: D, children: [N, L] })),
      (t[49] = N),
      (t[50] = L),
      (t[51] = R))
    : (R = t[51]);
  let z;
  return (
    t[52] !== w || t[53] !== E || t[54] !== R || t[55] !== _
      ? ((z = (0, $.jsxs)(`div`, {
          className: g,
          onClick: _,
          role: `presentation`,
          children: [w, E, R],
        })),
        (t[52] = w),
        (t[53] = E),
        (t[54] = R),
        (t[55] = _),
        (t[56] = z))
      : (z = t[56]),
    z
  );
}
function Di(e) {
  let t = (0, Q.c)(78),
    {
      expanded: n,
      onShowAllChange: i,
      onToggleExpanded: a,
      row: o,
      searchForcedExpanded: c,
      showAll: u,
      showLocalBadge: d,
    } = e,
    f = be(s),
    p = ee(),
    m = kt(),
    { data: h } = R(r.PINNED_PROJECT_IDS),
    g;
  t[0] !== h || t[1] !== o.group.projectId
    ? ((g = h?.includes(o.group.projectId)),
      (t[0] = h),
      (t[1] = o.group.projectId),
      (t[2] = g))
    : (g = t[2]);
  let _ = g === !0,
    y;
  t[3] === a
    ? (y = t[4])
    : ((y = (e) => {
        e.defaultPrevented || e.detail > 1 || Zr(e.target) || a();
      }),
      (t[3] = a),
      (t[4] = y));
  let x = y,
    C;
  t[5] !== o.group || t[6] !== m
    ? ((C = (e) => {
        e.defaultPrevented || Zr(e.target) || m(o.group);
      }),
      (t[5] = o.group),
      (t[6] = m),
      (t[7] = C))
    : (C = t[7]);
  let w = C,
    T;
  t[8] === o
    ? (T = t[9])
    : ((T = (0, $.jsx)(Fi, { row: o })), (t[8] = o), (t[9] = T));
  let E;
  t[10] !== p || t[11] !== _
    ? ((E = _
        ? p.formatMessage({
            id: `projectsIndex.unpinProject`,
            defaultMessage: `Unpin project`,
            description: `Button label to unpin a project from the projects index`,
          })
        : p.formatMessage({
            id: `projectsIndex.pinProject`,
            defaultMessage: `Pin project`,
            description: `Button label to pin a project from the projects index`,
          })),
      (t[10] = p),
      (t[11] = _),
      (t[12] = E))
    : (E = t[12]);
  let D;
  t[13] !== h || t[14] !== o.group.projectId || t[15] !== f
    ? ((D = () => {
        Re(f, r.PINNED_PROJECT_IDS, Li(h, o.group.projectId));
      }),
      (t[13] = h),
      (t[14] = o.group.projectId),
      (t[15] = f),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] === _
    ? (O = t[18])
    : ((O = _
        ? (0, $.jsx)(v, { "aria-hidden": !1, asset: Ae })
        : (0, $.jsx)(v, { "aria-hidden": !1, asset: ae })),
      (t[17] = _),
      (t[18] = O));
  let k;
  t[19] !== E || t[20] !== D || t[21] !== O
    ? ((k = (0, $.jsx)(b, {
        "aria-label": E,
        className: X,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: D,
        children: O,
      })),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k))
    : (k = t[22]);
  let A;
  t[23] === p
    ? (A = t[24])
    : ((A = p.formatMessage({
        id: `projectsIndex.startProjectChat`,
        defaultMessage: `Start new chat in project`,
        description: `Button label to start a new task from the projects index`,
      })),
      (t[23] = p),
      (t[24] = A));
  let j;
  t[25] !== o.group || t[26] !== m
    ? ((j = () => m(o.group)), (t[25] = o.group), (t[26] = m), (t[27] = j))
    : (j = t[27]);
  let M;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(v, { "aria-hidden": !1, asset: L })), (t[28] = M))
    : (M = t[28]);
  let N;
  t[29] !== j || t[30] !== A
    ? ((N = (0, $.jsx)(b, {
        "aria-label": A,
        className: X,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: j,
        children: M,
      })),
      (t[29] = j),
      (t[30] = A),
      (t[31] = N))
    : (N = t[31]);
  let F;
  t[32] !== N || t[33] !== T || t[34] !== k
    ? ((F = (0, $.jsxs)($.Fragment, { children: [T, k, N] })),
      (t[32] = N),
      (t[33] = T),
      (t[34] = k),
      (t[35] = F))
    : (F = t[35]);
  let I;
  t[36] !== n || t[37] !== i || t[38] !== o || t[39] !== c || t[40] !== u
    ? ((I = n
        ? (0, $.jsx)(Oi, {
            onShowAllChange: i,
            row: o,
            searchForcedExpanded: c,
            showAll: u,
          })
        : null),
      (t[36] = n),
      (t[37] = i),
      (t[38] = o),
      (t[39] = c),
      (t[40] = u),
      (t[41] = I))
    : (I = t[41]);
  let z;
  t[42] !== n || t[43] !== o.group.hostId || t[44] !== o.group.projectKind
    ? ((z =
        o.group.projectKind === `remote`
          ? (0, $.jsx)(vt, {
              className: `icon-xs shrink-0`,
              remoteHostId: o.group.hostId,
              isRemoteProject: !0,
            })
          : n
            ? (0, $.jsx)(ii, { className: `icon-xs shrink-0` })
            : (0, $.jsx)(We, { className: `icon-xs shrink-0` })),
      (t[42] = n),
      (t[43] = o.group.hostId),
      (t[44] = o.group.projectKind),
      (t[45] = z))
    : (z = t[45]);
  let B;
  t[46] !== o.group.projectId || t[47] !== o.name || t[48] !== z
    ? ((B = (0, $.jsx)(nr, {
        projectId: o.group.projectId,
        projectName: o.name,
        buttonClassName: `!h-7 !w-7 !p-1 [&>svg]:!h-4 [&>svg]:!w-4`,
        fallbackIcon: z,
        markerClassName: `h-4 w-4`,
      })),
      (t[46] = o.group.projectId),
      (t[47] = o.name),
      (t[48] = z),
      (t[49] = B))
    : (B = t[49]);
  let te;
  t[50] !== p || t[51] !== o.group.projectKind || t[52] !== d
    ? ((te =
        d && o.group.projectKind === `local`
          ? (0, $.jsx)(H, {
              tooltipContent: (0, $.jsx)(S, {
                id: `projectsIndex.localProject.tooltip`,
                defaultMessage: `ChatGPT works locally on your computer and can read and edit this project's contents`,
                description: `Tooltip explaining the laptop icon shown for local projects`,
              }),
              children: (0, $.jsx)(`button`, {
                type: `button`,
                "aria-label": p.formatMessage({
                  id: `projectsIndex.localProject.accessibleLabel`,
                  defaultMessage: `Local project`,
                  description: `Accessible label for the laptop icon shown for local projects`,
                }),
                className: `inline-flex shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                children: (0, $.jsx)(v, {
                  className: `text-secondary`,
                  asset: ve,
                }),
              }),
            })
          : null),
      (t[50] = p),
      (t[51] = o.group.projectKind),
      (t[52] = d),
      (t[53] = te))
    : (te = t[53]);
  let V;
  t[54] !== o.group.hostId || t[55] !== o.group.projectKind
    ? ((V =
        o.group.projectKind === `remote` && o.group.hostId != null
          ? (0, $.jsx)(ki, { hostId: o.group.hostId })
          : null),
      (t[54] = o.group.hostId),
      (t[55] = o.group.projectKind),
      (t[56] = V))
    : (V = t[56]);
  let U;
  t[57] !== n || t[58] !== p || t[59] !== a || t[60] !== c
    ? ((U = c
        ? null
        : (0, $.jsx)(b, {
            className: `group/project-toggle`,
            "aria-label": p.formatMessage({
              id: `projectsIndex.toggleProject`,
              defaultMessage: `Toggle project`,
              description: `Accessible label for expanding or collapsing a project row`,
            }),
            "aria-expanded": n,
            color: `ghostMuted`,
            size: `inline`,
            onClick: (e) => {
              (e.stopPropagation(), a());
            },
            children: (0, $.jsx)(v, {
              className: l(
                `shrink-0 text-secondary opacity-0 transition-transform group-hover/project-row:opacity-100 group-focus-visible/project-toggle:opacity-100`,
                n ? `rotate-0 opacity-100` : `-rotate-90`,
              ),
              asset: P,
            }),
          })),
      (t[57] = n),
      (t[58] = p),
      (t[59] = a),
      (t[60] = c),
      (t[61] = U))
    : (U = t[61]);
  let W;
  t[62] !== te || t[63] !== V || t[64] !== U
    ? ((W = (0, $.jsxs)($.Fragment, { children: [te, V, U] })),
      (t[62] = te),
      (t[63] = V),
      (t[64] = U),
      (t[65] = W))
    : (W = t[65]);
  let G;
  t[66] === o.modifiedAt
    ? (G = t[67])
    : ((G = (0, $.jsx)(wr, { modifiedAt: o.modifiedAt })),
      (t[66] = o.modifiedAt),
      (t[67] = G));
  let K = c ? void 0 : x,
    q;
  return (
    t[68] !== n ||
    t[69] !== w ||
    t[70] !== o.name ||
    t[71] !== F ||
    t[72] !== I ||
    t[73] !== B ||
    t[74] !== W ||
    t[75] !== G ||
    t[76] !== K
      ? ((q = (0, $.jsx)(_i, {
          actions: F,
          expandedContent: I,
          isExpanded: n,
          leading: B,
          name: o.name,
          nameTrailing: W,
          updated: G,
          onClick: K,
          onDoubleClick: w,
        })),
        (t[68] = n),
        (t[69] = w),
        (t[70] = o.name),
        (t[71] = F),
        (t[72] = I),
        (t[73] = B),
        (t[74] = W),
        (t[75] = G),
        (t[76] = K),
        (t[77] = q))
      : (q = t[77]),
    q
  );
}
function Oi(e) {
  let t = (0, Q.c)(11),
    { onShowAllChange: n, row: r, searchForcedExpanded: i, showAll: a } = e,
    o = ee(),
    s = Y(rn, r.group.projectId),
    c = i ? null : s,
    l;
  t[0] !== o || t[1] !== r.name
    ? ((l = o.formatMessage(
        {
          id: `projectsIndex.recentChats.ariaLabel`,
          defaultMessage: `Recent chats in {projectName}`,
          description: `Accessible label for expanded project recent tasks`,
        },
        { projectName: r.name },
      )),
      (t[0] = o),
      (t[1] = r.name),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(S, {
        id: `projectsIndex.recentChats.empty`,
        defaultMessage: `No chats`,
        description: `Empty state for an expanded project in the projects index`,
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = {
        canPin: !1,
        hideRemoteHostEnvIcon: !0,
        hideTimestamp: !0,
        variant: `tableRow`,
      }),
      (t[4] = d))
    : (d = t[4]);
  let f =
      r.matchingThreadKeys.length > 0
        ? r.matchingThreadKeys
        : r.recentThreadKeys,
    p;
  return (
    t[5] !== n || t[6] !== a || t[7] !== c || t[8] !== l || t[9] !== f
      ? ((p = (0, $.jsx)(`div`, {
          className: `pb-3`,
          children: (0, $.jsx)(Un, {
            catalogPageScope: c,
            ariaLabel: l,
            emptyState: u,
            emptyStateClassName: `px-2 py-1 text-base text-secondary`,
            expanded: a,
            itemWrapper: Ai,
            maxItems: 10,
            onExpandedChange: n,
            variant: `tableRow`,
            rowOptions: d,
            threadKeys: f,
          }),
        })),
        (t[5] = n),
        (t[6] = a),
        (t[7] = c),
        (t[8] = l),
        (t[9] = f),
        (t[10] = p))
      : (p = t[10]),
    p
  );
}
function ki(e) {
  let t = (0, Q.c)(2),
    { hostId: n } = e,
    { state: r } = tn(n);
  if (r == null) return null;
  let i;
  return (
    t[0] === n
      ? (i = t[1])
      : ((i = (0, $.jsx)(Qt, { hostId: n })), (t[0] = n), (t[1] = i)),
    i
  );
}
function Ai(e) {
  let t = (0, Q.c)(62),
    { children: n, className: r, threadKey: i } = e,
    a = be(s),
    o = ee(),
    c = he(),
    u = st(),
    d = Y(lt, i),
    f = d?.kind === `local` ? d.conversationId : null,
    p;
  t[0] === d
    ? (p = t[1])
    : ((p =
        d?.kind === `local`
          ? { hostId: d.hostId, threadId: d.conversationId }
          : null),
      (t[0] = d),
      (t[1] = p));
  let m = Y(C, p),
    h = Y(gn, i),
    g =
      d?.kind === `local`
        ? d.conversationId
        : d?.kind === `remote`
          ? d.task.id
          : null,
    _;
  t[2] !== d || t[3] !== h || t[4] !== g
    ? ((_ =
        g != null &&
        (h ||
          d?.kind !== `local` ||
          wn(d.hostId ?? d.summary?.hostId ?? `local`))),
      (t[2] = d),
      (t[3] = h),
      (t[4] = g),
      (t[5] = _))
    : (_ = t[5]);
  let y = _,
    x =
      d?.kind === `local`
        ? (m ?? d.summary?.updatedAt ?? null)
        : d?.kind === `remote`
          ? (d.task.updated_at ?? d.task.created_at ?? null)
          : null,
    S;
  t[6] !== c || t[7] !== u || t[8] !== a || t[9] !== i
    ? ((S = () => {
        fn(a, i, u, c);
      }),
      (t[6] = c),
      (t[7] = u),
      (t[8] = a),
      (t[9] = i),
      (t[10] = S))
    : (S = t[10]);
  let w = S,
    T;
  t[11] === w
    ? (T = t[12])
    : ((T = (e) => {
        e.defaultPrevented || e.detail > 1 || Zr(e.target) || w();
      }),
      (t[11] = w),
      (t[12] = T));
  let E = T,
    D;
  t[13] !== d?.kind || t[14] !== g || t[15] !== a
    ? ((D = (e) => {
        g != null &&
          On(a, g, e, void 0, d?.kind === `remote` ? `remote` : void 0);
      }),
      (t[13] = d?.kind),
      (t[14] = g),
      (t[15] = a),
      (t[16] = D))
    : (D = t[16]);
  let O = D,
    k;
  t[17] !== o || t[18] !== h
    ? ((k = o.formatMessage(h ? ot : zt)),
      (t[17] = o),
      (t[18] = h),
      (t[19] = k))
    : (k = t[19]);
  let j = k,
    M;
  t[20] === r
    ? (M = t[21])
    : ((M = l(
        Or,
        kr,
        `before:inset-y-0`,
        `group/thread-row cursor-interaction h-9 items-center text-base leading-9`,
        r,
      )),
      (t[20] = r),
      (t[21] = M));
  let N;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = l(Mr, `flex min-w-0 items-center gap-3`)), (t[22] = N))
    : (N = t[22]);
  let P = d ?? null,
    F;
  t[23] !== f || t[24] !== P
    ? ((F = (0, $.jsx)(ji, { entry: P, localConversationId: f })),
      (t[23] = f),
      (t[24] = P),
      (t[25] = F))
    : (F = t[25]);
  let I;
  t[26] === n
    ? (I = t[27])
    : ((I = (0, $.jsx)(`div`, { className: `min-w-0 flex-1`, children: n })),
      (t[26] = n),
      (t[27] = I));
  let L;
  t[28] !== F || t[29] !== I
    ? ((L = (0, $.jsxs)(`div`, { className: N, children: [F, I] })),
      (t[28] = F),
      (t[29] = I),
      (t[30] = L))
    : (L = t[30]);
  let R;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = l(Mr, `text-secondary max-[680px]:hidden`)), (t[31] = R))
    : (R = t[31]);
  let z;
  t[32] === x
    ? (z = t[33])
    : ((z = x == null ? null : (0, $.jsx)(wr, { modifiedAt: x })),
      (t[32] = x),
      (t[33] = z));
  let B;
  t[34] === z
    ? (B = t[35])
    : ((B = (0, $.jsx)(`span`, { className: R, children: z })),
      (t[34] = z),
      (t[35] = B));
  let te;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = l(Mr, `flex min-w-0 justify-end gap-1`)), (t[36] = te))
    : (te = t[36]);
  let V = d ?? null,
    H;
  t[37] !== w || t[38] !== V
    ? ((H = (0, $.jsx)(Mi, { entry: V, onOpenThread: w })),
      (t[37] = w),
      (t[38] = V),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] !== y || t[41] !== h || t[42] !== j || t[43] !== O
    ? ((U = y
        ? (0, $.jsx)(b, {
            "aria-label": j,
            className: l(
              X,
              `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100`,
            ),
            color: `ghostSecondary`,
            size: `icon`,
            onClick: () => O(!h),
            children: h
              ? (0, $.jsx)(v, { "aria-hidden": !1, asset: Ae })
              : (0, $.jsx)(v, { "aria-hidden": !1, asset: ae }),
          })
        : null),
      (t[40] = y),
      (t[41] = h),
      (t[42] = j),
      (t[43] = O),
      (t[44] = U))
    : (U = t[44]);
  let W;
  t[45] === o
    ? (W = t[46])
    : ((W = o.formatMessage({
        id: `projectsIndex.openThread`,
        defaultMessage: `Open chat`,
        description: `Button label to open a task from an expanded project row`,
      })),
      (t[45] = o),
      (t[46] = W));
  let G;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = l(
        X,
        `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100`,
      )),
      (t[47] = G))
    : (G = t[47]);
  let K;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, $.jsx)(A, { className: `icon-xs` })), (t[48] = K))
    : (K = t[48]);
  let q;
  t[49] !== w || t[50] !== W
    ? ((q = (0, $.jsx)(b, {
        "aria-label": W,
        className: G,
        color: `ghostSecondary`,
        size: `icon`,
        onClick: w,
        children: K,
      })),
      (t[49] = w),
      (t[50] = W),
      (t[51] = q))
    : (q = t[51]);
  let J;
  t[52] !== H || t[53] !== U || t[54] !== q
    ? ((J = (0, $.jsxs)(`span`, { className: te, children: [H, U, q] })),
      (t[52] = H),
      (t[53] = U),
      (t[54] = q),
      (t[55] = J))
    : (J = t[55]);
  let ne;
  return (
    t[56] !== E || t[57] !== L || t[58] !== B || t[59] !== J || t[60] !== M
      ? ((ne = (0, $.jsxs)(`div`, {
          className: M,
          role: `presentation`,
          onClick: E,
          children: [L, B, J],
        })),
        (t[56] = E),
        (t[57] = L),
        (t[58] = B),
        (t[59] = J),
        (t[60] = M),
        (t[61] = ne))
      : (ne = t[61]),
    ne
  );
}
function ji(e) {
  let t = (0, Q.c)(16),
    { entry: n, localConversationId: r } = e,
    i = n?.kind === `local` ? n.hostId : null,
    a = n?.kind === `local` ? (n.workspaceKind ?? null) : null,
    o;
  t[0] !== r || t[1] !== i || t[2] !== a
    ? ((o = { conversationId: r, hostId: i, summary: null, workspaceKind: a }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let s = Y(tr, o),
    c = n?.kind === `remote` ? n : null,
    l;
  t[4] === c ? (l = t[5]) : ((l = wt(c)), (t[4] = c), (t[5] = l));
  let u = Y(Et, l),
    d = Y(ft, r),
    f = Y(Ut, r),
    p = Y(x, r),
    m = n?.kind === `remote` ? u?.iconBadge : s?.iconBadge,
    h;
  t[6] !== n || t[7] !== f || t[8] !== d || t[9] !== p
    ? ((h = Ii({
        entry: n,
        localHasUnreadTurn: f,
        localStatusType: d,
        localUnreadMessageCount: p,
      })),
      (t[6] = n),
      (t[7] = f),
      (t[8] = d),
      (t[9] = p),
      (t[10] = h))
    : (h = t[10]);
  let g = h,
    _;
  t[11] !== m || t[12] !== g
    ? ((_ =
        m == null
          ? g == null
            ? null
            : (0, $.jsx)(fr, { statusState: g })
          : (0, $.jsx)(Qe, { badge: m })),
      (t[11] = m),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  return (
    t[14] === _
      ? (v = t[15])
      : ((v = (0, $.jsx)(`span`, {
          className: `flex h-7 w-7 shrink-0 items-center justify-center`,
          children: _,
        })),
        (t[14] = _),
        (t[15] = v)),
    v
  );
}
function Mi(e) {
  let t = (0, Q.c)(4),
    { entry: n, onOpenThread: r } = e;
  if (n?.kind === `local`) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, $.jsx)(Pi, { entry: n })), (t[0] = n), (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, $.jsx)(Ni, { onOpenThread: r })), (t[2] = r), (t[3] = i)),
    i
  );
}
function Ni(e) {
  let t = (0, Q.c)(17),
    { onOpenThread: n } = e,
    r = ee(),
    [i, a] = (0, zi.useState)(!1),
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = r.formatMessage({
        id: `projectsIndex.threadActions`,
        defaultMessage: `Chat actions`,
        description: `Button label for expanded project chat row actions`,
      })),
      (t[0] = r),
      (t[1] = o));
  let s = i && `opacity-100`,
    c;
  t[2] === s
    ? (c = t[3])
    : ((c = l(
        X,
        `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100`,
        s,
      )),
      (t[2] = s),
      (t[3] = c));
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(v, { "aria-hidden": !1, asset: _ })), (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== o || t[6] !== c
    ? ((d = (0, $.jsx)(b, {
        "aria-label": o,
        className: c,
        color: `ghostSecondary`,
        size: `icon`,
        children: u,
      })),
      (t[5] = o),
      (t[6] = c),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] === n
    ? (f = t[9])
    : ((f = () => {
        (n(), a(!1));
      }),
      (t[8] = n),
      (t[9] = f));
  let m;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(S, {
        id: `projectsIndex.openThreadMenuItem`,
        defaultMessage: `Open chat`,
        description: `Menu item to open a task from an expanded project row`,
      })),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] === f
    ? (h = t[12])
    : ((h = (0, $.jsx)(se.Item, {
        leftIconAsset: p,
        onSelect: f,
        children: m,
      })),
      (t[11] = f),
      (t[12] = h));
  let g;
  return (
    t[13] !== i || t[14] !== d || t[15] !== h
      ? ((g = (0, $.jsx)(Se, {
          align: `end`,
          contentWidth: `xs`,
          open: i,
          onOpenChange: a,
          triggerButton: d,
          children: h,
        })),
        (t[13] = i),
        (t[14] = d),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
function Pi(e) {
  let t = (0, Q.c)(6),
    { entry: n } = e,
    r = n.conversationId,
    i = Y($e, r) ?? n.summary?.title ?? null,
    a = n.cwd,
    o = n.hostId,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = l(
        X,
        `opacity-0 group-hover/thread-row:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100`,
      )),
      (t[0] = s))
    : (s = t[0]);
  let c;
  return (
    t[1] !== r || t[2] !== n.cwd || t[3] !== n.hostId || t[4] !== i
      ? ((c = (0, $.jsx)(vr, {
          archiveNavigation: `none`,
          archiveSource: `projects_index_thread_overflow_menu`,
          conversationId: r,
          cwd: a,
          dropdownAlign: `end`,
          hostId: o,
          title: i,
          triggerButtonClassName: s,
          triggerButtonColor: `ghostSecondary`,
          triggerIconClassName: `icon-xs`,
        })),
        (t[1] = r),
        (t[2] = n.cwd),
        (t[3] = n.hostId),
        (t[4] = i),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function Fi(e) {
  let t = (0, Q.c)(57),
    { row: n } = e,
    r = be(s),
    i = ee(),
    a;
  t[0] === n.group.threadKeys
    ? (a = t[1])
    : ((a = Sn(n.group.threadKeys)), (t[0] = n.group.threadKeys), (t[1] = a));
  let c = Le(a),
    l;
  t[2] === c ? (l = t[3]) : ((l = jt(c)), (t[2] = c), (t[3] = l));
  let u = l,
    [d, f] = (0, zi.useState)(!1),
    [p, m] = (0, zi.useState)(!1),
    [h, g] = (0, zi.useState)(!1),
    y;
  if (t[4] !== u.length || t[5] !== n.group || t[6] !== n.name || t[7] !== r) {
    if (((y = []), Jn(n.group))) {
      let e;
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = o({
            id: `projectsIndex.editProject`,
            defaultMessage: `Edit project`,
            description: `Menu item to edit a project from the projects index`,
          })),
          (t[9] = e))
        : (e = t[9]);
      let i;
      t[10] !== n.group || t[11] !== n.name || t[12] !== r
        ? ((i = () => {
            bb4: switch (n.group.projectKind) {
              case `local`:
                on(r, {
                  initialName: n.name,
                  initialSources: Xe(n.group),
                  project: Ri(n.group),
                  showDeleteAction: !0,
                });
                break bb4;
              case `remote`:
                N(r, nn, { project: n.group });
            }
          }),
          (t[10] = n.group),
          (t[11] = n.name),
          (t[12] = r),
          (t[13] = i))
        : (i = t[13]);
      let a;
      (t[14] !== e || t[15] !== i
        ? ((a = {
            id: `edit-project`,
            icon: ze,
            message: e,
            selectAfterClose: !0,
            onSelect: i,
          }),
          (t[14] = e),
          (t[15] = i),
          (t[16] = a))
        : (a = t[16]),
        y.push(a));
    }
    let e = u.length > 0,
      i;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = o({
          id: `projectsIndex.archiveProjectThreads`,
          defaultMessage: `Archive chats`,
          description: `Menu item to archive all archiveable tasks in a project from the projects index`,
        })),
        (t[17] = i))
      : (i = t[17]);
    let a;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = () => m(!0)), (t[18] = a))
      : (a = t[18]);
    let s;
    t[19] === e
      ? (s = t[20])
      : ((s = {
          id: `archive-project-threads`,
          icon: J,
          enabled: e,
          message: i,
          selectAfterClose: !0,
          onSelect: a,
        }),
        (t[19] = e),
        (t[20] = s));
    let c;
    t[21] === n.group.projectKind
      ? (c = t[22])
      : ((c =
          n.group.projectKind === `local`
            ? o({
                id: `projectsIndex.removeProject.menuItem.local`,
                defaultMessage: `Remove project`,
                description: `Menu item for a local project on the projects index. Removes only the project metadata from the app; files and chats remain. Contrasts with permanent ChatGPT project deletion. Short label.`,
              })
            : o({
                id: `projectsIndex.removeProject.menuItem.remote`,
                defaultMessage: `Remove project`,
                description: `Menu item for a remote project on the projects index. Removes only the project metadata from the app; remote files and chats remain. Contrasts with permanent ChatGPT project deletion. Short label.`,
              })),
        (t[21] = n.group.projectKind),
        (t[22] = c));
    let l;
    t[23] !== n.group.projectId || t[24] !== n.group.projectKind || t[25] !== r
      ? ((l = () => {
          (ar({
            scope: r,
            projectType: n.group.projectKind,
            projectId: n.group.projectId,
          }),
            g(!0));
        }),
        (t[23] = n.group.projectId),
        (t[24] = n.group.projectKind),
        (t[25] = r),
        (t[26] = l))
      : (l = t[26]);
    let d;
    (t[27] !== c || t[28] !== l
      ? ((d = {
          id: `remove-project`,
          icon: me,
          message: c,
          selectAfterClose: !0,
          onSelect: l,
        }),
        (t[27] = c),
        (t[28] = l),
        (t[29] = d))
      : (d = t[29]),
      y.push(s, d),
      (t[4] = u.length),
      (t[5] = n.group),
      (t[6] = n.name),
      (t[7] = r),
      (t[8] = y));
  } else y = t[8];
  let x;
  t[30] === i
    ? (x = t[31])
    : ((x = i.formatMessage({
        id: `projectsIndex.projectActions`,
        defaultMessage: `Project actions`,
        description: `Button label for project row actions`,
      })),
      (t[30] = i),
      (t[31] = x));
  let S;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, $.jsx)(v, { "aria-hidden": !1, asset: _ })), (t[32] = S))
    : (S = t[32]);
  let C;
  t[33] === x
    ? (C = t[34])
    : ((C = (0, $.jsx)(b, {
        "aria-label": x,
        className: X,
        color: `ghostSecondary`,
        size: `icon`,
        children: S,
      })),
      (t[33] = x),
      (t[34] = C));
  let w;
  t[35] !== d || t[36] !== y || t[37] !== C
    ? ((w = (0, $.jsx)(ge, {
        align: `end`,
        contentWidth: `xs`,
        items: y,
        open: d,
        onOpenChange: f,
        trigger: `click`,
        children: C,
      })),
      (t[35] = d),
      (t[36] = y),
      (t[37] = C),
      (t[38] = w))
    : (w = t[38]);
  let T;
  t[39] !== p || t[40] !== n.group.threadKeys || t[41] !== n.name
    ? ((T = p
        ? (0, $.jsx)(Nn, {
            projectLabel: n.name,
            threadKeys: n.group.threadKeys,
            currentThreadKey: null,
            onOpenChange: m,
          })
        : null),
      (t[39] = p),
      (t[40] = n.group.threadKeys),
      (t[41] = n.name),
      (t[42] = T))
    : (T = t[42]);
  let E;
  t[43] !== h || t[44] !== n.group || t[45] !== n.name
    ? ((E =
        h && n.group.projectKind === `local`
          ? (0, $.jsx)(Bn, {
              project: n.group,
              projectLabel: n.name,
              onOpenChange: g,
              onDropdownOpenChange: f,
            })
          : null),
      (t[43] = h),
      (t[44] = n.group),
      (t[45] = n.name),
      (t[46] = E))
    : (E = t[46]);
  let D;
  t[47] !== h ||
  t[48] !== n.group.projectId ||
  t[49] !== n.group.projectKind ||
  t[50] !== n.name
    ? ((D =
        h && n.group.projectKind === `remote`
          ? (0, $.jsx)(_n, {
              projectId: n.group.projectId,
              projectLabel: n.name,
              onOpenChange: g,
              onDropdownOpenChange: f,
            })
          : null),
      (t[47] = h),
      (t[48] = n.group.projectId),
      (t[49] = n.group.projectKind),
      (t[50] = n.name),
      (t[51] = D))
    : (D = t[51]);
  let O;
  return (
    t[52] !== w || t[53] !== T || t[54] !== E || t[55] !== D
      ? ((O = (0, $.jsxs)($.Fragment, { children: [w, T, E, D] })),
        (t[52] = w),
        (t[53] = T),
        (t[54] = E),
        (t[55] = D),
        (t[56] = O))
      : (O = t[56]),
    O
  );
}
function Ii({
  entry: e,
  localHasUnreadTurn: t,
  localStatusType: n,
  localUnreadMessageCount: r,
}) {
  switch (e?.kind) {
    case `local`:
      return e.pendingWorktree == null
        ? { type: n ?? `idle`, unread: t === !0, unreadCount: r ?? 0 }
        : {
            type:
              e.pendingWorktree.phase === `queued` ||
              e.pendingWorktree.phase === `creating`
                ? `loading`
                : e.pendingWorktree.phase === `failed`
                  ? `error`
                  : `idle`,
            unread: e.pendingWorktree.needsAttention,
          };
    case `remote`: {
      let t =
        e.task.task_status_display?.latest_turn_status_display?.turn_status;
      return {
        type:
          t === `in_progress` || t === `pending`
            ? `loading`
            : t === `failed`
              ? `error`
              : `idle`,
        unread: e.task.has_unread_turn,
      };
    }
    case void 0:
      return null;
  }
}
function Li(e, t) {
  return e?.includes(t) === !0 ? e.filter((e) => e !== t) : [...(e ?? []), t];
}
function Ri(e) {
  return {
    projectId: e.projectId,
    ...(e.projectKind === `local` ? { rootPaths: Xe(e) } : {}),
  };
}
var Q, zi, $, Bi, Vi, Hi;
function Ui() {
  return (Ui = e(() => {
    ((Q = ke()),
      a(),
      y(),
      De(),
      w(),
      Ce(),
      _e(),
      u(),
      Ee(),
      pe(),
      I(),
      fe(),
      Pe(),
      (zi = ce()),
      T(),
      U(),
      lr(),
      Fn(),
      K(),
      t(),
      yn(),
      vn(),
      cr(),
      Ve(),
      mn(),
      Wn(),
      Ye(),
      it(),
      oe(),
      Yn(),
      rr(),
      Te(),
      E(),
      ie(),
      we(),
      M(),
      Fe(),
      f(),
      pr(),
      Hn(),
      F(),
      O(),
      Ne(),
      Rt(),
      n(),
      ir(),
      Be(),
      en(),
      Vt(),
      nt(),
      _r(),
      zn(),
      Dt(),
      Dn(),
      Bt(),
      pt(),
      sr(),
      Wt(),
      dr(),
      V(),
      Sr(),
      An(),
      zr(),
      Xr(),
      Nr(),
      ni(),
      Ft(),
      g(),
      ye(),
      B(),
      ai(),
      xn(),
      Mt(),
      It(),
      qt(),
      or(),
      Jt(),
      $t(),
      $n(),
      yt(),
      Oe(),
      Ze(),
      xt(),
      hn(),
      un(),
      ur(),
      an(),
      Ge(),
      Ke(),
      c(),
      Je(),
      hr(),
      Xt(),
      Pt(),
      ($ = de()),
      (Bi = `min-h-10 items-center border-b border-subtle px-0 py-2 text-xs leading-[18px] text-tertiary [&:has(+_[data-projects-rows]>[data-project-row-wrapper]:first-child>[data-project-row]:hover)]:border-b-transparent`),
      (Vi = { modified: `descending`, name: `ascending` }),
      (Hi = 200));
  }))();
}
Ui();
export { oi as ProjectsIndexPage };
//# sourceMappingURL=projects-index-page-eaa3b96f1827.js.map
