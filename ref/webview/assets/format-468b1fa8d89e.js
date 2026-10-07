import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { _Q as t, hQ as n } from "./app-shared-122c56612a72.js";
import { KCn as r, WCn as i } from "./app-initial-69cd8dbddec5.js";
function a({ path: e, contentKind: t }) {
  switch (t) {
    case `image`:
    case `pdf`:
    case `audio`:
    case `video`:
      return t;
    case `archive`:
    case `binary`:
    case `text`:
    case void 0:
      return i(e) ?? t ?? (n(e) === `none` ? void 0 : `image`);
  }
}
function o() {
  return (o = e(() => {
    (r(), t());
  }))();
}
export { o as n, a as t };
//# sourceMappingURL=format-468b1fa8d89e.js.map
