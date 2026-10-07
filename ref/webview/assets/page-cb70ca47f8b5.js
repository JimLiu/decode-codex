import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  Bvt as n,
  Din as r,
  Ejt as i,
  FE as a,
  GJt as o,
  GW as s,
  Gvt as c,
  I1t as l,
  IE as u,
  KJt as d,
  KW as f,
  ME as p,
  Nin as m,
  Oin as h,
  PE as g,
  S0t as _,
  WW as v,
  Xft as y,
  Y5t as b,
  cfn as x,
  d7t as S,
  eG as C,
  eln as ee,
  f7t as w,
  gvt as T,
  i7t as te,
  ikt as E,
  kjt as D,
  lkt as O,
  m7t as ne,
  mkt as k,
  mvt as A,
  n7t as re,
  nG as ie,
  sfn as ae,
  tG as j,
  vYt as M,
  vvt as oe,
  y7t as N,
} from "./app-shared-122c56612a72.js";
import {
  BB as P,
  VB as se,
  fyn as ce,
  myn as le,
} from "./app-initial-69cd8dbddec5.js";
import { n as ue, t as de } from "./page-layout-7737b945e937.js";
function F(e, t = 8192) {
  return typeof e == `string` && e.length > 0 && e.length <= t;
}
function I(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return null;
  let {
    userId: t,
    accountId: n,
    reference: r,
    attemptId: i,
    connectorId: a,
    linkId: o,
    action: s,
    expiresAt: c,
    phase: l,
    status: u,
    oauthStateId: d,
    oauthState: f,
    completionToken: p,
    completionCalls: m,
  } = e;
  if (
    !F(t) ||
    !F(n) ||
    !F(r, 4096) ||
    !F(i) ||
    !F(a) ||
    typeof c != `number` ||
    !Number.isFinite(c)
  )
    return null;
  let h =
    s === `connect` && o === void 0
      ? { action: `connect` }
      : (s === void 0 || s === `reauthenticate`) && B(o)
        ? { action: `reauthenticate`, linkId: o }
        : null;
  if (h == null) return null;
  let g = {
    userId: t,
    accountId: n,
    reference: r,
    attemptId: i,
    connectorId: a,
    ...h,
    expiresAt: c,
  };
  return l === `starting`
    ? { ...g, phase: l }
    : l === `terminal`
      ? u === `finished` ||
        u === `unavailable` ||
        u === `cancelled` ||
        u === `uncertain`
        ? { ...g, phase: l, status: u }
        : null
      : (l !== `redirected` &&
            l !== `callback_pending` &&
            l !== `completing`) ||
          !F(d) ||
          !F(f) ||
          !F(p) ||
          typeof m != `number` ||
          !Number.isInteger(m) ||
          m < 0 ||
          m > 6
        ? null
        : {
            ...g,
            phase: l,
            oauthStateId: d,
            oauthState: f,
            completionToken: p,
            completionCalls: m,
          };
}
function fe(e, t) {
  return H + JSON.stringify([e.userId, e.accountId, t]);
}
function L(e, t) {
  let n = new URL(t).searchParams,
    r = n.get(`state`);
  if (!r || n.getAll(`state`).length !== 1) return null;
  for (let t = 0; t < e.length; t += 1) {
    let n = e.key(t);
    if (n?.startsWith(H))
      try {
        let t = I(JSON.parse(e.getItem(n) ?? `null`));
        if (t && `oauthState` in t && t.oauthState === r) return t;
      } catch {}
  }
  return null;
}
function R(e, t, n = `reauthenticate`) {
  let r = new URLSearchParams({
    request: e,
    attempt: t,
    no_universal_links: `1`,
  });
  return (n === `connect` && r.set(`action`, n), `/connector-auth?${r}`);
}
function z(e) {
  if (
    e.getAll(`request`).length !== 1 ||
    e.getAll(`attempt`).length > 1 ||
    e.getAll(`action`).length > 1 ||
    e.getAll(`connector_action`).length > 1
  )
    return null;
  let t = e.get(`action`),
    n = e.get(`connector_action`);
  if (n != null) {
    let r =
      t === `enable` &&
      e.getAll(`factor`).length === 1 &&
      (e.get(`factor`) === `totp` || e.get(`factor`) === `sms`);
    return n === `connect` && (t == null || t === `connect` || r)
      ? `connect`
      : null;
  }
  return t == null ? `reauthenticate` : t === `connect` ? `connect` : null;
}
function B(e) {
  return (
    F(e) &&
    e.trim() === e &&
    !e.startsWith(`synthetic_link::`) &&
    !e.startsWith(`implicit_link::`)
  );
}
function pe(e) {
  let t = e.action ?? `reauthenticate`,
    n,
    r,
    i = `loading`,
    a = new Set(),
    o,
    s,
    c,
    l,
    u = !1,
    d = null,
    f = fe(e.identity, e.reference),
    p = (e) => {
      ((i = e), a.forEach((e) => e()));
    },
    m = (t) => {
      let n = e.storage();
      if (n.getItem(f) !== d) throw Error(`Attempt changed`);
      let r = I(t);
      if (r == null) throw Error(`Invalid attempt`);
      let i = JSON.stringify(r);
      (n.setItem(f, i), (d = i), (l = r));
    },
    h = (e) => {
      if (l) {
        let {
          userId: t,
          accountId: n,
          reference: r,
          attemptId: i,
          connectorId: a,
          expiresAt: o,
        } = l;
        try {
          m({
            userId: t,
            accountId: n,
            reference: r,
            attemptId: i,
            connectorId: a,
            ...(l.action === `connect`
              ? { action: `connect` }
              : { action: `reauthenticate`, linkId: l.linkId }),
            expiresAt: o,
            phase: `terminal`,
            status: e,
          });
        } catch {}
      }
      p(e);
    },
    g = (t) => {
      if ((t.throwIfAborted(), !e.isCurrent()))
        throw new DOMException(`Account changed`, `AbortError`);
    },
    _ = async (e, t) => {
      g(t);
      let n = await e(AbortSignal.any([t, AbortSignal.timeout(15e3)]));
      return (g(t), n);
    },
    v = (t) =>
      e.api.isTransient(t) ||
      (t instanceof DOMException && t.name === `TimeoutError`),
    y = async (n) => {
      for (let r = 0; ; r += 1)
        try {
          return await _((n) => e.api.bundle(e.reference, n, t), n);
        } catch (e) {
          if ((g(n), !v(e))) throw e;
          if (r === 4) return (p(`load_failed`), null);
          await V(r, n);
        }
    },
    b = async (t, n) => {
      for (let r = t.completionCalls; r < 6; r += 1) {
        r > 0 && (await V(r - 1, n));
        try {
          (g(n), m({ ...t, phase: `completing`, completionCalls: r + 1 }));
          let i = await _(
            (n) => e.api.complete(e.reference, t.completionToken, n),
            n,
          );
          if (i.outcome === `pending`) continue;
          h(
            i.outcome === `started` ||
              i.outcome === `context_delivered` ||
              i.outcome === `suppressed`
              ? `finished`
              : `uncertain`,
          );
          return;
        } catch (e) {
          if ((g(n), !v(e))) throw e;
        }
      }
      h(`uncertain`);
    },
    x = async (n, r) => {
      g(r);
      let i = crypto.randomUUID(),
        a = R(e.reference, i, t);
      e.replaceHistory(a);
      let o = {
        ...e.identity,
        reference: e.reference,
        attemptId: i,
        connectorId: n.connector_id,
        ...(`link_id` in n
          ? { action: `reauthenticate`, linkId: n.link_id }
          : { action: `connect` }),
        expiresAt: Date.now() + U,
        phase: `starting`,
      };
      m(o);
      let s = await _(
          (t) =>
            e.api.start(
              e.reference,
              {
                callback_url: e.callbackDestination(n.connector_id),
                post_auth_url: a,
              },
              t,
            ),
          r,
        ),
        c = new URL(s.redirect_url),
        l = new URL(e.providerUrl(s.redirect_url)),
        d = c.searchParams.get(`state`);
      if (
        c.protocol !== `https:` ||
        c.username ||
        c.password ||
        c.searchParams.getAll(`state`).length !== 1 ||
        l.protocol !== `https:` ||
        l.username ||
        l.password ||
        !d ||
        l.searchParams.getAll(`state`).length !== 1 ||
        !s.oauth_state_id ||
        !s.completion_token
      )
        throw Error(`Invalid authorization response`);
      return (
        m({
          ...o,
          phase: `redirected`,
          oauthState: d,
          oauthStateId: s.oauth_state_id,
          completionToken: s.completion_token,
          completionCalls: 0,
        }),
        g(r),
        (u = !0),
        e.navigate(l.href),
        { redirect_url: l.href }
      );
    },
    S = async (i) => {
      try {
        e.callbackUrl &&
          e.attemptId &&
          e.replaceHistory(R(e.reference, e.attemptId, t));
        let a = e.storage(),
          o = a.getItem(f);
        if (((d = o), o != null)) {
          let n;
          try {
            n = I(JSON.parse(o));
          } catch {
            n = null;
          }
          if (n == null) {
            (a.setItem(f, `null`), p(`unavailable`));
            return;
          }
          if (((l = n), !e.isCurrent())) {
            h(`unavailable`);
            return;
          }
          if (
            l.userId !== e.identity.userId ||
            l.accountId !== e.identity.accountId ||
            l.reference !== e.reference ||
            l.action !== t ||
            (e.attemptId != null && e.attemptId !== l.attemptId)
          ) {
            h(`unavailable`);
            return;
          }
          if (l.expiresAt <= Date.now() || l.expiresAt > Date.now() + U) {
            h(`unavailable`);
            return;
          }
          if (l.phase === `terminal`) {
            p(l.status);
            return;
          }
        } else if (e.attemptId != null || e.callbackUrl != null) {
          p(`unavailable`);
          return;
        }
        g(i);
        let s = await y(i);
        if (s == null) return;
        let c = s.requests[0];
        if (
          s.kind !==
            (t === `connect`
              ? `connector_connect_no_link`
              : `connector_auth`) ||
          s.version !== 1 ||
          s.requests.length !== 1 ||
          c?.request_id !== e.reference ||
          !c.connector_id ||
          c.action !== t ||
          c.resume_on_success !== !0 ||
          (c.action === `connect`
            ? c.auth_reason !== `missing_link` || `link_id` in c
            : c.auth_reason !== `reauthentication_required` || !B(c.link_id)) ||
          (l &&
            (l.connectorId !== c.connector_id ||
              (l.action === `reauthenticate` &&
                (c.action !== `reauthenticate` || l.linkId !== c.link_id))))
        ) {
          h(`unavailable`);
          return;
        }
        if (l) {
          if (l.phase === `completing`) {
            await b(l, i);
            return;
          }
          if (l.phase !== `redirected` || e.callbackUrl == null) {
            h(`uncertain`);
            return;
          }
          let n = e.callbackUrl,
            r = new URL(n),
            a = r.searchParams;
          if (
            r.origin !== e.origin ||
            !me(r.pathname) ||
            r.username ||
            r.password ||
            a.getAll(`state`).length !== 1 ||
            a.get(`state`) !== l.oauthState
          ) {
            h(`unavailable`);
            return;
          }
          if (a.has(`error`)) {
            h(`cancelled`);
            return;
          }
          let o = l;
          (e.replaceHistory(R(e.reference, o.attemptId, t)),
            m({ ...o, phase: `callback_pending` }));
          let s = await _((t) => e.api.callback(n, t), i);
          if (
            !B(s.link.id) ||
            (o.action === `reauthenticate` && s.link.id !== o.linkId) ||
            s.link.connector_id !== o.connectorId ||
            s.link.auth_status !== `ACTIVE` ||
            (o.action === `connect` && s.link.auth_type !== `OAUTH`)
          ) {
            h(`unavailable`);
            return;
          }
          (m({ ...o, phase: `completing` }), await b(o, i));
          return;
        }
        if (c.action === `connect`) {
          ((n = c),
            (r = { connectorId: c.connector_id }),
            p(`awaiting_consent`));
          return;
        }
        await x(c, i);
      } catch {
        i.aborted || h(l ? `uncertain` : `unavailable`);
      }
    },
    C = () => {
      o = new AbortController();
      let t = o.signal;
      s = e.watchIdentity(() => {
        e.isCurrent() || (o?.abort(), h(`unavailable`));
      });
      let n = (e) => {
          e.persisted &&
            l?.phase !== `terminal` &&
            (u || t.aborted) &&
            (o?.abort(), h(`uncertain`));
        },
        r = () => {
          u ||
            (o?.abort(),
            l?.phase !== `completing` &&
              l?.phase !== `terminal` &&
              h(l ? `uncertain` : `unavailable`));
        };
      (window.addEventListener(`pageshow`, n),
        window.addEventListener(`pagehide`, r),
        (c = () => {
          (window.removeEventListener(`pageshow`, n),
            window.removeEventListener(`pagehide`, r));
        }),
        S(t));
    };
  return {
    getSnapshot: () => i,
    getConsentTarget: () => r,
    confirmConsent: async () => {
      if (i !== `awaiting_consent` || !n || !o)
        throw Error(`Connection consent is not available`);
      let e = o.signal;
      p(`loading`);
      try {
        return await x(n, e);
      } catch {
        throw (
          e.aborted || h(l ? `uncertain` : `unavailable`),
          Error(`Connection could not start`)
        );
      }
    },
    cancelConsent: () => {
      u ||
        (i !== `awaiting_consent` && i !== `loading`) ||
        (o?.abort(), h(l ? `uncertain` : `cancelled`));
    },
    subscribe: (e) => (
      a.add(e),
      o || C(),
      () => {
        (a.delete(e),
          queueMicrotask(() => {
            a.size === 0 &&
              (o?.abort(),
              s?.(),
              c?.(),
              !u &&
                l?.phase !== `terminal` &&
                i === `loading` &&
                h(l ? `uncertain` : `unavailable`));
          }));
      }
    ),
    retryLoad: () => {
      i === `load_failed` && (o?.abort(), s?.(), c?.(), p(`loading`), C());
    },
  };
}
function me(e) {
  if (e === `/connector_platform_oauth_redirect`) return !0;
  if (!/^\/connector\/oauth\/[^/]+$/.test(e)) return !1;
  try {
    let t = decodeURIComponent(e.slice(17));
    return t !== `.` && t !== `..` && !/[\\/?#%;\s]/.test(t);
  } catch {
    return !1;
  }
}
function V(e, t) {
  return (
    t.throwIfAborted(),
    new Promise((n, r) => {
      let i = () => {
          (clearTimeout(a), r(new DOMException(`Cancelled`, `AbortError`)));
        },
        a = setTimeout(
          () => {
            (t.removeEventListener(`abort`, i), n());
          },
          Math.min(500 * 2 ** e, 8e3),
        );
      t.addEventListener(`abort`, i, { once: !0 });
    })
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = `orbit.connector-auth.v1:`), (U = 18e5));
  }))();
}
var G;
function K() {
  return (K = e(() => {
    (h(),
      (G = r({
        awaiting_consent: {
          id: `chatgpt.orbit.connector_auth.page.awaiting_consent`,
          defaultMessage: `Review this app’s connection details to continue`,
          description: `Status on the standalone Orbit app connection page, opened from a conversation link, while the end user reviews the existing consent sheet. No connection has started. Keep it concise; there are no placeholders.`,
        },
        setup_unavailable: {
          id: `chatgpt.orbit.connector_auth.page.setup_unavailable`,
          defaultMessage: `This app needs additional setup. Connect it in Settings, then return to your conversation`,
          description: `Explanation for an end user on the standalone Orbit app connection page when the app needs setup options this page cannot support. No connection has started. The user can open Settings to complete setup manually; there are no placeholders.`,
        },
        settings: {
          id: `chatgpt.orbit.connector_auth.page.settings`,
          defaultMessage: `Open Settings`,
          description: `Short button label on the standalone Orbit app connection page when additional app setup is required. Opens ChatGPT app settings for the end user; there are no placeholders.`,
        },
        loading: {
          id: `chatgpt.orbit.connector_auth.page.loading`,
          defaultMessage: `Connecting…`,
          description: `Screen-reader-only status on the standalone Orbit connector sign-in page while loading the authorized request, opening provider sign-in, or confirming completion. Visually only a spinner is shown.`,
        },
        finished: {
          id: `chatgpt.orbit.connector_auth.page.finished`,
          defaultMessage: `Connected`,
          description: `Success heading on the standalone Orbit connector sign-in page, shown only after the exact connection and Orbit completion have been acknowledged by the server. Does not claim the original task is finished.`,
        },
        return: {
          id: `chatgpt.orbit.connector_auth.page.return`,
          defaultMessage: `You can return to your conversation`,
          description: `Supporting text after successful standalone Orbit connector sign-in. The user should return manually to the original Slack or phone messaging conversation; this page does not open another app.`,
        },
        unavailable: {
          id: `chatgpt.orbit.connector_auth.page.unavailable.dot`,
          defaultMessage: `This connection request isn’t available. Make sure you’re signed in to the account and workspace you use with your dot, or ask for a new link in your conversation.`,
          description: `Terminal error on the standalone dot connector sign-in page for an invalid, expired, missing, or unauthorized request or browser attempt. No successful connection or task continuation is claimed. Keep dot lowercase.`,
        },
        cancelled: {
          id: `chatgpt.orbit.connector_auth.page.cancelled`,
          defaultMessage: `Connection cancelled. Return to your conversation to request a new sign-in link.`,
          description: `Terminal message on the standalone Orbit connector sign-in page when the provider denies or cancels authorization. The task has not been continued. A fresh request is the safe recovery path.`,
        },
        uncertain: {
          id: `chatgpt.orbit.connector_auth.page.uncertain`,
          defaultMessage: `We couldn’t confirm completion. Return to your conversation to continue or request a new sign-in link.`,
          description: `Terminal message on the standalone Orbit connector sign-in page after an interrupted or ambiguous authentication or continuation attempt. Does not claim success and does not automatically replay authentication or restart the task.`,
        },
        load_failed: {
          id: `chatgpt.orbit.connector_auth.page.load_failed`,
          defaultMessage: `Couldn’t load this connection request. Try again.`,
          description: `Retryable error on the standalone Orbit connector sign-in page after bounded transient read failures. Retrying reloads the authorized request and never blindly replays an authentication start.`,
        },
        retry: {
          id: `chatgpt.orbit.connector_auth.page.retry`,
          defaultMessage: `Try again`,
          description: `Button on the standalone Orbit connector sign-in page to retry reading the authorized request after transient loading failures. This is not a retry of an uncertain authentication start.`,
        },
      })));
  }))();
}
function he(e, t, r, i, a, o = `reauthenticate`) {
  let c = () =>
      e.get(T) &&
      e.get(E) === t.accountId &&
      e.get(y) === t.accountId &&
      e.get(O) === t.userId,
    l = {
      expectedIdentity: t,
      assertRequestCurrent: () => {
        if ((oe(e), !c()))
          throw new DOMException(`Account changed`, `AbortError`);
      },
      additionalHeaders: { [_]: t.accountId },
      retry: `never`,
      isExpectedError: () => !0,
    };
  return pe({
    identity: t,
    action: o,
    reference: r,
    attemptId: i,
    callbackUrl: a,
    api: {
      bundle: (e, t, r) =>
        n.safeGet(
          r === `connect`
            ? `/messaging/connector-auth/{reference}/connect`
            : `/messaging/connector-auth/{reference}`,
          {
            ...l,
            signal: t,
            parameters: { path: { reference: encodeURIComponent(e) } },
          },
        ),
      start: (e, t, r) =>
        n.safePost(`/messaging/connector-auth/{reference}/start`, {
          ...l,
          signal: r,
          parameters: { path: { reference: encodeURIComponent(e) } },
          requestBody: t,
        }),
      callback: (e, t) =>
        n.safePost(`/aip/connectors/links/oauth/callback`, {
          ...l,
          signal: t,
          requestBody: { full_redirect_url: j(e) },
        }),
      complete: (e, t, r) =>
        n.safePost(`/messaging/connector-auth/{reference}/complete`, {
          ...l,
          signal: r,
          parameters: { path: { reference: encodeURIComponent(e) } },
          requestBody: { completion_token: t },
        }),
      isTransient: (e) =>
        e instanceof D && (e.errorKind === `network` || e.status >= 500),
    },
    isCurrent: c,
    origin: typeof window > `u` ? `` : window.location.origin,
    storage: () => window.sessionStorage,
    watchIdentity: (t) =>
      e.watch(({ get: e }) => {
        (e(T), e(y), e(E), e(O), t());
      }),
    callbackDestination: () => ie(j(new URL(v, window.location.origin).href)),
    providerUrl: s,
    replaceHistory: (e) => window.history.replaceState(null, ``, e),
    navigate: (e) => window.location.assign(e),
  });
}
function q() {
  return (q = e(() => {
    (M(), f(), t(), k(), c(), A(), i(), W(), C());
  }))();
}
function ge() {
  let e = (0, X.c)(31),
    t = re(),
    n;
  e[0] === t.state
    ? (n = e[1])
    : ((n = ce(t.state)), (e[0] = t.state), (e[1] = n));
  let r = n,
    [i] = S(),
    a = N(y),
    o = N(E),
    s = N(O),
    c = N(T),
    l,
    u,
    d,
    f,
    p;
  if (
    e[2] !== a ||
    e[3] !== o ||
    e[4] !== r ||
    e[5] !== c ||
    e[6] !== i ||
    e[7] !== s
  ) {
    p = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((d = i.get(`request`)), (u = z(i)), !u || !d || d.length > 4096)) {
        let t;
        (e[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(Y, { status: `unavailable` })), (e[13] = t))
          : (t = e[13]),
          (p = t));
        break bb0;
      }
      if (!a || !s) {
        let t;
        (e[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(Y, { status: `loading` })), (e[14] = t))
          : (t = e[14]),
          (p = t));
        break bb0;
      }
      if (!c || a !== o) {
        let t;
        (e[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(Y, { status: `unavailable` })), (e[15] = t))
          : (t = e[15]),
          (p = t));
        break bb0;
      }
      if (r) {
        let t = JSON.stringify([u, d, i.get(`attempt`)]),
          n = r.fullRedirectUrl,
          a;
        e[16] === i
          ? (a = e[17])
          : ((a = i.get(`attempt`)), (e[16] = i), (e[17] = a));
        let o;
        (e[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, Q.jsx)(Y, { status: `unavailable` })), (e[18] = o))
          : (o = e[18]),
          (p = (0, Q.jsx)(
            _e,
            { url: n, action: u, reference: d, attemptId: a, children: o },
            t,
          )));
        break bb0;
      }
      ((l = J), (f = JSON.stringify([s, a, u, d, i.get(`attempt`)])));
    }
    ((e[2] = a),
      (e[3] = o),
      (e[4] = r),
      (e[5] = c),
      (e[6] = i),
      (e[7] = s),
      (e[8] = l),
      (e[9] = u),
      (e[10] = d),
      (e[11] = f),
      (e[12] = p));
  } else ((l = e[8]), (u = e[9]), (d = e[10]), (f = e[11]), (p = e[12]));
  if (p !== Symbol.for(`react.early_return_sentinel`)) return p;
  let m;
  e[19] !== a || e[20] !== s
    ? ((m = { userId: s, accountId: a }), (e[19] = a), (e[20] = s), (e[21] = m))
    : (m = e[21]);
  let h;
  e[22] === i
    ? (h = e[23])
    : ((h = i.get(`attempt`)), (e[22] = i), (e[23] = h));
  let g;
  return (
    e[24] !== l ||
    e[25] !== u ||
    e[26] !== d ||
    e[27] !== f ||
    e[28] !== m ||
    e[29] !== h
      ? ((g = (0, Q.jsx)(
          l,
          { identity: m, action: u, reference: d, attemptId: h },
          f,
        )),
        (e[24] = l),
        (e[25] = u),
        (e[26] = d),
        (e[27] = f),
        (e[28] = m),
        (e[29] = h),
        (e[30] = g))
      : (g = e[30]),
    g
  );
}
function _e(e) {
  let t = (0, X.c)(10),
    { url: n, children: r, action: i, reference: a, attemptId: o } = e,
    s;
  t[0] === n
    ? (s = t[1])
    : ((s = () => {
        try {
          return L(window.sessionStorage, n);
        } catch {
          return null;
        }
      }),
      (t[0] = n),
      (t[1] = s));
  let [c] = (0, Z.useState)(s),
    l = N(y),
    u = N(O);
  if (c && (!l || !u)) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(Y, { status: `loading` })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let d;
  return (
    t[3] !== i ||
    t[4] !== c ||
    t[5] !== o ||
    t[6] !== r ||
    t[7] !== a ||
    t[8] !== n
      ? ((d =
          c?.reference === a && c.action === i && c.attemptId === o
            ? (0, Q.jsx)(J, {
                action: c.action,
                identity: c,
                reference: c.reference,
                attemptId: c.attemptId,
                callbackUrl: n,
              })
            : r),
        (t[3] = i),
        (t[4] = c),
        (t[5] = o),
        (t[6] = r),
        (t[7] = a),
        (t[8] = n),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function J(e) {
  let t = (0, X.c)(25),
    { identity: n, action: r, reference: i, attemptId: a, callbackUrl: s } = e,
    c = ne(o),
    u = te(),
    d;
  t[0] !== r ||
  t[1] !== a ||
  t[2] !== s ||
  t[3] !== n ||
  t[4] !== i ||
  t[5] !== c
    ? ((d = () => he(c, n, i, a, s, r)),
      (t[0] = r),
      (t[1] = a),
      (t[2] = s),
      (t[3] = n),
      (t[4] = i),
      (t[5] = c),
      (t[6] = d))
    : (d = t[6]);
  let [f] = (0, Z.useState)(d),
    p = (0, Z.useSyncExternalStore)(f.subscribe, f.getSnapshot, ye),
    m = (0, Z.useSyncExternalStore)(f.subscribe, f.getConsentTarget, ve);
  if (p === `awaiting_consent` && m) {
    let e;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(Y, { status: `awaiting_consent` })), (t[7] = e))
      : (e = t[7]);
    let n;
    t[8] === m.connectorId
      ? (n = t[9])
      : ((n = { connectorId: m.connectorId, productSku: `AEON` }),
        (t[8] = m.connectorId),
        (t[9] = n));
    let r;
    t[10] === u
      ? (r = t[11])
      : ((r = (e) => {
          u(e);
        }),
        (t[10] = u),
        (t[11] = r));
    let i;
    t[12] === f
      ? (i = t[13])
      : ((i = (e) => {
          e || f.cancelConsent();
        }),
        (t[12] = f),
        (t[13] = i));
    let a;
    t[14] === f
      ? (a = t[15])
      : ((a = {
          authReason: `missing_link`,
          onConsentConfirmed: async () => {
            await f.confirmConsent();
          },
        }),
        (t[14] = f),
        (t[15] = a));
    let o;
    return (
      t[16] !== n ||
      t[17] !== r ||
      t[18] !== i ||
      t[19] !== a ||
      t[20] !== m.connectorId
        ? ((o = (0, Q.jsxs)(Q.Fragment, {
            children: [
              e,
              (0, Q.jsx)(P, {
                connectorId: m.connectorId,
                appConnectOptions: n,
                onOpenSettings: r,
                hostId: l,
                allowBrowserFallback: !1,
                onOpenChange: i,
                connectorAuth: a,
                skipOAuthBundle: !0,
                showResultToasts: !1,
              }),
            ],
          })),
          (t[16] = n),
          (t[17] = r),
          (t[18] = i),
          (t[19] = a),
          (t[20] = m.connectorId),
          (t[21] = o))
        : (o = t[21]),
      o
    );
  }
  let h;
  return (
    t[22] !== f.retryLoad || t[23] !== p
      ? ((h = (0, Q.jsx)(Y, { status: p, onRetry: f.retryLoad })),
        (t[22] = f.retryLoad),
        (t[23] = p),
        (t[24] = h))
      : (h = t[24]),
    h
  );
}
function ve() {}
function ye() {
  return `loading`;
}
function Y(e) {
  let t = (0, X.c)(4),
    { status: n, onRetry: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(`meta`, { name: `referrer`, content: `no-referrer` })),
      (t[0] = i))
    : (i = t[0]);
  let o;
  return (
    t[1] !== r || t[2] !== n
      ? ((o = (0, Q.jsxs)(de, {
          children: [
            i,
            n === `loading`
              ? (0, Q.jsxs)(`div`, {
                  role: `status`,
                  className: `my-auto flex justify-center text-secondary`,
                  children: [
                    (0, Q.jsx)(a, {}),
                    (0, Q.jsx)(`span`, {
                      className: `sr-only`,
                      children: (0, Q.jsx)(m, { ...G.loading }),
                    }),
                  ],
                })
              : (0, Q.jsxs)(`section`, {
                  className: `my-auto flex flex-col gap-5 select-none`,
                  role: `status`,
                  children: [
                    n === `finished`
                      ? (0, Q.jsxs)(Q.Fragment, {
                          children: [
                            (0, Q.jsx)(`h1`, {
                              className: `text-center text-3xl font-normal`,
                              children: (0, Q.jsx)(m, { ...G.finished }),
                            }),
                            (0, Q.jsx)(`p`, {
                              className: `text-center text-secondary`,
                              children: (0, Q.jsx)(m, { ...G.return }),
                            }),
                          ],
                        })
                      : (0, Q.jsx)(`p`, {
                          children: (0, Q.jsx)(m, { ...G[n] }),
                        }),
                    n === `load_failed` &&
                      (0, Q.jsx)(p, {
                        type: `button`,
                        onClick: r,
                        children: (0, Q.jsx)(m, { ...G.retry }),
                      }),
                  ],
                }),
          ],
        })),
        (t[1] = r),
        (t[2] = n),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = ae()),
      w(),
      M(),
      (Z = x()),
      h(),
      b(),
      se(),
      le(),
      t(),
      k(),
      g(),
      u(),
      ue(),
      A(),
      d(),
      W(),
      K(),
      q(),
      (Q = ee()));
  }))();
}
$();
export { ge as ConnectorAuthPage };
//# sourceMappingURL=page-cb70ca47f8b5.js.map
