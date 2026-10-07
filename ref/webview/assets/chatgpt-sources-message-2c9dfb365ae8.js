import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Ein as n, Oin as r } from "./app-shared-122c56612a72.js";
var i, a, o, s;
function c() {
  return (c = e(() => {
    (r(),
      (i = n({
        id: `chatgptConversations.summaryPanel.sources.title`,
        defaultMessage: `Sources`,
        description: `Title for the sources section in the ChatGPT summary panel`,
      })),
      (a = t({
        links: {
          id: `chatgptConversations.sources.category.links`,
          defaultMessage: `Links`,
          description: `Heading and accessible list label for suggested navigation links in the ChatGPT Sources panel`,
        },
        more: {
          id: `chatgptConversations.sources.category.more`,
          defaultMessage: `More`,
          description: `Heading and accessible list label for additional search results that were not cited in the ChatGPT answer, below its cited sources`,
        },
        apps: {
          id: `chatgptConversations.sources.category.apps`,
          defaultMessage: `Apps`,
          description: `Heading and accessible list label for connected app sources in a ChatGPT Sources side panel`,
        },
        files: {
          id: `chatgptConversations.sources.category.files`,
          defaultMessage: `Files`,
          description: `Heading and accessible list label for file sources in a ChatGPT Sources side panel`,
        },
        memory: {
          id: `chatgptConversations.sources.category.memory`,
          defaultMessage: `Memory`,
          description: `Heading and accessible list label for remembered information and past conversations in a ChatGPT Sources side panel`,
        },
        skills: {
          id: `chatgptConversations.sources.category.skills`,
          defaultMessage: `Skills`,
          description: `Heading and accessible list label for skill sources in a ChatGPT Sources side panel`,
        },
        web: {
          id: `chatgptConversations.sources.category.web`,
          defaultMessage: `Web`,
          description: `Heading and accessible list label for cited websites in a ChatGPT Sources side panel`,
        },
      })),
      (o = t({
        plugin: {
          id: `chatgptConversations.sources.skill.attribution.plugin`,
          defaultMessage: `Plugin`,
          description: `Attribution label for a ChatGPT Sources row backed by a plugin skill`,
        },
        skill: {
          id: `chatgptConversations.sources.skill.attribution.skill`,
          defaultMessage: `Skill`,
          description: `Attribution label for a ChatGPT Sources row backed by a skill`,
        },
      })),
      (s = t({
        userInstructions: {
          id: `chatgptConversations.sources.memory.attribution.userInstructions`,
          defaultMessage: `Custom instructions`,
          description: `Attribution label for a ChatGPT Sources row backed by the user's account custom instructions`,
        },
        userMemory: {
          id: `chatgptConversations.sources.memory.attribution.userMemory`,
          defaultMessage: `Saved memory`,
          description: `Attribution label for a ChatGPT Sources row backed by a saved account memory`,
        },
        generalMemory: {
          id: `chatgptConversations.sources.memory.attribution.generalMemory`,
          defaultMessage: `Memory`,
          description: `Attribution label for a ChatGPT Sources row backed by general account memory context`,
        },
      })));
  }))();
}
export { c as a, i, o as n, a as r, s as t };
//# sourceMappingURL=chatgpt-sources-message-2c9dfb365ae8.js.map
