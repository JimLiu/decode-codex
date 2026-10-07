import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  GJt as n,
  HE as r,
  KJt as i,
  Oin as a,
  Rin as o,
  UPt as s,
  VE as c,
  Y5t as l,
  YPt as u,
  Zft as d,
  _7t as f,
  cfn as p,
  cft as m,
  dkt as ee,
  eln as h,
  f7t as te,
  i7t as ne,
  kDt as re,
  m7t as ie,
  mkt as ae,
  oft as oe,
  sfn as g,
  t7t as se,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  AMt as ce,
  Akn as le,
  FMt as ue,
  MMt as de,
  NMt as fe,
  OFt as v,
  PMt as pe,
  Wxn as y,
  XPt as b,
  aFt as me,
  hFt as he,
  iAn as ge,
  iFt as x,
  kFt as _e,
  nZt as ve,
  tZt as ye,
  uAn as be,
} from "./app-initial-69cd8dbddec5.js";
import {
  Gv as xe,
  Mr as S,
  Nr as C,
  Vv as w,
  _v as Se,
  dv as Ce,
  hv as T,
  uv as we,
  vv as Te,
  yv as E,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as Ee,
  i as De,
  n as Oe,
  o as D,
  r as ke,
  s as Ae,
  t as je,
} from "./share-conversation-action-b06764040cdb.js";
import {
  a as Me,
  c as Ne,
  i as Pe,
  l as Fe,
  n as Ie,
  o as Le,
  r as Re,
  s as O,
  t as ze,
} from "./pca-connector-eligibility-62cb9543634a.js";
import { n as Be, t as Ve } from "./actions-8e17a2020b24.js";
import { n as k, t as He } from "./pca-connector-action-5b619dd5f9f5.js";
function A(e) {
  let t = (0, M.c)(5),
    { conversationId: n, messageIds: r } = e,
    i = (0, N.useContext)(S),
    a = f(le, n),
    o = f(ce, a ?? n),
    s = o?.eventMetadata.messageId;
  if (o == null || !b(o.beacon) || s == null || !r.includes(s) || i == null)
    return null;
  let c;
  return (
    t[0] !== o || t[1] !== i || t[2] !== n || t[3] !== a
      ? ((c = (0, P.jsx)(j, {
          binding: i,
          beacon: o.beacon,
          beaconState: o,
          conversationId: n,
          serverConversationId: a,
        })),
        (t[0] = o),
        (t[1] = i),
        (t[2] = n),
        (t[3] = a),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
function j(e) {
  let t = (0, M.c)(27),
    {
      binding: r,
      beacon: i,
      beaconState: a,
      conversationId: o,
      serverConversationId: s,
    } = e,
    c = ie(n),
    l = (0, N.useSyncExternalStore)(r.subscribe, r.getSnapshot, r.getSnapshot);
  if (l?.conversationId !== o) return null;
  let u;
  t[0] !== a.beacon.beacon_id ||
  t[1] !== a.eventMetadata.conversationId ||
  t[2] !== a.eventMetadata.messageId
    ? ((u = JSON.stringify([
        a.beacon.beacon_id,
        a.eventMetadata.conversationId,
        a.eventMetadata.messageId,
      ])),
      (t[0] = a.beacon.beacon_id),
      (t[1] = a.eventMetadata.conversationId),
      (t[2] = a.eventMetadata.messageId),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] !== l.allowRegeneration ||
  t[5] !== l.isTemporaryChat ||
  t[6] !== l.regenerationModelSlug ||
  t[7] !== o ||
  t[8] !== c
    ? ((d =
        l.allowRegeneration === !1
          ? void 0
          : D({
              scope: c,
              allowedModelSlug: l.regenerationModelSlug,
              conversationId: o,
              isTemporaryChat: l.isTemporaryChat,
            })),
      (t[4] = l.allowRegeneration),
      (t[5] = l.isTemporaryChat),
      (t[6] = l.regenerationModelSlug),
      (t[7] = o),
      (t[8] = c),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== l.actionOverrides || t[11] !== d
    ? ((f = { ...l.actionOverrides, regenerate: d }),
      (t[10] = l.actionOverrides),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== i ||
    t[14] !== a ||
    t[15] !== l.allowConversationSharing ||
    t[16] !== l.allowExternalActions ||
    t[17] !== l.allowRemoteImages ||
    t[18] !== l.getActionOverride ||
    t[19] !== l.isTemporaryChat ||
    t[20] !== l.onComposerText ||
    t[21] !== l.onStartVoice ||
    t[22] !== o ||
    t[23] !== s ||
    t[24] !== u ||
    t[25] !== f
      ? ((p = (0, P.jsx)(
          Ue,
          {
            actionOverrides: f,
            allowConversationSharing: l.allowConversationSharing,
            allowExternalActions: l.allowExternalActions,
            allowRemoteImages: l.allowRemoteImages,
            beacon: i,
            beaconState: a,
            conversationId: o,
            eventMetadata: a.eventMetadata,
            getActionOverride: l.getActionOverride,
            isTemporaryChat: l.isTemporaryChat,
            serverConversationId: s,
            onComposerText: l.onComposerText,
            onStartVoice: l.onStartVoice,
          },
          u,
        )),
        (t[13] = i),
        (t[14] = a),
        (t[15] = l.allowConversationSharing),
        (t[16] = l.allowExternalActions),
        (t[17] = l.allowRemoteImages),
        (t[18] = l.getActionOverride),
        (t[19] = l.isTemporaryChat),
        (t[20] = l.onComposerText),
        (t[21] = l.onStartVoice),
        (t[22] = o),
        (t[23] = s),
        (t[24] = u),
        (t[25] = f),
        (t[26] = p))
      : (p = t[26]),
    p
  );
}
function Ue(e) {
  let t = (0, M.c)(65),
    {
      actionOverrides: r,
      allowConversationSharing: i,
      allowExternalActions: a,
      allowRemoteImages: s,
      beacon: l,
      beaconState: p,
      conversationId: m,
      eventMetadata: h,
      getActionOverride: te,
      isTemporaryChat: ae,
      serverConversationId: g,
      onComposerText: le,
      onStartVoice: fe,
    } = e,
    v = ie(n),
    y = o(),
    b = _(ee),
    x = b.authenticatedAccountId,
    ve = b.userId,
    S;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { name: `chatgpt.workspace-discovery` }), (t[0] = S))
    : (S = t[0]);
  let C = f(l.action_items.some(xe) ? c : null, S),
    w;
  t[1] === l.action_items
    ? (w = t[2])
    : ((w = l.action_items.some(Ge)), (t[1] = l.action_items), (t[2] = w));
  let T = w,
    E;
  t[3] === l.action_items
    ? (E = t[4])
    : ((E = l.action_items.some(We)), (t[3] = l.action_items), (t[4] = E));
  let Ee = E,
    D;
  t[5] === T ? (D = t[6]) : ((D = { enabled: T }), (t[5] = T), (t[6] = D));
  let { data: Ae, isError: Me, isLoading: Fe } = _(oe, D),
    Ie = _(d),
    O = x != null && ve != null && b.accountId === x ? x : void 0,
    Be = b.authLoading || b.accountLoading,
    k = O != null && b.accountStructure === `workspace`,
    A = (T || Ee) && k,
    j;
  t[7] === A ? (j = t[8]) : ((j = { enabled: A }), (t[7] = A), (t[8] = j));
  let { data: Ue, isError: qe, isLoading: Je } = f(re, O ?? ``, j),
    Ye = !k || (!qe && Ue?.beta_settings.sunshine === !0),
    Xe = k && Je,
    F;
  t[9] !== y || t[10] !== v
    ? ((F = () => {
        v.get(u).danger(
          y.formatMessage({
            id: `settings.chatGpt.updateError`,
            defaultMessage: `Could not update this setting`,
            description: `Error toast when a ChatGPT account setting cannot be saved`,
          }),
          { errorAnalytics: { toastId: `settings.chatGpt.updateError` } },
        );
      }),
      (t[9] = y),
      (t[10] = v),
      (t[11] = F))
    : (F = t[11]);
  let I;
  t[12] === v
    ? (I = t[13])
    : ((I = (e) => v.get(u).success(e)), (t[12] = v), (t[13] = I));
  let L;
  t[14] !== p || t[15] !== m || t[16] !== v || t[17] !== g
    ? ((L = () => v.get(ce, g ?? m) === p),
      (t[14] = p),
      (t[15] = m),
      (t[16] = v),
      (t[17] = g),
      (t[18] = L))
    : (L = t[18]);
  let Ze = Ne({
      scope: v,
      allowExternalActions: a,
      accountStructure: b.accountStructure,
      isAccountStructurePending: b.accountStructure == null && b.accountLoading,
      isAccountPending: Be,
      isUserSettingsError: Me,
      isUserSettingsLoading: Fe,
      isWorkspaceMemoryLoading: Xe,
      onMemoryUpdateError: F,
      onMemoryUpdateSuccess: I,
      trustedAccountId: O,
      userId: ve,
      userSettings: Ae,
      userSettingsAccountId: Ie,
      workspaceMemoryEnabled: Ye,
      workspaceRequestPolicy: Ue?.usage_limit_increase_request,
      isCurrentPresentation: L,
    }),
    Qe = _(Te),
    $e = ne(),
    et = se(`/`),
    tt = f(ge, m),
    R;
  t[19] === tt ? (R = t[20]) : ((R = be(tt)), (t[19] = tt), (t[20] = R));
  let nt = R,
    rt = De(l.action_items),
    it = f(je, rt ? m : null),
    at = (0, N.useRef)(!1),
    [z, B] = (0, N.useState)(null),
    V;
  t[21] !== a || t[22] !== l.action_items
    ? ((V = a ? ze(l.action_items) : []),
      (t[21] = a),
      (t[22] = l.action_items),
      (t[23] = V))
    : (V = t[23]);
  let ot = V,
    st = ot.length > 0,
    H;
  t[24] === st
    ? (H = t[25])
    : ((H = { enabled: st }), (t[24] = st), (t[25] = H));
  let { data: ct, isError: lt, isLoading: ut } = f(Re, ot, H),
    U = p.productExperience,
    dt = {
      placement: `in_conversation`,
      productExperience: U,
      suppressLifecycle: h.suppressLifecycle,
      treatment: `conversation_inline`,
    },
    ft = () => {
      de(v, m, p) && me(v, { action: `dismiss`, beacon: l, ...dt });
    },
    W;
  t[26] !== a || t[27] !== B
    ? ((W = a
        ? (e) =>
            e.action_v2.action_enum === `open_connector_oauth_modal` &&
            (B({ action: e, connectorId: e.action_v2.connector_id }),
            { didComplete: !0, eventAccountId: void 0, shouldResolve: !1 })
        : void 0),
      (t[26] = a),
      (t[27] = B),
      (t[28] = W))
    : (W = t[28]);
  let G = {
      ...r,
      open_connector_oauth_modal: W,
      share_conversation: Oe({
        scope: v,
        canShare: i && a && !ae && !nt,
        conversationId: g,
      }),
    },
    pt = (e) => {
      if (xe(e)) {
        if (C == null || C.isLoading) return we;
        if (!C.isCapable) return Ce;
      }
      let t = ke({
        action: e,
        getActionOverride: te,
        shareConversationEligible: it,
        shareConversationOverride: G.share_conversation,
      });
      if (t !== void 0) return t;
      let n = Ze(e);
      if (n !== void 0) return n;
      if (
        G.open_pca_connector_auth_modal == null &&
        e.action_v2.action_enum === `open_pca_connector_auth_modal`
      )
        return ut
          ? we
          : lt || ct?.has(e.action_v2.connector_id) !== !0
            ? Ce
            : () => {
                let t = e.action_v2;
                if (t.action_enum !== `open_pca_connector_auth_modal`)
                  return !1;
                let n = He(v, {
                  connectorId: t.connector_id,
                  conversationId: m,
                  includeConnectorSystemHint:
                    t.include_connector_system_hint_after_link !== !1,
                  triggerTurnAfterLink: t.trigger_turn_after_link !== !1,
                });
                return (
                  n != null &&
                  (B({
                    action: e,
                    connectorId: t.connector_id,
                    pcaResumeTarget: n,
                  }),
                  {
                    didComplete: !0,
                    eventAccountId: void 0,
                    shouldResolve: !1,
                  })
                );
              };
    },
    K;
  t[29] === $e
    ? (K = t[30])
    : ((K = (e) => {
        $e(e);
      }),
      (t[29] = $e),
      (t[30] = K));
  let mt = {
      scope: v,
      beacon: l,
      appBaseUrl: new URL(et, window.location.origin),
      actionOverrides: G,
      allowExternalActions: a,
      eventMetadata: h,
      getActionOverride: pt,
      navigate: K,
      onComposerText: le,
      onDismiss: ft,
      onStartVoice: fe,
      upsellHoldoutLayer: Qe,
      useExternalBrowser: !1,
    },
    q = Pe({ actionItems: l.action_items, context: mt, variant: `inline` }),
    J;
  t[31] !== l.action_items || t[32] !== q.status
    ? ((J = l.action_items.slice(0, Ke).length > 0 && q.status === `supported`),
      (t[31] = l.action_items),
      (t[32] = q.status),
      (t[33] = J))
    : (J = t[33]);
  let Y = J,
    X;
  t[34] !== l ||
  t[35] !== p ||
  t[36] !== Y ||
  t[37] !== m ||
  t[38] !== h ||
  t[39] !== q.diagnostic ||
  t[40] !== q.status ||
  t[41] !== U ||
  t[42] !== v
    ? ((X = () => {
        if (q.status === `unsupported`) {
          (ue(v, m, p),
            he(v, {
              beacon: l,
              diagnostic: q.diagnostic,
              placement: `in_conversation`,
              suppressLifecycle: h.suppressLifecycle,
              treatment: `conversation_inline`,
            }));
          return;
        }
        !at.current &&
          Y &&
          ((at.current = !0),
          _e({ beacon: l, eventType: `view`, metadata: h }),
          me(v, {
            action: `impression`,
            beacon: l,
            placement: `in_conversation`,
            productExperience: U,
            suppressLifecycle: h.suppressLifecycle,
            treatment: `conversation_inline`,
          }));
      }),
      (t[34] = l),
      (t[35] = p),
      (t[36] = Y),
      (t[37] = m),
      (t[38] = h),
      (t[39] = q.diagnostic),
      (t[40] = q.status),
      (t[41] = U),
      (t[42] = v),
      (t[43] = X))
    : (X = t[43]);
  let Z;
  if (
    (t[44] !== l ||
    t[45] !== p ||
    t[46] !== Y ||
    t[47] !== m ||
    t[48] !== h ||
    t[49] !== q ||
    t[50] !== U ||
    t[51] !== v
      ? ((Z = [l, p, Y, m, h, q, U, v]),
        (t[44] = l),
        (t[45] = p),
        (t[46] = Y),
        (t[47] = m),
        (t[48] = h),
        (t[49] = q),
        (t[50] = U),
        (t[51] = v),
        (t[52] = Z))
      : (Z = t[52]),
    (0, N.useEffect)(X, Z),
    !Y)
  )
    return null;
  let Q;
  t[53] !== p || t[54] !== m || t[55] !== v
    ? ((Q = (e) => {
        Se(e) && pe(v, m, p);
      }),
      (t[53] = p),
      (t[54] = m),
      (t[55] = v),
      (t[56] = Q))
    : (Q = t[56]);
  let $ = Q;
  if (z != null) {
    let e;
    t[57] !== z.action || t[58] !== $ || t[59] !== B
      ? ((e = (e) => {
          if (!e) {
            let e = z.action;
            (B(null), $(e));
          }
        }),
        (t[57] = z.action),
        (t[58] = $),
        (t[59] = B),
        (t[60] = e))
      : (e = t[60]);
    let n;
    return (
      t[61] !== z.connectorId || t[62] !== z.pcaResumeTarget || t[63] !== e
        ? ((n = (0, P.jsx)(Le, {
            connectorId: z.connectorId,
            pcaResumeTarget: z.pcaResumeTarget,
            onOpenChange: e,
          })),
          (t[61] = z.connectorId),
          (t[62] = z.pcaResumeTarget),
          (t[63] = e),
          (t[64] = n))
        : (n = t[64]),
      n
    );
  }
  let ht = (0, P.jsx)(Ve, {
    actionItems: l.action_items,
    actionOverrides: G,
    allowExternalActions: a,
    allowRemoteImages: s,
    analyticsContext: dt,
    beacon: l,
    eventMetadata: h,
    getActionOverride: pt,
    maxActions: Ke,
    onActionComplete: $,
    onComposerText: le,
    onDismiss: ft,
    onStartVoice: fe,
    variant: `inline`,
  });
  return l.ui_info.design === `card`
    ? (0, P.jsx)(`div`, {
        className: `mt-3 w-full max-w-sm`,
        children: (0, P.jsx)(ye, {
          content: (0, P.jsxs)(`div`, {
            className: `flex flex-col gap-3`,
            children: [
              l.ui_info.primary_info_text
                ? (0, P.jsx)(`p`, {
                    className: `text-base leading-6 text-default select-none`,
                    children: l.ui_info.primary_info_text,
                  })
                : null,
              (0, P.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: ht,
              }),
            ],
          }),
        }),
      })
    : (0, P.jsxs)(`section`, {
        className: `mt-4 w-full border-t border-default pt-4 pb-2`,
        children: [
          l.ui_info.primary_info_text
            ? (0, P.jsx)(`p`, {
                className: `text-base leading-6 text-default select-none`,
                children: l.ui_info.primary_info_text,
              })
            : null,
          (0, P.jsx)(`div`, {
            className: `mt-4 flex flex-col items-start gap-2`,
            children: ht,
          }),
        ],
      });
}
function We(e) {
  return e.action_v2.action_enum === `request_workspace_credits`;
}
function Ge(e) {
  return e.action_v2.action_enum === `update_user_personalization_setting`;
}
var M, N, P, Ke;
function qe() {
  return (qe = e(() => {
    ((M = g()),
      te(),
      (N = p()),
      a(),
      l(),
      r(),
      ae(),
      t(),
      v(),
      Fe(),
      T(),
      Be(),
      x(),
      O(),
      Me(),
      E(),
      w(),
      m(),
      ve(),
      s(),
      i(),
      y(),
      C(),
      k(),
      Ie(),
      Ae(),
      Ee(),
      fe(),
      (P = h()),
      (Ke = 3));
  }))();
}
qe();
export { A as ChatGptConversationInlineBeacon };
//# sourceMappingURL=inline-850caae98433.js.map
