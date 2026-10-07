import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ey as t,
  Fy as n,
  ME as r,
  Nin as i,
  Ny as a,
  Oin as o,
  PE as s,
  Ty as c,
  eln as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { XS as d, ZS as f } from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let t = (0, m.c)(5),
    { isRetrying: n, onRetry: o } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, h.jsx)(i, {
        id: `settings.general.cloudPreferences.loadError`,
        defaultMessage: `Unable to load cloud preferences`,
        description: `Error message shown when cloud preferences fail to load`,
      })),
      (t[0] = s))
    : (s = t[0]);
  let l;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, h.jsx)(i, {
        id: `settings.general.cloudPreferences.retry`,
        defaultMessage: `Retry`,
        description: `Button label to retry loading cloud preferences`,
      })),
      (t[1] = l))
    : (l = t[1]);
  let u;
  return (
    t[2] !== n || t[3] !== o
      ? ((u = (0, h.jsx)(d, {
          children: (0, h.jsx)(d.Content, {
            children: (0, h.jsx)(c, {
              children: (0, h.jsx)(a, {
                label: s,
                control: (0, h.jsx)(r, {
                  color: `secondary`,
                  disabled: n,
                  onClick: o,
                  size: `toolbar`,
                  children: l,
                }),
              }),
            }),
          }),
        })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = u))
      : (u = t[4]),
    u
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = u()), o(), s(), f(), n(), t(), (h = l()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=cloud-preferences-error-9dd7693cf22d.js.map
