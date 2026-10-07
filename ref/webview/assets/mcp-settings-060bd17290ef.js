import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  GD as a,
  WD as o,
  aO as s,
  sO as c,
} from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./plugins-settings-9d5c3f603c0d.js";
function d() {
  let e = (0, f.c)(1),
    n;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, p.jsx)(s, {
          title: (0, p.jsx)(o, { slug: `mcp-settings` }),
          subtitle: (0, p.jsx)(t, {
            id: `settings.section.mcp-settings.subtitle`,
            defaultMessage: `Connect external tools and data sources`,
            description: `Subtitle for MCP settings section`,
          }),
          children: (0, p.jsx)(u, { manageOnly: !0 }),
        })),
        (e[0] = n))
      : (n = e[0]),
    n
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), n(), c(), a(), l(), (p = r()));
  }))();
}
m();
export { d as McpSettings };
//# sourceMappingURL=mcp-settings-060bd17290ef.js.map
