import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BUt as n,
  MKt as r,
  Qpt as i,
  UUt as a,
  VUt as o,
  ZRt as s,
  nMt as c,
  tWt as l,
} from "./app-shared-122c56612a72.js";
import { t as u } from "./src-fedac4a6fc4d.js";
function d(e, t) {
  return {
    removedCount: e.filter((e) => !t.includes(e)).length,
    addedCount: t.filter((t) => !e.includes(t)).length,
  };
}
function f(e, n, r, i, o) {
  try {
    t(e, l, {
      action: n,
      kind:
        r === `site`
          ? a.CODEX_PROFILE_PIN_KIND_SITE
          : a.CODEX_PROFILE_PIN_KIND_SKILL,
      entryPoint: i,
      pageScope: o,
    });
  } catch {}
}
function p(e, r, i, s) {
  let { removedCount: l, addedCount: u } = d(
    r.filter((e) => e.kind === `site`).map((e) => e.artifact_id),
    i.filter((e) => e.kind === `site`).map((e) => e.artifact_id),
  );
  for (let [r, i] of [
    [l, n.CODEX_PROFILE_PIN_ACTION_UNPIN],
    [u, n.CODEX_PROFILE_PIN_ACTION_PIN],
  ])
    if (r !== 0)
      try {
        t(e, o, {
          count: c(r),
          action: i,
          entryPoint: s,
          kind: a.CODEX_PROFILE_PIN_KIND_SITE,
        });
      } catch {}
}
function m() {
  return (m = e(() => {
    (i(), r(), u(), s());
  }))();
}
export { p as n, f as r, m as t };
//# sourceMappingURL=pin-analytics-65b5da507dbc.js.map
