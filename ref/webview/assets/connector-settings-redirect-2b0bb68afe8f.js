import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $W as t,
  B5t as n,
  CW as r,
  FG as i,
  FW as a,
  GJt as o,
  Gjt as s,
  KJt as c,
  NG as l,
  PG as u,
  QW as d,
  S6t as f,
  Wjt as p,
  Y5t as m,
  cfn as h,
  dYt as g,
  eln as _,
  f7t as v,
  i7t as y,
  jG as b,
  m7t as x,
  n7t as S,
  s7t as C,
  sfn as w,
  uYt as T,
  vYt as E,
} from "./app-shared-122c56612a72.js";
import {
  $3 as D,
  $qt as O,
  JB as k,
  Mrn as A,
  Nrn as j,
  Q3 as M,
  Qqt as N,
  UB as P,
  VB as F,
  YB as I,
  hyn as L,
  myn as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as B } from "./app-connect-link-navigation-632f36b062f8.js";
import { n as V, t as H } from "./model-71cc142cf9c6.js";
function U(e) {
  let t = (0, W.c)(34),
    { connectorId: n, options: i } = e,
    a = y(),
    o = (0, G.useRef)(!1),
    { markAppConnectOAuthPending: s } = L(),
    c;
  t[0] !== n || t[1] !== i.productSku
    ? ((c = r(n, { productSku: i.productSku })),
      (t[0] = n),
      (t[1] = i.productSku),
      (t[2] = c))
    : (c = t[2]);
  let { data: l, isPending: u, isFetching: d, refetch: f } = g(c),
    p;
  t[3] !== a || t[4] !== i
    ? ((p = () => {
        o.current ||
          ((o.current = !0),
          z(i) || a(`/settings/plugins-settings`, { replace: !0 }));
      }),
      (t[3] = a),
      (t[4] = i),
      (t[5] = p))
    : (p = t[5]);
  let m = p;
  if (l == null) {
    let e;
    t[6] === m
      ? (e = t[7])
      : ((e = (e) => {
          e || m();
        }),
        (t[6] = m),
        (t[7] = e));
    let n;
    t[8] === f
      ? (n = t[9])
      : ((n = () => {
          f();
        }),
        (t[8] = f),
        (t[9] = n));
    let r;
    return (
      t[10] !== d || t[11] !== u || t[12] !== e || t[13] !== n
        ? ((r = (0, K.jsx)(P, {
            isPending: u,
            isFetching: d,
            onOpenChange: e,
            onRetry: n,
          })),
          (t[10] = d),
          (t[11] = u),
          (t[12] = e),
          (t[13] = n),
          (t[14] = r))
        : (r = t[14]),
      r
    );
  }
  let h = l.logo_url_dark ?? null,
    _ = l.distribution_channel ?? null,
    v;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = []), (t[15] = v))
    : (v = t[15]);
  let b;
  t[16] !== l.description ||
  t[17] !== l.logo_url ||
  t[18] !== l.name ||
  t[19] !== n ||
  t[20] !== h ||
  t[21] !== _
    ? ((b = {
        id: n,
        name: l.name,
        description: l.description,
        logoUrl: l.logo_url,
        logoUrlDark: h,
        distributionChannel: _,
        appMetadata: null,
        branding: null,
        iconAssets: null,
        iconDarkAssets: null,
        installUrl: null,
        isAccessible: !1,
        isEnabled: !1,
        labels: null,
        pluginDisplayNames: v,
      }),
      (t[16] = l.description),
      (t[17] = l.logo_url),
      (t[18] = l.name),
      (t[19] = n),
      (t[20] = h),
      (t[21] = _),
      (t[22] = b))
    : (b = t[22]);
  let x;
  t[23] === m
    ? (x = t[24])
    : ((x = (e) => {
        e || m();
      }),
      (t[23] = m),
      (t[24] = x));
  let S;
  t[25] !== s || t[26] !== i
    ? ((S = (e) => {
        s({
          ...e,
          appConnectOptions: i,
          returnTo: i.redirectAfter ?? `/settings/plugins-settings`,
        });
      }),
      (t[25] = s),
      (t[26] = i),
      (t[27] = S))
    : (S = t[27]);
  let C;
  return (
    t[28] !== m || t[29] !== i || t[30] !== b || t[31] !== x || t[32] !== S
      ? ((C = (0, K.jsx)(k, {
          allowBrowserFallback: !1,
          app: b,
          appConnectOptions: i,
          closeOnOAuthStarted: !1,
          onOpenChange: x,
          onConnected: m,
          onOAuthStarted: S,
        })),
        (t[28] = m),
        (t[29] = i),
        (t[30] = b),
        (t[31] = x),
        (t[32] = S),
        (t[33] = C))
      : (C = t[33]),
    C
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = w()), T(), (G = h()), m(), I(), a(), B(), F(), R(), (K = _()));
  }))();
}
function J(e) {
  let r = (0, Y.c)(17),
    { startConnection: a, openSettings: s } = e,
    c = a !== void 0 && a,
    u = s !== void 0 && s,
    d = x(o),
    m = S(),
    h = y(),
    { connectorId: _ } = C(),
    { accountId: v, userId: b, isLoading: w } = i(),
    { isLoading: T } = l(),
    E = v != null && b != null,
    D = new URLSearchParams(m.search),
    O = (_ ?? D.get(`connector`))?.trim() ?? ``,
    {
      data: k,
      isPending: j,
      isFetching: F,
      refetch: I,
    } = g({
      queryKey: [`connector-settings`, v, b, O],
      queryFn: () => A(d, O),
      enabled: E && !w && !T && !!O,
      staleTime: p.FIVE_MINUTES,
    });
  if (!O) {
    let e;
    return (
      r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(n, {
            to: `/settings/plugins-settings`,
            replace: !0,
          })),
          (r[0] = e))
        : (e = r[0]),
      e
    );
  }
  if (w || T || (E && j)) {
    let e;
    return (
      r[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(N, {
            fillParent: !0,
            debugName: `ConnectorSettingsRedirect`,
          })),
          (r[1] = e))
        : (e = r[1]),
      e
    );
  }
  if (!E) {
    let e;
    return (
      r[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(n, {
            to: `/settings/plugins-settings`,
            replace: !0,
          })),
          (r[2] = e))
        : (e = r[2]),
      e
    );
  }
  let L = t(O, D, window.location.origin),
    R = c || D.get(`add-connector-link`) === `true`;
  if (k == null)
    return R
      ? (0, X.jsx)(U, { connectorId: O, options: L }, `${v}:${b}:${O}:${m.key}`)
      : (0, X.jsx)(P, {
          isPending: !1,
          isFetching: F,
          onOpenChange: (e) => {
            e || h(`/settings/plugins-settings`, { replace: !0 });
          },
          onRetry: () => {
            I();
          },
        });
  if (u && !R) {
    let e = new URLSearchParams(),
      t = D.get(`linkId`);
    return (
      t != null && e.set(`linkId`, t),
      (0, X.jsx)(n, {
        replace: !0,
        to: { pathname: V(k.pluginId, `apps`, O), search: e.toString() },
        state: m.state,
      })
    );
  }
  let z;
  r[3] === k.pluginId
    ? (z = r[4])
    : ((z = M({
        pluginId: k.pluginId,
        pluginName: k.pluginId,
        remoteMarketplaceName: f,
      })),
      (r[3] = k.pluginId),
      (r[4] = z));
  let B;
  r[5] !== v || r[6] !== O || r[7] !== L || r[8] !== R || r[9] !== b
    ? ((B = R
        ? { accountId: v, userId: b, connectorId: O, options: L }
        : void 0),
      (r[5] = v),
      (r[6] = O),
      (r[7] = L),
      (r[8] = R),
      (r[9] = b),
      (r[10] = B))
    : (B = r[10]);
  let H;
  r[11] !== k.displayName || r[12] !== B
    ? ((H = {
        pluginDisplayName: k.displayName,
        pluginDetailDeepLinkMode: `view`,
        connectorSetup: B,
      }),
      (r[11] = k.displayName),
      (r[12] = B),
      (r[13] = H))
    : (H = r[13]);
  let W;
  return (
    r[14] !== z || r[15] !== H
      ? ((W = (0, X.jsx)(n, { to: z, replace: !0, state: H })),
        (r[14] = z),
        (r[15] = H),
        (r[16] = W))
      : (W = r[16]),
    W
  );
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = w()),
      T(),
      v(),
      E(),
      m(),
      d(),
      F(),
      q(),
      u(),
      b(),
      O(),
      D(),
      c(),
      H(),
      s(),
      j(),
      (X = _()));
  }))();
}
Z();
export { J as ConnectorSettingsRedirect };
//# sourceMappingURL=connector-settings-redirect-2b0bb68afe8f.js.map
