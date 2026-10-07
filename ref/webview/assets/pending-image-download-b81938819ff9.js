import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  Ndn as r,
  Rdn as i,
  cdn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { dc as s, gTn as c, nTn as l } from "./app-initial-69cd8dbddec5.js";
async function u({ hasPaidSubscription: e, intl: t, signal: n }) {}
function d() {
  return (d = e(() => {
    (o(),
      c(),
      s(),
      l(),
      a(),
      i({
        asset: i({
          asset_pointer: t().min(1),
          content_type: r(`image_asset_pointer`),
          width: n(),
          height: n(),
          size_bytes: n(),
        }),
        conversationId: t().optional(),
        createdAt: n(),
      }));
  }))();
}
d();
export { u as resumePendingCheckoutImageDownload };
//# sourceMappingURL=pending-image-download-b81938819ff9.js.map
