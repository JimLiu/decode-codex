const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./viewer-d225b5d36b8e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Iet as n,
  M$ as r,
  P$ as i,
  Qun as a,
  TE as o,
  eln as s,
  ikt as c,
  l1t as l,
  lkt as u,
  mkt as d,
  vYt as f,
  vtt as p,
  wE as m,
} from "./app-shared-122c56612a72.js";
import {
  Gin as h,
  Ian as g,
  Int as _,
  Kin as v,
  Lan as y,
  Uin as b,
  Win as x,
  _nt as S,
} from "./app-initial-69cd8dbddec5.js";
function C({ open: e }) {
  return y(`mcp-source`, w, {
    defaultState: () => ({ mcpAppId: l() }),
    dispose: (e, t) => {
      (e.queryClient.removeQueries({
        queryKey: [`mcp-source-viewer`, t.mcpAppId],
        exact: !0,
      }),
        _(e, t.mcpAppId));
    },
    isAvailable: (e) => r(e.value) != null,
    open: e,
  });
}
var w;
function T() {
  return (T = e(() => {
    (f(),
      g(),
      m(),
      S(),
      i(),
      t(),
      (w = o(async () => {
        let { McpSourceViewer: e } = await a(
          async () => {
            let { McpSourceViewer: e } = await import(
              `./viewer-d225b5d36b8e.js`
            );
            return { McpSourceViewer: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        );
        return e;
      })));
  }))();
}
function E(e, t) {
  let r = `mcp-source:${encodeURIComponent(t.id)}`,
    i = x(e, r) ?? `right`,
    a = b(i);
  if (e.get(a.tabById$, r) != null) {
    (a.activateTab(e, r), v(e, i));
    return;
  }
  let o = new AbortController(),
    s = e.get(c),
    l = e.get(u),
    d;
  (a.openTab(e, O, {
    id: r,
    title: t.title,
    icon: (0, D.jsx)(n, {}),
    revealAndFocus: !0,
    canUndoClose: () => !1,
    props: { source: t, signal: o.signal },
    onClose: () => {
      (d?.(), o.abort());
    },
  }),
    v(e, i),
    (d = e.watch((t) => {
      if (t.get(c) !== s || t.get(u) !== l) {
        let t = x(e, r);
        t != null && b(t).closeTab(e, r);
      }
    })));
}
var D, O;
function k() {
  return (k = e(() => {
    (d(), p(), T(), h(), (D = s()), (O = C({ open: E })));
  }))();
}
k();
export { E as openMcpSourceCitation };
//# sourceMappingURL=open-579cfaae7b2d.js.map
