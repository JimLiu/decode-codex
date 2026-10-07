import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Gdn as n,
  HMt as r,
  Hdn as i,
  Rdn as a,
  Tdn as o,
  VMt as s,
  udn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let t = s(e, f),
    n = t.get(`suppress_ads`, !1);
  if (
    !n ||
    t.details.reason.startsWith(`LocalOverride`) ||
    t.details.receivedAt == null
  )
    return n;
  let r = e.dataAdapter.getDataSync(e.getContextHandle().user);
  if (r == null || r.receivedAt !== t.details.receivedAt) return n;
  let i;
  try {
    JSON.parse(r.data, (e, t) => {
      if (e !== ``) return t;
      let n = d.safeParse(t);
      if (!n.success) return t;
      let r = d.safeParse(n.data.layer_configs);
      if (!r.success) return t;
      let s = d.safeParse(r.data[f] ?? r.data[u(f)]);
      if (!s.success) return t;
      let c = d.safeParse(n.data.values),
        l = s.data.v,
        p =
          n.data.response_format === `init-v2` &&
          (typeof l == `number` || typeof l == `string`) &&
          c.success
            ? c.data[String(l)]
            : s.data.value,
        m = a({ suppress_ads: o() }).safeParse(p);
      return (m.success && (i = m.data.suppress_ads), {});
    });
  } catch {
    return n;
  }
  return i !== !1 && n;
}
function u(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    ((t = (t << 5) - t + e.charCodeAt(n)), (t &= t));
  return String(t >>> 0);
}
var d, f;
function p() {
  return (p = e(() => {
    (c(), r(), (d = t(i(), n())), (f = `1648954249`));
  }))();
}
export { p as n, l as t };
//# sourceMappingURL=holdout-4544cfd57139.js.map
