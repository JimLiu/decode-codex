import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Sjt as t, gjt as n, vjt as r } from "./app-shared-122c56612a72.js";
import {
  DTt as i,
  dTt as a,
  kTt as o,
  lTt as s,
} from "./app-initial-69cd8dbddec5.js";
function c(e) {
  try {
    let t = e.getStorage()?.getItem(m);
    if (t == null) return null;
    let n = JSON.parse(t);
    return typeof n.checkoutSessionId != `string` ||
      (n.quantity !== null && typeof n.quantity != `number`) ||
      (n.task &&
        ![
          n.task.accountId,
          n.task.conversationId,
          n.task.messageId,
          n.task.returnPath,
        ].every((e) => typeof e == `string` && e.length > 0)) ||
      (n.task && !e.isSafeReturnPath(n.task.returnPath)) ||
      (n.returnPath != null &&
        (typeof n.returnPath != `string` || !e.isSafeReturnPath(n.returnPath)))
      ? null
      : n;
  } catch {
    return null;
  }
}
function l(e, t) {
  let n = c(e);
  return n?.checkoutSessionId !== t || n.task == null
    ? null
    : (u(e, { ...n, confirmed: !0 }), n.task);
}
function u(e, t) {
  e.onChange?.(t);
  try {
    e.getStorage()?.setItem(m, JSON.stringify(t));
  } catch {}
}
function d(e, t) {
  try {
    let n = e.getStorage()?.getItem(m);
    if (n == null) return null;
    let r = JSON.parse(n);
    if (r.checkoutSessionId !== t) return (p(e), null);
    if (!r.task || !r.confirmed) p(e);
    else {
      let t = c(e);
      t && u(e, { ...t, toastConsumed: !0 });
    }
    return r.toastConsumed
      ? null
      : typeof r.quantity == `number` &&
          Number.isFinite(r.quantity) &&
          r.quantity > 0
        ? r.quantity
        : null;
  } catch {
    return null;
  }
}
function f(e, { previousCheckoutSessionId: t, checkoutSessionId: n }) {
  try {
    let r = e.getStorage()?.getItem(m);
    if (r == null || t === n || JSON.parse(r).checkoutSessionId !== t) return;
    let i = c(e);
    i && u(e, { ...i, checkoutSessionId: n });
  } catch {}
}
function p(e) {
  e.onChange?.(null);
  try {
    e.getStorage()?.removeItem(m);
  } catch {}
}
var m;
function h() {
  return (h = e(() => {
    m = `oai/apps/modalCreditCheckoutSuccessContext`;
  }))();
}
function g(e, t) {
  let n = c(T);
  n?.checkoutSessionId === e && u(T, { ...n, task: t });
}
function _(e) {
  (l(T, e), d(T, e));
}
function v() {
  let e = c(T);
  return e?.confirmed === !0 ? e : null;
}
function y(e) {
  let t = v()?.task;
  t?.accountId === e.accountId &&
    t.conversationId === e.conversationId &&
    t.messageId === e.messageId &&
    p(T);
}
function b(e, r) {
  c(T)?.checkoutSessionId !== e &&
    u(T, {
      checkoutSessionId: e,
      quantity: null,
      returnPath: i(
        r.get(`return_to`),
        r.get(`audience`) === `workspace`
          ? `/admin/billing`
          : `/settings/usage`,
      ),
    });
  try {
    let i = `oai/apps/codexEmbeddedCheckoutSource/${e}`;
    window.sessionStorage.getItem(i) ?? t(e, n(r), r.get(`checkout_from`));
  } catch {}
}
function x(e, t) {
  let n = c(T);
  n?.checkoutSessionId === e && u(T, { ...n, quantity: t });
}
function S(e, t) {
  f(T, { previousCheckoutSessionId: e, checkoutSessionId: t });
  try {
    let n = `oai/apps/codexEmbeddedCheckoutSource/${e}`,
      r = `oai/apps/codexEmbeddedCheckoutSource/${t}`;
    if (window.sessionStorage.getItem(r) == null)
      for (let e of [``, `/checkout_from`]) {
        let t = window.sessionStorage.getItem(`${n}${e}`);
        t != null && window.sessionStorage.setItem(`${r}${e}`, t);
      }
  } catch {}
}
function C(e, t, n, r) {
  let a = t.get(`source`),
    o = t.get(`checkout_from`);
  try {
    let t = `oai/apps/codexEmbeddedCheckoutSource/${e}`;
    ((a = window.sessionStorage.getItem(t) ?? a),
      (o = window.sessionStorage.getItem(`${t}/checkout_from`) ?? o));
  } catch {}
  let l = s({ audience: n, checkoutFrom: o, setupFailed: r, source: a });
  if (l === `desktop_handoff`) return `/codex/open-app?target=launch`;
  let u = l === `workspace_billing` ? `/admin/billing` : `/settings/usage`,
    d = c(T);
  return r
    ? u
    : i(d?.checkoutSessionId === e ? d.returnPath : t.get(`return_to`), u);
}
function w(e) {
  window.location.replace(e);
}
var T;
function E() {
  return (E = e(() => {
    (a(),
      r(),
      h(),
      (T = { getStorage: () => window.sessionStorage, isSafeReturnPath: o }));
  }))();
}
export {
  v as a,
  g as c,
  E as i,
  w as l,
  _ as n,
  x as o,
  C as r,
  b as s,
  y as t,
  S as u,
};
//# sourceMappingURL=receipt-9e710275efeb.js.map
