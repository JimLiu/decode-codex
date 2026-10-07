import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Gdn as n,
  Hdn as r,
  Ndn as i,
  Rdn as a,
  Udn as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
import {
  Dkn as c,
  Gat as l,
  Kat as u,
  Qat as d,
  Zat as f,
  qat as p,
  wkn as m,
} from "./app-initial-69cd8dbddec5.js";
function h({
  contentReferences: e,
  modelDilV2: t,
  entityId: n,
  extraParams: r,
}) {
  let i = r?.entity_lookup_id,
    a = r?.entity_key,
    o = n ?? r?.business_id;
  for (let n of g(e, t))
    if (typeof i == `string` && i.length > 0) {
      if (n.entity_lookup_id === i || n.id === i) return n;
    } else if (typeof a == `string` && a.length > 0) {
      if (n.entity_key === a || n.id === a) return n;
    } else if (
      typeof o == `string` &&
      o.length > 0 &&
      ((n.id === o &&
        (typeof r?.provider != `string` || n.provider === r.provider)) ||
        n.entity_lookup_id === o ||
        n.entity_key === o)
    )
      return n;
  return null;
}
function* g(e, t) {
  let n = y.safeParse(t).data,
    r = v.safeParse(n?.appData?.opGenui).data,
    i = v.safeParse(r?.componentResults).data,
    a = v.safeParse(r?.componentData).data;
  for (let e of new Set([...Object.keys(i ?? {}), ...Object.keys(a ?? {})])) {
    let t = v.safeParse(i?.[e]).data,
      n;
    i?.[e] === void 0
      ? _(e) && (n = v.safeParse(a?.[e]).data)
      : t?.status === `resolved` &&
        (typeof t.componentName == `string`
          ? t.componentName === `Entity`
          : _(e)) &&
        (n = v.safeParse(t.state).data);
    let r = v.safeParse(n?.action_payload).data;
    if (typeof r?.category != `string` || !d(r.category)) continue;
    let o = l.safeParse(n?.entity_data);
    o.success && (yield o.data);
  }
  for (let t of e) {
    let e =
      t.type === `entity`
        ? p(t, typeof t.category == `string` ? t.category : null)
        : u(t);
    e != null && (yield e);
    let n =
      t.type === `map`
        ? [
            ...(Array.isArray(t.entities) ? t.entities : []),
            ...(Array.isArray(t.raw_search_entities)
              ? t.raw_search_entities
              : []),
          ]
        : (m(t)?.points ?? []);
    for (let e of n) {
      let t = v.safeParse(e).data,
        n = t?.category ?? `local_business`;
      if (typeof n != `string` || !d(n)) continue;
      let r = l.safeParse(t?.entity);
      r.success && (yield r.data);
    }
  }
}
function _(e) {
  if (e.length > 32768) return !1;
  try {
    return b.safeParse(JSON.parse(e)).success;
  } catch {
    return !1;
  }
}
var v, y, b;
function x() {
  return (x = e(() => {
    (c(),
      s(),
      f(),
      (v = t(r(), n())),
      (y = a({ code: r(), constants: v, appData: v.optional() })),
      (b = o([i(`Entity`), n()])));
  }))();
}
export { x as n, h as t };
//# sourceMappingURL=preloaded-business-5775c8271d10.js.map
