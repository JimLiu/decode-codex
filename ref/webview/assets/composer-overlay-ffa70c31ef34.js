import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  eln as t,
  f7t as n,
  sfn as r,
  y7t as i,
} from "./app-shared-122c56612a72.js";
import { ban as a, gan as o } from "./app-initial-69cd8dbddec5.js";
import { Rc as s, zc as c } from "./app-primary-1a9a7a89414a.js";
import { n as l, t as u } from "./right-panel-composer-overlay-89ea93325c48.js";
import { n as d, t as f } from "./content-quick-chat-overlay-f9a7399e37ff.js";
function p(e) {
  let t = (0, m.c)(6),
    { children: n, expandComposerContentImmediately: r, forceExpanded: o } = e,
    s = i(c),
    l = i(a.activeTab$),
    d;
  return (
    t[0] !== l?.tabType || t[1] !== n || t[2] !== r || t[3] !== o || t[4] !== s
      ? ((d =
          s && l?.tabType.kind !== `image-preview`
            ? (0, h.jsx)(f, { composerOnly: !0, children: n })
            : (0, h.jsx)(u, {
                expandComposerContentImmediately: r,
                forceExpanded: o,
                children: n(),
              })),
        (t[0] = l?.tabType),
        (t[1] = n),
        (t[2] = r),
        (t[3] = o),
        (t[4] = s),
        (t[5] = d))
      : (d = t[5]),
    d
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = r()), n(), o(), d(), s(), l(), (h = t()));
  }))();
}
g();
export { p as HomeComposerOverlay };
//# sourceMappingURL=composer-overlay-ffa70c31ef34.js.map
