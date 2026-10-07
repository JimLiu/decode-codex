import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $3 as t,
  $ft as n,
  BH as r,
  Bvt as i,
  Dqt as a,
  EU as o,
  FE as s,
  GJt as c,
  Gvt as l,
  H7 as u,
  IE as d,
  KJt as f,
  ME as p,
  MKt as m,
  N6t as h,
  Nin as g,
  Oin as _,
  PE as v,
  UH as y,
  VV as b,
  Xft as x,
  Y5t as S,
  YV as C,
  _7t as w,
  bU as T,
  cfn as E,
  d7t as D,
  dUt as ee,
  dYt as O,
  eln as k,
  f7t as A,
  gvt as j,
  i7t as te,
  ikt as M,
  jjt as N,
  kjt as P,
  kqt as F,
  lkt as I,
  m7t as ne,
  mkt as L,
  mvt as R,
  oUt as re,
  sfn as z,
  uYt as B,
  vYt as V,
  vtt as H,
  vvt as U,
  y7t as W,
} from "./app-shared-122c56612a72.js";
import {
  $3 as G,
  F3 as ie,
  Fhn as K,
  J3 as q,
  OLt as J,
  Q3 as ae,
  brn as oe,
  fmt as Y,
  kLt as X,
  pmt as se,
  yrn as ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as le, t as ue } from "./card-tile-51d14c645725.js";
