import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { dun as t } from "./app-shared-122c56612a72.js";
import { IMn as n } from "./app-initial-69cd8dbddec5.js";
var r = e((e, t) => {
    t.exports = n()({
      "&": `&amp;`,
      "<": `&lt;`,
      ">": `&gt;`,
      '"': `&quot;`,
      "'": `&#39;`,
    });
  }),
  i = e((e, n) => {
    var i = r(),
      a = t(),
      o = /[&<>"']/g,
      s = RegExp(o.source);
    function c(e) {
      return ((e = a(e)), e && s.test(e) ? e.replace(o, i) : e);
    }
    n.exports = c;
  });
export { i as t };
//# sourceMappingURL=escape-dd93ffb4780a.js.map
