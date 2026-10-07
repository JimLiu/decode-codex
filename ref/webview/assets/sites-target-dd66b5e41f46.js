import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hdn as n,
  Oin as r,
  Rdn as i,
  Tdn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
function s(e, t) {
  let n = c.safeParse({
    accountId: e.get(`site_account`),
    libraryFileId: e.get(`site_library_file`),
    fileName: e.get(`site_file_name`),
    branchMessageId: t,
    temporaryChat:
      e.get(`temporary-chat`) === `true` ||
      e.get(`training_disabled`) === `true`,
  });
  return n.success ? n.data : null;
}
var c, l, u;
function d() {
  return (d = e(() => {
    (r(),
      o(),
      (c = i({
        accountId: n().min(1).max(512),
        libraryFileId: n().min(1).max(512),
        fileName: n().min(1).max(512),
        branchMessageId: n().min(1).max(512),
        temporaryChat: a(),
      })),
      (l = t({
        temporary: {
          id: `sitesPreview.handoff.error.temporary`,
          defaultMessage: `Save this temporary conversation before continuing your website in Work`,
          description: `Error in the Sites checkout-return dialog when the source was a temporary chat. Work is the product mode name.`,
        },
        unavailable: {
          id: `sitesPreview.handoff.error.unavailable`,
          defaultMessage: `Work with Sites isn’t available in this account yet. If you just upgraded, refresh the page and try again.`,
          description: `Error in the Sites checkout-return dialog when the current personal plan, Work access, or Sites access is unavailable.`,
        },
        pluginUnavailable: {
          id: `sitesPreview.handoff.error.pluginUnavailable`,
          defaultMessage: `The Sites plugin isn’t available in Work right now. Refresh the page and try again.`,
          description: `Error in the Sites checkout-return dialog when Sites is missing from the apps available in Work mode.`,
        },
        sourceChanged: {
          id: `sitesPreview.handoff.error.sourceChanged`,
          defaultMessage: `This preview has changed or is no longer available. Return to the conversation, open the latest preview, and try again.`,
          description: `Error toast for an incomplete or invalid Sites checkout-return URL. No new task has been started.`,
        },
        failed: {
          id: `sitesPreview.handoff.error.failed`,
          defaultMessage: `Couldn’t continue this preview in Work. Return to the preview and try again.`,
          description: `Inline error in the Sites checkout-return confirmation dialog when preparing or submitting the new Work task fails.`,
        },
        accountChanged: {
          id: `sitesPreview.handoff.error.accountChanged`,
          defaultMessage: `Switch back to the account where you created this preview to continue`,
          description: `Inline error in the Sites checkout-return dialog when the active account no longer matches the preview’s account.`,
        },
      })),
      (u = class extends Error {
        reason;
        constructor(e) {
          (super(e), (this.reason = e), (this.name = `SitesHandoffError`));
        }
      }));
  }))();
}
export { l as i, s as n, d as r, u as t };
//# sourceMappingURL=sites-target-dd66b5e41f46.js.map
