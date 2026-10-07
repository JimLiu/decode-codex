const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./picker-dialog-9739536e30b5.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  Qun as r,
  RKt as i,
  a_t as a,
  d_t as o,
} from "./app-shared-122c56612a72.js";
async function s(e) {
  let { PrimaryOrbitPickerDialog: t } = await r(
    async () => {
      let { PrimaryOrbitPickerDialog: e } = await import(
        `./picker-dialog-9739536e30b5.js`
      );
      return { PrimaryOrbitPickerDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  );
  e.get(o) && i(e, t);
}
function c() {
  return (c = e(() => {
    (n(), a(), t());
  }))();
}
export { s as n, c as t };
//# sourceMappingURL=open-picker-757de31a002b.js.map
