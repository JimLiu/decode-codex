import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CTt as ee,
  EU as t,
  FU as te,
  _7t as ne,
  cfn as n,
  eln as re,
  f7t as r,
  sfn as i,
  yTt as a,
} from "./app-shared-122c56612a72.js";
import {
  Amt as ie,
  JB as ae,
  Tmt as oe,
  YB as o,
  eMn as se,
  jmt as s,
  kmt as ce,
  rMn as le,
  vmt as ue,
  wmt as de,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as fe,
  n as pe,
  o as me,
  t as he,
} from "./use-external-agent-import-setup-actions-a851b347b5fc.js";
import { n as ge, r as c, t as _e } from "./setup-d2300c7946ee.js";
function l(e) {
  let t = (0, ye.c)(106),
    { hostId: n, initialTab: re, onClose: r, onEvent: i, restoreFocus: a } = e,
    [o, se] = (0, u.useState)(re),
    s = (0, u.useRef)(!1),
    me = (0, u.useRef)(!1),
    he = o === `mcps`,
    c = he || o === `hooks`,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = { enabled: !1, hostId: n }), (t[0] = n), (t[1] = l));
  let { hardRefetchAppsList: f, loadError: p } = le(l),
    m = ne(ge, n),
    be = m.status === `ready` && m.data.kind === `plugin-directory`,
    h;
  t[2] === be ? (h = t[3]) : ((h = { enabled: be }), (t[2] = be), (t[3] = h));
  let {
      availablePlugins: xe,
      errorMessage: Se,
      isLoading: Ce,
      refetch: we,
    } = te(n, void 0, h),
    g;
  t[4] !== xe || t[5] !== m || t[6] !== Ce || t[7] !== Se || t[8] !== we
    ? ((g = _e({
        inputsResult: m,
        pluginDirectory: {
          errorMessage: Se,
          isLoading: Ce,
          plugins: xe,
          refetch: we,
        },
      })),
      (t[4] = xe),
      (t[5] = m),
      (t[6] = Ce),
      (t[7] = Se),
      (t[8] = we),
      (t[9] = g))
    : (g = t[9]);
  let _ = g,
    v = p == null ? _.data : void 0,
    y;
  t[10] === c ? (y = t[11]) : ((y = { enabled: c }), (t[10] = c), (t[11] = y));
  let { data: b, error: x, refetch: Te } = ne(ue, n, y),
    S;
  t[12] === b ? (S = t[13]) : ((S = b ?? []), (t[12] = b), (t[13] = S));
  let C;
  t[14] === S ? (C = t[15]) : ((C = ie(S)), (t[14] = S), (t[15] = C));
  let w = C,
    Ee = he && w,
    T;
  t[16] === Ee
    ? (T = t[17])
    : ((T = { enabled: Ee }), (t[16] = Ee), (t[17] = T));
  let { data: E, error: D, refetch: O } = ne(ee, n, T),
    k;
  t[18] === Te
    ? (k = t[19])
    : ((k = () => {
        Te();
      }),
      (t[18] = Te),
      (t[19] = k));
  let A;
  t[20] !== p || t[21] !== f || t[22] !== _
    ? ((A = () => {
        (_.status === `error` && _.retry(), p != null && f().catch(ve));
      }),
      (t[20] = p),
      (t[21] = f),
      (t[22] = _),
      (t[23] = A))
    : (A = t[23]);
  let j;
  t[24] === O
    ? (j = t[25])
    : ((j = () => {
        O();
      }),
      (t[24] = O),
      (t[25] = j));
  let M;
  t[26] !== f ||
  t[27] !== w ||
  t[28] !== n ||
  t[29] !== r ||
  t[30] !== A ||
  t[31] !== j ||
  t[32] !== k
    ? ((M = {
        hardRefetchAppsList: f,
        hasImportedMcpServers: w,
        hostId: n,
        onBeforeNavigate: r,
        retryImportHistories: k,
        retryImportedApps: A,
        retryMcpServerStatuses: j,
      }),
      (t[26] = f),
      (t[27] = w),
      (t[28] = n),
      (t[29] = r),
      (t[30] = A),
      (t[31] = j),
      (t[32] = k),
      (t[33] = M))
    : (M = t[33]);
  let {
      clearConnectingApp: De,
      connectedApps: Oe,
      connectingApp: ke,
      handleAppConnectOAuthStarted: N,
      handleAppConnected: Ae,
      handleAuthenticateMcp: je,
      handleConnectApp: Me,
      handleInstallPlugin: Ne,
      handleOpenHooksSettings: Pe,
      handleOpenImportSettings: Fe,
      handleRetry: Ie,
      isAppConnectPending: Le,
    } = pe(M),
    P;
  t[34] === v?.appsRequiringConnection
    ? (P = t[35])
    : ((P = v?.appsRequiringConnection ?? []),
      (t[34] = v?.appsRequiringConnection),
      (t[35] = P));
  let Re = P,
    F;
  t[36] !== b || t[37] !== E?.data
    ? ((F = de({ histories: b ?? [], mcpServerStatuses: E?.data ?? [] })),
      (t[36] = b),
      (t[37] = E?.data),
      (t[38] = F))
    : (F = t[38]);
  let ze = F,
    I = `ready`;
  b ?? (I = x == null ? `loading` : `error`);
  let L;
  t[39] === i
    ? (L = t[40])
    : ((L = () => {
        me.current ||
          i == null ||
          ((me.current = !0),
          i({ action: `shown`, source: `post_import_setup` }));
      }),
      (t[39] = i),
      (t[40] = L));
  let Be = L,
    R;
  t[41] === b ? (R = t[42]) : ((R = b ?? []), (t[41] = b), (t[42] = R));
  let z;
  t[43] === R ? (z = t[44]) : ((z = ce(R)), (t[43] = R), (t[44] = z));
  let B;
  t[45] === v?.importedPlugins
    ? (B = t[46])
    : ((B = v?.importedPlugins ?? []),
      (t[45] = v?.importedPlugins),
      (t[46] = B));
  let Ve = p == null ? _.status : `error`,
    He = I,
    Ue = E?.data,
    V;
  t[47] !== b || t[48] !== x || t[49] !== D || t[50] !== Ue
    ? ((V = oe({
        histories: b,
        historiesError: x,
        mcpServerStatuses: Ue,
        mcpServerStatusesError: D,
      })),
      (t[47] = b),
      (t[48] = x),
      (t[49] = D),
      (t[50] = Ue),
      (t[51] = V))
    : (V = t[51]);
  let H;
  t[52] !== I || t[53] !== Ve || t[54] !== V
    ? ((H = { apps: Ve, hooks: He, mcps: V }),
      (t[52] = I),
      (t[53] = Ve),
      (t[54] = V),
      (t[55] = H))
    : (H = t[55]);
  let U;
  t[56] !== Me || t[57] !== i
    ? ((U = (e) => (
        (s.current = !0),
        i?.({ action: `app_connect_started`, source: `post_import_setup` }),
        Me(e)
      )),
      (t[56] = Me),
      (t[57] = i),
      (t[58] = U))
    : (U = t[58]);
  let W;
  t[59] !== Ne || t[60] !== i
    ? ((W = (e, ee) => {
        ((s.current = !0),
          i?.({
            action: `plugin_install_started`,
            source: `post_import_setup`,
          }),
          Ne(e, ee));
      }),
      (t[59] = Ne),
      (t[60] = i),
      (t[61] = W))
    : (W = t[61]);
  let G;
  t[62] !== r || t[63] !== i || t[64] !== a
    ? ((G = (e) => {
        e ||
          (i?.({
            action: s.current ? `dismissed_after_engagement` : `skipped`,
            source: `post_import_setup`,
          }),
          r(),
          window.requestAnimationFrame(a));
      }),
      (t[62] = r),
      (t[63] = i),
      (t[64] = a),
      (t[65] = G))
    : (G = t[65]);
  let K;
  t[66] !== Pe || t[67] !== i
    ? ((K = () => {
        ((s.current = !0),
          i?.({ action: `hooks_settings_opened`, source: `post_import_setup` }),
          Pe());
      }),
      (t[66] = Pe),
      (t[67] = i),
      (t[68] = K))
    : (K = t[68]);
  let q;
  t[69] !== je || t[70] !== i
    ? ((q = (e) => (
        (s.current = !0),
        i?.({ action: `mcp_auth_started`, source: `post_import_setup` }),
        je(e)
      )),
      (t[69] = je),
      (t[70] = i),
      (t[71] = q))
    : (q = t[71]);
  let J;
  t[72] !== Re ||
  t[73] !== Oe ||
  t[74] !== Fe ||
  t[75] !== Ie ||
  t[76] !== Le ||
  t[77] !== ze ||
  t[78] !== Be ||
  t[79] !== o ||
  t[80] !== z ||
  t[81] !== B ||
  t[82] !== H ||
  t[83] !== U ||
  t[84] !== W ||
  t[85] !== G ||
  t[86] !== K ||
  t[87] !== q
    ? ((J = (0, d.jsx)(fe, {
        appsRequiringConnection: Re,
        connectedApps: Oe,
        hasImportedHooks: z,
        importedPlugins: B,
        isAppConnectPending: Le,
        mcpServerNamesRequiringAuthentication: ze,
        open: !0,
        selectedTab: o,
        tabStatus: H,
        onConnectApp: U,
        onInstallPlugin: W,
        onOpenChange: G,
        onOpenHooksSettings: K,
        onAuthenticateMcp: q,
        onOpenSettings: Fe,
        onRetry: Ie,
        onSelectTab: se,
        onShown: Be,
      })),
      (t[72] = Re),
      (t[73] = Oe),
      (t[74] = Fe),
      (t[75] = Ie),
      (t[76] = Le),
      (t[77] = ze),
      (t[78] = Be),
      (t[79] = o),
      (t[80] = z),
      (t[81] = B),
      (t[82] = H),
      (t[83] = U),
      (t[84] = W),
      (t[85] = G),
      (t[86] = K),
      (t[87] = q),
      (t[88] = J))
    : (J = t[88]);
  let Y;
  t[89] === De
    ? (Y = t[90])
    : ((Y = (e) => {
        e || De();
      }),
      (t[89] = De),
      (t[90] = Y));
  let X;
  t[91] !== N || t[92] !== i
    ? ((X = (e) => {
        ((s.current = !0),
          i?.({ action: `app_oauth_started`, source: `post_import_setup` }),
          N(e));
      }),
      (t[91] = N),
      (t[92] = i),
      (t[93] = X))
    : (X = t[93]);
  let Z;
  t[94] !== Ae || t[95] !== i
    ? ((Z = async () => {
        ((s.current = !0),
          await Ae(),
          i?.({ action: `app_connected`, source: `post_import_setup` }));
      }),
      (t[94] = Ae),
      (t[95] = i),
      (t[96] = Z))
    : (Z = t[96]);
  let Q;
  t[97] !== ke || t[98] !== n || t[99] !== Y || t[100] !== X || t[101] !== Z
    ? ((Q = (0, d.jsx)(ae, {
        app: ke,
        hostId: n,
        onOpenChange: Y,
        onOAuthStarted: X,
        onConnected: Z,
      })),
      (t[97] = ke),
      (t[98] = n),
      (t[99] = Y),
      (t[100] = X),
      (t[101] = Z),
      (t[102] = Q))
    : (Q = t[102]);
  let $;
  return (
    t[103] !== J || t[104] !== Q
      ? (($ = (0, d.jsxs)(d.Fragment, { children: [J, Q] })),
        (t[103] = J),
        (t[104] = Q),
        (t[105] = $))
      : ($ = t[105]),
    $
  );
}
function ve() {}
var ye, u, d;
function f() {
  return (f = e(() => {
    ((ye = i()),
      r(),
      (u = n()),
      se(),
      t(),
      a(),
      o(),
      s(),
      me(),
      c(),
      he(),
      (d = re()));
  }))();
}
f();
export { l as ExternalAgentImportSetupModal };
//# sourceMappingURL=external-agent-import-setup-b80b37630ec0.js.map
