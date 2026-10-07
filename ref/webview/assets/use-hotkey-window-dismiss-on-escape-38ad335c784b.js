import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  cfn as n,
  eA as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a() {
  let e = (0, c.c)(1),
    t;
  (e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = []), (e[0] = t))
    : (t = e[0]),
    (0, l.useEffect)(o, t));
}
function o() {
  let e = s;
  return (
    window.addEventListener(`keydown`, e),
    () => {
      window.removeEventListener(`keydown`, e);
    }
  );
}
function s(e) {
  e.key !== `Escape` ||
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey ||
    (e.preventDefault(), e.stopPropagation(), t.hotkeyWindowHotkeys?.dismiss());
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = i()), (l = n()), r());
  }))();
}
export { a as n, u as t };
//# sourceMappingURL=use-hotkey-window-dismiss-on-escape-38ad335c784b.js.map
