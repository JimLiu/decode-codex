import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BD as t,
  ED as n,
  GJt as r,
  KJt as i,
  P7t as a,
  VD as o,
  f7t as s,
} from "./app-shared-122c56612a72.js";
var c, l;
function u() {
  return (u = e(() => {
    (s(),
      i(),
      n(),
      (c = a(r, (e, { get: n }) => n(t, e))),
      (l = a(r, (e, { get: t }) => {
        if (t(c, e)) {
          let { data: n, isError: r, isLoading: i } = t(o, e);
          return {
            data: n?.filter((t) => t.workspace_id === e),
            isError: r,
            isLoading: i,
          };
        }
        return null;
      })));
  }))();
}
export { l as n, c as r, u as t };
//# sourceMappingURL=workspace-team-recipient-suggestions-84253aeb11f2.js.map
