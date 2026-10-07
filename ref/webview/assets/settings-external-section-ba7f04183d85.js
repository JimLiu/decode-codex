import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  GD as a,
  WD as o,
  aO as s,
  sO as c,
} from "./app-initial-69cd8dbddec5.js";
function l() {
  let e = (0, u.c)(1),
    n;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, d.jsx)(s, {
          title: (0, d.jsx)(o, { slug: `environments` }),
          subtitle: (0, d.jsx)(t, {
            id: `settings.section.external`,
            defaultMessage: `Opens in your browser during Alpha`,
            description: `Subtitle for settings sections that open in a browser during the Alpha build`,
          }),
        })),
        (e[0] = n))
      : (n = e[0]),
    n
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), n(), c(), a(), (d = r()));
  }))();
}
f();
export { l as SettingsExternalSection };
//# sourceMappingURL=settings-external-section-ba7f04183d85.js.map
