const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./voice-personalization-dialog-a9e7894c60bd.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./voice-configuration-manager-79167dc4b378.js",
      "./command-state-3569c152063f.js",
      "./preferences-61543bcbfcd9.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { VoicePersonalizationDialog: e } = await import(
          `./voice-personalization-dialog-a9e7894c60bd.js`
        );
        return { VoicePersonalizationDialog: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
      import.meta.url,
    )
  ).VoicePersonalizationDialog;
}
function i() {
  return (i = e(() => {
    t();
  }))();
}
i();
export { r as loadVoicePersonalizationDialog };
//# sourceMappingURL=personalization-entry-85c342416a75.js.map
