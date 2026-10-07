import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ajt as t, cjt as n } from "./app-shared-122c56612a72.js";
import { i9t as r, n9t as i, t9t as a } from "./app-initial-69cd8dbddec5.js";
async function o({ pageId: e, checkpointId: n, streamKind: i, signal: o }) {
  for (let s = 0; s < 2; s += 1) {
    o.throwIfAborted();
    let c = await t.safeGet(
      `/pages/{page_id}/versions/{checkpoint_id}/checkpoint-bootstrap`,
      {
        parameters: {
          path: { page_id: e, checkpoint_id: n },
          query: { stream_kind: i, prefer_lite_checkpoint: !0 },
        },
        signal: o,
      },
    );
    if (c.page_id !== e || c.checkpoint?.checkpoint_id !== n)
      throw Error(`The requested Page checkpoint is unavailable`);
    let l = await r(c, o, s > 0, i);
    o.throwIfAborted();
    let u = l == null ? void 0 : a(l);
    if (u != null) return u.update;
    if (Date.parse(c.checkpoint.expires_at) > Date.now()) break;
  }
  throw Error(`The Page checkpoint could not be verified`);
}
function s() {
  return (s = e(() => {
    (i(), n());
  }))();
}
export { s as n, o as t };
//# sourceMappingURL=checkpoint-b4d8338061aa.js.map
