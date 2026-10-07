import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { CO as n, SO as r } from "./app-initial-69cd8dbddec5.js";
function i(e) {
  let t = e.findIndex((e) => e.id === `move-to-project`),
    n = e.findIndex((e) => e.type === `separator`),
    r = t === -1 ? n : t + 1;
  return e.toSpliced(r === -1 ? e.length : r, 0, { id: `open-app` });
}
function a(e, t) {
  return e.id === `open-app` ? (0, o.jsx)(r, { onSelect: t }) : void 0;
}
var o;
function s() {
  return (s = e(() => {
    (n(), (o = t()));
  }))();
}
export { s as n, a as r, i as t };
//# sourceMappingURL=thread-panel-plugins-menu-item-636b9ff10e9b.js.map
