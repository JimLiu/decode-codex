import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  Tdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  return e.show_url === !1
    ? null
    : ((e.is_proxied_image ? e.content_url : e.url) ?? null);
}
var o;
function s() {
  return (s = e(() => {
    (i(),
      (o = n({
        attribution: t().trim().min(1).nullish().catch(null),
        content_url: t().nullish(),
        is_proxied_image: r().optional().catch(!1),
        show_url: r().optional().catch(!0),
        url: t().trim().min(1).nullish().catch(null),
      })));
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=image-source-53c13c17726f.js.map
