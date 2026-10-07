import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { fCn as t, uCn as n } from "./app-initial-69cd8dbddec5.js";
function r() {
  return new Promise((e) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        e();
      });
    });
  });
}
function i({
  container: e,
  matchId: t,
  includeShadowRoots: r,
  scrollBehavior: i = `smooth`,
  signal: a,
  timeoutMs: o = 1500,
}) {
  let s = () => n({ container: e, matchId: t, includeShadowRoots: r });
  if (a?.aborted) return Promise.resolve();
  let c = s();
  return c == null
    ? new Promise((e) => {
        let t = null,
          n = null;
        function r() {
          (t != null && (window.cancelAnimationFrame(t), (t = null)),
            n != null && (window.clearTimeout(n), (n = null)),
            a?.removeEventListener(`abort`, l));
        }
        function c(t) {
          (r(), t?.scrollIntoView({ block: `center`, behavior: i }), e());
        }
        function l() {
          c();
        }
        function u() {
          if (a?.aborted) {
            c();
            return;
          }
          let e = s();
          if (e != null) {
            c(e);
            return;
          }
          t = window.requestAnimationFrame(u);
        }
        (a?.addEventListener(`abort`, l, { once: !0 }),
          (n = window.setTimeout(() => {
            c();
          }, o)),
          (t = window.requestAnimationFrame(u)));
      })
    : (c.scrollIntoView({ block: `center`, behavior: i }), Promise.resolve());
}
function a() {
  return (a = e(() => {
    t();
  }))();
}
export { i as n, r, a as t };
//# sourceMappingURL=scroll-to-match-f4e09d76da2c.js.map
