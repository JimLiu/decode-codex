import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  D$ as n,
  FF as r,
  G7t as i,
  NPt as a,
  P$ as o,
  PF as s,
  ZA as c,
  _7t as l,
  b7t as u,
  cfn as d,
  eln as f,
  f7t as p,
  g7t as m,
  lj as h,
  m7t as ee,
  m9t as g,
  sfn as _,
  v8t as v,
  vYt as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  $In as x,
  CA as te,
  Cin as S,
  GIn as ne,
  HIn as re,
  Jx as C,
  QN as w,
  Rgn as T,
  Vgn as E,
  XF as D,
  YF as O,
  Yx as k,
  ZN as A,
  Zin as j,
  _Ln as M,
  __t as ie,
  aQt as N,
  art as ae,
  bHt as oe,
  ban as se,
  f_t as P,
  gan as F,
  h_t as ce,
  jFn as le,
  jin as ue,
  kFn as I,
  kLn as de,
  qx as L,
  ran as R,
  rrt as z,
  vLn as fe,
  v_t as B,
  wA as pe,
  win as me,
  xHt as V,
  y_t as he,
  zQt as H,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ac as U,
  Ef as W,
  Nb as G,
  Oc as ge,
  Oh as _e,
  Om as ve,
  Ot as ye,
  jb as be,
  kh as K,
  km as xe,
  wf as Se,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as Ce,
  c as we,
  i as Te,
  o as Ee,
  s as q,
} from "./local-conversation-thread-f2e68fdfadf8.js";
import { i as De, r as J } from "./composer-policy-e1f904d54ae6.js";
import {
  a as Oe,
  c as Y,
  o as X,
  s as ke,
} from "./unavailable-local-conversation-page-6d305fd919bc.js";
import {
  n as Ae,
  t as Z,
} from "./use-resume-conversation-if-needed-557460b8cd01.js";
import { n as Q, t as je } from "./layout-be286b93b489.js";
import {
  a as Me,
  i as Ne,
  n as Pe,
  o as Fe,
  r as Ie,
  t as Le,
} from "./outgoing-chat-checkpoint-a83a053e5266.js";
function Re(e, n, r) {
  let i = e.get(C, n),
    a = i.getSession(e);
  if (
    !(
      a == null ||
      a.clientThreadId !== e.value.clientThreadId ||
      e.get(i.draftRestoring$) ||
      e.get(k, n) != null ||
      e.get(le, {
        clientThreadId: a.clientThreadId,
        conversationId: a.conversationId,
        hostId: a.hostId,
      }) != null
    )
  ) {
    if (Me(e)) {
      Be(e, r);
      return;
    }
    e.set(k, n, {
      clientThreadId: v(),
      sourceSession: a,
      navigationKey: e.get(t)?.key ?? null,
    });
  }
}
function ze(e, n, r, i) {
  let a = e.get(C, r),
    o = a.getSession(e);
  if (
    e.get(k, r) !== i ||
    o == null ||
    o.accountKey !== i.sourceSession.accountKey ||
    o.clientThreadId !== i.sourceSession.clientThreadId ||
    o.clientThreadId !== e.value.clientThreadId ||
    o.conversationId == null ||
    n.value.clientThreadId !== i.clientThreadId ||
    (e.get(t)?.key ?? null) !== i.navigationKey
  )
    return !1;
  let s = o.conversationId,
    c = !1;
  return (
    g(n, () => {
      Ne(e, n, (t) => {
        Pe(e, s, t);
      }) && (O(n, a), n.set(k, r, null), (c = !0));
    }),
    c
  );
}
function Be(e, t) {
  let n = e.value.persistentWorkspace?.session,
    r = ie(e, t);
  if (n == null || r == null) return;
  let a = i(e, re, n.clientThreadId);
  if (a == null || a.get(N).some((e) => e.id === r.id)) return;
  let o = { ...r, modelContextUpdateId: crypto.randomUUID() };
  g(e, () => {
    (he(e, r.id, o, r), ce(a, o));
  });
}
function Ve() {
  return (Ve = e(() => {
    (p(), y(), H(), P(), I(), B(), a(), x(), Fe(), D(), Ie(), Le(), L());
  }))();
}
function He(e) {
  let r = (0, We.c)(37),
    { workspaceKey: i, mcpAppId: a } = e,
    o = ee(n),
    s = m(C, i),
    c = b(s.currentSession$),
    d = l(k, i),
    f = b(t),
    p = o.value.persistentWorkspace,
    h =
      d != null &&
      p != null &&
      o.value.clientThreadId === d.sourceSession.clientThreadId &&
      c?.clientThreadId === d.sourceSession.clientThreadId &&
      c.accountKey === d.sourceSession.accountKey &&
      (f?.key ?? null) === d.navigationKey,
    { pathname: g, hostId: _, resourceId: v } = i,
    y,
    x;
  if (
    (r[0] !== h ||
    r[1] !== _ ||
    r[2] !== g ||
    r[3] !== d ||
    r[4] !== v ||
    r[5] !== o
      ? ((y = () => {
          let e = { pathname: g, hostId: _, resourceId: v },
            t = () => {
              o.get(k, e) === d && o.set(k, e, null);
            };
          return (h || t(), t);
        }),
        (x = [h, _, g, d, v, o]),
        (r[0] = h),
        (r[1] = _),
        (r[2] = g),
        (r[3] = d),
        (r[4] = v),
        (r[5] = o),
        (r[6] = y),
        (r[7] = x))
      : ((y = r[6]), (x = r[7])),
    (0, Ge.useLayoutEffect)(y, x),
    !h)
  )
    return null;
  let te = d.clientThreadId,
    S;
  r[8] !== d.clientThreadId || r[9] !== d.sourceSession
    ? ((S = {
        ...d.sourceSession,
        clientThreadId: d.clientThreadId,
        conversationId: null,
        chatTabVisible: !0,
      }),
      (r[8] = d.clientThreadId),
      (r[9] = d.sourceSession),
      (r[10] = S))
    : (S = r[10]);
  let w;
  r[11] !== p || r[12] !== S
    ? ((w = { ...p, session: S }), (r[11] = p), (r[12] = S), (r[13] = w))
    : (w = r[13]);
  let T;
  r[14] !== o.value.pathname ||
  r[15] !== o.value.routeTemplate ||
  r[16] !== o.value.search ||
  r[17] !== w
    ? ((T = {
        pathname: o.value.pathname,
        search: o.value.search,
        routeTemplate: o.value.routeTemplate,
        routeKind: `other`,
        persistentWorkspace: w,
      }),
      (r[14] = o.value.pathname),
      (r[15] = o.value.routeTemplate),
      (r[16] = o.value.search),
      (r[17] = w),
      (r[18] = T))
    : (T = r[18]);
  let E;
  r[19] === d.clientThreadId
    ? (E = r[20])
    : ((E = ne(null, `main`, null, d.clientThreadId)),
      (r[19] = d.clientThreadId),
      (r[20] = E));
  let D;
  r[21] !== d || r[22] !== o || r[23] !== i
    ? ((D = (e) => ze(o, e, i, d)),
      (r[21] = d),
      (r[22] = o),
      (r[23] = i),
      (r[24] = D))
    : (D = r[24]);
  let O;
  r[25] !== a || r[26] !== d || r[27] !== D || r[28] !== i
    ? ((O = (0, Ke.jsx)(Ue, {
        workspaceKey: i,
        pending: d,
        mcpAppId: a,
        onPrepare: D,
      })),
      (r[25] = a),
      (r[26] = d),
      (r[27] = D),
      (r[28] = i),
      (r[29] = O))
    : (O = r[29]);
  let j;
  r[30] !== E || r[31] !== O
    ? ((j = (0, Ke.jsx)(u, { scope: re, value: E, children: O })),
      (r[30] = E),
      (r[31] = O),
      (r[32] = j))
    : (j = r[32]);
  let M;
  return (
    r[33] !== d.clientThreadId || r[34] !== j || r[35] !== T
      ? ((M = (0, Ke.jsx)(A, { route: T, children: j }, te)),
        (r[33] = d.clientThreadId),
        (r[34] = j),
        (r[35] = T),
        (r[36] = M))
      : (M = r[36]),
    M
  );
}
function Ue(e) {
  let r = (0, We.c)(7),
    { workspaceKey: i, pending: a, mcpAppId: o, onPrepare: s } = e,
    c = ee(n),
    l,
    u;
  return (
    r[0] !== o || r[1] !== s || r[2] !== a || r[3] !== c || r[4] !== i
      ? ((l = () => {
          if (!s(c)) {
            c.get(k, i) === a && c.set(k, i, null);
            return;
          }
          (Be(c, o),
            requestAnimationFrame(() => {
              c.get(c.get(C, i).session$).clientThreadId === a.clientThreadId &&
                (c.get(t)?.key ?? null) === a.navigationKey &&
                j(a.clientThreadId);
            }));
        }),
        (u = [o, s, a, c, i]),
        (r[0] = o),
        (r[1] = s),
        (r[2] = a),
        (r[3] = c),
        (r[4] = i),
        (r[5] = l),
        (r[6] = u))
      : ((l = r[5]), (u = r[6])),
    (0, Ge.useLayoutEffect)(l, u),
    null
  );
}
var We, Ge, Ke;
function qe() {
  return (qe = e(() => {
    ((We = _()),
      p(),
      (Ge = d()),
      R(),
      a(),
      x(),
      o(),
      w(),
      Ve(),
      L(),
      (Ke = f()));
  }))();
}
function Je(e) {
  let t = (0, Xe.c)(12),
    r = ee(n),
    i;
  t[0] !== e.session.workspaceId ||
  t[1] !== e.view.hostId ||
  t[2] !== r.value.pathname
    ? ((i = {
        pathname: r.value.pathname,
        hostId: e.view.hostId,
        resourceId: e.session.workspaceId,
      }),
      (t[0] = e.session.workspaceId),
      (t[1] = e.view.hostId),
      (t[2] = r.value.pathname),
      (t[3] = i))
    : (i = t[3]);
  let a = m(C, i),
    o;
  t[4] === a
    ? (o = t[5])
    : ((o = (0, $.jsx)(te, { workspace: a })), (t[4] = a), (t[5] = o));
  let s;
  t[6] !== e || t[7] !== a
    ? ((s = (0, $.jsx)(Ye, { ...e, workspace: a })),
      (t[6] = e),
      (t[7] = a),
      (t[8] = s))
    : (s = t[8]);
  let c;
  return (
    t[9] !== o || t[10] !== s
      ? ((c = (0, $.jsxs)($.Fragment, { children: [o, s] })),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function Ye(e) {
  let t = (0, Xe.c)(87),
    {
      view: i,
      mcpAppId: a,
      deepLink: o,
      session: s,
      prepareLocalSubmit: c,
      showFloatingChat: d,
      workspace: f,
    } = e,
    p = d === void 0 || d,
    m = ee(n),
    { hostId: g } = i,
    _;
  t[0] !== g || t[1] !== m.value.pathname || t[2] !== s.workspaceId
    ? ((_ = {
        pathname: m.value.pathname,
        hostId: g,
        resourceId: s.workspaceId,
      }),
      (t[0] = g),
      (t[1] = m.value.pathname),
      (t[2] = s.workspaceId),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    y = b(f.draftRestoring$),
    x = l(k, v),
    te = b(fe),
    S = b(me),
    C = b(r),
    w = b(de) && C,
    E = b(ue),
    D = w ? E : !te || !S,
    O = b(se.activeTab$),
    A;
  t[4] === i ? (A = t[5]) : ((A = T(i)), (t[4] = i), (t[5] = A));
  let j = l(De, A),
    M;
  t[6] !== O?.tabId || t[7] !== S || t[8] !== j || t[9] !== D || t[10] !== p
    ? ((M =
        !j &&
        S &&
        p &&
        we({ activeTabId: O?.tabId ?? null, isChatPaneHidden: !D })),
      (t[6] = O?.tabId),
      (t[7] = S),
      (t[8] = j),
      (t[9] = D),
      (t[10] = p),
      (t[11] = M))
    : (M = t[11]);
  let ie = M,
    N;
  t[12] !== s.clientThreadId || t[13] !== s.conversationId || t[14] !== s.hostId
    ? ((N = {
        clientThreadId: s.clientThreadId,
        conversationId: s.conversationId,
        hostId: s.hostId,
      }),
      (t[12] = s.clientThreadId),
      (t[13] = s.conversationId),
      (t[14] = s.hostId),
      (t[15] = N))
    : (N = t[15]);
  let P = l(le, N),
    F = P == null ? s.conversationId : null,
    ce = l(ve, s.conversationId),
    {
      isResuming: I,
      hasResumeFailed: L,
      isUnavailable: R,
      isWriterConflict: z,
      retryResume: B,
    } = Ae(F),
    pe = l(h, F),
    V;
  t[16] !== F || t[17] !== s.clientThreadId
    ? ((V = ne(F, `main`, null, s.clientThreadId)),
      (t[16] = F),
      (t[17] = s.clientThreadId),
      (t[18] = V))
    : (V = t[18]);
  let he = V,
    H;
  t[19] !== L ||
  t[20] !== I ||
  t[21] !== R ||
  t[22] !== z ||
  t[23] !== B ||
  t[24] !== s.conversationId
    ? ((H = s.conversationId == null ? (0, $.jsx)(_e, {}) : void 0),
      L || R
        ? (H = (0, $.jsx)(Ce, { onRetry: B }))
        : z && (H = (0, $.jsx)(Ee, { isResuming: I, onRetry: B })),
      (t[19] = L),
      (t[20] = I),
      (t[21] = R),
      (t[22] = z),
      (t[23] = B),
      (t[24] = s.conversationId),
      (t[25] = H))
    : (H = t[25]);
  let U;
  t[26] !== H ||
  t[27] !== L ||
  t[28] !== pe ||
  t[29] !== y ||
  t[30] !== I ||
  t[31] !== R ||
  t[32] !== z ||
  t[33] !== P ||
  t[34] !== x ||
  t[35] !== c ||
  t[36] !== m ||
  t[37] !== s ||
  t[38] !== f
    ? ((U = (e) =>
        (0, $.jsx)(Se, {
          children: (0, $.jsx)(ge, {
            ...ye(e),
            aboveComposerContentLayout: `header`,
            aboveComposerContent: H,
            composerLayoutMode: e == null ? `multiline` : `auto-single-line`,
            composerModeAvailability: be,
            defaultCwd: `~`,
            selectedProject: null,
            showUtilityBar: !1,
            isResponseInProgress: pe ?? !1,
            isThreadHistoryLoading: I || y || P != null || x != null,
            submitDisabled: L || R || z,
            newConversationNavigation: `stay`,
            prepareLocalSubmit: c,
            onLocalConversationCreated: (e) => f.promote(m, s, e),
            onLocalSubmitStart: e?.onSubmitStart,
            onPendingThreadCreated: e?.onSubmitStart,
          }),
        })),
      (t[26] = H),
      (t[27] = L),
      (t[28] = pe),
      (t[29] = y),
      (t[30] = I),
      (t[31] = R),
      (t[32] = z),
      (t[33] = P),
      (t[34] = x),
      (t[35] = c),
      (t[36] = m),
      (t[37] = s),
      (t[38] = f),
      (t[39] = U))
    : (U = t[39]);
  let W = U,
    G;
  t[40] !== H || t[41] !== j
    ? ((G = j && (0, $.jsx)(oe.PageBanner, { children: H })),
      (t[40] = H),
      (t[41] = j),
      (t[42] = G))
    : (G = t[42]);
  let K;
  t[43] !== v || t[44] !== a
    ? ((K = (0, $.jsx)(He, { workspaceKey: v, mcpAppId: a })),
      (t[43] = v),
      (t[44] = a),
      (t[45] = K))
    : (K = t[45]);
  let xe = y || x != null || P != null,
    q;
  t[46] !== v || t[47] !== a || t[48] !== m
    ? ((q = () => Re(m, v, a)),
      (t[46] = v),
      (t[47] = a),
      (t[48] = m),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] === m
    ? (J = t[51])
    : ((J = (e) => {
        if (e == null) return;
        let t = m.get(se.activeTab$);
        t != null && ae(m, { kind: `content`, tab: t }, { mode: `full` });
      }),
      (t[50] = m),
      (t[51] = J));
  let Y;
  t[52] !== F || t[53] !== xe || t[54] !== q || t[55] !== J || t[56] !== ce
    ? ((Y = (0, $.jsx)(oe.HeaderToolbar, {
        inset: `tab-strip`,
        children: (0, $.jsx)(ke, {
          conversationId: F,
          title: ce,
          newChatDisabled: xe,
          onNewChat: q,
          onSelectChat: J,
        }),
      })),
      (t[52] = F),
      (t[53] = xe),
      (t[54] = q),
      (t[55] = J),
      (t[56] = ce),
      (t[57] = Y))
    : (Y = t[57]);
  let X;
  t[58] !== w || t[59] !== j || t[60] !== W || t[61] !== D
    ? ((X =
        (w || D) &&
        (0, $.jsx)(Te, {
          allowMissingConversation: !0,
          footerContent: D && !j ? W() : void 0,
          hideWhenCoveredByRightPanel: !w,
          isTranscriptVisible: D,
          shouldResume: !1,
          showComposer: !1,
          showSummaryPanel: !1,
        })),
      (t[58] = w),
      (t[59] = j),
      (t[60] = W),
      (t[61] = D),
      (t[62] = X))
    : (X = t[62]);
  let Z;
  t[63] !== F ||
  t[64] !== y ||
  t[65] !== v ||
  t[66] !== a ||
  t[67] !== P ||
  t[68] !== x ||
  t[69] !== W ||
  t[70] !== m ||
  t[71] !== ie
    ? ((Z =
        ie &&
        (0, $.jsx)(Oe, {
          conversationId: F,
          pendingClientThreadId: P,
          newChatDisabled: y || x != null || P != null,
          onNewChat: () => Re(m, v, a),
          children: W,
        })),
      (t[63] = F),
      (t[64] = y),
      (t[65] = v),
      (t[66] = a),
      (t[67] = P),
      (t[68] = x),
      (t[69] = W),
      (t[70] = m),
      (t[71] = ie),
      (t[72] = Z))
    : (Z = t[72]);
  let Q;
  t[73] !== o ||
  t[74] !== a ||
  t[75] !== s ||
  t[76] !== Y ||
  t[77] !== X ||
  t[78] !== Z ||
  t[79] !== i ||
  t[80] !== f
    ? ((Q = (0, $.jsxs)(je, {
        view: i,
        mcpAppId: a,
        deepLink: o,
        workspace: f,
        session: s,
        mainToolbar: Y,
        children: [X, Z],
      })),
      (t[73] = o),
      (t[74] = a),
      (t[75] = s),
      (t[76] = Y),
      (t[77] = X),
      (t[78] = Z),
      (t[79] = i),
      (t[80] = f),
      (t[81] = Q))
    : (Q = t[81]);
  let Me;
  return (
    t[82] !== he || t[83] !== Q || t[84] !== G || t[85] !== K
      ? ((Me = (0, $.jsxs)(u, { scope: re, value: he, children: [G, K, Q] })),
        (t[82] = he),
        (t[83] = Q),
        (t[84] = G),
        (t[85] = K),
        (t[86] = Me))
      : (Me = t[86]),
    Me
  );
}
var Xe, $;
function Ze() {
  return (Ze = e(() => {
    ((Xe = _()),
      p(),
      y(),
      c(),
      V(),
      M(),
      F(),
      U(),
      W(),
      G(),
      Y(),
      X(),
      xe(),
      q(),
      I(),
      Z(),
      x(),
      o(),
      z(),
      s(),
      pe(),
      K(),
      S(),
      E(),
      J(),
      Ve(),
      qe(),
      Q(),
      L(),
      ($ = f()));
  }))();
}
Ze();
export { Je as McpWorkspace };
//# sourceMappingURL=view-8a570c5b83b6.js.map
