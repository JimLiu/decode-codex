const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./inline-impl-2832f9c87288.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./execution-policy-status-2fbfef995a89.js",
      "./code-execution-account-policy-998131fa621e.js",
      "./visualization-sandbox-config-6b6f7f81aeb3.js",
      "./visualization-directive-renderer-f64835261f70.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./protocol-b39afd30164c.js",
      "./visualization-theme-5e6eb0bf8790.js",
      "./visualization-sandbox-runtime-30e5d8c64c31.js",
      "./visualization-sandbox-broker-30740590b735.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  TE as r,
  eln as i,
  wE as a,
} from "./app-shared-122c56612a72.js";
import { Gi as o, Ki as s } from "./app-initial-69cd8dbddec5.js";
var c, l;
function u() {
  return (u = e(() => {
    (a(),
      s(),
      (c = i()),
      t(),
      (l = r(
        async () =>
          (
            await n(
              async () => {
                let { InlineAppBlock: e } = await import(
                  `./inline-impl-2832f9c87288.js`
                );
                return { InlineAppBlock: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
              ]),
              import.meta.url,
            )
          ).InlineAppBlock,
        { errorFallback: (0, c.jsx)(o, {}) },
      )));
  }))();
}
export { u as n, l as t };
//# sourceMappingURL=inline-667f3ab7a373.js.map
