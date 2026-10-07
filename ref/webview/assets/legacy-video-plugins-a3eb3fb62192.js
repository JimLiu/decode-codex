const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index.umd-4af9c310b668.js",
      "./rolldown-runtime-2d059c5e81f4.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Qon as r,
  Qun as i,
  Yon as a,
  tsn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  return a(this, void 0, void 0, function () {
    var n;
    return r(this, function (r) {
      switch (r.label) {
        case 0:
          return [
            4,
            i(
              () =>
                import(`./index.umd-4af9c310b668.js`).then((e) => t(e.default)),
              __vite__mapDeps([0, 1]),
              import.meta.url,
            ),
          ];
        case 1:
          return ((n = r.sent()), (e._plugins = n), [2]);
      }
    });
  });
}
function c() {
  return (c = e(() => {
    (o(), n());
  }))();
}
c();
export { s as loadLegacyVideoPlugins };
//# sourceMappingURL=legacy-video-plugins-a3eb3fb62192.js.map
