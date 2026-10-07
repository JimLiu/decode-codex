import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { r as t } from "./callback-d3e2038dfd64.js";
function n(e) {
  var t = e;
  return !!(
    t.ctrlKey ||
    t.shiftKey ||
    t.metaKey ||
    (t.button && t.button == 1)
  );
}
function r(e, t) {
  return !!(e.target === `_blank` && t);
}
function i(e, i, a, o) {
  var s = this,
    c = [];
  return e
    ? ((c = e instanceof Element ? [e] : `toArray` in e ? e.toArray() : e),
      c.forEach(function (e) {
        e.addEventListener(
          `click`,
          function (c) {
            var l = i instanceof Function ? i(e) : i,
              u = a instanceof Function ? a(e) : a,
              d =
                e.getAttribute(`href`) ||
                e.getAttributeNS(`http://www.w3.org/1999/xlink`, `href`) ||
                e.getAttribute(`xlink:href`) ||
                e.getElementsByTagName(`a`)[0]?.getAttribute(`href`),
              f = t(s.track(l, u, o ?? {}), s.settings.timeout ?? 500);
            !r(e, d) &&
              !n(c) &&
              d &&
              (c.preventDefault ? c.preventDefault() : (c.returnValue = !1),
              f
                .catch(console.error)
                .then(function () {
                  window.location.href = d;
                })
                .catch(console.error));
          },
          !1,
        );
      }),
      this)
    : this;
}
function a(e, n, r, i) {
  var a = this;
  return e
    ? (e instanceof HTMLFormElement && (e = [e]),
      e.forEach(function (e) {
        if (!(e instanceof Element))
          throw TypeError(`Must pass HTMLElement to trackForm/trackSubmit.`);
        var o = function (o) {
            o.preventDefault ? o.preventDefault() : (o.returnValue = !1);
            var s = n instanceof Function ? n(e) : n,
              c = r instanceof Function ? r(e) : r;
            t(a.track(s, c, i ?? {}), a.settings.timeout ?? 500)
              .catch(console.error)
              .then(function () {
                e.submit();
              })
              .catch(console.error);
          },
          s = window.jQuery || window.Zepto;
        s ? s(e).submit(o) : e.addEventListener(`submit`, o, !1);
      }),
      this)
    : this;
}
function o() {
  return (o = e(() => {}))();
}
o();
export { a as form, i as link };
//# sourceMappingURL=auto-track-c4c9b822fca3.js.map
