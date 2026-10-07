const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-6de7506d1210.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./analytics-d4298c02567e.js",
      "./query-f7649e237e10.js",
      "./cookies-72d859a9b6a0.js",
      "./history-3171c6670b68.js",
      "./google-chrome-db1295c9d0b1.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  LKt as r,
  Qun as i,
  RKt as a,
  cfn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./availability-aeffa61860cb.js";
import { a as l, t as u } from "./analytics-d4298c02567e.js";
var d, f;
function p() {
  return (p = e(() => {
    ((d = o()),
      t(),
      (f = (0, d.lazy)(async () => ({
        default: (
          await i(
            async () => {
              let { BrowserProfileImportDialogModal: e } = await import(
                `./dialog-6de7506d1210.js`
              );
              return { BrowserProfileImportDialogModal: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
            import.meta.url,
          )
        ).BrowserProfileImportDialogModal,
      }))));
  }))();
}
function m(e, t, n, i) {
  if (t == null || !e.get(s)) return !1;
  if (r(e, f)) return !0;
  let o = i ?? crypto.randomUUID();
  return (l(e, n, o), a(e, f, { entryPoint: n, flowId: o, service: t }), !0);
}
function h() {
  return (h = e(() => {
    (n(), u(), c(), p());
  }))();
}
export { m as n, h as t };
//# sourceMappingURL=dialog-launcher-a19978441017.js.map
