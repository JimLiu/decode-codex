require("./rolldown-runtime-CPUxUITh.js");
const e = require("./bootstrap-CXJAEjVI.js");
function t(t, n, r, i) {
  let a = e.Na(t, (e) => e.turnId === n);
  a != null &&
    (a.aeonAssistantMessageStartedAtMsById = {
      ...a.aeonAssistantMessageStartedAtMsById,
      [r]: i,
    });
}
exports.recordAeonAssistantMessageDelivery = t;
//# sourceMappingURL=record-aeon-assistant-message-delivery-Cn3D52Wo.js.map
