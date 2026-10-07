import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
function r(e, t) {
  return e.formatMessage(a[t instanceof i ? t.reason : `failed`]);
}
var i, a;
function o() {
  return (o = e(() => {
    (n(),
      (i = class extends Error {
        reason;
        constructor(e) {
          (super(e), (this.reason = e));
        }
      }),
      (a = t({
        accountChanged: {
          id: `sitesPreview.publish.accountChanged`,
          defaultMessage: `Switch back to the account that created this preview to continue`,
          description: `Error when a website preview handoff belongs to a different account`,
        },
        temporary: {
          id: `sitesPreview.publish.temporary`,
          defaultMessage: `Save your website in a regular chat before continuing in Work`,
          description: `Error when publishing a Sites preview from a temporary chat. Work is a product mode name.`,
        },
        unavailable: {
          id: `sitesPreview.publish.unavailable`,
          defaultMessage: `Work isn’t available for this account yet. Try again in a moment`,
          description: `Error when the paid subscription or Work access is not ready for a website preview handoff`,
        },
        pluginUnavailable: {
          id: `sitesPreview.publish.pluginUnavailable`,
          defaultMessage: `Sites isn’t available right now. Try again in a moment`,
          description: `Error when the Sites plugin cannot be selected for the new Work task`,
        },
        failed: {
          id: `sitesPreview.publish.failed`,
          defaultMessage: `Couldn’t continue your website in Work. Try again`,
          description: `Error after a saved website preview could not start a Work task. The user can retry.`,
        },
      })));
  }))();
}
export { r as n, o as r, i as t };
//# sourceMappingURL=handoff-error-87ffa85cc0a1.js.map
