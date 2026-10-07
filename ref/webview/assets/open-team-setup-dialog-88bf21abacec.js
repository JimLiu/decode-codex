const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./team-setup-dialog-4c89e0a55ed6.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./add-team-member-dialog-64d003bd0231.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./profile-avatar-b44e1907dc25.js",
      "./use-workspace-users-ee9dc4da333e.js",
      "./dialog-utils-21c4d759328d.js",
      "./team-dialogs-2232421f0684.js",
      "./team-avatar-fef5b0ac6318.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  Qun as r,
  RKt as i,
  TE as a,
  ikt as o,
  mkt as s,
  wE as c,
} from "./app-shared-122c56612a72.js";
function l(e, t) {
  e.get(o) === t.workspace_id &&
    i(e, u, { accountId: t.workspace_id, team: t });
}
var u;
function d() {
  return (d = e(() => {
    (s(),
      c(),
      n(),
      t(),
      (u = a(() =>
        r(
          () =>
            import(`./team-setup-dialog-4c89e0a55ed6.js`).then(
              (e) => e.TeamSetupDialog,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
          import.meta.url,
        ),
      )));
  }))();
}
export { l as n, d as t };
//# sourceMappingURL=open-team-setup-dialog-88bf21abacec.js.map
