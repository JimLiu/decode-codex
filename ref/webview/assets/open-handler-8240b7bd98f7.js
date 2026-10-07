import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  C$ as n,
  D$ as r,
  Dqt as i,
  F$ as a,
  GJt as o,
  HE as s,
  HMt as c,
  Iyt as l,
  KJt as u,
  NPt as d,
  Nin as f,
  O5t as p,
  Oin as m,
  P$ as h,
  UPt as g,
  UTt as _,
  Uyt as v,
  VE as y,
  Vj as ee,
  WMt as b,
  X5t as x,
  Y5t as S,
  YPt as te,
  ZA as ne,
  ZTt as re,
  _7t as ie,
  b$ as C,
  cEt as ae,
  cdn as w,
  cfn as T,
  eln as oe,
  f7t as se,
  hbt as ce,
  ikt as le,
  k$ as ue,
  kqt as de,
  ldn as fe,
  m7t as pe,
  mkt as E,
  nbt as D,
  ndn as O,
  rdn as k,
  sfn as A,
  t4t as j,
  tbt as me,
  tdn as M,
  vYt as N,
  vbt as P,
  w$ as F,
  y$ as I,
  y7t as L,
} from "./app-shared-122c56612a72.js";
import {
  A7 as he,
  ALn as ge,
  BUt as _e,
  Ban as R,
  Bin as z,
  DUt as ve,
  ELn as ye,
  F7 as B,
  FUt as V,
  Fft as H,
  GPn as be,
  Ggn as xe,
  Gin as U,
  HPn as Se,
  HUt as W,
  Hin as Ce,
  I7 as we,
  IUt as Te,
  Ift as Ee,
  KL as De,
  KPn as Oe,
  LUt as ke,
  Lft as G,
  MUt as K,
  Mvn as Ae,
  NLn as q,
  NUt as je,
  Nvn as Me,
  OA as Ne,
  OLn as Pe,
  OUt as Fe,
  R7 as Ie,
  RUt as Le,
  UPn as Re,
  Uin as ze,
  VUt as Be,
  Van as Ve,
  WUt as He,
  Win as Ue,
  _Ln as We,
  _Ut as J,
  a_ as Ge,
  aon as Ke,
  art as qe,
  ban as Y,
  drt as Je,
  e5 as Ye,
  e_n as Xe,
  gUt as X,
  gan as Ze,
  i5 as Qe,
  iFn as $e,
  jtt as et,
  k7 as tt,
  kLn as nt,
  ktt as rt,
  lFn as it,
  lLn as at,
  lrt as Z,
  mon as ot,
  o5 as st,
  o_ as ct,
  pan as lt,
  prt as ut,
  qL as dt,
  r5 as ft,
  rrt as pt,
  sLn as mt,
  s_ as ht,
  urt as gt,
  vLn as _t,
  vUt as vt,
  wLn as yt,
  wUt as bt,
  xUt as xt,
  yUt as St,
  z7 as Ct,
  zUt as wt,
  zft as Tt,
} from "./app-initial-69cd8dbddec5.js";
import { ag as Et, ng as Dt } from "./app-primary-1a9a7a89414a.js";
import { n as Ot, t as kt } from "./panel-visibility-ba347a4f2711.js";
function At(e, n) {
  let { pathname: r, routeKind: i } = e.value;
  if (
    i !== `other` ||
    n.open !== !0 ||
    n.active === !1 ||
    n.url == null ||
    n.source !== `manual` ||
    n.conversationId != null ||
    n.browserTabId != null ||
    (n.initiator !== `sites_library` && n.initiator !== `mcp_app_resource`) ||
    !e.get(st) ||
    e.get(le) == null ||
    x(`/spaces/new`, r) != null ||
    x(`/library/share/*`, r) != null ||
    ![
      `/space`,
      `/space/files`,
      `/space/d/:directoryId`,
      `/space/files/d/:directoryId`,
      `/space/sites/*`,
      `/spaces/:spaceId`,
      `/library/*`,
      `/sites`,
      `/sites/:projectId`,
    ].some((e) => x(e, r) != null)
  )
    return !1;
  let a = Ye(n.url);
  if (a == null) return !1;
  let o = e.get(t);
  return (
    O.dispatchHostMessage({
      type: `navigate-to-route`,
      path: a,
      state: {
        ...o?.state,
        spaceBrowserOpen: {
          initiator: n.initiator,
          source: n.source,
          returnLocation: o ?? void 0,
        },
      },
    }),
    !0
  );
}
function jt() {
  return (jt = e(() => {
    (S(), E(), M(), d(), Qe(), ft());
  }))();
}
function Mt(e, t, n = !1) {
  for (let r of G(e))
    if (r.browserTabId === t) {
      let { controller: t, tab: i } = r;
      (n && t.updateTab(e, i.tabId, { onClose: void 0 }),
        t.closeTab(e, i.tabId, { recordCloseUndo: !n }));
    }
}
function Nt() {
  let e = (0, Ut.c)(88),
    n = pe(o),
    s = pe(r),
    c;
  e[0] === s ? (c = e[1]) : ((c = I(s)), (e[0] = s), (e[1] = c));
  let u = c,
    d = L(re),
    m = ue(s.value),
    h = (0, Q.useContext)(me),
    g = L(ot) || (h && m != null && De(m)),
    _ = L(a),
    v;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { name: `browser.in-app` }), (e[2] = v))
    : (v = e[2]);
  let x = ie(y, v),
    S = x.isCapable && !_,
    ne;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = []), (e[3] = ne))
    : (ne = e[3]);
  let w = (0, Q.useRef)(ne),
    T = b(`88729972`),
    oe = L(lt.activeTab$),
    se = L(Y.activeTab$),
    le = L(mt),
    de = L(ye) != null,
    E = L(Se),
    D = L(be),
    A = L(Oe),
    j = (0, Q.useSyncExternalStore)(He, je, je),
    M;
  e[4] !== oe ||
  e[5] !== se ||
  e[6] !== A ||
  e[7] !== le ||
  e[8] !== E ||
  e[9] !== D ||
  e[10] !== de ||
  e[11] !== u
    ? ((M =
        u == null
          ? !1
          : de ||
            (D && A) ||
            (Dt(le, { bottom: oe, right: se }, { bottom: E, right: D && A }) ??
              Ce(le, { bottom: E, right: D && A })) != null),
      (e[4] = oe),
      (e[5] = se),
      (e[6] = A),
      (e[7] = le),
      (e[8] = E),
      (e[9] = D),
      (e[10] = de),
      (e[11] = u),
      (e[12] = M))
    : (M = e[12]);
  let N = M,
    P;
  e[13] === s
    ? (P = e[14])
    : ((P = function () {
        s.get(te).danger(
          (0, Wt.jsx)(f, {
            id: `browser.open.unavailable`,
            defaultMessage: `In-app browser is unavailable`,
            description: `Toast shown when a link from Settings or the operating system cannot open because the in-app browser is unavailable`,
          }),
          { errorAnalytics: { toastId: `browser.open.unavailable` } },
        );
      }),
      (e[13] = s),
      (e[14] = P));
  let F = P,
    R;
  e[15] === s
    ? (R = e[16])
    : ((R = function (e) {
        let {
            active: t,
            adoptionLease: n,
            adoptedWebContentsId: r,
            browserHostDisplayName: i,
            browserConversationId: a,
            browserTabId: o,
            cwd: c,
            hostId: l,
            initialUrl: u,
            insertToRightOfTabId: d,
            initiator: f,
            presentationIntent: p,
            revealPanel: m,
            source: h,
          } = e,
          g = t === void 0 || t,
          _ = m !== void 0 && m,
          v = a ?? I(s);
        if (v == null) return;
        let y = Z(o),
          ee = `right`;
        if (
          (d != null && (ee = Ee(s, d)?.target ?? `right`),
          _e(v, y, {
            adoptionLease: n,
            adoptedWebContentsId: r,
            initialUrl: u,
            initiator: f,
            source: h,
          }),
          n != null &&
            r != null &&
            fe.info(`IAB_ADOPTION renderer queued adopted tab open`, {
              safe: {
                active: g,
                adoptedWebContentsId: r,
                browserTabId: y,
                conversationId: v,
                hasInitialUrl: u != null,
              },
              sensitive: {},
            }),
          !Je(s, {
            revealAndFocus: g,
            browserConversationId: v,
            browserHostDisplayName: i,
            browserTabId: y,
            cwd: c,
            deferPresentation: g && p === `full-width` && !s.get(Oe),
            openerTabId: d,
            target: ee,
          }))
        ) {
          (xt(v, y),
            O.dispatchMessage(`browser-sidebar-command`, {
              browserTabId: y,
              conversationId: v,
              command: { type: `close-tab` },
            }));
          return;
        }
        (g ? Lt(s, p, y) : _ && ee === `right` && It(s, y),
          u != null &&
            (n == null || r == null) &&
            Ht({
              browserTabId: y,
              conversationId: v,
              hostId: l ?? s.get(Xe),
              initialUrl: u,
              initiator: f,
              source: h,
            }));
      }),
      (e[15] = s),
      (e[16] = R));
  let z = R,
    B;
  e[17] !== n || e[18] !== z || e[19] !== s
    ? ((B = function (e) {
        let { message: r, settingsBackRoute: i, workspaceOwnerId: a } = e;
        if (a != null && a !== s.value.clientThreadId) return null;
        if (s.value.persistentWorkspace?.key === `/settings`)
          return (
            z({
              active: r.active,
              browserTabId: r.browserTabId,
              hostId: r.hostId,
              initialUrl: r.url,
              initiator: r.initiator,
              presentationIntent: r.presentationIntent,
              revealPanel: r.active === !1,
              source: r.source,
            }),
            null
          );
        let o = Ge(i);
        if (o != null) {
          let e = C(n, o.conversationId);
          return (
            W(e, {
              active: r.active,
              browserTabId: Z(r.browserTabId),
              initialUrl: r.url,
              initiator: r.initiator,
              mode: `open`,
              presentationIntent: r.presentationIntent,
              source: r.source,
            }),
            { type: `navigate-to-route`, path: o.path }
          );
        }
        W($, {
          active: r.active,
          browserTabId: Z(r.browserTabId),
          initialUrl: r.url,
          initiator: r.initiator,
          openInProjectlessHome: !0,
          presentationIntent: r.presentationIntent,
          source: r.source,
        });
        let c = s.get(t),
          l = c?.pathname === `/`,
          u = l ? c.state : null;
        return !l || s.get(re) != null || u?.project != null
          ? {
              type: `navigate-to-route`,
              path: `/`,
              replace: l,
              state: { ...u, project: null },
            }
          : null;
      }),
      (e[17] = n),
      (e[18] = z),
      (e[19] = s),
      (e[20] = B))
    : (B = e[20]);
  let V = B,
    H;
  e[21] !== n ||
  e[22] !== x.isCapable ||
  e[23] !== x.isError ||
  e[24] !== V ||
  e[25] !== s ||
  e[26] !== F
    ? ((H = (e) => {
        if (x.isError || !x.isCapable) {
          F();
          return;
        }
        if (
          s.value.persistentWorkspace?.key !== `/settings` &&
          n.get(et).size > 0
        ) {
          s.get(te).warning(
            (0, Wt.jsx)(f, {
              id: `browser.open.settingsUnsavedChanges`,
              defaultMessage: `Save your Settings changes, then open the link again`,
              description: `Toast shown when a link from Settings was queued while browser permission loaded, but another Settings section now has unsaved edits. The link was not opened and can be retried after saving.`,
            }),
          );
          return;
        }
        let t = null;
        for (let n of e) t = V(n) ?? t;
        t != null && O.dispatchHostMessage(t);
      }),
      (e[21] = n),
      (e[22] = x.isCapable),
      (e[23] = x.isError),
      (e[24] = V),
      (e[25] = s),
      (e[26] = F),
      (e[27] = H))
    : (H = e[27]);
  let xe = (0, Q.useEffectEvent)(H),
    U;
  e[28] !== x.isError ||
  e[29] !== x.isLoading ||
  e[30] !== xe ||
  e[31] !== s.value.pathname
    ? ((U = () => {
        let e = w.current;
        if (
          s.value.pathname !== `/settings` &&
          !s.value.pathname.startsWith(`/settings/`)
        ) {
          w.current = [];
          return;
        }
        e.length === 0 ||
          (x.isLoading && !x.isError) ||
          ((w.current = []), xe(e));
      }),
      (e[28] = x.isError),
      (e[29] = x.isLoading),
      (e[30] = xe),
      (e[31] = s.value.pathname),
      (e[32] = U))
    : (U = e[32]);
  let G;
  (e[33] !== x.isCapable ||
  e[34] !== x.isError ||
  e[35] !== x.isLoading ||
  e[36] !== s
    ? ((G = [x.isCapable, x.isError, x.isLoading, s, s.value.pathname]),
      (e[33] = x.isCapable),
      (e[34] = x.isError),
      (e[35] = x.isLoading),
      (e[36] = s),
      (e[37] = G))
    : (G = e[37]),
    (0, Q.useLayoutEffect)(U, G));
  let K, q;
  (e[38] === s
    ? ((K = e[39]), (q = e[40]))
    : ((K = () => {
        let e = I(s);
        if (e == null) return;
        let t = bt(e);
        for (let e of t) Mt(s, e);
        let n = ve(e);
        for (let t of n) (Mt(s, t, !0), X.removeTab(e, t));
      }),
      (q = [s]),
      (e[38] = s),
      (e[39] = K),
      (e[40] = q)),
    (0, Q.useLayoutEffect)(K, q));
  let Me;
  e[41] !== N ||
  e[42] !== S ||
  e[43] !== T ||
  e[44] !== g ||
  e[45] !== s ||
  e[46] !== d
    ? ((Me = () => {
        if (!S || g) return;
        let e = I(s);
        if (e == null) return;
        let n = Fe(e);
        if (s.value.pathname === `/`) {
          let e = Fe($);
          if (d == null) n.push(...e);
          else {
            for (let t of e) Le($, t);
            e.some(Ft) &&
              O.dispatchHostMessage({
                type: `navigate-to-route`,
                path: `/`,
                replace: !0,
                state: { ...s.get(t)?.state, project: null },
              });
          }
        }
        if (n.length !== 0) {
          n.sort(Pt);
          for (let t of n) {
            let n = t.active === !1 ? void 0 : t.presentationIntent,
              r = Ee(s, t.browserTabId);
            if (t.mode === `create` && r != null) continue;
            if (t.deferUntilPanelVisible === !0 && !N) {
              Le(e, t);
              continue;
            }
            if (
              (t.mode === `activate` &&
                !X.getOpenTabs().some(
                  (n) =>
                    n.conversationId === e && n.browserTabId === t.browserTabId,
                )) ||
              (r == null && Ue(s, t.browserTabId) != null)
            )
              continue;
            if (
              (T || n != null) &&
              t.mode === `activateOrOpen` &&
              t.initialUrl != null &&
              Bt(s, e, t.initialUrl, t.source, t.initiator, n)
            ) {
              Lt(s, n);
              continue;
            }
            _e(e, t.browserTabId, {
              adoptionLease: t.adoptionLease,
              adoptedWebContentsId: t.adoptedWebContentsId,
              initialUrl: t.initialUrl,
              initiator: t.initiator,
              source: t.source,
            });
            let i;
            if (
              ((i =
                r != null &&
                t.target == null &&
                t.transferSourceBrowserTabId == null
                  ? t.active === !1 ||
                    zt(s, r.target, r.tab.tabId, { animate: !1 })
                  : t.active === !1
                    ? Je(s, {
                        revealAndFocus: !1,
                        browserHostDisplayName: t.browserHostDisplayName,
                        browserTabId: t.browserTabId,
                        cwd: t.cwd,
                        browserTransferSourceBrowserTabId:
                          t.transferSourceBrowserTabId,
                        browserTransferSourceConversationId:
                          t.transferSourceConversationId,
                        openerTabId: t.insertToRightOfTabId,
                        target: t.target,
                      })
                    : ut(s, {
                        browserHostDisplayName: t.browserHostDisplayName,
                        browserTabId: t.browserTabId,
                        cwd: t.cwd,
                        browserTransferSourceBrowserTabId:
                          t.transferSourceBrowserTabId,
                        browserTransferSourceConversationId:
                          t.transferSourceConversationId,
                        openerTabId: t.insertToRightOfTabId,
                        target: t.target,
                      })),
              !i)
            ) {
              Le(t.openInProjectlessHome ? $ : e, t);
              continue;
            }
            (t.active === !1 && t.revealPanel === !0 && It(s, t.browserTabId),
              Lt(s, t.openInProjectlessHome ? `full-width` : n));
            let a =
              r?.browserTabId ??
              Vt(s, e, t.browserTabId, t.active !== !1) ??
              t.browserTabId;
            (a !== t.browserTabId &&
              (xt(e, t.browserTabId),
              _e(e, a, {
                adoptionLease: t.adoptionLease,
                adoptedWebContentsId: t.adoptedWebContentsId,
                initialUrl: t.initialUrl,
                initiator: t.initiator,
                source: t.source,
              })),
              t.transferSourceConversationId != null &&
                t.transferSourceBrowserTabId != null &&
                Te(
                  t.transferSourceConversationId,
                  t.transferSourceBrowserTabId,
                ),
              t.initialUrl != null &&
                (t.adoptionLease == null || t.adoptedWebContentsId == null) &&
                Ht({
                  browserTabId: a,
                  conversationId: e,
                  hostId: s.get(Xe),
                  initialUrl: t.initialUrl,
                  initiator: t.initiator,
                  source: t.source,
                }));
          }
        }
      }),
      (e[41] = N),
      (e[42] = S),
      (e[43] = T),
      (e[44] = g),
      (e[45] = s),
      (e[46] = d),
      (e[47] = Me))
    : (Me = e[47]);
  let Ne;
  (e[48] !== N ||
  e[49] !== S ||
  e[50] !== T ||
  e[51] !== g ||
  e[52] !== j ||
  e[53] !== s ||
  e[54] !== d
    ? ((Ne = [N, S, T, g, j, s, d]),
      (e[48] = N),
      (e[49] = S),
      (e[50] = T),
      (e[51] = g),
      (e[52] = j),
      (e[53] = s),
      (e[54] = d),
      (e[55] = Ne))
    : (Ne = e[55]),
    (0, Q.useLayoutEffect)(Me, Ne));
  let Pe, Re;
  (e[56] === n
    ? ((Pe = e[57]), (Re = e[58]))
    : ((Pe = (e) => {
        let t = C(n, e.conversationId);
        ke(t, e.browserTabId);
      }),
      (Re = [n]),
      (e[56] = n),
      (e[57] = Pe),
      (e[58] = Re)),
    k(`browser-sidebar-browser-use-page-released`, Pe, Re));
  let ze, Ve;
  (e[59] !== n || e[60] !== s
    ? ((ze = (e) => {
        if (!s.get(y, { name: `browser.in-app` }).isCapable) return;
        let t = I(s),
          r = C(n, e.conversationId);
        if (t == null || t !== r) {
          W(r, {
            browserTabId: e.browserTabId,
            initiator: e.initiator,
            source: e.source,
          });
          return;
        }
        (ut(s, { browserTabId: e.browserTabId }),
          _e(t, e.browserTabId, { initiator: e.initiator, source: e.source }));
      }),
      (Ve = [n, s]),
      (e[59] = n),
      (e[60] = s),
      (e[61] = ze),
      (e[62] = Ve))
    : ((ze = e[61]), (Ve = e[62])),
    k(`browser-sidebar-open-panel-without-animation`, ze, Ve));
  let We;
  e[63] !== n || e[64] !== z || e[65] !== s
    ? ((We = (e) => {
        if (
          e.deferUntilPanelVisible !== !0 &&
          !s.get(y, { name: `browser.in-app` }).isCapable
        )
          return;
        let t = I(s),
          r = e.conversationId == null ? t : C(n, e.conversationId);
        if (r == null) return;
        let a = Z(e.browserTabId),
          o =
            e.adoptionLease != null && e.adoptedWebContentsId != null
              ? e.adoptionLease
              : void 0,
          c =
            e.adoptionLease != null && e.adoptedWebContentsId != null
              ? e.adoptedWebContentsId
              : void 0,
          l =
            e.insertToRightOfTabId == null
              ? void 0
              : X.pages.getHost(r, e.insertToRightOfTabId),
          u = l != null && (r.startsWith(`site-page:`) || l.isPainted());
        if ((r !== t && !u) || e.deferUntilPanelVisible === !0) {
          W(r, {
            active: e.active,
            deferUntilPanelVisible: e.deferUntilPanelVisible,
            adoptionLease: o,
            adoptedWebContentsId: c,
            browserHostDisplayName: e.browserHostDisplayName,
            browserTabId: a,
            cwd: e.cwd,
            initialUrl: e.initialUrl,
            insertToRightOfTabId: e.insertToRightOfTabId,
            initiator: e.initiator,
            mode: e.deferUntilPanelVisible === !0 ? `create` : `open`,
            source: e.source,
          });
          return;
        }
        let d = r.startsWith(`site-page:`) ? s.get(ae, i) : null;
        z({
          active: e.active,
          browserConversationId: r,
          adoptionLease: o,
          adoptedWebContentsId: c,
          browserHostDisplayName: e.browserHostDisplayName ?? d?.display_name,
          browserTabId: a,
          cwd: d == null ? e.cwd : null,
          hostId: d?.id,
          initialUrl: e.initialUrl,
          insertToRightOfTabId: e.insertToRightOfTabId,
          initiator: e.initiator,
          source: e.source,
        });
      }),
      (e[63] = n),
      (e[64] = z),
      (e[65] = s),
      (e[66] = We))
    : (We = e[66]);
  let J;
  (e[67] !== n || e[68] !== s
    ? ((J = [n, s]), (e[67] = n), (e[68] = s), (e[69] = J))
    : (J = e[69]),
    k(`open-browser-tab`, We, J));
  let Ke, qe;
  (e[70] !== n || e[71] !== s
    ? ((Ke = (e) => {
        let t = C(n, e.conversationId);
        if (
          (xt(t, e.browserTabId),
          s.get(y, { name: `browser.in-app` }).isCapable)
        ) {
          if (I(s) !== t && Ee(s, e.browserTabId) == null) {
            let n = X.getPagePersistence(t, e.browserTabId);
            (Be(t, e.browserTabId),
              O.dispatchMessage(`browser-sidebar-command`, {
                pagePersistence: n,
                conversationId: t,
                browserTabId: e.browserTabId,
                command: { type: `close-tab` },
              }),
              X.removeTab(t, e.browserTabId));
            return;
          }
          (Mt(s, e.browserTabId), X.removeTab(t, e.browserTabId));
        }
      }),
      (qe = [n, s]),
      (e[70] = n),
      (e[71] = s),
      (e[72] = Ke),
      (e[73] = qe))
    : ((Ke = e[72]), (qe = e[73])),
    k(`close-browser-tab`, Ke, qe));
  let Ye, Ze;
  (e[74] === n
    ? ((Ye = e[75]), (Ze = e[76]))
    : ((Ye = (e) => {
        let t = C(n, e.conversationId);
        e.reason === `hide` ? St(t, e.browserTabId) : xt(t, e.browserTabId);
      }),
      (Ze = [n]),
      (e[74] = n),
      (e[75] = Ye),
      (e[76] = Ze)),
    k(`browser-sidebar-clear-pending-panel-open`, Ye, Ze));
  let Qe;
  e[77] !== n ||
  e[78] !== T ||
  e[79] !== z ||
  e[80] !== V ||
  e[81] !== s ||
  e[82] !== F
    ? ((Qe = (e) => {
        let r = s.value,
          o = he(r.pathname);
        if (o && e.initiator === `os_open`) {
          let t = n.get(Ie),
            r = t == null ? n.get(we, i)?.authUrl : t.authUrl,
            a = r == null ? null : URL.parse(r);
          if (
            (a?.origin === `https://chatgpt.com` &&
              a.searchParams.set(`no_universal_links`, `1`),
            e.url != null && (e.url === r || e.url === a?.href))
          )
            return;
        }
        let c = I(s),
          u =
            r.persistentWorkspace?.key === `/settings` &&
            (e.returnToSettingsOrigin === !0 ||
              (e.conversationId == null &&
                e.source === `manual` &&
                e.initiator !== `os_open`)),
          d = e.conversationId == null || u ? c : C(n, e.conversationId),
          f = s.get(y, { name: `browser.in-app` });
        if (
          (u || (e.returnToSettingsOrigin === !0 && r.routeKind === `other`)) &&
          e.url != null &&
          e.url != null
        ) {
          let t = {
            message: e,
            settingsBackRoute: n.get(ht),
            workspaceOwnerId: u ? (r.clientThreadId ?? null) : null,
          };
          if (f.isLoading && !f.isError) {
            w.current.push(t);
            return;
          }
          if (f.isError || !f.isCapable) {
            F();
            return;
          }
          let i = V(t);
          i != null && O.dispatchHostMessage(i);
          return;
        }
        if (
          e.url != null &&
          e.source === `manual` &&
          d === c &&
          (e.initiator === `os_open` || s.get(a)) &&
          !f.isLoading &&
          !f.isError &&
          !f.isCapable
        ) {
          F();
          return;
        }
        if (
          e.open === !0 &&
          e.url != null &&
          ((e.initiator === `os_open` &&
            e.conversationId == null &&
            e.browserTabId == null) ||
            (s.get(a) && d === c && e.source === `manual`))
        ) {
          if (
            (W($, {
              active: e.active,
              deferredByOnboarding: o,
              browserTabId: Z(e.browserTabId),
              initialUrl: e.url,
              initiator: e.initiator,
              openInProjectlessHome: !0,
              source: e.source,
            }),
            o)
          )
            return;
          let n = s.get(t),
            r = n?.pathname === `/`,
            i = r ? n.state : null;
          (!r || s.get(re) != null || i?.project != null) &&
            O.dispatchHostMessage({
              type: `navigate-to-route`,
              path: `/`,
              replace: r,
              state: { ...i, project: null },
            });
          return;
        }
        let m = e.source,
          h = e.initiator,
          g = e.active === !1 && m !== `browser_use`;
        if (
          !s.get(a) &&
          c != null &&
          e.conversationId != null &&
          e.conversationId !== c &&
          (e.initiator === `markdown_link_context_menu` ||
            e.initiator === `mcp_app_resource`) &&
          e.source === `manual` &&
          e.open === !0 &&
          e.url != null &&
          e.browserTabId == null &&
          n.get(ee, p(e.conversationId)) === s.get(Xe) &&
          (e.hostId == null || e.hostId === s.get(Xe)) &&
          [Y, lt].some((t) =>
            s.get(t.tabs$).some((t) => {
              let { props: n } = t;
              return `conversationId` in n
                ? n.conversationId === e.conversationId
                : `requestedConversationId` in n &&
                    n.requestedConversationId === e.conversationId;
            }),
          )
        ) {
          O.dispatchHostMessage({ ...e, conversationId: c });
          return;
        }
        let _ = e.url == null ? void 0 : e.presentationIntent;
        _ === `split` &&
          !s.get(nt) &&
          (s.get(_t) || (s.get(ye) != null && s.get(ge) === `full`)) &&
          (_ = `full-width`);
        let v = T || _ != null;
        if (f.isCapable && At(s, e)) return;
        let b = s.get(t),
          x =
            r.routeKind === `other` && b != null && Ae(b) === `space`
              ? {
                  sidebarArea: `space`,
                  spaceSidebarBrowser: !0,
                  spaceSidebarAccountId: b.state?.spaceSidebarAccountId,
                  spaceSidebarPersonal: b.state?.spaceSidebarPersonal,
                  spaceSidebarRootPageId: b.state?.spaceSidebarRootPageId,
                }
              : void 0;
        if (!(s.get(a) && d === c)) {
          if (!f.isCapable) {
            if ((h !== `external_link` && h !== `os_open`) || e.url == null)
              return;
            let t =
              d ??
              (r.routeKind === `other`
                ? n.get(l, ce({ entrypoint: `home` }))
                : null);
            if (t == null) return;
            (W(t, {
              active: e.active,
              browserTabId: Z(e.browserTabId),
              initialUrl: e.url,
              initiator: h,
              presentationIntent: _,
              mode: v && e.browserTabId == null ? `activateOrOpen` : `open`,
              revealPanel: g,
              source: m,
            }),
              r.routeKind === `other` &&
                d == null &&
                O.dispatchHostMessage({
                  type: `navigate-to-route`,
                  path: `/`,
                  state: x,
                }));
            return;
          }
          if (d != null && d !== c) {
            W(d, {
              active: e.active,
              browserTabId: Z(e.browserTabId),
              initialUrl: e.url,
              initiator: h,
              presentationIntent: _,
              mode: v && e.browserTabId == null ? `activateOrOpen` : `open`,
              revealPanel: g,
              source: m,
            });
            return;
          }
          if (r.routeKind === `other`) {
            if (e.url == null) return;
            let t = n.get(l, ce({ entrypoint: `home` })),
              r = Z(e.browserTabId);
            (W(t, {
              active: e.active,
              browserTabId: r,
              initialUrl: e.url,
              initiator: h,
              presentationIntent: _,
              mode: v && e.browserTabId == null ? `activateOrOpen` : `open`,
              revealPanel: g,
              source: m,
            }),
              O.dispatchHostMessage({
                type: `navigate-to-route`,
                path: `/`,
                state: x,
              }));
            return;
          }
          if (e.url != null) {
            if (
              v &&
              e.browserTabId == null &&
              c != null &&
              Bt(s, c, e.url, m, h, _, e.hostId)
            ) {
              Lt(s, _);
              return;
            }
            z({
              active: e.active,
              browserTabId: e.browserTabId,
              hostId: e.hostId,
              initialUrl: e.url,
              initiator: h,
              presentationIntent: _,
              revealPanel: g,
              source: m,
            });
            return;
          }
          Ot(s, {
            browserTabId: e.browserTabId,
            initiator: h,
            open: e.open,
            source: m,
          });
        }
      }),
      (e[77] = n),
      (e[78] = T),
      (e[79] = z),
      (e[80] = V),
      (e[81] = s),
      (e[82] = F),
      (e[83] = Qe))
    : (Qe = e[83]);
  let $e;
  return (
    e[84] !== n || e[85] !== T || e[86] !== s
      ? (($e = [n, T, s]), (e[84] = n), (e[85] = T), (e[86] = s), (e[87] = $e))
      : ($e = e[87]),
    k(`toggle-browser-panel`, Qe, $e),
    null
  );
}
function Pt(e, t) {
  return Number(e.mode === `create`) - Number(t.mode === `create`);
}
function Ft(e) {
  return e.deferredByOnboarding;
}
function It(e, t) {
  if (e.get(Y.activeTab$) == null) {
    let n = e.get(mt),
      r = e.get(at),
      i = e.get(q);
    (Y.activateTab(e, t), yt(e, n), e.set(at, r), e.set(q, i));
  }
  e.get(Oe) || it(e, !0);
}
function Lt(e, t, n) {
  if (t == null) return;
  let r = n == null ? e.get(Y.activeTab$) : e.get(Y.tabById$, n);
  r != null &&
    F(r) &&
    qe(
      e,
      { kind: `content`, tab: r },
      t === `full-width`
        ? { mode: `full` }
        : { contentSide: e.get(Pe), mode: `split` },
    );
}
function Rt(e) {
  return j(e).replace(/#.*/, ``);
}
function zt(e, t, n, { animate: r = !0 } = {}) {
  if (R(e, n)) {
    let r = ze(t);
    return (e.get(r.tabById$, n)?.onActivate?.(e), !0);
  }
  if (!z(e, t, n)) return !1;
  if (!r && t === `right`) {
    let t = e.get(Re);
    (t.stop(), t.set(1));
  }
  return !0;
}
function Bt(e, t, n, r, i, a, o) {
  let s = j(n);
  if (s.length === 0) return !1;
  let c = Rt(s),
    l = G(e).filter(({ browserTabId: e }) => {
      let n = X.getSnapshot(t, e);
      return (
        (n?.isWaitingForResponse !== !0 && Rt(n?.committedUrl ?? ``) === c) ||
        (a != null &&
          !n?.committedUrl &&
          j(K(t, e) ?? (n?.isWaitingForResponse ? n.url : ``)) === s)
      );
    }),
    u = H(e, t),
    d = l.find(({ browserTabId: e }) => e === u) ?? l.at(-1);
  if (d == null) return !1;
  let f = a == null ? d.target : `right`;
  if (
    (f !== d.target &&
      d.controller.moveTabTo(e, d.tab.tabId, Y, null, { revealAndFocus: !1 }),
    !zt(e, f, d.tab.tabId))
  )
    return !1;
  vt(t, d.browserTabId);
  let p = X.getSnapshot(t, d.browserTabId),
    m = j(p?.committedUrl ?? ``);
  if (p == null || m === s || m.length === 0) return !0;
  let h = () =>
    Ht({
      browserTabId: d.browserTabId,
      conversationId: t,
      hostId: o ?? e.get(Xe),
      initialUrl: n,
      initiator: i,
      source: r,
    });
  if (p.isSuspended) {
    let e = X.subscribe(() => {
      let e = X.getSnapshot(t, d.browserTabId);
      if (e == null) {
        (vt(t, d.browserTabId),
          O.dispatchHostMessage({
            type: `toggle-browser-panel`,
            conversationId: t,
            hostId: o,
            url: n,
            presentationIntent: a,
            source: r ?? `manual`,
            initiator: i ?? `toggle_browser_command`,
          }));
        return;
      }
      let s = j(e.committedUrl ?? ``);
      e.isSuspended ||
        e.isWaitingForResponse === !0 ||
        s.length === 0 ||
        (vt(t, d.browserTabId), s === m && h());
    });
    return (wt(t, d.browserTabId, e), !0);
  }
  return (h(), !0);
}
function Vt(e, t, n, r) {
  return !r || t == null ? n : (H(e, t) ?? n);
}
function Ht({
  browserTabId: e,
  conversationId: t,
  hostId: n,
  initialUrl: r,
  initiator: i,
  source: a,
}) {
  let o = X.getPagePersistence(t, e);
  O.dispatchMessage(`browser-sidebar-command`, {
    pagePersistence: o,
    conversationId: t,
    browserTabId: e,
    command: {
      type: `navigate`,
      hostId: n,
      url: r,
      source: a ?? `manual`,
      initiator: i ?? `toggle_browser_command`,
    },
  });
}
var Ut, Q, Wt, $;
function Gt() {
  return (Gt = e(() => {
    ((Ut = A()),
      se(),
      N(),
      (Q = T()),
      m(),
      s(),
      ne(),
      Ve(),
      We(),
      Ze(),
      $e(),
      Ct(),
      B(),
      gt(),
      Tt(),
      kt(),
      n(),
      g(),
      P(),
      M(),
      d(),
      tt(),
      jt(),
      u(),
      h(),
      xe(),
      _(),
      v(),
      ct(),
      rt(),
      Ne(),
      de(),
      Me(),
      c(),
      U(),
      Ke(),
      pt(),
      w(),
      D(),
      J(),
      V(),
      dt(),
      Et(),
      (Wt = oe()),
      ($ = ce({ entrypoint: `home` })));
  }))();
}
Gt();
export { Nt as BrowserOpenHandler };
//# sourceMappingURL=open-handler-8240b7bd98f7.js.map
