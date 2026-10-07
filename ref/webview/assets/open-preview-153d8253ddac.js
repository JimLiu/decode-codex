const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./resource-preview-tab-29f918b682cd.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
      "./resource-preview-f4df925d91b5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  ASt as n,
  CTt as r,
  OSt as i,
  Qun as a,
  dU as o,
  fMt as s,
  gMt as c,
  hMt as l,
  pMt as u,
  uU as d,
  yTt as f,
} from "./app-shared-122c56612a72.js";
import {
  Bgn as p,
  Ktt as m,
  Vgn as h,
  Ytt as g,
  oPn as _,
  rPn as v,
} from "./app-initial-69cd8dbddec5.js";
async function y(
  e,
  { hostId: t, threadId: i, server: o, target: s, title: c },
) {
  if (u(o)) return !1;
  if (s.type === `resource_link`) {
    let [n, { openMcpResourcePreview: r }] = await Promise.all([
      _(e, t, { server: o, uri: s.uri, threadId: i }),
      a(
        () => import(`./resource-preview-tab-29f918b682cd.js`),
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
        import.meta.url,
      ),
    ]);
    return (r(e, { resource: s, result: n }, c), !0);
  }
  let { data: f } = await e.query.getOrFetch(r, t),
    m = f.find(({ name: e }) => e === o);
  if (m == null) return !1;
  let h = l(m.tools),
    { tool: v } = n({
      server: o,
      toolScope: null,
      toolName: s.name,
      toolArguments: s.arguments,
      tools: h,
    }),
    y = v == null ? null : p(v);
  return (
    v != null &&
    y != null &&
    g(
      e,
      {
        hostId: t,
        server: o,
        serverTools: h,
        tool: v,
        toolScope: null,
        resourceUri: y,
        pluginId: m.pluginId,
        icon: d(m.serverInfo),
        title: c,
      },
      { sourceThreadId: i, toolArguments: s.arguments },
    ) != null
  );
}
function b() {
  return (b = e(() => {
    (c(), s(), i(), h(), v(), m(), f(), o(), t());
  }))();
}
b();
export { y as openFormPreview };
//# sourceMappingURL=open-preview-153d8253ddac.js.map
