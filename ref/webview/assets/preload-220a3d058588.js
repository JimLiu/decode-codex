import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  jjt as t,
  kjt as n,
  pz as r,
  rz as i,
} from "./app-shared-122c56612a72.js";
import {
  D5t as a,
  HL as o,
  Jen as s,
  R5t as c,
  VL as l,
} from "./app-initial-69cd8dbddec5.js";
import { n as u, t as d } from "./preload-59b493500f06.js";
async function f(e) {
  let t = await u(e);
  if (t !== `prepared`) return t;
  let { scope: i, descriptor: a, isDisconnected: l } = e,
    d = o.safeParse(a.params);
  if (!d.success) return `ineligible`;
  let { accountId: f, pageId: p } = d.data;
  if (l() || !i.get(r) || i.get(s) !== f) return `deferred`;
  let m = await i.query.getOrFetch(c, p).catch((e) => {
    if (e instanceof n && [403, 404, 410].includes(e.status)) return null;
    throw e;
  });
  return l() || !i.get(r) || i.get(s) !== f
    ? `deferred`
    : m?.metadata.access.can_read && m.metadata.deleted_at == null
      ? `prepared`
      : `ineligible`;
}
function p() {
  return (p = e(() => {
    (d(), i(), l(), a(), t());
  }))();
}
p();
export { f as preloadSpacePageTab };
//# sourceMappingURL=preload-220a3d058588.js.map
