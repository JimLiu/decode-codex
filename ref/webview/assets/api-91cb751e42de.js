import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  vW as r,
  yW as i,
} from "./app-shared-122c56612a72.js";
var a, o;
function s() {
  return (s = e(() => {
    (n(),
      i(),
      (a = [
        `get_profile`,
        `get_installation_organization`,
        `upload_named_agent_for_user`,
        `get_named_agent_installation_for_user`,
      ]),
      (o = {
        async status(e, n, i) {
          return t.safeGet(`/ps/orbit/{thread_id}/teams`, {
            parameters: {
              path: { thread_id: e },
              query: { install_attempt_id: i },
            },
            additionalHeaders: r(),
            signal: n,
          });
        },
        async install(e, n) {
          return t.safePost(`/ps/orbit/{thread_id}/teams`, {
            parameters: { path: { thread_id: e } },
            requestBody: n,
            additionalHeaders: r(),
          });
        },
        async disconnect(e, n, i) {
          await t.safeDelete(`/ps/orbit/{thread_id}/teams/{binding_id}`, {
            parameters: {
              path: { thread_id: e, binding_id: n },
              query: { binding_version: i },
            },
            additionalHeaders: r(),
          });
        },
      }));
  }))();
}
export { s as n, o as r, a as t };
//# sourceMappingURL=api-91cb751e42de.js.map
