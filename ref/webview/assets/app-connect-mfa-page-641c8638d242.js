import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  FG as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  PG as s,
  Xft as c,
  Y5t as l,
  ckt as u,
  d7t as d,
  eln as f,
  f7t as p,
  i7t as m,
  mkt as h,
  sfn as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  $qt as v,
  JB as y,
  Qqt as b,
  YB as x,
  hyn as S,
  myn as C,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as w,
  r as T,
  t as E,
} from "./app-connect-mfa-continuation-bc986d33400e.js";
function D() {
  let e = (0, O.c)(33),
    { isLoading: t } = n(),
    a = _(c),
    o = _(u),
    [s] = d(),
    l = m(),
    { markAppConnectOAuthPending: f } = S();
  if (t) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, k.jsx)(b, {
            fillParent: !0,
            debugName: `AppConnectMfaPage`,
          })),
          (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let p;
  e[1] !== a || e[2] !== s || e[3] !== o
    ? ((p = T(s.get(`state`), a, o)),
      (e[1] = a),
      (e[2] = s),
      (e[3] = o),
      (e[4] = p))
    : (p = e[4]);
  let h = p;
  if (h == null) {
    let t;
    e[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, k.jsx)(`p`, {
          role: `alert`,
          children: (0, k.jsx)(i, {
            id: `apps.connectMfa.expired`,
            defaultMessage: `This app connection has expired. Start connecting the app again`,
            description: `Shown when the saved app connection is missing, expired, or belongs to a different ChatGPT account after MFA sign-in`,
          }),
        })),
        (e[5] = t))
      : (t = e[5]);
    let n;
    e[6] === l
      ? (n = e[7])
      : ((n = () => void l(`/settings/plugins-settings`, { replace: !0 })),
        (e[6] = l),
        (e[7] = n));
    let a;
    e[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, k.jsx)(i, {
          id: `apps.connectMfa.backToApps`,
          defaultMessage: `Back to apps`,
          description: `Returns to app settings after an MFA connection continuation expires`,
        })),
        (e[8] = a))
      : (a = e[8]);
    let o;
    return (
      e[9] === n
        ? (o = e[10])
        : ((o = (0, k.jsxs)(`div`, {
            className: `flex flex-col gap-4`,
            children: [t, (0, k.jsx)(r, { onClick: n, children: a })],
          })),
          (e[9] = n),
          (e[10] = o)),
      o
    );
  }
  let g = h.plugin,
    v;
  e[11] === s ? (v = e[12]) : ((v = s.get(`factor`)), (e[11] = s), (e[12] = v));
  let x = v,
    C;
  e[13] === h.options
    ? (C = e[14])
    : ((C =
        h.options == null
          ? void 0
          : { ...h.options, oauthPresentation: void 0 }),
      (e[13] = h.options),
      (e[14] = C));
  let w = C,
    D = h.hostId ?? g?.hostId,
    A = x === `totp` || x === `sms` ? x : void 0,
    j;
  e[15] !== h.returnTo || e[16] !== l
    ? ((j = (e) => {
        e || (E(), l(h.returnTo, { replace: !0 }));
      }),
      (e[15] = h.returnTo),
      (e[16] = l),
      (e[17] = j))
    : (j = e[17]);
  let M;
  e[18] !== h.hostId ||
  e[19] !== h.installAttemptId ||
  e[20] !== h.resumeTarget ||
  e[21] !== h.returnTo ||
  e[22] !== f ||
  e[23] !== w ||
  e[24] !== g
    ? ((M = (e) => {
        (f({
          ...e,
          appConnectOptions: w,
          hostId: h.hostId ?? g?.hostId,
          returnTo: h.returnTo,
          marketplaceAnalytics:
            g?.options.marketplaceAnalytics == null
              ? void 0
              : {
                  ...g.options.marketplaceAnalytics,
                  pluginId: g.pluginId,
                  remotePluginId: g.remotePluginId,
                  installAttemptId: h.installAttemptId,
                },
          resumeTarget:
            h.resumeTarget ??
            (g == null
              ? { kind: `apps-tab` }
              : {
                  kind: `plugin-install`,
                  pluginId: g.pluginId,
                  remotePluginId: g.remotePluginId,
                  installOptions: g.options,
                  pendingElicitationReply: g.options.pendingElicitationReply,
                  origin:
                    g.options.origin === `in_conversation_elicitation`
                      ? g.options.origin
                      : void 0,
                  postInstallRequiredApps: g.requiredApps,
                }),
        }),
          E());
      }),
      (e[18] = h.hostId),
      (e[19] = h.installAttemptId),
      (e[20] = h.resumeTarget),
      (e[21] = h.returnTo),
      (e[22] = f),
      (e[23] = w),
      (e[24] = g),
      (e[25] = M))
    : (M = e[25]);
  let N;
  return (
    e[26] !== h ||
    e[27] !== w ||
    e[28] !== D ||
    e[29] !== A ||
    e[30] !== j ||
    e[31] !== M
      ? ((N = (0, k.jsx)(
          y,
          {
            app: null,
            connectorId: h.connectorId,
            hostId: D,
            appConnectOptions: w,
            installAttemptId: h.installAttemptId,
            requestedCompanionConnectorIds: h.requestedCompanionConnectorIds,
            mfaContinuation: h,
            mfaFactor: A,
            closeOnOAuthStarted: !1,
            onOpenChange: j,
            onOAuthStarted: M,
          },
          h.id,
        )),
        (e[26] = h),
        (e[27] = w),
        (e[28] = D),
        (e[29] = A),
        (e[30] = j),
        (e[31] = M),
        (e[32] = N))
      : (N = e[32]),
    N
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = g()),
      p(),
      a(),
      l(),
      t(),
      h(),
      s(),
      o(),
      v(),
      x(),
      w(),
      C(),
      (k = f()));
  }))();
}
A();
export { D as AppConnectMfaPage };
//# sourceMappingURL=app-connect-mfa-page-641c8638d242.js.map
