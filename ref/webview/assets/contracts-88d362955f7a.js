import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { GV as t, YV as n, tH as r } from "./app-shared-122c56612a72.js";
import { brn as i, yrn as a } from "./app-initial-69cd8dbddec5.js";
function o(
  e,
  n,
  { hostId: a, signal: o, appConnectOptions: s, suppressSuccessToast: c },
) {
  return new Promise((l) => {
    let u = null,
      d = !1,
      f = (e) => {
        d || ((d = !0), o.removeEventListener(`abort`, p), l(e));
      },
      p = () => {
        let n = e.get(r);
        (u != null &&
          n.kind !== `closed` &&
          n.requestId === u &&
          e.set(r, t(n)),
          f(`cancelled`));
      };
    if ((o.addEventListener(`abort`, p, { once: !0 }), o.aborted)) {
      p();
      return;
    }
    if (
      !i(e, n, {
        hostId: a,
        appConnectOptions: s,
        suppressSuccessToast: c,
        onSuccess: () => f(`installed`),
        onCancel: () => f(`cancelled`),
        onError: () => f(`failed`),
      })
    ) {
      f(`failed`);
      return;
    }
    let m = e.get(r);
    u = m.kind === `closed` ? null : (m.requestId ?? null);
  });
}
function s() {
  return (s = e(() => {
    (n(), a());
  }))();
}
var c;
function l() {
  return (l = e(() => {
    c = `connector_openai_write_like_me`;
  }))();
}
export { o as i, l as n, s as r, c as t };
//# sourceMappingURL=contracts-88d362955f7a.js.map
