const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./sidebar-6970e09cbe4c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./create-dialog-lazy-cd1f96b93182.js",
      "./conversation-actions-67f03443bff8.js",
      "./analytics-c2d2eed3ffa7.js",
      "./chatgpt_tasks-da186264c842.js",
      "./schedule-draft-7ab5d6eee4c0.js",
      "./task-unread-bf3b72c5aa98.js",
      "./run-now-7486b379a10d.js",
      "./run-results-state-f49e31f911c5.js",
      "./team-avatar-fef5b0ac6318.js",
      "./appgen-automation-site-links-d894db2adf9d.js",
      "./appgen-automations-state-ff9ef18eefe9.js",
      "./load-performance-c5f3139cfe14.js",
      "./state-bd6292c4e270.js",
      "./list-state-329f6a18c9be.js",
      "./team-state-537c4b834b6b.js",
      "./task-conversation-72b7f3c96de4.js",
      "./automation-row-summary-867b33ca5c88.js",
      "./actions-944596fe4b00.js",
      "./cloud-automation-actions-8aae5021e104.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./automation-delete-confirmation-dialog-5d587f3c39c0.js",
      "./menu-items-84bd0a34de8f.js",
      "./share-analytics-f38cc72f09fc.js",
      "./task-groups-bf062a978dca.js",
      "./automation-submit-tooltip-4d66166fa78a.js",
      "./editor-dialog-5fc91b2377f2.js",
      "./automation-team-row-9114c97ee3c8.js",
      "./automation-frequency-section-5fa30e5f7829.js",
      "./DatePicker-8cabde08f47b.js",
      "./helpers-ee511de65035.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./ChevronRight-9285a7eb380e.js",
      "./DatePicker-c4bc775bfdef.css",
      "./PlatformUIKitProvider-640386cd109b.js",
      "./configuration-schedule-d30cfac74968.js",
      "./automation-destination-dropdowns-b656cea4c259.js",
      "./automation-dialog-a1fe1c940cf2.js",
      "./model-and-reasoning-effort-translations-a7cd15d79855.js",
      "./plugins-state-909dd7d227cb.js",
      "./compact-cadence-bd86f0334247.js",
      "./timestamps-85bd12c0e1b2.js",
      "./schedule-fields-8be5fd0232ed.js",
      "./automation-run-input-372607b35159.js",
      "./actions-bb1ccd8abbd2.css",
      "./collaborator-avatar-19505c4df544.js",
      "./facepile-1f8894c52ff1.js",
      "./row-efc9e1a650b4.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HE as n,
  Qun as r,
  VE as i,
  cD as a,
  eD as o,
  pD as s,
  vD as c,
  yD as l,
} from "./app-shared-122c56612a72.js";
import {
  cgn as u,
  lgn as d,
  n8 as f,
  r8 as p,
  ugn as m,
} from "./app-initial-69cd8dbddec5.js";
import { r as h, t as g, u as _ } from "./list-state-329f6a18c9be.js";
async function v(e) {
  let t = e.get(o),
    n = e.get(_);
  await Promise.allSettled([
    r(
      () => import(`./sidebar-6970e09cbe4c.js`),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
        38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53,
      ]),
      import.meta.url,
    ),
    ...(e.get(i, { name: `automations.local` }).isCapable
      ? [e.query.fetch(m), e.query.fetch(u)]
      : []),
    ...(t != null && e.get(f).isCapable
      ? [...h(n).map((t) => e.query.fetch(s, t)), e.query.fetch(l, t)]
      : []),
  ]);
}
function y() {
  return (y = e(() => {
    (n(), d(), a(), p(), g(), c(), t());
  }))();
}
y();
export { v as preloadScheduledSidebar };
//# sourceMappingURL=preload-6d51bdd20dbe.js.map
