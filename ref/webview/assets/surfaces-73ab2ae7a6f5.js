import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BKt as t,
  GJt as n,
  Hpt as r,
  IKt as i,
  KJt as a,
  Vpt as o,
  _7t as s,
  cfn as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  y7t as p,
} from "./app-shared-122c56612a72.js";
import {
  AMt as m,
  Akn as ee,
  CFt as te,
  EFt as h,
  FMt as ne,
  MMt as g,
  NMt as _,
  PMt as v,
  SFt as y,
  TFt as b,
  Wxn as x,
  _Ft as re,
  aFt as ie,
  eFt as ae,
  iAn as oe,
  iFt as S,
  tFt as se,
  uAn as ce,
  zkn as le,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as C,
  i as ue,
  n as de,
  o as w,
  r as fe,
  s as pe,
  t as me,
} from "./share-conversation-action-b06764040cdb.js";
import {
  n as T,
  t as he,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import {
  r as E,
  t as ge,
} from "./codex-app-home-beacon-announcement-8828de76f128.js";
import { n as D, t as _e } from "./chatgpt-temporary-chat-ui-d3b03cd98fd3.js";
function ve(e) {
  let r = (0, xe.c)(90),
    {
      actionOverrides: i,
      allowConversationSharing: a,
      allowExternalActions: c,
      allowRemoteImages: l,
      conversationId: u,
      getActionOverride: f,
      isCompetingModalOpen: _,
      isTemporaryChat: y,
      onComposerText: x,
      onStartVoice: S,
    } = e,
    C = d(n),
    w = (0, k.useRef)(null),
    [pe, T] = (0, k.useState)(null),
    E;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = new WeakSet()), (r[0] = E))
    : (E = r[0]);
  let D = (0, k.useRef)(E),
    _e = p(te),
    ve = p(b),
    O = s(ee, u),
    j = s(m, O ?? u),
    Se = s(le, u),
    M = s(oe, u),
    N;
  r[1] === M ? (N = r[2]) : ((N = ce(M)), (r[1] = M), (r[2] = N));
  let Ce = N,
    we = t(),
    Te = null;
  j != null && (ae(j.beacon) || se(j.beacon)) && (Te = j.beacon);
  let Ee =
      j?.eventMetadata.messageId == null
        ? O != null && j?.eventMetadata.conversationId === O
        : j.eventMetadata.messageId === Se,
    P = Ee && j != null ? j.eventMetadata : null,
    F = P?.messageId ?? P?.conversationId ?? void 0,
    De =
      P?.suppressLifecycle !== !0 &&
      h({
        activeClaims: _e,
        isPageContextUpsellSuppressionEnabled: ve,
        responseLeafId: F,
      }),
    I = Ee ? Te : null,
    Oe = j != null && pe === j,
    L = I != null && (!De || Oe) ? I : null,
    ke = L != null && ue(L.action_items),
    Ae = s(me, ke ? u : null),
    R;
  r[3] !== I || r[4] !== P
    ? ((R = I == null || P == null ? null : be(I, P)),
      (r[3] = I),
      (r[4] = P),
      (r[5] = R))
    : (R = r[5]);
  let z = R,
    B = L == null ? null : z,
    V = _ || we,
    H;
  r[6] === C
    ? (H = r[7])
    : ((H = (e) => {
        D.current.has(e.state) ||
          (D.current.add(e.state),
          w.current?.state === e.state &&
            ((w.current = null), T((t) => (t === e.state ? null : t))),
          ie(C, {
            action: `closed_without_dismiss`,
            beacon: e.beacon,
            ...e.analyticsContext,
          }),
          v(C, e.conversationId, e.state));
      }),
      (r[6] = C),
      (r[7] = H));
  let U = H,
    W;
  r[8] === U
    ? (W = r[9])
    : ((W = (e) => {
        U(e);
      }),
      (r[8] = U),
      (r[9] = W));
  let G = (0, k.useEffectEvent)(W),
    je = (0, k.useRef)(0),
    K;
  r[10] === G
    ? (K = r[11])
    : ((K = (e) => {
        if (je.current !== e) return;
        let t = w.current;
        t != null && G(t);
      }),
      (r[10] = G),
      (r[11] = K));
  let Me = (0, k.useEffectEvent)(K),
    q;
  r[12] === Me
    ? (q = r[13])
    : ((q = () => {
        let e = (je.current += 1);
        return () => {
          queueMicrotask(() => {
            Me(e);
          });
        };
      }),
      (r[12] = Me),
      (r[13] = q));
  let J;
  (r[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = []), (r[14] = J))
    : (J = r[14]),
    (0, k.useEffect)(q, J));
  let Y;
  r[15] !== j || r[16] !== z || r[17] !== G || r[18] !== V
    ? ((Y = () => {
        let e = w.current;
        e != null &&
          (V || e.state !== j || z == null || e.presentationKey !== z) &&
          G(e);
      }),
      (r[15] = j),
      (r[16] = z),
      (r[17] = G),
      (r[18] = V),
      (r[19] = Y))
    : (Y = r[19]);
  let Ne;
  if (
    (r[20] !== j || r[21] !== z || r[22] !== V
      ? ((Ne = [j, z, V]), (r[20] = j), (r[21] = z), (r[22] = V), (r[23] = Ne))
      : (Ne = r[23]),
    (0, k.useEffect)(Y, Ne),
    L == null || P == null || B == null || j == null || V)
  )
    return null;
  let Pe;
  r[24] !== j.eventMetadata.suppressLifecycle || r[25] !== j.productExperience
    ? ((Pe = {
        placement: `in_conversation`,
        productExperience: j.productExperience,
        suppressLifecycle: j.eventMetadata.suppressLifecycle,
        treatment: `modal`,
      }),
      (r[24] = j.eventMetadata.suppressLifecycle),
      (r[25] = j.productExperience),
      (r[26] = Pe))
    : (Pe = r[26]);
  let X = Pe,
    Fe;
  r[27] !== X || r[28] !== j || r[29] !== u || r[30] !== B || r[31] !== L
    ? ((Fe = {
        analyticsContext: X,
        beacon: L,
        conversationId: u,
        state: j,
        presentationKey: B,
      }),
      (r[27] = X),
      (r[28] = j),
      (r[29] = u),
      (r[30] = B),
      (r[31] = L),
      (r[32] = Fe))
    : (Fe = r[32]);
  let Ie = Fe,
    Le;
  r[33] !== j || r[34] !== u || r[35] !== C
    ? ((Le = () => {
        !D.current.has(j) &&
          g(C, u, j) &&
          (D.current.add(j),
          w.current?.state === j &&
            ((w.current = null), T((e) => (e === j ? null : e))));
      }),
      (r[33] = j),
      (r[34] = u),
      (r[35] = C),
      (r[36] = Le))
    : (Le = r[36]);
  let Re = Le,
    ze;
  r[37] !== X || r[38] !== j || r[39] !== u || r[40] !== C || r[41] !== L
    ? ((ze = (e) => {
        !D.current.has(j) &&
          v(C, u, j) &&
          (D.current.add(j),
          w.current?.state === j &&
            ((w.current = null), T((e) => (e === j ? null : e))),
          ae(L) &&
            e.type !== `copy` &&
            e.action_v2.action_enum !== `open_connector_oauth_modal` &&
            e.action_v2.action_enum !== `open_pca_connector_auth_modal` &&
            ie(C, { action: `closed_without_dismiss`, beacon: L, ...X }));
      }),
      (r[37] = X),
      (r[38] = j),
      (r[39] = u),
      (r[40] = C),
      (r[41] = L),
      (r[42] = ze))
    : (ze = r[42]);
  let Be = ze,
    Ve;
  r[43] !== j || r[44] !== u || r[45] !== C
    ? ((Ve = () => {
        (D.current.add(j),
          w.current?.state === j && (w.current = null),
          T((e) => (e === j ? null : e)),
          ne(C, u, j));
      }),
      (r[43] = j),
      (r[44] = u),
      (r[45] = C),
      (r[46] = Ve))
    : (Ve = r[46]);
  let He = Ve,
    Ue = a && c && !y && !Ce,
    Z;
  r[47] !== C || r[48] !== O || r[49] !== Ue
    ? ((Z = de({ scope: C, canShare: Ue, conversationId: O })),
      (r[47] = C),
      (r[48] = O),
      (r[49] = Ue),
      (r[50] = Z))
    : (Z = r[50]);
  let We;
  r[51] !== i || r[52] !== Z
    ? ((We = { ...i, share_conversation: Z }),
      (r[51] = i),
      (r[52] = Z),
      (r[53] = We))
    : (We = r[53]);
  let Q = We,
    Ge;
  r[54] !== Q || r[55] !== f || r[56] !== Ae
    ? ((Ge = (e) =>
        fe({
          action: e,
          getActionOverride: f,
          shareConversationEligible: Ae,
          shareConversationOverride: Q.share_conversation,
        })),
      (r[54] = Q),
      (r[55] = f),
      (r[56] = Ae),
      (r[57] = Ge))
    : (Ge = r[57]);
  let Ke = Ge,
    qe;
  r[58] !== X ||
  r[59] !== j ||
  r[60] !== u ||
  r[61] !== B ||
  r[62] !== F ||
  r[63] !== C ||
  r[64] !== L ||
  r[65] !== P?.suppressLifecycle
    ? ((qe = () => {
        (P?.suppressLifecycle !== !0 &&
          new re(C).shouldSuppressBeaconUI({ responseLeafId: F })) ||
          ((w.current = {
            analyticsContext: X,
            beacon: L,
            conversationId: u,
            state: j,
            presentationKey: B,
          }),
          T(j));
      }),
      (r[58] = X),
      (r[59] = j),
      (r[60] = u),
      (r[61] = B),
      (r[62] = F),
      (r[63] = C),
      (r[64] = L),
      (r[65] = P?.suppressLifecycle),
      (r[66] = qe))
    : (qe = r[66]);
  let Je = qe,
    Ye = `conversation-beacon:${u}:${B}`,
    $;
  r[67] !== c ||
  r[68] !== l ||
  r[69] !== X ||
  r[70] !== U ||
  r[71] !== Q ||
  r[72] !== u ||
  r[73] !== Ke ||
  r[74] !== Re ||
  r[75] !== Je ||
  r[76] !== Be ||
  r[77] !== He ||
  r[78] !== Oe ||
  r[79] !== x ||
  r[80] !== S ||
  r[81] !== Ie ||
  r[82] !== B ||
  r[83] !== O ||
  r[84] !== L ||
  r[85] !== P
    ? (($ = (e) =>
        (0, A.jsx)(
          ge,
          {
            accountId: O ?? u,
            actionOverrides: Q,
            allowExternalActions: c,
            allowRemoteImages: l,
            analyticsContext: X,
            beacon: L,
            eventMetadata: P,
            getActionOverride: Ke,
            onActionComplete: Be,
            onComposerText: x,
            onDismiss: Re,
            onUnsupported: He,
            onModalOpen: () => {
              (e(), Je());
            },
            pcaConversationId: o(u),
            preserveOpenPageContextPresentation: Oe,
            onStartVoice: S,
            renderPresentation: (e) => {
              let { content: t, supportStatus: n } = e;
              return (0, A.jsx)(ye, {
                closeWithoutDismiss: U,
                openPresentation: Ie,
                openPresentationRef: w,
                supportStatus: n,
                terminalPresentationStatesRef: D,
                children: t,
              });
            },
          },
          B,
        )),
      (r[67] = c),
      (r[68] = l),
      (r[69] = X),
      (r[70] = U),
      (r[71] = Q),
      (r[72] = u),
      (r[73] = Ke),
      (r[74] = Re),
      (r[75] = Je),
      (r[76] = Be),
      (r[77] = He),
      (r[78] = Oe),
      (r[79] = x),
      (r[80] = S),
      (r[81] = Ie),
      (r[82] = B),
      (r[83] = O),
      (r[84] = L),
      (r[85] = P),
      (r[86] = $))
    : ($ = r[86]);
  let Xe;
  return (
    r[87] !== Ye || r[88] !== $
      ? ((Xe = (0, A.jsx)(he, {
          source: `conversation`,
          candidate: {
            id: Ye,
            waitsForPresentation: !0,
            status: `eligible`,
            render: $,
          },
        })),
        (r[87] = Ye),
        (r[88] = $),
        (r[89] = Xe))
      : (Xe = r[89]),
    Xe
  );
}
function ye(e) {
  let t = (0, xe.c)(9),
    {
      children: n,
      closeWithoutDismiss: r,
      openPresentation: i,
      openPresentationRef: a,
      supportStatus: o,
      terminalPresentationStatesRef: s,
    } = e,
    c = (0, k.useRef)(0),
    l,
    u;
  (t[0] !== r || t[1] !== i || t[2] !== a || t[3] !== o || t[4] !== s
    ? ((l = () => {
        let e = (c.current += 1);
        if (o === `unsupported`) {
          (s.current.add(i.state),
            a.current?.state === i.state && (a.current = null));
          return;
        }
        if (
          o !== `supported` ||
          s.current.has(i.state) ||
          a.current?.state === i.state
        )
          return;
        let t = a.current;
        return (
          t != null && r(t),
          (a.current = i),
          () => {
            queueMicrotask(() => {
              O(c, e) && r(i);
            });
          }
        );
      }),
      (u = [r, i, a, o, s]),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = l),
      (t[6] = u))
    : ((l = t[5]), (u = t[6])),
    (0, k.useEffect)(l, u));
  let d;
  return (
    t[7] === n
      ? (d = t[8])
      : ((d = n == null ? null : (0, A.jsx)(A.Fragment, { children: n })),
        (t[7] = n),
        (t[8] = d)),
    d
  );
}
function O(e, t) {
  return e.current === t;
}
function be(e, t) {
  return JSON.stringify([e.beacon_id, t.conversationId, t.messageId]);
}
var xe, k, A;
function j() {
  return (j = e(() => {
    ((xe = f()),
      u(),
      (k = c()),
      T(),
      S(),
      E(),
      i(),
      y(),
      a(),
      r(),
      x(),
      C(),
      _(),
      (A = l()));
  }))();
}
function Se(e) {
  let t = (0, M.c)(22),
    {
      actionOverrides: r,
      allowConversationSharing: i,
      allowExternalActions: a,
      allowRegeneration: s,
      allowRemoteImages: c,
      conversationId: l,
      getActionOverride: u,
      isTemporaryChat: f,
      onComposerText: p,
      onStartVoice: m,
      regenerationModelSlug: ee,
    } = e,
    te = s === void 0 || s,
    h = ee === void 0 ? null : ee,
    ne = d(n),
    g;
  t[0] !== te || t[1] !== l || t[2] !== f || t[3] !== h || t[4] !== ne
    ? ((g = te
        ? w({
            scope: ne,
            allowedModelSlug: h,
            conversationId: o(l),
            isTemporaryChat: f,
          })
        : void 0),
      (t[0] = te),
      (t[1] = l),
      (t[2] = f),
      (t[3] = h),
      (t[4] = ne),
      (t[5] = g))
    : (g = t[5]);
  let _;
  t[6] !== r || t[7] !== g
    ? ((_ = { ...r, regenerate: g }), (t[6] = r), (t[7] = g), (t[8] = _))
    : (_ = t[8]);
  let v = _,
    y;
  t[9] !== i ||
  t[10] !== a ||
  t[11] !== c ||
  t[12] !== v ||
  t[13] !== l ||
  t[14] !== u ||
  t[15] !== f ||
  t[16] !== p ||
  t[17] !== m
    ? ((y = () =>
        (0, N.jsx)(ve, {
          actionOverrides: v,
          allowConversationSharing: i,
          allowExternalActions: a,
          allowRemoteImages: c,
          conversationId: l,
          getActionOverride: u,
          isCompetingModalOpen: !1,
          isTemporaryChat: f,
          onComposerText: p,
          onStartVoice: m,
        })),
      (t[9] = i),
      (t[10] = a),
      (t[11] = c),
      (t[12] = v),
      (t[13] = l),
      (t[14] = u),
      (t[15] = f),
      (t[16] = p),
      (t[17] = m),
      (t[18] = y))
    : (y = t[18]);
  let b;
  return (
    t[19] !== f || t[20] !== y
      ? ((b = (0, N.jsx)(_e, { isTemporaryChat: f, children: y })),
        (t[19] = f),
        (t[20] = y),
        (t[21] = b))
      : (b = t[21]),
    b
  );
}
var M, N;
function Ce() {
  return (Ce = e(() => {
    ((M = f()), u(), a(), D(), r(), j(), pe(), (N = l()));
  }))();
}
Ce();
export { Se as ChatGptConversationBeaconSurfaces };
//# sourceMappingURL=surfaces-73ab2ae7a6f5.js.map
