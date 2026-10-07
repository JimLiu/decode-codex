import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Zcn as t,
  cdn as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { Xf as a, Zf as o } from "./app-initial-69cd8dbddec5.js";
var s, c, l, u;
function d() {
  return (d = e(() => {
    if (
      (r(), (s = t()), a(), n(), i(), (c = document.getElementById(`root`)), !c)
    )
      throw Error(`Root container not found`);
    ((l = window),
      l.__codexRoot ?? (l.__codexRoot = (0, s.createRoot)(c)),
      (u = l.__codexRoot),
      o().then((e) => u.render(e)));
  }))();
}
d();
//# sourceMappingURL=app-main-a354f1b0157f.js.map
