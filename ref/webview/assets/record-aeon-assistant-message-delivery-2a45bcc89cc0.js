import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { aln as t, oln as n } from "./app-shared-122c56612a72.js";
function r(e, n, r, i) {
  let a = t(e, (e) => e.turnId === n);
  a != null &&
    (a.aeonAssistantMessageStartedAtMsById = {
      ...a.aeonAssistantMessageStartedAtMsById,
      [r]: i,
    });
}
function i() {
  return (i = e(() => {
    n();
  }))();
}
i();
export { r as recordAeonAssistantMessageDelivery };
//# sourceMappingURL=record-aeon-assistant-message-delivery-2a45bcc89cc0.js.map
