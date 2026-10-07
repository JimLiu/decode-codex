import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t() {
  return (t = e(() => {
    (function () {
      let e = document.createElement(`link`).relList;
      if (e && e.supports && e.supports(`modulepreload`)) return;
      for (let e of document.querySelectorAll(`link[rel="modulepreload"]`))
        n(e);
      new MutationObserver((e) => {
        for (let t of e)
          if (t.type === `childList`)
            for (let e of t.addedNodes)
              e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
      }).observe(document, { childList: !0, subtree: !0 });
      function t(e) {
        let t = {};
        return (
          e.integrity && (t.integrity = e.integrity),
          e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
          (t.credentials =
            e.crossOrigin === `use-credentials`
              ? `include`
              : e.crossOrigin === `anonymous`
                ? `omit`
                : `same-origin`),
          t
        );
      }
      function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n);
      }
    })();
  }))();
}
function n() {
  return (n = e(() => {
    (typeof AbortSignal.any != `function` &&
      Object.defineProperty(AbortSignal, "any", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: function (e) {
          let t = new AbortController(),
            n = (e) => {
              t.abort(e.target.reason);
            };
          for (let r of e) {
            if (r.aborted) {
              t.abort(r.reason);
              break;
            }
            r.addEventListener(`abort`, n, { signal: t.signal });
          }
          return t.signal;
        },
      }),
      typeof AbortSignal.timeout != `function` &&
        Object.defineProperty(AbortSignal, "timeout", {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          value: function (e) {
            let t = new AbortController();
            return (
              globalThis.setTimeout(
                () =>
                  t.abort(
                    new DOMException(
                      `The operation timed out.`,
                      `TimeoutError`,
                    ),
                  ),
                e,
              ),
              t.signal
            );
          },
        }));
  }))();
}
export { t as n, n as t };
//# sourceMappingURL=index.client-17f4cd7252fb.js.map
