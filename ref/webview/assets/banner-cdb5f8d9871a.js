import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as ee,
  Hpt as t,
  KJt as n,
  Vft as r,
  Vpt as te,
  _7t as i,
  eln as a,
  f7t as o,
  m7t as ne,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  $kn as re,
  AMt as c,
  Akn as l,
  FMt as ie,
  MMt as ae,
  NMt as u,
  PMt as d,
  Wxn as f,
  iAn as oe,
  kMt as p,
  qPt as se,
  uAn as ce,
  zkn as m,
} from "./app-initial-69cd8dbddec5.js";
import { nv as h, rv as g } from "./app-primary-1a9a7a89414a.js";
import {
  a as _,
  i as le,
  n as ue,
  o as de,
  r as fe,
  s as v,
  t as y,
} from "./share-conversation-action-b06764040cdb.js";
import { n as b } from "./constants-5740dedf4d5e.js";
import {
  r as x,
  t as pe,
} from "./codex-app-home-beacon-announcement-8828de76f128.js";
function S(e) {
  let t = (0, C.c)(62),
    {
      actionOverrides: n,
      allowConversationSharing: r,
      allowExternalActions: a,
      allowRegeneration: o,
      allowRemoteImages: s,
      conversationId: u,
      fallback: f,
      getActionOverride: p,
      isTemporaryChat: g,
      onComposerText: _,
      onSendPrompt: v,
      onStartVoice: b,
      regenerationModelSlug: x,
    } = e,
    S = r !== void 0 && r,
    T = o === void 0 || o,
    E = g !== void 0 && g,
    D = x === void 0 ? null : x,
    O = ne(ee),
    k;
  t[0] === u ? (k = t[1]) : ((k = te(u)), (t[0] = u), (t[1] = k));
  let A = k,
    j = i(l, u),
    M = i(c, j ?? u),
    me = i(m, u),
    N = i(oe, u),
    P;
  t[2] === N ? (P = t[3]) : ((P = ce(N)), (t[2] = N), (t[3] = P));
  let F = P,
    I = i(re, u),
    L;
  t[4] === M
    ? (L = t[5])
    : ((L = M != null && se(M.beacon) ? M.beacon : null),
      (t[4] = M),
      (t[5] = L));
  let R = L,
    he = R != null && le(R.action_items),
    z = i(y, he ? A : null),
    B;
  t[6] !== a ||
  t[7] !== M ||
  t[8] !== u ||
  t[9] !== E ||
  t[10] !== O ||
  t[11] !== A
    ? ((B =
        a === !1
          ? void 0
          : () =>
              h(O, {
                conversationId: A,
                isTemporaryChat: E,
                onPermissionGranted: () => {
                  M != null && d(O, u, M);
                },
              })),
      (t[6] = a),
      (t[7] = M),
      (t[8] = u),
      (t[9] = E),
      (t[10] = O),
      (t[11] = A),
      (t[12] = B))
    : (B = t[12]);
  let V;
  t[13] !== T || t[14] !== E || t[15] !== D || t[16] !== O || t[17] !== A
    ? ((V = T
        ? de({
            scope: O,
            allowedModelSlug: D,
            conversationId: A,
            isTemporaryChat: E,
          })
        : void 0),
      (t[13] = T),
      (t[14] = E),
      (t[15] = D),
      (t[16] = O),
      (t[17] = A),
      (t[18] = V))
    : (V = t[18]);
  let H = S && a !== !1 && !E && !F,
    U;
  t[19] !== O || t[20] !== j || t[21] !== H
    ? ((U = ue({ scope: O, canShare: H, conversationId: j })),
      (t[19] = O),
      (t[20] = j),
      (t[21] = H),
      (t[22] = U))
    : (U = t[22]);
  let W;
  t[23] !== n || t[24] !== V || t[25] !== U || t[26] !== B
    ? ((W = { ...n, share_location: B, regenerate: V, share_conversation: U }),
      (t[23] = n),
      (t[24] = V),
      (t[25] = U),
      (t[26] = B),
      (t[27] = W))
    : (W = t[27]);
  let G = W,
    K;
  t[28] !== G.share_conversation || t[29] !== p || t[30] !== z
    ? ((K = (e) =>
        fe({
          action: e,
          getActionOverride: p,
          shareConversationEligible: z,
          shareConversationOverride: G.share_conversation,
        })),
      (t[28] = G.share_conversation),
      (t[29] = p),
      (t[30] = z),
      (t[31] = K))
    : (K = t[31]);
  let q = K;
  if (
    M == null ||
    R == null ||
    (R.beacon_id === `precise_location_banner_beacon` && 0) ||
    (I && R.ui_info.dismiss_variant !== `persistent`) ||
    R.beacon_id.startsWith(`codex_composer_tip_`) ||
    (R.ui_info.dismiss_variant !== `persistent` &&
      M.eventMetadata.messageId != null &&
      M.eventMetadata.messageId !== me) ||
    M == null ||
    R == null
  ) {
    let e;
    return (
      t[32] === f
        ? (e = t[33])
        : ((e = f == null ? null : (0, w.jsx)(w.Fragment, { children: f })),
          (t[32] = f),
          (t[33] = e)),
      e
    );
  }
  let J = j ?? u,
    Y;
  t[34] !== M.eventMetadata.suppressLifecycle || t[35] !== M.productExperience
    ? ((Y = {
        placement: `in_conversation`,
        productExperience: M.productExperience,
        suppressLifecycle: M.eventMetadata.suppressLifecycle,
        treatment: `banner`,
      }),
      (t[34] = M.eventMetadata.suppressLifecycle),
      (t[35] = M.productExperience),
      (t[36] = Y))
    : (Y = t[36]);
  let X;
  t[37] !== M || t[38] !== u || t[39] !== O
    ? ((X = () => {
        d(O, u, M);
      }),
      (t[37] = M),
      (t[38] = u),
      (t[39] = O),
      (t[40] = X))
    : (X = t[40]);
  let Z, Q;
  t[41] !== M || t[42] !== u || t[43] !== O
    ? ((Z = () => {
        ae(O, u, M);
      }),
      (Q = () => {
        ie(O, u, M);
      }),
      (t[41] = M),
      (t[42] = u),
      (t[43] = O),
      (t[44] = Z),
      (t[45] = Q))
    : ((Z = t[44]), (Q = t[45]));
  let $;
  return (
    t[46] !== a ||
    t[47] !== s ||
    t[48] !== R ||
    t[49] !== M.eventMetadata ||
    t[50] !== G ||
    t[51] !== q ||
    t[52] !== _ ||
    t[53] !== v ||
    t[54] !== b ||
    t[55] !== J ||
    t[56] !== Y ||
    t[57] !== X ||
    t[58] !== Z ||
    t[59] !== Q ||
    t[60] !== A
      ? (($ = (0, w.jsx)(pe, {
          accountId: J,
          actionOverrides: G,
          allowExternalActions: a,
          allowRemoteImages: s,
          analyticsContext: Y,
          beacon: R,
          eventMetadata: M.eventMetadata,
          getActionOverride: q,
          onActionComplete: X,
          onComposerText: _,
          onDismiss: Z,
          onUnsupported: Q,
          pcaConversationId: A,
          onSendPrompt: v,
          onStartVoice: b,
        })),
        (t[46] = a),
        (t[47] = s),
        (t[48] = R),
        (t[49] = M.eventMetadata),
        (t[50] = G),
        (t[51] = q),
        (t[52] = _),
        (t[53] = v),
        (t[54] = b),
        (t[55] = J),
        (t[56] = Y),
        (t[57] = X),
        (t[58] = Z),
        (t[59] = Q),
        (t[60] = A),
        (t[61] = $))
      : ($ = t[61]),
    $
  );
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = s()),
      o(),
      x(),
      p(),
      r(),
      n(),
      t(),
      f(),
      g(),
      b(),
      v(),
      _(),
      u(),
      (w = a()));
  }))();
}
T();
export { S as ChatGptConversationBeaconBanner };
//# sourceMappingURL=banner-cdb5f8d9871a.js.map
