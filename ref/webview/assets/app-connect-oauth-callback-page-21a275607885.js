const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./oauth-resume-79bbd907021d.js",
      "./oauth-resume-e21b0a1ed5b2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./rate-limit-a3a9207e7c7e.js",
      "./shop-this-image-resume-205b9aa58769.js",
      "./chatgpt-ecosystem-widget-3680ccf27680.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./load-account-linking-6b9be3190a5b.js",
      "./chatgpt_finance-6f5d98dfb009.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./resource-27ea7383abad.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./frame-container-4dec2f67b6d3.js",
      "./open-button-5f6968470a3a.js",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
      "./chatgpt-ecosystem-widget-resource-60da0e38a037.js",
      "./chatgpt-ecosystem-widget-launch-4c14224201e0.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./plugin-connected-account-links-adb50c29349b.js",
      "./shop-this-image-input-10de424f78bd.js",
      "./app-connection-actions-3d8a0ec90f98.js",
      "./app-connection-actions-36498f4c6a0f.js",
      "./query-41763ed4c2a9.js",
      "./apps-query-c58684db6f80.js",
      "./continuation-934926174ed2.js",
      "./continuation-3d2d9bb9467d.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  B7t as r,
  Bg as i,
  FE as a,
  FW as o,
  GJt as s,
  HE as c,
  HW as l,
  IE as u,
  KJt as d,
  KNt as f,
  Nin as p,
  O6t as m,
  OW as h,
  Oin as g,
  QJt as _,
  QW as v,
  Qun as y,
  Rin as ee,
  UPt as b,
  UW as x,
  VE as te,
  VW as S,
  X5t as ne,
  Xft as C,
  Y5t as w,
  YPt as T,
  YV as E,
  ZJt as re,
  _7t as D,
  _Yt as O,
  cdn as k,
  cfn as ie,
  eln as A,
  f7t as j,
  gYt as ae,
  i7t as oe,
  ikt as M,
  ldn as N,
  lkt as P,
  m7t as se,
  mkt as F,
  n7t as ce,
  oH as le,
  pQ as I,
  sfn as L,
  vYt as R,
  zg as z,
} from "./app-shared-122c56612a72.js";
import {
  BB as B,
  CB as V,
  JB as ue,
  Sv as de,
  Syn as H,
  VB as U,
  YB as W,
  bv as fe,
  byn as pe,
  eMn as G,
  fyn as me,
  gyn as he,
  hyn as ge,
  myn as K,
  pyn as q,
  qjn as J,
  wB as Y,
  wrn as _e,
  wyn as X,
  xv as ve,
  yrn as Z,
  yv as ye,
  yyn as be,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as xe,
  t as Se,
} from "./app-connect-link-navigation-632f36b062f8.js";
import { n as Ce, t as we } from "./plugin-connector-setup-92e49586a5fc.js";
function Te(e) {
  let t = (0, De.c)(32),
    { pending: n } = e,
    r = se(s),
    i = oe(),
    a;
  t[0] === n.hostId
    ? (a = t[1])
    : ((a = { hostId: n.hostId }), (t[0] = n.hostId), (t[1] = a));
  let { clearPendingAppConnect: o, handleAppConnectOAuthStarted: c } = Y(a),
    u =
      n.pluginInstallOAuthState ??
      (n.resumeTarget.kind === `plugin-install` ? n.oauthState : void 0),
    d = n.marketplaceAnalytics?.installAttemptId,
    f;
  t[2] !== n.accountId || t[3] !== r
    ? ((f = async () => n.accountId === r.get(C)),
      (t[2] = n.accountId),
      (t[3] = r),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] !== n.resumeTarget || t[6] !== n.returnTo
    ? ((p = () => ({ resumeTarget: n.resumeTarget, returnTo: n.returnTo })),
      (t[5] = n.resumeTarget),
      (t[6] = n.returnTo),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== c ||
  t[9] !== n.appConnectOptions ||
  t[10] !== n.marketplaceAnalytics ||
  t[11] !== n.oauthState ||
  t[12] !== n.pastedLinkProductExperience ||
  t[13] !== n.returnTo ||
  t[14] !== u
    ? ((m = (e) => {
        c({
          ...e,
          appConnectOptions: n.appConnectOptions,
          marketplaceAnalytics: n.marketplaceAnalytics,
          pastedLinkProductExperience: n.pastedLinkProductExperience,
          pluginInstallOAuthState: u,
          previousOAuthState: n.oauthState,
          returnTo: n.returnTo,
        });
      }),
      (t[8] = c),
      (t[9] = n.appConnectOptions),
      (t[10] = n.marketplaceAnalytics),
      (t[11] = n.oauthState),
      (t[12] = n.pastedLinkProductExperience),
      (t[13] = n.returnTo),
      (t[14] = u),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== o || t[17] !== i || t[18] !== n || t[19] !== u || t[20] !== r
    ? ((h = (e) => {
        e ||
          (u == null ? Promise.resolve() : H(r, u, r.queryClient))
            .finally(() => {
              let e = l(n, r.get(P));
              if ((o({ oauthState: n.oauthState }), e != null)) {
                S(
                  e,
                  { kind: `cancelled` },
                  { accountId: r.get(C), userId: r.get(P) },
                );
                return;
              }
              i(n.returnTo, {
                replace: !0,
                state:
                  n.resumeTarget.kind === `return-to-location-state`
                    ? n.resumeTarget.failureState
                    : void 0,
              });
            })
            .catch(Ee);
      }),
      (t[16] = o),
      (t[17] = i),
      (t[18] = n),
      (t[19] = u),
      (t[20] = r),
      (t[21] = h))
    : (h = t[21]);
  let g;
  return (
    t[22] !== n.appConnectOptions ||
    t[23] !== n.appId ||
    t[24] !== n.hostId ||
    t[25] !== n.requestedCompanionConnectorIds ||
    t[26] !== d ||
    t[27] !== f ||
    t[28] !== p ||
    t[29] !== m ||
    t[30] !== h
      ? ((g = (0, Oe.jsx)(B, {
          connectorId: n.appId,
          hostId: n.hostId,
          appConnectOptions: n.appConnectOptions,
          googleOAuthScopeMismatch: !0,
          requestedCompanionConnectorIds: n.requestedCompanionConnectorIds,
          installAttemptId: d,
          closeOnOAuthStarted: !1,
          beforeConnect: f,
          getOAuthResumeContext: p,
          onOAuthStarted: m,
          onOpenChange: h,
        })),
        (t[22] = n.appConnectOptions),
        (t[23] = n.appId),
        (t[24] = n.hostId),
        (t[25] = n.requestedCompanionConnectorIds),
        (t[26] = d),
        (t[27] = f),
        (t[28] = p),
        (t[29] = m),
        (t[30] = h),
        (t[31] = g))
      : (g = t[31]),
    g
  );
}
function Ee(e) {
  N.error(`Failed to dismiss Google permission recovery`, {
    safe: {},
    sensitive: { error: e },
  });
}
var De, Oe;
function ke() {
  return (ke = e(() => {
    ((De = L()), j(), w(), U(), x(), V(), t(), F(), X(), d(), k(), (Oe = A()));
  }))();
}
function Ae(e, t, n) {
  let r = q(t);
  if (r == null) return null;
  let i = e.get(M),
    a = e.get(P),
    o = e.get(je, null),
    s = JSON.stringify([i, a, r]),
    c = o.get(s);
  if (c != null) return c;
  if (
    n?.resumeTarget.kind !== `return-to-location-state` ||
    n.resumeTarget.successState.orbitContactSetup !== !0 ||
    n.resumeTarget.successState.orbitSlackSetup == null
  )
    return null;
  let l = n.resumeTarget.successState,
    u,
    d = () => !1,
    f = () => e.get(M) === i && e.get(P) === a && d(),
    p = {
      pending: n,
      complete: (t, n) => (
        (d = n),
        (u ??= (async () => {
          let n = await t(),
            r = `failed`;
          try {
            let { resumeSlackOAuth: t } = await y(
              async () => {
                let { resumeSlackOAuth: e } = await import(
                  `./oauth-resume-79bbd907021d.js`
                );
                return { resumeSlackOAuth: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            );
            r = await t(e, l, n, void 0, f);
          } catch {}
          return { result: n, failure: r };
        })()
          .catch((e) => {
            throw (p.release(d), e);
          })
          .finally(() => {
            f() || p.release(d);
          })),
        u
      ),
      release: (e) => {
        d === e && o.get(s) === p && o.delete(s);
      },
    };
  return (o.set(s, p), p);
}
var je;
function Me() {
  return (Me = e(() => {
    (j(), K(), F(), d(), n(), (je = r(s, (e) => new Map())));
  }))();
}
function Ne() {
  let e = (0, Ue.c)(103),
    t = se(s),
    n = ee(),
    r = oe(),
    o = O(),
    c = ce(),
    u = i(),
    d;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { name: `chatgpt` }), (e[0] = d))
    : (d = e[0]);
  let f = D(te, d),
    g = he(),
    { clearPendingAppConnect: v, getPendingAppConnectForCallbackUrl: y } = ge(),
    {
      closePluginInstallAppConnectBeforeInstall: b,
      markRequiredAppStatus: x,
      session: w,
    } = le(),
    [E, re] = (0, Q.useState)(null),
    k = (0, Q.useRef)(!1),
    [ie, A] = (0, Q.useState)(!1),
    [j, ae] = (0, Q.useState)(null),
    M;
  e[1] !== E || e[2] !== o || e[3] !== t
    ? ((M = async () => {
        E?.resumeTarget.kind === `plugin-skill` &&
          E.accountId === t.get(C) &&
          (await pe({ ...E.resumeTarget, enabled: !0 }),
          await o.invalidateQueries({ queryKey: [`plugins`] }));
      }),
      (e[1] = E),
      (e[2] = o),
      (e[3] = t),
      (e[4] = M))
    : (M = e[4]);
  let N;
  e[5] !== E || e[6] !== r
    ? ((N = () => {
        E != null && r(E.resumePath, { replace: !0 });
      }),
      (e[5] = E),
      (e[6] = r),
      (e[7] = N))
    : (N = e[7]);
  let F;
  e[8] === t
    ? (F = e[9])
    : ((F = () => {
        t.get(T).danger(
          (0, $.jsx)(p, {
            id: `browserPluginSettings.skill.saveFailed`,
            defaultMessage: `Couldn't update this skill. Try again`,
            description: `Error saving a plugin skill's enabled state`,
          }),
          {
            errorAnalytics: {
              toastId: `browserPluginSettings.skill.saveFailed`,
            },
          },
        );
      }),
      (e[8] = t),
      (e[9] = F));
  let I;
  e[10] !== M || e[11] !== N || e[12] !== F
    ? ((I = { mutationFn: M, onSuccess: N, onError: F }),
      (e[10] = M),
      (e[11] = N),
      (e[12] = F),
      (e[13] = I))
    : (I = e[13]);
  let { mutate: L, isPending: R } = _(I),
    z;
  e[14] !== r || e[15] !== t
    ? ((z = async (e) => {
        let { accountId: n, hostId: i, resumePath: a, target: o } = e,
          s = o.installOptions?.postInstallConnectorSetup,
          c = t.get(P);
        (r(a, { replace: !0, state: { connectorSetup: s } }),
          await _e(t, {
            accountId: n,
            hostId: i,
            target: o,
            onSuccess: async (e) => {
              (s != null && we({ scope: t, navigate: r, setup: s }),
                await He(t, {
                  resumePath: a,
                  pluginId: e,
                  accountId: n,
                  userId: c,
                }));
            },
          }));
      }),
      (e[14] = r),
      (e[15] = t),
      (e[16] = z))
    : (z = e[16]);
  let B = z,
    V = (0, Q.useEffectEvent)(B),
    H = (0, Q.useRef)(null),
    U;
  e[17] !== x ||
  e[18] !== w.app ||
  e[19] !== w.connectMode ||
  e[20] !== w.kind ||
  e[21] !== w.status
    ? ((U = (e) => {
        w.kind === `connectAppBeforeInstall` &&
          w.connectMode === `automatic` &&
          w.status === `waitingForCallback` &&
          w.app.id === e &&
          x({ appId: e, status: `launching` });
      }),
      (e[17] = x),
      (e[18] = w.app),
      (e[19] = w.connectMode),
      (e[20] = w.kind),
      (e[21] = w.status),
      (e[22] = U))
    : (U = e[22]);
  let W = (0, Q.useEffectEvent)(U),
    G;
  e[23] !== b || e[24] !== x || e[25] !== w
    ? ((G = (e) => {
        let { appId: t, status: n } = e,
          r =
            t ??
            (w.kind === `connectAppBeforeInstall` || w.kind === `connectApp`
              ? w.app.id
              : null);
        if (r != null) {
          if (n === `pending` && de(w)) {
            b();
            return;
          }
          x({ appId: r, status: n });
        }
      }),
      (e[23] = b),
      (e[24] = x),
      (e[25] = w),
      (e[26] = G))
    : (G = e[26]);
  let K = (0, Q.useEffectEvent)(G),
    q;
  e[27] !== g || e[28] !== n || e[29] !== t
    ? ((q = async (e) => {
        let {
            appId: r,
            appName: i,
            callbackReceivedAtMs: o,
            fullRedirectUrl: s,
            hasCallbackClaim: c,
            shouldShowPendingToast: l,
            shouldShowSuccessToast: u,
          } = e,
          d = Re(r);
        l &&
          s != null &&
          s.length > 0 &&
          t.get(T).info(
            (0, $.jsx)(p, {
              id: `apps.appConnectOAuthCallbackPage.pending`,
              defaultMessage: `Finishing {connector} setup`,
              description: `Toast shown when an app OAuth callback has returned and Codex is finishing setup`,
              values: {
                connector:
                  i ??
                  n.formatMessage({
                    id: `apps.appConnectOAuthCallbackPage.fallbackAppName`,
                    defaultMessage: `App`,
                    description: `Fallback app name used in app connect callback pending toasts`,
                  }),
              },
            }),
            {
              duration: 0,
              id: d,
              leading: (0, $.jsx)(a, { className: `icon-xs` }),
            },
          );
        let f = await g({
          callbackReceivedAtMs: o,
          fullRedirectUrl: s ?? ``,
          hasCallbackClaim: c,
        });
        bb86: switch (f.kind) {
          case `superseded`:
            break bb86;
          case `missing-callback-data`:
            t.get(T).warning(
              (0, $.jsx)(p, {
                id: `apps.appConnectOAuthCallbackPage.missingData`,
                defaultMessage: `Missing OAuth callback data`,
                description: `Toast shown when an app connection OAuth callback is missing the redirect URL`,
              }),
              { id: d },
            );
            break bb86;
          case `request-failed`: {
            if (f.googleOAuthScopeMismatch) break bb86;
            let e = f.reinstallRequired
              ? h(n)
              : (f.message ??
                n.formatMessage({
                  id: `apps.appConnectOAuthCallbackPage.requestFailed`,
                  defaultMessage: `Failed to finish connecting app`,
                  description: `Toast shown when finishing an app connection OAuth callback fails`,
                }));
            t.get(T).danger(e, {
              errorAnalytics: {
                toastId: `appConnectOauthCallbackPage.runCallbackEvent`,
              },
              id: d,
            });
            break bb86;
          }
          case `success`:
            if (!u) break bb86;
            t.get(T).success(
              (0, $.jsx)(p, {
                id: `apps.appConnectOAuthCallbackPage.success`,
                defaultMessage: `{appName} is now connected`,
                description: `Toast shown when an app connection OAuth callback succeeds`,
                values: { appName: f.appName },
              }),
              { id: d },
            );
        }
        return f;
      }),
      (e[27] = g),
      (e[28] = n),
      (e[29] = t),
      (e[30] = q))
    : (q = e[30]);
  let J = (0, Q.useEffectEvent)(q),
    Y;
  e[31] !== f.isLoading ||
  e[32] !== v ||
  e[33] !== y ||
  e[34] !== u ||
  e[35] !== c.hash ||
  e[36] !== c.pathname ||
  e[37] !== c.search ||
  e[38] !== c.state ||
  e[39] !== W ||
  e[40] !== K ||
  e[41] !== r ||
  e[42] !== w ||
  e[43] !== V ||
  e[44] !== J ||
  e[45] !== t
    ? ((Y = () => {
        let e = me(c.state),
          n = e?.fullRedirectUrl?.trim() ?? ``;
        if (H.current === n) return;
        H.current = n;
        let i = n.length > 0 ? y(n) : null,
          a = l(i, t.get(P)),
          o = a == null && n.length > 0 ? Ae(t, n, i) : null,
          s = o?.pending ?? i,
          d = s?.returnTo ?? e?.returnTo ?? `/skills`,
          f = s?.resumeTarget.kind === `plugin-install`,
          p = fe(w, s);
        if (s != null && p) {
          (v({ oauthState: s.oauthState }),
            r(d, {
              replace: !0,
              state: { initialHostId: s.hostId, initialTab: `plugins` },
            }));
          return;
        }
        let h = s?.resumeTarget.kind === `service-account`,
          g = Le(s?.resumeTarget),
          _ =
            s?.resumeTarget.kind === `return-to-location-state`
              ? s.resumeTarget
              : null,
          ee = _?.successState.orbitSlackSetup != null,
          b = () =>
            _?.successState.orbitContactSetup !== !0 ||
            (u() && H.current === n),
          x =
            s?.isGithubConnector === !0 ||
            s?.appId === `connector_76869538009648d5b282a4bb21c3d157`,
          { waitForCallback: te, showSuccessToast: T } = Fe(s?.resumeTarget, x),
          E = s?.googleOAuthPermissionRecovery != null || te || g,
          D = (e) => {
            if (f || g || !xe(void 0)) {
              if (ne(m, d) != null) {
                r(d, { replace: !0 });
                return;
              }
              switch (s?.resumeTarget.kind) {
                case `plugin-install`:
                  (x || W(s.appId),
                    r(d, {
                      replace: !0,
                      state: { initialHostId: s.hostId, initialTab: `plugins` },
                    }));
                  return;
                case `chatgpt-tool-request`:
                case `chatgpt-pca-beacon`:
                case `service-account`:
                case `plugin-skill`:
                case `connector-auth-elicitation`:
                case `tool-suggestion-elicitation`:
                  r(d, { replace: !0 });
                  return;
                case `mcp-connect-sheet`: {
                  let e = s.resumeTarget.homeSuggestion;
                  r(d, {
                    replace: !0,
                    state:
                      e == null
                        ? void 0
                        : {
                            initialChatGptConversationId: e.conversationId,
                            chatGptProjectId: e.projectId,
                            prefillChatGptSystemHints:
                              e.initialSystemHints ?? void 0,
                          },
                  });
                  return;
                }
                case `return-to-location-state`:
                  return;
                case `apps-tab`:
                case void 0:
                  r(d, {
                    replace: !0,
                    state: {
                      connectAppId: g ? void 0 : s?.appId,
                      connectorSetup: e,
                      initialHostId: s?.hostId,
                      initialTab: `apps`,
                    },
                  });
                  return;
              }
            }
          },
          O = () =>
            J({
              appId: s?.appId,
              appName: s?.appName,
              callbackReceivedAtMs: e?.callbackReceivedAtMs,
              fullRedirectUrl: n,
              hasCallbackClaim: e?.hasCallbackClaim,
              shouldShowPendingToast: !1,
              shouldShowSuccessToast: T,
            }),
          k = o?.complete(O, b);
        ((k?.then(Pe) ?? O()).then(async (e) => {
          if (o != null && !b()) return e;
          if (e.kind === `superseded`) return (A(!0), e);
          if (
            (ve(t, s, e),
            e.kind === `request-failed` &&
              e.googleOAuthScopeMismatch &&
              s != null)
          )
            return (ae(s), e);
          if (e.kind === `success`) {
            if (e.githubRepositoryAccess != null)
              return (
                re({
                  popupReturn: a,
                  accountId: s?.accountId,
                  appConnectOptions: void 0,
                  appId: e.appId,
                  appName: e.appName,
                  connectorSetup: e.connectorSetup,
                  hostId: s?.hostId ?? `local`,
                  installationUrl: e.githubRepositoryAccess.installationUrl,
                  linkId: e.githubRepositoryAccess.linkId,
                  resumePath: d,
                  resumeTarget: s?.resumeTarget ?? { kind: `apps-tab` },
                }),
                e
              );
            if (a != null)
              return (S(a, e, { accountId: t.get(C), userId: t.get(P) }), e);
            if (!h)
              for (let t of [e.appId, ...(e.connectedCompanionAppIds ?? [])])
                K({ appId: t, status: `connected` });
          } else if (a != null)
            return (
              S(
                a,
                {
                  kind: `failed`,
                  message: e.kind === `request-failed` ? e.message : void 0,
                },
                { accountId: t.get(C), userId: t.get(P) },
              ),
              e
            );
          else (f || s == null) && K({ appId: s?.appId, status: `pending` });
          if (_ != null) {
            if (_.successState.workspaceAgentConnection != null) {
              let { resumeWorkspaceAgentConnection: n } = await Ve(),
                i = await n(
                  t,
                  _.successState,
                  e.kind === `success`,
                  e.kind === `success` ? e.linkId : void 0,
                );
              return (
                r(d, {
                  replace: !0,
                  state: { workspaceAgentConnectionFailed: !i },
                }),
                e
              );
            }
            if (ee) {
              if (!b()) return e;
              let n =
                k == null
                  ? await Ie(t, _.successState, e, b)
                  : (await k).failure;
              return (
                b() &&
                  (await Promise.resolve(
                    r(d, {
                      replace: !0,
                      state:
                        n != null || _.successState.orbitContactSetup === !0
                          ? {
                              ..._.successState,
                              slackSetupFailure: n ?? void 0,
                            }
                          : {},
                    }),
                  ).finally(() => {
                    o?.release(b);
                  })),
                e
              );
            }
            let n =
              e.kind === `success` &&
              (_.requiredConnectorIds == null ||
                (await ze(t, _.requiredConnectorIds)));
            if (n && _.successState.shopThisImage != null) {
              let { resumeShopThisImage: e } = await Be();
              e(
                t,
                _.successState.shopThisImage,
                s?.accountId,
                s?.hostId ?? `local`,
              );
            }
            return (
              r(d, { replace: !0, state: n ? _.successState : _.failureState }),
              e
            );
          }
          return (
            E && (e.kind, D(e.kind === `success` ? e.connectorSetup : void 0)),
            e
          );
        }),
          a ?? (E || D()));
      }),
      (e[31] = f.isLoading),
      (e[32] = v),
      (e[33] = y),
      (e[34] = u),
      (e[35] = c.hash),
      (e[36] = c.pathname),
      (e[37] = c.search),
      (e[38] = c.state),
      (e[39] = W),
      (e[40] = K),
      (e[41] = r),
      (e[42] = w),
      (e[43] = V),
      (e[44] = J),
      (e[45] = t),
      (e[46] = Y))
    : (Y = e[46]);
  let X;
  if (
    (e[47] !== f.isLoading ||
    e[48] !== v ||
    e[49] !== y ||
    e[50] !== n ||
    e[51] !== u ||
    e[52] !== c.hash ||
    e[53] !== c.pathname ||
    e[54] !== c.search ||
    e[55] !== c.state ||
    e[56] !== r ||
    e[57] !== w ||
    e[58] !== t
      ? ((X = [
          f.isLoading,
          v,
          y,
          n,
          u,
          c.hash,
          c.pathname,
          c.search,
          c.state,
          r,
          w,
          t,
        ]),
        (e[47] = f.isLoading),
        (e[48] = v),
        (e[49] = y),
        (e[50] = n),
        (e[51] = u),
        (e[52] = c.hash),
        (e[53] = c.pathname),
        (e[54] = c.search),
        (e[55] = c.state),
        (e[56] = r),
        (e[57] = w),
        (e[58] = t),
        (e[59] = X))
      : (X = e[59]),
    (0, Q.useEffect)(Y, X),
    j != null)
  ) {
    let t;
    return (
      e[60] === j
        ? (t = e[61])
        : ((t = (0, $.jsx)(Te, { pending: j })), (e[60] = j), (e[61] = t)),
      t
    );
  }
  if (E != null) {
    let n;
    e[62] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = []), (e[62] = n))
      : (n = e[62]);
    let i;
    e[63] !== E.appId || e[64] !== E.appName || e[65] !== E.installationUrl
      ? ((i = {
          appMetadata: null,
          branding: null,
          description: null,
          distributionChannel: null,
          iconAssets: null,
          iconDarkAssets: null,
          id: E.appId,
          installUrl: E.installationUrl,
          isAccessible: !0,
          isEnabled: !0,
          labels: null,
          logoUrl: null,
          logoUrlDark: null,
          name: E.appName,
          pluginDisplayNames: n,
        }),
        (e[63] = E.appId),
        (e[64] = E.appName),
        (e[65] = E.installationUrl),
        (e[66] = i))
      : (i = e[66]);
    let a = i,
      o;
    e[67] !== L ||
    e[68] !== E.accountId ||
    e[69] !== E.appConnectOptions ||
    e[70] !== E.appId ||
    e[71] !== E.connectorSetup ||
    e[72] !== E.hostId ||
    e[73] !== E.linkId ||
    e[74] !== E.popupReturn ||
    e[75] !== E.resumePath ||
    e[76] !== E.resumeTarget ||
    e[77] !== R ||
    e[78] !== x ||
    e[79] !== r ||
    e[80] !== B ||
    e[81] !== t
      ? ((o = async () => {
          if (E.popupReturn != null) {
            S(
              E.popupReturn,
              { kind: `success`, appId: E.appId, linkId: E.linkId },
              { accountId: t.get(C), userId: t.get(P) },
            );
            return;
          }
          let e = Le(E.resumeTarget);
          if (E.resumeTarget.kind === `plugin-skill`) {
            R || L();
            return;
          }
          if (
            (x({ appId: E.appId, status: `connected` }),
            E.resumeTarget.kind === `plugin-install` ||
              e ||
              !xe(E.appConnectOptions))
          ) {
            if (E.resumeTarget.kind === `return-to-location-state`) {
              let e = E.resumeTarget.successState;
              if (e.workspaceAgentConnection != null) {
                if (k.current) return;
                k.current = !0;
                let { resumeWorkspaceAgentConnection: n } = await Ve();
                e = {
                  workspaceAgentConnectionFailed: !(await n(
                    t,
                    e,
                    !0,
                    E.linkId,
                  )),
                };
              }
              r(E.resumePath, { replace: !0, state: e });
              return;
            }
            if (ne(m, E.resumePath) != null) {
              r(E.resumePath, { replace: !0 });
              return;
            }
            r(E.resumePath, {
              replace: !0,
              state:
                E.resumeTarget.kind === `plugin-install`
                  ? { initialHostId: E.hostId, initialTab: `plugins` }
                  : {
                      connectAppId: e ? void 0 : E.appId,
                      connectorSetup: E.connectorSetup,
                      initialHostId: E.hostId,
                      initialTab: `apps`,
                    },
            });
          }
        }),
        (e[67] = L),
        (e[68] = E.accountId),
        (e[69] = E.appConnectOptions),
        (e[70] = E.appId),
        (e[71] = E.connectorSetup),
        (e[72] = E.hostId),
        (e[73] = E.linkId),
        (e[74] = E.popupReturn),
        (e[75] = E.resumePath),
        (e[76] = E.resumeTarget),
        (e[77] = R),
        (e[78] = x),
        (e[79] = r),
        (e[80] = B),
        (e[81] = t),
        (e[82] = o))
      : (o = e[82]);
    let s = o,
      c;
    e[83] === s
      ? (c = e[84])
      : ((c = () => {
          s();
        }),
        (e[83] = s),
        (e[84] = c));
    let l;
    e[85] !== E.installationUrl || e[86] !== E.linkId || e[87] !== c
      ? ((l = {
          installationUrl: E.installationUrl,
          linkId: E.linkId,
          onContinue: c,
        }),
        (e[85] = E.installationUrl),
        (e[86] = E.linkId),
        (e[87] = c),
        (e[88] = l))
      : (l = e[88]);
    let u;
    e[89] !== s ||
    e[90] !== E.resumePath ||
    e[91] !== E.resumeTarget ||
    e[92] !== R ||
    e[93] !== r
      ? ((u = (e) => {
          e ||
            (E.resumeTarget.kind === `plugin-skill`
              ? R || r(E.resumePath, { replace: !0 })
              : s());
        }),
        (e[89] = s),
        (e[90] = E.resumePath),
        (e[91] = E.resumeTarget),
        (e[92] = R),
        (e[93] = r),
        (e[94] = u))
      : (u = e[94]);
    let d;
    return (
      e[95] !== a ||
      e[96] !== E.appConnectOptions ||
      e[97] !== E.hostId ||
      e[98] !== l ||
      e[99] !== u
        ? ((d = (0, $.jsx)(ue, {
            app: a,
            appConnectOptions: E.appConnectOptions,
            hostId: E.hostId,
            githubRepositoryAccess: l,
            onOpenChange: u,
          })),
          (e[95] = a),
          (e[96] = E.appConnectOptions),
          (e[97] = E.hostId),
          (e[98] = l),
          (e[99] = u),
          (e[100] = d))
        : (d = e[100]),
      d
    );
  }
  if (ie) {
    let t;
    return (
      e[101] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            children: (0, $.jsx)(p, {
              id: `apps.appConnectOAuthCallbackPage.superseded`,
              defaultMessage: `This connection attempt was replaced`,
              description: `Status shown when an older OAuth callback finishes after a replacement attempt started`,
            }),
          })),
          (e[101] = t))
        : (t = e[101]),
      t
    );
  }
  let Z;
  return (
    e[102] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Z = (0, $.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, $.jsx)(a, { className: `icon-sm` }),
        })),
        (e[102] = Z))
      : (Z = e[102]),
    Z
  );
}
function Pe(e) {
  let { result: t } = e;
  return t;
}
function Fe(e, t) {
  switch (e?.kind) {
    case `chatgpt-tool-request`:
    case `connector-auth-elicitation`:
    case `tool-suggestion-elicitation`:
      return { waitForCallback: !1, showSuccessToast: !1 };
    case `chatgpt-pca-beacon`:
      return { waitForCallback: !0, showSuccessToast: !1 };
    case `service-account`:
    case void 0:
      return { waitForCallback: !0, showSuccessToast: !0 };
    case `mcp-connect-sheet`:
      return e.homeSuggestion != null || e.widgetModal != null
        ? { waitForCallback: !0, showSuccessToast: !1 }
        : { waitForCallback: t, showSuccessToast: !0 };
    case `return-to-location-state`:
      return {
        waitForCallback: !0,
        showSuccessToast: e.successState.orbitSlackSetup == null,
      };
    case `plugin-install`:
      return { waitForCallback: t, showSuccessToast: !1 };
    case `apps-tab`:
    case `plugin-skill`:
      return { waitForCallback: t, showSuccessToast: !0 };
  }
}
async function Ie(e, t, n, r) {
  try {
    let { resumeSlackOAuth: i } = await y(
      async () => {
        let { resumeSlackOAuth: e } = await import(
          `./oauth-resume-79bbd907021d.js`
        );
        return { resumeSlackOAuth: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      import.meta.url,
    );
    return await i(e, t, n, void 0, r);
  } catch {
    return `failed`;
  }
}
function Le(e) {
  return (
    e?.kind === `apps-tab` &&
    e.reauthLinkId != null &&
    e.addAccountAttempt != null
  );
}
function Re(e) {
  return e == null
    ? `app-connect-oauth-callback`
    : `app-connect-oauth-callback-${e}`;
}
async function ze(e, t) {
  return (
    await Promise.all(
      [...new Set(t)].map((t) =>
        e.queryClient.fetchQuery({ ...J(t), staleTime: 0 }).catch(() => null),
      ),
    )
  ).every(
    (e) => e != null && (e.auth_status == null || e.auth_status === `ACTIVE`),
  );
}
function Be() {
  return y(
    () => import(`./shop-this-image-resume-205b9aa58769.js`),
    __vite__mapDeps([
      8, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
      23, 24, 25, 26, 27, 28, 29, 30, 31,
    ]),
    import.meta.url,
  );
}
function Ve() {
  return y(
    () => import(`./app-connection-actions-3d8a0ec90f98.js`),
    __vite__mapDeps([32, 3, 2, 4, 33, 34, 5, 6, 35]),
    import.meta.url,
  );
}
async function He(e, t) {
  try {
    let { completePluginSuggestionOAuth: n } = await y(
      async () => {
        let { completePluginSuggestionOAuth: e } = await import(
          `./continuation-934926174ed2.js`
        );
        return { completePluginSuggestionOAuth: e };
      },
      __vite__mapDeps([36, 37, 2, 3, 4]),
      import.meta.url,
    );
    await n(e, t);
  } catch {
    N.warning(`plugin_suggestion_continuation_unavailable`, {
      safe: {},
      sensitive: {},
    });
  }
}
var Ue, Q, $;
function We() {
  return (We = e(() => {
    ((Ue = L()),
      re(),
      ae(),
      j(),
      R(),
      (Q = ie()),
      g(),
      w(),
      c(),
      o(),
      Se(),
      v(),
      K(),
      ye(),
      x(),
      I(),
      ke(),
      G(),
      t(),
      F(),
      u(),
      b(),
      Me(),
      E(),
      Z(),
      Ce(),
      be(),
      d(),
      W(),
      f(),
      k(),
      z(),
      ($ = A()),
      n());
  }))();
}
We();
export { Ne as AppConnectOAuthCallbackPage };
//# sourceMappingURL=app-connect-oauth-callback-page-21a275607885.js.map
