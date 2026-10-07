import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Din as n,
  Hdn as r,
  Ldn as i,
  Oin as a,
  QW as o,
  Rdn as s,
  Tdn as c,
  V0t as l,
  YW as u,
  adn as d,
  cbt as f,
  dbt as p,
  idn as m,
  pbt as h,
  udn as g,
  vYt as _,
  z0t as ee,
  zPt as v,
} from "./app-shared-122c56612a72.js";
import {
  Akn as te,
  Bbt as ne,
  Dbt as y,
  Ebt as b,
  Ekt as re,
  FEt as ie,
  Jkt as ae,
  MEt as x,
  Nbn as oe,
  Ubn as se,
  Vbt as S,
  Wxn as ce,
  eyn as C,
  iAn as w,
  l6 as le,
  nyn as ue,
  u6 as de,
  uAn as fe,
} from "./app-initial-69cd8dbddec5.js";
async function T(
  e,
  {
    accountId: t,
    forceOnboarding: n = !1,
    onConversationStarted: r,
    prompt: i,
    requireServerConversation: a = !1,
    signal: o,
    systemHints: s,
    userCompletionMessages: c,
  },
) {
  if (o?.aborted) return null;
  let l = e.get(oe).data,
    u =
      l?.versionOptions?.[0]?.modelSlugByLane.thinking ??
      l?.options.find((e) => e.lane === `thinking`)?.slug,
    d = null,
    p = null,
    m = () => {
      p != null && ae(e, p);
    },
    h = (e) => {
      if (((p = e), o?.aborted)) {
        m();
        return;
      }
      a || r?.(e);
    };
  o?.addEventListener(`abort`, m);
  try {
    let p;
    try {
      p = await ie(e, {
        model: u,
        onClientThreadIdChange: h,
        onServerThreadIdChange: a
          ? (e) => {
              d = e;
            }
          : void 0,
        prompt: i,
        startupSignal: o,
        systemHints: s ?? (n ? [`connector:ledger_onboarding_force`, f] : [f]),
        thinkingEffort:
          u == null ? null : (l?.defaultThinkingEffortByModelSlug?.[u] ?? null),
        userCompletionMessages: c,
      });
    } catch (e) {
      if (o?.aborted) return null;
      throw e;
    }
    if (o?.aborted) return null;
    if (!a)
      return (
        await e.query.invalidate(y, t),
        p?.serverConversationId ?? p?.conversationId ?? null
      );
    let m = d ?? p?.serverConversationId ?? null;
    return (
      m == null && p != null && (m = await pe(e, p.conversationId, o)),
      m == null || o?.aborted
        ? null
        : (r?.(m), await e.query.invalidate(y, t), m)
    );
  } finally {
    o?.removeEventListener(`abort`, m);
  }
}
async function pe(e, t, n) {
  if (n?.aborted) return null;
  let r = l(),
    i = () => r.resolve(null);
  n?.addEventListener(`abort`, i, { once: !0 });
  let a = e.watch(({ get: e }) => {
    let n = e(te, t);
    n == null ? fe(e(w, t)) || r.resolve(null) : r.resolve(n);
  });
  try {
    return await r.promise;
  } finally {
    (a(), n?.removeEventListener(`abort`, i));
  }
}
function E() {
  return (E = e(() => {
    (_(), se(), ce(), x(), h(), b());
  }))();
}
function D(e) {
  let t = m(e);
  t?.type === `toggle-browser-panel` &&
    t.initiator === `window_open` &&
    t.url != null &&
    ue({
      href: t.url,
      initiator: `open_in_browser_bridge`,
      openTarget: `external-browser`,
    }) &&
    e.stopImmediatePropagation();
}
function O() {
  return (O = e(() => {
    (C(), d());
  }))();
}
function me(
  e,
  {
    linkToken: t,
    receivedRedirectUri: n,
    signal: r,
    preparationSignal: i,
    canOpen: a,
    beforeOpen: o,
    onOpen: s,
    onDispose: c,
  },
) {
  return new Promise((l) => {
    let u,
      d,
      f = !1,
      p = s,
      m = window.setTimeout(() => g({ type: `failed`, reason: `timeout` }), k),
      h = (e) => {
        (window.clearTimeout(m),
          r?.removeEventListener(`abort`, _),
          i?.removeEventListener(`abort`, _));
        try {
          u?.destroy();
        } catch {}
        try {
          c?.();
        } catch {}
        l(e);
      },
      g = (e) => {
        d ?? ((d = e), f || h(e));
      },
      _ = () => g({ type: `cancelled` });
    (r?.addEventListener(`abort`, _, { once: !0 }),
      i?.addEventListener(`abort`, _, { once: !0 }),
      (r?.aborted || i?.aborted) && _(),
      (async () => {
        let r = await e;
        if (d != null) return;
        let i = new Promise((e) => {
          f = !0;
          try {
            u = r.create({
              token: t,
              ...(n ? { receivedRedirectUri: n } : {}),
              noLoadingState: !0,
              onLoad: e,
              onEvent: (e) => {
                if (e === `OPEN` && d == null && p) {
                  let e = p;
                  ((p = void 0), e());
                }
              },
              onSuccess: (e) => {
                g({
                  type: `completed`,
                  ...(typeof e == `string` && e.length > 0
                    ? { publicToken: e }
                    : {}),
                });
              },
              onExit: (e, t) => {
                g({
                  type: `exited`,
                  status: typeof t.status == `string` ? t.status : void 0,
                  error:
                    e == null
                      ? void 0
                      : {
                          code:
                            typeof e.error_code == `string`
                              ? e.error_code
                              : void 0,
                          message:
                            typeof e.error_message == `string`
                              ? e.error_message
                              : void 0,
                        },
                });
              },
            });
          } catch {
            g({ type: `failed`, reason: `initialization` });
          } finally {
            ((f = !1), d != null && h(d));
          }
        });
        if (d == null) {
          if (a && !(await a())) {
            _();
            return;
          }
          d ?? (await i, d == null && o && !(await o()) && _());
        }
      })().then(
        () => {
          if (d == null) {
            (window.clearTimeout(m),
              i !== r && i?.removeEventListener(`abort`, _));
            try {
              u?.open();
            } catch {
              g({ type: `failed`, reason: `open` });
            }
          }
        },
        () => g({ type: `failed`, reason: `initialization` }),
      ));
  });
}
var k;
function A() {
  return (A = e(() => {
    k = 3e4;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    (a(),
      (j = n({
        onboardingPrompt: {
          id: `mattress.prompts.ledger_onboarding.prompt`,
          defaultMessage: `What can I do with my newly connected accounts once they finish syncing?`,
          description: `Starter prompt automatically submitted as the user's first ChatGPT Personal Finance chat message after they successfully link bank, card, loan, or investment accounts. The user is asking what ChatGPT can help them do while their newly connected financial account data finishes synchronizing. Keep this a reassuring, conversational question and do not imply that synchronization has already finished.`,
        },
        connectionError: {
          id: `mattress.ledger.account_connection.error.toast`,
          defaultMessage: `Something went wrong with setting up the connection`,
          description: `Warning toast shown to an end user in ChatGPT Personal Finance when ChatGPT cannot start the Ledger OAuth request, launch Plaid Link, or confirm the completed bank connection. Short sentence with no placeholders.`,
        },
        connectionSuccess: {
          id: `personalFinance.accounts.connectionSuccess`,
          defaultMessage: `Your financial account is now connected`,
          description: `Success toast shown after Plaid and ChatGPT confirm that a financial account was successfully connected or repaired in ChatGPT Personal Finance`,
        },
      })));
  }))();
}
async function N(e, { accountId: n, signal: r, onConversationStarted: i }) {
  let a = e.get(t).formatMessage(j.onboardingPrompt),
    o = await T(e, {
      accountId: n,
      forceOnboarding: !0,
      prompt: a,
      requireServerConversation: !0,
      signal: r,
      userCompletionMessages: re({
        prompt: a,
        systemHints: [f],
        messageMetadata: {
          starter_prompt_id: `finance-onboarding-connect-ledger`,
          suggestion_type: `starter`,
        },
      }),
    });
  if (!r.aborted) {
    if (o == null) throw Error(`Finance onboarding conversation did not start`);
    i?.(o);
  }
}
function P() {
  return (P = e(() => {
    (x(), v(), M(), h(), E());
  }))();
}
function F() {
  return (F = e(() => {}))();
}
async function I(
  e,
  {
    accountId: t,
    linkId: n,
    onConversationStarted: r,
    receivedRedirectUri: i,
    returnTo: a = p,
    signal: o,
    startOnboarding: s = !1,
  },
) {
  if (Z != null && !Z.signal.aborted)
    throw Error(`A financial account connection is already in progress`);
  if (o?.aborted) return !1;
  let c = new AbortController();
  Z = c;
  let l = () => c.abort();
  o?.addEventListener(`abort`, l, { once: !0 });
  try {
    let o = i == null ? null : H(t);
    if (
      i != null &&
      (o == null || !new URL(i).searchParams.get(`oauth_state_id`))
    )
      throw Error(`The financial account connection could not be resumed`);
    let l =
      o == null
        ? await e
            .get(S)
            .startOAuthFlow(
              { link_id: n, native_android: !1, native_ios: !1 },
              c.signal,
            )
        : { oauth_state_id: o.oauthStateId, token: o.linkToken };
    if (c.signal.aborted) return !1;
    if (typeof l.token != `string` || l.token.length === 0)
      throw Error(`The financial account connection did not provide a token`);
    let u = l.token;
    i ??
      V({
        accountId: t,
        createdAt: Date.now(),
        linkToken: u,
        oauthStateId: l.oauth_state_id,
        returnTo: a,
        startOnboarding: s,
      });
    let d = await z(c.signal);
    if (d == null) return !1;
    let f = await B(d, {
      linkToken: u,
      receivedRedirectUri: i,
      signal: c.signal,
    });
    if (
      f.type !== `completed` ||
      c.signal.aborted ||
      (await e
        .get(S)
        .markOAuthFlowInitializing(l.oauth_state_id)
        .catch(() => void 0),
      c.signal.aborted)
    )
      return !1;
    f.publicToken != null &&
      e
        .get(S)
        .submitPlaidPublicToken({ link_token: u, public_token: f.publicToken })
        .catch(() => void 0);
    let p = await _e(e, t, l.oauth_state_id, c.signal);
    if (p && !c.signal.aborted && (o?.startOnboarding ?? s)) {
      let n = H(t);
      (n != null &&
        window.sessionStorage.setItem(
          K,
          JSON.stringify({ ...n, startOnboarding: !1 }),
        ),
        await N(e, {
          accountId: t,
          onConversationStarted: r,
          signal: c.signal,
        }));
    }
    return p;
  } finally {
    (c.abort(),
      o?.removeEventListener(`abort`, l),
      Z === c && ((Z = null), U(t)));
  }
}
async function L(
  e,
  {
    accountId: t,
    linkToken: n,
    oauthStateId: r,
    returnTo: i = p,
    signal: a,
    startOnboarding: o = !1,
  },
) {
  if (Z != null && !Z.signal.aborted)
    return { type: `exited`, plaidErrorCode: `flow_already_in_progress` };
  if (a?.aborted) return { type: `exited`, plaidErrorCode: `launch_cancelled` };
  let s = new AbortController();
  Z = s;
  let c = () => s.abort();
  (a?.addEventListener(`abort`, c, { once: !0 }),
    V({
      accountId: t,
      createdAt: Date.now(),
      linkToken: n,
      oauthStateId: r,
      returnTo: i,
      startOnboarding: o,
    }));
  try {
    let r = await z(s.signal);
    if (r == null)
      return { type: `exited`, plaidErrorCode: `launch_cancelled` };
    let i = await B(r, { linkToken: n, signal: s.signal });
    return i.type === `completed`
      ? (e.queryClient.invalidateQueries({ queryKey: [`personal-finance`, t] }),
        { publicToken: i.publicToken, type: `completed` })
      : { type: `exited`, plaidExitStatus: `exited` };
  } finally {
    (s.abort(),
      a?.removeEventListener(`abort`, c),
      Z === s && ((Z = null), U(t)));
  }
}
function R(e) {
  return H(e)?.returnTo ?? `/finances`;
}
async function z(e) {
  return e.aborted
    ? null
    : ee(he(), e).catch((t) => {
        if (e.aborted) return null;
        throw t;
      });
}
async function he() {
  let e = window;
  if (e.Plaid != null) return e.Plaid;
  let t = Q ?? ge(e);
  Q = t;
  try {
    return await t;
  } catch (e) {
    throw (Q === t && (Q = null), e);
  }
}
function ge(e) {
  return new Promise((t, n) => {
    let r = document.querySelector(G),
      i = r ?? document.createElement(`script`),
      a = window.setTimeout(() => {
        c(Error(`The financial account connection took too long to load`));
      }, J),
      o = () => {
        if (e.Plaid == null) {
          c(Error(`The financial account provider could not be loaded`));
          return;
        }
        c(null, e.Plaid);
      },
      s = () => {
        c(Error(`The financial account provider could not be loaded`));
      },
      c = (r, c) => {
        (window.clearTimeout(a),
          i.removeEventListener(`load`, o),
          i.removeEventListener(`error`, s),
          r == null ? c != null && t(c) : (e.Plaid ?? i.remove(), n(r)));
      };
    if (
      (i.addEventListener(`load`, o, { once: !0 }),
      i.addEventListener(`error`, s, { once: !0 }),
      r == null)
    ) {
      ((i.async = !0),
        (i.dataset.codexPlaidLink = `true`),
        (i.referrerPolicy = `no-referrer`),
        (i.src = W));
      let e = document.querySelector(`script[nonce]`)?.nonce;
      (e != null && e.length > 0 && (i.nonce = e),
        document.head.appendChild(i));
    }
  });
}
async function B(e, { linkToken: t, receivedRedirectUri: n, signal: r }) {
  let i = document.activeElement;
  for (; i?.shadowRoot?.activeElement != null; ) i = i.shadowRoot.activeElement;
  let a = (e) => D(e);
  window.addEventListener(`message`, a, !0);
  let o = await me(e, {
    linkToken: t,
    receivedRedirectUri: n,
    signal: r,
    onDispose: () => {
      (window.removeEventListener(`message`, a, !0),
        !r.aborted &&
          i instanceof HTMLElement &&
          i.isConnected &&
          i.focus({ preventScroll: !0 }));
    },
  });
  if (o.type === `failed`)
    throw Error(
      o.reason === `timeout`
        ? `The financial account connection took too long to open`
        : `The financial account connection could not open`,
    );
  if (o.type === `exited` && o.error != null)
    throw Error(`The financial account connection failed`);
  return o;
}
async function _e(e, t, n, r) {
  let i = Date.now() + q;
  for (; !r.aborted && Date.now() < i; ) {
    try {
      let i = await e.get(S).getOAuthState(n, r);
      if (i.finished || i.connected_accounts > 0)
        return (
          e.query.invalidate(le, t),
          await e.queryClient.invalidateQueries({
            queryKey: [`personal-finance`, t],
          }),
          !0
        );
      if (i.status === `error` || i.status === `disconnected`)
        throw Error(`The financial account connection was declined`);
    } catch (e) {
      if (
        r.aborted ||
        (e instanceof Error &&
          e.message === `The financial account connection was declined`)
      )
        throw e;
    }
    await ve(r);
  }
  return !1;
}
function ve(e) {
  return new Promise((t) => {
    let n = () => {
        (window.clearTimeout(r), e.removeEventListener(`abort`, n), t());
      },
      r = window.setTimeout(n, Y);
    (e.addEventListener(`abort`, n, { once: !0 }), e.aborted && n());
  });
}
function V(e) {
  try {
    window.sessionStorage.setItem(K, JSON.stringify(e));
  } catch {}
}
function H(e) {
  try {
    let t = window.sessionStorage.getItem(K);
    if (t == null) return null;
    let n = X.safeParse(JSON.parse(t));
    return !n.success ||
      n.data.accountId !== e ||
      Date.now() - n.data.createdAt > q
      ? (U(e), null)
      : n.data;
  } catch {
    return (U(e), null);
  }
}
function U(e) {
  try {
    let t = window.sessionStorage.getItem(K);
    if (t == null) return;
    let n = X.safeParse(JSON.parse(t));
    (!n.success || n.data.accountId === e) &&
      window.sessionStorage.removeItem(K);
  } catch {}
}
var W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (A(),
      _(),
      g(),
      o(),
      de(),
      ne(),
      h(),
      O(),
      P(),
      (W = `https://cdn.plaid.com/link/v2/stable/link-initialize.js`),
      (G = `script[data-codex-plaid-link]`),
      (K = `codex:finance:pending-plaid-link`),
      (q = 18e5),
      (J = 3e4),
      (Y = 2e3),
      (X = s({
        accountId: r().min(1),
        createdAt: i(),
        linkToken: r().min(1),
        oauthStateId: r().min(1),
        returnTo: u.shape.redirectAfter.unwrap(),
        startOnboarding: c().optional(),
      })),
      (Z = null),
      (Q = null));
  }))();
}
export {
  F as a,
  j as c,
  O as d,
  E as f,
  L as i,
  M as l,
  $ as n,
  P as o,
  T as p,
  I as r,
  N as s,
  R as t,
  D as u,
};
//# sourceMappingURL=plaid-link-172809e4c5d5.js.map
