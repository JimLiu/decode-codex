const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./artifact-session-binding-caf50c0f9ba1.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./api-7f99260b4d9e.js",
      "./artifact-session-binding-e7a8eae909f3.js",
      "./state-6d618be1b45d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./worker-preparation-5784a9255e7d.js",
      "./controller-worker-77f235fd16a2.js",
      "./worker-8049d2169a90.js",
      "./collaboration-schemas-7880e8ddc7f2.js",
      "./snapshot-300cc4129e5d.js",
      "./document-50c351056424.js",
      "./presentation-b15e27d58b86.js",
      "./spreadsheet-d74081890a07.js",
      "./editor-startup-4c7fdeeb8293.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  D$ as r,
  Dqt as i,
  FG as a,
  Fv as o,
  GTt as s,
  HNt as ee,
  I1t as c,
  KNt as l,
  Lv as u,
  M0t as d,
  Nv as f,
  Oin as p,
  P$ as m,
  PG as h,
  Qun as g,
  Rin as _,
  UTt as v,
  Uyt as y,
  ZA as te,
  Zyt as ne,
  _7t as b,
  cE as re,
  cfn as x,
  ckt as ie,
  dE as ae,
  eA as oe,
  eln as se,
  f7t as ce,
  fE as le,
  k0t as ue,
  lE as de,
  m7t as fe,
  mkt as pe,
  pE as me,
  sfn as S,
  v1 as he,
  vYt as C,
  x8t as ge,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  $In as T,
  $rn as _e,
  AFn as ve,
  AZt as ye,
  Ain as be,
  CR as xe,
  Cbt as Se,
  Cin as Ce,
  HIn as we,
  Jen as Te,
  KMt as Ee,
  KZ as De,
  LKt as Oe,
  LQt as ke,
  MLt as Ae,
  NLt as je,
  Nf as Me,
  OFn as Ne,
  PKt as Pe,
  Pf as Fe,
  Qrn as Ie,
  SR as E,
  Sbt as Le,
  Szt as Re,
  TI as ze,
  TQt as Be,
  WMt as D,
  XIn as O,
  YZ as Ve,
  bzt as k,
  dQt as He,
  dVt as Ue,
  hI as A,
  jZt as j,
  kFn as We,
  mR as Ge,
  mzt as Ke,
  pzt as qe,
  qen as Je,
  uR as Ye,
  uVt as Xe,
  v2t as Ze,
  wFn as Qe,
  y2t as $e,
  zQt as et,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ac as tt,
  Ef as M,
  Mc as N,
  Nb as nt,
  Oc as rt,
  Ot as it,
  X as P,
  Y as at,
  d as ot,
  f as st,
  gl as ct,
  hl as lt,
  it as ut,
  jb as dt,
  jc as ft,
  nl as pt,
  rl as F,
  rt as I,
  wf as mt,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as ht,
  n as gt,
  r as _t,
  t as L,
} from "./launch-defaults-fb7d860793f7.js";
import { n as R, t as vt } from "./work-run-location-control-8470c48c7962.js";
import { r as yt, t as bt } from "./error-21e6fb16598c.js";
import { c as xt, t as z } from "./prompt-chat-dc6ffbe90b0d.js";
import { n as St, t as Ct } from "./plugin-service-preview-26be772b9256.js";
function wt(e) {
  let t = (0, jt.c)(7),
    n = fe(we),
    r;
  t[0] === n
    ? (r = t[1])
    : ((r =
        O(n) == null && ge(n.value.clientThreadId)
          ? n.value.clientThreadId
          : null),
      (t[0] = n),
      (t[1] = r));
  let i = r,
    a;
  t[2] === e
    ? (a = t[3])
    : ((a = (0, V.jsx)(Tt, { ...e })), (t[2] = e), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, V.jsx)(Ze, { value: i, children: a })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Tt(e) {
  let n = (0, jt.c)(142),
    {
      artifactBindingRef: o,
      composerProps: s,
      context: l,
      hostId: d,
      presentation: p,
      isThreadHistoryLoading: m,
      isThreadResuming: h,
      isThreadUnavailable: g,
      isResponseInProgress: v,
      session: y,
      onConversationCreated: te,
      onPromptSubmitStart: re,
      isSessionCurrent: x,
      reserveContent: ae,
      selectedProject: oe,
      onProjectChange: se,
      aboveComposerContent: ce,
    } = e,
    pe = d === void 0 ? i : d,
    S = ae === void 0 || ae,
    he = oe === void 0 ? null : oe,
    C = fe(we),
    T = fe(r),
    Se = w(be),
    Ce = w(Ne),
    Oe = w(Be),
    Ae;
  n[0] === C.value.clientThreadId
    ? (Ae = n[1])
    : ((Ae = ge(C.value.clientThreadId) ? C.value.clientThreadId : null),
      (n[0] = C.value.clientThreadId),
      (n[1] = Ae));
  let Me = b(ve, Ae),
    Pe;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = new WeakMap()), (n[2] = Pe))
    : (Pe = n[2]);
  let Fe = (0, B.useRef)(Pe),
    Ie = b(_e, C.value.clientThreadId),
    E = he ?? Ie,
    Le;
  n[3] !== Ie || n[4] !== T || n[5] !== C.value.clientThreadId || n[6] !== se
    ? ((Le =
        se ??
        (Ie == null
          ? void 0
          : (e) => {
              T.set(_e, C.value.clientThreadId, e);
            })),
      (n[3] = Ie),
      (n[4] = T),
      (n[5] = C.value.clientThreadId),
      (n[6] = se),
      (n[7] = Le))
    : (Le = n[7]);
  let D = Le,
    Ve = me(),
    k = _(),
    He = w(Ee),
    A = (0, B.useRef)(null),
    j = o ?? A,
    We;
  n[8] === o
    ? (We = n[9])
    : ((We = () => {
        if (o == null)
          return () => {
            (A.current?.dispose(), (A.current = null));
          };
      }),
      (n[8] = o),
      (n[9] = We));
  let qe = y?.accountId,
    Je = y?.pageId,
    Ye = y?.sourceId,
    Xe = y?.clientThreadId,
    Ze = l?.documentType,
    Qe;
  (n[10] !== o ||
  n[11] !== Ye ||
  n[12] !== Xe ||
  n[13] !== Ze ||
  n[14] !== qe ||
  n[15] !== Je
    ? ((Qe = [o, qe, Je, Ye, Xe, Ze]),
      (n[10] = o),
      (n[11] = Ye),
      (n[12] = Xe),
      (n[13] = Ze),
      (n[14] = qe),
      (n[15] = Je),
      (n[16] = Qe))
    : (Qe = n[16]),
    (0, B.useLayoutEffect)(We, Qe));
  let $e = w(Ge),
    et = E == null ? `~` : void 0,
    tt = D != null,
    M;
  n[17] !== E || n[18] !== et || n[19] !== tt
    ? ((M = {
        defaultCwd: et,
        existingWorkspaceRoot: null,
        homeRemoteProject: void 0,
        selectedProject: E,
        useScopedProject: tt,
      }),
      (n[17] = E),
      (n[18] = et),
      (n[19] = tt),
      (n[20] = M))
    : (M = n[20]);
  let { target: N } = b(pt, M),
    { authMethod: nt } = a(),
    P = w(_t),
    at = w(gt),
    ot = b(ht, E),
    st = N.hostId !== i,
    ct;
  n[21] !== nt || n[22] !== v || n[23] !== st || n[24] !== N
    ? ((ct = {
        authMethod: nt,
        target: N,
        isRemoteProject: st,
        isResponseInProgress: v,
      }),
      (n[21] = nt),
      (n[22] = v),
      (n[23] = st),
      (n[24] = N),
      (n[25] = ct))
    : (ct = n[25]);
  let ut = b(lt, ct),
    ft = w(ye),
    F = s == null ? P && ot.useAsbDirect : s.useAsbDirect === !0,
    I;
  n[26] !== ft ||
  n[27] !== pe ||
  n[28] !== D ||
  n[29] !== N.hostId ||
  n[30] !== F
    ? ((I = pe),
      D != null && (I = ft ? c : N.hostId),
      (n[26] = ft),
      (n[27] = pe),
      (n[28] = D),
      (n[29] = N.hostId),
      (n[30] = F),
      (n[31] = I))
    : (I = n[31]);
  let L = I === `local` && !ft,
    R = L
      ? (l?.localPageContextDeveloperInstructions ??
        l?.pageContextDeveloperInstructions)
      : l?.pageContextDeveloperInstructions,
    yt = b(ee, I),
    z = p?.onSubmitStart,
    St = p?.isDockedTop,
    wt = p?.isMinimized,
    Tt;
  n[32] === C ? (Tt = n[33]) : ((Tt = O(C)), (n[32] = C), (n[33] = Tt));
  let H = Tt,
    U = H == null && Me == null && (T.value.persistentWorkspace == null || !Ce),
    { modelSettings: Nt } = Re(H),
    { serviceTierSettings: Pt } = je(H),
    Ft;
  n[34] !== I || n[35] !== Nt.model || n[36] !== C || n[37] !== Pt
    ? ((Ft = () => ({
        model: Nt.model,
        serviceTier: C.get(Ue, I) ? null : Pt.serviceTierForRequest,
      })),
      (n[34] = I),
      (n[35] = Nt.model),
      (n[36] = C),
      (n[37] = Pt),
      (n[38] = Ft))
    : (Ft = n[38]);
  let It = de(Ft),
    Lt;
  n[39] !== It ||
  n[40] !== x ||
  n[41] !== re ||
  n[42] !== z ||
  n[43] !== T ||
  n[44] !== C ||
  n[45] !== E ||
  n[46] !== y
    ? ((Lt = (e) =>
        y == null
          ? kt
          : xt(
              T,
              y,
              async (t) => {
                let n = () => {
                  if (
                    C.value.kind !== `local` ||
                    C.value.clientThreadId !== y.clientThreadId ||
                    ke(C) ||
                    x?.() === !1
                  )
                    throw new bt(`changed`);
                };
                (n(), re(), z?.(), n(), await e(t));
              },
              It,
              E,
              () => ke(C),
            )),
      (n[39] = It),
      (n[40] = x),
      (n[41] = re),
      (n[42] = z),
      (n[43] = T),
      (n[44] = C),
      (n[45] = E),
      (n[46] = y),
      (n[47] = Lt))
    : (Lt = n[47]);
  let Rt = Lt,
    zt;
  n[48] !== St || n[49] !== wt || n[50] !== S || n[51] !== Ve
    ? ((zt = () => (!S || wt || St ? 0 : le(f().reduce(Ot, 0), Ve))),
      (n[48] = St),
      (n[49] = wt),
      (n[50] = S),
      (n[51] = Ve),
      (n[52] = zt))
    : (zt = n[52]);
  let Bt = (0, B.useSyncExternalStore)(u, zt, Dt),
    Vt,
    Ht;
  (n[53] !== Bt || n[54] !== S || n[55] !== T
    ? ((Vt = () => {
        if (S) return (ze(T, Bt), () => ze(T, 0));
      }),
      (Ht = [Bt, S, T]),
      (n[53] = Bt),
      (n[54] = S),
      (n[55] = T),
      (n[56] = Vt),
      (n[57] = Ht))
    : ((Vt = n[56]), (Ht = n[57])),
    (0, B.useLayoutEffect)(Vt, Ht));
  let Ut;
  n[58] !== P || n[59] !== C || n[60] !== ot
    ? ((Ut = P
        ? (0, V.jsx)(vt, {
            cloudUsesLocalExecutor: !1,
            isLocalExecutorStarting: !1,
            runLocationState: ot.runLocation,
            onRunLocationChange: (e) => C.set(Ke, e),
          })
        : void 0),
      (n[58] = P),
      (n[59] = C),
      (n[60] = ot),
      (n[61] = Ut))
    : (Ut = n[61]);
  let W = Ut,
    Wt;
  n[62] !== ce ||
  n[63] !== s ||
  n[64] !== k ||
  n[65] !== U ||
  n[66] !== v ||
  n[67] !== P ||
  n[68] !== ut ||
  n[69] !== D ||
  n[70] !== p ||
  n[71] !== E ||
  n[72] !== F ||
  n[73] !== W
    ? ((Wt = s ?? {
        ...it(p),
        aboveComposerContent: ce,
        aboveComposerContentLayout: `header`,
        composerModeAvailability: P ? dt : ut,
        useAsbDirect: F,
        hideRunLocationDropdownOverride: P,
        homeLeadingControl: U ? void 0 : W,
        defaultCwd: E == null ? `~` : void 0,
        isResponseInProgress: v,
        newConversationNavigation: `stay`,
        selectedProject: E,
        onProjectChange: D,
        placeholderText: k.formatMessage({
          id: `quickChat.genericComposerPlaceholder`,
          defaultMessage: `Ask anything…`,
          description: `Placeholder for the shared floating chat composer when no Page is selected`,
        }),
      }),
      (n[62] = ce),
      (n[63] = s),
      (n[64] = k),
      (n[65] = U),
      (n[66] = v),
      (n[67] = P),
      (n[68] = ut),
      (n[69] = D),
      (n[70] = p),
      (n[71] = E),
      (n[72] = F),
      (n[73] = W),
      (n[74] = Wt))
    : (Wt = n[74]);
  let G = Wt,
    K;
  n[75] !== U ||
  n[76] !== Oe ||
  n[77] !== at ||
  n[78] !== P ||
  n[79] !== D ||
  n[80] !== E ||
  n[81] !== N.cwd ||
  n[82] !== N.hostId ||
  n[83] !== W
    ? ((K =
        U && at
          ? {
              kind: `home`,
              mode: P ? `work` : void 0,
              showUtilityBarWhenCompact: !0,
              chrome: P
                ? {
                    actionBarControls: (0, V.jsx)(At, {
                      cwd: N.cwd ?? `~`,
                      hostId: N.hostId,
                      selectedProject: E,
                      onProjectChange: D,
                    }),
                    actionBarPosition: `above`,
                    actionBarVisible: !Oe,
                    actionBarTrailingControls: W,
                  }
                : void 0,
            }
          : { kind: `thread` }),
      (n[75] = U),
      (n[76] = Oe),
      (n[77] = at),
      (n[78] = P),
      (n[79] = D),
      (n[80] = E),
      (n[81] = N.cwd),
      (n[82] = N.hostId),
      (n[83] = W),
      (n[84] = K))
    : (K = n[84]);
  let Gt = U && at && !P && !Oe,
    Kt = Se === `content` || l != null || G.disableAutoFocus,
    qt = l == null ? void 0 : `page`,
    Jt = m || s?.isThreadHistoryLoading,
    q;
  n[85] !== G || n[86] !== l || n[87] !== k
    ? ((q =
        l == null
          ? G.placeholderText
          : (l.composerPlaceholder ??
            k.formatMessage({
              id: `codex.page.chat.placeholder`,
              defaultMessage: `Work with this page…`,
              description: `Placeholder in the floating Page chat composer`,
            }))),
      (n[85] = G),
      (n[86] = l),
      (n[87] = k),
      (n[88] = q))
    : (q = n[88]);
  let Yt = l == null ? void 0 : `page_composer`,
    J;
  n[89] !== l || n[90] !== R
    ? ((J = () =>
        l == null
          ? null
          : {
              codex_apps_active_page: {
                kind: `application`,
                value: [
                  `The following Page is selected for this message. It may differ from the Page selected for earlier messages.`,
                  R,
                  l.getAdditionalUserContext?.() ??
                    (l.documentType == null
                      ? void 0
                      : `The user's current document view was unavailable when they sent this message.`),
                ].filter(Et).join(`

`),
              },
            }),
      (n[89] = l),
      (n[90] = R),
      (n[91] = J))
    : (J = n[91]);
  let Y;
  n[92] !== yt ||
  n[93] !== l ||
  n[94] !== R ||
  n[95] !== y ||
  n[96] !== He?.existingThreadVoiceEnabled
    ? ((Y =
        y != null &&
        l != null &&
        R != null &&
        ge(y.clientThreadId) &&
        He?.existingThreadVoiceEnabled &&
        xe(yt)
          ? { ...y, clientThreadId: y.clientThreadId, developerInstructions: R }
          : void 0),
      (n[92] = yt),
      (n[93] = l),
      (n[94] = R),
      (n[95] = y),
      (n[96] = He?.existingThreadVoiceEnabled),
      (n[97] = Y))
    : (Y = n[97]);
  let Xt =
      l == null || T.value.persistentWorkspace != null
        ? void 0
        : `page:${l.sourceId}`,
    X;
  n[98] !== j ||
  n[99] !== l?.documentType ||
  n[100] !== I ||
  n[101] !== x ||
  n[102] !== C ||
  n[103] !== y
    ? ((X = async (e) => {
        if (y == null) return;
        let t = Fe.current.get(y),
          n = () => C.get(Te) === y.accountId && C.get(ie) === t;
        if (
          !n() ||
          (l?.documentType != null && x?.() === !1) ||
          (I === `local` && (await j.current?.activate(e)), !n())
        )
          throw new bt(`changed`);
      }),
      (n[98] = j),
      (n[99] = l?.documentType),
      (n[100] = I),
      (n[101] = x),
      (n[102] = C),
      (n[103] = y),
      (n[104] = X))
    : (X = n[104]);
  let Z;
  n[105] !== o ||
  n[106] !== j ||
  n[107] !== l ||
  n[108] !== I ||
  n[109] !== k ||
  n[110] !== x ||
  n[111] !== C ||
  n[112] !== y ||
  n[113] !== L
    ? ((Z = async (e, n) => {
        if (
          (y != null && O(C) == null && Fe.current.set(y, C.get(ie)),
          l == null || y == null)
        )
          return e;
        if (x?.() === !1) throw new bt(`changed`);
        let r = {
          ...e,
          firstTurnConfigOverrides: {
            ...e.firstTurnConfigOverrides,
            [`features.${ue}`]: !0,
            ...Ct(),
          },
        };
        if (
          e.cloudThreadPrototype ||
          I !== `local` ||
          (l.documentType !== `granola_workbook` &&
            l.documentType !== `granola_presentation` &&
            l.documentType !== `granola_whiteboard`)
        )
          return r;
        let i = k.formatMessage({
          id: `codex.page.artifactSession.editingUnavailable`,
          defaultMessage: `Document editing is unavailable. Restart or update the app, then try again.`,
          description: `Error before sending a Canvas, Sheet, or Presentation chat message when the app's editing runtime cannot connect to the document. The user should restart or update the app before retrying.`,
        });
        if (n?.executionMode === `worktree` || t.artifactSessions == null) {
          if (L) throw Error(i);
          return r;
        }
        let a = (e) => {
            let t = C.get(De);
            if (
              !(x == null
                ? t?.accountId === y.accountId &&
                  t.pageId === y.pageId &&
                  t.sourceId === y.sourceId &&
                  t.clientThreadId === y.clientThreadId
                : x()) ||
              (e != null &&
                (O(C) ??
                  (x == null ? t?.conversationId : y.conversationId) ??
                  (ge(y.clientThreadId)
                    ? C.get(ne, y.clientThreadId)
                    : null)) !== e)
            )
              throw new bt(`changed`);
          },
          {
            createPageArtifactSessionBinding: s,
            getPageArtifactSessionContext: ee,
          } = await Mt();
        a();
        let c = j.current;
        c ??
          ((c = s(C, { ...y, validateCurrent: a }, l.documentType)),
          o == null ? (A.current = c) : (o.current = c));
        let u = await c.prepare();
        if (u == null) {
          if (l.documentType === `granola_presentation` && !L)
            return (
              c.dispose(),
              o == null ? (A.current = null) : (o.current = null),
              r
            );
          throw Error(i);
        }
        let {
            artifactRef: d,
            canUploadVisualization: f,
            canUploadImage: p,
            canvasSkillPath: m,
          } = u,
          h = O(C);
        return (
          h != null && (await c.activate(h)),
          {
            ...r,
            additionalContext: {
              ...r.additionalContext,
              codex_apps_page_artifact: {
                kind: `application`,
                value: ee(l.documentType, d, f, p, m),
              },
            },
          }
        );
      }),
      (n[105] = o),
      (n[106] = j),
      (n[107] = l),
      (n[108] = I),
      (n[109] = k),
      (n[110] = x),
      (n[111] = C),
      (n[112] = y),
      (n[113] = L),
      (n[114] = Z))
    : (Z = n[114]);
  let Zt = s?.submitDisabled || l?.disableSubmit || (l != null && $e) || m || g,
    Q;
  n[115] !== s || n[116] !== z || n[117] !== C
    ? ((Q =
        O(C) == null
          ? void 0
          : () => {
              (s?.onLocalSubmitStart?.(), z?.());
            }),
      (n[115] = s),
      (n[116] = z),
      (n[117] = C),
      (n[118] = Q))
    : (Q = n[118]);
  let $;
  n[119] !== G ||
  n[120] !== h ||
  n[121] !== te ||
  n[122] !== z ||
  n[123] !== R ||
  n[124] !== Rt ||
  n[125] !== Gt ||
  n[126] !== Kt ||
  n[127] !== qt ||
  n[128] !== Jt ||
  n[129] !== q ||
  n[130] !== Yt ||
  n[131] !== J ||
  n[132] !== Y ||
  n[133] !== Xt ||
  n[134] !== X ||
  n[135] !== Z ||
  n[136] !== Zt ||
  n[137] !== Q
    ? (($ = (0, V.jsx)(rt, {
        ...G,
        composerLayoutMode: `auto-single-line`,
        showUtilityBar: Gt,
        showWorkspaceDropdownInUtilityBar: !0,
        disableAutoFocus: Kt,
        isThreadResuming: h,
        atMentionRankingContext: qt,
        isThreadHistoryLoading: Jt,
        placeholderText: q,
        additionalDeveloperInstructions: R,
        defaultTurnTrigger: Yt,
        captureSubmissionAdditionalContext: J,
        realtimeVoicePageCompanion: Y,
        registerSubmitHandler: Rt,
        annotationSubmitTarget: Xt,
        beforeFirstTurn: X,
        prepareLocalSubmit: Z,
        submitDisabled: Zt,
        onLocalConversationCreated: te,
        onRealtimeStart: z,
        onLocalSubmitStart: Q,
        onPendingThreadCreated: z,
      })),
      (n[119] = G),
      (n[120] = h),
      (n[121] = te),
      (n[122] = z),
      (n[123] = R),
      (n[124] = Rt),
      (n[125] = Gt),
      (n[126] = Kt),
      (n[127] = qt),
      (n[128] = Jt),
      (n[129] = q),
      (n[130] = Yt),
      (n[131] = J),
      (n[132] = Y),
      (n[133] = Xt),
      (n[134] = X),
      (n[135] = Z),
      (n[136] = Zt),
      (n[137] = Q),
      (n[138] = $))
    : ($ = n[138]);
  let Qt;
  return (
    n[139] !== K || n[140] !== $
      ? ((Qt = (0, V.jsx)(mt, { placement: K, children: $ })),
        (n[139] = K),
        (n[140] = $),
        (n[141] = Qt))
      : (Qt = n[141]),
    Qt
  );
}
function Et(e) {
  return !!e;
}
function Dt() {
  return 0;
}
function Ot(e, t) {
  return Math.max(e, window.innerHeight - t.top);
}
function kt() {}
function At(e) {
  let t = (0, jt.c)(22),
    { cwd: n, hostId: r, selectedProject: i, onProjectChange: a } = e,
    o = fe(we),
    ee = Se(),
    c = w(s),
    l = w(He),
    u = b(Pe, `composer.openProjectPicker`),
    d;
  t[0] === o ? (d = t[1]) : ((d = (e) => o.set(He, e)), (t[0] = o), (t[1] = d));
  let f = d,
    p;
  t[2] === f ? (p = t[3]) : ((p = () => f(!0)), (t[2] = f), (t[3] = p));
  let m = !c,
    h;
  (t[4] === m ? (h = t[5]) : ((h = { enabled: m }), (t[4] = m), (t[5] = h)),
    Fe(`composer.openProjectPicker`, p, h));
  let g;
  t[6] !== l ||
  t[7] !== c ||
  t[8] !== f ||
  t[9] !== a ||
  t[10] !== o ||
  t[11] !== i?.projectId ||
  t[12] !== u
    ? ((g =
        !c &&
        (a == null
          ? (0, V.jsx)(at, {
              projectId: i?.projectId,
              menuOpen: l,
              onMenuOpenChange: f,
              shortcut: u,
              subtleHover: !0,
            })
          : (0, V.jsx)(ot, {
              activeProjectIdOverride:
                a == null ? void 0 : (i?.projectId ?? null),
              allowLocalProjectActions: !0,
              allowRemoteProjects: !0,
              isOpen: l,
              onOpenChange: f,
              onProjectSelected:
                a == null
                  ? void 0
                  : (e) => {
                      (ft(o), a(e));
                    },
              shortcut: u,
              variant: `home`,
            }))),
      (t[6] = l),
      (t[7] = c),
      (t[8] = f),
      (t[9] = a),
      (t[10] = o),
      (t[11] = i?.projectId),
      (t[12] = u),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] !== ee || t[15] !== n || t[16] !== r || t[17] !== o.value.clientThreadId
    ? ((_ = (0, V.jsx)(I, {
        composerController: ee,
        conversationId: o.value.clientThreadId,
        cwd: n,
        hostId: r,
        isLocalWorkComposer: !0,
      })),
      (t[14] = ee),
      (t[15] = n),
      (t[16] = r),
      (t[17] = o.value.clientThreadId),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== g || t[20] !== _
      ? ((v = (0, V.jsxs)(V.Fragment, { children: [g, _] })),
        (t[19] = g),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
var jt, B, V, Mt;
function H() {
  return (H = e(() => {
    ((jt = S()),
      ce(),
      C(),
      d(),
      (B = x()),
      p(),
      te(),
      ae(),
      pe(),
      h(),
      he(),
      P(),
      Ve(),
      qe(),
      j(),
      Oe(),
      tt(),
      M(),
      nt(),
      et(),
      ut(),
      ct(),
      F(),
      st(),
      Le(),
      Me(),
      N(),
      Xe(),
      k(),
      $e(),
      Ae(),
      We(),
      Ye(),
      R(),
      yt(),
      St(),
      z(),
      o(),
      D(),
      E(),
      oe(),
      T(),
      Ie(),
      m(),
      v(),
      y(),
      l(),
      A(),
      Qe(),
      Ce(),
      re(),
      Je(),
      L(),
      (V = se()),
      n(),
      (Mt = () =>
        g(
          () => import(`./artifact-session-binding-caf50c0f9ba1.js`),
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
          ]),
          import.meta.url,
        )));
  }))();
}
export { H as n, wt as t };
//# sourceMappingURL=page-codex-quick-chat-composer-e20ac464e72b.js.map
