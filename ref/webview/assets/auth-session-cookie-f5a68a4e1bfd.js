import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { VAt as t } from "./app-shared-122c56612a72.js";
function n(e) {
  let t = window.location.hostname,
    n = r(t),
    i = o.find((e) => t === e),
    s = i == null ? n : `.${i}`,
    c = {
      path: `/`,
      sameSite: `lax`,
      secure: window.location.protocol === `https:`,
    };
  ((0, a.deleteCookie)(`oai-asli`, c),
    s != null && (0, a.deleteCookie)(`oai-asli`, { ...c, domain: s }),
    (0, a.setCookie)(`oai-asli`, e, {
      ...c,
      ...(n == null ? {} : { domain: n }),
    }));
}
function r(e) {
  if (e === `m.chatgpt.com`) return `.chatgpt.com`;
  if (e === `m.chatgpt-staging.com` || i(e)) return `.chatgpt-staging.com`;
}
function i(e) {
  let t = /^lw-pr-([1-9]\d*)\.chatgpt-staging\.com$/.exec(e)?.[1];
  return t !== void 0 && Number.isSafeInteger(Number(t));
}
var a, o;
function s() {
  return (s = e(() => {
    ((a = t()), (o = [`chatgpt.com`, `chatgpt-staging.com`]));
  }))();
}
export { n, s as t };
//# sourceMappingURL=auth-session-cookie-f5a68a4e1bfd.js.map
