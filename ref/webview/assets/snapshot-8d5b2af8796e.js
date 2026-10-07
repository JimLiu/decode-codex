import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $ht as t, Zht as n } from "./app-shared-122c56612a72.js";
import { m as r, n as i, p as a, t as o } from "./workbook-6948ac8b06bb.js";
import { pKn as s, wKn as c, yKn as l } from "./app-initial-69cd8dbddec5.js";
async function u(e, n) {
  n.throwIfAborted();
  let { document: r, assets: i } = e,
    l = r.kind === `presentation` ? a.create() : o.create();
  try {
    l.loadInitialCrdtStateV2(
      c([r.checkpointCrdtState, ...r.updates.map((e) => e.bytes)]),
    );
    let e = new Map(i.map((e) => [e.sha256, e.dataBase64]));
    return (
      await l.recordAsync(async () => {
        for (let n of l.getImageAssetItems()) {
          let r = /^artifact-session-asset:sha256:([0-9a-f]{64})$/.exec(
            n.uri ?? ``,
          )?.[1];
          if (r != null) {
            let t = e.get(r);
            if (t == null) throw Error(`artifact_handoff_asset_missing`);
            n.uri = `data:${n.contentType};base64,${t}`;
          } else
            !n.uri &&
              n.dataByteLength > 0 &&
              (n.uri = `data:${n.contentType};base64,${t(n.data)}`);
        }
      }),
      n.throwIfAborted(),
      t(s(l.getCrdtDoc()))
    );
  } finally {
    l.getCrdtDoc().destroy();
  }
}
function d() {
  return (d = e(() => {
    (r(), i(), l(), n());
  }))();
}
d();
export { u as createPageHandoffUpdate };
//# sourceMappingURL=snapshot-8d5b2af8796e.js.map
