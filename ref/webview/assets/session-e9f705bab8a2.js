import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cNt as t, sNt as n } from "./app-shared-122c56612a72.js";
import { ID as r, LD as i } from "./app-initial-69cd8dbddec5.js";
import { t as a } from "./logout-engine-7248d00ed7c0.js";
function o(e, t, r, a = `login`, o) {
  let { provider: s } = n().auth;
  return i(
    `signin/${s}`,
    e,
    a === `login`
      ? { prompt: `login`, screen_hint: `login_or_signup`, ...t }
      : t,
    r,
    o,
  );
}
function s() {
  return (s = e(() => {
    (t(), r(), a());
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=session-e9f705bab8a2.js.map
