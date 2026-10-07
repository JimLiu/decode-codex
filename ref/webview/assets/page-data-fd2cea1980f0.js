import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as n,
  KJt as r,
  P7t as i,
  R7t as a,
  f7t as o,
  kAt as s,
  lkt as c,
  mkt as l,
  rz as u,
  yz as d,
} from "./app-shared-122c56612a72.js";
import {
  A5t as f,
  D5t as p,
  FV as m,
  IV as h,
  Jen as g,
  RV as _,
  Sen as v,
  Ten as y,
  Xen as b,
  Zen as x,
  c7t as S,
  etn as C,
  ntn as w,
  q5t as T,
  s7t as E,
  ttn as D,
  u7t as O,
  xen as k,
  zV as A,
} from "./app-initial-69cd8dbddec5.js";
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = t(s(), 1)),
      o(),
      l(),
      r(),
      C(),
      b(),
      _(),
      u(),
      k(),
      m(),
      O(),
      p(),
      (M = a(n, ({ get: e }) => {
        let t = e(T),
          n = e(E).data;
        if (t == null || n == null) return;
        let r = new Map(n.items.map((e) => [e.id, e])),
          i = new Set(e(A).map((e) => e.id)),
          a = new Set(t.allLoosePages.map((e) => e.page_id));
        return [...t.pagesById.values()]
          .filter((e) => !i.has(e.page_id))
          .map((e) => ({
            page: e,
            personal: a.has(e.page_id),
            parentSpace: [...(t.spaceIdsByPageId.get(e.page_id) ?? [])]
              .map((e) => r.get(e))
              .find((e) => e != null),
          }))
          .sort(
            (e, t) =>
              Date.parse(t.page.updated_at) - Date.parse(e.page.updated_at),
          );
      })),
      (N = a(n, ({ get: e }) => {
        let t = new Set(e(E).data?.items.map((e) => e.root_page_id));
        return e(M)?.filter(({ page: e }) => !t.has(e.page_id));
      })),
      (P = i(n, (e, { get: t }) => {
        let n = t(M);
        if (!t(x).incremental_discovery) return n;
        let r = t(h, e).data,
          i = t(E).data;
        if (i == null || (n == null && r == null)) return;
        let a = t(d),
          o = (0, j.default)(
            [
              ...y(r ?? [], n?.map(({ page: e }) => e) ?? []),
              ...(n?.map(({ page: e }) => e) ?? []),
            ],
            `page_id`,
          ).map((e) => {
            let n = t(f, e.page_id);
            return n != null &&
              (!n.access.can_read || n.deleted_at != null || v(n, e))
              ? n
              : e;
          }),
          s = S(
            w(
              { items: o },
              t(D, { accountId: t(g), userId: t(c) }),
            ).items.filter(
              (e) =>
                e.access.can_read &&
                e.deleted_at == null &&
                (a || e.site_project_id == null),
            ),
            i.items,
          ),
          l = new Set(s.allLoosePages.map((e) => e.page_id));
        return [...s.pagesById.values()]
          .map((e) => ({
            page: e,
            personal: l.has(e.page_id),
            parentSpace: i.items.find((t) =>
              s.spaceIdsByPageId.get(e.page_id)?.has(t.id),
            ),
          }))
          .sort(
            (e, t) =>
              Date.parse(t.page.updated_at) - Date.parse(e.page.updated_at),
          );
      })));
  }))();
}
export { F as i, N as n, M as r, P as t };
//# sourceMappingURL=page-data-fd2cea1980f0.js.map
