import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cdn as t, ldn as n } from "./app-shared-122c56612a72.js";
import { a as r } from "./app-primary-1a9a7a89414a.js";
import { a as i, n as a, r as o } from "./state-7d3463b02a5f.js";
async function s(e, t, o) {
  if (e.get(r) !== t.accountId) return;
  let s = a([t.item])[0];
  s != null &&
    t.item.destination_metadata?.type === `connector` &&
    (await i(e, t.hostId, s, o, t.entrypoint).catch((e) => {
      n.warning(`Failed to record Home connector suggestion outcome`, {
        safe: { outcome: o },
        sensitive: { error: e },
      });
    }));
}
function c() {
  return (c = e(() => {
    (t(), o());
  }))();
}
c();
export { s as recordHomeConnectorSuggestionOutcome };
//# sourceMappingURL=action-a0c23cc00322.js.map
