const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./entry-a20912da197b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./theme-font-face-loader-3c3ae53e2c00.js",
      "./theme-font-family-483011cfdef9.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./index.client-17f4cd7252fb.js";
import { $un as r, Qun as i, tdn as a } from "./app-shared-122c56612a72.js";
function o() {
  return (o = e(async () => {
    (n(), a(), r());
    try {
      let { initializeDetachedWindow: e } = await i(
          async () => {
            let { initializeDetachedWindow: e } = await import(
              `./entry-a20912da197b.js`
            );
            return { initializeDetachedWindow: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
        t = await e();
      window.addEventListener(`pagehide`, () => t[Symbol.dispose](), {
        once: !0,
      });
    } catch {
      window.close();
    }
  }))();
}
function s() {
  return (s = e(async () => {
    (t(), await o());
  }))();
}
await s();
//# sourceMappingURL=detachedWindow-da4efa034ad2.js.map
