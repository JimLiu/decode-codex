import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Pkt as r,
  f7t as i,
  v9t as a,
  zkt as o,
} from "./app-shared-122c56612a72.js";
import { o as s } from "./shared-snapshot-asset-reference-33214426cc96.js";
async function c(e, t) {
  let n = await o(),
    r = { ...t.headers };
  return fetch(s(e), {
    ...t,
    headers:
      n == null
        ? r
        : {
            Authorization: `Bearer ${n.accessToken}`,
            ...(n.accountId == null
              ? {}
              : { "ChatGPT-Account-Id": n.accountId }),
            ...r,
          },
  });
}
function l() {
  return (l = e(() => {
    r();
  }))();
}
var u;
function d() {
  return (d = e(() => {
    (i(), n(), (u = a(`SharedSnapshotAssetScope`, { parent: t })));
  }))();
}
export { l as i, d as n, c as r, u as t };
//# sourceMappingURL=shared-snapshot-asset-scope-6d63456cc326.js.map
