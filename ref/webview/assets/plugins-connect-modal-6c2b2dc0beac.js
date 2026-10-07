import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DD as t,
  ED as n,
  GJt as r,
  KJt as i,
  Nin as a,
  Oin as o,
  Y5t as s,
  eln as c,
  f7t as l,
  jD as u,
  l8 as d,
  m7t as f,
  n7t as p,
  sfn as m,
  vtt as h,
} from "./app-shared-122c56612a72.js";
import {
  JB as g,
  YB as _,
  hyn as v,
  myn as y,
  nZt as b,
  tZt as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as S,
  f as C,
  h as w,
  n as T,
} from "./plugins-state-909dd7d227cb.js";
function E(e) {
  let n = (0, D.c)(42),
    {
      ref: i,
      accountId: o,
      teamId: s,
      teamName: c,
      serviceAccountId: l,
      plugin: m,
      connectorId: h,
      connector: _,
      onClose: y,
      getOAuthReturnTo: b,
      embedded: C,
    } = e,
    T = C !== void 0 && C,
    E = f(r),
    k = p(),
    { markAppConnectOAuthPending: A } = v();
  if (!w({ ...m, connector_id: h })) return null;
  let j = _?.name ?? m.release.display_name,
    M = _?.description ?? m.release.description,
    N = _?.logo_url ?? m.release.interface.logo_url,
    P = _?.logo_url_dark ?? m.release.interface.logo_url_dark ?? null,
    F = _?.icon_assets ?? null,
    I = _?.icon_dark_assets ?? null,
    L = _?.distribution_channel ?? null,
    R = _?.labels ?? null,
    z;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = []), (n[0] = z))
    : (z = n[0]);
  let B;
  n[1] !== h ||
  n[2] !== j ||
  n[3] !== M ||
  n[4] !== N ||
  n[5] !== P ||
  n[6] !== F ||
  n[7] !== I ||
  n[8] !== L ||
  n[9] !== R
    ? ((B = {
        id: h,
        name: j,
        description: M,
        logoUrl: N,
        logoUrlDark: P,
        iconAssets: F,
        iconDarkAssets: I,
        distributionChannel: L,
        branding: null,
        appMetadata: null,
        labels: R,
        installUrl: null,
        isAccessible: !1,
        isEnabled: !0,
        pluginDisplayNames: z,
      }),
      (n[1] = h),
      (n[2] = j),
      (n[3] = M),
      (n[4] = N),
      (n[5] = P),
      (n[6] = F),
      (n[7] = I),
      (n[8] = L),
      (n[9] = R),
      (n[10] = B))
    : (B = n[10]);
  let V;
  n[11] === h
    ? (V = n[12])
    : ((V = { connectorId: h, productSku: `CODEX` }), (n[11] = h), (n[12] = V));
  let H;
  n[13] !== o || n[14] !== E
    ? ((H = async () => (u(E, o), !0)), (n[13] = o), (n[14] = E), (n[15] = H))
    : (H = n[15]);
  let U;
  n[16] !== o || n[17] !== E || n[18] !== l || n[19] !== s
    ? ((U = async () => {
        await Promise.all([
          E.query.invalidate(S, {
            accountId: o,
            teamId: s,
            serviceAccountId: l,
          }),
          t(E, o, s),
        ]);
      }),
      (n[16] = o),
      (n[17] = E),
      (n[18] = l),
      (n[19] = s),
      (n[20] = U))
    : (U = n[20]);
  let W;
  n[21] !== o || n[22] !== b || n[23] !== k || n[24] !== A || n[25] !== l
    ? ((W = (e) => {
        A({
          ...e,
          returnTo: b?.() ?? k.pathname + k.search,
          resumeTarget: {
            kind: `service-account`,
            accountId: o,
            serviceAccountId: l,
          },
        });
      }),
      (n[21] = o),
      (n[22] = b),
      (n[23] = k),
      (n[24] = A),
      (n[25] = l),
      (n[26] = W))
    : (W = n[26]);
  let G;
  n[27] === y
    ? (G = n[28])
    : ((G = (e) => {
        e || y();
      }),
      (n[27] = y),
      (n[28] = G));
  let K;
  n[29] === c
    ? (K = n[30])
    : ((K = (0, O.jsx)(x, {
        type: `warning`,
        variant: `callout`,
        layout: `verticalIcon`,
        Icon: d,
        role: `alert`,
        content: (0, O.jsx)(a, {
          id: `settings.teams.plugins.connectionDescription`,
          defaultMessage: `This connection will be available to everyone in {teamName}`,
          description: `Disclosure in the plugin connection dialog for a team. The named team's members will be able to use the connection authorized here.`,
          values: { teamName: c },
        }),
      })),
      (n[29] = c),
      (n[30] = K));
  let q;
  return (
    n[31] !== T ||
    n[32] !== i ||
    n[33] !== l ||
    n[34] !== B ||
    n[35] !== V ||
    n[36] !== H ||
    n[37] !== U ||
    n[38] !== W ||
    n[39] !== G ||
    n[40] !== K
      ? ((q = (0, O.jsx)(g, {
          ref: i,
          embedded: T,
          app: B,
          appConnectOptions: V,
          beforeConnect: H,
          onConnected: U,
          onOAuthStarted: W,
          onOpenChange: G,
          serviceAccountId: l,
          connectionDisclosure: K,
          waitForConnectedHandler: !0,
        })),
        (n[31] = T),
        (n[32] = i),
        (n[33] = l),
        (n[34] = B),
        (n[35] = V),
        (n[36] = H),
        (n[37] = U),
        (n[38] = W),
        (n[39] = G),
        (n[40] = K),
        (n[41] = q))
      : (q = n[41]),
    q
  );
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = m()),
      l(),
      o(),
      s(),
      y(),
      b(),
      h(),
      i(),
      _(),
      C(),
      T(),
      n(),
      (O = c()));
  }))();
}
k();
export { E as TeamPluginConnectModal };
//# sourceMappingURL=plugins-connect-modal-6c2b2dc0beac.js.map
