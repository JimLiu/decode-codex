import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as n,
  Gdn as r,
  KJt as i,
  Lun as a,
  P7t as o,
  Rdn as s,
  Sdn as c,
  f7t as l,
  udn as u,
} from "./app-shared-122c56612a72.js";
import { Kkn as d, Wxn as f } from "./app-initial-69cd8dbddec5.js";
function p(e, t, n) {
  return m(e.get(d, t.conversationId), t, n);
}
function m(e, t, n) {
  let r = t.messageId,
    i = new Set(),
    a,
    o = !1,
    s = !1;
  for (; r != null && !i.has(r); ) {
    i.add(r);
    let t = e?.[r];
    if (t == null) break;
    let c = t.message;
    if (
      (n.cite && c?.metadata?.business_agent_context != null && (s = !0),
      !o && c?.author.role === `assistant`)
    ) {
      let e = g.safeParse(c.metadata?.shopping);
      e.success &&
        ((o = !0),
        (a = e.data.rewritten_queries.length
          ? e.data.rewritten_queries
          : void 0));
    }
    if (o && (!n.cite || s)) break;
    r = t.parent;
  }
  return { rewrittenQueries: a, isSourceCatalog: s };
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = t(a(), 1)),
      l(),
      u(),
      f(),
      i(),
      (g = s({
        rewritten_queries: c(r()).transform((e) =>
          e.filter((e) => typeof e == `string` && e !== ``),
        ),
      })),
      (_ = o(
        n,
        ({ context: e, product: t }, { get: n }) =>
          m(n(d, e.conversationId), e, t),
        { isEqual: h.default },
      )));
  }))();
}
export { v as n, _ as r, p as t };
//# sourceMappingURL=product-request-context-2efc7cdf65d6.js.map