import { n as de, t as fe } from "./use-plugin-detail-apps-b2322c6177e5.js";
import {
  a as pe,
  i as me,
  n as he,
  r as ge,
} from "./continuation-3d2d9bb9467d.js";
function _e(e, { reference: t, userId: n, accountId: r }) {
  let a = () => e.get(j) && e.get(M) === r && e.get(x) === r && e.get(I) === n,
    o = () => {
      if ((U(e), !a())) throw Error(`Account changed`);
    };
  return {
    queryKey: [`orbit-plugin-suggestions`, n, r, t],
    queryFn: async ({ signal: e }) => {
      (e.throwIfAborted(), o());
      let a = await i.safeGet(`/messaging/plugin-suggestions/{reference}`, {
        parameters: { path: { reference: t } },
        additionalHeaders: { "ChatGPT-Account-ID": r },
        expectedErrorStatuses: [403, 404, 424],
        signal: e,
        assertRequestCurrent: o,
        expectedIdentity: { accountId: r, userId: n },
        retry: !1,
      });
      return (e.throwIfAborted(), o(), a);
    },
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: !1,
    refetchOnReconnect: !1,
    retry: (e, t) =>
      e < 5 &&
      a() &&
      t instanceof P &&
      (t.errorKind === `network` ||
        (t.responseStatus != null &&
          [404, 408, 424, 429, 500, 502, 503, 504].includes(t.responseStatus))),
    retryDelay: (e) => Math.min(1e3 * 2 ** e, 4e3),
  };
}
function ve() {
  return (ve = e(() => {
    (n(), L(), l(), R(), N());
  }))();
}
function ye() {
  let [e] = D(),
    t = e.get(`bundle`),
    n = W(x),
    r = W(M),
    i = W(I),
    a = W(j);
  return t && t.length <= 4096 && n && i && a && n === r
    ? (0, $.jsx)(
        Se,
        { reference: t, accountId: n, userId: i },
        JSON.stringify([i, n, t]),
      )
    : (0, $.jsx)(be, { children: (0, $.jsx)(xe, {}) });
}
function be(e) {
  let n = (0, Z.c)(25),
    { children: r, continuationStatus: i, onContinue: a } = e,
    o = i === void 0 ? `idle` : i,
    [c, l] = (0, Q.useState)(!1),
    u = o === `checking` || o === `pending`,
    d = c || o === `success`,
    f;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(`div`, {
        className: `flex size-16 shrink-0 items-center justify-center rounded-xl border border-default`,
        children: (0, $.jsx)(Y, {
          "aria-hidden": `true`,
          className: `size-12`,
        }),
      })),
      (n[0] = f))
    : (f = n[0]);
  let m;
  n[1] !== o || n[2] !== u
    ? ((m = (0, $.jsx)(`h1`, {
        className: `text-heading-app leading-8.5 font-normal`,
        children:
          u || o === `success`
            ? (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.setupCompleteTitle`,
                defaultMessage: `Setup complete`,
                description: `Heading after optional plugin setup has finished`,
              })
            : (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.connectAppsTitle`,
                defaultMessage: `Connect apps`,
                description: `Heading on the standalone dot suggestions page opened from a messaging app. Users can optionally connect the suggested apps for their task.`,
              }),
      })),
      (n[1] = o),
      (n[2] = u),
      (n[3] = m))
    : (m = n[3]);
  let h;
  n[4] !== d || n[5] !== u
    ? ((h =
        !d &&
        !u &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(`p`, {
              className: `text-lg leading-6 text-secondary`,
              children: (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.connectAppsDescription.dot`,
                defaultMessage: `Give your {dot} access to get more done`,
                description: `Supporting text beneath Connect apps when a user can optionally connect suggested apps for their agent. dot is a common noun for the user’s agent; keep dot untranslated and translate the possessive naturally.`,
                values: { dot: `dot` },
              }),
            }),
            (0, $.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.optionalSetup`,
                defaultMessage: `Connect any plugins you’d like to use. Setup is optional`,
                description: `Introductory text on the optional dot plugin suggestions page. Users can connect some, all, or none of the plugins and return to their messaging app without setup.`,
              }),
            }),
          ],
        })),
      (n[4] = d),
      (n[5] = u),
      (n[6] = h))
    : (h = n[6]);
  let _;
  n[7] !== m || n[8] !== h
    ? ((_ = (0, $.jsxs)(`header`, {
        className: `flex flex-col items-center gap-4 text-center`,
        children: [
          f,
          (0, $.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [m, h],
          }),
        ],
      })),
      (n[7] = m),
      (n[8] = h),
      (n[9] = _))
    : (_ = n[9]);
  let v;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(`meta`, { name: `referrer`, content: `no-referrer` })),
      (n[10] = v))
    : (v = n[10]);
  let y;
  n[11] !== o || n[12] !== d || n[13] !== u
    ? ((y =
        (d || u) &&
        (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3`,
          role: `status`,
          children: [
            u && (0, $.jsx)(s, { variant: `rays` }),
            o === `success` && (0, $.jsx)(t, {}),
            o === `checking` &&
              (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.finishingSetup`,
                defaultMessage: `Finishing setup…`,
                description: `Plugin installation succeeded after OAuth and the optional suggestions are being reloaded`,
              }),
            o === `pending` &&
              (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.continuing`,
                defaultMessage: `Continuing your conversation…`,
                description: `Plugin setup succeeded and the dot is being notified to continue the original task in the messaging app.`,
              }),
            d &&
              (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.continued`,
                defaultMessage: `You can return to your conversation`,
                description: `The user can return to their messaging app after finishing or skipping optional plugin setup`,
              }),
          ],
        })),
      (n[11] = o),
      (n[12] = d),
      (n[13] = u),
      (n[14] = y))
    : (y = n[14]);
  let b;
  n[15] !== r || n[16] !== o || n[17] !== d || n[18] !== u || n[19] !== a
    ? ((b =
        !u &&
        !d &&
        (0, $.jsxs)(`div`, {
          className: `flex flex-1 flex-col gap-10`,
          children: [
            r,
            o === `error`
              ? (0, $.jsx)(`p`, {
                  role: `alert`,
                  children: (0, $.jsx)(g, {
                    id: `restricted.orbitPluginSuggestions.continueFailed`,
                    defaultMessage: `Your plugins are connected, but we couldn’t confirm that your conversation continued. Return to your conversation to continue.`,
                    description: `Plugin setup succeeded but notifying the dot could not be confirmed. Users can return to their messaging app; they do not need to reconnect.`,
                  }),
                })
              : null,
            (0, $.jsxs)(`div`, {
              className: `mt-auto flex flex-wrap justify-center gap-3 pt-6`,
              children: [
                a && o !== `error`
                  ? (0, $.jsx)(p, {
                      size: `detailAction`,
                      disabled: o !== `ready`,
                      onClick: a,
                      children: (0, $.jsx)(g, {
                        id: `restricted.orbitPluginSuggestions.continue`,
                        defaultMessage: `Continue conversation`,
                        description: `Resume the original dot task after at least one suggested plugin has successfully finished setup. Other plugins remain optional.`,
                      }),
                    })
                  : null,
                (0, $.jsx)(p, {
                  color: `secondary`,
                  size: `detailAction`,
                  onClick: () => l(!0),
                  children: (0, $.jsx)(g, {
                    id: `restricted.orbitPluginSuggestions.done`,
                    defaultMessage: `Done`,
                    description: `Finish optional plugin setup without sending a message`,
                  }),
                }),
              ],
            }),
          ],
        })),
      (n[15] = r),
      (n[16] = o),
      (n[17] = d),
      (n[18] = u),
      (n[19] = a),
      (n[20] = b))
    : (b = n[20]);
  let x;
  return (
    n[21] !== _ || n[22] !== y || n[23] !== b
      ? ((x = (0, $.jsx)(`div`, {
          className: `h-full min-h-0 overflow-y-auto bg-surface text-default`,
          children: (0, $.jsxs)(`main`, {
            className: `mx-auto flex min-h-full w-full max-w-2xl flex-col gap-10 px-4 py-8 sm:py-16`,
            children: [_, v, y, b],
          }),
        })),
        (n[21] = _),
        (n[22] = y),
        (n[23] = b),
        (n[24] = x))
      : (x = n[24]),
    x
  );
}
function xe() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`p`, {
          role: `status`,
          children: (0, $.jsx)(g, {
            id: `restricted.orbitPluginSuggestions.unavailable.dot`,
            defaultMessage: `These suggestions aren’t available. Make sure you’re signed in to the account and workspace you use with your dot`,
            description: `The suggestion link is unavailable to the current account or its saved source was removed. Keep the singular term dot untranslated.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Se(e) {
  let t = (0, Z.c)(38),
    { reference: n, accountId: r, userId: i } = e,
    a = ne(c),
    o;
  t[0] !== r || t[1] !== n || t[2] !== i
    ? ((o = { reference: n, accountId: r, userId: i }),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s = o,
    l = w(pe, s),
    u;
  t[4] !== s || t[5] !== a
    ? ((u = _e(a, s)), (t[4] = s), (t[5] = a), (t[6] = u))
    : (u = t[6]);
  let { data: d, isPending: f, isError: m, refetch: h } = O(u),
    _;
  if (f) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          role: `status`,
          children: (0, $.jsx)(g, {
            id: `restricted.orbitPluginSuggestions.loading`,
            defaultMessage: `Loading suggestions…`,
            description: `Status while loading optional plugin suggestions`,
          }),
        })),
        (t[7] = e))
      : (e = t[7]),
      (_ = e));
  } else if (m) {
    let e;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(xe, {})), (t[8] = e))
      : (e = t[8]);
    let n;
    t[9] === h ? (n = t[10]) : ((n = () => void h()), (t[9] = h), (t[10] = n));
    let r;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(g, {
          id: `restricted.orbitPluginSuggestions.retry`,
          defaultMessage: `Try again`,
          description: `Retry loading the suggestion bundle`,
        })),
        (t[11] = r))
      : (r = t[11]);
    let i;
    (t[12] === n
      ? (i = t[13])
      : ((i = (0, $.jsxs)($.Fragment, {
          children: [
            e,
            (0, $.jsx)(p, { size: `detailAction`, onClick: n, children: r }),
          ],
        })),
        (t[12] = n),
        (t[13] = i)),
      (_ = i));
  } else {
    let e;
    if (
      t[14] !== r ||
      t[15] !== s ||
      t[16] !== d.suggestion_id ||
      t[17] !== d.suggestions ||
      t[18] !== a ||
      t[19] !== i
    ) {
      let n;
      (t[21] !== r ||
      t[22] !== s ||
      t[23] !== d.suggestion_id ||
      t[24] !== d.suggestions.length ||
      t[25] !== a ||
      t[26] !== i
        ? ((n = (e) =>
            (0, $.jsx)(
              Ce,
              {
                suggestion: e,
                suggestionId: d.suggestion_id ?? void 0,
                accountId: r,
                userId: i,
                onConnected: () => {
                  he(a, s, e.plugin_id, d.suggestions.length === 1);
                },
              },
              e.plugin_id,
            )),
          (t[21] = r),
          (t[22] = s),
          (t[23] = d.suggestion_id),
          (t[24] = d.suggestions.length),
          (t[25] = a),
          (t[26] = i),
          (t[27] = n))
        : (n = t[27]),
        (e = d.suggestions.map(n)),
        (t[14] = r),
        (t[15] = s),
        (t[16] = d.suggestion_id),
        (t[17] = d.suggestions),
        (t[18] = a),
        (t[19] = i),
        (t[20] = e));
    } else e = t[20];
    let n;
    (t[28] === e
      ? (n = t[29])
      : ((n = (0, $.jsx)(`ul`, {
          className: `flex flex-col gap-3`,
          children: e,
        })),
        (t[28] = e),
        (t[29] = n)),
      (_ = n));
  }
  let v;
  t[30] !== s || t[31] !== d || t[32] !== a
    ? ((v = d && d.suggestions.length > 1 ? () => void ge(a, s) : void 0),
      (t[30] = s),
      (t[31] = d),
      (t[32] = a),
      (t[33] = v))
    : (v = t[33]);
  let y;
  return (
    t[34] !== l.status || t[35] !== _ || t[36] !== v
      ? ((y = (0, $.jsx)(be, {
          continuationStatus: l.status,
          onContinue: v,
          children: _,
        })),
        (t[34] = l.status),
        (t[35] = _),
        (t[36] = v),
        (t[37] = y))
      : (y = t[37]),
    y
  );
}
function Ce(e) {
  let t = (0, Z.c)(45),
    {
      suggestion: n,
      suggestionId: r,
      accountId: i,
      userId: o,
      onConnected: s,
    } = e,
    l = ne(c),
    u = te(),
    d = W(b),
    [f, p] = (0, Q.useState)(!1),
    [m, g] = (0, Q.useState)(!1),
    _;
  t[0] === n.plugin_id
    ? (_ = t[1])
    : ((_ = {
        hostId: a,
        marketplacePath: null,
        pluginName: n.plugin_id,
        remoteMarketplaceName: h,
      }),
      (t[0] = n.plugin_id),
      (t[1] = _));
  let {
      plugin: v,
      serviceAppTemplates: S,
      requiresLocalExecutor: C,
      isLoading: w,
      errorMessage: E,
      refetch: D,
    } = y(_),
    O;
  t[2] === v
    ? (O = t[3])
    : ((O = { hostId: a, plugin: v }), (t[2] = v), (t[3] = O));
  let { apps: k, isLoading: A, error: N, refresh: P } = de(O),
    F;
  t[4] !== k || t[5] !== v
    ? ((F = v == null ? null : T(v.summary, k.length === 1 ? k[0] : void 0)),
      (t[4] = k),
      (t[5] = v),
      (t[6] = F))
    : (F = t[6]);
  let L = F,
    R;
  t[7] !== v?.appTemplates || t[8] !== C || t[9] !== S
    ? ((R =
        C ||
        v?.appTemplates.some(
          (e) =>
            e.materializedAppIds.length === 0 &&
            S?.some(
              (t) => t.template_id === e.templateId && t.can_setup === !0,
            ),
        )),
      (t[7] = v?.appTemplates),
      (t[8] = C),
      (t[9] = S),
      (t[10] = R))
    : (R = t[10]);
  let z = R,
    B;
  t[11] !== k ||
  t[12] !== N ||
  t[13] !== A ||
  t[14] !== E ||
  t[15] !== w ||
  t[16] !== z ||
  t[17] !== v
    ? ((B =
        !w &&
        !A &&
        !E &&
        !N &&
        !z &&
        v?.summary.installed === !0 &&
        v.summary.enabled &&
        k.length === v.apps.length &&
        k.every(we)),
      (t[11] = k),
      (t[12] = N),
      (t[13] = A),
      (t[14] = E),
      (t[15] = w),
      (t[16] = z),
      (t[17] = v),
      (t[18] = B))
    : (B = t[18]);
  let V = B,
    H;
  t[19] !== i ||
  t[20] !== N ||
  t[21] !== E ||
  t[22] !== u ||
  t[23] !== z ||
  t[24] !== s ||
  t[25] !== D ||
  t[26] !== P ||
  t[27] !== C ||
  t[28] !== l ||
  t[29] !== n.display_name ||
  t[30] !== n.plugin_id ||
  t[31] !== r ||
  t[32] !== o
    ? ((H = () => {
        if (!l.get(j) || l.get(M) !== i || l.get(x) !== i || l.get(I) !== o)
          return;
        if (E || (!C && N)) {
          (p(!1), Promise.all([D(), P()]).catch(() => p(!0)));
          return;
        }
        if (z) {
          u(ae({ pluginId: n.plugin_id }), {
            state: ie(void 0, n.display_name),
          });
          return;
        }
        p(!1);
        let e = oe(
          l,
          {
            displayName: n.display_name,
            remoteMarketplaceName: h,
            remotePluginId: n.plugin_id,
          },
          {
            hostId: a,
            hostedAccountId: i,
            requiresAppSetup: !0,
            skipGoogleOAuthBundle: !0,
            marketplaceAnalytics: {
              source: ee.CODEX_PLUGIN_SOURCE_OTHER,
              suggestionId: r,
              surface: re.CODEX_PLUGIN_MARKETPLACE_SURFACE_IN_CHAT_SUGGESTIONS,
            },
            onSuccess: async () => {
              l.get(j) &&
                l.get(M) === i &&
                l.get(x) === i &&
                l.get(I) === o &&
                (g(!1), s(), await Promise.all([D(), P()]));
            },
            onCancel: () => g(!1),
            onError: () => {
              (g(!1), p(!0));
            },
          },
        );
        (g(e), e || p(!0));
      }),
      (t[19] = i),
      (t[20] = N),
      (t[21] = E),
      (t[22] = u),
      (t[23] = z),
      (t[24] = s),
      (t[25] = D),
      (t[26] = P),
      (t[27] = C),
      (t[28] = l),
      (t[29] = n.display_name),
      (t[30] = n.plugin_id),
      (t[31] = r),
      (t[32] = o),
      (t[33] = H))
    : (H = t[33]);
  let U = H,
    G = L?.logoPath,
    K = L?.logoDarkPath,
    q = m || w || (!C && A),
    J = !d && !z && !E && !N,
    Y = !!E || (!C && !!N),
    X;
  return (
    t[34] !== V ||
    t[35] !== f ||
    t[36] !== U ||
    t[37] !== C ||
    t[38] !== n ||
    t[39] !== J ||
    t[40] !== Y ||
    t[41] !== G ||
    t[42] !== K ||
    t[43] !== q
      ? ((X = (0, $.jsx)(Te, {
          suggestion: n,
          logoUrl: G,
          logoDarkUrl: K,
          connected: V,
          busy: q,
          disabled: J,
          failed: f,
          loadFailed: Y,
          desktopOnly: C,
          onConnect: U,
        })),
        (t[34] = V),
        (t[35] = f),
        (t[36] = U),
        (t[37] = C),
        (t[38] = n),
        (t[39] = J),
        (t[40] = Y),
        (t[41] = G),
        (t[42] = K),
        (t[43] = q),
        (t[44] = X))
      : (X = t[44]),
    X
  );
}
function we(e) {
  return e.isAccessible && e.isEnabled;
}
function Te(e) {
  let n = (0, Z.c)(33),
    {
      suggestion: r,
      logoUrl: i,
      logoDarkUrl: a,
      connected: o,
      busy: s,
      disabled: c,
      failed: l,
      loadFailed: d,
      desktopOnly: f,
      onConnect: m,
    } = e,
    h = d !== void 0 && d,
    _ = f !== void 0 && f,
    v = (0, Q.useId)(),
    y = (0, Q.useId)(),
    b;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(u, { className: `text-secondary` })), (n[0] = b))
    : (b = n[0]);
  let x;
  n[1] !== a || n[2] !== i || n[3] !== r.plugin_id
    ? ((x = (0, $.jsx)(J, {
        alt: ``,
        className: `size-full`,
        knownAppId: r.plugin_id,
        logoUrl: i,
        logoDarkUrl: a,
        fallback: b,
      })),
      (n[1] = a),
      (n[2] = i),
      (n[3] = r.plugin_id),
      (n[4] = x))
    : (x = n[4]);
  let S;
  n[5] !== r.display_name || n[6] !== y
    ? ((S = (0, $.jsx)(`h2`, { id: y, children: r.display_name })),
      (n[5] = r.display_name),
      (n[6] = y),
      (n[7] = S))
    : (S = n[7]);
  let C;
  n[8] === r.summary
    ? (C = n[9])
    : ((C =
        r.summary &&
        (0, $.jsx)(`span`, { title: r.summary, children: r.summary })),
      (n[8] = r.summary),
      (n[9] = C));
  let w;
  n[10] !== s ||
  n[11] !== o ||
  n[12] !== v ||
  n[13] !== _ ||
  n[14] !== c ||
  n[15] !== l ||
  n[16] !== h ||
  n[17] !== m ||
  n[18] !== y
    ? ((w = o
        ? (0, $.jsxs)(`span`, {
            className: `flex items-center gap-2 text-sm text-secondary`,
            role: `status`,
            children: [
              (0, $.jsx)(t, {}),
              (0, $.jsx)(g, {
                id: `restricted.orbitPluginSuggestions.connected`,
                defaultMessage: `Connected`,
                description: `A suggested plugin is installed and its apps are connected`,
              }),
            ],
          })
        : (0, $.jsxs)(p, {
            id: v,
            color: `secondary`,
            size: `recoveryAction`,
            radius: `full`,
            "aria-labelledby": `${v} ${y}`,
            "aria-describedby": _ || h || l ? `${v}-message` : void 0,
            disabled: s || c,
            onClick: m,
            children: [
              s &&
                (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.connecting`,
                  defaultMessage: `Loading…`,
                  description: `A suggested plugin or its setup is loading`,
                }),
              !s &&
                (h || l) &&
                (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.retrySetup`,
                  defaultMessage: `Try again`,
                  description: `Button to retry loading or connecting one optional dot plugin suggestion after an error.`,
                }),
              !s &&
                !h &&
                !l &&
                _ &&
                (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.viewPlugin`,
                  defaultMessage: `View plugin`,
                  description: `Button on an optional dot suggestion that requires the desktop app. Opens plugin details where the user can open the desktop app.`,
                }),
              !s &&
                !h &&
                !l &&
                !_ &&
                (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.connectApp`,
                  defaultMessage: `Connect`,
                  description: `Short button label beside one optional app on the dot suggestions page. Opens the existing installation and connection flow for that app only.`,
                }),
            ],
          })),
      (n[10] = s),
      (n[11] = o),
      (n[12] = v),
      (n[13] = _),
      (n[14] = c),
      (n[15] = l),
      (n[16] = h),
      (n[17] = m),
      (n[18] = y),
      (n[19] = w))
    : (w = n[19]);
  let T;
  n[20] !== x || n[21] !== S || n[22] !== C || n[23] !== w
    ? ((T = (0, $.jsx)(ue, {
        presentation: `compact-row`,
        iconContainerVariant: `outline`,
        icon: x,
        title: S,
        description: C,
        actions: w,
      })),
      (n[20] = x),
      (n[21] = S),
      (n[22] = C),
      (n[23] = w),
      (n[24] = T))
    : (T = n[24]);
  let E;
  n[25] !== v || n[26] !== _ || n[27] !== l || n[28] !== h
    ? ((E =
        (_ || h || l) &&
        (0, $.jsxs)(`div`, {
          id: `${v}-message`,
          className: `text-sm text-secondary`,
          children: [
            _ &&
              (0, $.jsx)(`p`, {
                children: (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.desktopOnly`,
                  defaultMessage: `This plugin is available in the desktop app`,
                  description: `Informational text on an optional dot plugin suggestion that requires the desktop app and cannot connect in the browser. This is not a setup failure.`,
                }),
              }),
            !_ &&
              h &&
              (0, $.jsx)(`p`, {
                role: `status`,
                children: (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.loadFailed`,
                  defaultMessage: `Couldn’t load this plugin’s setup. Try again`,
                  description: `Retryable error on an optional dot plugin suggestion when setup information could not be loaded, before any connection attempt.`,
                }),
              }),
            !_ &&
              !h &&
              l &&
              (0, $.jsx)(`p`, {
                role: `status`,
                children: (0, $.jsx)(g, {
                  id: `restricted.orbitPluginSuggestions.setupFailed`,
                  defaultMessage: `Setup couldn’t finish. Try again`,
                  description: `A plugin setup attempt failed and can be retried independently of the other suggestions`,
                }),
              }),
          ],
        })),
      (n[25] = v),
      (n[26] = _),
      (n[27] = l),
      (n[28] = h),
      (n[29] = E))
    : (E = n[29]);
  let D;
  return (
    n[30] !== T || n[31] !== E
      ? ((D = (0, $.jsxs)(`li`, {
          className: `flex flex-col gap-2`,
          children: [T, E],
        })),
        (n[30] = T),
        (n[31] = E),
        (n[32] = D))
      : (D = n[32]),
    D
  );
}
var Z, Q, $;
function Ee() {
  return (Ee = e(() => {
    ((Z = z()),
      m(),
      B(),
      A(),
      V(),
      (Q = E()),
      _(),
      S(),
      n(),
      L(),
      X(),
      v(),
      H(),
      d(),
      se(),
      K(),
      R(),
      le(),
      C(),
      ce(),
      G(),
      q(),
      r(),
      fe(),
      o(),
      f(),
      F(),
      ve(),
      me(),
      ($ = k()));
  }))();
}
Ee();
export { ye as OrbitPluginSuggestionsPage };
//# sourceMappingURL=page-fce58b48026d.js.map
