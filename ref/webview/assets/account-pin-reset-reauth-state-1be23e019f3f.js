import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  if (e.get(`account_pin_reset_reauth_state`) !== t) return e;
  let n = new URLSearchParams(e);
  return (n.delete(r), n);
}
var n, r;
function i() {
  return (i = e(() => {
    ((n = `codex.browser.pendingAccountPinReset`),
      (r = `account_pin_reset_reauth_state`));
  }))();
}
export { t as i, n, r, i as t };
//# sourceMappingURL=account-pin-reset-reauth-state-1be23e019f3f.js.map
