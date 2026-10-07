const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./rpc-cbcbcccaa944.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-main-a354f1b0157f.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./index.client-17f4cd7252fb.js";
import { $un as r, Qun as i, tdn as a } from "./app-shared-122c56612a72.js";
function o() {
  return (o = e(async () => {
    (n(),
      a(),
      r(),
      await i(
        () => import(`./rpc-cbcbcccaa944.js`),
        __vite__mapDeps([0, 1, 2, 3]),
        import.meta.url,
      ),
      await i(
        () => import(`./app-main-a354f1b0157f.js`),
        __vite__mapDeps([4, 2, 1, 3, 5, 6]),
        import.meta.url,
      ));
  }))();
}
function s() {
  return (s = e(async () => {
    (t(), await o());
  }))();
}
await s();
//# sourceMappingURL=index-11b55ce76b1d.js.map
