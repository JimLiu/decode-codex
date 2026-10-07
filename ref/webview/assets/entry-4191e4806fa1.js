const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./voice-dsp-d05a892e8b1c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./timing-signals-86861dc5de38.js",
      "./contracts-96b363340ff1.js",
      "./preferences-61543bcbfcd9.js",
      "./dsp-d87849a08e87.js",
      "./silero-vad-a0a5be0ef8bf.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { initializeVoiceDsp: e } = await import(
          `./voice-dsp-d05a892e8b1c.js`
        );
        return { initializeVoiceDsp: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
      import.meta.url,
    )
  ).initializeVoiceDsp();
}
async function i(e) {
  let { preloadSileroVoiceActivityDetector: t } = await n(
    async () => {
      let { preloadSileroVoiceActivityDetector: e } = await import(
        `./silero-vad-a0a5be0ef8bf.js`
      );
      return { preloadSileroVoiceActivityDetector: e };
    },
    __vite__mapDeps([10, 1, 2, 3]),
    import.meta.url,
  );
  return t(e);
}
function a() {
  return (a = e(() => {
    t();
  }))();
}
a();
export { r as loadVoiceDsp, i as preloadSileroVoiceActivityDetector };
//# sourceMappingURL=entry-4191e4806fa1.js.map
