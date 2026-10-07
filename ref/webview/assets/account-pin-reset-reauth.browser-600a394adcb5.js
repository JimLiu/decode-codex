import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GAt as t,
  Hdn as n,
  KAt as r,
  Ldn as i,
  Pkt as a,
  Rdn as o,
  cNt as s,
  qdn as c,
  sNt as l,
  udn as u,
  zkt as d,
} from "./app-shared-122c56612a72.js";
import { n as f, t as p } from "./session-e9f705bab8a2.js";
import { t as m } from "./return-url-fc251a8ad74f.js";
import {
  n as h,
  r as g,
  t as _,
} from "./account-pin-reset-reauth-state-1be23e019f3f.js";
async function v({ accountId: e, userId: t, challenge: n, isCurrent: r }) {
  let i = null;
  try {
    if ((window.sessionStorage.removeItem(h), !e || !t || !n)) return !1;
    let a = await d();
    if (a?.userId !== t || a.accountId !== e || (r != null && !r())) return !1;
    let o = crypto.randomUUID(),
      s = Date.now(),
      c = m();
    (c.searchParams.set(`view`, `account-pin`), c.searchParams.set(g, o));
    let u = await f(c.toString(), {
      ...l().auth.reauthenticationParams,
      force_challenge: `true`,
    });
    if (!u.ok || (r != null && !r())) return !1;
    let p = JSON.stringify({
      accountId: e,
      userId: t,
      challenge: n,
      state: o,
      requestedAtMs: s,
    });
    return (
      window.sessionStorage.setItem(h, p),
      (i = p),
      window.location.assign(u.url),
      !0
    );
  } catch {
    try {
      i != null &&
        window.sessionStorage.getItem(
          `codex.browser.pendingAccountPinReset`,
        ) === i &&
        window.sessionStorage.removeItem(h);
    } catch {}
    return !1;
  }
}
async function y({ accountId: e, userId: t, state: n }) {
  try {
    let i = window.sessionStorage.getItem(h);
    if (i == null) return null;
    window.sessionStorage.removeItem(h);
    let a = b.parse(JSON.parse(i)),
      o = Date.now() - a.requestedAtMs;
    if (a.state !== n || a.userId !== t || a.accountId !== e || o < 0 || o > S)
      return null;
    let s = await d();
    return s?.userId !== t || s.accountId !== e
      ? null
      : (x.parse(r(s.accessToken)), a.challenge);
  } catch {
    return null;
  }
}
var b, x, S;
function C() {
  return (C = e(() => {
    (t(),
      u(),
      a(),
      s(),
      p(),
      _(),
      (b = o({
        userId: n().min(1),
        accountId: n().min(1),
        challenge: n().min(1),
        state: c(),
        requestedAtMs: i().int().nonnegative(),
      })),
      (x = o({ pwd_auth_time: i() })),
      (S = 6e5));
  }))();
}
C();
export { v as beginAccountPinResetReauth, y as consumeAccountPinResetReauth };
//# sourceMappingURL=account-pin-reset-reauth.browser-600a394adcb5.js.map
