import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E8t as t,
  U_t as n,
  W_t as r,
  cEt as i,
  lEt as a,
  mkt as o,
  p4t as s,
  skt as c,
  vYt as l,
} from "./app-shared-122c56612a72.js";
import { Oj as u, kj as d } from "./app-initial-69cd8dbddec5.js";
import { n as f, t as p } from "./format-468b1fa8d89e.js";
import { i as m, n as h, r as g, t as _ } from "./queries-efc82da14bf1.js";
async function v(e) {
  let { scope: n, signal: a, isDisconnected: o } = e;
  if (o() || !n.get(c)) return `deferred`;
  let l = u(e.descriptor);
  if (
    l == null ||
    r(l.hostId) ||
    !s(l.path) ||
    n.get(i, l.hostId).id !== l.hostId
  )
    return `ineligible`;
  let d = () => {
    for (let e of [
      n.query.getOptions(h, l).queryKey,
      n.query.getOptions(g, l).queryKey,
      n.query.getOptions(_, l).queryKey,
    ])
      n.queryClient.cancelQueries({ queryKey: e, exact: !0, type: `inactive` });
  };
  a.addEventListener(`abort`, d, { once: !0 });
  try {
    let e = await n.query.fetch(h, l);
    return o()
      ? `deferred`
      : !e.isFile || (e.sizeBytes != null && t(e.sizeBytes))
        ? `ineligible`
        : (p({ path: l.path, contentKind: e.contentKind }) === `image`
            ? await n.query.fetch(_, l)
            : e.contentKind === `text` && (await n.query.fetch(g, l)),
          o() ? `deferred` : `prepared`);
  } catch {
    return `deferred`;
  } finally {
    a.removeEventListener(`abort`, d);
  }
}
function y() {
  return (y = e(() => {
    (l(), n(), o(), a(), f(), m(), d());
  }))();
}
y();
export { v as preloadFileTab };
//# sourceMappingURL=preload-bfe2d67d8c80.js.map
