import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  C5t as n,
  UTt as r,
  XI as i,
  ZI as a,
  ZTt as o,
  cdn as s,
  eA as c,
  hOt as l,
  jP as u,
  kP as d,
  ldn as f,
  oV as p,
  vOt as m,
  vYt as h,
} from "./app-shared-122c56612a72.js";
import {
  Lnn as g,
  Rnn as _,
  S4t as v,
  v4t as y,
} from "./app-initial-69cd8dbddec5.js";
async function b(e, r, i) {
  let o = t?.projectChatGptProvisioning;
  if (o == null) return;
  let s = l(e.get, n.LOCAL_PROJECTS);
  for (let t of Object.values(s ?? {})) {
    let n = e.get(a);
    if (n?.accountId !== r.accountId || n.userId !== r.userId) return;
    let s = t.retiredChatGptBacking ?? t.chatGptBacking;
    if (
      t.id.startsWith(`g-p-`) ||
      s == null ||
      s.accountId !== r.accountId ||
      s.userId !== r.userId ||
      (t.retiredChatGptBacking == null && i.has(s.projectId))
    )
      continue;
    let c = { ...s, localProjectId: t.id };
    try {
      (await o.retireMissing(c)).status === `retired` && x(e, c);
    } catch (e) {
      f.debug(`Linked project removal deferred`, {
        safe: {},
        sensitive: { error: e },
      });
    }
  }
}
function x(e, t) {
  let n = e.get(a);
  if (n?.accountId !== t.accountId || n.userId !== t.userId) return;
  (u(e, p(t.localProjectId), t.accountId, `deleted`),
    v(e, t.accountId, t.projectId));
  let r = e.get(o);
  (r?.projectId === t.projectId ||
    (r?.type === `local` && r.projectId === t.localProjectId)) &&
    _(e, null);
}
function S() {
  return (S = e(() => {
    (h(), y(), m(), g(), c(), r(), d(), s(), i());
  }))();
}
export { S as n, b as r, x as t };
//# sourceMappingURL=retirement-901b03db7058.js.map
