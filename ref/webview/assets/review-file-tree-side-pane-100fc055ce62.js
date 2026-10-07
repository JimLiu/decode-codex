import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AJt as t,
  Ayt as n,
  D$ as r,
  EJt as i,
  GJt as a,
  IA as o,
  KJt as s,
  KNt as c,
  L7t as l,
  M$ as u,
  ME as d,
  Mst as f,
  Nin as p,
  Nst as m,
  O5t as h,
  Oin as g,
  Oyt as _,
  P$ as v,
  P7t as y,
  PE as b,
  Rin as x,
  Stn as S,
  Uyt as C,
  XA as ee,
  ZA as w,
  _7t as T,
  _tn as E,
  aw as D,
  cC as O,
  cE as k,
  cfn as A,
  dE as j,
  eln as M,
  f7t as N,
  g7t as P,
  hbt as F,
  iw as I,
  l0t as te,
  lE as L,
  m7t as ne,
  oC as R,
  pC as z,
  pE as B,
  qNt as V,
  sfn as H,
  vYt as U,
  vbt as W,
  vtn as G,
  vyt as K,
  wJt as re,
  win as ie,
  xtn as ae,
  y7t as q,
} from "./app-shared-122c56612a72.js";
import {
  $Pn as oe,
  $gn as J,
  Alt as se,
  Bzt as ce,
  Clt as Y,
  Ddt as le,
  Eft as ue,
  GK as de,
  Ggn as fe,
  Gqt as pe,
  Gut as me,
  Hu as he,
  KK as ge,
  LJt as _e,
  Olt as ve,
  PJt as ye,
  Rdt as be,
  SFn as xe,
  SGt as Se,
  Slt as Ce,
  Vu as we,
  Wdt as Te,
  Wqt as Ee,
  Xut as De,
  _Ln as Oe,
  _ct as ke,
  aBt as Ae,
  blt as je,
  dFn as Me,
  eFn as Ne,
  e_n as Pe,
  edt as Fe,
  fct as Ie,
  fft as Le,
  gct as Re,
  glt as ze,
  hI as Be,
  hct as Ve,
  iFn as He,
  jlt as Ue,
  klt as We,
  mct as Ge,
  nBt as Ke,
  pct as qe,
  pft as Je,
  qut as Ye,
  sct as Xe,
  tFn as Ze,
  vLn as Qe,
  vct as $e,
  vdt as et,
  wft as tt,
  xFn as nt,
  xGt as rt,
  xI as it,
  xlt as at,
  yct as ot,
  zzt as st,
} from "./app-initial-69cd8dbddec5.js";
import { Mg as ct, Ng as lt } from "./app-primary-1a9a7a89414a.js";
import {
  n as ut,
  r as dt,
  t as ft,
} from "./workspace-directory-entries-query-61cd589fb547.js";
import {
  n as pt,
  r as mt,
} from "./pull-request-readonly-comment-171adbb4c41f.js";
import { g as ht, v as gt } from "./pull-request-actions-f432cd136d63.js";
import { n as _t, t as vt } from "./pull-request-comment-61ee9eebcae7.js";
import { c as yt, l as bt } from "./pull-request-detail-model-96f9ca58cc1d.js";
import {
  n as xt,
  t as St,
} from "./use-conversation-diff-comments-fb3ae03ffe9c.js";
import { n as Ct, r as wt, t as Tt } from "./base-file-tree-596f105cb90d.js";
import {
  a as Et,
  c as Dt,
  n as Ot,
  o as kt,
  r as At,
  s as jt,
} from "./review-file-tree-pane-e3f6f37fad7b.js";
import { n as Mt, t as Nt } from "./filter-alt-dfb4a9963787.js";
import { n as Pt, t as Ft } from "./review-preferences-model-fd4fc45b7ade.js";
var It;
function Lt() {
  return (Lt = e(() => {
    (N(),
      de(),
      s(),
      (It = y(a, (e, { get: t }) => {
        let n = t(ge, e);
        if (n.isError) return { type: `error` };
        if (n.isPending) return { type: `loading` };
        let r = n.data?.details;
        return n.data != null && r == null
          ? { type: `loading` }
          : r == null
            ? { type: `not-found` }
            : { type: `success`, data: r };
      })));
  }))();
}
function Rt(e) {
  let t = (0, zt.c)(13),
    {
      commentAttachment: n,
      hostId: r,
      isFixActive: i,
      metadataAccessory: a,
      pullRequest: o,
      pullRequestComment: s,
      workspaceRequest: c,
    } = e,
    l = i !== void 0 && i,
    u = q(bt),
    d;
  t[0] !== r || t[1] !== o.hostname
    ? ((d = {
        hostId: r,
        hostname: o.hostname,
        provider: `github-cli`,
        source: `pull_request_board`,
      }),
      (t[0] = r),
      (t[1] = o.hostname),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === u ? (f = t[4]) : ((f = { enabled: u }), (t[3] = u), (t[4] = f));
  let { data: m } = T(ye, d, f),
    h;
  return (
    t[5] !== n ||
    t[6] !== m ||
    t[7] !== l ||
    t[8] !== a ||
    t[9] !== o ||
    t[10] !== s ||
    t[11] !== c
      ? ((h =
          s == null
            ? (0, Bt.jsx)(pt, {
                comment: n,
                createdAt: n.createdAt,
                defaultCollapsed: n.isResolved === !0,
                headerAccessory:
                  n.isResolved === !0
                    ? (0, Bt.jsx)(p, {
                        id: `pullRequestDetail.comment.resolved`,
                        defaultMessage: `Resolved`,
                        description: `Status shown on a resolved pull request code review thread`,
                      })
                    : void 0,
                metadataAccessory: a,
                replies: n.replies,
                url: n.url,
              })
            : (0, Bt.jsx)(vt, {
                account: m?.status === `success` ? m.account : null,
                comment: s,
                commentAttachment: n,
                inline: !0,
                isFixActive: l,
                metadataAccessory: a,
                pullRequest: o,
                source: `pull_request_board`,
                workspaceRequest: c,
              })),
        (t[5] = n),
        (t[6] = m),
        (t[7] = l),
        (t[8] = a),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c),
        (t[12] = h))
      : (h = t[12]),
    h
  );
}
var zt, Bt;
function Vt() {
  return (Vt = e(() => {
    ((zt = H()), N(), g(), mt(), _t(), _e(), yt(), (Bt = M()));
  }))();
}
function Ht(e) {
  let t = (0, Ut.c)(38),
    {
      attachmentConversationId: n,
      conversationId: i,
      enablePullRequestComments: a,
      localConversationId: s,
    } = e,
    c = a === void 0 || a,
    l = ne(r).value.routeKind !== `other`,
    u = l && c,
    { comments: d, modelComments: f, setComments: p } = xt(i, s, n),
    m = String(i),
    g;
  t[0] === m ? (g = t[1]) : ((g = h(m)), (t[0] = m), (t[1] = g));
  let v = g,
    y = T(o, v),
    b = T(ee, v),
    x = q(l ? Te : null),
    S = l ? (x ?? y) : null,
    C = V(b ?? `local`),
    w = q(l ? be : null)?.data?.root ?? null,
    E;
  t[2] !== v || t[3] !== C.id || t[4] !== w
    ? ((E = { conversationId: v, hostId: C.id, root: w }),
      (t[2] = v),
      (t[3] = C.id),
      (t[4] = w),
      (t[5] = E))
    : (E = t[5]);
  let D = T(Ae, E),
    O = u && S != null,
    k;
  t[6] === O ? (k = t[7]) : ((k = { enabled: O }), (t[6] = O), (t[7] = k));
  let { data: A } = lt(S, C, `diff_comment_sources`, k),
    j;
  t[8] !== D || t[9] !== A
    ? ((j = A?.trim() || D?.trim() || ``), (t[8] = D), (t[9] = A), (t[10] = j))
    : (j = t[10]);
  let M = j,
    N = b ?? void 0,
    P;
  t[11] !== M || t[12] !== S || t[13] !== N
    ? ((P = {
        cwd: S,
        headBranch: M,
        hostId: N,
        operationSource: `diff_comment_sources`,
      }),
      (t[11] = M),
      (t[12] = S),
      (t[13] = N),
      (t[14] = P))
    : (P = t[14]);
  let F = T(It, P),
    I;
  t[15] !== F.data || t[16] !== F.type
    ? ((I =
        F.type === `success`
          ? _(F.data.url ?? F.data.boardItem?.url ?? ``)
          : null),
      (t[15] = F.data),
      (t[16] = F.type),
      (t[17] = I))
    : (I = t[17]);
  let L = I,
    R;
  t[18] !== b ||
  t[19] !== M ||
  t[20] !== F.data ||
  t[21] !== F.type ||
  t[22] !== S
    ? ((R =
        S != null && M.length > 0 && F.type === `success`
          ? {
              cwd: te(S),
              headBranch: M,
              hostId: b ?? void 0,
              number: F.data.number,
              repo: F.data.repo,
            }
          : null),
      (t[18] = b),
      (t[19] = M),
      (t[20] = F.data),
      (t[21] = F.type),
      (t[22] = S),
      (t[23] = R))
    : (R = t[23]);
  let z = R,
    B = u && F.type === `success` ? F.data.commentAttachments : void 0,
    H;
  t[24] !== b ||
  t[25] !== L ||
  t[26] !== u ||
  t[27] !== F.data ||
  t[28] !== F.type ||
  t[29] !== z
    ? ((H =
        !u || F.type !== `success` || L == null || z == null
          ? void 0
          : (e, t, n) =>
              (0, Wt.createElement)(Rt, {
                commentAttachment: e,
                hostId: b ?? `local`,
                metadataAccessory: t,
                isFixActive: n,
                pullRequest: L,
                pullRequestComment: F.data.activityItems.find(
                  (t) =>
                    t.type === `review_comment` &&
                    t.reviewThreadId === e.reviewThreadId,
                ),
                workspaceRequest: z,
              })),
      (t[24] = b),
      (t[25] = L),
      (t[26] = u),
      (t[27] = F.data),
      (t[28] = F.type),
      (t[29] = z),
      (t[30] = H))
    : (H = t[30]);
  let U;
  return (
    t[31] !== d ||
    t[32] !== l ||
    t[33] !== f ||
    t[34] !== p ||
    t[35] !== B ||
    t[36] !== H
      ? ((U = {
          commentProps: {
            enableComments: l,
            comments: d,
            modelComments: f,
            onCommentsChange: p,
            readonlyComments: B,
            renderReadonlyComment: H,
          },
        }),
        (t[31] = d),
        (t[32] = l),
        (t[33] = f),
        (t[34] = p),
        (t[35] = B),
        (t[36] = H),
        (t[37] = U))
      : (U = t[37]),
    U
  );
}
var Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Ut = H()),
      N(),
      U(),
      (Wt = A()),
      w(),
      ct(),
      K(),
      Lt(),
      le(),
      v(),
      c(),
      Ke(),
      Vt(),
      St());
  }))();
}
function Kt(e) {
  return [null, ...e.filter((e) => e.length > 0)];
}
function qt(e) {
  let t = new Map();
  for (let n of e)
    t.has(n.path) || t.set(n.path, { displayPath: n.path, path: n.path });
  return Le([...t.values()]).map(({ entry: e, treePath: t }) => ({
    ...e,
    displayPath: t,
  }));
}
function Jt() {
  return (Jt = e(() => {
    Je();
  }))();
}
function Yt(e) {
  let i = (0, on.c)(115),
    {
      activeFilePath: a,
      autoFocusSearch: o,
      root: s,
      includeHidden: c,
      hostId: l,
      environmentId: u,
      onSelectFile: d,
      refreshKey: f,
    } = e,
    p = ne(r),
    m;
  i[0] !== u || i[1] !== l || i[2] !== c || i[3] !== s
    ? ((m = { hostId: l, environmentId: u, includeHidden: c, root: s }),
      (i[0] = u),
      (i[1] = l),
      (i[2] = c),
      (i[3] = s),
      (i[4] = m))
    : (m = i[4]);
  let h = P(dn, m),
    g = q(h),
    _;
  i[5] !== u || i[6] !== l || i[7] !== c || i[8] !== s
    ? ((_ = { hostId: l, environmentId: u, includeHidden: c, root: s }),
      (i[5] = u),
      (i[6] = l),
      (i[7] = c),
      (i[8] = s),
      (i[9] = _))
    : (_ = i[9]);
  let v = P(fn, _),
    y = q(v),
    b;
  i[10] === s ? (b = i[11]) : ((b = te(s)), (i[10] = s), (i[11] = b));
  let x = b,
    S,
    C;
  i[12] !== a || i[13] !== g || i[14] !== s
    ? ((S = a == null ? null : Ve({ filePath: a, root: s })),
      (C = Re(g, S)),
      (i[12] = a),
      (i[13] = g),
      (i[14] = s),
      (i[15] = S),
      (i[16] = C))
    : ((S = i[15]), (C = i[16]));
  let ee = C,
    [w, E] = (0, X.useState)(ee.expandedPaths),
    [D, O] = (0, X.useState)(ee.selectedPath),
    k = (0, X.useRef)(w),
    A = (0, X.useRef)(null),
    j = (0, X.useRef)(null),
    M = (0, X.useRef)(D),
    N;
  i[17] !== u ||
  i[18] !== w ||
  i[19] !== l ||
  i[20] !== c ||
  i[21] !== f ||
  i[22] !== s
    ? ((N = {
        directoryPath: null,
        expandedPaths: w,
        hostId: l,
        environmentId: u,
        includeHidden: c,
        refreshKey: f,
        workspaceRoot: s,
      }),
      (i[17] = u),
      (i[18] = w),
      (i[19] = l),
      (i[20] = c),
      (i[21] = f),
      (i[22] = s),
      (i[23] = N))
    : (N = i[23]);
  let { error: F, files: I, isEmpty: R, isLoading: z } = T(dt, N),
    B;
  i[24] === s ? (B = i[25]) : ((B = [s]), (i[24] = s), (i[25] = B));
  let V = B,
    H;
  i[26] !== v || i[27] !== p
    ? ((H = (e) => {
        let { files: t, query: n } = e;
        n.trim().length !== 0 && p.set(v, { files: t, query: n });
      }),
      (i[26] = v),
      (i[27] = p),
      (i[28] = H))
    : (H = i[28]);
  let U = L(H),
    W = u == null ? g.searchQuery : ``,
    G;
  i[29] !== U || i[30] !== l || i[31] !== V || i[32] !== W
    ? ((G = { hostId: l, onFiles: U, query: W, roots: V }),
      (i[29] = U),
      (i[30] = l),
      (i[31] = V),
      (i[32] = W),
      (i[33] = G))
    : (G = i[33]);
  let { files: K, isLoading: re } = he(G),
    ie;
  i[34] !== u || i[35] !== g.searchQuery
    ? ((ie = u == null ? g.searchQuery.trim() : ``),
      (i[34] = u),
      (i[35] = g.searchQuery),
      (i[36] = ie))
    : (ie = i[36]);
  let ae = ie,
    oe;
  i[37] !== y || i[38] !== g.searchQuery || i[39] !== K
    ? ((oe = qe(K, y, g.searchQuery)),
      (i[37] = y),
      (i[38] = g.searchQuery),
      (i[39] = K),
      (i[40] = oe))
    : (oe = i[40]);
  let J = oe,
    se;
  i[41] !== x || i[42] !== d || i[43] !== s || i[44] !== p
    ? ((se = (e, r) => {
        if (d != null) {
          d(t(s, e), r);
          return;
        }
        p.get(ce).mutate({
          recentFilesThreadId: p.getOwnValue(n).clientThreadId,
          cwd: x,
          path: e,
        });
      }),
      (i[41] = x),
      (i[42] = d),
      (i[43] = s),
      (i[44] = p),
      (i[45] = se))
    : (se = i[45]);
  let Y = L(se),
    le;
  i[46] === Y
    ? (le = i[47])
    : ((le = (e) => {
        $t(e, (e) => {
          Y(e, { isPreview: !0 });
        });
      }),
      (i[46] = Y),
      (i[47] = le));
  let ue = L(le),
    de;
  i[48] === Y
    ? (de = i[49])
    : ((de = (e) => {
        Y(e, { isPreview: !1 });
      }),
      (i[48] = Y),
      (i[49] = de));
  let fe = L(de),
    pe;
  i[50] !== v ||
  i[51] !== g.searchQuery ||
  i[52] !== p ||
  i[53] !== Y ||
  i[54] !== J
    ? ((pe = (e) => {
        (J != null && p.set(v, { files: J, query: g.searchQuery }),
          Y(e, { isPreview: !0 }));
      }),
      (i[50] = v),
      (i[51] = g.searchQuery),
      (i[52] = p),
      (i[53] = Y),
      (i[54] = J),
      (i[55] = pe))
    : (pe = i[55]);
  let me = L(pe),
    ge;
  i[56] === Y
    ? (ge = i[57])
    : ((ge = (e) => {
        Y(e, { isPreview: !1 });
      }),
      (i[56] = Y),
      (i[57] = ge));
  let _e = L(ge),
    ve;
  i[58] !== h || i[59] !== p
    ? ((ve = () => {
        let e = A.current;
        e != null && ((A.current = null), p.set(h, (t) => ke(t, e)));
      }),
      (i[58] = h),
      (i[59] = p),
      (i[60] = ve))
    : (ve = i[60]);
  let ye = L(ve),
    be;
  i[61] !== h || i[62] !== p
    ? ((be = (e) => {
        p.set(h, (t) => $e(t, e));
      }),
      (i[61] = h),
      (i[62] = p),
      (i[63] = be))
    : (be = i[63]);
  let xe = L(be),
    Se;
  i[64] === ye
    ? (Se = i[65])
    : ((Se = (e) => {
        ((A.current = e),
          j.current != null && window.clearTimeout(j.current),
          (j.current = window.setTimeout(() => {
            ((j.current = null), ye());
          }, ln)));
      }),
      (i[64] = ye),
      (i[65] = Se));
  let Ce = L(Se),
    we;
  i[66] === Ce
    ? (we = i[67])
    : ((we = (e) => {
        (an(k.current, e.expandedPaths) ||
          ((k.current = e.expandedPaths), E(e.expandedPaths)),
          M.current !== e.selectedPath &&
            ((M.current = e.selectedPath), O(e.selectedPath)),
          Ce(e));
      }),
      (i[66] = Ce),
      (i[67] = we));
  let Te = L(we),
    Ee,
    De;
  (i[68] !== S || i[69] !== h || i[70] !== p
    ? ((Ee = () => {
        if (S == null) return;
        let e = Ge(k.current, S);
        (an(k.current, e) || ((k.current = e), E(e)),
          M.current !== S && ((M.current = S), O(S)),
          (A.current = null),
          j.current != null &&
            (window.clearTimeout(j.current), (j.current = null)),
          p.set(h, (e) => Re(e, S)));
      }),
      (De = [S, h, p]),
      (i[68] = S),
      (i[69] = h),
      (i[70] = p),
      (i[71] = Ee),
      (i[72] = De))
    : ((Ee = i[71]), (De = i[72])),
    (0, X.useEffect)(Ee, De));
  let Oe, Ae;
  (i[73] !== u ||
  i[74] !== w ||
  i[75] !== l ||
  i[76] !== c ||
  i[77] !== f ||
  i[78] !== s ||
  i[79] !== p
    ? ((Oe = () => {
        tn(p, {
          expandedItems: w,
          hostId: l,
          environmentId: u,
          includeHidden: c,
          refreshKey: f,
          root: s,
        });
      }),
      (Ae = [w, l, u, c, f, s, p]),
      (i[73] = u),
      (i[74] = w),
      (i[75] = l),
      (i[76] = c),
      (i[77] = f),
      (i[78] = s),
      (i[79] = p),
      (i[80] = Oe),
      (i[81] = Ae))
    : ((Oe = i[80]), (Ae = i[81])),
    (0, X.useEffect)(Oe, Ae));
  let je, Me;
  (i[82] === ye
    ? ((je = i[83]), (Me = i[84]))
    : ((je = () => () => {
        (j.current != null &&
          (window.clearTimeout(j.current), (j.current = null)),
          ye());
      }),
      (Me = [ye]),
      (i[82] = ye),
      (i[83] = je),
      (i[84] = Me)),
    (0, X.useEffect)(je, Me));
  let Ne;
  i[85] !== o || i[86] !== u || i[87] !== xe || i[88] !== g.searchQuery
    ? ((Ne =
        u == null
          ? (0, Z.jsx)(`div`, {
              className: `shrink-0 px-1 pt-2 pb-px`,
              children: (0, Z.jsx)(jt, {
                autoFocus: o,
                inputId: `workspace-directory-tree-search`,
                onQueryChange: xe,
                searchQuery: g.searchQuery,
              }),
            })
          : null),
      (i[85] = o),
      (i[86] = u),
      (i[87] = xe),
      (i[88] = g.searchQuery),
      (i[89] = Ne))
    : (Ne = i[89]);
  let Pe;
  i[90] !== S ||
  i[91] !== u ||
  i[92] !== F ||
  i[93] !== w ||
  i[94] !== I ||
  i[95] !== x ||
  i[96] !== fe ||
  i[97] !== _e ||
  i[98] !== me ||
  i[99] !== ue ||
  i[100] !== Te ||
  i[101] !== l ||
  i[102] !== R ||
  i[103] !== z ||
  i[104] !== re ||
  i[105] !== g.scrollTop ||
  i[106] !== g.searchQuery ||
  i[107] !== s ||
  i[108] !== D ||
  i[109] !== ae.length ||
  i[110] !== J
    ? ((Pe = (0, Z.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children:
          ae.length > 0
            ? (0, Z.jsx)(Zt, {
                files: J,
                hostId: l,
                isLoading: re,
                onOpenFile: _e,
                onSelectFile: me,
                query: g.searchQuery,
                root: s,
              })
            : (0, Z.jsx)(Xt, {
                environmentId: u,
                error: F,
                files: I,
                gitCwd: x,
                hostId: l,
                initialExpandedPaths: w,
                initialScrollTop: g.scrollTop,
                isEmpty: R,
                isLoading: z,
                onOpenFile: fe,
                onSelectionChange: ue,
                onStateChange: Te,
                revealSelectedPath: S != null,
                selectedPath: D,
              }),
      })),
      (i[90] = S),
      (i[91] = u),
      (i[92] = F),
      (i[93] = w),
      (i[94] = I),
      (i[95] = x),
      (i[96] = fe),
      (i[97] = _e),
      (i[98] = me),
      (i[99] = ue),
      (i[100] = Te),
      (i[101] = l),
      (i[102] = R),
      (i[103] = z),
      (i[104] = re),
      (i[105] = g.scrollTop),
      (i[106] = g.searchQuery),
      (i[107] = s),
      (i[108] = D),
      (i[109] = ae.length),
      (i[110] = J),
      (i[111] = Pe))
    : (Pe = i[111]);
  let Fe;
  return (
    i[112] !== Ne || i[113] !== Pe
      ? ((Fe = (0, Z.jsxs)(`div`, {
          className: `flex h-full min-h-0 w-full flex-col`,
          children: [Ne, Pe],
        })),
        (i[112] = Ne),
        (i[113] = Pe),
        (i[114] = Fe))
      : (Fe = i[114]),
    Fe
  );
}
function Xt(e) {
  let t = (0, on.c)(18),
    {
      error: n,
      files: r,
      gitCwd: i,
      hostId: a,
      environmentId: o,
      initialExpandedPaths: s,
      initialScrollTop: c,
      isEmpty: l,
      isLoading: u,
      onOpenFile: d,
      onSelectionChange: f,
      onStateChange: m,
      revealSelectedPath: h,
      selectedPath: g,
    } = e;
  if (n != null) {
    let e;
    return (
      t[0] === n.message
        ? (e = t[1])
        : ((e = (0, Z.jsx)(`div`, {
            className: `px-3 py-2 text-xs text-danger`,
            children: n.message,
          })),
          (t[0] = n.message),
          (t[1] = e)),
      e
    );
  }
  if (u) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(nn, {
            children: (0, Z.jsx)(p, {
              id: `threadSidePanel.workspaceBrowser.loading`,
              defaultMessage: `Loading directory entries…`,
              description: `Loading message shown while the workspace file browser is fetching a directory`,
            }),
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (l) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(nn, {
            children: (0, Z.jsx)(p, {
              id: `threadSidePanel.workspaceBrowser.empty`,
              defaultMessage: `No files in this folder`,
              description: `Empty state shown when a workspace directory contains no visible entries`,
            }),
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let _ = o == null,
    v;
  t[4] === d
    ? (v = t[5])
    : ((v = (e) => {
        let t = en(e.nativeEvent);
        t != null && d(t);
      }),
      (t[4] = d),
      (t[5] = v));
  let y;
  return (
    t[6] !== r ||
    t[7] !== i ||
    t[8] !== a ||
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== f ||
    t[12] !== m ||
    t[13] !== h ||
    t[14] !== g ||
    t[15] !== _ ||
    t[16] !== v
      ? ((y = (0, Z.jsx)(`div`, {
          className: `h-full min-h-0 w-full px-1`,
          children: (0, Z.jsx)(Tt, {
            cwd: i,
            contextMenuEnabled: _,
            hostId: a,
            initialExpandedPaths: s,
            initialScrollTop: c,
            onDoubleClick: v,
            onSelectionChange: f,
            onStateChange: m,
            paths: r,
            revealSelectedPath: h,
            selectedPath: g,
          }),
        })),
        (t[6] = r),
        (t[7] = i),
        (t[8] = a),
        (t[9] = s),
        (t[10] = c),
        (t[11] = f),
        (t[12] = m),
        (t[13] = h),
        (t[14] = g),
        (t[15] = _),
        (t[16] = v),
        (t[17] = y))
      : (y = t[17]),
    y
  );
}
function Zt(e) {
  let t = (0, on.c)(22),
    {
      files: n,
      hostId: r,
      isLoading: i,
      onOpenFile: a,
      onSelectFile: o,
      query: s,
      root: c,
    } = e,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = n == null ? null : qt(n)), (t[0] = n), (t[1] = l));
  let u = l,
    d;
  t[2] === u
    ? (d = t[3])
    : ((d = u == null ? cn : rn(u.map(Qt))), (t[2] = u), (t[3] = d));
  let f = d;
  if (u == null || (i && u.length === 0)) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(nn, {
            children: (0, Z.jsx)(p, {
              id: `thread.fileTreePanel.searchingFiles`,
              defaultMessage: `Searching files…`,
              description: `Loading state shown while searching workspace files`,
            }),
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (u.length === 0) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(nn, {
            children: (0, Z.jsx)(p, {
              id: `thread.fileTreePanel.noMatchingFiles`,
              defaultMessage: `No matching files`,
              description: `Empty state shown when workspace file search has no results`,
            }),
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let m;
  t[6] === c ? (m = t[7]) : ((m = te(c)), (t[6] = c), (t[7] = m));
  let h;
  t[8] !== o || t[9] !== u
    ? ((h = (e) => {
        let t = u.find((t) => e.includes(t.displayPath));
        t != null && o(t.path);
      }),
      (t[8] = o),
      (t[9] = u),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== a || t[12] !== u
    ? ((g = (e) => {
        let t = en(e.nativeEvent),
          n = u.find((e) => e.displayPath === t);
        n != null && a(n.path);
      }),
      (t[11] = a),
      (t[12] = u),
      (t[13] = g))
    : (g = t[13]);
  let _;
  return (
    t[14] !== r ||
    t[15] !== f ||
    t[16] !== s ||
    t[17] !== u ||
    t[18] !== m ||
    t[19] !== h ||
    t[20] !== g
      ? ((_ = (0, Z.jsx)(`div`, {
          className: `h-full min-h-0 w-full px-1`,
          children: (0, Z.jsx)(Tt, {
            flattenEmptyDirectories: !0,
            cwd: m,
            hostId: r,
            initialExpandedPaths: f,
            onSelectionChange: h,
            onDoubleClick: g,
            paths: u,
            resetKey: s,
          }),
        })),
        (t[14] = r),
        (t[15] = f),
        (t[16] = s),
        (t[17] = u),
        (t[18] = m),
        (t[19] = h),
        (t[20] = g),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function Qt(e) {
  return e.displayPath;
}
function $t(e, t) {
  let n = e.find((e) => !e.endsWith(sn));
  n != null && t(n);
}
function en(e) {
  let t = wt(e);
  return t == null || t.endsWith(sn) ? null : t;
}
async function tn(
  e,
  {
    expandedItems: t,
    hostId: n,
    environmentId: r,
    includeHidden: i,
    refreshKey: a,
    root: o,
  },
) {
  await Promise.all(
    Kt(t).map(async (t) => {
      await e.query
        .fetch(ut, {
          directoryPath: t,
          hostId: n,
          environmentId: r,
          includeHidden: i,
          refreshKey: a,
          workspaceRoot: o,
        })
        .catch(() => void 0);
    }),
  );
}
function nn(e) {
  let t = (0, on.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`div`, {
          className: `px-2 py-2 text-start text-base text-codex-description`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function rn(e) {
  let t = new Set();
  for (let n of e) {
    let e = (n.endsWith(`/`) ? n.slice(0, -1) : n).split(`/`);
    for (let n = 1; n < e.length; n += 1) t.add(e.slice(0, n).join(`/`));
  }
  return Array.from(t);
}
function an(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
var on, X, Z, sn, cn, ln, un, dn, fn;
function pn() {
  return (pn = e(() => {
    ((on = H()),
      N(),
      U(),
      (X = A()),
      g(),
      Ct(),
      st(),
      Dt(),
      we(),
      ft(),
      Jt(),
      ot(),
      v(),
      C(),
      i(),
      k(),
      (Z = M()),
      (sn = `/`),
      (cn = []),
      (ln = 100),
      (un = {
        expandedPaths: cn,
        scrollTop: 0,
        searchQuery: ``,
        selectedPath: null,
      }),
      (dn = l(r, (e) => un)),
      (fn = l(r, (e) => null)));
  }))();
}
function mn(e) {
  let t = (0, hn.c)(5),
    { children: n, isActive: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r
        ? (0, gn.jsx)(`span`, {
            "aria-hidden": !0,
            className: `absolute -end-1.5 -top-1.5 inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-primary-solid px-0.5 text-xs leading-none font-semibold text-primary-solid select-none`,
            children: (0, gn.jsx)(ie, { value: 1 }),
          })
        : null),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, gn.jsxs)(`span`, {
          className: `relative inline-flex`,
          children: [n, i],
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    ((hn = H()), g(), (gn = M()));
  }))();
}
function vn(e) {
  let t = (0, Cn.c)(56),
    { reserveBottomPadding: n } = e,
    i = ne(r),
    a = q(De),
    o = q(ue),
    s = q(Ue),
    c = q(at),
    l = q(Ce),
    d = q(Y),
    f = q(Ye),
    p = q(Pt),
    m = q(et),
    h = q(J),
    g = q(Pe),
    _ = q(be).data,
    v = _?.commonDir ?? null,
    y = _?.root ?? null,
    b = h.id,
    x;
  t[0] === f ? (x = t[1]) : ((x = f.map(xn)), (t[0] = f), (t[1] = x));
  let S;
  t[2] !== m || t[3] !== h.id || t[4] !== v || t[5] !== y || t[6] !== x
    ? ((S = { cwd: m, gitCommonDir: v, gitRoot: y, hostId: b, paths: x }),
      (t[2] = m),
      (t[3] = h.id),
      (t[4] = v),
      (t[5] = y),
      (t[6] = x),
      (t[7] = S))
    : (S = t[7]);
  let { hasLinguistGeneratedAttributes: C, paths: ee } = kt(S),
    w;
  t[8] !== p || t[9] !== ee || t[10] !== C || t[11] !== d
    ? ((w = p && C ? d.filter((e) => !ee.has(e.gitPath)) : d),
      (t[8] = p),
      (t[9] = ee),
      (t[10] = C),
      (t[11] = d),
      (t[12] = w))
    : (w = t[12]);
  let T = w,
    E;
  t[13] === i.value
    ? (E = t[14])
    : ((E = u(i.value)), (t[13] = i.value), (t[14] = E));
  let D = E,
    O = i.value.routeKind === `local-thread` ? i.value.conversationId : null,
    k;
  t[15] === D
    ? (k = t[16])
    : ((k = D ?? F({ entrypoint: `home` })), (t[15] = D), (t[16] = k));
  let A = o !== `last-turn`,
    j;
  t[17] !== O || t[18] !== k || t[19] !== A
    ? ((j = {
        conversationId: k,
        enablePullRequestComments: A,
        localConversationId: O,
      }),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j))
    : (j = t[20]);
  let { commentProps: M } = Ht(j),
    N;
  bb0: {
    let e = M.readonlyComments,
      n = M.modelComments;
    if ((e == null || e.length === 0) && n.length === 0) {
      N = void 0;
      break bb0;
    }
    let r;
    (t[21] !== m || t[22] !== T || t[23] !== n || t[24] !== e
      ? ((r = ht({
          comments: [...n, ...(e ?? [])],
          filePaths: T.map(bn),
          workspaceRoot: m,
        })),
        (t[21] = m),
        (t[22] = T),
        (t[23] = n),
        (t[24] = e),
        (t[25] = r))
      : (r = t[25]),
      (N = r));
  }
  let P = N,
    I = (s?.location.domain === `diff` ? s.location.path : void 0) ?? c,
    te;
  t[26] !== T || t[27] !== I
    ? ((te = T.some((e) => e.path === I) ? I : T[0]?.path),
      (t[26] = T),
      (t[27] = I),
      (t[28] = te))
    : (te = t[28]);
  let L = te,
    R;
  t[29] !== T || t[30] !== a || t[31] !== i
    ? ((R = (e) => {
        T.some((t) => t.path === e) &&
          requestAnimationFrame(() => {
            (je(i, e), !a && ve(i, e));
          });
      }),
      (t[29] = T),
      (t[30] = a),
      (t[31] = i),
      (t[32] = R))
    : (R = t[32]);
  let z = R,
    B;
  t[33] === i ? (B = t[34]) : ((B = (e) => We(i, e)), (t[33] = i), (t[34] = B));
  let V;
  t[35] !== l || t[36] !== B
    ? ((V = (0, Q.jsx)(`div`, {
        className: `min-w-0 flex-1`,
        children: (0, Q.jsx)(jt, {
          inputId: `review-changed-files-search`,
          onQueryChange: B,
          searchQuery: l,
        }),
      })),
      (t[35] = l),
      (t[36] = B),
      (t[37] = V))
    : (V = t[37]);
  let H;
  t[38] === C
    ? (H = t[39])
    : ((H = C ? (0, Q.jsx)(Sn, {}) : null), (t[38] = C), (t[39] = H));
  let U;
  t[40] !== V || t[41] !== H
    ? ((U = (0, Q.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1 px-1 pt-1 pb-px`,
        children: [V, H],
      })),
      (t[40] = V),
      (t[41] = H),
      (t[42] = U))
    : (U = t[42]);
  let W;
  t[43] === T ? (W = t[44]) : ((W = T.map(yn)), (t[43] = T), (t[44] = W));
  let G;
  t[45] !== L ||
  t[46] !== P ||
  t[47] !== m ||
  t[48] !== g ||
  t[49] !== n ||
  t[50] !== z ||
  t[51] !== W
    ? ((G = (0, Q.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, Q.jsx)(Ot, {
          activePath: L,
          allowSelectingActivePath: !0,
          commentCountByPath: P,
          cwd: m,
          hostId: g,
          onSelectPath: z,
          entries: W,
          reserveBottomPadding: n,
        }),
      })),
      (t[45] = L),
      (t[46] = P),
      (t[47] = m),
      (t[48] = g),
      (t[49] = n),
      (t[50] = z),
      (t[51] = W),
      (t[52] = G))
    : (G = t[52]);
  let K;
  return (
    t[53] !== U || t[54] !== G
      ? ((K = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 w-full flex-col px-1 pt-[var(--pane-overlay-header-height,0px)]`,
          children: [U, G],
        })),
        (t[53] = U),
        (t[54] = G),
        (t[55] = K))
      : (K = t[55]),
    K
  );
}
function yn(e) {
  let { path: t, displayPath: n, summary: r, diff: i } = e;
  return {
    path: t,
    displayPath: n,
    additions: r?.additions ?? i?.additions ?? null,
    deletions: r?.deletions ?? i?.deletions ?? null,
  };
}
function bn(e) {
  return e.path;
}
function xn(e) {
  return e.gitPath;
}
function Sn() {
  let e = (0, Cn.c)(20),
    t = ne(a),
    n = x(),
    r = q(Pt),
    [i, o] = (0, wn.useState)(!1),
    s;
  e[0] === n
    ? (s = e[1])
    : ((s = n.formatMessage({
        id: `codex.review.fileTree.filters`,
        defaultMessage: `Filter changed files`,
        description: `Accessible label for the changed-files tree filter menu`,
      })),
      (e[0] = n),
      (e[1] = s));
  let c = r ? `secondary` : `ghost`,
    l;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(Nt, { "aria-hidden": !0, className: `icon-sm` })),
      (e[2] = l))
    : (l = e[2]);
  let u;
  e[3] === r
    ? (u = e[4])
    : ((u = (0, Q.jsx)(mn, { isActive: r, children: l })),
      (e[3] = r),
      (e[4] = u));
  let f;
  e[5] !== r || e[6] !== s || e[7] !== c || e[8] !== u
    ? ((f = (0, Q.jsx)(d, {
        "aria-label": s,
        "aria-pressed": r,
        color: c,
        size: `toolbar`,
        uniform: !0,
        children: u,
      })),
      (e[5] = r),
      (e[6] = s),
      (e[7] = c),
      (e[8] = u),
      (e[9] = f))
    : (f = e[9]);
  let m;
  e[10] === t
    ? (m = e[11])
    : ((m = (e) => {
        (t.set(Pt, e === !0), o(!1));
      }),
      (e[10] = t),
      (e[11] = m));
  let h;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(p, {
        id: `codex.review.fileTree.filterGeneratedFiles`,
        defaultMessage: `Filter generated files`,
        description: `Checkbox that hides files marked linguist-generated from the changed-files tree and review diff list`,
      })),
      (e[12] = h))
    : (h = e[12]);
  let g;
  e[13] !== r || e[14] !== m
    ? ((g = (0, Q.jsx)(O.CheckboxItem, {
        checked: r,
        onCheckedChange: m,
        children: h,
      })),
      (e[13] = r),
      (e[14] = m),
      (e[15] = g))
    : (g = e[15]);
  let _;
  return (
    e[16] !== i || e[17] !== f || e[18] !== g
      ? ((_ = (0, Q.jsx)(R, {
          align: `end`,
          contentWidth: `menu`,
          onOpenChange: o,
          open: i,
          triggerButton: f,
          children: g,
        })),
        (e[16] = i),
        (e[17] = f),
        (e[18] = g),
        (e[19] = _))
      : (_ = e[19]),
    _
  );
}
var Cn, wn, Q;
function Tn() {
  return (Tn = e(() => {
    ((Cn = H()),
      N(),
      (wn = A()),
      g(),
      b(),
      z(),
      Gt(),
      W(),
      Dt(),
      Mt(),
      gt(),
      s(),
      v(),
      fe(),
      tt(),
      Et(),
      Fe(),
      _n(),
      At(),
      me(),
      ze(),
      Ft(),
      le(),
      se(),
      (Q = M()));
  }))();
}
function En(e) {
  let t = ne(r),
    n = q(Ne),
    i = q(oe),
    a = q(Ze),
    o = q(Qe),
    s = q(it),
    c = (0, kn.useRef)(null),
    l = B(),
    u = n && (e.type === `changed-files` || e.roots.length > 0),
    d = (0, kn.useCallback)(
      (e) => {
        let t =
            (c.current?.parentElement?.getBoundingClientRect().width ??
              window.innerWidth) / l,
          n = Math.max(jn, t * An);
        return Math.min(Math.max(e, jn), n);
      },
      [l],
    ),
    f = d(a),
    p = e.type === `changed-files` && o && f > s,
    m = G(f);
  !n && m.get() !== f && m.set(f);
  let {
      isMounted: h,
      opacity: g,
      animatedSize: _,
    } = Se({ animation: i, size: m, isVisible: u }),
    v = (0, kn.useCallback)(
      (e) => {
        if (e < nt(jn)) {
          Me(t, !1);
          return;
        }
        let n = d(e);
        (m.set(n), t.set(Ze, n));
      },
      [m, d, t],
    );
  return !h && !u
    ? null
    : (0, $.jsxs)(S.div, {
        ref: c,
        style: { maxWidth: `${An * 100}%`, opacity: g, width: _ },
        className: `relative flex h-full shrink-0 border-l border-default`,
        children: [
          (0, $.jsx)(Ee, {
            edge: `left`,
            defaultSize: f,
            getCurrentSize: () => m.get(),
            setSize: v,
          }),
          e.type === `changed-files`
            ? (0, $.jsx)(vn, { reserveBottomPadding: p })
            : e.roots.length === 0
              ? null
              : (0, $.jsx)(Dn, {
                  activeFilePath: e.activeFilePath ?? null,
                  autoFocusSearch: e.autoFocusSearch,
                  hostId: e.hostId,
                  environmentId: e.environmentId,
                  onSelectFile: e.onSelectFile,
                  roots: e.roots,
                }),
        ],
      });
}
function Dn(e) {
  let t = (0, On.c)(22),
    {
      activeFilePath: n,
      autoFocusSearch: r,
      hostId: i,
      environmentId: a,
      onSelectFile: o,
      roots: s,
    } = e,
    c = x(),
    l;
  t[0] !== n || t[1] !== s
    ? ((l = n == null ? null : Xe({ filePath: n, roots: s })),
      (t[0] = n),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    [p, m] = (0, kn.useState)(n),
    [h, g] = (0, kn.useState)(u ?? s[0]);
  if (p !== n) {
    m(n);
    let e = n != null && h != null && Ve({ filePath: n, root: h }) != null;
    u != null && !e && g(u);
  }
  let _;
  t[3] !== u || t[4] !== s || t[5] !== h
    ? ((_ = h != null && s.includes(h) ? h : (u ?? s[0])),
      (t[3] = u),
      (t[4] = s),
      (t[5] = h),
      (t[6] = _))
    : (_ = t[6]);
  let v = _;
  if (v == null) return null;
  let y;
  t[7] !== c || t[8] !== s || t[9] !== v
    ? ((y =
        s.length > 1
          ? (0, $.jsx)(`div`, {
              className: `flex shrink-0 border-b border-default px-2 py-1`,
              children: (0, $.jsx)(R, {
                contentWidth: `menuBounded`,
                triggerButton: (0, $.jsxs)(d, {
                  "aria-label": c.formatMessage({
                    id: `review.fileSource.browser.chooseFileTreeRoot`,
                    defaultMessage: `Choose file tree root`,
                    description: `Accessible label for the dropdown that selects the workspace root shown in the file tree`,
                  }),
                  className: `w-full`,
                  color: `outline`,
                  "data-tab-preview-pin-exempt": !0,
                  size: `toolbar`,
                  children: [
                    (0, $.jsx)(I, {
                      "aria-hidden": !0,
                      className: `icon-xs shrink-0`,
                    }),
                    (0, $.jsx)(`span`, {
                      className: `truncate`,
                      children: re(v),
                    }),
                  ],
                }),
                children: s.map((e) =>
                  (0, $.jsx)(
                    O.Item,
                    {
                      LeftIcon: I,
                      rightIconAsset: e === v ? f : void 0,
                      tooltipText: e,
                      onSelect: () => {
                        g(e);
                      },
                      children: re(e),
                    },
                    e,
                  ),
                ),
              }),
            })
          : null),
      (t[7] = c),
      (t[8] = s),
      (t[9] = v),
      (t[10] = y))
    : (y = t[10]);
  let b = `${i}:${a ?? ``}:${v}`,
    S;
  t[11] !== n ||
  t[12] !== r ||
  t[13] !== a ||
  t[14] !== i ||
  t[15] !== o ||
  t[16] !== v ||
  t[17] !== b
    ? ((S = (0, $.jsx)(
        Yt,
        {
          activeFilePath: n,
          autoFocusSearch: r,
          hostId: i,
          environmentId: a,
          includeHidden: !0,
          onSelectFile: o,
          root: v,
        },
        b,
      )),
      (t[11] = n),
      (t[12] = r),
      (t[13] = a),
      (t[14] = i),
      (t[15] = o),
      (t[16] = v),
      (t[17] = b),
      (t[18] = S))
    : (S = t[18]);
  let C;
  return (
    t[19] !== y || t[20] !== S
      ? ((C = (0, $.jsxs)(`div`, {
          className: `flex min-h-0 min-w-0 flex-1 flex-col`,
          children: [y, S],
        })),
        (t[19] = y),
        (t[20] = S),
        (t[21] = C))
      : (C = t[21]),
    C
  );
}
var On, kn, $, An, jn;
function Mn() {
  return (Mn = e(() => {
    ((On = H()),
      m(),
      ae(),
      E(),
      N(),
      (kn = A()),
      g(),
      xe(),
      rt(),
      Oe(),
      pe(),
      He(),
      j(),
      b(),
      z(),
      pn(),
      ot(),
      D(),
      v(),
      Be(),
      i(),
      Tn(),
      Ie(),
      ($ = M()),
      (An = 0.6),
      (jn = 200));
  }))();
}
export { Gt as a, _n as i, Mn as n, Ht as o, mn as r, En as t };
//# sourceMappingURL=review-file-tree-side-pane-100fc055ce62.js.map
