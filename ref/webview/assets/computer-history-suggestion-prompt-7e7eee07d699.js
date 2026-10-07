import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  f5t as r,
  i5t as i,
  vYt as a,
} from "./app-shared-122c56612a72.js";
import { Dht as o, Tht as s } from "./app-initial-69cd8dbddec5.js";
function c({ intl: e, memoryFilePath: t, suggestion: n }) {
  return s({
    defaultPrompt:
      n.type === `skill`
        ? e.formatMessage(
            {
              id: `settings.chronicle.history.createNamedSuggestedSkillPrompt`,
              defaultMessage: `Create a new "{name}" skill based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"`,
              description: `Prefilled conversation request for creating a named reusable skill from a Computer history suggestion`,
            },
            {
              name: n.name,
              request: n.description,
              memoryFilePath: t,
              paragraphBreak: `

`,
            },
          )
        : e.formatMessage(
            {
              id: `settings.chronicle.history.createNamedSuggestedAutomationPrompt`,
              defaultMessage: `Create a new "{name}" automation based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"{paragraphBreak}Use my local timezone and a new chat for scheduled runs.`,
              description: `Prefilled conversation request for creating a named automation from a Computer history suggestion`,
            },
            {
              name: n.name,
              request: n.description,
              memoryFilePath: t,
              paragraphBreak: `

`,
            },
          ),
    pluginDisplayName: e.formatMessage(l),
    pluginId: `${i}@${r}`,
  });
}
var l;
function u() {
  return (u = e(() => {
    (a(),
      n(),
      o(),
      (l = t({
        id: `settings.chronicle.history.pluginDisplayName`,
        defaultMessage: `Computer History`,
        description: `Display name of the Computer History plugin in a prefilled conversation mention`,
      })));
  }))();
}
export { c as n, u as r, l as t };
//# sourceMappingURL=computer-history-suggestion-prompt-7e7eee07d699.js.map
