import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  UJt as t,
  WJt as n,
  XA as r,
  ZA as i,
  aM as a,
  qA as o,
  tM as s,
} from "./app-shared-122c56612a72.js";
import { $l as c, eu as l } from "./app-primary-1a9a7a89414a.js";
function u(
  e,
  {
    hostId: n,
    hydrateMissingAncestors: i = !1,
    parentConversationId: c,
    selectedConversationId: d,
  },
) {
  if (d === c) return !1;
  let f = new Set(),
    p = d;
  for (; p !== c; ) {
    if (f.has(p) || e.get(a, n).includes(p)) return !1;
    f.add(p);
    let m = e.get(r, p);
    if (m != null && m !== n) return !1;
    let h = e.get(o, p),
      g = h ? e.get(s, p) : null;
    if (!h || g == null) {
      let r = e.get(s, d);
      if (e.get(o, d) && r != null && r !== c) {
        let t = e.get(l, { conversationId: c, hostId: n });
        if (
          t?.descendantThreads.some((e) => e.id === d) !== !0 &&
          (!i || t?.isComplete === !0)
        )
          return !1;
      }
      return t(e, n)
        .hydrateBackgroundThreads([p], {
          includeTurns: !1,
          refreshExisting: !0,
        })
        .then(() =>
          !e.get(o, p) || e.get(s, p) == null
            ? !1
            : u(e, {
                hostId: n,
                hydrateMissingAncestors: i,
                parentConversationId: c,
                selectedConversationId: d,
              }),
        );
    }
    p = g;
  }
  return !0;
}
function d() {
  return (d = e(() => {
    (n(), i(), c());
  }))();
}
export { u as n, d as t };
//# sourceMappingURL=verify-descendant-d3b68582ee5f.js.map
