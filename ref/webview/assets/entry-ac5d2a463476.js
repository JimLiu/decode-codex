const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./preview-45b1204c20e7.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./preview-e4d22276e03c.js",
      "./persistence-7e0befd25eff.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./library-file-download-16ba4737cabb.js",
      "./preview-4aea73c66f80.css",
      "./dialog-ce77c03f944a.js",
      "./observe-source-cards-415d794c8b97.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { FlashcardsPreview: e } = await import(
          `./preview-45b1204c20e7.js`
        );
        return { FlashcardsPreview: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
      import.meta.url,
    )
  ).FlashcardsPreview;
}
async function i() {
  return (
    await n(
      async () => {
        let { FlashcardsDialog: e } = await import(`./dialog-ce77c03f944a.js`);
        return { FlashcardsDialog: e };
      },
      __vite__mapDeps([12, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
      import.meta.url,
    )
  ).FlashcardsDialog;
}
async function a() {
  return (
    await n(
      async () => {
        let { observeFlashcardSourceCards: e } = await import(
          `./observe-source-cards-415d794c8b97.js`
        );
        return { observeFlashcardSourceCards: e };
      },
      __vite__mapDeps([13, 2, 1, 3, 5, 6, 7, 8, 9, 10]),
      import.meta.url,
    )
  ).observeFlashcardSourceCards;
}
function o() {
  return (o = e(() => {
    t();
  }))();
}
export { r as i, a as n, i as r, o as t };
//# sourceMappingURL=entry-ac5d2a463476.js.map
