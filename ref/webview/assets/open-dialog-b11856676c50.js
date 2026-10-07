const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./suggestion-dialog-62501cd839af.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt_reference_images-1ef80e77bfff.js",
      "./query-5a12c60d5267.js",
      "./thumbnail-eebb6c5e5161.js",
      "./identity-form-df547cb963e2.js",
      "./create-dialog-20f51616f7ca.js",
      "./save-manual-reference-77986b5550ef.js",
      "./manage-dialog-2c043cd119e5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  Qun as r,
  RKt as i,
} from "./app-shared-122c56612a72.js";
import { l as a, r as o, t as s, u as c } from "./query-5a12c60d5267.js";
async function l(e, t) {
  let n = e.get(s);
  if (n == null || !e.get(c)) return;
  let { ReferenceImageSuggestionDialog: a } = await r(
    async () => {
      let { ReferenceImageSuggestionDialog: e } = await import(
        `./suggestion-dialog-62501cd839af.js`
      );
      return { ReferenceImageSuggestionDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    import.meta.url,
  );
  e.get(c) && e.get(s) === n && i(e, a, { ...t, referenceImagesAccountId: n });
}
async function u(e) {
  let t = e.get(s);
  if (t == null || !e.get(c)) return;
  let { ReferenceImageCreateDialog: n } = await r(
    async () => {
      let { ReferenceImageCreateDialog: e } = await import(
        `./create-dialog-20f51616f7ca.js`
      );
      return { ReferenceImageCreateDialog: e };
    },
    __vite__mapDeps([10, 1, 2, 3, 6, 7, 9, 4, 5, 11]),
    import.meta.url,
  );
  e.get(c) && e.get(s) === t && i(e, n, { referenceImagesAccountId: t });
}
async function d(e, t) {
  let n = e.get(s);
  if (n == null || !e.get(c)) return;
  let { ReferenceImageManageDialog: a } = await r(
    async () => {
      let { ReferenceImageManageDialog: e } = await import(
        `./manage-dialog-2c043cd119e5.js`
      );
      return { ReferenceImageManageDialog: e };
    },
    __vite__mapDeps([12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11]),
    import.meta.url,
  );
  e.get(c) &&
    e.get(s) === n &&
    i(e, a, { referenceImage: t, referenceImagesAccountId: n });
}
function f() {
  return (f = e(() => {
    (n(), a(), o(), t());
  }))();
}
export { l as i, u as n, d as r, f as t };
//# sourceMappingURL=open-dialog-b11856676c50.js.map
