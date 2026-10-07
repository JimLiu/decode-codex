import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-sandbox-broker-30740590b735.js";
function s() {
  let e = (0, c.c)(2),
    { locale: t } = n(),
    r;
  return (
    e[0] === t
      ? (r = e[1])
      : ((r = (0, l.jsx)(`div`, {
          ref: (e) => {
            if (e == null) return;
            let n = a.start(e, t);
            return (
              window.addEventListener(`pagehide`, n),
              () => {
                (window.removeEventListener(`pagehide`, n), n());
              }
            );
          },
          className: `pointer-events-none fixed size-px overflow-hidden opacity-0`,
          "aria-hidden": `true`,
          inert: !0,
        })),
        (e[0] = t),
        (e[1] = r)),
    r
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = i()), t(), o(), (l = r()));
  }))();
}
u();
export { s as VisualizationSandboxPrewarmer };
//# sourceMappingURL=visualization-sandbox-prewarmer-9f7916d1df5f.js.map
