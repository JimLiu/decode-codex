import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $I as t,
  A3t as n,
  Bg as ee,
  C$ as r,
  CP as te,
  FG as ne,
  HMt as i,
  Hcn as re,
  Myt as ie,
  NG as ae,
  Oin as oe,
  PG as a,
  QI as se,
  Rin as ce,
  Ucn as o,
  Uyt as s,
  WMt as le,
  Xyt as ue,
  Y5t as c,
  YH as l,
  ZH as de,
  _7t as fe,
  _Pt as pe,
  cE as me,
  cfn as he,
  eln as ge,
  f7t as _e,
  hbt as ve,
  i7t as ye,
  jG as u,
  kP as be,
  lE as xe,
  m7t as Se,
  mPt as d,
  n7t as Ce,
  sfn as f,
  vYt as p,
  vbt as we,
  w$ as Te,
  wP as Ee,
  x8t as De,
  y7t as m,
  zg as h,
} from "./app-shared-122c56612a72.js";
import {
  $In as g,
  $gn as Oe,
  An as ke,
  B0t as Ae,
  CFt as je,
  Cbt as Me,
  Dn as Ne,
  Fon as _,
  GPn as Pe,
  Ggn as v,
  HIn as Fe,
  Isn as y,
  KAn as b,
  LKt as x,
  Lxn as Ie,
  Mon as Le,
  Nn as S,
  PKt as Re,
  Qrn as C,
  Qzt as ze,
  Rsn as Be,
  SFt as Ve,
  Sbt as w,
  Zzt as T,
  _Ln as E,
  bHt as He,
  ban as Ue,
  cx as We,
  dZt as Ge,
  e_n as Ke,
  ein as qe,
  fZt as Je,
  gFt as Ye,
  gan as Xe,
  iFn as Ze,
  iJt as Qe,
  oan as $e,
  q0t as et,
  qAn as tt,
  ran as nt,
  sJt as D,
  vLn as rt,
  vsn as it,
  xHt as at,
  xsn as ot,
} from "./app-initial-69cd8dbddec5.js";
import {
  $ as st,
  Ac as ct,
  C as lt,
  Dd as O,
  Dt as ut,
  Ed as dt,
  Ef as ft,
  Et as k,
  H as A,
  I as pt,
  It as mt,
  Jt as ht,
  Jy as gt,
  L as _t,
  N as vt,
  Oc as yt,
  Od as bt,
  Ot as xt,
  P as St,
  Q as j,
  R as Ct,
  Rt as wt,
  S as Tt,
  Th as Et,
  U as Dt,
  X as Ot,
  Xy as kt,
  Y as At,
  Yt as jt,
  Z as Mt,
  _t as Nt,
  b as Pt,
  df as Ft,
  et as It,
  g as Lt,
  gt as Rt,
  h as zt,
  hy as M,
  it as Bt,
  kd as N,
  nt as P,
  rt as Vt,
  tt as F,
  uf as Ht,
  w as I,
  wf as Ut,
  wh as Wt,
  x as Gt,
  y as Kt,
  z as L,
} from "./app-primary-1a9a7a89414a.js";
import { n as R, t as qt } from "./home-task-suggestions-4438a0fb44a1.js";
import {
  r as z,
  t as Jt,
} from "./cloud-project-unavailable-banner-bb38d8ce6187.js";
function B(e) {
  let t = (0, Xt.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, H.jsx)(F, {
          followUpSuggestionsPlacement: `below-composer`,
          children: (0, H.jsx)(Yt, { ...e }),
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Yt(e) {
  let r = (0, Xt.c)(114),
    {
      renderHomeContent: i,
      hideHeaderUpgrade: oe,
      additionalDeveloperInstructions: a,
      onTaskSuggestionSelected: se,
    } = e,
    o = oe !== void 0 && oe,
    s = Se(Fe),
    c = m(t),
    l = m(Ie),
    me = ce(),
    he = ye(),
    ge = ee(),
    { key: _e, state: u } = Ce(),
    be = St(),
    d = Me(),
    f;
  r[0] === d
    ? (f = r[1])
    : ((f = { homeComposerController: d, homeComposerMode: `work` }),
      (r[0] = d),
      (r[1] = f));
  let p = Dt(f),
    we = p.composerProps.getExtraDeveloperInstructions,
    h = m(qe),
    { selectedRemoteProject: g, selectedRemoteProjectId: Ae } = Be(),
    _ = be === void 0 ? (h?.projectId ?? Ae) : (be?.projectId ?? null),
    v = m(ot),
    y = m(ze),
    b;
  if (r[2] !== _ || r[3] !== v) {
    let e;
    (r[5] === _
      ? (e = r[6])
      : ((e = (e) => e.projectId === _), (r[5] = _), (r[6] = e)),
      (b = v.find(e)),
      (r[2] = _),
      (r[3] = v),
      (r[4] = b));
  } else b = r[4];
  let x = b,
    S;
  r[7] !== x || r[8] !== _ || r[9] !== g
    ? ((S = null),
      x?.projectKind === `remote` && x.hostId != null
        ? (S = {
            id: x.projectId,
            hostId: x.hostId,
            label: x.label,
            remotePath: x.path,
          })
        : g?.id === _ && (S = g),
      (r[7] = x),
      (r[8] = _),
      (r[9] = g),
      (r[10] = S))
    : (S = r[10]);
  let C = m(Ke),
    Ve = m(Oe),
    w = S?.hostId ?? C,
    T = p.runLocationState.effectiveLocation === `local`,
    E = p.runLocationState.effectiveLocation === `cloud`,
    Je = le(`2425897452`),
    { authMethod: Xe, email: Ze, planAtLogin: nt } = ne(),
    { data: D } = ae(),
    { data: it } = et(),
    at = it?.plan_type ?? D?.plan ?? nt,
    ct = m(Pe),
    O = m(rt),
    ft = m(Ue.activeTab$),
    k;
  r[11] !== ft || r[12] !== O || r[13] !== ct
    ? ((k = !ct || !O || !Te(ft)),
      (r[11] = ft),
      (r[12] = O),
      (r[13] = ct),
      (r[14] = k))
    : (k = r[14]);
  let A = k,
    vt = m(je),
    j;
  r[15] === vt
    ? (j = r[16])
    : ((j = vt.has(Ye.HomepageTakeover)), (r[15] = vt), (r[16] = j));
  let wt = j,
    [Tt, Et] = (0, V.useState)(null),
    [Ot, kt] = (0, V.useState)(null),
    [jt, Nt] = (0, V.useState)(null),
    [Pt, Ft] = (0, V.useState)(!1),
    It = fe(Re, `composer.openProjectPicker`),
    Lt = ut(`chatgpt.supportsNewChatKeyShortcut`),
    M;
  r[17] === u?.focusComposerNonce
    ? (M = r[18])
    : ((M = (e) => u?.focusComposerNonce === e),
      (r[17] = u?.focusComposerNonce),
      (r[18] = M));
  let Bt = xe(M),
    N;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => Ft(!0)), (r[19] = N))
    : (N = r[19]);
  let P;
  (r[20] === d
    ? (P = r[21])
    : ((P = { isActive: () => $e(d.view.dom) }), (r[20] = d), (r[21] = P)),
    tt(`composer.openProjectPicker`, N, P));
  let F = le(Wt),
    I;
  r[22] !== S || r[23] !== F
    ? ((I = F
        ? null
        : (0, H.jsx)(V.Suspense, {
            fallback: null,
            children: (0, H.jsx)(_t, {
              awaitingGptContinuation: !1,
              entryPoint: `chatgpt`,
              homeComposerMode: `work`,
              isLocalModeRemote: S != null,
            }),
          })),
      (r[22] = S),
      (r[23] = F),
      (r[24] = I))
    : (I = r[24]);
  let L = I,
    R;
  r[25] === S
    ? (R = r[26])
    : ((R = (e) =>
        (0, H.jsx)(st, {
          awaitingGptContinuation: !1,
          renderCandidates: e,
          entryPoint: `chatgpt`,
          homeComposerMode: `work`,
          homeRunLocationRemoteProject: S,
        })),
      (r[25] = S),
      (r[26] = R));
  let z = R,
    B;
  r[27] !== Bt || r[28] !== ge || r[29] !== he || r[30] !== s || r[31] !== u
    ? ((B = async (e, t, n) => {
        if (
          (s.set(Le, !1),
          u?.sidebarCustomSectionId != null &&
            te(s, u.sidebarCustomSectionId, e),
          !Bt(u?.focusComposerNonce))
        )
          return;
        let ee = ve({ entrypoint: `home` });
        pe(s, `diff_comments`, (t) =>
          We({
            sourceConversationId: ee,
            targetConversationId: e,
            diffComments: t,
          }),
        );
        let r = ge() && n !== `background`;
        (ie(
          s,
          { conversationId: e, draftThreadLocationId: ee },
          { resetDraft: !r },
        ),
          r &&
            (await he(`/local/${e}`, { state: t }),
            De(s.value.clientThreadId) &&
              ue(s, {
                clientNewThreadId: s.value.clientThreadId,
                draftThreadLocationId: ee,
              })));
      }),
      (r[27] = Bt),
      (r[28] = ge),
      (r[29] = he),
      (r[30] = s),
      (r[31] = u),
      (r[32] = B))
    : (B = r[32]);
  let Yt = B,
    U;
  r[33] !== a ||
  r[34] !== Ot ||
  r[35] !== p ||
  r[36] !== d ||
  r[37] !== w ||
  r[38] !== we ||
  r[39] !== Yt ||
  r[40] !== o ||
  r[41] !== z ||
  r[42] !== L ||
  r[43] !== me ||
  r[44] !== E ||
  r[45] !== T ||
  r[46] !== c ||
  r[47] !== y ||
  r[48] !== _ ||
  r[49] !== Pt ||
  r[50] !== It ||
  r[51] !== S ||
  r[52] !== i ||
  r[53] !== v ||
  r[54] !== s ||
  r[55] !== h ||
  r[56] !== A ||
  r[57] !== u?.sidebarCustomSectionId ||
  r[58] !== F
    ? ((U = (e) =>
        (0, H.jsxs)(Ge, {
          value: {
            target: Ot,
            homeBannerPlacement: i == null && A ? `footer` : `inline`,
          },
          children: [
            T ? L : null,
            c && p.runLocationState.effectiveLocation == null
              ? (0, H.jsx)(Jt, {
                  reason: p.runLocationState.unavailableReasons.cloud,
                })
              : null,
            (0, H.jsx)(Ut, {
              placement: {
                kind: `home`,
                hideHeaderUpgrade: o,
                overlayPlacement: `bottom`,
                chrome: {
                  className: `w-full`,
                  composerController: d,
                  actionBarPosition: `below`,
                  actionBarVisible: !0,
                  actionBarControls: (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(At, {
                        menuOpen: Pt,
                        onMenuOpenChange: Ft,
                        projectId: _,
                        shortcut: It,
                        subtleHover: !0,
                      }),
                      (0, H.jsx)(Vt, {
                        composerController: d,
                        conversationId: p.composerProps.conversationId,
                        cwd: S?.remotePath ?? y.cwd ?? `~`,
                        hostId: w,
                        isLocalWorkComposer: T,
                      }),
                      T || de(w)
                        ? (0, H.jsx)(dt, {
                            cwd: S?.remotePath ?? y.cwd ?? null,
                            hostId: w,
                          })
                        : null,
                    ],
                  }),
                  actionBarTrailingControls: (0, H.jsx)(Ne, {
                    cloudUsesLocalExecutor: p.workCloudUsesLocalExecutor,
                    isLocalExecutorStarting: p.isWorkLocalExecutorStarting,
                    runLocationState: p.runLocationState,
                    onRunLocationChange: p.setWorkRunLocation,
                  }),
                },
              },
              children: T
                ? (0, H.jsx)(yt, {
                    ...xt(e),
                    additionalDeveloperInstructions: a,
                    homeComposerBanners: F ? z : null,
                    browserConversationId: s.value.clientThreadId,
                    composerController: d,
                    homeRunLocationRemoteProject: S,
                    hideRunLocationDropdownOverride: !pt(y, v, _) && S == null,
                    onLocalConversationCreated: Yt,
                    onPendingThreadCreated: (e, t) =>
                      Ee(s, u?.sidebarCustomSectionId, e, t),
                    placeholderText: bt(me, `work`),
                    selectedProject: h?.type === `local` ? h : null,
                    showUtilityBar: !1,
                    onLocalSubmitStart: e?.onSubmitStart,
                    pendingWorkBeaconPrompt: p.pendingWorkBeaconPrompt,
                  })
                : (0, H.jsx)(Mt, {
                    browserConversationId: s.value.clientThreadId,
                    composerController: d,
                    floatingPresentation: e,
                    homeComposerBanners: L,
                    homeAnnouncementCandidates: F ? z : null,
                    homeLeadingControl: (0, H.jsx)(ke, {
                      conversationId: null,
                      cwdOverride: S?.remotePath,
                      hostId: w,
                      hideLabel: e?.isCompact,
                      disableDefaultPermissions: E,
                      disableCustomPermissions: E,
                    }),
                    state:
                      a == null
                        ? p
                        : {
                            ...p,
                            composerProps: {
                              ...p.composerProps,
                              getExtraDeveloperInstructions: async () => [
                                ...((await we?.()) ?? []),
                                a,
                              ],
                            },
                          },
                  }),
            }),
          ],
        })),
      (r[33] = a),
      (r[34] = Ot),
      (r[35] = p),
      (r[36] = d),
      (r[37] = w),
      (r[38] = we),
      (r[39] = Yt),
      (r[40] = o),
      (r[41] = z),
      (r[42] = L),
      (r[43] = me),
      (r[44] = E),
      (r[45] = T),
      (r[46] = c),
      (r[47] = y),
      (r[48] = _),
      (r[49] = Pt),
      (r[50] = It),
      (r[51] = S),
      (r[52] = i),
      (r[53] = v),
      (r[54] = s),
      (r[55] = h),
      (r[56] = A),
      (r[57] = u?.sidebarCustomSectionId),
      (r[58] = F),
      (r[59] = U))
    : (U = r[59]);
  let W = U,
    Zt;
  r[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zt = (0, H.jsx)(`div`, { ref: Nt, className: `w-full empty:hidden` })),
      (r[60] = Zt))
    : (Zt = r[60]);
  let Qt = Zt,
    G;
  r[61] !== D?.email ||
  r[62] !== Je ||
  r[63] !== Xe ||
  r[64] !== p.composerProps.projectId ||
  r[65] !== p.runLocationState.effectiveLocation ||
  r[66] !== Ze ||
  r[67] !== C ||
  r[68] !== wt ||
  r[69] !== _e ||
  r[70] !== se ||
  r[71] !== at ||
  r[72] !== W ||
  r[73] !== i ||
  r[74] !== A ||
  r[75] !== u?.hideHomeSuggestionsForCurrentEntry
    ? ((G =
        i != null && A
          ? i(W(), Qt)
          : (0, H.jsx)(`div`, {
              className: `group/work-home-content [container-type:size] relative flex min-h-0 w-full flex-1 [scrollbar-gutter:stable_both-edges] flex-col overflow-y-auto [container-name:home-main-content] has-[[data-homepage-takeover]]:overflow-y-hidden`,
              role: `main`,
              children: (0, H.jsxs)(`div`, {
                className: `flex min-h-0 w-full flex-1 flex-col pt-6`,
                children: [
                  (0, H.jsx)(`div`, {
                    className: `min-h-0 overflow-y-auto has-[[data-homepage-takeover]]:flex-1`,
                    children: Qt,
                  }),
                  (0, H.jsx)(`div`, {
                    className: `flex min-h-0 basis-4/9 items-end justify-center pb-8 group-has-[[data-homepage-takeover]]/work-home-content:hidden`,
                    children: (0, H.jsx)(zt, {
                      isTemporaryChat: !1,
                      locationKey: _e,
                      mode: `work`,
                    }),
                  }),
                  (0, H.jsx)(`div`, {
                    className: `flex min-h-0 min-w-0 shrink-0 basis-5/9 flex-col justify-start group-has-[[data-homepage-takeover]]/work-home-content:flex-none`,
                    children: A
                      ? (0, H.jsx)(`div`, {
                          className: `relative z-20 pt-1.5 pb-4`,
                          children: (0, H.jsxs)(`div`, {
                            className: re(Qe, `flex flex-col gap-2`),
                            children: [
                              W(),
                              !wt &&
                              u?.hideHomeSuggestionsForCurrentEntry !== !0
                                ? (0, H.jsx)(`div`, {
                                    className: `group-has-[[data-homepage-takeover]]/work-home-content:hidden`,
                                    children: (0, H.jsx)(qt, {
                                      generatedSuggestionsEnabled:
                                        Je &&
                                        n({
                                          authMethod: Xe,
                                          email: D?.email ?? Ze,
                                          plan: at,
                                        }),
                                      hostId: C,
                                      mode: `work`,
                                      onSelect: se,
                                      projectId:
                                        p.composerProps.projectId ?? null,
                                      workRunLocation:
                                        p.runLocationState.effectiveLocation,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                        })
                      : null,
                  }),
                ],
              }),
            })),
      (r[61] = D?.email),
      (r[62] = Je),
      (r[63] = Xe),
      (r[64] = p.composerProps.projectId),
      (r[65] = p.runLocationState.effectiveLocation),
      (r[66] = Ze),
      (r[67] = C),
      (r[68] = wt),
      (r[69] = _e),
      (r[70] = se),
      (r[71] = at),
      (r[72] = W),
      (r[73] = i),
      (r[74] = A),
      (r[75] = u?.hideHomeSuggestionsForCurrentEntry),
      (r[76] = G))
    : (G = r[76]);
  let K;
  r[77] === G
    ? (K = r[78])
    : ((K = (0, H.jsx)(`div`, {
        className: `@container/left-panel relative flex h-full min-h-0 flex-col`,
        children: G,
      })),
      (r[77] = G),
      (r[78] = K));
  let q;
  r[79] !== W || r[80] !== A
    ? ((q = A
        ? null
        : (0, H.jsx)(Ct, {
            expandComposerContentImmediately: !0,
            children: W,
          })),
      (r[79] = W),
      (r[80] = A),
      (r[81] = q))
    : (q = r[81]);
  let $t;
  r[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($t = (0, H.jsx)(`div`, {
        className: re(
          Qe,
          `absolute inset-x-0 bottom-4 z-20 flex min-w-0 flex-col gap-2`,
        ),
        children: (0, H.jsx)(`div`, {
          ref: kt,
          className: `flex min-w-0 flex-col gap-2 empty:hidden`,
        }),
      })),
      (r[82] = $t))
    : ($t = r[82]);
  let J;
  r[83] !== K || r[84] !== q
    ? ((J = (0, H.jsxs)(`div`, {
        ref: Et,
        className: `relative min-h-0 flex-1 [--thread-content-max-width:42rem]`,
        children: [K, q, $t],
      })),
      (r[83] = K),
      (r[84] = q),
      (r[85] = J))
    : (J = r[85]);
  let en;
  r[86] !== Tt || r[87] !== J
    ? ((en = (0, H.jsx)(Ht, { value: Tt, children: J })),
      (r[86] = Tt),
      (r[87] = J),
      (r[88] = en))
    : (en = r[88]);
  let tn = en,
    Y;
  r[89] !== A || r[90] !== jt
    ? ((Y = { isAvailable: A, target: jt }),
      (r[89] = A),
      (r[90] = jt),
      (r[91] = Y))
    : (Y = r[91]);
  let nn, rn;
  r[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nn = (0, H.jsx)(Gt, {})),
      (rn = (0, H.jsx)(ht.Surface, {})),
      (r[92] = nn),
      (r[93] = rn))
    : ((nn = r[92]), (rn = r[93]));
  let an;
  r[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((an = (0, H.jsx)(He.Header, { children: (0, H.jsx)(mt, {}) })),
      (r[94] = an))
    : (an = r[94]);
  let X;
  r[95] === o
    ? (X = r[96])
    : ((X = o ? null : (0, H.jsx)(Kt, { placement: `header` })),
      (r[95] = o),
      (r[96] = X));
  let Z;
  r[97] === Ve.display_name
    ? (Z = r[98])
    : ((Z = (0, H.jsx)(lt, {
        browserHostDisplayName: Ve.display_name,
        conversationId: null,
        threadType: `new`,
      })),
      (r[97] = Ve.display_name),
      (r[98] = Z));
  let Q;
  r[99] !== p.fileDropTarget.disabled ||
  r[100] !== p.fileDropTarget.kind ||
  r[101] !== p.fileDropTarget.onFilesDropped ||
  r[102] !== p.fileDropTarget.uploadSlotPrefetch ||
  r[103] !== tn ||
  r[104] !== l
    ? ((Q =
        p.fileDropTarget.kind === `chatgpt`
          ? (0, H.jsx)(Rt, {
              className: `flex flex-col`,
              disabled: p.fileDropTarget.disabled || l,
              onFilesDropped: p.fileDropTarget.onFilesDropped,
              uploadSlotPrefetch: p.fileDropTarget.uploadSlotPrefetch,
              children: tn,
            })
          : tn),
      (r[99] = p.fileDropTarget.disabled),
      (r[100] = p.fileDropTarget.kind),
      (r[101] = p.fileDropTarget.onFilesDropped),
      (r[102] = p.fileDropTarget.uploadSlotPrefetch),
      (r[103] = tn),
      (r[104] = l),
      (r[105] = Q))
    : (Q = r[105]);
  let $;
  r[106] !== X || r[107] !== Z || r[108] !== Q || r[109] !== Lt
    ? (($ = (0, H.jsxs)(`div`, {
        ref: Lt,
        className: `flex h-full flex-col`,
        "data-testid": `chatgpt-work-home-page`,
        "data-vscode-context": `{"chatgpt.supportsNewChatMenu": true}`,
        children: [nn, rn, an, X, Z, Q],
      })),
      (r[106] = X),
      (r[107] = Z),
      (r[108] = Q),
      (r[109] = Lt),
      (r[110] = $))
    : ($ = r[110]);
  let on;
  return (
    r[111] !== Y || r[112] !== $
      ? ((on = (0, H.jsx)(gt.Provider, { value: Y, children: $ })),
        (r[111] = Y),
        (r[112] = $),
        (r[113] = on))
      : (on = r[113]),
    on
  );
}
var Xt, V, H;
function U() {
  return (U = e(() => {
    ((Xt = f()),
      o(),
      _e(),
      p(),
      (V = he()),
      oe(),
      c(),
      P(),
      Et(),
      It(),
      at(),
      E(),
      Xe(),
      Ze(),
      a(),
      u(),
      r(),
      Ot(),
      Ae(),
      x(),
      b(),
      ct(),
      ft(),
      Je(),
      Ft(),
      S(),
      N(),
      O(),
      Bt(),
      nt(),
      w(),
      jt(),
      we(),
      Lt(),
      L(),
      vt(),
      kt(),
      I(),
      Tt(),
      Pt(),
      _(),
      Ve(),
      l(),
      T(),
      se(),
      M(),
      y(),
      g(),
      C(),
      v(),
      s(),
      d(),
      be(),
      it(),
      i(),
      D(),
      wt(),
      h(),
      me(),
      k(),
      Nt(),
      j(),
      R(),
      A(),
      z(),
      (H = ge()));
  }))();
}
U();
export { B as ChatGptWorkHomePage };
//# sourceMappingURL=page-a9e659bf554d.js.map
