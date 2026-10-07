import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gin as t,
  Ian as n,
  Kin as r,
  Lan as i,
  gan as a,
  van as o,
} from "./app-initial-69cd8dbddec5.js";
import { n as s, t as c } from "./resource-preview-f4df925d91b5.js";
function l(e, t, n) {
  (o(e, u, {
    id: crypto.randomUUID(),
    props: t,
    title: n,
    target: `right`,
    revealAndFocus: !0,
  }),
    r(e, `right`));
}
var u;
function d() {
  return (d = e(() => {
    (a(),
      n(),
      t(),
      s(),
      (u = i(`mcp-resource`, c, {
        dropDestinations: [`left`, `right`, `bottom`],
        isAvailable: () => !0,
        open: l,
      })));
  }))();
}
d();
export { l as openMcpResourcePreview };
//# sourceMappingURL=resource-preview-tab-29f918b682cd.js.map
