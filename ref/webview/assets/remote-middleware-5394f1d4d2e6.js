import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Qon as t, Yon as n, tsn as r } from "./app-shared-122c56612a72.js";
import { a as i, m as a, n as o, o as s } from "./load-script-d64a1e7ce422.js";
function c(e, r, s) {
  return n(this, void 0, void 0, function () {
    var c,
      l,
      u,
      d,
      f,
      p = this;
    return t(this, function (m) {
      switch (m.label) {
        case 0:
          return a()
            ? [2, []]
            : ((c = i()),
              (l = r.enabledMiddleware ?? {}),
              (u = Object.entries(l)
                .filter(function (e) {
                  return (e[0], e[1]);
                })
                .map(function (e) {
                  return e[0];
                })),
              (d = u.map(function (r) {
                return n(p, void 0, void 0, function () {
                  var n, i, a, l;
                  return t(this, function (t) {
                    switch (t.label) {
                      case 0:
                        ((n = r.replace(`@segment/`, ``)),
                          (i = n),
                          s && (i = btoa(n).replace(/=/g, ``)),
                          (a = `${c}/middleware/${i}/latest/${i}.js.gz`),
                          (t.label = 1));
                      case 1:
                        return (t.trys.push([1, 3, , 4]), [4, o(a)]);
                      case 2:
                        return (t.sent(), [2, window[`${n}Middleware`]]);
                      case 3:
                        return (
                          (l = t.sent()),
                          e.log(`error`, l),
                          e.stats.increment(`failed_remote_middleware`),
                          [3, 4]
                        );
                      case 4:
                        return [2];
                    }
                  });
                });
              })),
              [4, Promise.all(d)]);
        case 1:
          return ((f = m.sent()), (f = f.filter(Boolean)), [2, f]);
      }
    });
  });
}
function l() {
  return (l = e(() => {
    (r(), s());
  }))();
}
l();
export { c as remoteMiddlewares };
//# sourceMappingURL=remote-middleware-5394f1d4d2e6.js.map
