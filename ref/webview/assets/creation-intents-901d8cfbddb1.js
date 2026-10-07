import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  DCt as n,
  OCt as r,
  cdn as i,
  eA as a,
  ldn as o,
} from "./app-shared-122c56612a72.js";
import { KE as s, WE as c, qE as l } from "./app-initial-69cd8dbddec5.js";
async function u(e) {
  if (t?.pageCreationIntents == null)
    throw Error(`native_page_creation_storage_unavailable`);
  await t.pageCreationIntents.update({ kind: `save`, entry: e });
}
async function d(e, n) {
  if (t?.pageCreationIntents == null)
    throw Error(`native_page_creation_storage_unavailable`);
  await t.pageCreationIntents.update({
    kind: `progress`,
    accountId: e.accountId,
    userId: e.userId,
    localPageId: e.localPageId,
    progress: n,
  });
}
async function f(e, n, r) {
  if (t?.pageCreationIntents == null)
    throw Error(`native_page_creation_storage_unavailable`);
  await t.pageCreationIntents.update({
    kind: n,
    accountId: e.accountId,
    userId: e.userId,
    localPageId: e.localPageId,
    updateIds: r,
  });
}
async function p(e) {
  try {
    return (
      t?.pageCreationIntents != null &&
      (await t.pageCreationIntents.update({
        kind: `forget`,
        accountId: e.accountId,
        userId: e.userId,
        localPageId: e.localPageId,
      }),
      !0)
    );
  } catch (e) {
    return (
      o.warning(`Could not remove completed Page creation intent`, {
        safe: {},
        sensitive: { error: e },
      }),
      !1
    );
  }
}
var m;
function h() {
  return (h = e(() => {
    (s(),
      a(),
      i(),
      n(),
      (m = r(c, [], { coerceStoredValue: (e) => l.parse(e) })));
  }))();
}
export { u as a, m as i, p as n, d as o, h as r, f as t };
//# sourceMappingURL=creation-intents-901d8cfbddb1.js.map
