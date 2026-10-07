import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BPt as n,
  UPt as r,
  YPt as i,
  eA as a,
  jJt as o,
  zPt as s,
} from "./app-shared-122c56612a72.js";
import { n as c, r as l, t as u } from "./save-cloud-file-copy-14619f801fbd.js";
async function d(e, r) {
  let a = e.get(n),
    s = e.get(i),
    c = s.info(
      a.formatMessage({
        id: `cloudFile.opening`,
        defaultMessage: `Opening file…`,
        description: `Loading notification while reading a file from a Cloud task`,
      }),
      { duration: 0 },
    ),
    f = r.environmentId,
    p = r.cwd;
  try {
    let n = u(e, r);
    ((f = n.environmentId), (p = n.cwd));
    let i = await l(e, n);
    return i.path == null
      ? { success: !0 }
      : await o(
          t.openIn.open({
            path: i.path,
            hostId: `local`,
            cwd: null,
            target: r.target ?? `systemDefault`,
            appPath: r.appPath,
          }),
        );
  } catch {
    let t = s.warning(
      a.formatMessage({
        id: `cloudFile.unavailable`,
        defaultMessage: `Couldn't load this Cloud file. Check that the environment is online and the file exists, then retry`,
        description: `Error when a Cloud file or its executor is unavailable, with instructions to retry`,
      }),
      {
        duration: 0,
        primaryAction: {
          label: a.formatMessage({
            id: `cloudFile.retry`,
            defaultMessage: `Retry`,
            description: `Action to retry opening an unavailable Cloud file`,
          }),
          onClick: () => {
            (t.close(), d(e, { ...r, environmentId: f, cwd: p }));
          },
        },
      },
    );
    return { success: !1 };
  } finally {
    c.close();
  }
}
function f() {
  return (f = e(() => {
    (r(), s(), a(), c());
  }))();
}
f();
export { d as openCloudFile };
//# sourceMappingURL=open-cloud-file-3e372117e615.js.map
