import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Rdn as t, _dn as n, udn as r } from "./app-shared-122c56612a72.js";
function i(e) {
  let t = a.safeParse(e);
  return t.success ? t.data.navigationSource : void 0;
}
var a;
function o() {
  return (o = e(() => {
    (r(),
      (a = t({
        navigationSource: n([
          `scheduled_page`,
          `notification`,
          `conversation`,
          `conversation_sidebar`,
          `editor`,
        ]),
      })));
  }))();
}
export { o as n, i as t };
//# sourceMappingURL=navigation-source-bc9672804618.js.map
