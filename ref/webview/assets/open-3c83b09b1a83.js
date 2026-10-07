import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  eA as n,
  kqt as r,
  lkt as i,
  mkt as a,
  pz as o,
  rz as s,
} from "./app-shared-122c56612a72.js";
import {
  D5t as c,
  Gin as l,
  H5t as u,
  Jen as d,
  Win as f,
  bk as p,
  ei as m,
  vk as h,
} from "./app-initial-69cd8dbddec5.js";
import { r as g } from "./state-c0a0eca9583b.js";
async function _(e, n, r) {
  let a = e.get(d),
    s = e.get(i);
  if (
    a == null ||
    s == null ||
    n.hostId !== `local` ||
    !e.get(o) ||
    t.artifactSessions == null
  )
    return !1;
  let c = await m(e, { ...n, accountId: a, userId: s }).catch(() => null);
  return (
    c != null &&
    p(e, c.pageId, {
      title: c.title,
      target: r.target,
      revealAndFocus:
        r.revealAndFocus === `if-created`
          ? f(e, `space-page:${a}:${e.get(u, c.pageId)}`) == null
          : r.revealAndFocus,
    })
  );
}
function v() {
  return (v = e(() => {
    (a(), n(), r(), l(), s(), h(), c(), g());
  }))();
}
v();
export { _ as openSharedArtifactPage };
//# sourceMappingURL=open-3c83b09b1a83.js.map
