const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./editor-98a9a024e6f2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./editor-placeholder-b954a25ec981.js",
      "./appearance-picker-button-47dcb5f57f2c.js",
      "./card-carousel-scroll-33171fac1dbf.js",
      "./chooser-state-8d3432e18f7e.js",
      "./use-avatar-options-9bafc55f700c.js",
      "./save-character-ef7f1a34fea5.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qcn as n,
  Qun as r,
  TE as i,
  eln as a,
  wE as o,
} from "./app-shared-122c56612a72.js";
import { U2 as s } from "./app-initial-69cd8dbddec5.js";
import { n as c, t as l } from "./editor-placeholder-b954a25ec981.js";
function u() {
  let e = s();
  if (!(e == null || typeof document > `u`)) {
    p.prefetch();
    for (let t of [`mjs`, `wasm`, `data`])
      (0, d.preload)(
        new URL(
          `../runtime/orbit-characters.${t}`,
          new URL(e, document.baseURI),
        ).href,
        { as: `fetch`, crossOrigin: `anonymous` },
      );
  }
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = n()),
      o(),
      c(),
      (f = a()),
      t(),
      (p = i(
        () =>
          r(
            () =>
              import(`./editor-98a9a024e6f2.js`).then((e) => e.CharacterEditor),
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
            import.meta.url,
          ),
        {
          suspendToParent: !0,
          errorFallback: ({ title: e, footer: t, onCreatePet: n }) =>
            (0, f.jsx)(l, { title: e, footer: t, onCreatePet: n, error: !0 }),
        },
      )));
  }))();
}
export { m as n, u as r, p as t };
//# sourceMappingURL=editor-lazy-ac493c1b214e.js.map
