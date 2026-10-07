const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./code-block-execution-c413a14f764d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./connect-code-execution-sandbox-7eb559c3a23c.js",
      "./code-execution-account-policy-998131fa621e.js",
      "./ansi-block-52df2c23f06a.js",
      "./ansi-block-cecb2c03ae9a.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
async function r() {
  return (
    await n(
      async () => {
        let { CodeBlockExecution: e } = await import(
          `./code-block-execution-c413a14f764d.js`
        );
        return { CodeBlockExecution: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
      import.meta.url,
    )
  ).CodeBlockExecution;
}
function i() {
  return (i = e(() => {
    t();
  }))();
}
i();
export { r as loadCodeBlockExecution };
//# sourceMappingURL=entry-582ce2638eec.js.map
