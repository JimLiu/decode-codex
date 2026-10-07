import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AOt as t,
  COt as n,
  EOt as r,
  FW as i,
  SOt as a,
  bW as o,
  kOt as s,
  l0t as c,
  vYt as l,
} from "./app-shared-122c56612a72.js";
import {
  a as u,
  n as d,
} from "./new-chat-page-suggestions-eligibility-579c9bb94ff3.js";
async function f({ hostId: e, queryClient: r, refreshAppsList: i }) {
  let s = r.getQueriesData({ queryKey: [`apps`, `list`, e] }),
    l = s.some(([, e]) => e != null) ? s.flatMap(([, e]) => e ?? []) : void 0,
    [u] = await Promise.all([i(), t(r, o)]);
  return p({ previousApps: l, nextApps: u })
    ? (await t(r, d(e)),
      await Promise.all(
        h.map((t) =>
          a(`ambient-suggestions-refresh`, {
            params: {
              domain: t,
              hostId: e,
              projectRoot: c(`~`),
              mode: `first-plugin-connect`,
            },
          }),
        ),
      ),
      await Promise.all([
        r.invalidateQueries({ queryKey: n(`ambient-suggestions`) }),
        r.invalidateQueries({ queryKey: n(`ambient-suggestions-refresh`) }),
      ]),
      u)
    : u;
}
function p({ previousApps: e, nextApps: t }) {
  return e != null && !e.some(m) && t.some(m);
}
function m(e) {
  return e.isAccessible && e.isEnabled;
}
var h;
function g() {
  return (g = e(() => {
    (l(), u(), s(), r(), i(), (h = [null, `science`]));
  }))();
}
export { f as n, g as t };
//# sourceMappingURL=first-app-connect-ambient-suggestions-6cea5830a4bb.js.map
