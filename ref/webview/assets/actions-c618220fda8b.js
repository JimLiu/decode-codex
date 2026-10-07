import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Nin as n,
  Oin as r,
  UPt as i,
  YPt as a,
  cdn as o,
  eA as s,
  eln as c,
  ldn as l,
} from "./app-shared-122c56612a72.js";
async function u(e) {
  let r = t?.demoTools;
  if (r == null) return;
  let i = e.get(a),
    o = (0, d.jsx)(n, {
      id: `demoBuild.openFailed`,
      defaultMessage: `Couldn’t launch clean demo profile`,
      description: `Error notification shown when the internal production track app cannot be launched with an isolated demonstration profile`,
    });
  try {
    let e = await r.openDemoBuild();
    e.status === `error` &&
      i.danger(o, {
        errorAnalytics: { toastId: `demoTools.openBuildFailed` },
        description: e.message,
      });
  } catch (e) {
    (l.warning(`Failed to open demo build`, {
      safe: {},
      sensitive: { error: e },
    }),
      i.danger(o, {
        errorAnalytics: { toastId: `demoTools.openBuildFailed` },
      }));
  }
}
var d;
function f() {
  return (f = e(() => {
    (r(), i(), s(), o(), (d = c()));
  }))();
}
export { u as n, f as t };
//# sourceMappingURL=actions-c618220fda8b.js.map
