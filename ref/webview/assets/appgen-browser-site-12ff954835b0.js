import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { KO as t, YO as n } from "./app-initial-69cd8dbddec5.js";
function r(e, t) {
  let n = null;
  for (let r of e)
    if (r.type === `appgen-app`)
      for (let e of [r.url, ...(r.alternateUrls ?? [])]) {
        if (e == null) continue;
        let a = i(t, e);
        a != null &&
          a > (n?.specificity ?? -1) &&
          (n = { site: r, specificity: a });
      }
  return n?.site ?? null;
}
function i(e, n) {
  return t(e, n) ? new URL(n).pathname.replace(/\/+$/u, ``).length : null;
}
function a() {
  return (a = e(() => {
    n();
  }))();
}
export { a as n, r as t };
//# sourceMappingURL=appgen-browser-site-12ff954835b0.js.map
