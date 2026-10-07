import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  BH as n,
  Din as r,
  Dqt as i,
  EU as a,
  FU as o,
  FW as s,
  GJt as ee,
  HH as c,
  HMt as l,
  IH as u,
  KJt as d,
  KNt as f,
  LE as te,
  LW as p,
  N6t as m,
  Nin as h,
  Oin as g,
  RE as ne,
  RW as re,
  Rin as ie,
  SG as ae,
  UJt as oe,
  UPt as _,
  WJt as se,
  WMt as ce,
  YH as v,
  YPt as le,
  YV as y,
  ZH as ue,
  _7t as de,
  _Rt as fe,
  _Yt as pe,
  cd as b,
  cdn as me,
  cfn as x,
  eU as he,
  eln as S,
  f7t as C,
  gYt as w,
  ldn as ge,
  m7t as _e,
  mU as ve,
  qMt as ye,
  sd as be,
  sfn as xe,
  t8t as Se,
  tH as Ce,
  vNt as T,
  vYt as E,
  xG as we,
  y7t as Te,
  zW as D,
} from "./app-shared-122c56612a72.js";
import {
  A$t as Ee,
  Arn as De,
  Ayn as O,
  BB as Oe,
  CB as ke,
  EB as Ae,
  FB as je,
  Fyn as Me,
  GMn as k,
  HMn as Ne,
  JB as Pe,
  MB as Fe,
  NB as Ie,
  OLt as Le,
  PB as Re,
  TB as A,
  Trn as j,
  VB as M,
  WMn as ze,
  YB as Be,
  _xt as N,
  eMn as Ve,
  eyn as P,
  hyn as He,
  jrn as F,
  k$t as Ue,
  kLt as I,
  myn as L,
  n_n as R,
  oyn as We,
  rMn as Ge,
  r_n as z,
  syn as Ke,
  vxt as qe,
  wB as Je,
  xrn as Ye,
  yrn as Xe,
} from "./app-initial-69cd8dbddec5.js";
import { c as B, s as Ze } from "./mcp-plugin-logo-3b208023b9f0.js";
import { n as V, t as Qe } from "./apps-availability-a6dc310fcea9.js";
import {
  n as $e,
  t as et,
} from "./first-app-connect-ambient-suggestions-6cea5830a4bb.js";
import { n as tt, r as nt, t as rt } from "./state-f8128ded1532.js";
function it(e) {
  let t = (0, at.c)(129),
    { conversationId: n, hostId: r, requestId: a, auth: o } = e,
    s = _e(ee),
    c = ie(),
    l = pe(),
    u = ye(),
    d = Te(le),
    [f, m] = (0, ot.useState)(!1),
    [g, ne] = (0, ot.useState)(!1),
    [ae, _] = (0, ot.useState)(!1),
    se = (0, ot.useRef)(!1),
    v = ce(`403472035`),
    y = r === `durable` ? i : r,
    ue;
  t[0] === y ? (ue = t[1]) : ((ue = { hostId: y }), (t[0] = y), (t[1] = ue));
  let { data: de, hardRefetchAppsList: b, isPending: me } = Ge(ue),
    x;
  t[2] === de
    ? (x = t[3])
    : ((x = de === void 0 ? [] : de), (t[2] = de), (t[3] = x));
  let he = x,
    S;
  t[4] === o.connector.connector_id
    ? (S = t[5])
    : ((S = [o.connector.connector_id]),
      (t[4] = o.connector.connector_id),
      (t[5] = S));
  let C;
  t[6] !== y || t[7] !== S
    ? ((C = { appIds: S, hostId: y }), (t[6] = y), (t[7] = S), (t[8] = C))
    : (C = t[8]);
  let { data: w } = qe(C),
    ve;
  t[9] === w
    ? (ve = t[10])
    : ((ve = w === void 0 ? [] : w), (t[9] = w), (t[10] = ve));
  let xe = ve,
    Se;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = () => {
        m(!0);
      }),
      (t[11] = Se))
    : (Se = t[11]);
  let Ce;
  t[12] === r
    ? (Ce = t[13])
    : ((Ce = { hostId: r, onExternalConnectStarted: Se }),
      (t[12] = r),
      (t[13] = Ce));
  let {
      clearConnectingApp: T,
      clearPendingAppConnect: E,
      connectingApp: we,
      handleAppConnectOAuthStarted: D,
      handleConnectApp: Ee,
      handleOpenAppUrl: De,
      isAppConnectPending: O,
    } = Je(Ce),
    { isAppConnectCallbackClaimed: ke } = He(),
    Me;
  t[14] !== he || t[15] !== o.connector.connector_id
    ? ((Me = he.find((e) => e.id === o.connector.connector_id) ?? null),
      (t[14] = he),
      (t[15] = o.connector.connector_id),
      (t[16] = Me))
    : (Me = t[16]);
  let k = Me,
    Fe;
  t[17] !== o.connector.connector_id || t[18] !== xe
    ? ((Fe = xe.find((e) => e.id === o.connector.connector_id) ?? null),
      (t[17] = o.connector.connector_id),
      (t[18] = xe),
      (t[19] = Fe))
    : (Fe = t[19]);
  let Re = Fe,
    A = Re?.name ?? o.connector.connector_name,
    j = o.connector.auth_reason,
    M = j === `missing_link`,
    Be;
  t[20] === o.connector.connector_id
    ? (Be = t[21])
    : ((Be = re(o.connector.connector_id)),
      (t[20] = o.connector.connector_id),
      (t[21] = Be));
  let N = Be != null,
    Ve = j === `oauth_upgrade_required`,
    P,
    F;
  t[22] !== o.connector.connector_id || t[23] !== M || t[24] !== u
    ? ((P = Ne({
        connectorId: o.connector.connector_id,
        disableExposureLog: !0,
        statsigClient: u,
      })),
      (F = M && ze(o.connector.connector_id, P) != null),
      (t[22] = o.connector.connector_id),
      (t[23] = M),
      (t[24] = u),
      (t[25] = P),
      (t[26] = F))
    : ((P = t[25]), (F = t[26]));
  let Ue = F,
    I;
  t[27] !== o.connector.connector_id || t[28] !== M || t[29] !== u
    ? ((I =
        M &&
        Ie({
          connectorId: o.connector.connector_id,
          disableExposureLog: !0,
          statsigClient: u,
        })),
      (t[27] = o.connector.connector_id),
      (t[28] = M),
      (t[29] = u),
      (t[30] = I))
    : (I = t[30]);
  let L = I,
    R = Ue || L,
    We,
    z,
    Ke;
  t[31] !== o.connector.connector_id ||
  t[32] !== n ||
  t[33] !== f ||
  t[34] !== ke ||
  t[35] !== O ||
  t[36] !== a ||
  t[37] !== N
    ? ((z = {
        kind: `connector-auth-elicitation`,
        conversationId: n,
        requestId: a,
      }),
      (We = ke(o.connector.connector_id, z)),
      (Ke = !N && (f || O(o.connector.connector_id, z))),
      (t[31] = o.connector.connector_id),
      (t[32] = n),
      (t[33] = f),
      (t[34] = ke),
      (t[35] = O),
      (t[36] = a),
      (t[37] = N),
      (t[38] = We),
      (t[39] = z),
      (t[40] = Ke))
    : ((We = t[38]), (z = t[39]), (Ke = t[40]));
  let Ye = Ke,
    Xe = Ye ? U.continue : M ? U.connect : Ve ? U.updateAccess : U.reconnect,
    B;
  t[41] !== o.connector.connector_id ||
  t[42] !== E ||
  t[43] !== n ||
  t[44] !== r ||
  t[45] !== a ||
  t[46] !== z ||
  t[47] !== s
    ? ((B = (e) => {
        se.current ||
          ((se.current = !0),
          E({ appId: o.connector.connector_id, resumeTarget: z }),
          oe(s, r).replyWithMcpServerElicitationResponse(n, a, fe(e)));
      }),
      (t[41] = o.connector.connector_id),
      (t[42] = E),
      (t[43] = n),
      (t[44] = r),
      (t[45] = a),
      (t[46] = z),
      (t[47] = s),
      (t[48] = B))
    : (B = t[48]);
  let V = B,
    Qe;
  t[49] === V
    ? (Qe = t[50])
    : ((Qe = () => {
        V(`decline`);
      }),
      (t[49] = V),
      (t[50] = Qe));
  let $e = Qe,
    et;
  t[51] !== o.connector.connector_id ||
  t[52] !== A ||
  t[53] !== b ||
  t[54] !== c ||
  t[55] !== V ||
  t[56] !== v ||
  t[57] !== d
    ? ((et = async () => {
        if (v) {
          V(`accept`);
          return;
        }
        (_(!0),
          await (async () => {
            try {
              if (
                (
                  (await b()).find((e) => e.id === o.connector.connector_id) ??
                  null
                )?.isAccessible !== !0
              ) {
                d.warning(
                  c.formatMessage(U.connectorNotReady, { connectorName: A }),
                );
                return;
              }
              V(`accept`);
            } catch (e) {
              let t = e;
              (ge.error(`Failed to refresh connector auth readiness`, {
                safe: { connectorId: o.connector.connector_id },
                sensitive: { error: t },
              }),
                d.danger(c.formatMessage(U.genericLoadError), {
                  errorAnalytics: {
                    toastId: `inlineConnectorAuthRequestCard.handleContinue.genericLoadError`,
                  },
                }));
            }
          })().finally(() => {
            _(!1);
          }));
      }),
      (t[51] = o.connector.connector_id),
      (t[52] = A),
      (t[53] = b),
      (t[54] = c),
      (t[55] = V),
      (t[56] = v),
      (t[57] = d),
      (t[58] = et))
    : (et = t[58]);
  let tt = et,
    nt;
  t[59] !== o.connector.connector_id ||
  t[60] !== o.connector.install_url ||
  t[61] !== o.connector.link_id ||
  t[62] !== o.connector.requested_scopes ||
  t[63] !== o.url ||
  t[64] !== j ||
  t[65] !== y ||
  t[66] !== A ||
  t[67] !== P ||
  t[68] !== D ||
  t[69] !== Ee ||
  t[70] !== De ||
  t[71] !== c ||
  t[72] !== me ||
  t[73] !== k ||
  t[74] !== l ||
  t[75] !== V ||
  t[76] !== N ||
  t[77] !== z ||
  t[78] !== s ||
  t[79] !== Ue ||
  t[80] !== L ||
  t[81] !== R ||
  t[82] !== d
    ? ((nt = async () => {
        if (N) {
          ne(!0);
          return;
        }
        (R && me) ||
          (_(!0),
          await (async () => {
            if (R && k != null) {
              let e = {
                scope: s,
                appId: o.connector.connector_id,
                browserAccountId: void 0,
                hostId: y,
                queryClient: l,
              };
              if (
                (await (Ue ? je({ ...e, connectors: P }) : Ae(e))).length > 0
              ) {
                await Ee(k, {
                  forceInApp: !0,
                  googleOAuthBundlePrepared: Ue,
                  microsoftOAuthBundlePrepared: L,
                });
                return;
              }
            }
            let e = {
                id: o.connector.connector_id,
                installUrl: k?.installUrl ?? o.connector.install_url,
                name: A,
              },
              t = await p({
                scope: s,
                app: e,
                authReason: j,
                fallbackUrl: o.url,
                linkId: o.connector.link_id,
                onOAuthStarted: void 0,
                openInBrowser: (e) => {
                  De(e);
                },
                queryClient: l,
                requestedScopes: o.connector.requested_scopes,
              });
            switch (t.kind) {
              case `requires-mfa`:
              case `requires-connection-form`:
                ne(!0);
                return;
              case `connected-directly`:
                V(`accept`);
                return;
              case `oauth-started`:
                (D({ app: e, redirectUrl: t.redirectUrl, resumeTarget: z }),
                  m(!0));
                return;
              case `browser-fallback`:
                m(!0);
                return;
              case `failed`:
                d.danger(
                  c.formatMessage({
                    id: `composer.connectorAuth.startError`,
                    defaultMessage: `Could not start connector authentication`,
                    description: `Toast shown when a connector auth elicitation cannot start authentication`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `composer.connectorAuth.startError`,
                    },
                  },
                );
                return;
            }
          })().finally(() => {
            _(!1);
          }));
      }),
      (t[59] = o.connector.connector_id),
      (t[60] = o.connector.install_url),
      (t[61] = o.connector.link_id),
      (t[62] = o.connector.requested_scopes),
      (t[63] = o.url),
      (t[64] = j),
      (t[65] = y),
      (t[66] = A),
      (t[67] = P),
      (t[68] = D),
      (t[69] = Ee),
      (t[70] = De),
      (t[71] = c),
      (t[72] = me),
      (t[73] = k),
      (t[74] = l),
      (t[75] = V),
      (t[76] = N),
      (t[77] = z),
      (t[78] = s),
      (t[79] = Ue),
      (t[80] = L),
      (t[81] = R),
      (t[82] = d),
      (t[83] = nt))
    : (nt = t[83]);
  let rt = nt,
    it;
  t[84] !== tt || t[85] !== rt || t[86] !== Ye
    ? ((it = () => {
        if (Ye) {
          tt();
          return;
        }
        rt();
      }),
      (t[84] = tt),
      (t[85] = rt),
      (t[86] = Ye),
      (t[87] = it))
    : (it = t[87]);
  let st = it;
  if (o.connector.connection_consent != null) return null;
  let W;
  if (M) {
    let e;
    (t[88] === A
      ? (e = t[89])
      : ((e = (0, H.jsx)(h, {
          ...U.missingConnectionDescription,
          values: { connectorName: A },
        })),
        (t[88] = A),
        (t[89] = e)),
      (W = e));
  } else if (Ve) {
    let e;
    (t[90] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, H.jsx)(h, { ...U.missingScopesDescription })), (t[90] = e))
      : (e = t[90]),
      (W = e));
  } else {
    let e;
    (t[91] === A
      ? (e = t[92])
      : ((e = (0, H.jsx)(h, {
          ...U.reconnectDescription,
          values: { connectorName: A },
        })),
        (t[91] = A),
        (t[92] = e)),
      (W = e));
  }
  let G = Re?.iconUrl,
    K = Re?.iconUrlDark,
    q;
  t[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, H.jsx)(te, {
        className: `text-secondary`,
        "aria-hidden": !1,
        asset: be,
      })),
      (t[93] = q))
    : (q = t[93]);
  let J;
  t[94] !== o.connector.connector_id ||
  t[95] !== A ||
  t[96] !== G ||
  t[97] !== K
    ? ((J = (0, H.jsx)(Le, {
        alt: A,
        className: `icon-md rounded-sm object-contain`,
        knownAppId: o.connector.connector_id,
        logoUrl: G,
        logoDarkUrl: K,
        fallback: q,
      })),
      (t[94] = o.connector.connector_id),
      (t[95] = A),
      (t[96] = G),
      (t[97] = K),
      (t[98] = J))
    : (J = t[98]);
  let Y;
  t[99] === Xe
    ? (Y = t[100])
    : ((Y = (0, H.jsx)(h, { ...Xe })), (t[99] = Xe), (t[100] = Y));
  let ct = ae || We || (R && me),
    lt;
  t[101] !== A ||
  t[102] !== W ||
  t[103] !== $e ||
  t[104] !== st ||
  t[105] !== J ||
  t[106] !== Y ||
  t[107] !== ct
    ? ((lt = (0, H.jsx)(Ze, {
        icon: J,
        title: A,
        description: W,
        primaryActionLabel: Y,
        isPrimaryActionLoading: ct,
        onDecline: $e,
        onSubmit: st,
      })),
      (t[101] = A),
      (t[102] = W),
      (t[103] = $e),
      (t[104] = st),
      (t[105] = J),
      (t[106] = Y),
      (t[107] = ct),
      (t[108] = lt))
    : (lt = t[108]);
  let ut;
  t[109] !== o.connector.connector_id ||
  t[110] !== o.connector.link_id ||
  t[111] !== j ||
  t[112] !== y ||
  t[113] !== b ||
  t[114] !== V ||
  t[115] !== g
    ? ((ut = g
        ? (0, H.jsx)(Oe, {
            connectorId: o.connector.connector_id,
            connectorAuth: { authReason: j, linkId: o.connector.link_id },
            hostId: y,
            onConnected: () => {
              (V(`accept`),
                b().catch(() => {
                  ge.warning(`Failed to refresh apps after connection`, {
                    safe: { connectorId: o.connector.connector_id },
                  });
                }));
            },
            onOpenChange: (e) => {
              e || ne(!1);
            },
          })
        : null),
      (t[109] = o.connector.connector_id),
      (t[110] = o.connector.link_id),
      (t[111] = j),
      (t[112] = y),
      (t[113] = b),
      (t[114] = V),
      (t[115] = g),
      (t[116] = ut))
    : (ut = t[116]);
  let X;
  t[117] !== T ||
  t[118] !== we ||
  t[119] !== y ||
  t[120] !== D ||
  t[121] !== V ||
  t[122] !== z ||
  t[123] !== R
    ? ((X = R
        ? (0, H.jsx)(Pe, {
            app: we,
            hostId: y,
            onConnected: () => {
              V(`accept`);
            },
            onExternalConnectStarted: () => {
              m(!0);
            },
            getOAuthResumeContext: () => ({ resumeTarget: z }),
            onOAuthStarted: (e) => {
              (D({ ...e }), m(!0));
            },
            onOpenChange: (e) => {
              e || T();
            },
          })
        : null),
      (t[117] = T),
      (t[118] = we),
      (t[119] = y),
      (t[120] = D),
      (t[121] = V),
      (t[122] = z),
      (t[123] = R),
      (t[124] = X))
    : (X = t[124]);
  let dt;
  return (
    t[125] !== lt || t[126] !== ut || t[127] !== X
      ? ((dt = (0, H.jsxs)(H.Fragment, { children: [lt, ut, X] })),
        (t[125] = lt),
        (t[126] = ut),
        (t[127] = X),
        (t[128] = dt))
      : (dt = t[128]),
    dt
  );
}
var at, ot, H, U;
function st() {
  return (st = e(() => {
    ((at = xe()),
      b(),
      w(),
      C(),
      E(),
      T(),
      (ot = x()),
      g(),
      se(),
      s(),
      M(),
      L(),
      D(),
      k(),
      Re(),
      Fe(),
      A(),
      N(),
      Ve(),
      ke(),
      t(),
      I(),
      P(),
      ne(),
      _(),
      d(),
      Be(),
      f(),
      l(),
      me(),
      B(),
      (H = S()),
      (U = r({
        reconnect: {
          id: `composer.connectorAuth.reconnect.button.label`,
          defaultMessage: `Reconnect`,
          description: `Primary action label for reconnecting expired connector credentials.`,
        },
        continue: {
          id: `composer.connectorAuth.continue.button.label`,
          defaultMessage: `Continue`,
          description: `Primary action label shown after the user has opened the connector auth flow and Codex is checking whether auth completed.`,
        },
        connect: {
          id: `composer.connectorAuth.connect.button.label`,
          defaultMessage: `Connect`,
          description: `Primary action label for starting a first-time connector auth flow.`,
        },
        updateAccess: {
          id: `composer.connectorAuth.updateAccess.button.label`,
          defaultMessage: `Update access`,
          description: `Primary action label for starting a connector permission-upgrade auth flow.`,
        },
        missingConnectionDescription: {
          id: `composer.connectorAuth.missingConnection.description`,
          defaultMessage: `ChatGPT needs access to {connectorName} to help with this request`,
          description: `Description for a connector auth elicitation that requires first-time connection. Placeholder {connectorName} is the connector name, for example Gmail.`,
        },
        missingScopesDescription: {
          id: `composer.connectorAuth.missingScopes.description`,
          defaultMessage: `Your current connection doesn't include the permissions needed for this request.`,
          description: `Description for a connector auth elicitation that requires additional permissions.`,
        },
        reconnectDescription: {
          id: `composer.connectorAuth.reconnect.description`,
          defaultMessage: `Your {connectorName} connection has expired. Reconnect it before ChatGPT can use it for this request.`,
          description: `Description for a connector auth elicitation that requires reconnecting expired connector credentials. Placeholder {connectorName} is the connector name, for example Gmail.`,
        },
        connectorNotReady: {
          id: `composer.connectorAuth.connectorNotReady`,
          defaultMessage: `{connectorName} is not ready yet. Finish signing in, then continue`,
          description: `Toast shown when a connector auth elicitation has not completed yet`,
        },
        genericLoadError: {
          id: `composer.connectorAuth.loadError`,
          defaultMessage: `Could not refresh this connector`,
          description: `Toast shown when a connector auth elicitation cannot refresh connector state`,
        },
      })));
  }))();
}
function W(e) {
  let t = (0, G.c)(25),
    { onboarding: n } = e,
    r = _e(ee),
    i;
  t[0] === n.plugin
    ? (i = t[1])
    : ((i = De(n.plugin)), (t[0] = n.plugin), (t[1] = i));
  let a = i,
    o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, K.jsx)(Ue, { className: `icon-md text-secondary` })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== n.plugin.logoDarkPath || t[4] !== n.plugin.logoPath || t[5] !== a
    ? ((s = (0, K.jsx)(Le, {
        alt: a,
        className: `icon-md rounded-sm object-contain`,
        logoDarkUrl: n.plugin.logoDarkPath,
        logoUrl: n.plugin.logoPath,
        fallback: o,
      })),
      (t[3] = n.plugin.logoDarkPath),
      (t[4] = n.plugin.logoPath),
      (t[5] = a),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === a
    ? (c = t[8])
    : ((c = (0, K.jsx)(h, {
        id: `plugins.onboarding.title`,
        defaultMessage: `{pluginName} is ready for use`,
        description: `Title after installing a plugin that offers a setup conversation`,
        values: { pluginName: a },
      })),
      (t[7] = a),
      (t[8] = c));
  let l;
  t[9] === a
    ? (l = t[10])
    : ((l = (0, K.jsx)(h, {
        id: `plugins.onboarding.description`,
        defaultMessage: `Set up {pluginName} to start using it in ChatGPT`,
        description: `Invites the user to set up their newly installed plugin in a conversation`,
        values: { pluginName: a },
      })),
      (t[9] = a),
      (t[10] = l));
  let u, d;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, K.jsx)(h, {
        id: `plugins.onboarding.inline.setup`,
        defaultMessage: `Setup`,
        description: `Start optional setup for the newly installed plugin in this conversation`,
      })),
      (d = (0, K.jsx)(h, {
        id: `plugins.onboarding.inline.skip`,
        defaultMessage: `Skip`,
        description: `Skip optional plugin setup and resume the conversation's original task`,
      })),
      (t[11] = u),
      (t[12] = d))
    : ((u = t[11]), (d = t[12]));
  let f = n.submittingAction === `setup`,
    te = n.submittingAction === `skip`,
    p,
    m;
  t[13] !== n || t[14] !== r
    ? ((p = () => void nt(r, n, `skip`)),
      (m = () => void nt(r, n, `setup`)),
      (t[13] = n),
      (t[14] = r),
      (t[15] = p),
      (t[16] = m))
    : ((p = t[15]), (m = t[16]));
  let g;
  return (
    t[17] !== p ||
    t[18] !== m ||
    t[19] !== s ||
    t[20] !== c ||
    t[21] !== l ||
    t[22] !== f ||
    t[23] !== te
      ? ((g = (0, K.jsx)(Ze, {
          icon: s,
          title: c,
          description: l,
          primaryActionLabel: u,
          secondaryActionLabel: d,
          isPrimaryActionLoading: f,
          isSecondaryActionLoading: te,
          onDecline: p,
          onSubmit: m,
        })),
        (t[17] = p),
        (t[18] = m),
        (t[19] = s),
        (t[20] = c),
        (t[21] = l),
        (t[22] = f),
        (t[23] = te),
        (t[24] = g))
      : (g = t[24]),
    g
  );
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = xe()), C(), F(), g(), I(), Ee(), B(), d(), rt(), (K = S()));
  }))();
}
function J(e) {
  let t = (0, X.c)(7),
    n;
  t[0] !== e.conversationId || t[1] !== e.hostId || t[2] !== e.requestId
    ? ((n = {
        hostId: e.hostId,
        conversationId: e.conversationId,
        requestId: e.requestId,
      }),
      (t[0] = e.conversationId),
      (t[1] = e.hostId),
      (t[2] = e.requestId),
      (t[3] = n))
    : (n = t[3]);
  let r = de(tt, n),
    i;
  return (
    t[4] !== r || t[5] !== e
      ? ((i =
          r == null
            ? (0, Z.jsx)(Y, { ...e })
            : (0, Z.jsx)(W, { onboarding: r })),
        (t[4] = r),
        (t[5] = e),
        (t[6] = i))
      : (i = t[6]),
    i
  );
}
function Y(e) {
  let t = (0, X.c)(156),
    { conversationId: n, hostId: r, requestId: i, suggestion: a } = e,
    s = _e(ee),
    l = ie(),
    d = Te(le),
    f = pe(),
    p = ce(`403472035`),
    g = ce(`3350594700`),
    [ne, _] = (0, dt.useState)(!1),
    [se, v] = (0, dt.useState)(null),
    y = z(n),
    b = ue(r),
    me = !b && y.hostId === r && y.cwd != null ? [y.cwd] : void 0,
    x = g && !b,
    S;
  t[0] !== r || t[1] !== x
    ? ((S = { hostId: r, enabled: x }), (t[0] = r), (t[1] = x), (t[2] = S))
    : (S = t[2]);
  let C = ae(S),
    w = g && !b && a.tool_type === `plugin` && a.suggest_type === `enable`,
    ye = g && !w && a.tool_type === `plugin` && (b || C),
    xe = (0, dt.useRef)(!1),
    T;
  t[3] !== n || t[4] !== r || t[5] !== i || t[6] !== s
    ? ((T = (e) => {
        xe.current ||
          ((xe.current = !0),
          oe(s, r).replyWithMcpServerElicitationResponse(n, i, fe(e)));
      }),
      (t[3] = n),
      (t[4] = r),
      (t[5] = i),
      (t[6] = s),
      (t[7] = T))
    : (T = t[7]);
  let E = T,
    we = a.tool_type === `connector`,
    D;
  t[8] !== r || t[9] !== we
    ? ((D = { enabled: we, hostId: r }), (t[8] = r), (t[9] = we), (t[10] = D))
    : (D = t[10]);
  let { data: Ee, hardRefetchAppsList: O, refetch: Oe } = Ge(D),
    ke = Ee === void 0 ? [] : Ee,
    Ae;
  t[11] !== a.tool_id || t[12] !== a.tool_type
    ? ((Ae = a.tool_type === `connector` ? [a.tool_id] : []),
      (t[11] = a.tool_id),
      (t[12] = a.tool_type),
      (t[13] = Ae))
    : (Ae = t[13]);
  let je;
  t[14] !== r || t[15] !== Ae
    ? ((je = { appIds: Ae, hostId: r }),
      (t[14] = r),
      (t[15] = Ae),
      (t[16] = je))
    : (je = t[16]);
  let { data: k } = qe(je),
    Ne;
  t[17] === k
    ? (Ne = t[18])
    : ((Ne = k === void 0 ? [] : k), (t[17] = k), (t[18] = Ne));
  let Fe = Ne,
    Ie = a.tool_type === `plugin` && !b && !g,
    Re;
  t[19] === Ie
    ? (Re = t[20])
    : ((Re = { enabled: Ie }), (t[19] = Ie), (t[20] = Re));
  let { availablePlugins: A, refetch: M, reload: ze } = o(r, void 0, Re),
    {
      data: Be,
      isLoading: N,
      refetch: Ve,
    } = he({
      enabled: a.tool_type === `plugin` && ((b && !g) || (w && C)),
      hostId: r,
      roots: me,
      resolveActiveRoots: w,
    }),
    P = b || w ? (Be ?? []) : A,
    F;
  t[21] === i
    ? (F = t[22])
    : ((F = () => {
        v(i);
      }),
      (t[21] = i),
      (t[22] = F));
  let I;
  t[23] !== r || t[24] !== F
    ? ((I = { hostId: r, onExternalConnectStarted: F }),
      (t[23] = r),
      (t[24] = F),
      (t[25] = I))
    : (I = t[25]);
  let {
      clearConnectingApp: L,
      connectingApp: R,
      handleAppConnectOAuthStarted: We,
      handleConnectApp: Xe,
      handleOpenAppUrl: B,
      isAppConnectPending: Qe,
    } = Je(I),
    { isAppConnectCallbackClaimed: et } = He(),
    tt;
  t[26] === r
    ? (tt = t[27])
    : ((tt = { hostId: r }), (t[26] = r), (t[27] = tt));
  let { setAppEnabled: nt, updatingAppId: rt } = V(tt),
    it;
  t[28] === r
    ? (it = t[29])
    : ((it = { hostId: r }), (t[28] = r), (t[29] = it));
  let { pendingPluginId: at, setPluginEnabled: ot } = Me(it),
    H = a.tool_type === `plugin` ? a : null,
    { installPlugin: U, status: st } = j(),
    W = Te(Ce),
    G = a.tool_type === `connector` ? a : null,
    K;
  t[30] === G
    ? (K = t[31])
    : ((K = G?.suggest_type === `install` && re(G.tool_id) != null),
      (t[30] = G),
      (t[31] = K));
  let q = K,
    J =
      G == null
        ? null
        : {
            kind: `tool-suggestion-elicitation`,
            conversationId: n,
            requestId: i,
            response: fe(`accept`),
          },
    Y =
      H?.suggest_type === `install` && Se(H.tool_id) === `openai-curated-remote`
        ? (H.remote_plugin_id ?? null)
        : null;
  g && H != null && (Y = H.remote_plugin_id ?? (b ? H.tool_id : null));
  let pt = u({
      hostId: r,
      pluginId: b ? Y : (H?.tool_id ?? null),
      remotePluginId: Y,
      roots: me,
    }),
    { data: mt, isLoading: ht, refetch: gt } = de(c, pt, { enabled: ye }),
    Q = G == null ? null : (ke.find((e) => e.id === G.tool_id) ?? null),
    _t;
  t[32] !== Fe || t[33] !== G
    ? ((_t = G == null ? null : (Fe.find((e) => e.id === G.tool_id) ?? null)),
      (t[32] = Fe),
      (t[33] = G),
      (t[34] = _t))
    : (_t = t[34]);
  let vt = _t,
    $ = H == null ? null : (P.find((e) => e.plugin.id === H.tool_id) ?? null);
  g && !w && ($ = ye && mt != null ? ve(mt) : null);
  let yt = ut({ app: Q, plugin: $, suggestion: a }),
    bt = R?.id === a.tool_id,
    xt = J != null && Qe(a.tool_id, J),
    St = J != null && et(a.tool_id, J),
    Ct = Ye(st, {
      hostId: r,
      pluginId:
        st?.phase === `loading`
          ? (Y ?? a.tool_id)
          : ($?.plugin.id ?? a.tool_id),
    }),
    wt = se === i || xt,
    Tt =
      (p || b) &&
      a.tool_type === `plugin` &&
      a.suggest_type === `install` &&
      W.kind !== `closed` &&
      W.hostId === r &&
      W.pendingElicitationReply?.conversationId === n &&
      W.pendingElicitationReply?.requestId === i,
    Et = b && a.tool_type === `plugin` && a.suggest_type === `install`,
    Dt = at === (g ? ($?.plugin.id ?? a.tool_id) : a.tool_id);
  a.tool_type === `connector`
    ? (Dt = a.suggest_type === `install` ? bt || St : rt === a.tool_id)
    : a.suggest_type === `install` && (Dt = Ct || Tt);
  let Ot = St || (!Et && !Dt && (yt || wt)),
    kt =
      (g && H != null && ht) ||
      ne ||
      Dt ||
      ((b || w) &&
        a.tool_type === `plugin` &&
        a.suggest_type === `enable` &&
        N),
    At = ft.enable;
  Ot ? (At = ft.continue) : a.suggest_type === `install` && (At = ft.install);
  let jt = $ == null ? (vt?.name ?? Q?.name ?? a.tool_name) : De($),
    Mt =
      a.tool_type === `plugin`
        ? $?.description
        : (vt?.description ?? Q?.description),
    Nt = G?.tool_id,
    Pt = vt?.iconUrl,
    Ft = vt?.iconUrlDark,
    It;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((It = (0, Z.jsx)(te, {
        className: `text-secondary`,
        "aria-hidden": !1,
        asset: be,
      })),
      (t[35] = It))
    : (It = t[35]);
  let Lt;
  t[36] !== jt || t[37] !== Nt || t[38] !== Pt || t[39] !== Ft
    ? ((Lt = (0, Z.jsx)(Le, {
        alt: jt,
        className: `icon-md rounded-sm object-contain`,
        knownAppId: Nt,
        logoUrl: Pt,
        logoDarkUrl: Ft,
        fallback: It,
      })),
      (t[36] = jt),
      (t[37] = Nt),
      (t[38] = Pt),
      (t[39] = Ft),
      (t[40] = Lt))
    : (Lt = t[40]);
  let Rt = Lt;
  if (a.tool_type === `plugin`) {
    let e = $?.logoDarkPath ?? null,
      n = $?.logoPath ?? null,
      r;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(Ue, { className: `icon-md text-secondary` })),
        (t[41] = r))
      : (r = t[41]);
    let i;
    (t[42] !== a.tool_name || t[43] !== e || t[44] !== n
      ? ((i = (0, Z.jsx)(Le, {
          alt: a.tool_name,
          className: `icon-md rounded-sm object-contain`,
          logoDarkUrl: e,
          logoUrl: n,
          fallback: r,
        })),
        (t[42] = a.tool_name),
        (t[43] = e),
        (t[44] = n),
        (t[45] = i))
      : (i = t[45]),
      (Rt = i));
  }
  let zt;
  t[46] === E
    ? (zt = t[47])
    : ((zt = () => {
        E(`decline`);
      }),
      (t[46] = E),
      (t[47] = zt));
  let Bt = zt,
    Vt;
  t[48] !== G ||
  t[49] !== Xe ||
  t[50] !== B ||
  t[51] !== q ||
  t[52] !== Q ||
  t[53] !== i
    ? ((Vt = async () => {
        if ((q || v(i), Q != null)) {
          await Xe(Q);
          return;
        }
        G != null && (B(G.install_url), v(i));
      }),
      (t[48] = G),
      (t[49] = Xe),
      (t[50] = B),
      (t[51] = q),
      (t[52] = Q),
      (t[53] = i),
      (t[54] = Vt))
    : (Vt = t[54]);
  let Ht = Vt,
    Ut;
  t[55] !== n ||
  t[56] !== r ||
  t[57] !== b ||
  t[58] !== U ||
  t[59] !== l ||
  t[60] !== $ ||
  t[61] !== H?.suggestion_id ||
  t[62] !== gt ||
  t[63] !== ze ||
  t[64] !== Y ||
  t[65] !== i ||
  t[66] !== s ||
  t[67] !== ye ||
  t[68] !== p ||
  t[69] !== a.tool_id ||
  t[70] !== a.tool_name ||
  t[71] !== d ||
  t[72] !== g
    ? ((Ut = async () => {
        let e = $;
        if (b && Y != null)
          e = {
            displayName: a.tool_name,
            remoteMarketplaceName: m,
            remotePluginId: Y,
          };
        else if (g && e == null && ye) {
          _(!0);
          let { data: t } = await gt().finally(() => {
            _(!1);
          });
          e = t == null ? null : ve(t);
        } else
          !g &&
            e == null &&
            Y != null &&
            (_(!0),
            await (async () => {
              try {
                e = await ct({
                  scope: s,
                  hostId: r,
                  refresh: !1,
                  remotePluginId: Y,
                });
              } catch (e) {
                let t = e;
                ge.error(`Failed to read remote plugin suggestion`, {
                  safe: { toolId: a.tool_id },
                  sensitive: { error: t },
                });
              }
            })().finally(() => {
              _(!1);
            }));
        if (e == null) {
          d.danger(l.formatMessage(ft.missingPlugin), {
            errorAnalytics: {
              toastId: `inlineToolSuggestionRequestCard.handleInstallPlugin.missingPlugin`,
            },
          });
          return;
        }
        let t;
        (!p &&
          !b &&
          (t = g
            ? async () => {
                await gt();
              }
            : ze),
          U(e, {
            elicitationOwnsConnectorRefresh: !0,
            hostId: r,
            marketplaceAnalytics: {
              ...Ke.composer,
              suggestionId: H?.suggestion_id,
            },
            origin: `in_conversation_elicitation`,
            pendingElicitationReply: {
              conversationId: n,
              requestId: i,
              response: fe(`accept`),
            },
            onSuccess: t,
          }) &&
            !p &&
            !b &&
            v(i));
      }),
      (t[55] = n),
      (t[56] = r),
      (t[57] = b),
      (t[58] = U),
      (t[59] = l),
      (t[60] = $),
      (t[61] = H?.suggestion_id),
      (t[62] = gt),
      (t[63] = ze),
      (t[64] = Y),
      (t[65] = i),
      (t[66] = s),
      (t[67] = ye),
      (t[68] = p),
      (t[69] = a.tool_id),
      (t[70] = a.tool_name),
      (t[71] = d),
      (t[72] = g),
      (t[73] = Ut))
    : (Ut = t[73]);
  let Wt = Ut,
    Gt;
  t[74] === i
    ? (Gt = t[75])
    : ((Gt = async (e) => {
        let { enabled: t, setEnabled: n } = e;
        t && v(i);
        try {
          await n();
        } catch {
          return;
        }
      }),
      (t[74] = i),
      (t[75] = Gt));
  let Kt = Gt,
    qt;
  t[76] !== Kt || t[77] !== nt
    ? ((qt = (e) => {
        let { appId: t, enabled: n } = e;
        return Kt({
          enabled: n,
          setEnabled: () => nt({ appId: t, enabled: n }),
        });
      }),
      (t[76] = Kt),
      (t[77] = nt),
      (t[78] = qt))
    : (qt = t[78]);
  let Jt = qt,
    Yt;
  t[79] !== Kt || t[80] !== b || t[81] !== $ || t[82] !== ot
    ? ((Yt = (e) => {
        let { pluginDisplayName: t, pluginId: n, enabled: r } = e;
        return Kt({
          enabled: r,
          setEnabled: () =>
            ot({
              pluginDisplayName: t,
              pluginId: n,
              plugin: b ? $?.plugin : void 0,
              enabled: r,
            }),
        });
      }),
      (t[79] = Kt),
      (t[80] = b),
      (t[81] = $),
      (t[82] = ot),
      (t[83] = Yt))
    : (Yt = t[83]);
  let Xt = Yt,
    Zt;
  t[84] !== O ||
  t[85] !== r ||
  t[86] !== b ||
  t[87] !== l ||
  t[88] !== Et ||
  t[89] !== w ||
  t[90] !== Tt ||
  t[91] !== Ve ||
  t[92] !== gt ||
  t[93] !== M ||
  t[94] !== Y ||
  t[95] !== E ||
  t[96] !== s ||
  t[97] !== p ||
  t[98] !== a ||
  t[99] !== d ||
  t[100] !== g
    ? ((Zt = async () => {
        Et ||
          Tt ||
          (_(!0),
          await (async () => {
            try {
              if (a.tool_type === `connector`) {
                if (p) {
                  E(`accept`);
                  return;
                }
                if (
                  !ut({
                    app: (await O()).find((e) => e.id === a.tool_id) ?? null,
                    plugin: null,
                    suggestion: a,
                  })
                ) {
                  d.danger(
                    l.formatMessage(ft.connectorNotReady, {
                      toolName: a.tool_name,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `inlineToolSuggestionRequestCard.handleContinue.connectorNotReady`,
                      },
                    },
                  );
                  return;
                }
                E(`accept`);
                return;
              }
              let e;
              if (g && !w) {
                let { data: t } = await gt({ throwOnError: !0 });
                e = t == null ? null : ve(t);
              } else
                e =
                  b || w
                    ? ((await Ve()).data?.find(
                        (e) => e.plugin.id === a.tool_id,
                      ) ?? null)
                    : Y == null
                      ? ((await M()).availablePlugins.find(
                          (e) => e.plugin.id === a.tool_id,
                        ) ?? null)
                      : await ct({
                          scope: s,
                          hostId: r,
                          refresh: !0,
                          remotePluginId: Y,
                        });
              if (!ut({ app: null, plugin: e, suggestion: a })) {
                d.danger(
                  l.formatMessage(ft.pluginNotReady, { toolName: a.tool_name }),
                  {
                    errorAnalytics: {
                      toastId: `inlineToolSuggestionRequestCard.handleContinue.pluginNotReady`,
                    },
                  },
                );
                return;
              }
              E(`accept`);
            } catch (e) {
              let t = e;
              (ge.error(`Failed to refresh tool suggestion readiness`, {
                safe: { toolId: a.tool_id, toolType: a.tool_type },
                sensitive: { error: t },
              }),
                d.danger(l.formatMessage(ft.genericLoadError), {
                  errorAnalytics: {
                    toastId: `inlineToolSuggestionRequestCard.handleContinue.genericLoadError`,
                  },
                }));
            }
          })().finally(() => {
            _(!1);
          }));
      }),
      (t[84] = O),
      (t[85] = r),
      (t[86] = b),
      (t[87] = l),
      (t[88] = Et),
      (t[89] = w),
      (t[90] = Tt),
      (t[91] = Ve),
      (t[92] = gt),
      (t[93] = M),
      (t[94] = Y),
      (t[95] = E),
      (t[96] = s),
      (t[97] = p),
      (t[98] = a),
      (t[99] = d),
      (t[100] = g),
      (t[101] = Zt))
    : (Zt = t[101]);
  let Qt = Zt,
    $t;
  t[102] !== Qt ||
  t[103] !== Ht ||
  t[104] !== Wt ||
  t[105] !== Jt ||
  t[106] !== Xt ||
  t[107] !== l ||
  t[108] !== Q ||
  t[109] !== $ ||
  t[110] !== Ot ||
  t[111] !== a.suggest_type ||
  t[112] !== a.tool_type ||
  t[113] !== d
    ? (($t = async () => {
        if (Ot) {
          await Qt();
          return;
        }
        if (a.tool_type === `connector`) {
          if (a.suggest_type === `install`) {
            await Ht();
            return;
          }
          if (Q == null) {
            await Qt();
            return;
          }
          await Jt({ appId: Q.id, enabled: !0 });
          return;
        }
        if (a.suggest_type === `install`) {
          await Wt();
          return;
        }
        if ($ == null) {
          d.danger(l.formatMessage(ft.missingPlugin), {
            errorAnalytics: {
              toastId: `inlineToolSuggestionRequestCard.handlePrimaryAction.missingPlugin`,
            },
          });
          return;
        }
        await Xt({
          pluginDisplayName: De($),
          pluginId: $.plugin.id,
          enabled: !0,
        });
      }),
      (t[102] = Qt),
      (t[103] = Ht),
      (t[104] = Wt),
      (t[105] = Jt),
      (t[106] = Xt),
      (t[107] = l),
      (t[108] = Q),
      (t[109] = $),
      (t[110] = Ot),
      (t[111] = a.suggest_type),
      (t[112] = a.tool_type),
      (t[113] = d),
      (t[114] = $t))
    : ($t = t[114]);
  let en = $t,
    tn = Ot && wt,
    nn;
  t[115] !== a || t[116] !== jt || t[117] !== tn
    ? ((nn = (0, Z.jsx)(lt, {
        showContinueTitle: tn,
        suggestion: a,
        title: jt,
      })),
      (t[115] = a),
      (t[116] = jt),
      (t[117] = tn),
      (t[118] = nn))
    : (nn = t[118]);
  let rn;
  t[119] === At
    ? (rn = t[120])
    : ((rn = (0, Z.jsx)(h, { ...At })), (t[119] = At), (t[120] = rn));
  let an;
  t[121] === en
    ? (an = t[122])
    : ((an = () => {
        en();
      }),
      (t[121] = en),
      (t[122] = an));
  let on;
  t[123] !== Bt ||
  t[124] !== kt ||
  t[125] !== Mt ||
  t[126] !== Rt ||
  t[127] !== nn ||
  t[128] !== rn ||
  t[129] !== an
    ? ((on = (0, Z.jsx)(Ze, {
        icon: Rt,
        title: nn,
        description: Mt,
        primaryActionLabel: rn,
        isPrimaryActionLoading: kt,
        onDecline: Bt,
        onSubmit: an,
      })),
      (t[123] = Bt),
      (t[124] = kt),
      (t[125] = Mt),
      (t[126] = Rt),
      (t[127] = nn),
      (t[128] = rn),
      (t[129] = an),
      (t[130] = on))
    : (on = t[130]);
  let sn;
  t[131] === L
    ? (sn = t[132])
    : ((sn = (e) => {
        e || L();
      }),
      (t[131] = L),
      (t[132] = sn));
  let cn;
  t[133] !== O ||
  t[134] !== r ||
  t[135] !== q ||
  t[136] !== f ||
  t[137] !== Oe ||
  t[138] !== i ||
  t[139] !== p
    ? ((cn = async () => {
        (q && v(i),
          await $e({
            hostId: r,
            queryClient: f,
            refreshAppsList: p ? async () => (await Oe()).data ?? [] : O,
          }));
      }),
      (t[133] = O),
      (t[134] = r),
      (t[135] = q),
      (t[136] = f),
      (t[137] = Oe),
      (t[138] = i),
      (t[139] = p),
      (t[140] = cn))
    : (cn = t[140]);
  let ln;
  t[141] !== n || t[142] !== i
    ? ((ln = () => ({
        resumeTarget: {
          kind: `tool-suggestion-elicitation`,
          conversationId: n,
          requestId: i,
          response: fe(`accept`),
        },
      })),
      (t[141] = n),
      (t[142] = i),
      (t[143] = ln))
    : (ln = t[143]);
  let un;
  t[144] === We
    ? (un = t[145])
    : ((un = (e) => {
        We({ ...e });
      }),
      (t[144] = We),
      (t[145] = un));
  let dn;
  t[146] !== R ||
  t[147] !== r ||
  t[148] !== sn ||
  t[149] !== cn ||
  t[150] !== ln ||
  t[151] !== un
    ? ((dn = (0, Z.jsx)(Pe, {
        app: R,
        hostId: r,
        onOpenChange: sn,
        onConnected: cn,
        getOAuthResumeContext: ln,
        onOAuthStarted: un,
      })),
      (t[146] = R),
      (t[147] = r),
      (t[148] = sn),
      (t[149] = cn),
      (t[150] = ln),
      (t[151] = un),
      (t[152] = dn))
    : (dn = t[152]);
  let fn;
  return (
    t[153] !== on || t[154] !== dn
      ? ((fn = (0, Z.jsxs)(Z.Fragment, { children: [on, dn] })),
        (t[153] = on),
        (t[154] = dn),
        (t[155] = fn))
      : (fn = t[155]),
    fn
  );
}
async function ct({ scope: e, hostId: t, refresh: n, remotePluginId: r }) {
  let i = e.query.snapshot(c, {
    hostId: t,
    marketplacePath: null,
    pluginName: r,
    remoteMarketplaceName: m,
  });
  return (
    n && (await i.invalidate({ refetchType: `none` })),
    ve(await i.getOrFetch())
  );
}
function lt(e) {
  let t = (0, X.c)(6),
    { showContinueTitle: n, suggestion: r, title: i } = e;
  if (r.suggest_type !== `install` || !n) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = (0, Z.jsx)(Z.Fragment, { children: i })),
          (t[0] = i),
          (t[1] = e)),
      e
    );
  }
  switch (r.tool_type) {
    case `connector`: {
      let e;
      return (
        t[2] === i
          ? (e = t[3])
          : ((e = (0, Z.jsx)(h, {
              id: `composer.toolSuggestion.connector.continueInstallTitle`,
              defaultMessage: `Click Continue when you're done connecting {toolName}`,
              description: `Title prompting the user to continue an MCP connector suggestion after finishing connection`,
              values: { toolName: i },
            })),
            (t[2] = i),
            (t[3] = e)),
        e
      );
    }
    case `plugin`: {
      let e;
      return (
        t[4] === i
          ? (e = t[5])
          : ((e = (0, Z.jsx)(h, {
              id: `composer.toolSuggestion.plugin.continueInstallTitle`,
              defaultMessage: `Click Continue when you're done installing the {toolName} plugin`,
              description: `Title prompting the user to continue an MCP plugin suggestion after finishing installation`,
              values: { toolName: i },
            })),
            (t[4] = i),
            (t[5] = e)),
        e
      );
    }
  }
}
function ut({ app: e, plugin: t, suggestion: n }) {
  switch (n.tool_type) {
    case `connector`:
      return e?.isAccessible === !0
        ? n.suggest_type === `install` || e.isEnabled
        : !1;
    case `plugin`:
      return t?.plugin.installed === !0
        ? n.suggest_type === `install` || t.plugin.enabled
        : !1;
  }
}
var X, dt, Z, ft;
function pt() {
  return (pt = e(() => {
    ((X = xe()),
      b(),
      w(),
      C(),
      E(),
      T(),
      F(),
      (dt = x()),
      g(),
      se(),
      L(),
      D(),
      Qe(),
      et(),
      N(),
      Ve(),
      ke(),
      I(),
      ne(),
      _(),
      we(),
      R(),
      Ee(),
      We(),
      y(),
      Xe(),
      q(),
      rt(),
      O(),
      n(),
      v(),
      a(),
      d(),
      Be(),
      l(),
      me(),
      B(),
      (Z = S()),
      (ft = r({
        install: {
          id: `composer.toolSuggestion.install`,
          defaultMessage: `Install`,
          description: `Primary action label for starting an MCP tool suggestion install flow`,
        },
        enable: {
          id: `composer.toolSuggestion.enable`,
          defaultMessage: `Enable`,
          description: `Primary action label for enabling an MCP tool suggestion target`,
        },
        continue: {
          id: `composer.toolSuggestion.continue`,
          defaultMessage: `Continue`,
          description: `Tooltip label for re-checking whether an MCP tool suggestion target is ready`,
        },
        connectorNotReady: {
          id: `composer.toolSuggestion.connector.notReady`,
          defaultMessage: `{toolName} is not ready yet. Finish setting it up, then continue`,
          description: `Toast shown when the user asks to continue but the suggested connector is still not ready`,
        },
        pluginNotReady: {
          id: `composer.toolSuggestion.plugin.notReady`,
          defaultMessage: `{toolName} is not ready yet. Finish setting it up, then continue`,
          description: `Toast shown when the user asks to continue but the suggested plugin is still not ready`,
        },
        missingPlugin: {
          id: `composer.toolSuggestion.plugin.missing`,
          defaultMessage: `Could not load this plugin right now`,
          description: `Toast shown when plugin metadata cannot be loaded for an MCP tool suggestion panel`,
        },
        genericLoadError: {
          id: `composer.toolSuggestion.loadError`,
          defaultMessage: `Could not refresh this tool suggestion`,
          description: `Toast shown when the tool suggestion panel cannot refresh its backing data`,
        },
      })));
  }))();
}
export { st as i, pt as n, it as r, J as t };
//# sourceMappingURL=inline-tool-suggestion-request-card-b38d50006faf.js.map
