const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./appgen-share-dialog-c1fbe57b9a7c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./appgen-access-e71011dbf77a.js",
      "./sites-share-query-fa046e369814.js",
      "./workspace-team-recipient-suggestions-84253aeb11f2.js",
      "./profile-avatar-b44e1907dc25.js",
      "./pin-analytics-65b5da507dbc.js",
      "./src-fedac4a6fc4d.js",
      "./dialog-a66e697bcfee.js",
      "./site-preview-d32d91decbe9.js",
      "./telemetry-996a604a8f4c.js",
      "./src-7b919ed25755.css",
      "./use-workspace-users-ee9dc4da333e.js",
      "./access-list-6a543ca3a14f.js",
      "./dialog-shell-a08fd04a0163.js",
      "./dialog-utils-21c4d759328d.js",
      "./team-avatar-fef5b0ac6318.js",
      "./group-avatar-670c39d0fc63.js",
      "./link-copied-toast-6adfe4dfed19.js",
      "./modal-footer-c48180e4f58a.js",
      "./modal-permission-dropdown-954b1f549c6b.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  IKt as r,
  MKt as i,
  Qun as a,
  RGt as o,
  RKt as s,
  ZRt as c,
  zGt as l,
} from "./app-shared-122c56612a72.js";
function u(e, n, r) {
  a(
    async () => {
      let { AppgenShareDialog: e } = await import(
        `./appgen-share-dialog-c1fbe57b9a7c.js`
      );
      return { AppgenShareDialog: e };
    },
    __vite__mapDeps([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24,
    ]),
    import.meta.url,
  ).then(({ AppgenShareDialog: i }) => {
    if (r.shouldOpen?.() !== !1) {
      try {
        t(e, l, {
          action: o.CODEX_SITES_SHARING_ACTION_OPENED,
          projectId: n,
          source: r.source,
        });
      } catch {}
      (r.onBeforeOpen?.(), s(e, i, { projectId: n, ...r }));
    }
  });
}
function d() {
  return (d = e(() => {
    (i(), r(), c(), n());
  }))();
}
export { u as n, d as t };
//# sourceMappingURL=open-appgen-share-dialog-176bb438259c.js.map
