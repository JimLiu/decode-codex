import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AOt as t,
  Hdn as n,
  Rdn as r,
  ajt as i,
  cjt as a,
  ikt as o,
  kOt as s,
  mkt as c,
  udn as l,
} from "./app-shared-122c56612a72.js";
import {
  Fmn as u,
  Pmn as d,
  Wxn as f,
  bSn as p,
} from "./app-initial-69cd8dbddec5.js";
function m({ automation: e }) {
  let t = g.safeParse(e).data;
  return (
    (t?.source_conversation_id ??
      t?.initial_conversation_id ??
      e.conversation_id) ||
    null
  );
}
async function h(e, n) {
  let r = m(n);
  if (r == null) return;
  let a = e.get(o);
  if (a != null) {
    if (e.get(u, r) === !0) {
      if (
        (await i.safePost(`/wham/tasks/{task_id}/mark_read`, {
          parameters: { path: { task_id: r } },
        }),
        e.get(o) !== a)
      )
        return;
      await Promise.all([
        t(e.queryClient, [`tasks`]),
        t(e.queryClient, [`task`, r]),
        t(e.queryClient, [`sidebar-custom-section-cloud-tasks`]),
      ]);
    }
    e.get(o) === a && p(e, r, !1);
  }
}
var g;
function _() {
  return (_ = e(() => {
    (l(),
      c(),
      f(),
      s(),
      d(),
      a(),
      (g = r({
        source_conversation_id: n().nullish(),
        initial_conversation_id: n().nullish(),
      })));
  }))();
}
export { _ as n, h as r, m as t };
//# sourceMappingURL=task-unread-bf3b72c5aa98.js.map
