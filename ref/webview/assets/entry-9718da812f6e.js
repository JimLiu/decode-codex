const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./wingman-voice-nux-17a6d71fdc2e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./timing-signals-86861dc5de38.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { WingmanVoiceNux: e } = await import(
          `./wingman-voice-nux-17a6d71fdc2e.js`
        ).then((e) => (e.t(), e.n));
        return { WingmanVoiceNux: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
      import.meta.url,
    )
  ).WingmanVoiceNux;
}
function i() {
  return (i = e(() => {
    t();
  }))();
}
i();
export { r as loadWingmanVoiceNux };
//# sourceMappingURL=entry-9718da812f6e.js.map
