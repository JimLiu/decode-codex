const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./visualization-sandbox-html-68f6d60df28a.js",
      "./visualization-sandbox-html-a346c9e58852.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./visualization-sandbox-config-6b6f7f81aeb3.js",
      "./protocol-b39afd30164c.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
import { l as r, n as i } from "./visualization-sandbox-config-6b6f7f81aeb3.js";
var a, o, s;
function c() {
  return (c = e(() => {
    (r(),
      t(),
      (a = `<!--__INLINE_VISUALIZATION_FRAGMENT__-->`),
      (o = {
        requiresReadySignal: !1,
        hasPaintGutter: !1,
        inlineMaxHeight: 600,
        csp: {
          ...i,
          resourceDomains: [
            ...i.resourceDomains,
            `https://cdn.tailwindcss.com`,
            `https://images.openai.com`,
          ],
        },
        async buildHtml(e, t, r) {
          let { getVisualizationSandboxHtml: i } = await n(
              async () => {
                let { getVisualizationSandboxHtml: e } = await import(
                  `./visualization-sandbox-html-68f6d60df28a.js`
                );
                return { getVisualizationSandboxHtml: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            ),
            o = r.replace(/[^a-zA-Z0-9-]/g, ``) || `en`,
            s;
          if (/<!doctype\b|<html[\s>]/i.test(e)) {
            let t =
              e.match(/<\/body\s*>(?=\s*(?:<\/html\s*>)?\s*$)/i) ??
              e.match(/<\/html\s*>\s*$/i);
            if (t?.index == null) s = `${e}\n${a}`;
            else {
              let n = t.index;
              s = [e.slice(0, n), a, e.slice(n)].join(`
`);
            }
          } else
            s = `<!doctype html>
<html lang="${o}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body{margin:0}</style>
</head>
<body>${e}${a}</body>
</html>`;
          return i(``, {
            ...t,
            innerKit: s,
            lockDocumentOverflow: !1,
            styles: ``,
            syncHostStyles: !1,
          });
        },
      }),
      (s = { ...o, csp: { ...o.csp, disableNetworkRequests: !0 } }));
  }))();
}
export { o as n, s as r, c as t };
//# sourceMappingURL=document-c1dbf2188913.js.map
