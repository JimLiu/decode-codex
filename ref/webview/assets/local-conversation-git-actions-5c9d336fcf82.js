import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as n,
  CEt as r,
  DM as i,
  E$ as a,
  EJt as o,
  FE as s,
  GJt as c,
  IE as l,
  KJt as u,
  KNt as d,
  LE as f,
  ME as p,
  Nin as m,
  OJt as h,
  Oin as g,
  PE as _,
  QG as v,
  QT as y,
  RE as b,
  Rin as x,
  T$ as S,
  UPt as C,
  UTt as w,
  XT as T,
  YPt as E,
  ZA as D,
  ZS as O,
  _7t as k,
  al as ee,
  b7t as A,
  cC as j,
  cfn as M,
  cht as N,
  dQt as P,
  eC as te,
  eln as F,
  f7t as I,
  j1t as ne,
  j3 as L,
  jEt as re,
  m7t as ie,
  oC as ae,
  ol as R,
  pC as z,
  qNt as oe,
  qTt as se,
  sfn as B,
  sht as ce,
  tC as V,
  vYt as H,
  vtt as U,
  wH as le,
  y7t as W,
} from "./app-shared-122c56612a72.js";
import {
  GPn as ue,
  JY as de,
  KAn as fe,
  Xht as pe,
  Xsn as me,
  YY as he,
  Yln as ge,
  Ysn as _e,
  Zht as ve,
  a2t as G,
  agt as K,
  ban as ye,
  ecn as be,
  eyn as q,
  gan as J,
  iFn as Y,
  nBt as xe,
  nyn as Se,
  o2t as Ce,
  qAn as X,
  qln as we,
  rgt as Te,
  tBt as Ee,
  tcn as De,
  tyn as Oe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ag as ke,
  Mg as Ae,
  Ng as je,
  jg as Me,
  lh as Ne,
  uh as Pe,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as Fe,
  t as Ie,
} from "./summary-panel-menu-placement-f08830998da4.js";
import {
  A as Le,
  B as Re,
  D as Z,
  E as ze,
  F as Be,
  G as Ve,
  H as He,
  I as Ue,
  K as We,
  L as Ge,
  M as Ke,
  N as qe,
  O as Je,
  Q as Ye,
  R as Xe,
  S as Ze,
  T as Qe,
  U as $e,
  _ as et,
  a as tt,
  at as nt,
  b as rt,
  d as it,
  et as at,
  f as ot,
  g as st,
  h as ct,
  i as lt,
  it as ut,
  j as dt,
  k as ft,
  l as pt,
  m as mt,
  nt as ht,
  o as gt,
  p as _t,
  r as vt,
  rt as yt,
  tt as bt,
  u as xt,
  v as St,
  w as Ct,
  x as wt,
  y as Tt,
} from "./git-action-new-branch-field-8a28eae34c56.js";
import {
  a as Et,
  d as Dt,
  f as Ot,
  m as kt,
  n as At,
  o as jt,
  p as Mt,
  t as Nt,
} from "./git-branch-switcher-5f293be111c5.js";
import {
  n as Pt,
  t as Ft,
} from "./create-pull-request-modal-content-e85dd625b31f.js";
function It(e) {
  let t = (0, Lt.c)(108),
    {
      defaultToDraft: n,
      open: r,
      onOpenChange: a,
      conversationId: o,
      target: s,
      codexWorktree: l,
      onRequestReset: u,
    } = e,
    d = n !== void 0 && n,
    f = l !== void 0 && l,
    p = ie(c),
    { cwd: h, hostConfig: g } = s,
    _ = k(Ee, o ?? null),
    [v, y] = (0, Rt.useState)(null),
    b = o ?? null,
    x,
    S;
  t[0] !== f || t[1] !== s || t[2] !== b
    ? ((S = { ...s, codexWorktree: f, conversationId: b }),
      (x = qe(S)),
      (t[0] = f),
      (t[1] = s),
      (t[2] = b),
      (t[3] = x),
      (t[4] = S))
    : ((x = t[3]), (S = t[4]));
  let C = x,
    w = k(Ue, C),
    T = k(Be, C),
    E = k(Xe, C),
    D = k(st, S),
    ee = k(ct, S),
    A = k(et, S),
    j = k(Tt, S),
    M = re(ne.branchPrefix),
    N;
  t[5] !== o || t[6] !== g
    ? ((N = o == null ? null : { hostId: g.id, threadId: o }),
      (t[5] = o),
      (t[6] = g),
      (t[7] = N))
    : (N = t[7]);
  let P = k(i, N),
    F = j,
    I;
  t[8] !== M || t[9] !== P
    ? ((I = pe({ branchPrefix: M, conversationTitle: P })),
      (t[8] = M),
      (t[9] = P),
      (t[10] = I))
    : (I = t[10]);
  let L = v ?? I,
    ae;
  t[11] === L ? (ae = t[12]) : ((ae = L.trim()), (t[11] = L), (t[12] = ae));
  let R = ae,
    z = Ce(R, 200),
    oe;
  t[13] !== F || t[14] !== z || t[15] !== r
    ? ((oe = r && F && z.length > 0 && !z.endsWith(`/`)),
      (t[13] = F),
      (t[14] = z),
      (t[15] = r),
      (t[16] = oe))
    : (oe = t[16]);
  let se;
  t[17] !== h || t[18] !== g
    ? ((se = { cwd: h, hostConfig: g }), (t[17] = h), (t[18] = g), (t[19] = se))
    : (se = t[19]);
  let B;
  t[20] !== z || t[21] !== oe || t[22] !== se
    ? ((B = {
        branch: z,
        enabled: oe,
        operationSource: `create_pull_request_modal`,
        lookup: se,
      }),
      (t[20] = z),
      (t[21] = oe),
      (t[22] = se),
      (t[23] = B))
    : (B = t[23]);
  let { data: ce } = k(ut, B),
    V = z === R && ce === !0,
    H;
  t[24] !== V || t[25] !== F || t[26] !== R
    ? ((H = F && (R.length === 0 || R.endsWith(`/`) || V)),
      (t[24] = V),
      (t[25] = F),
      (t[26] = R),
      (t[27] = H))
    : (H = t[27]);
  let U = H,
    le;
  t[28] !== h || t[29] !== g
    ? ((le = {
        cwd: h,
        hostConfig: g,
        operationSource: `local_conversation_git_actions`,
      }),
      (t[28] = h),
      (t[29] = g),
      (t[30] = le))
    : (le = t[30]);
  let W = k(ht, le),
    ue = W.type === `success` ? W.data : void 0,
    { data: de } = Pe(h, g, `local_conversation_git_actions`),
    fe;
  t[31] !== o || t[32] !== F || t[33] !== h || t[34] !== g || t[35] !== E
    ? ((fe = {
        conversationId: o,
        cwd: h,
        hostConfig: g,
        createsBranch: F,
        includeLocalChanges: E,
      }),
      (t[31] = o),
      (t[32] = F),
      (t[33] = h),
      (t[34] = g),
      (t[35] = E),
      (t[36] = fe))
    : (fe = t[36]);
  let { blockedStep: me, nextStep: he } = k($e, fe),
    ge = k(Ge, C),
    _e;
  t[37] === S
    ? (_e = t[38])
    : ((_e = { ...S, operationSource: `local_conversation_git_actions` }),
      (t[37] = S),
      (t[38] = _e));
  let ve = k(lt, _e),
    G = ge != null || ve.isPending,
    K;
  t[39] !== h || t[40] !== g
    ? ((K = { cwd: h, hostConfig: g, includeUnstaged: !0 }),
      (t[39] = h),
      (t[40] = g),
      (t[41] = K))
    : (K = t[41]);
  let ye = k(He, K),
    be = F ? R : ee || (ue?.branch ?? null),
    q;
  t[42] !== C || t[43] !== p
    ? ((q = () => {
        Ke(p, C);
      }),
      (t[42] = C),
      (t[43] = p),
      (t[44] = q))
    : (q = t[44]);
  let J = q,
    Y;
  t[45] !== G || t[46] !== u || t[47] !== J
    ? ((Y = () => {
        G || (J(), u());
      }),
      (t[45] = G),
      (t[46] = u),
      (t[47] = J),
      (t[48] = Y))
    : (Y = t[48]);
  let xe = Y,
    X;
  t[49] !== G || t[50] !== a || t[51] !== u || t[52] !== J
    ? ((X = (e) => {
        if (!e) {
          if (G) return;
          (J(), u());
          return;
        }
        a(e);
      }),
      (t[49] = G),
      (t[50] = a),
      (t[51] = u),
      (t[52] = J),
      (t[53] = X))
    : (X = t[53]);
  let we = X,
    Te;
  t[54] !== F ||
  t[55] !== a ||
  t[56] !== u ||
  t[57] !== J ||
  t[58] !== he ||
  t[59] !== R ||
  t[60] !== ve
    ? ((Te = (e) => {
        let { isDraft: t, openInBrowser: n } = e;
        a(!1);
        let r = F
          ? {
              kind: `create-pr`,
              createPullRequestAsDraft: t,
              newBranch: R,
              nextStep: he,
              openInBrowser: n,
            }
          : {
              kind: `create-pr`,
              createPullRequestAsDraft: t,
              nextStep: he,
              openInBrowser: n,
            };
        ve.mutate(r, {
          onSettled: () => {
            (n || J(), u());
          },
        });
      }),
      (t[54] = F),
      (t[55] = a),
      (t[56] = u),
      (t[57] = J),
      (t[58] = he),
      (t[59] = R),
      (t[60] = ve),
      (t[61] = Te))
    : (Te = t[61]);
  let De = Te,
    ke;
  t[62] !== me || t[63] !== U || t[64] !== G || t[65] !== De
    ? ((ke = (e, t) => {
        G || U || (me ?? De({ isDraft: e, openInBrowser: t !== void 0 && t }));
      }),
      (t[62] = me),
      (t[63] = U),
      (t[64] = G),
      (t[65] = De),
      (t[66] = ke))
    : (ke = t[66]);
  let Ae = ke,
    je;
  t[67] !== D || t[68] !== xe
    ? ((je = (e) => {
        D &&
          (e == null
            ? Se({ href: D, initiator: `pull_request_link` })
            : Oe({ event: e, href: D, initiator: `pull_request_link` }),
          xe());
      }),
      (t[67] = D),
      (t[68] = xe),
      (t[69] = je))
    : (je = t[69]);
  let Me = je,
    Ne;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, zt.jsx)(te, {
        className: `sr-only`,
        children: (0, zt.jsx)(m, {
          id: `localConversationPage.createPrModal.title`,
          defaultMessage: `Create PR`,
          description: `Title for the create pull request modal`,
        }),
      })),
      (t[70] = Ne))
    : (Ne = t[70]);
  let Fe;
  t[71] !== _ || t[72] !== s.root
    ? ((Fe = _ ? Mt(s.root) : null),
      (t[71] = _),
      (t[72] = s.root),
      (t[73] = Fe))
    : (Fe = t[73]);
  let Ie = ue?.defaultBranch ?? de ?? null,
    Le = be ?? null,
    Re = E ? ye.selectionSummary : null,
    Z;
  t[74] !== V || t[75] !== L || t[76] !== M || t[77] !== F || t[78] !== U
    ? ((Z = F
        ? {
            branchAlreadyExists: V,
            isSelectionBlocked: U,
            placeholder: M?.trim(),
            value: L,
            onChange: y,
          }
        : void 0),
      (t[74] = V),
      (t[75] = L),
      (t[76] = M),
      (t[77] = F),
      (t[78] = U),
      (t[79] = Z))
    : (Z = t[79]);
  let ze, Ve, We;
  t[80] !== C || t[81] !== p
    ? ((ze = (e) => {
        p.set(Ue, C, e);
      }),
      (Ve = (e) => {
        p.set(Be, C, e);
      }),
      (We = (e) => {
        p.set(Xe, C, e);
      }),
      (t[80] = C),
      (t[81] = p),
      (t[82] = ze),
      (t[83] = Ve),
      (t[84] = We))
    : ((ze = t[82]), (Ve = t[83]), (We = t[84]));
  let Je;
  t[85] !== me ||
  t[86] !== T ||
  t[87] !== d ||
  t[88] !== D ||
  t[89] !== Ae ||
  t[90] !== Me ||
  t[91] !== A ||
  t[92] !== E ||
  t[93] !== G ||
  t[94] !== Fe ||
  t[95] !== Ie ||
  t[96] !== Le ||
  t[97] !== Re ||
  t[98] !== Z ||
  t[99] !== ze ||
  t[100] !== Ve ||
  t[101] !== We ||
  t[102] !== w
    ? ((Je = (0, zt.jsx)(Ft, {
        defaultToDraft: d,
        repositoryName: Fe,
        baseBranch: Ie,
        headBranch: Le,
        branchSummary: Re,
        title: w,
        description: T,
        existingPullRequestUrl: D,
        hasOpenPr: A,
        includeLocalChanges: E,
        blockedStep: me,
        newBranch: Z,
        isWorkflowPending: G,
        onTitleChange: ze,
        onDescriptionChange: Ve,
        onIncludeLocalChangesChange: We,
        onCreate: Ae,
        onOpenPullRequest: Me,
      })),
      (t[85] = me),
      (t[86] = T),
      (t[87] = d),
      (t[88] = D),
      (t[89] = Ae),
      (t[90] = Me),
      (t[91] = A),
      (t[92] = E),
      (t[93] = G),
      (t[94] = Fe),
      (t[95] = Ie),
      (t[96] = Le),
      (t[97] = Re),
      (t[98] = Z),
      (t[99] = ze),
      (t[100] = Ve),
      (t[101] = We),
      (t[102] = w),
      (t[103] = Je))
    : (Je = t[103]);
  let Ye;
  return (
    t[104] !== we || t[105] !== r || t[106] !== Je
      ? ((Ye = (0, zt.jsxs)(O, {
          open: r,
          showDialogClose: !1,
          unstyledContent: !0,
          onOpenChange: we,
          children: [Ne, Je],
        })),
        (t[104] = we),
        (t[105] = r),
        (t[106] = Je),
        (t[107] = Ye))
      : (Ye = t[107]),
    Ye
  );
}
var Lt, Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Lt = B()),
      I(),
      H(),
      (Rt = M()),
      g(),
      D(),
      V(),
      q(),
      nt(),
      yt(),
      Ne(),
      u(),
      r(),
      xe(),
      kt(),
      G(),
      We(),
      Re(),
      St(),
      vt(),
      ve(),
      Pt(),
      (zt = F()));
  }))();
}
function Vt(e) {
  let t = (0, Wt.c)(2),
    { deferQueries: n } = e,
    r = n !== void 0 && n,
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = r ? (0, Gt.jsx)(Ut, {}) : (0, Gt.jsx)(Ht, {})),
        (t[0] = r),
        (t[1] = i)),
    i
  );
}
function Ht() {
  let e = (0, Wt.c)(17),
    t = ie(ft),
    n = W(Qe),
    r = W(rt),
    i = W(wt),
    a = W(Ze),
    o = n == null,
    s;
  e[0] !== r || e[1] !== t
    ? ((s = () => {
        if (r == null) {
          t.set(_t, `commit`);
          return;
        }
        Je(t);
      }),
      (e[0] = r),
      (e[1] = t),
      (e[2] = s))
    : (s = e[2]);
  let c = o && (r == null || i == null),
    l;
  (e[3] === c ? (l = e[4]) : ((l = { enabled: c }), (e[3] = c), (e[4] = l)),
    X(`git.commit`, s, l));
  let u;
  e[5] === t ? (u = e[6]) : ((u = () => Z(t)), (e[5] = t), (e[6] = u));
  let d = o && a === `enabled`,
    f;
  (e[7] === d ? (f = e[8]) : ((f = { enabled: d }), (e[7] = d), (e[8] = f)),
    X(`git.createPullRequest`, u, f));
  let p;
  e[9] === t
    ? (p = e[10])
    : ((p = () => Z(t, { defaultToDraft: !0 })), (e[9] = t), (e[10] = p));
  let m = o && a === `enabled`,
    h;
  (e[11] === m ? (h = e[12]) : ((h = { enabled: m }), (e[11] = m), (e[12] = h)),
    X(`git.createDraftPullRequest`, p, h));
  let g;
  e[13] === t ? (g = e[14]) : ((g = () => ze(t)), (e[13] = t), (e[14] = g));
  let _ = o && t.value.codexWorktree,
    v;
  return (
    e[15] === _
      ? (v = e[16])
      : ((v = { enabled: _ }), (e[15] = _), (e[16] = v)),
    X(`git.createBranch`, g, v),
    null
  );
}
function Ut() {
  let e = (0, Wt.c)(16),
    t = ie(ft),
    n = W(Qe) == null,
    r;
  e[0] === t
    ? (r = e[1])
    : ((r = () => {
        t.set(_t, `commit`);
      }),
      (e[0] = t),
      (e[1] = r));
  let i;
  (e[2] === n ? (i = e[3]) : ((i = { enabled: n }), (e[2] = n), (e[3] = i)),
    X(`git.commit`, r, i));
  let a;
  e[4] === t ? (a = e[5]) : ((a = () => Z(t)), (e[4] = t), (e[5] = a));
  let o;
  (e[6] === n ? (o = e[7]) : ((o = { enabled: n }), (e[6] = n), (e[7] = o)),
    X(`git.createPullRequest`, a, o));
  let s;
  e[8] === t
    ? (s = e[9])
    : ((s = () => Z(t, { defaultToDraft: !0 })), (e[8] = t), (e[9] = s));
  let c;
  (e[10] === n ? (c = e[11]) : ((c = { enabled: n }), (e[10] = n), (e[11] = c)),
    X(`git.createDraftPullRequest`, s, c));
  let l;
  e[12] === t ? (l = e[13]) : ((l = () => ze(t)), (e[12] = t), (e[13] = l));
  let u = n && t.value.codexWorktree,
    d;
  return (
    e[14] === u
      ? (d = e[15])
      : ((d = { enabled: u }), (e[14] = u), (e[15] = d)),
    X(`git.createBranch`, l, d),
    null
  );
}
var Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Wt = B()), I(), fe(), Le(), St(), (Gt = F()));
  }))();
}
function qt(e) {
  let t = (0, Jt.c)(4),
    { phase: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = pt(n)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Yt.jsx)(m, { ...r })), (t[2] = r), (t[3] = i)),
    i
  );
}
var Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Jt = B()), g(), xt(), (Yt = F()));
  }))();
}
function Zt(e) {
  let t = (0, Qt.c)(55),
    { onOpenChange: n } = e,
    r = ie(ft),
    i = x(),
    a = W(Ct),
    o = W(Qe),
    [c, l] = (0, $t.useState)(!1),
    [u, d] = (0, $t.useState)(!1),
    [f, p] = (0, $t.useState)(!1),
    h = (0, $t.useRef)(null),
    g;
  t[0] === c ? (g = t[1]) : ((g = { enabled: c }), (t[0] = c), (t[1] = g));
  let _ = W(rt, g),
    v;
  t[2] === c ? (v = t[3]) : ((v = { enabled: c }), (t[2] = c), (t[3] = v));
  let y = k(Ve, a, v),
    b;
  t[4] === c ? (b = t[5]) : ((b = { enabled: c }), (t[4] = c), (t[5] = b));
  let S = W(Ze, b),
    C;
  t[6] !== a.cwd || t[7] !== a.hostConfig
    ? ((C = { cwd: a.cwd, hostConfig: a.hostConfig }),
      (t[6] = a.cwd),
      (t[7] = a.hostConfig),
      (t[8] = C))
    : (C = t[8]);
  let w;
  t[9] !== c || t[10] !== C
    ? ((w = {
        enabled: c,
        lookup: C,
        operationSource: `local_conversation_git_actions`,
      }),
      (t[9] = c),
      (t[10] = C),
      (t[11] = w))
    : (w = t[11]);
  let { data: T } = k(Te, w),
    E;
  t[12] === i
    ? (E = t[13])
    : ((E = i.formatMessage({
        id: `localConversation.gitActions.menu`,
        defaultMessage: `Git actions`,
        description: `Accessible label for a checkout's Git actions menu`,
      })),
      (t[12] = i),
      (t[13] = E));
  let D = E,
    O;
  t[14] === n
    ? (O = t[15])
    : ((O = (e) => {
        (l(e), e && d(!0), n?.(e));
      }),
      (t[14] = n),
      (t[15] = O));
  let ee;
  t[16] === f
    ? (ee = t[17])
    : ((ee = (e) => {
        f && e.preventDefault();
      }),
      (t[16] = f),
      (t[17] = ee));
  let A;
  t[18] !== f || t[19] !== D || t[20] !== o
    ? ((A = f
        ? null
        : (0, Q.jsx)(de.IconButton, {
            ref: h,
            color: `ghostTertiary`,
            label: D,
            title: D,
            children: o == null ? (0, Q.jsx)(L, {}) : (0, Q.jsx)(s, {}),
          })),
      (t[18] = f),
      (t[19] = D),
      (t[20] = o),
      (t[21] = A))
    : (A = t[21]);
  let M;
  t[22] !== T?.branch ||
  t[23] !== T?.isDetached ||
  t[24] !== _ ||
  t[25] !== S ||
  t[26] !== n ||
  t[27] !== o ||
  t[28] !== y ||
  t[29] !== r
    ? ((M =
        o == null
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(j.Item, {
                  disabled: _ != null,
                  tooltipText:
                    _ == null ? void 0 : (0, Q.jsx)(Ye, { reason: _ }),
                  onSelect: () => r.set(_t, `commit`),
                  children: (0, Q.jsx)(m, {
                    id: `localConversation.gitActions.commit`,
                    defaultMessage: `Commit`,
                    description: `Label for committing changes in a checkout`,
                  }),
                }),
                (0, Q.jsx)(j.Item, {
                  disabled: y != null,
                  tooltipText:
                    y == null ? void 0 : (0, Q.jsx)(at, { reason: y }),
                  onSelect: () => Je(r),
                  children: (0, Q.jsx)(m, {
                    id: `localConversation.gitActions.push`,
                    defaultMessage: `Push`,
                    description: `Label for pushing commits from a checkout`,
                  }),
                }),
                (0, Q.jsx)(j.Item, {
                  disabled: !T?.isDetached,
                  onSelect: () => ze(r),
                  children: (0, Q.jsx)(m, {
                    id: `localConversation.gitActions.createBranch`,
                    defaultMessage: `Create branch`,
                    description: `Label for the create branch action in the git actions dropdown`,
                  }),
                }),
                (0, Q.jsx)(j.Item, {
                  disabled: !T?.branch && !T?.isDetached,
                  onSelect: (e) => {
                    (e.preventDefault(), l(!1), p(!0), n?.(!0));
                  },
                  children: (0, Q.jsx)(m, {
                    id: `composer.footer.branchSwitch.tooltip`,
                    defaultMessage: `Switch branch`,
                    description: `Tooltip shown for controls that switch git branches`,
                  }),
                }),
                S === `enabled`
                  ? (0, Q.jsx)(j.Item, {
                      onSelect: () => Z(r),
                      children: (0, Q.jsx)(m, {
                        id: `codex.localConversation.gitSummary.createPullRequest`,
                        defaultMessage: `Create pull request`,
                        description: `GitHub status row shown when no PR exists for the branch`,
                      }),
                    })
                  : null,
              ],
            })
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(j.Item, {
                  disabled: !0,
                  children: (0, Q.jsx)(qt, { phase: o.phase }),
                }),
                (0, Q.jsx)(j.Item, {
                  onSelect: () => dt(qe(r.value.target)),
                  children: (0, Q.jsx)(m, {
                    id: `localConversation.gitActions.cancelWorkflow`,
                    defaultMessage: `Cancel`,
                    description: `Cancel the current Git workflow`,
                  }),
                }),
              ],
            })),
      (t[22] = T?.branch),
      (t[23] = T?.isDetached),
      (t[24] = _),
      (t[25] = S),
      (t[26] = n),
      (t[27] = o),
      (t[28] = y),
      (t[29] = r),
      (t[30] = M))
    : (M = t[30]);
  let N;
  t[31] !== c || t[32] !== M || t[33] !== O || t[34] !== ee || t[35] !== A
    ? ((N = (0, Q.jsx)(ae, {
        getPlacement: Ie,
        open: c,
        onOpenChange: O,
        onCloseAutoFocus: ee,
        triggerButton: A,
        children: M,
      })),
      (t[31] = c),
      (t[32] = M),
      (t[33] = O),
      (t[34] = ee),
      (t[35] = A),
      (t[36] = N))
    : (N = t[36]);
  let P;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => {
        (e.preventDefault(), h.current?.focus());
      }),
      (t[37] = P))
    : (P = t[37]);
  let te;
  t[38] === n
    ? (te = t[39])
    : ((te = (e) => {
        (p(e), n?.(e));
      }),
      (t[38] = n),
      (t[39] = te));
  let F;
  t[40] !== f || t[41] !== D
    ? ((F = (e) => {
        let { disabled: t } = e;
        return f
          ? (0, Q.jsx)(de.IconButton, {
              color: `ghostTertiary`,
              disabled: t,
              label: D,
              title: D,
              children: (0, Q.jsx)(L, {}),
            })
          : null;
      }),
      (t[40] = f),
      (t[41] = D),
      (t[42] = F))
    : (F = t[42]);
  let I;
  t[43] !== f ||
  t[44] !== u ||
  t[45] !== te ||
  t[46] !== F ||
  t[47] !== a.conversationId ||
  t[48] !== a.cwd ||
  t[49] !== a.hostConfig ||
  t[50] !== a.root
    ? ((I = (0, Q.jsx)(Nt, {
        cwd: a.cwd,
        gitRoot: a.root,
        hostConfig: a.hostConfig,
        localConversationId: a.conversationId,
        shouldShow: u,
        renderWhileLoading: !0,
        open: f,
        getPlacement: Ie,
        onCloseAutoFocus: P,
        onOpenChange: te,
        renderControl: F,
      })),
      (t[43] = f),
      (t[44] = u),
      (t[45] = te),
      (t[46] = F),
      (t[47] = a.conversationId),
      (t[48] = a.cwd),
      (t[49] = a.hostConfig),
      (t[50] = a.root),
      (t[51] = I))
    : (I = t[51]);
  let ne;
  return (
    t[52] !== N || t[53] !== I
      ? ((ne = (0, Q.jsxs)(Q.Fragment, { children: [N, I] })),
        (t[52] = N),
        (t[53] = I),
        (t[54] = ne))
      : (ne = t[54]),
    ne
  );
}
var Qt, $t, Q;
function en() {
  return (en = e(() => {
    ((Qt = B()),
      I(),
      ($t = M()),
      g(),
      z(),
      U(),
      l(),
      K(),
      Fe(),
      he(),
      bt(),
      We(),
      Re(),
      Le(),
      St(),
      At(),
      Xt(),
      (Q = F()));
  }))();
}
function tn(e) {
  let t = (0, an.c)(28),
    { conversationCwd: r, hostConfig: i } = e,
    a = r ?? null,
    o = n(),
    { data: s } = W(se),
    c = s?.roots,
    l;
  t[0] !== c || t[1] !== a
    ? ((l = (0, on.default)([a, ...(c?.filter(rn) ?? [])].filter(nn))),
      (t[0] = c),
      (t[1] = a),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] === u
    ? (d = t[4])
    : ((d = { params: { dirs: u }, source: `apply_worktree` }),
      (t[3] = u),
      (t[4] = d));
  let { data: f } = k(be, d),
    p = f?.origins,
    m;
  t[5] === a ? (m = t[6]) : ((m = a ? h(a) : null), (t[5] = a), (t[6] = m));
  let g = m,
    _;
  t[7] !== p || t[8] !== g
    ? ((_ = p?.find((e) => {
        let { dir: t } = e;
        return h(t) === g;
      })),
      (t[7] = p),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    y;
  bb0: {
    if (!v?.originUrl) {
      y = null;
      break bb0;
    }
    let e;
    t[10] === a
      ? (e = t[11])
      : ((e = a ? h(a) : null), (t[10] = a), (t[11] = e));
    let n = e,
      r;
    (t[12] !== o || t[13] !== p || t[14] !== n || t[15] !== v
      ? ((r =
          p?.find((e) =>
            e.originUrl !== v.originUrl || (n && h(e.dir) === n)
              ? !1
              : !P(e.dir, o),
          ) ?? null),
        (t[12] = o),
        (t[13] = p),
        (t[14] = n),
        (t[15] = v),
        (t[16] = r))
      : (r = t[16]),
      (y = r));
  }
  let b = y,
    x = b?.root ?? null,
    S = b?.dir ?? null,
    C = !!x,
    w;
  t[17] === C ? (w = t[18]) : ((w = { enabled: C }), (t[17] = C), (t[18] = w));
  let { data: T } = je(x, i, `apply_worktree`, w),
    E;
  bb1: {
    if (!S || !x) {
      let e;
      (t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[19] = e))
        : (e = t[19]),
        (E = e));
      break bb1;
    }
    let e = T ?? `-`,
      n;
    (t[20] !== x || t[21] !== S || t[22] !== e
      ? ((n = [{ workspaceRoot: S, gitRoot: x, label: e }]),
        (t[20] = x),
        (t[21] = S),
        (t[22] = e),
        (t[23] = n))
      : (n = t[23]),
      (E = n));
  }
  let D = E,
    O;
  return (
    t[24] !== S || t[25] !== D || t[26] !== a
      ? ((O = { targetRoots: D, worktreePath: a, sourceWorkspaceRoot: S }),
        (t[24] = S),
        (t[25] = D),
        (t[26] = a),
        (t[27] = O))
      : (O = t[27]),
    O
  );
}
function nn(e) {
  return !!e;
}
function rn(e) {
  return e;
}
var an, on;
function sn() {
  return (sn = e(() => {
    ((an = B()), (on = t(le(), 1)), I(), H(), De(), Ae(), v(), w(), o());
  }))();
}
function cn(e) {
  let t = (0, dn.c)(82),
    {
      conversationId: n,
      target: r,
      open: a,
      onOpenChange: o,
      onRequestOpenNextAction: s,
    } = e,
    l = ie(c),
    u = x(),
    { cwd: d, hostConfig: h } = r,
    [g, _] = (0, fn.useState)(null),
    [v, y] = (0, fn.useState)(!1),
    b = re(ne.branchPrefix),
    S;
  t[0] !== n || t[1] !== h
    ? ((S = n == null ? null : { hostId: h.id, threadId: n }),
      (t[0] = n),
      (t[1] = h),
      (t[2] = S))
    : (S = t[2]);
  let C = k(i, S),
    w,
    D,
    A,
    j;
  if (t[3] !== g || t[4] !== b || t[5] !== C) {
    let e = pe({ branchPrefix: b, conversationTitle: C });
    ((w = g ?? e),
      (j = w.trim()),
      (D = j.length === 0),
      (A = j.endsWith(`/`)),
      (t[3] = g),
      (t[4] = b),
      (t[5] = C),
      (t[6] = w),
      (t[7] = D),
      (t[8] = A),
      (t[9] = j));
  } else ((w = t[6]), (D = t[7]), (A = t[8]), (j = t[9]));
  let M = A,
    P = Ce(j, 200),
    te;
  t[10] !== P || t[11] !== v || t[12] !== a
    ? ((te = a && !v && P.length > 0 && !P.endsWith(`/`)),
      (t[10] = P),
      (t[11] = v),
      (t[12] = a),
      (t[13] = te))
    : (te = t[13]);
  let F = te,
    I;
  t[14] !== d || t[15] !== h
    ? ((I = { cwd: d, hostConfig: h }), (t[14] = d), (t[15] = h), (t[16] = I))
    : (I = t[16]);
  let L;
  t[17] !== P || t[18] !== F || t[19] !== I
    ? ((L = {
        branch: P,
        enabled: F,
        operationSource: `worktree_branch_setup_modal`,
        lookup: I,
      }),
      (t[17] = P),
      (t[18] = F),
      (t[19] = I),
      (t[20] = L))
    : (L = t[20]);
  let { data: ae } = k(ut, L),
    R = !v && P === j && ae === !0,
    z;
  t[21] !== d || t[22] !== h
    ? ((z = { conversationCwd: d, hostConfig: h }),
      (t[21] = d),
      (t[22] = h),
      (t[23] = z))
    : (z = t[23]);
  let { targetRoots: oe } = tn(z),
    se = oe[0] ?? null,
    B = se?.label ?? null,
    ce = se?.workspaceRoot ?? null,
    V;
  t[24] === r
    ? (V = t[25])
    : ((V = { ...r, operationSource: `worktree_branch_setup_modal` }),
      (t[24] = r),
      (t[25] = V));
  let H = k(tt, V),
    U = v || H.isPending,
    le = B != null && j === B,
    W;
  t[26] === o
    ? (W = t[27])
    : ((W = (e) => {
        (e || _(null), o(e));
      }),
      (t[26] = o),
      (t[27] = W));
  let ue = W,
    de;
  t[28] !== R ||
  t[29] !== n ||
  t[30] !== H ||
  t[31] !== M ||
  t[32] !== h ||
  t[33] !== u ||
  t[34] !== le ||
  t[35] !== D ||
  t[36] !== U ||
  t[37] !== s ||
  t[38] !== l ||
  t[39] !== r.root ||
  t[40] !== j
    ? ((de = async () => {
        if (U || D || M || R || le) return;
        y(!0);
        let e = (e) => {
          let { title: t, message: n, execOutput: r } = e;
          l.get(E).custom({
            ...pn,
            content: (e) => {
              let { close: i } = e;
              return (0, $.jsx)(it, {
                title: t,
                message: n,
                execOutput: r,
                onClose: i,
              });
            },
          });
        };
        await (async () => {
          try {
            let t = await H.mutateAsync({
              branch: j,
              failIfExists: !0,
              mode: `synced`,
            });
            bb100: switch (t.status) {
              case `success`:
                break bb100;
              case `create-error`:
                e({
                  title: u.formatMessage({
                    id: `localConversation.worktreeBranchSetup.createBranchErrorTitle`,
                    defaultMessage: `Failed to set branch`,
                    description: `Title for the terminal toast shown when Codex failed to make a git branch`,
                  }),
                  message: t.error,
                  execOutput: t.execOutput,
                });
                return;
              case `checkout-error`:
                e({
                  title: u.formatMessage({
                    id: `localConversation.worktreeBranchSetup.checkoutErrorTitle`,
                    defaultMessage: `Failed to check out branch`,
                    description: `Title for the terminal toast shown when Codex failed to checkout a git branch`,
                  }),
                  message: t.error,
                  execOutput: t.execOutput,
                });
                return;
            }
            (n != null && N(l, h.id, n, t.branch, r.root), s?.(t.branch));
          } catch (t) {
            let n = t,
              r = n instanceof Error ? n.message : String(n);
            e({
              title: u.formatMessage({
                id: `localConversation.worktreeBranchSetup.errorTitle`,
                defaultMessage: `Something went wrong`,
                description: `Title for the fallback terminal toast for branch setup failures`,
              }),
              message: r,
            });
          }
        })().finally(() => {
          y(!1);
        });
      }),
      (t[28] = R),
      (t[29] = n),
      (t[30] = H),
      (t[31] = M),
      (t[32] = h),
      (t[33] = u),
      (t[34] = le),
      (t[35] = D),
      (t[36] = U),
      (t[37] = s),
      (t[38] = l),
      (t[39] = r.root),
      (t[40] = j),
      (t[41] = de))
    : (de = t[41]);
  let fe = de,
    me = U || D || M || R || le,
    he;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, $.jsx)(ke.Header, {
        icon: (0, $.jsx)(f, {
          className: `text-default`,
          "aria-hidden": !1,
          asset: ee,
        }),
      })),
      (t[42] = he))
    : (he = t[42]);
  let ge;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (0, $.jsx)(ke.Title, {
        children: (0, $.jsx)(m, {
          id: `localConversation.worktreeBranchSetup.title`,
          defaultMessage: `Work here`,
          description: `Title for the worktree branch setup modal`,
        }),
      })),
      (t[43] = ge))
    : (ge = t[43]);
  let _e;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          ge,
          (0, $.jsx)(`p`, {
            className: `text-sm text-codex-description`,
            children: (0, $.jsx)(m, {
              id: `localConversation.worktreeBranchSetup.subtitle`,
              defaultMessage: `Create a branch to commit changes, push, and create a PR from this worktree. <a>Learn more</a>`,
              description: `Subtitle for the worktree branch setup modal`,
              values: { a: ln },
            }),
          }),
        ],
      })),
      (t[44] = _e))
    : (_e = t[44]);
  let ve;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, $.jsx)(Et, {})), (t[45] = ve))
    : (ve = t[45]);
  let G;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        _(e.target.value);
      }),
      (t[46] = G))
    : (G = t[46]);
  let K;
  t[47] === fe
    ? (K = t[48])
    : ((K = (e) => {
        e.key === `Enter` && (e.preventDefault(), fe());
      }),
      (t[47] = fe),
      (t[48] = K));
  let ye;
  t[49] !== b || t[50] !== u
    ? ((ye =
        b?.trim() ||
        u.formatMessage({
          id: `localConversation.worktreeBranchSetup.branchPlaceholder.new`,
          defaultMessage: `Create a new branch`,
          description: `Placeholder for new branch name input in the sync setup modal`,
        })),
      (t[49] = b),
      (t[50] = u),
      (t[51] = ye))
    : (ye = t[51]);
  let be;
  t[52] === u
    ? (be = t[53])
    : ((be = u.formatMessage({
        id: `localConversation.worktreeBranchSetup.branchAriaLabel`,
        defaultMessage: `Branch name`,
        description: `Aria label for branch selection input in the sync setup modal`,
      })),
      (t[52] = u),
      (t[53] = be));
  let q;
  t[54] !== w || t[55] !== K || t[56] !== ye || t[57] !== be
    ? ((q = (0, $.jsx)(we, {
        autoFocus: !0,
        value: w,
        onChange: G,
        onKeyDown: K,
        placeholder: ye,
        "aria-label": be,
      })),
      (t[54] = w),
      (t[55] = K),
      (t[56] = ye),
      (t[57] = be),
      (t[58] = q))
    : (q = t[58]);
  let J;
  t[59] === R
    ? (J = t[60])
    : ((J = R
        ? (0, $.jsx)(`p`, {
            className: `text-xs text-danger`,
            children: (0, $.jsx)(m, {
              id: `localConversation.worktreeBranchSetup.branchExistsError`,
              defaultMessage: `Branch already exists`,
              description: `Validation message shown in the worktree branch setup modal when the entered branch already exists`,
            }),
          })
        : null),
      (t[59] = R),
      (t[60] = J));
  let Y;
  t[61] !== q || t[62] !== J
    ? ((Y = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [ve, q, J],
      })),
      (t[61] = q),
      (t[62] = J),
      (t[63] = Y))
    : (Y = t[63]);
  let xe = !le,
    Se = ce ?? `-`,
    X;
  t[64] === Se
    ? (X = t[65])
    : ((X = (0, $.jsx)(m, {
        id: `localConversation.worktreeBranchSetup.checkoutDisabled`,
        defaultMessage: `This branch is already checked out at {location}`,
        description: `Tooltip shown when checkout is disabled because the branch is already checked out`,
        values: { location: Se },
      })),
      (t[64] = Se),
      (t[65] = X));
  let Te;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(m, {
        id: `localConversation.worktreeBranchSetup.action.create`,
        defaultMessage: `Create`,
        description: `Primary action label when creating a new branch`,
      })),
      (t[66] = Te))
    : (Te = t[66]);
  let Ee;
  t[67] !== me || t[68] !== fe || t[69] !== U
    ? ((Ee = (0, $.jsx)(`span`, {
        className: `inline-flex w-full`,
        children: (0, $.jsx)(p, {
          className: `w-full justify-center`,
          color: `primary`,
          disabled: me,
          loading: U,
          onClick: fe,
          children: Te,
        }),
      })),
      (t[67] = me),
      (t[68] = fe),
      (t[69] = U),
      (t[70] = Ee))
    : (Ee = t[70]);
  let De;
  t[71] !== xe || t[72] !== X || t[73] !== Ee
    ? ((De = (0, $.jsx)(ke.Footer, {
        right: (0, $.jsx)(T, { disabled: xe, tooltipContent: X, children: Ee }),
      })),
      (t[71] = xe),
      (t[72] = X),
      (t[73] = Ee),
      (t[74] = De))
    : (De = t[74]);
  let Oe;
  t[75] !== Y || t[76] !== De
    ? ((Oe = (0, $.jsxs)(ke.Root, {
        className: `gap-4`,
        children: [he, _e, Y, De],
      })),
      (t[75] = Y),
      (t[76] = De),
      (t[77] = Oe))
    : (Oe = t[77]);
  let Ae;
  return (
    t[78] !== ue || t[79] !== a || t[80] !== Oe
      ? ((Ae = (0, $.jsx)(O, {
          size: `compact`,
          open: a,
          onOpenChange: ue,
          children: Oe,
        })),
        (t[78] = ue),
        (t[79] = a),
        (t[80] = Oe),
        (t[81] = Ae))
      : (Ae = t[81]),
    Ae
  );
}
function ln(e) {
  return (0, $.jsx)(`a`, {
    className: `underline`,
    href: `https://developers.openai.com/codex/app/worktrees#option-1-working-on-the-worktree`,
    target: `_blank`,
    rel: `noreferrer`,
    onClick: un,
    children: e,
  });
}
function un(e) {
  Oe({
    event: e,
    href: e.currentTarget.href,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
var dn, fn, $, pn;
function mn() {
  return (mn = e(() => {
    ((dn = B()),
      R(),
      I(),
      H(),
      (fn = M()),
      g(),
      D(),
      ce(),
      _(),
      V(),
      q(),
      b(),
      ge(),
      ot(),
      C(),
      y(),
      nt(),
      sn(),
      Me(),
      u(),
      r(),
      G(),
      gt(),
      jt(),
      ve(),
      ($ = F()),
      (pn = { duration: 7 }));
  }))();
}
function hn(e) {
  let t = (0, _n.c)(18),
    {
      conversationId: n,
      target: r,
      codexWorktree: i,
      surface: a,
      onCreatePullRequestActionReady: o,
      deferQueries: s,
      registerCommands: c,
      onMenuOpenChange: l,
      renderActions: u,
    } = e,
    d = n === void 0 ? null : n,
    f = s !== void 0 && s,
    p = c === void 0 || c,
    m = oe(r.hostId),
    h;
  t[0] === m
    ? (h = t[1])
    : ((h = {
        hostConfig: m,
        operationSource: `local_conversation_git_actions`,
      }),
      (t[0] = m),
      (t[1] = h));
  let g = !f,
    _;
  t[2] === g ? (_ = t[3]) : ((_ = { enabled: g }), (t[2] = g), (t[3] = _));
  let { data: v } = k(_e, h, _),
    y = f || v?.available !== !0,
    b;
  t[4] !== i || t[5] !== d || t[6] !== r
    ? ((b = { codexWorktree: i, conversationId: d, target: r }),
      (t[4] = i),
      (t[5] = d),
      (t[6] = r),
      (t[7] = b))
    : (b = t[7]);
  let x;
  t[8] !== y ||
  t[9] !== o ||
  t[10] !== l ||
  t[11] !== p ||
  t[12] !== u ||
  t[13] !== a
    ? ((x = (0, vn.jsx)(gn, {
        deferGitQueries: y,
        surface: a,
        onCreatePullRequestActionReady: o,
        registerCommands: p,
        onMenuOpenChange: l,
        renderActions: u,
      })),
      (t[8] = y),
      (t[9] = o),
      (t[10] = l),
      (t[11] = p),
      (t[12] = u),
      (t[13] = a),
      (t[14] = x))
    : (x = t[14]);
  let S;
  return (
    t[15] !== b || t[16] !== x
      ? ((S = (0, vn.jsx)(A, { scope: ft, value: b, children: x })),
        (t[15] = b),
        (t[16] = x),
        (t[17] = S))
      : (S = t[17]),
    S
  );
}
function gn(e) {
  let t = (0, _n.c)(36),
    {
      deferGitQueries: n,
      surface: r,
      onCreatePullRequestActionReady: i,
      registerCommands: a,
      onMenuOpenChange: o,
      renderActions: s,
    } = e,
    c = ie(ft),
    l = W(Ct),
    u,
    d,
    f;
  t[0] === l
    ? ((u = t[1]), (d = t[2]), (f = t[3]))
    : (({ codexWorktree: u, conversationId: d, ...f } = l),
      (t[0] = l),
      (t[1] = u),
      (t[2] = d),
      (t[3] = f));
  let p = W(_t),
    m = W(ye.activeTab$),
    h = W(ue),
    g = r !== `summary-panel` || !(h && m?.tabId === S.DIFF),
    _ = null;
  if (r === `summary-panel`) {
    let e;
    t[4] === o
      ? (e = t[5])
      : ((e = (0, vn.jsx)(Zt, { onOpenChange: o })), (t[4] = o), (t[5] = e));
    let n = e,
      r;
    (t[6] !== n || t[7] !== s
      ? ((r = s == null ? n : s(n)), (t[6] = n), (t[7] = s), (t[8] = r))
      : (r = t[8]),
      (_ = r));
  }
  i?.(() => {
    Z(c);
  });
  let v;
  t[9] !== n || t[10] !== a || t[11] !== g
    ? ((v = a && g ? (0, vn.jsx)(Vt, { deferQueries: n }) : null),
      (t[9] = n),
      (t[10] = a),
      (t[11] = g),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== p || t[14] !== d || t[15] !== c || t[16] !== f
    ? ((y =
        p === `worktree-branch-setup`
          ? (0, vn.jsx)(cn, {
              conversationId: d ?? void 0,
              target: f,
              open: !0,
              onOpenChange: (e) => {
                c.set(_t, e ? `worktree-branch-setup` : null);
              },
              onRequestOpenNextAction: () => {
                mt(c);
              },
            })
          : null),
      (t[13] = p),
      (t[14] = d),
      (t[15] = c),
      (t[16] = f),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== p || t[19] !== u || t[20] !== d || t[21] !== c || t[22] !== f
    ? ((b =
        p === `commit`
          ? (0, vn.jsx)(Dt, {
              codexWorktree: u,
              conversationId: d,
              enablePushActions: !0,
              operationSource: `local_conversation_git_actions`,
              open: !0,
              target: f,
              onOpenChange: (e) => {
                c.set(_t, e ? `commit` : null);
              },
              onRequestReset: () => {
                c.set(_t, null);
              },
            })
          : null),
      (t[18] = p),
      (t[19] = u),
      (t[20] = d),
      (t[21] = c),
      (t[22] = f),
      (t[23] = b))
    : (b = t[23]);
  let x;
  t[24] !== p || t[25] !== u || t[26] !== d || t[27] !== c || t[28] !== f
    ? ((x =
        p === `create-pr` || p === `create-draft-pr`
          ? (0, vn.jsx)(It, {
              defaultToDraft: p === `create-draft-pr`,
              codexWorktree: u,
              conversationId: d,
              open: !0,
              target: f,
              onOpenChange: (e) => {
                c.set(_t, e ? p : null);
              },
              onRequestReset: () => {
                c.set(_t, null);
              },
            })
          : null),
      (t[24] = p),
      (t[25] = u),
      (t[26] = d),
      (t[27] = c),
      (t[28] = f),
      (t[29] = x))
    : (x = t[29]);
  let C;
  return (
    t[30] !== _ || t[31] !== v || t[32] !== y || t[33] !== b || t[34] !== x
      ? ((C = (0, vn.jsxs)(vn.Fragment, { children: [v, _, y, b, x] })),
        (t[30] = _),
        (t[31] = v),
        (t[32] = y),
        (t[33] = b),
        (t[34] = x),
        (t[35] = C))
      : (C = t[35]),
    C
  );
}
var _n, vn;
function yn() {
  return (yn = e(() => {
    ((_n = B()),
      I(),
      J(),
      Y(),
      me(),
      d(),
      a(),
      Ot(),
      Bt(),
      Kt(),
      en(),
      Le(),
      St(),
      mn(),
      (vn = F()));
  }))();
}
export { Xt as i, yn as n, qt as r, hn as t };
//# sourceMappingURL=local-conversation-git-actions-5c9d336fcf82.js.map
