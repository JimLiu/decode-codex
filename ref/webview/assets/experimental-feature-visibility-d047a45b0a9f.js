import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Uk as t, vYt as n } from "./app-shared-122c56612a72.js";
import { n as r } from "./chronicle-settings-d16251f05467.js";
function i(e) {
  return (
    e.stage === `beta` &&
    e.name !== `memories` &&
    e.name !== `multi_agent` &&
    e.name !== `plugins` &&
    e.name !== `plugin` &&
    e.name !== `remote_control` &&
    !e.name.startsWith(`realtime_`) &&
    e.name !== `chronicle` &&
    e.name !== `workspace_dependencies`
  );
}
function a() {
  return (a = e(() => {
    (n(), t(), r());
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=experimental-feature-visibility-d047a45b0a9f.js.map
