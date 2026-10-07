const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./codex-app-home-beacon-announcement-c181ad7df868.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./codex-app-home-beacon-announcement-8828de76f128.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./pca-connector-eligibility-62cb9543634a.js",
      "./actions-8e17a2020b24.js",
      "./modal-431ab587c3f8.js",
      "./modal-10f6de5f7194.css",
      "./pca-connector-action-5b619dd5f9f5.js",
      "./codex-app-home-beacon-announcement-d72d69089edd.css",
      "./composer-tip-d2cddffb1fb5.js",
      "./ambient-suggestion-apps-df8f06c7e966.js",
      "./home-beacon-543b4cc1c426.js",
      "./catalog-457688616ead.js",
      "./pasted-link-connect-modal-87a0379ff206.js",
      "./app-info-b43c099f07b0.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  CEt as r,
  CW as i,
  DCt as a,
  Dqt as o,
  FG as s,
  FW as c,
  GJt as l,
  Gjt as u,
  H0 as d,
  H7 as f,
  HMt as p,
  Hpt as m,
  K0 as h,
  KJt as g,
  ME as _,
  Nin as v,
  Oin as y,
  PE as b,
  PG as x,
  Qun as S,
  R0 as C,
  Rin as w,
  S3 as T,
  TE as E,
  Uz as D,
  V0 as O,
  Vft as k,
  Vpt as A,
  W7t as j,
  WMt as M,
  Wjt as N,
  Y5t as P,
  YXt as F,
  ZRt as I,
  Zft as L,
  _7t as R,
  bG as z,
  cfn as B,
  cft as V,
  dYt as H,
  dkt as ee,
  eln as U,
  f7t as W,
  gtt as G,
  i7t as K,
  iOt as q,
  jEt as te,
  kCt as ne,
  kqt as re,
  lB as ie,
  m7t as ae,
  mkt as oe,
  njt as se,
  oft as ce,
  pdn as le,
  q0 as ue,
  qMt as de,
  sMt as fe,
  sfn as pe,
  uB as me,
  uG as he,
  uYt as ge,
  udn as _e,
  vYt as ve,
  vtt as ye,
  wE as be,
  y7t as xe,
} from "./app-shared-122c56612a72.js";
import {
  $dn as Se,
  $kn as Ce,
  AMt as we,
  Akn as Te,
  B0t as Ee,
  DMt as De,
  DWt as Oe,
  F2t as ke,
  FDt as Ae,
  FMt as je,
  FWt as Me,
  Fqt as Ne,
  H3t as Pe,
  IDt as Fe,
  JUt as Ie,
  MMt as Le,
  MTt as Re,
  NMt as ze,
  NTt as Be,
  Nqt as Ve,
  OLt as He,
  OWt as Ue,
  P2t as We,
  PMt as Ge,
  PWt as Ke,
  SFt as qe,
  SMn as Je,
  TFt as Ye,
  U3t as Xe,
  Ubn as Ze,
  V0t as Qe,
  V3t as $e,
  W3t as et,
  Wxn as tt,
  YUt as nt,
  _6t as rt,
  _Ht as it,
  _xt as at,
  aLn as ot,
  bFt as st,
  c6t as ct,
  cxt as lt,
  fxt as ut,
  gHt as dt,
  h6t as ft,
  iAn as pt,
  iLn as mt,
  ifn as ht,
  jfn as gt,
  kLt as _t,
  kMt as vt,
  lWt as yt,
  lfn as bt,
  lxt as xt,
  mxt as St,
  nZt as Ct,
  nfn as wt,
  oLn as Tt,
  oWt as Et,
  p8t as Dt,
  pVt as Ot,
  q0t as kt,
  qPt as At,
  sxt as jt,
  tZt as Mt,
  uAn as Nt,
  uVt as Pt,
  ufn as Ft,
  uxt as It,
  v6t as Lt,
  vFt as Rt,
  vxt as zt,
  wFt as Bt,
  wMn as Vt,
  wbn as Ht,
  y6t as Ut,
  zkn as Wt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Cy as Gt,
  J_ as Kt,
  O_ as qt,
  Sy as Jt,
  Y_ as Yt,
  by as Xt,
  ev as Zt,
  k_ as Qt,
  nv as $t,
  rv as en,
  tv as tn,
  xy as nn,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as rn,
  i as an,
  n as on,
  o as sn,
  r as cn,
  s as ln,
  t as un,
} from "./share-conversation-action-b06764040cdb.js";
import { n as dn } from "./constants-5740dedf4d5e.js";
import {
  n as fn,
  r as pn,
} from "./chatgpt-personalization-route-36526df91ee9.js";
import { t as mn } from "./memory-manager-gate-c50f1c5729d4.js";
import { n as hn, t as gn } from "./usage-c45acdb60b9f.js";
function _n(e) {
  let t = (0, vn.c)(60),
    {
      actionOverrides: n,
      allowConversationSharing: r,
      allowExternalActions: i,
      allowRegeneration: a,
      allowRemoteImages: o,
      conversationId: s,
      getActionOverride: c,
      isTemporaryChat: u,
      onComposerText: d,
      onSendPrompt: f,
      onStartVoice: p,
      regenerationModelSlug: m,
    } = e,
    h = r !== void 0 && r,
    g = a === void 0 || a,
    _ = u !== void 0 && u,
    v = m === void 0 ? null : m,
    y = ae(l),
    b;
  t[0] === s ? (b = t[1]) : ((b = A(s)), (t[0] = s), (t[1] = b));
  let x = b,
    S = R(Te, s),
    C = R(we, S ?? s),
    w = R(Wt, s),
    T = R(pt, s),
    E;
  t[2] === T ? (E = t[3]) : ((E = Nt(T)), (t[2] = T), (t[3] = E));
  let D = E,
    O = R(Ce, s),
    k;
  t[4] === C
    ? (k = t[5])
    : ((k = C != null && At(C.beacon) ? C.beacon : null),
      (t[4] = C),
      (t[5] = k));
  let j = k,
    M = j != null && an(j.action_items),
    N = R(un, M ? x : null),
    P;
  t[6] !== i ||
  t[7] !== C ||
  t[8] !== s ||
  t[9] !== _ ||
  t[10] !== y ||
  t[11] !== x
    ? ((P =
        i === !1
          ? void 0
          : () =>
              $t(y, {
                conversationId: x,
                isTemporaryChat: _,
                onPermissionGranted: () => {
                  C != null && Ge(y, s, C);
                },
              })),
      (t[6] = i),
      (t[7] = C),
      (t[8] = s),
      (t[9] = _),
      (t[10] = y),
      (t[11] = x),
      (t[12] = P))
    : (P = t[12]);
  let F;
  t[13] !== g || t[14] !== _ || t[15] !== v || t[16] !== y || t[17] !== x
    ? ((F = g
        ? sn({
            scope: y,
            allowedModelSlug: v,
            conversationId: x,
            isTemporaryChat: _,
          })
        : void 0),
      (t[13] = g),
      (t[14] = _),
      (t[15] = v),
      (t[16] = y),
      (t[17] = x),
      (t[18] = F))
    : (F = t[18]);
  let I = h && i !== !1 && !_ && !D,
    L;
  t[19] !== y || t[20] !== S || t[21] !== I
    ? ((L = on({ scope: y, canShare: I, conversationId: S })),
      (t[19] = y),
      (t[20] = S),
      (t[21] = I),
      (t[22] = L))
    : (L = t[22]);
  let z;
  t[23] !== n || t[24] !== F || t[25] !== L || t[26] !== P
    ? ((z = { ...n, share_location: P, regenerate: F, share_conversation: L }),
      (t[23] = n),
      (t[24] = F),
      (t[25] = L),
      (t[26] = P),
      (t[27] = z))
    : (z = t[27]);
  let B = z,
    V;
  t[28] !== B.share_conversation || t[29] !== c || t[30] !== N
    ? ((V = (e) =>
        cn({
          action: e,
          getActionOverride: c,
          shareConversationEligible: N,
          shareConversationOverride: B.share_conversation,
        })),
      (t[28] = B.share_conversation),
      (t[29] = c),
      (t[30] = N),
      (t[31] = V))
    : (V = t[31]);
  let H = V;
  if (
    C == null ||
    j == null ||
    (j.beacon_id === `precise_location_banner_beacon` && 0) ||
    (O && j.ui_info.dismiss_variant !== `persistent`) ||
    j.beacon_id.startsWith(`codex_composer_tip_`) ||
    (j.ui_info.dismiss_variant !== `persistent` &&
      C.eventMetadata.messageId != null &&
      C.eventMetadata.messageId !== w) ||
    C == null ||
    j == null
  )
    return null;
  let ee = S ?? s,
    U;
  t[32] !== C.eventMetadata.suppressLifecycle || t[33] !== C.productExperience
    ? ((U = {
        placement: `in_conversation`,
        productExperience: C.productExperience,
        suppressLifecycle: C.eventMetadata.suppressLifecycle,
        treatment: `banner`,
      }),
      (t[32] = C.eventMetadata.suppressLifecycle),
      (t[33] = C.productExperience),
      (t[34] = U))
    : (U = t[34]);
  let W;
  t[35] !== C || t[36] !== s || t[37] !== y
    ? ((W = () => {
        Ge(y, s, C);
      }),
      (t[35] = C),
      (t[36] = s),
      (t[37] = y),
      (t[38] = W))
    : (W = t[38]);
  let G, K;
  t[39] !== C || t[40] !== s || t[41] !== y
    ? ((G = () => {
        Le(y, s, C);
      }),
      (K = () => {
        je(y, s, C);
      }),
      (t[39] = C),
      (t[40] = s),
      (t[41] = y),
      (t[42] = G),
      (t[43] = K))
    : ((G = t[42]), (K = t[43]));
  let q;
  return (
    t[44] !== i ||
    t[45] !== o ||
    t[46] !== j ||
    t[47] !== C.eventMetadata ||
    t[48] !== B ||
    t[49] !== H ||
    t[50] !== d ||
    t[51] !== f ||
    t[52] !== p ||
    t[53] !== ee ||
    t[54] !== U ||
    t[55] !== W ||
    t[56] !== G ||
    t[57] !== K ||
    t[58] !== x
      ? ((q = (0, yn.jsx)(bn, {
          accountId: ee,
          actionOverrides: B,
          allowExternalActions: i,
          allowRemoteImages: o,
          analyticsContext: U,
          beacon: j,
          eventMetadata: C.eventMetadata,
          getActionOverride: H,
          onActionComplete: W,
          onComposerText: d,
          onDismiss: G,
          onUnsupported: K,
          pcaConversationId: x,
          onSendPrompt: f,
          onStartVoice: p,
        })),
        (t[44] = i),
        (t[45] = o),
        (t[46] = j),
        (t[47] = C.eventMetadata),
        (t[48] = B),
        (t[49] = H),
        (t[50] = d),
        (t[51] = f),
        (t[52] = p),
        (t[53] = ee),
        (t[54] = U),
        (t[55] = W),
        (t[56] = G),
        (t[57] = K),
        (t[58] = x),
        (t[59] = q))
      : (q = t[59]),
    q
  );
}
var vn, yn, bn;
function xn() {
  return (xn = e(() => {
    ((vn = pe()),
      W(),
      ln(),
      rn(),
      ze(),
      m(),
      tt(),
      en(),
      dn(),
      vt(),
      be(),
      k(),
      g(),
      (yn = U()),
      n(),
      (bn = E(
        async () =>
          (
            await S(
              async () => {
                let { CodexAppHomeBeaconAnnouncementContent: e } = await import(
                  `./codex-app-home-beacon-announcement-c181ad7df868.js`
                );
                return { CodexAppHomeBeaconAnnouncementContent: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
              ]),
              import.meta.url,
            )
          ).CodexAppHomeBeaconAnnouncementContent,
      )));
  }))();
}
function Sn(e) {
  let t = (0, En.c)(17),
    {
      conversationId: n,
      metadataQueryKey: r,
      showBlockedFeatureBanner: i,
      trackImpression: a,
      allowUpgrade: o,
      children: s,
    } = e,
    c = i !== void 0 && i,
    l = o !== void 0 && o,
    { data: u } = R(wt, r),
    d = R(gt, n),
    f = R(Se, n),
    p = (0, Dn.useRef)(null),
    [m, h] = (0, Dn.useState)(Cn),
    g = d ?? u,
    _,
    v,
    y,
    b;
  if (t[0] !== g || t[1] !== m || t[2] !== c) {
    _ = c ? ht(g, m) : null;
    let e = _ == null ? NaN : Date.parse(_.resets_after);
    ((v = it),
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = () => h(Date.now())), (t[7] = y))
        : (y = t[7]),
      (b = Number.isNaN(e) || e <= m ? null : Math.min(e - m, 2147483647)),
      (t[0] = g),
      (t[1] = m),
      (t[2] = c),
      (t[3] = _),
      (t[4] = v),
      (t[5] = y),
      (t[6] = b));
  } else ((_ = t[3]), (v = t[4]), (y = t[5]), (b = t[6]));
  v(y, b);
  let x = _ == null ? f : null,
    S;
  t[8] !== l || t[9] !== _ || t[10] !== n || t[11] !== a || t[12] !== x
    ? ((S =
        _ == null && x == null
          ? null
          : (0, J.jsx)(wn, {
              conversationId: n,
              lastLoggedBannerRef: p,
              trackImpression: a,
              allowUpgrade: l,
              block: _,
              visibleLocalBanner: x,
            })),
      (t[8] = l),
      (t[9] = _),
      (t[10] = n),
      (t[11] = a),
      (t[12] = x),
      (t[13] = S))
    : (S = t[13]);
  let C = S,
    w;
  return (
    t[14] !== C || t[15] !== s
      ? ((w = s == null ? C : s(C)), (t[14] = C), (t[15] = s), (t[16] = w))
      : (w = t[16]),
    w
  );
}
function Cn() {
  return Date.now();
}
function wn(e) {
  let n = (0, En.c)(54),
    {
      lastLoggedBannerRef: r,
      conversationId: i,
      trackImpression: a,
      allowUpgrade: o,
      block: c,
      visibleLocalBanner: u,
    } = e,
    d = ae(l),
    f = w(),
    { authMethod: p, accountId: m } = s(),
    h;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { preview: !1 }), (n[0] = h))
    : (h = n[0]);
  let { data: g } = kt(void 0, h),
    { data: y } = Qe(),
    b = de(),
    x = nt(),
    S = xe(Bt),
    C = xe(Ye),
    T = R(Te, i),
    E = u?.kind === `size` ? Ue : Oe,
    D;
  n[1] !== m ||
  n[2] !== y?.accounts ||
  n[3] !== o ||
  n[4] !== p ||
  n[5] !== S ||
  n[6] !== b ||
  n[7] !== g ||
  n[8] !== E ||
  n[9] !== C ||
  n[10] !== u
    ? ((D =
        o &&
        u != null &&
        (u.kind === `daily` || !u.isAbsoluteLimit) &&
        g?.id === m &&
        Be({
          surface: `upload`,
          authMethod: p,
          currentAccount: g,
          accounts: y?.accounts,
        }) &&
        !st({ activeClaims: S, isPageContextUpsellSuppressionEnabled: C }).has(
          Rt.NonLegalBanners,
        ) &&
        Me(b, E)),
      (n[1] = m),
      (n[2] = y?.accounts),
      (n[3] = o),
      (n[4] = p),
      (n[5] = S),
      (n[6] = b),
      (n[7] = g),
      (n[8] = E),
      (n[9] = C),
      (n[10] = u),
      (n[11] = D))
    : (D = n[11]);
  let O = D,
    k;
  n[12] !== O || n[13] !== r || n[14] !== d || n[15] !== a || n[16] !== u
    ? ((k = () => {
        a &&
          u != null &&
          r.current !== u &&
          ((r.current = u),
          t(d, mt, {
            actionType:
              ot.CHATGPT_COMPOSER_UPLOAD_LIMIT_BANNER_ACTION_TYPE_SHOWN,
            ...Tn(u, O),
          }));
      }),
      (n[12] = O),
      (n[13] = r),
      (n[14] = d),
      (n[15] = a),
      (n[16] = u),
      (n[17] = k))
    : (k = n[17]);
  let A = (0, Dn.useEffectEvent)(k),
    j;
  n[18] === A
    ? (j = n[19])
    : ((j = () => {
        A();
      }),
      (n[18] = A),
      (n[19] = j));
  let M;
  (n[20] !== O || n[21] !== a || n[22] !== u
    ? ((M = [a, u, O]), (n[20] = O), (n[21] = a), (n[22] = u), (n[23] = M))
    : (M = n[23]),
    (0, Dn.useEffect)(j, M));
  let N;
  n[24] !== i || n[25] !== O || n[26] !== f || n[27] !== d || n[28] !== u
    ? ((N =
        u == null
          ? null
          : (0, J.jsx)(_, {
              "aria-label": f.formatMessage({
                id: `chatgptConversations.fileUploadLimitBanner.dismiss`,
                defaultMessage: `Dismiss file attachment limit`,
                description: `Accessible label for dismissing a file attachment limit banner`,
              }),
              color: `ghost`,
              size: `composerSm`,
              uniform: !0,
              onClick: () => {
                (t(d, mt, {
                  actionType:
                    ot.CHATGPT_COMPOSER_UPLOAD_LIMIT_BANNER_ACTION_TYPE_DISMISSED,
                  ...Tn(u, O),
                }),
                  Ft(d, i, null));
              },
              children: (0, J.jsx)(G, {}),
            })),
      (n[24] = i),
      (n[25] = O),
      (n[26] = f),
      (n[27] = d),
      (n[28] = u),
      (n[29] = N))
    : (N = n[29]);
  let P = N,
    F;
  n[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, J.jsx)(v, {
        id: `chatgptConversations.fileUploadLimitBanner.rateLimitTitle`,
        defaultMessage: `You've reached the limit for file attachments`,
        description: `Title for a banner shown after reaching a file attachment rate limit`,
      })),
      (n[30] = F))
    : (F = n[30]);
  let I = F,
    L = c?.resets_after ?? (u?.kind === `daily` ? u.resetAfter : null),
    z;
  n[31] !== c?.description || n[32] !== O || n[33] !== L || n[34] !== u
    ? ((z =
        c?.description ??
        (0, J.jsx)(Zt, { banner: u, hasUpgradeCta: O, resetAfter: L })),
      (n[31] = c?.description),
      (n[32] = O),
      (n[33] = L),
      (n[34] = u),
      (n[35] = z))
    : (z = n[35]);
  let B = z;
  if (c != null) I = c.title ?? I;
  else if (u?.kind === `size`) {
    let e;
    (n[36] === u.maxFileSizeMb
      ? (e = n[37])
      : ((e = (0, J.jsx)(v, {
          id: `chatgptConversations.fileUploadLimitBanner.sizeTitle`,
          defaultMessage: `You can attach files up to {limit} MB`,
          description: `Title for a banner explaining the maximum file attachment size`,
          values: { limit: u.maxFileSizeMb },
        })),
        (n[36] = u.maxFileSizeMb),
        (n[37] = e)),
      (I = e));
  } else if (u?.kind === `per_turn`) {
    let e;
    (n[38] === u.maxFilesPerTurn
      ? (e = n[39])
      : ((e = (0, J.jsx)(v, {
          id: `chatgptConversations.fileUploadLimitBanner.countTitle`,
          defaultMessage: `You can attach up to {limit, plural, one {# file} other {# files}} per message`,
          description: `Title for a banner explaining the maximum number of file attachments per message`,
          values: { limit: u.maxFilesPerTurn },
        })),
        (n[38] = u.maxFilesPerTurn),
        (n[39] = e)),
      (I = e));
  }
  let V;
  n[40] !== i ||
  n[41] !== g?.plan_type ||
  n[42] !== P ||
  n[43] !== O ||
  n[44] !== E ||
  n[45] !== x ||
  n[46] !== d ||
  n[47] !== T ||
  n[48] !== u
    ? ((V =
        u == null
          ? null
          : (0, J.jsxs)(J.Fragment, {
              children: [
                O && u != null
                  ? (0, J.jsx)(_, {
                      color: `primary`,
                      size: `composerSm`,
                      onClick: (e) => {
                        (t(d, mt, {
                          actionType:
                            ot.CHATGPT_COMPOSER_UPLOAD_LIMIT_BANNER_ACTION_TYPE_UPGRADE_CLICKED,
                          ...Tn(u, !0),
                        }),
                          Ft(d, i, null),
                          x({
                            scope: d,
                            currentPlan: Et(g?.plan_type)?.pricePlan ?? null,
                            event: e,
                            source: `chatgpt_upload_limit`,
                            chatGptContext: {
                              openModalLocation: E,
                              upsellContextId: `file_upload`,
                              sourceThreadId: T,
                            },
                          }));
                      },
                      children: (0, J.jsx)(v, {
                        id: `chatgptConversations.fileUploadLimitBanner.upgrade`,
                        defaultMessage: `Upgrade`,
                        description: `Button that opens subscription plans with higher file upload limits`,
                      }),
                    })
                  : null,
                P,
              ],
            })),
      (n[40] = i),
      (n[41] = g?.plan_type),
      (n[42] = P),
      (n[43] = O),
      (n[44] = E),
      (n[45] = x),
      (n[46] = d),
      (n[47] = T),
      (n[48] = u),
      (n[49] = V))
    : (V = n[49]);
  let H;
  return (
    n[50] !== B || n[51] !== V || n[52] !== I
      ? ((H = (0, J.jsx)(`div`, {
          className: `select-none`,
          children: (0, J.jsx)(Mt, {
            ariaLive: `polite`,
            content: B,
            customCtas: V,
            role: `status`,
            stackOnNarrow: !0,
            title: I,
          }),
        })),
        (n[50] = B),
        (n[51] = V),
        (n[52] = I),
        (n[53] = H))
      : (H = n[53]),
    H
  );
}
function Tn(e, t) {
  return {
    hasUpgradeCta: t,
    limitKind: e.kind === `size` ? void 0 : e.kind,
    limitType: e.kind === `size` ? `size` : `count`,
    maxFileSizeMb: e.kind === `size` ? Math.floor(e.maxFileSizeMb) : void 0,
    maxFilesPerTurn: e.kind === `per_turn` ? e.maxFilesPerTurn : void 0,
  };
}
var En, Dn, J;
function On() {
  return (On = e(() => {
    ((En = pe()),
      Tt(),
      W(),
      (Dn = B()),
      y(),
      x(),
      bt(),
      tn(),
      tt(),
      Ee(),
      Ct(),
      b(),
      ye(),
      Ke(),
      yt(),
      Re(),
      Ie(),
      qe(),
      I(),
      g(),
      p(),
      dt(),
      (J = U()));
  }))();
}
function kn(e) {
  let t = (0, Nn.c)(24),
    { enabled: n, conversationId: r, children: i } = e,
    a = ae(l),
    o = R(Te, r),
    s = xe(L),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { preview: !1 }), (t[0] = c))
    : (c = t[0]);
  let { data: u, isLoading: d } = kt(void 0, c),
    { data: f, isPending: p } = xe(ce),
    m = M(`435814576`),
    h = M(`1862054621`),
    g;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = mn()), (t[1] = g))
    : (g = t[1]);
  let _ = M(g),
    v = n && o != null && _ && !m,
    y =
      v &&
      s != null &&
      u?.id === s &&
      !!f?.sunshineEnabled &&
      !(h && f.m3mEnabled && !f.m3mOptedOut),
    b;
  t[2] === y ? (b = t[3]) : ((b = { enabled: y }), (t[2] = y), (t[3] = b));
  let { data: x, isPending: S } = R(se, s, b),
    C;
  t[4] !== s || t[5] !== y || t[6] !== x?.features
    ? ((C = y && x?.features?.includes(`sunshine_available`) ? s : null),
      (t[4] = s),
      (t[5] = y),
      (t[6] = x?.features),
      (t[7] = C))
    : (C = t[7]);
  let w = R(Ae, C),
    T = (v && (s == null || d || p)) || (y && (S || w === void 0)),
    E = u?.plan_type === `free` || u?.plan_type === `free_workspace`,
    D = u?.structure === `personal` && u.plan_type === `free`,
    O = xe(zn),
    k,
    A;
  (t[8] !== O || t[9] !== a
    ? ((k = () => {
        let e = [`full`, `almost_full`].map((e) => {
          let t = O[e];
          return t === 0
            ? void 0
            : window.setTimeout(
                () => {
                  a.set(zn, (t) => ({ ...t, [e]: 0 }));
                },
                Math.max(0, t - Date.now()),
              );
        });
        return () => e.forEach(An);
      }),
      (A = [O, a]),
      (t[8] = O),
      (t[9] = a),
      (t[10] = k),
      (t[11] = A))
    : ((k = t[10]), (A = t[11])),
    (0, Pn.useEffect)(k, A));
  let j;
  t[12] !== E || t[13] !== w
    ? ((j = null),
      w != null && w >= 100
        ? (j = `full`)
        : w != null && w >= 80 && E && (j = `almost_full`),
      (t[12] = E),
      (t[13] = w),
      (t[14] = j))
    : (j = t[14]);
  let N;
  t[15] !== D || t[16] !== O || t[17] !== a || t[18] !== j
    ? ((N =
        j == null || O[j] !== 0
          ? null
          : (0, Y.jsx)(jn, {
              surface: j,
              canUpgrade: D,
              onDismiss: () => {
                let e = Date.now(),
                  t = e + In[j];
                try {
                  (window.sessionStorage.setItem(Ln[j], `true`),
                    window.sessionStorage.setItem(
                      `${Ln[j]}Timestamp`,
                      String(e),
                    ));
                } catch {}
                a.set(zn, (e) => ({ ...e, [j]: t }));
              },
            })),
      (t[15] = D),
      (t[16] = O),
      (t[17] = a),
      (t[18] = j),
      (t[19] = N))
    : (N = t[19]);
  let P;
  return (
    t[20] !== i || t[21] !== T || t[22] !== N
      ? ((P = i(N, T)), (t[20] = i), (t[21] = T), (t[22] = N), (t[23] = P))
      : (P = t[23]),
    P
  );
}
function An(e) {
  return window.clearTimeout(e);
}
function jn(e) {
  let n = (0, Nn.c)(37),
    { surface: r, canUpgrade: i, onDismiss: a } = e,
    o = ae(l),
    s = w(),
    c = K(),
    u = de(),
    d = nt(),
    f;
  n[0] !== i || n[1] !== u
    ? ((f = i && Me(u, `Memory Full Banner`)),
      (n[0] = i),
      (n[1] = u),
      (n[2] = f))
    : (f = n[2]);
  let p = f,
    m,
    h;
  (n[3] !== o || n[4] !== r
    ? ((m = () => {
        r === `full`
          ? t(o, Pe, { variant: Fn })
          : t(o, $e, { variant: Fn, threshold: 80 });
      }),
      (h = [r, o]),
      (n[3] = o),
      (n[4] = r),
      (n[5] = m),
      (n[6] = h))
    : ((m = n[5]), (h = n[6])),
    (0, Pn.useEffect)(m, h));
  let g;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Y.jsx)(T, {})), (n[7] = g))
    : (g = n[7]);
  let y = r === `full`,
    b;
  n[8] === y
    ? (b = n[9])
    : ((b = (0, Y.jsx)(v, {
        id: `composer.memoryCapacity.title`,
        defaultMessage: `{full, select, true {Memory full} other {Memory almost full}}`,
        description: `Composer warning title. Full means no room remains for saved memories; otherwise capacity is almost exhausted.`,
        values: { full: y },
      })),
      (n[8] = y),
      (n[9] = b));
  let x;
  n[10] !== p || n[11] !== r
    ? ((x = p
        ? (0, Y.jsx)(v, {
            id: `composer.memoryCapacity.upgradeDescription`,
            defaultMessage: `{full, select, true {Responses may feel less personalized.} other {Once memory is full, responses will feel less personalized.}} Upgrade to expand memory, or manage existing memories`,
            description: `Composer warning for free users who can upgrade their saved memory capacity.`,
            values: { full: r === `full` },
          })
        : (0, Y.jsx)(v, {
            id: `composer.memoryCapacity.manageDescription`,
            defaultMessage: `{full, select, true {New memories can't be saved, so responses may feel less personalized.} other {Once memory is full, responses will feel less personalized.}} Manage existing memories to free up space`,
            description: `Composer memory capacity warning for users without a subscription upgrade action.`,
            values: { full: r === `full` },
          })),
      (n[10] = p),
      (n[11] = r),
      (n[12] = x))
    : (x = n[12]);
  let S;
  n[13] === p
    ? (S = n[14])
    : ((S = p
        ? (0, Y.jsx)(v, {
            id: `composer.memoryCapacity.getMore`,
            defaultMessage: `Get more`,
            description: `Open subscription plans to expand saved memory capacity`,
          })
        : void 0),
      (n[13] = p),
      (n[14] = S));
  let C;
  n[15] !== d || n[16] !== o || n[17] !== r
    ? ((C = () => {
        (t(o, et, { variant: Fn, surface: r }),
          t(o, Lt, {
            action: ft.CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED,
            entryPoint:
              rt.CHATGPT_SUBSCRIPTION_UPSELL_ENTRY_POINT_MEMORY_CAPACITY_BANNER,
            productExperience:
              ct.CHATGPT_RATE_LIMIT_BANNER_PRODUCT_EXPERIENCE_CHAT,
            memorySurface:
              r === `full`
                ? Ut.CHATGPT_SUBSCRIPTION_UPSELL_MEMORY_SURFACE_FULL
                : Ut.CHATGPT_SUBSCRIPTION_UPSELL_MEMORY_SURFACE_ALMOST_FULL,
          }),
          d({
            scope: o,
            currentPlan: fe.FREE,
            source: `chatgpt_memory_capacity`,
            chatGptContext: { openModalLocation: `Memory Full Banner` },
          }));
      }),
      (n[15] = d),
      (n[16] = o),
      (n[17] = r),
      (n[18] = C))
    : (C = n[18]);
  let E;
  n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Y.jsx)(v, {
        id: `composer.memoryCapacity.manage`,
        defaultMessage: `Manage`,
        description: `Open the saved memories manager from a memory capacity warning`,
      })),
      (n[19] = E))
    : (E = n[19]);
  let D;
  n[20] !== c || n[21] !== o || n[22] !== r
    ? ((D = () => {
        (t(o, Xe, { variant: Fn, surface: r }), c(fn));
      }),
      (n[20] = c),
      (n[21] = o),
      (n[22] = r),
      (n[23] = D))
    : (D = n[23]);
  let O;
  n[24] === s
    ? (O = n[25])
    : ((O = s.formatMessage({
        id: `composer.memoryCapacity.dismiss`,
        defaultMessage: `Dismiss memory warning`,
        description: `Dismiss the composer memory capacity warning temporarily`,
      })),
      (n[24] = s),
      (n[25] = O));
  let k;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Y.jsx)(G, {})), (n[26] = k))
    : (k = n[26]);
  let A;
  n[27] !== a || n[28] !== O
    ? ((A = (0, Y.jsx)(_, {
        color: `ghost`,
        size: `inputIcon`,
        onClick: a,
        "aria-label": O,
        children: k,
      })),
      (n[27] = a),
      (n[28] = O),
      (n[29] = A))
    : (A = n[29]);
  let j;
  return (
    n[30] !== D ||
    n[31] !== A ||
    n[32] !== b ||
    n[33] !== x ||
    n[34] !== S ||
    n[35] !== C
      ? ((j = (0, Y.jsx)(Mt, {
          variant: `announcement`,
          ariaLive: `polite`,
          role: `status`,
          icon: g,
          title: b,
          content: x,
          primaryCtaText: S,
          onPrimaryCtaClick: C,
          secondaryCtaText: E,
          onSecondaryCtaClick: D,
          trailingAction: A,
        })),
        (n[30] = D),
        (n[31] = A),
        (n[32] = b),
        (n[33] = x),
        (n[34] = S),
        (n[35] = C),
        (n[36] = j))
      : (j = n[36]),
    j
  );
}
function Mn(e) {
  try {
    if (window.sessionStorage.getItem(Ln[e]) !== `true`) return 0;
    let t = window.sessionStorage.getItem(`${Ln[e]}Timestamp`);
    if (t == null) return 0;
    let n = Rn.safeParse(t),
      r = n.success ? n.data + In[e] : 0;
    return r > Date.now() ? r : 0;
  } catch {
    return 0;
  }
}
var Nn, Pn, Y, Fn, In, Ln, Rn, zn;
function Bn() {
  return (Bn = e(() => {
    ((Nn = pe()),
      Dt(),
      W(),
      (Pn = B()),
      y(),
      P(),
      _e(),
      D(),
      tt(),
      V(),
      Fe(),
      Ee(),
      Ct(),
      b(),
      ye(),
      Ke(),
      Ie(),
      I(),
      g(),
      pn(),
      p(),
      q(),
      (Y = U()),
      (Fn = `treatment_upsell_on_convo_start`),
      (In = { full: 864e5, almost_full: 2592e5 }),
      (Ln = {
        full: `oai/apps/memoryFullBannerDismissed`,
        almost_full: `oai/apps/memoryAlmostFullBannerDismissed`,
      }),
      (Rn = le().nonnegative()),
      (zn = j(l, () => ({ full: Mn(`full`), almost_full: Mn(`almost_full`) }), {
        getServerSnapshot: () => ({ full: 0, almost_full: 0 }),
      })));
  }))();
}
function Vn(e) {
  let t = (0, Hn.c)(6),
    { selectedModel: n, showLunaReserveNotice: r } = e,
    i = R(Ot, o),
    { data: a } = xe(me),
    s = xe(Yt),
    c =
      a != null &&
      (i.active || i.hardBlocked || s || a.rate_limit_upsell != null),
    l = i.hardBlocked || s,
    u;
  return (
    t[0] !== a || t[1] !== n || t[2] !== r || t[3] !== c || t[4] !== l
      ? ((u = {
          canShowUsageBanners: c,
          imageGenerationLimit: null,
          onDismissImageGenerationLimit: null,
          rateLimit: a,
          selectedModel: n,
          showLunaReserveNotice: r,
          sendBlocked: l,
        }),
        (t[0] = a),
        (t[1] = n),
        (t[2] = r),
        (t[3] = c),
        (t[4] = l),
        (t[5] = u))
      : (u = t[5]),
    hn(u)
  );
}
var Hn;
function Un() {
  return (Un = e(() => {
    ((Hn = pe()), W(), gn(), Pt(), ie(), Kt(), re());
  }))();
}
function Wn(e) {
  let t = (0, Kn.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ children: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(X.Fragment, {
              children: (0, X.jsx)(Gn, { ...r, children: n }),
            }),
            null,
          ],
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function Gn(e) {
  let t = (0, Kn.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ children: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = M(De),
    a = te(F.showEducationalTips),
    o;
  t[3] === n ? (o = t[4]) : ((o = n(null, !1)), (t[3] = n), (t[4] = o));
  let s = o,
    c;
  return (
    t[5] !== n || t[6] !== i || t[7] !== s || t[8] !== r || t[9] !== a
      ? ((c =
          i && a && r.enabled !== !1
            ? (0, X.jsx)(Ve, {
                name: `composer-tip-candidates`,
                fallback: (0, X.jsx)(X.Fragment, { children: s }),
                children: (0, X.jsx)(qn.Suspense, {
                  fallback: n(null, !0),
                  children: (0, X.jsx)(Jn, { ...r, children: n }),
                }),
              })
            : s),
        (t[5] = n),
        (t[6] = i),
        (t[7] = s),
        (t[8] = r),
        (t[9] = a),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
var Kn, qn, X, Jn;
function Yn() {
  return (Yn = e(() => {
    ((Kn = pe()),
      ve(),
      (qn = B()),
      vt(),
      Ne(),
      be(),
      r(),
      p(),
      (X = U()),
      n(),
      (Jn = E(
        async () => {
          let { useComposerTip: e } = await S(
            async () => {
              let { useComposerTip: e } = await import(
                `./composer-tip-d2cddffb1fb5.js`
              );
              return { useComposerTip: e };
            },
            __vite__mapDeps([15, 2, 1, 3, 5, 6, 16, 17, 7, 8, 18]),
            import.meta.url,
          );
          return function ({ children: t, ...n }) {
            return t(e(n), !1);
          };
        },
        { suspendToParent: !0, propagateLoadError: !0 },
      )));
  }))();
}
function Xn(e, t) {
  return e === `google_drive` && t != null && Date.now() - t < Zn;
}
var Zn, Qn;
function $n() {
  return ($n = e(() => {
    (a(),
      (Zn = 6048e5),
      (Qn = ne(
        (e) =>
          `library-google-drive-pasted-link-last-shown-at:${JSON.stringify(e)}`,
        null,
      )));
  }))();
}
function er(e) {
  if (e.length > 8192 || /[\s\\]/u.test(e)) return null;
  if (O(e)?.appId === `google-drive`) return `google_drive`;
  if (ue(e)) return `onedrive`;
  let t = new URL(e);
  return t.protocol !== `https:` ||
    t.username !== `` ||
    t.password !== `` ||
    t.port !== ``
    ? null
    : /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.sharepoint\.com$/i.test(t.hostname) &&
        t.pathname !== `/`
      ? /-my\.sharepoint\.com$/i.test(t.hostname)
        ? `onedrive`
        : `sharepoint`
      : (t.hostname === `dropbox.com` || t.hostname === `www.dropbox.com`) &&
          /^\/(?:s|sh|scl\/(?:fi|fo))\/[^/]+/.test(t.pathname)
        ? `dropbox`
        : (t.hostname === `box.com` || t.hostname.endsWith(`.box.com`)) &&
            /^\/(?:s|file|folder)\/[^/]+/.test(t.pathname)
          ? `box`
          : null;
}
function tr() {
  return (tr = e(() => {
    (d(), h());
  }))();
}
function nr(e) {
  let t = (0, or.c)(16),
    { area: n, children: r, composerController: a, disabled: o } = e,
    s = ae(l),
    c = w(),
    u = xe(ee),
    d = u.accountLoading ? null : u.accountId,
    f;
  t[0] !== u.userId || t[1] !== d
    ? ((f = [d, u.userId]), (t[0] = u.userId), (t[1] = d), (t[2] = f))
    : (f = t[2]);
  let p = R(Qn, f),
    [m, h] = (0, Z.useState)(!1),
    [g, _] = (0, Z.useState)(!1),
    [v, y] = (0, Z.useState)(null),
    b = (0, Z.useRef)(null),
    x = (0, Z.useRef)(!1),
    S = (0, Z.useRef)(0),
    T = M(`3224986812`),
    E = M(`2060455659`),
    D = M(`3001618585`),
    O = M(`3583034603`),
    k = M(`523386142`),
    A =
      v != null &&
      { box: T, dropbox: E, google_drive: D, onedrive: O, sharepoint: k }[
        v.provider
      ],
    j = v == null ? null : ut(v.provider),
    { data: P } = xe(ce),
    F;
  t[3] !== u.authenticatedAccountId || t[4] !== u.userId
    ? ((F = Je({ accountId: u.authenticatedAccountId, userId: u.userId })),
      (t[3] = u.authenticatedAccountId),
      (t[4] = u.userId),
      (t[5] = F))
    : (F = t[5]);
  let I = j != null && u.authenticatedAccountId != null && u.userId != null,
    L;
  t[6] !== F || t[7] !== I
    ? ((L = { ...F, enabled: I, staleTime: N.FIVE_MINUTES }),
      (t[6] = F),
      (t[7] = I),
      (t[8] = L))
    : (L = t[8]);
  let { data: z, isError: B, refetch: V } = H(L),
    { data: U } = zt({ appIds: j == null ? [] : [j], enabled: A }),
    W = U?.find((e) => e.id === j),
    { data: G } = H({
      ...i(j ?? ``),
      enabled: j != null && A,
      staleTime: N.FIVE_MINUTES,
    }),
    K,
    q;
  (t[9] !== d || t[10] !== a
    ? ((K = () => {
        ((b.current = null), (x.current = !1), (S.current = 0));
        let e = (e) => {
            x.current && ((S.current += e), S.current >= 20 && h(!0));
          },
          t = (e) => {
            let t = C(e.clipboardData?.getData(`text/plain`) ?? ``);
            if (t == null || d == null) return;
            let n = er(t);
            n != null &&
              (b.current?.provider !== n &&
                ((x.current = !1), (S.current = 0), h(!1), _(!1)),
              (b.current = { accountId: d, href: t, provider: n }));
          },
          n = (t) => {
            t instanceof InputEvent &&
              !t.isComposing &&
              (t.inputType === `insertText` ||
                t.inputType === `insertReplacementText`) &&
              e(Array.from(t.data ?? ``).length);
          },
          r = (t) => {
            e(Array.from(t.data).length);
          },
          i = () => {
            let e = b.current;
            y(e != null && a.getText().includes(e.href) ? e : null);
          };
        (i(),
          a.view.dom.addEventListener(`paste`, t, !0),
          a.view.dom.addEventListener(`compositionend`, r),
          a.view.dom.addEventListener(`input`, n));
        let o = We(a.view, (e) => {
          e && i();
        });
        return () => {
          (o(),
            a.view.dom.removeEventListener(`paste`, t, !0),
            a.view.dom.removeEventListener(`compositionend`, r),
            a.view.dom.removeEventListener(`input`, n));
        };
      }),
      (q = [d, a]),
      (t[9] = d),
      (t[10] = a),
      (t[11] = K),
      (t[12] = q))
    : ((K = t[11]), (q = t[12])),
    (0, Z.useEffect)(K, q));
  let te = v == null ? null : cr[v.provider],
    ne = j == null ? void 0 : z?.filter((e) => e.connector_id === j),
    re = ne?.some(ir),
    ie = ne?.find(rr),
    oe = ne != null && re === !1 && (ne.length === 0 || ie != null),
    se = u.plan != null && u.plan !== `free` && u.plan !== `free_workspace`,
    le =
      v?.accountId === d &&
      !m &&
      A &&
      se &&
      !B &&
      oe &&
      W != null &&
      G != null &&
      G.status !== `DISABLED_BY_ADMIN` &&
      te != null &&
      (g ||
        (P?.eligibleAnnouncements?.includes(te) === !0 && !Xn(v?.provider, p))),
    ue;
  t[13] !== c || t[14] !== v?.provider
    ? ((ue =
        v?.provider === `onedrive`
          ? c.formatMessage({
              id: `libraryPicker.sources.oneDrive`,
              defaultMessage: `OneDrive`,
              description: `Short product name for Microsoft's OneDrive storage provider in a ChatGPT connector prompt. Keep the OneDrive brand name unchanged.`,
            })
          : xt(c, v?.provider ?? null)),
      (t[13] = c),
      (t[14] = v?.provider),
      (t[15] = ue))
    : (ue = t[15]);
  let de = ue;
  return r({
    id: `library-pasted-link-connect`,
    isEligible: le,
    isLoading: !1,
    content:
      le && v != null && W != null && te != null && de != null
        ? (0, Q.jsx)(
            ar,
            {
              app: W,
              area: n,
              disabled: o,
              onDismiss: () => h(!0),
              onShown: () => {
                x.current ||
                  ((x.current = !0),
                  (S.current = 0),
                  _(!0),
                  v.provider === `google_drive` &&
                    s.set(Qn, [d, u.userId], Date.now()),
                  lt(s, W.id, n, he.CHATGPT_CONNECTOR_AUTH_STAGE_RENDERED),
                  Ht(s, te));
              },
              onConnected: () => {
                (lt(s, W.id, n, he.CHATGPT_CONNECTOR_AUTH_STAGE_COMPLETED),
                  V());
              },
              providerName: de,
              reauthLinkId: ie?.id,
            },
            `${d}:${v.provider}`,
          )
        : null,
  });
}
function rr(e) {
  return e.auth_status === `REAUTH_REQUIRED`;
}
function ir(e) {
  return e.auth_status === `ACTIVE`;
}
function ar(e) {
  let t = (0, or.c)(44),
    {
      app: n,
      area: r,
      disabled: i,
      onConnected: a,
      onDismiss: o,
      onShown: s,
      providerName: c,
      reauthLinkId: u,
    } = e,
    d = ae(l),
    p = w(),
    [m, h] = (0, Z.useState)(!1),
    g = (0, Z.useEffectEvent)(s),
    y;
  t[0] === g ? (y = t[1]) : ((y = () => g()), (t[0] = g), (t[1] = y));
  let b;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (t[2] = b))
    : (b = t[2]),
    (0, Z.useEffect)(y, b));
  let x;
  t[3] !== c || t[4] !== u
    ? ((x =
        u == null
          ? (0, Q.jsx)(v, {
              id: `artifacts.library.providers.connect_prompt.title`,
              defaultMessage: `Connect {provider} to work with this link`,
              description: `Headline in a connection prompt after a ChatGPT user pastes a supported app link without an active connection. Placeholder {provider} is the app brand name Google Drive, SharePoint, OneDrive, Dropbox, or Box. The link can refer to a file or folder; do not promise access before authorization.`,
              values: { provider: c },
            })
          : (0, Q.jsx)(v, {
              id: `artifacts.library.providers.reconnect_prompt.title`,
              defaultMessage: `Reconnect {provider} to work with this link`,
              description: `Headline in a ChatGPT connection prompt after a user pastes a supported file or folder link whose app connection requires authorization again. Placeholder {provider} is the app brand name Google Drive, SharePoint, OneDrive, Dropbox, or Box. Authorization and file permissions still apply.`,
              values: { provider: c },
            })),
      (t[3] = c),
      (t[4] = u),
      (t[5] = x))
    : (x = t[5]);
  let S = x,
    C;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Q.jsx)(v, {
        id: `artifacts.library.providers.connect_prompt.description`,
        defaultMessage: `Search your files, ask questions, and use tools without leaving ChatGPT`,
        description: `Supporting text in a ChatGPT connection prompt shown after a user pastes a Google Drive, SharePoint, OneDrive, Dropbox, or Box link without an active account connection. It describes the benefits of connecting that app. ChatGPT is a product name. Files means the user's files in the named app; authorization and app permissions still apply. Terminology update: 'tool(s)' replaces 'action(s)' for callable app capabilities. Preserve the existing translation where appropriate, changing the term and any required grammar; meaning and placeholders are unchanged.`,
      })),
      (t[6] = C))
    : (C = t[6]);
  let T;
  t[7] !== n.id || t[8] !== r || t[9] !== d
    ? ((T = () => {
        (lt(d, n.id, r, he.CHATGPT_CONNECTOR_AUTH_STAGE_ACTION_CLICKED), h(!0));
      }),
      (t[7] = n.id),
      (t[8] = r),
      (t[9] = d),
      (t[10] = T))
    : (T = t[10]);
  let E;
  t[11] === u
    ? (E = t[12])
    : ((E =
        u == null
          ? (0, Q.jsx)(v, {
              id: `artifacts.library.providers.connect_prompt.button.connect`,
              defaultMessage: `Connect`,
              description: `Short button label in the ChatGPT composer connection prompt shown after a user pastes a supported storage-app link. Activating it opens that app's authorization flow.`,
            })
          : (0, Q.jsx)(v, {
              id: `artifacts.library.providers.connection_status.reconnect`,
              defaultMessage: `Reconnect`,
              description: `Short button label in a ChatGPT composer prompt for renewing an app connection that requires authorization again.`,
            })),
      (t[11] = u),
      (t[12] = E));
  let D;
  t[13] !== i || t[14] !== T || t[15] !== E
    ? ((D = (0, Q.jsx)(_, {
        color: `outline`,
        disabled: i,
        size: `composerSm`,
        onClick: T,
        children: E,
      })),
      (t[13] = i),
      (t[14] = T),
      (t[15] = E),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] === p
    ? (O = t[18])
    : ((O = p.formatMessage({
        id: `artifacts.library.providers.connect_prompt.dismiss.aria_label`,
        defaultMessage: `Dismiss connection suggestion`,
        description: `Accessible label for the close button in the ChatGPT composer connection prompt shown after a user pastes a supported storage-app link. Activating it dismisses the suggestion without changing app connections.`,
      })),
      (t[17] = p),
      (t[18] = O));
  let k;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(G, {})), (t[19] = k))
    : (k = t[19]);
  let A;
  t[20] !== o || t[21] !== O
    ? ((A = (0, Q.jsx)(_, {
        "aria-label": O,
        color: `ghost`,
        size: `composerSm`,
        uniform: !0,
        onClick: o,
        children: k,
      })),
      (t[20] = o),
      (t[21] = O),
      (t[22] = A))
    : (A = t[22]);
  let j;
  t[23] !== A || t[24] !== D
    ? ((j = (0, Q.jsxs)(Q.Fragment, { children: [D, A] })),
      (t[23] = A),
      (t[24] = D),
      (t[25] = j))
    : (j = t[25]);
  let M;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(f, {})), (t[26] = M))
    : (M = t[26]);
  let N;
  t[27] !== n.iconUrl || t[28] !== n.iconUrlDark || t[29] !== n.id
    ? ((N = (0, Q.jsx)(He, {
        alt: ``,
        connectorId: n.id,
        fallback: M,
        logoDarkUrl: n.iconUrlDark,
        logoUrl: n.iconUrl,
        size: 20,
      })),
      (t[27] = n.iconUrl),
      (t[28] = n.iconUrlDark),
      (t[29] = n.id),
      (t[30] = N))
    : (N = t[30]);
  let P;
  t[31] !== j || t[32] !== N || t[33] !== S
    ? ((P = (0, Q.jsx)(Mt, {
        attachedToComposer: !0,
        content: C,
        customCtas: j,
        icon: N,
        role: `status`,
        stackOnNarrow: !0,
        title: S,
      })),
      (t[31] = j),
      (t[32] = N),
      (t[33] = S),
      (t[34] = P))
    : (P = t[34]);
  let F;
  t[35] !== n || t[36] !== r || t[37] !== m || t[38] !== a || t[39] !== u
    ? ((F = m
        ? (0, Q.jsx)(sr, {
            app: n,
            area: r,
            onConnected: a,
            onOpenChange: h,
            reauthLinkId: u,
          })
        : null),
      (t[35] = n),
      (t[36] = r),
      (t[37] = m),
      (t[38] = a),
      (t[39] = u),
      (t[40] = F))
    : (F = t[40]);
  let I;
  return (
    t[41] !== P || t[42] !== F
      ? ((I = (0, Q.jsxs)(`div`, {
          className: `select-none`,
          children: [P, F],
        })),
        (t[41] = P),
        (t[42] = F),
        (t[43] = I))
      : (I = t[43]),
    I
  );
}
var or, Z, Q, sr, cr;
function lr() {
  return (lr = e(() => {
    ((or = pe()),
      d(),
      z(),
      ge(),
      W(),
      (Z = B()),
      y(),
      c(),
      at(),
      Vt(),
      oe(),
      Ze(),
      V(),
      ke(),
      _t(),
      Ct(),
      b(),
      ye(),
      be(),
      St(),
      It(),
      g(),
      p(),
      u(),
      jt(),
      $n(),
      tr(),
      (Q = U()),
      n(),
      (sr = E(
        async () =>
          (
            await S(
              async () => {
                let { LibraryPastedLinkConnectModal: e } = await import(
                  `./pasted-link-connect-modal-87a0379ff206.js`
                );
                return { LibraryPastedLinkConnectModal: e };
              },
              __vite__mapDeps([19, 2, 1, 3, 5, 6, 20]),
              import.meta.url,
            )
          ).LibraryPastedLinkConnectModal,
      )),
      (cr = {
        box: `oai/apps/hasSeenLibraryBoxPastedLinkConnect`,
        dropbox: `oai/apps/hasSeenLibraryDropboxPastedLinkConnect`,
        google_drive: `oai/apps/hasSeenLibraryGoogleDrivePastedLinkConnect`,
        onedrive: `oai/apps/hasSeenLibrarySharePointPastedLinkConnect`,
        sharepoint: `oai/apps/hasSeenLibrarySharePointPastedLinkConnect`,
      }));
  }))();
}
function ur(e) {
  let t = (0, mr.c)(7),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = (t) =>
        e.area === `work`
          ? (0, $.jsx)(dr, { ...e, pastedLinkAnnouncement: t })
          : (0, $.jsx)(fr, {
              ...e,
              pastedLinkAnnouncement: t,
              workUsage: null,
            })),
      (t[0] = e),
      (t[1] = n));
  let r;
  return (
    t[2] !== e.area ||
    t[3] !== e.composerController ||
    t[4] !== e.composerDisabled ||
    t[5] !== n
      ? ((r = (0, $.jsx)(nr, {
          area: e.area,
          composerController: e.composerController,
          disabled: e.composerDisabled,
          children: n,
        })),
        (t[2] = e.area),
        (t[3] = e.composerController),
        (t[4] = e.composerDisabled),
        (t[5] = n),
        (t[6] = r))
      : (r = t[6]),
    r
  );
}
function dr(e) {
  let t = (0, mr.c)(6),
    n;
  t[0] !== e.selectedModel || t[1] !== e.showLunaReserveNotice
    ? ((n = {
        selectedModel: e.selectedModel,
        showLunaReserveNotice: e.showLunaReserveNotice,
      }),
      (t[0] = e.selectedModel),
      (t[1] = e.showLunaReserveNotice),
      (t[2] = n))
    : (n = t[2]);
  let r = Vn(n),
    i;
  return (
    t[3] !== e || t[4] !== r
      ? ((i = (0, $.jsx)(fr, { ...e, workUsage: r })),
        (t[3] = e),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function fr(e) {
  let t = (0, mr.c)(17),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ pastedLinkAnnouncement: n, workUsage: o, ...r } = e),
      (i = Jt(`safety-access`, r.safetyAccessBanner)),
      (a = Jt(`chatgpt-rate-limit`, r.rateLimitBanner)),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s;
  t[6] === o
    ? (s = t[7])
    : ((s = Jt(`work-luna-reserve`, o)), (t[6] = o), (t[7] = s));
  let c;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = Jt(`dictation-first-use`, (0, $.jsx)(qt, {}))), (t[8] = c))
    : (c = t[8]);
  let l;
  t[9] !== n || t[10] !== i || t[11] !== a || t[12] !== s
    ? ((l = [i, a, s, n, c]),
      (t[9] = n),
      (t[10] = i),
      (t[11] = a),
      (t[12] = s),
      (t[13] = l))
    : (l = t[13]);
  let u = l,
    d;
  return (
    t[14] !== u || t[15] !== r
      ? ((d =
          r.conversationId == null
            ? (0, $.jsx)(Xt, {
                area: r.area,
                candidates: u,
                homeCandidates: r.homeCandidates,
              })
            : (0, $.jsx)(pr, {
                ...r,
                conversationId: r.conversationId,
                candidates: u,
              })),
        (t[14] = u),
        (t[15] = r),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function pr(e) {
  let t = (0, mr.c)(22),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ candidates: n, conversationId: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] !== r || t[5] !== i.beaconProps
    ? ((a = { ...i.beaconProps, conversationId: r }),
      (t[4] = r),
      (t[5] = i.beaconProps),
      (t[6] = a))
    : (a = t[6]);
  let o = _n(a),
    s;
  t[7] !== o ||
  t[8] !== n ||
  t[9] !== r ||
  t[10] !== i.area ||
  t[11] !== i.beaconProps ||
  t[12] !== i.homeCandidates ||
  t[13] !== i.isHomeMenu ||
  t[14] !== i.onStartVoice
    ? ((s = (e) =>
        (0, $.jsx)(kn, {
          conversationId: r,
          enabled:
            i.area === `chat` &&
            !i.isHomeMenu &&
            !i.beaconProps.isTemporaryChat,
          children: (t, a) =>
            (0, $.jsx)(Wn, {
              conversationId: r,
              enabled: !i.isHomeMenu,
              isWorkMode: i.area === `work`,
              onStartVoice: i.onStartVoice,
              children: (r, s) =>
                (0, $.jsx)(Xt, {
                  area: i.area,
                  homeCandidates: i.homeCandidates,
                  candidates: [
                    ...n,
                    { ...Jt(`memory-capacity`, t), isLoading: a },
                    Jt(`file-upload-limit`, e),
                    Jt(`conversation-beacon`, i.isHomeMenu ? null : o),
                    { ...Jt(`composer-tip`, r), isLoading: s },
                  ],
                }),
            }),
        })),
      (t[7] = o),
      (t[8] = n),
      (t[9] = r),
      (t[10] = i.area),
      (t[11] = i.beaconProps),
      (t[12] = i.homeCandidates),
      (t[13] = i.isHomeMenu),
      (t[14] = i.onStartVoice),
      (t[15] = s))
    : (s = t[15]);
  let c;
  return (
    t[16] !== r ||
    t[17] !== i.allowFileUploadUpgrade ||
    t[18] !== i.fileUploadLimitsQueryKey ||
    t[19] !== i.trackShownImpressions ||
    t[20] !== s
      ? ((c = (0, $.jsx)(Sn, {
          allowUpgrade: i.allowFileUploadUpgrade,
          conversationId: r,
          metadataQueryKey: i.fileUploadLimitsQueryKey,
          trackImpression: i.trackShownImpressions,
          children: s,
        })),
        (t[16] = r),
        (t[17] = i.allowFileUploadUpgrade),
        (t[18] = i.fileUploadLimitsQueryKey),
        (t[19] = i.trackShownImpressions),
        (t[20] = s),
        (t[21] = c))
      : (c = t[21]),
    c
  );
}
var mr, $;
function hr() {
  return (hr = e(() => {
    ((mr = pe()),
      xn(),
      On(),
      Bn(),
      Un(),
      Gt(),
      nn(),
      Yn(),
      Qt(),
      lr(),
      ($ = U()));
  }))();
}
hr();
export { ur as ChatGptAnnouncementCandidates };
//# sourceMappingURL=chatgpt-announcement-candidates-e39842063926.js.map
