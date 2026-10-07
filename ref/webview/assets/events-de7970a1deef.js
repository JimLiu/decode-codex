import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  QRt as n,
  Rdn as r,
  nzt as i,
  udn as a,
} from "./app-shared-122c56612a72.js";
function o(e, t) {
  e.get(i).logEventWithStatsig?.(t.name, t.metadata);
}
function s(e, t) {
  let n = {};
  try {
    let e = l.safeParse(JSON.parse(t.message));
    if (e.success) {
      let { error_type: t, reason: r } = e.data.detail;
      n = {
        ...(t == null ? {} : { error_type: t }),
        ...(r == null ? {} : { reason: r }),
      };
    }
  } catch {}
  o(e, {
    name: `chatgpt_plan_management_modal_handle_update_error`,
    metadata: n,
  });
}
var c, l;
function u() {
  return (u = e(() => {
    (a(),
      n(),
      (c = t().regex(/^[a-z][a-z0-9_]{0,127}$/)),
      (l = r({
        detail: r({
          error_type: c.optional().catch(void 0),
          reason: c.optional().catch(void 0),
        }),
      })));
  }))();
}
export { s as n, o as r, u as t };
//# sourceMappingURL=events-de7970a1deef.js.map
