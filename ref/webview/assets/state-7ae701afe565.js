import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  R7t as r,
  TM as i,
  TNt as a,
  Uyt as o,
  ZA as s,
  Zyt as c,
  f7t as l,
  kqt as u,
  qA as d,
} from "./app-shared-122c56612a72.js";
import { KZ as f, YZ as p, nQ as m } from "./app-initial-69cd8dbddec5.js";
import { Dm as h, km as g } from "./app-primary-1a9a7a89414a.js";
var _, v;
function y() {
  return (y = e(() => {
    (l(),
      s(),
      p(),
      g(),
      n(),
      o(),
      u(),
      (_ = r(
        t,
        ({ get: e }) => {
          let t = e(m),
            n = e(f);
          if (
            t?.kind !== `codex` ||
            n?.sourceId !== t.sourceId ||
            n.accountId !== t.accountId
          )
            return [];
          let r = new Set(),
            a = n.conversationId ?? e(c, n.clientThreadId);
          a != null && r.add(a);
          for (let n of t.linkedTasks ?? [])
            (n.source === `mention` ||
              e(d, n.conversationId) ||
              e(i, { hostId: `local`, conversationId: n.conversationId }) !=
                null) &&
              r.add(n.conversationId);
          return [...r];
        },
        { isEqual: a },
      )),
      (v = r(
        t,
        ({ get: e }) => {
          let t = e(_).map((t) => e(h, t));
          return t.some((e) => e.unread || e.type === `error`)
            ? { type: `idle`, unread: !0 }
            : {
                type: t.some((e) => e.type === `loading`) ? `loading` : `idle`,
                unread: !1,
              };
        },
        { isEqual: (e, t) => e.type === t.type && e.unread === t.unread },
      )));
  }))();
}
export { _ as n, v as r, y as t };
//# sourceMappingURL=state-7ae701afe565.js.map
