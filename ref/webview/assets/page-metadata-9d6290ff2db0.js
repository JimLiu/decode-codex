import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { D5t as t, R5t as n, f7t as r } from "./app-initial-69cd8dbddec5.js";
function i(e, t) {
  let i = e.query.getOptions(n, t),
    a = e.queryClient.getQueryState(i.queryKey),
    o = e.query.getData(n, t)?.metadata;
  if (
    a?.status === `success` &&
    !a.isInvalidated &&
    o?.page_id === t &&
    r(o) &&
    o.access.can_read &&
    o.deleted_at == null
  )
    return o;
}
async function a(e, t) {
  return (
    i(e, t) ??
    (
      await e.queryClient.fetchQuery({
        ...e.query.getOptions(n, t),
        staleTime: 0,
      })
    ).metadata
  );
}
function o() {
  return (o = e(() => {
    t();
  }))();
}
export { i as n, o as r, a as t };
//# sourceMappingURL=page-metadata-9d6290ff2db0.js.map
