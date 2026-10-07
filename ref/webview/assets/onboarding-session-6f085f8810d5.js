import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  f7t as i,
  v8t as a,
  vYt as o,
} from "./app-shared-122c56612a72.js";
function s() {
  return {
    step: `welcome`,
    flowId: crypto.randomUUID(),
    color: null,
    noticeAcknowledged: !1,
    connectorFailed: !1,
    connectorReturnHandled: !1,
    clientThreadId: a(),
    acceptedThreadId: null,
  };
}
function c(e, t, n) {
  let r = JSON.stringify([t, n]);
  e.set(l, r, (e) => (e.step === `creating` ? e : s()));
}
var l;
function u() {
  return (u = e(() => {
    (i(), o(), n(), (l = r(t, (e) => s())));
  }))();
}
export { u as i, s as n, l as r, c as t };
//# sourceMappingURL=onboarding-session-6f085f8810d5.js.map
