import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KF as t,
  WF as n,
  jjt as r,
  kjt as i,
} from "./app-shared-122c56612a72.js";
import {
  D5t as a,
  G8 as o,
  Jen as s,
  Q5t as c,
  R5t as l,
  W8 as u,
} from "./app-initial-69cd8dbddec5.js";
async function d(e, n, r, a, u, d) {
  if (!u()) return;
  let f = e.get(s);
  if (f == null) return;
  let p, m;
  if (a.space_id != null)
    try {
      let t = await e.queryClient.fetchQuery({
        ...e.query.getOptions(c, a.space_id),
        staleTime: 0,
      });
      if (t.root_page_id == null) throw Error(`space_unavailable`);
      p = t.root_page_id;
    } catch (e) {
      if (!(e instanceof i) || ![403, 404, 410].includes(e.status)) throw e;
      m = e;
    }
  if (p == null) {
    if (!u()) return;
    let r = await e.queryClient.fetchQuery({
      ...e.query.getOptions(l, a.page_id),
      staleTime: 0,
    });
    if (
      r.metadata.page_id !== a.page_id ||
      !r.metadata.access.can_read ||
      r.metadata.deleted_at != null
    )
      throw m ?? Error(`page_unavailable`);
    if (u()) {
      if (d != null) {
        d(a.page_id);
        return;
      }
      let r = {
        spaceSidebarAccountId: f,
        sidebarArea: e.get(t) ? `space` : void 0,
      };
      n(`/space/${a.page_id}`, { state: r });
    }
    return;
  }
  if (u()) {
    if (d != null) {
      d(a.page_id);
      return;
    }
    o(e, n, r, f, p, a.page_id);
  }
}
function f() {
  return (f = e(() => {
    (n(), r(), u(), a());
  }))();
}
export { d as n, f as t };
//# sourceMappingURL=global-search-navigation-e19f3265e533.js.map
