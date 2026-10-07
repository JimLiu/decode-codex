import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = { min: 0, max: 4, step: 1, defaultValue: 0 }),
      (n = (e) => {
        let n = Number.isFinite(e.stepIndex)
          ? Math.round(e.stepIndex ?? t.defaultValue)
          : t.defaultValue;
        return {
          initial_goal:
            e.initial_goal === `authenticity`
              ? `authenticity`
              : `confidentiality`,
          stepIndex: Math.min(t.max, Math.max(t.min, n)),
        };
      }),
      (r = (e) =>
        e === `confidentiality`
          ? {
              senderOperation: `encrypt`,
              senderKeyOwner: `recipient`,
              senderKeyType: `public`,
              artifact: `ciphertext`,
              recipientOperation: `decrypt`,
              recipientKeyOwner: `recipient`,
              recipientKeyType: `private`,
              outcome: `confidentiality`,
            }
          : {
              senderOperation: `sign`,
              senderKeyOwner: `sender`,
              senderKeyType: `private`,
              artifact: `message-and-signature`,
              recipientOperation: `verify`,
              recipientKeyOwner: `sender`,
              recipientKeyType: `public`,
              outcome: `authenticity-and-integrity`,
            }));
  }))();
}
export { n as i, r as n, i as r, t };
//# sourceMappingURL=model-d30b7c46ced0.js.map
