import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  Sdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = s.safeParse(e?.latex_images);
  return t.success ? t.data : [];
}
function o(e, t) {
  return {
    id: JSON.stringify([`chatgpt`, null, e, `latex-upload:${t.asset_pointer}`]),
    src: t.asset_pointer,
    name: t.name,
    origin: `uploaded`,
  };
}
var s;
function c() {
  return (c = e(() => {
    (i(),
      (s = r(
        n({
          asset_pointer: t().regex(/^(?:file-service|sediment):\/\/[\w-]+$/),
          name: t().max(2e3),
        }),
      )));
  }))();
}
export { o as n, c as r, a as t };
//# sourceMappingURL=image-metadata-fdae9fd60381.js.map
