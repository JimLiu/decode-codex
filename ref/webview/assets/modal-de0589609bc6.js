import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import {
  BB as l,
  VB as u,
  _Pn as d,
  hyn as f,
  myn as p,
  vPn as m,
  yPn as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e) {
  let n = (0, _.c)(95),
    { onClose: r } = e,
    i = o(t),
    a = c(h),
    {
      isAppConnectPending: s,
      markAppConnectOAuthPending: u,
      openPendingAppConnectPopup: p,
    } = f(),
    m = (0, v.useRef)(null),
    g;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => () => m.current?.()), (n[0] = g))
    : (g = n[0]);
  let b = a?.id,
    x;
  if (
    (n[1] === b ? (x = n[2]) : ((x = [b]), (n[1] = b), (n[2] = x)),
    (0, v.useEffect)(g, x),
    a == null || a.result != null)
  )
    return null;
  let S;
  n[3] !== a.connectorId ||
  n[4] !== a.oauthPresentation ||
  n[5] !== a.productSku
    ? ((S =
        a.oauthPresentation === `popup` || a.productSku != null
          ? {
              connectorId: a.connectorId,
              oauthPresentation: a.oauthPresentation,
              productSku: a.productSku,
            }
          : void 0),
      (n[3] = a.connectorId),
      (n[4] = a.oauthPresentation),
      (n[5] = a.productSku),
      (n[6] = S))
    : (S = n[6]);
  let C = S,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  n[7] !== C ||
  n[8] !== s ||
  n[9] !== a.authReason ||
  n[10] !== a.beforeConnect ||
  n[11] !== a.completing ||
  n[12] !== a.connectorId ||
  n[13] !== a.githubRepositoryAccess ||
  n[14] !== a.homeSuggestion ||
  n[15] !== a.hostId ||
  n[16] !== a.id ||
  n[17] !== a.reauthLinkId ||
  n[18] !== a.requestedScopes ||
  n[19] !== a.requireAuth ||
  n[20] !== a.startOAuth ||
  n[21] !== a.widgetModal ||
  n[22] !== i
    ? ((T = {
        kind: `mcp-connect-sheet`,
        requestId: a.id,
        homeSuggestion: a.homeSuggestion,
        widgetModal: a.widgetModal,
      }),
      (w = l),
      (F = !1),
      (I = C),
      (L = a.connectorId),
      (R = a.requireAuth ? `OAUTH` : void 0),
      (z = !1),
      (E = a.beforeConnect),
      (D = a.reauthLinkId != null),
      (O = a.reauthLinkId),
      n[39] !== a.authReason ||
      n[40] !== a.reauthLinkId ||
      n[41] !== a.requestedScopes ||
      n[42] !== a.startOAuth
        ? ((k =
            a.authReason == null
              ? void 0
              : {
                  authReason: a.authReason,
                  linkId: a.reauthLinkId,
                  requestedScopes: a.requestedScopes,
                  startOAuth: a.startOAuth,
                }),
          (n[39] = a.authReason),
          (n[40] = a.reauthLinkId),
          (n[41] = a.requestedScopes),
          (n[42] = a.startOAuth),
          (n[43] = k))
        : (k = n[43]),
      n[44] !== a.githubRepositoryAccess || n[45] !== a.id || n[46] !== i
        ? ((A =
            a.githubRepositoryAccess == null
              ? void 0
              : {
                  ...a.githubRepositoryAccess,
                  onContinue: () =>
                    void d(i, a.id, {
                      didConnect: !0,
                      linkId: a.githubRepositoryAccess?.linkId,
                      oauthState: a.githubRepositoryAccess?.oauthState,
                    }),
                }),
          (n[44] = a.githubRepositoryAccess),
          (n[45] = a.id),
          (n[46] = i),
          (n[47] = A))
        : (A = n[47]),
      (j = a.hostId),
      (M = a.homeSuggestion?.installAttemptId),
      (N = a.homeSuggestion == null ? void 0 : `elicitation`),
      (P = a.completing != null || s(a.connectorId, T, a.hostId)),
      (n[7] = C),
      (n[8] = s),
      (n[9] = a.authReason),
      (n[10] = a.beforeConnect),
      (n[11] = a.completing),
      (n[12] = a.connectorId),
      (n[13] = a.githubRepositoryAccess),
      (n[14] = a.homeSuggestion),
      (n[15] = a.hostId),
      (n[16] = a.id),
      (n[17] = a.reauthLinkId),
      (n[18] = a.requestedScopes),
      (n[19] = a.requireAuth),
      (n[20] = a.startOAuth),
      (n[21] = a.widgetModal),
      (n[22] = i),
      (n[23] = w),
      (n[24] = T),
      (n[25] = E),
      (n[26] = D),
      (n[27] = O),
      (n[28] = k),
      (n[29] = A),
      (n[30] = j),
      (n[31] = M),
      (n[32] = N),
      (n[33] = P),
      (n[34] = F),
      (n[35] = I),
      (n[36] = L),
      (n[37] = R),
      (n[38] = z))
    : ((w = n[23]),
      (T = n[24]),
      (E = n[25]),
      (D = n[26]),
      (O = n[27]),
      (k = n[28]),
      (A = n[29]),
      (j = n[30]),
      (M = n[31]),
      (N = n[32]),
      (P = n[33]),
      (F = n[34]),
      (I = n[35]),
      (L = n[36]),
      (R = n[37]),
      (z = n[38]));
  let B;
  n[48] !== r || n[49] !== a.id || n[50] !== i
    ? ((B = (e) => {
        let t = i.get(h);
        !e && t?.id === a.id && t.result == null && r();
      }),
      (n[48] = r),
      (n[49] = a.id),
      (n[50] = i),
      (n[51] = B))
    : (B = n[51]);
  let V;
  n[52] !== a.id || n[53] !== i
    ? ((V = async (e) => {
        await d(i, a.id, { didConnect: !0, linkId: e });
      }),
      (n[52] = a.id),
      (n[53] = i),
      (n[54] = V))
    : (V = n[54]);
  let H;
  n[55] !== a.homeSuggestion ||
  n[56] !== a.id ||
  n[57] !== a.startOAuth ||
  n[58] !== i
    ? ((H = () => {
        (a.homeSuggestion != null || a.startOAuth != null) &&
          d(i, a.id, { didConnect: !1 }, `fail`);
      }),
      (n[55] = a.homeSuggestion),
      (n[56] = a.id),
      (n[57] = a.startOAuth),
      (n[58] = i),
      (n[59] = H))
    : (H = n[59]);
  let U;
  n[60] !== a.widgetModal?.returnTo || n[61] !== T
    ? ((U = () => ({
        resumeTarget: T,
        returnTo: a.widgetModal?.returnTo ?? `/`,
      })),
      (n[60] = a.widgetModal?.returnTo),
      (n[61] = T),
      (n[62] = U))
    : (U = n[62]);
  let W;
  n[63] !== C ||
  n[64] !== u ||
  n[65] !== p ||
  n[66] !== a.connectorId ||
  n[67] !== a.hostId ||
  n[68] !== a.id ||
  n[69] !== a.oauthPresentation ||
  n[70] !== a.startOAuth ||
  n[71] !== a.widgetModal?.returnTo ||
  n[72] !== i
    ? ((W = (e) => {
        if (
          u({
            ...e,
            hostId: a.hostId,
            appConnectOptions: C,
            returnTo: a.widgetModal?.returnTo ?? `/`,
          }) == null
        ) {
          (e.preopenedPopup?.close(), d(i, a.id, { didConnect: !1 }, `fail`));
          return;
        }
      }),
      (n[63] = C),
      (n[64] = u),
      (n[65] = p),
      (n[66] = a.connectorId),
      (n[67] = a.hostId),
      (n[68] = a.id),
      (n[69] = a.oauthPresentation),
      (n[70] = a.startOAuth),
      (n[71] = a.widgetModal?.returnTo),
      (n[72] = i),
      (n[73] = W))
    : (W = n[73]);
  let G;
  return (
    n[74] !== w ||
    n[75] !== E ||
    n[76] !== D ||
    n[77] !== O ||
    n[78] !== k ||
    n[79] !== A ||
    n[80] !== j ||
    n[81] !== M ||
    n[82] !== N ||
    n[83] !== P ||
    n[84] !== B ||
    n[85] !== V ||
    n[86] !== H ||
    n[87] !== U ||
    n[88] !== W ||
    n[89] !== F ||
    n[90] !== I ||
    n[91] !== L ||
    n[92] !== R ||
    n[93] !== z
      ? ((G = (0, y.jsx)(w, {
          allowBrowserFallback: F,
          appConnectOptions: I,
          connectorId: L,
          authTypeOverride: R,
          closeOnOAuthStarted: z,
          beforeConnect: E,
          isReconnecting: D,
          reauthLinkId: O,
          connectorAuth: k,
          githubRepositoryAccess: A,
          hostId: j,
          installAttemptId: M,
          postConnectSource: N,
          isCompletingConnection: P,
          onOpenChange: B,
          onConnected: V,
          onConnectFailed: H,
          getOAuthResumeContext: U,
          onOAuthStarted: W,
          waitForConnectedHandler: !0,
        })),
        (n[74] = w),
        (n[75] = E),
        (n[76] = D),
        (n[77] = O),
        (n[78] = k),
        (n[79] = A),
        (n[80] = j),
        (n[81] = M),
        (n[82] = N),
        (n[83] = P),
        (n[84] = B),
        (n[85] = V),
        (n[86] = H),
        (n[87] = U),
        (n[88] = W),
        (n[89] = F),
        (n[90] = I),
        (n[91] = L),
        (n[92] = R),
        (n[93] = z),
        (n[94] = G))
      : (G = n[94]),
    G
  );
}
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = s()), a(), (v = r()), u(), p(), n(), m(), (y = i()));
  }))();
}
b();
export { g as McpConnectSheetModal };
//# sourceMappingURL=modal-de0589609bc6.js.map
