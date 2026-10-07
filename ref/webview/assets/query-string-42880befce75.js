import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { a as t } from "./helpers-acb0f45721c0.js";
import { t as n } from "./gracefulDecodeURIComponent-c5c02606df15.js";
function r(e, t) {
  return Object.keys(t).reduce(function (n, r) {
    if (r.startsWith(e)) {
      var i = r.substr(e.length);
      n[i] = t[r];
    }
    return n;
  }, {});
}
function i(e, i) {
  var a = document.createElement(`a`);
  a.href = i;
  var o = a.search
      .slice(1)
      .split(`&`)
      .reduce(function (e, t) {
        var r = t.split(`=`),
          i = r[0],
          a = r[1];
        return ((e[i] = n(a)), e);
      }, {}),
    s = [],
    c = o.ajs_uid,
    l = o.ajs_event,
    u = o.ajs_aid,
    d = t(e.options.useQueryString) ? e.options.useQueryString : {},
    f = d.aid,
    p = f === void 0 ? /.+/ : f,
    m = d.uid,
    h = m === void 0 ? /.+/ : m;
  if (u) {
    var g = Array.isArray(o.ajs_aid) ? o.ajs_aid[0] : o.ajs_aid;
    p.test(g) && e.setAnonymousId(g);
  }
  if (c) {
    var _ = Array.isArray(o.ajs_uid) ? o.ajs_uid[0] : o.ajs_uid;
    if (h.test(_)) {
      var v = r(`ajs_trait_`, o);
      s.push(e.identify(_, v));
    }
  }
  if (l) {
    var y = Array.isArray(o.ajs_event) ? o.ajs_event[0] : o.ajs_event,
      b = r(`ajs_prop_`, o);
    s.push(e.track(y, b));
  }
  return Promise.all(s);
}
function a() {
  return (a = e(() => {}))();
}
a();
export { i as queryString };
//# sourceMappingURL=query-string-42880befce75.js.map
