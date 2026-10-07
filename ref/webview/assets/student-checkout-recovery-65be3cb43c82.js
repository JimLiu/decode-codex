import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return typeof e == `string` && e.trim().length > 0;
}
function n(e) {
  return `${f}/${e}`;
}
function r(e) {
  if (typeof window > `u`) return !1;
  try {
    return (window.sessionStorage.removeItem(e), !0);
  } catch {
    return !1;
  }
}
function i(e) {
  if (typeof window > `u`) return null;
  try {
    let t = window.sessionStorage.getItem(e);
    if (t == null) return null;
    try {
      return JSON.parse(t);
    } catch {
      return (r(e), null);
    }
  } catch {
    return null;
  }
}
function a(e, t = !1) {
  try {
    let n = new URL(e, window.location.origin),
      r = n.searchParams.getAll(`campaign`),
      i = n.searchParams.getAll(m),
      a = n.searchParams.getAll(h),
      o = a[0];
    if (
      n.origin !== window.location.origin ||
      n.pathname !== `/students/claim` ||
      n.hash !== `` ||
      r.length !== 1 ||
      r[0] !== d ||
      i.length > 1 ||
      a.length > 1 ||
      (o != null && o !== g)
    )
      return null;
    for (let e of n.searchParams.keys())
      if (e !== `campaign` && e !== m && e !== h) return null;
    let s = new URLSearchParams({ campaign: d }),
      c = i[0];
    if ((o != null && s.set(h, o), c != null)) {
      if (!t || (c !== `on` && c !== `off`)) return null;
      s.set(m, c);
    }
    return `/students/claim?${s.toString()}`;
  } catch {
    return null;
  }
}
function o(e, o = !1) {
  if (typeof window > `u` || !t(e)) return null;
  let s = n(e),
    c = i(s);
  if (
    typeof c != `object` ||
    !c ||
    !(`campaign` in c) ||
    !(`checkoutSessionId` in c) ||
    !(`accountId` in c) ||
    !(`accountUserId` in c) ||
    !(`returnPath` in c) ||
    c.campaign !== d ||
    c.checkoutSessionId !== e ||
    typeof c.accountId != `string` ||
    !t(c.accountId) ||
    typeof c.accountUserId != `string` ||
    !t(c.accountUserId) ||
    typeof c.returnPath != `string`
  )
    return (r(s), null);
  let l = a(c.returnPath, o);
  return l == null
    ? (r(s), null)
    : { accountId: c.accountId, accountUserId: c.accountUserId, returnPath: l };
}
function s(e, t = !1) {
  return o(e, t) != null;
}
function c({
  checkoutSessionId: e,
  accountId: n,
  accountUserId: r,
  allowPreview: i = !1,
}) {
  if (!t(n) || !t(r)) return null;
  let a = o(e, i);
  return a == null || a.accountId !== n || a.accountUserId !== r
    ? null
    : { returnPath: a.returnPath };
}
function l({ accountId: e, accountUserId: n, status: r }) {
  if (
    typeof window > `u` ||
    !t(e) ||
    !t(n) ||
    (r !== `success` && r !== `failure`)
  )
    return !1;
  try {
    return (
      window.sessionStorage.setItem(
        p,
        JSON.stringify({
          accountId: e,
          accountUserId: n,
          status: r,
          createdAtMs: Date.now(),
        }),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function u({
  checkoutSessionId: e,
  accountId: t,
  accountUserId: n,
  status: r,
  allowPreview: i = !1,
}) {
  let a = c({
    checkoutSessionId: e,
    accountId: t,
    accountUserId: n,
    allowPreview: i,
  });
  if (a == null) return null;
  let o = new URL(a.returnPath, window.location.origin);
  return l({ accountId: t, accountUserId: n, status: r })
    ? (o.searchParams.set(_, r), `${o.pathname}${o.search}`)
    : null;
}
var d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((d = `students_2026`),
      (f = `oai/apps/students2026/checkoutRecovery.v1`),
      (p = `oai/apps/students2026/checkoutResult.v1`),
      (m = `students_2026_preview`),
      (h = `partner_id`),
      (g = `handshake`),
      (_ = `students_2026_checkout_result`));
  }))();
}
export { v as i, c as n, s as r, u as t };
//# sourceMappingURL=student-checkout-recovery-65be3cb43c82.js.map
