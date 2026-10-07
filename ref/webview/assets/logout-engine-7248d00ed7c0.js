const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-request-25e54cf68cc6.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $dn as t,
  $un as n,
  Bkt as r,
  Hdn as i,
  Jkt as a,
  Ndn as o,
  Pdn as s,
  Pkt as c,
  Qun as l,
  Rdn as u,
  Sdn as d,
  VAt as f,
  cNt as p,
  kkt as m,
  qdn as h,
  sNt as ee,
  udn as g,
} from "./app-shared-122c56612a72.js";
import { r as te } from "./datadog-rum.browser-cfc6ec0948ab.js";
import {
  AD as _,
  ASn as v,
  DD as y,
  ID as ne,
  LD as b,
  OD as x,
  OE as re,
  SD as ie,
  TD as ae,
  XE as oe,
  YE as se,
  bD as S,
  fNn as C,
  jSn as w,
  kE as T,
  pNn as E,
  wD as ce,
  xD as D,
} from "./app-initial-69cd8dbddec5.js";
function O() {
  return {
    has_web_push_capabilities:
      typeof navigator < `u` &&
      `serviceWorker` in navigator &&
      typeof Notification < `u` &&
      typeof PushManager < `u`,
    web_push_notification_permission:
      typeof Notification > `u` ? `unsupported` : Notification.permission,
  };
}
async function k() {
  if ((j?.abort(), O().has_web_push_capabilities))
    try {
      let e = await (
        await navigator.serviceWorker.getRegistration(A)
      )?.pushManager.getSubscription();
      if (e == null) return;
      let t = e.toJSON().keys?.auth;
      (t != null &&
        (await l(
          async () => {
            let { Request: e } = await import(
              `./chatgpt-request-25e54cf68cc6.js`
            );
            return { Request: e };
          },
          __vite__mapDeps([0, 1, 2, 3]),
          import.meta.url,
        )
          .then(({ Request: e }) =>
            e.safeDelete(`/notifications/subscription/deregister`, {
              requestBody: { platform: `web`, token: t },
              signal: AbortSignal.timeout(5e3),
            }),
          )
          .catch(() => {})),
        await e.unsubscribe());
    } catch {}
}
var A, j;
function M() {
  return (M = e(() => {
    (n(), (A = `/service-worker/events.js`), (j = null));
  }))();
}
function le({ reason: e, source: t }) {
  let n = null;
  try {
    n = new URL(document.referrer);
  } catch {}
  let r = {
    capturedAt: new Date().toISOString(),
    correlationId: crypto.randomUUID(),
    originHost: `<redacted>`,
    originPath: F(new URL(window.location.href)),
    reason: e.slice(0, 96),
    referrerHost: n == null ? null : `<redacted>`,
    referrerPath: n == null ? null : F(n),
    source: t.slice(0, 128),
  };
  try {
    (0, I.setCookie)(`oai-logout-debug-context`, JSON.stringify(r), {
      maxAge: L,
      path: `/`,
      sameSite: `lax`,
    });
  } catch {}
  return (
    r.capturedAt,
    r.correlationId,
    r.originHost,
    r.originPath,
    r.reason,
    r.referrerHost,
    r.referrerPath,
    r.source,
    {
      logout_correlation_id: r.correlationId,
      logout_reason: r.reason,
      logout_source: r.source,
      logout_origin_host: r.originHost,
    }
  );
}
function ue() {
  try {
    let e = (0, I.getCookie)(`oai-logout-debug-context`);
    if (typeof e != `string`) return null;
    let t = R.safeParse(JSON.parse(e));
    if (!t.success) return null;
    let n = t.data,
      r = Date.now() - Date.parse(n.capturedAt);
    return r < 0 || r >= L * 1e3
      ? null
      : {
          logout_correlation_id: n.correlationId,
          logout_reason: n.reason,
          logout_source: n.source,
          logout_origin_host: n.originHost,
        };
  } catch {
    return null;
  }
}
function N() {
  try {
    let e = (0, I.getCookie)(`oai-logout-debug-context`);
    return typeof e == `string` ? e : null;
  } catch {
    return null;
  }
}
function P(e) {
  try {
    let t = (0, I.getCookie)(`oai-logout-debug-context`);
    if ((typeof t == `string` ? t : null) !== e) return;
    (0, I.deleteCookie)(`oai-logout-debug-context`, { path: `/` });
  } catch {}
}
function F(e) {
  return `/<redacted>${e.search ? `?<redacted>` : ``}${e.hash ? `#<redacted>` : ``}`;
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = f()),
      g(),
      te(),
      (L = 300),
      (R = u({
        capturedAt: t(),
        correlationId: h(),
        originHost: o(`<redacted>`),
        reason: o(`add_email_otp_verification`),
        source: o(`settings.add-email-otp-modal`),
      })));
  }))();
}
async function B(e, t, n, i, o, s) {
  let c = null;
  try {
    s == null
      ? window.location.pathname === m(`logout`).pathname && (c = ue())
      : (c = le(s));
  } catch {}
  let l = N(),
    u = () => {
      P(l);
    },
    d = x(t) ? (o ?? null) : null,
    f = (e = !1) => {
      if (!x(t)) return !0;
      let n = ce(d) != null;
      return (n || (e ? D(d) : ie(d)), n);
    },
    p = (e = !1) => !n?.aborted && f(e),
    h = async (e) =>
      i == null ? e : !p(!0) || !(await i(e.url)) ? { ok: !1 } : e;
  return p()
    ? (await k(),
      a(async () => {
        if (!p(!0)) return { ok: !1 };
        let i = t ?? window.location.origin,
          a = t == null ? V() : [],
          o = a.length > 0 ? await de() : null;
        if (!p(!0) || (d != null && !(await fe(d, n))) || !p(!0))
          return { ok: !1 };
        let s = await b(`signout`, i, void 0, n, x(t) ? () => f(!0) : void 0);
        if (!s.ok) return s;
        if (
          (d != null && H(d.storedSessionToken),
          !p(!0) ||
            (await Promise.all([
              v({ includePersisted: !0 }).catch(() => {}),
              C(),
              re(),
            ]),
            !p(!0)))
        )
          return { ok: !1 };
        if (t == null) {
          for (let e of a) {
            if (n?.aborted) return { ok: !1 };
            if (e.sessionToken === o) continue;
            if (!(await U(e, n))) return { ok: !1 };
            let t = await b(`signout`, i, void 0, n);
            if (!t.ok) return t;
            s = t;
          }
          window.localStorage.removeItem(q);
        }
        if (
          ((0, W.deleteCookie)(`_account_residency_region`),
          (0, W.deleteCookie)(`_account_routing_override`),
          (0, W.deleteCookie)(`_account_is_fedramp`),
          r(),
          await e(),
          !p(!0))
        )
          return { ok: !1 };
        se();
        let { federatedLogoutUrl: l } = ee().auth;
        if (l == null)
          return (x(t) && _(d, `ready`), p(!0) ? (u(), h(s)) : { ok: !1 });
        let m = new URL(l);
        m.searchParams.has(`returnTo`) ||
          m.searchParams.set(`returnTo`, window.location.origin);
        for (let [e, t] of Object.entries(c ?? {})) m.searchParams.set(e, t);
        return (
          x(t) && _(d, `awaiting_root`),
          p(!0) ? (u(), h({ ok: !0, url: m.toString() })) : { ok: !1 }
        );
      }))
    : { ok: !1 };
}
function V() {
  try {
    let e = window.localStorage.getItem(q);
    if (e == null) return [];
    let t = K.safeParse(JSON.parse(e));
    return t.success ? t.data : [];
  } catch {
    return [];
  }
}
function H(e) {
  let t = V(),
    n = t.filter((t) => t.sessionToken !== e);
  if (n.length !== t.length)
    try {
      window.localStorage.setItem(q, JSON.stringify(n));
    } catch {}
}
async function de() {
  try {
    let e = await fetch(J, {
      cache: `no-store`,
      credentials: `include`,
      headers: { [Z]: J, [Q]: J },
    });
    if (!e.ok) return null;
    let t = G.safeParse(await e.json());
    return t.success ? t.data.sessionToken : null;
  } catch {
    return null;
  }
}
async function U(e, t, n, r = e.sessionToken) {
  try {
    let n = await fetch(Y, {
      method: `POST`,
      credentials: `include`,
      signal: t,
      headers: {
        "Content-Type": `application/json`,
        [X]: e.sessionToken,
        [Z]: Y,
        [Q]: Y,
      },
      body: JSON.stringify({
        workspaceAccountId: e.workspaces?.[0]?.workspaceAccountId,
      }),
    });
    if (t?.aborted) return !1;
    if (n.ok) return !0;
  } catch {
    if (t?.aborted) return !1;
  }
  if (t?.aborted) return !1;
  if (n != null && !y(n)) return (D(n), !1);
  try {
    let e = V(),
      t = e.filter((e) => e.sessionToken !== r);
    t.length !== e.length && window.localStorage.setItem(q, JSON.stringify(t));
  } catch {
    window.localStorage.removeItem(q);
  } finally {
    n == null ? S() : D(n);
  }
  return !1;
}
async function fe(e, t) {
  return U(
    e.selectedWorkspaceAccountId == null
      ? { sessionToken: e.selectedSessionToken }
      : {
          sessionToken: e.selectedSessionToken,
          workspaces: [{ workspaceAccountId: e.selectedWorkspaceAccountId }],
        },
    t,
    e,
    e.storedSessionToken,
  );
}
async function pe(e, t, n) {
  if (e?.aborted) return;
  let r = V()[0] != null;
  if (!r && n == null) return;
  let i = () => (t == null || y(t) ? !1 : (D(t), !0)),
    o = null,
    s = async () => {
      let r = V()[0] ?? null;
      return (
        (o = r),
        r == null && e?.aborted
          ? (t != null && D(t), !1)
          : i() || (r != null && (!(await U(r, e, t)) || e?.aborted || i()))
            ? !1
            : ((await n?.()) ?? !0)
      );
    };
  if (!((r && t == null ? await s() : await a(s)) || e?.aborted))
    throw Error(
      o == null
        ? `Failed to resume the add-account logout handoff`
        : `Failed to resume the remaining saved account session`,
    );
}
var W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((W = f()),
      g(),
      c(),
      w(),
      M(),
      p(),
      E(),
      T(),
      ae(),
      ne(),
      z(),
      oe(),
      (G = s({ sessionToken: i().min(1) })),
      (K = d(
        s({
          sessionToken: i().min(1),
          workspaces: d(s({ workspaceAccountId: i().min(1) })).optional(),
        }),
      )),
      (q = `oai/apps/accountSwitchSessions`),
      (J = `/api/auth/session`),
      (Y = `/account-switch/switch`),
      (X = `OAI-Account-Switch-Session-Token`),
      (Z = `X-OpenAI-Target-Path`),
      (Q = `X-OpenAI-Target-Route`));
  }))();
}
export { M as a, k as i, pe as n, B as r, $ as t };
//# sourceMappingURL=logout-engine-7248d00ed7c0.js.map
