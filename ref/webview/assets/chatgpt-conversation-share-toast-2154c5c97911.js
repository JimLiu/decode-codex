const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-6857adffd3af.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  IKt as n,
  Nin as r,
  Oin as i,
  Qun as a,
  RKt as o,
  UPt as s,
  YPt as c,
  eln as l,
  ikt as u,
  mkt as d,
} from "./app-shared-122c56612a72.js";
import { Uln as f, Vln as p } from "./app-initial-69cd8dbddec5.js";
function m(e, t, n) {
  let i = e.get(c).success(
    n
      ? (0, h.jsx)(r, {
          id: `chatgptConversations.share.workspaceLinkCopied`,
          defaultMessage: `Link copied to your clipboard`,
          description: `Success toast after copying a conversation link restricted to workspace members`,
        })
      : (0, h.jsx)(r, {
          id: `chatgptConversations.share.publicLinkCopied`,
          defaultMessage: `Public link copied`,
          description: `Success toast after publishing and copying a public conversation link`,
        }),
    {
      id: `chatgpt-conversation-share-copied`,
      actionPlacement: `inline`,
      variant: `chatgptSuccess`,
      duration: 5,
      position: `top-center`,
      description: n
        ? (0, h.jsx)(r, {
            id: `chatgptConversations.share.workspaceAudience`,
            defaultMessage: `Links are visible to workspace members only`,
            description: `Share confirmation explaining that only workspace members can view the copied conversation link`,
          })
        : (0, h.jsx)(r, {
            id: `chatgptConversations.share.publicAudienceWithLearnMore`,
            defaultMessage: `Anyone with the link can view this conversation. <learnMore>Learn more</learnMore>`,
            description: `Share confirmation explaining public access, with a link to the shared links help article`,
            values: {
              learnMore: (e) =>
                (0, h.jsx)(p, {
                  className: `text-inherit underline`,
                  href: `https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq`,
                  initiator: `open_in_browser_bridge`,
                  children: e,
                }),
            },
          }),
      primaryAction:
        t == null
          ? void 0
          : {
              label: (0, h.jsx)(r, {
                id: `chatgptConversations.share.manageLinks`,
                defaultMessage: `Manage links`,
                description: `Action in the conversation link copied toast that opens the shared links management dialog`,
              }),
              onClick: async () => {
                i.close();
                let { SharedLinksModal: n } = await a(
                  async () => {
                    let { SharedLinksModal: e } = await import(
                      `./dialog-6857adffd3af.js`
                    );
                    return { SharedLinksModal: e };
                  },
                  __vite__mapDeps([0, 1, 2, 3, 4, 5]),
                  import.meta.url,
                );
                e.get(u) === t && o(e, n, { accountId: t });
              },
            },
    },
  );
}
var h;
function g() {
  return (g = e(() => {
    (i(), d(), f(), n(), s(), (h = l()), t());
  }))();
}
g();
export { m as showConversationShareCopiedToast };
//# sourceMappingURL=chatgpt-conversation-share-toast-2154c5c97911.js.map
