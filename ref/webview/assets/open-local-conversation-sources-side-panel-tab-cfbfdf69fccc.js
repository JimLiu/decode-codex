const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./local-conversation-sources-side-panel-tab-cfde8eaa7266.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./local-conversation-webmcp-tools-model-fb67ed40a1ae.js",
      "./webmcp-tool-calls-c34b9d6a0090.js",
      "./use-local-conversation-sources-e81002b5c2be.js",
      "./local-conversation-summary-panel-sources-model-4b35025d3eda.js",
      "./mcp-tool-activity-label-4ef22769737d.js",
      "./mcp-app-analytics-7a30d3890ba8.js",
      "./mcp-tool-item-content-3131ce5ea11d.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./resource-27ea7383abad.js",
      "./elicitation-events-c23f450365f5.js",
      "./chatgpt_tasks-da186264c842.js",
      "./analytics-c2d2eed3ffa7.js",
      "./open-automation-side-panel-tab-a06c533d3304.js",
      "./site-automation-setup-state-39372f78d74f.js",
      "./appgen-automations-state-ff9ef18eefe9.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./open-button-5f6968470a3a.js",
      "./generated-image-context-menu-dc7998d82da8.js",
      "./copy-generated-image-to-clipboard-c209b02e6c86.js",
      "./navigation-source-bc9672804618.js",
      "./conversation-gap-7d242efd6074.js",
      "./display-86dae47b352c.js",
      "./cloud-automation-actions-8aae5021e104.js",
      "./automation-delete-confirmation-dialog-5d587f3c39c0.js",
      "./tool-activity-disclosure-4fcbce75f8b3.js",
      "./timeline-activity-body-b27b39133634.js",
      "./computer-use-native-app-metadata-5fab646f54ed.js",
      "./automatic-approval-review-details-3ad78ee53aba.js",
      "./registered-sources-b6a5a3633d04.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  E$ as n,
  Hl as r,
  LE as i,
  Qun as a,
  RE as o,
  T$ as s,
  TE as c,
  Vl as l,
  eln as u,
  wE as d,
} from "./app-shared-122c56612a72.js";
import {
  Gin as f,
  Ian as p,
  Lan as m,
  Win as h,
  gan as g,
  van as _,
} from "./app-initial-69cd8dbddec5.js";
function v({ open: e }) {
  return m(s.SOURCES, b, {
    dropDestinations: [`left`, `right`, `bottom`],
    getId: () => s.SOURCES,
    isAvailable: (e) => e.value.routeKind === `local-thread`,
    open: e,
    renderThumbnail: (e, t) =>
      (0, y.jsx)(x, {
        conversationId: e.conversationId,
        hostId: e.hostId,
        title: t.title,
      }),
  });
}
var y, b, x;
function S() {
  return (S = e(() => {
    (p(),
      d(),
      n(),
      (y = u()),
      t(),
      (b = c(
        async () => {
          let { LocalConversationSourcesSidePanelTab: e } = await a(
            async () => {
              let { LocalConversationSourcesSidePanelTab: e } = await import(
                `./local-conversation-sources-side-panel-tab-cfde8eaa7266.js`
              );
              return { LocalConversationSourcesSidePanelTab: e };
            },
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
              35, 36, 37, 38, 39, 40, 41, 42, 43,
            ]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )),
      (x = c(
        async () => {
          let { RegisteredLocalSourcesThumbnail: e } = await a(
            async () => {
              let { RegisteredLocalSourcesThumbnail: e } = await import(
                `./registered-sources-b6a5a3633d04.js`
              );
              return { RegisteredLocalSourcesThumbnail: e };
            },
            __vite__mapDeps([44, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )));
  }))();
}
function C(e, t, n, a, o, c) {
  let l = h(e, s.SOURCES) ?? (o == null ? null : h(e, o)) ?? `right`;
  _(e, t, {
    revealAndFocus: !0,
    icon: (0, w.jsx)(i, { className: `shrink-0`, "aria-hidden": !1, asset: r }),
    id: s.SOURCES,
    kind: s.SOURCES,
    openerTabId: o,
    props: n,
    target: l,
    title: a,
    trailingContent: c,
  });
}
var w;
function T() {
  return (T = e(() => {
    (l(), g(), o(), f(), n(), (w = u()));
  }))();
}
function E(e, t, n, r) {
  C(e, D, t, n, r);
}
var D;
function O() {
  return (O = e(() => {
    (S(), T(), (D = v({ open: E })));
  }))();
}
export { E as n, O as t };
//# sourceMappingURL=open-local-conversation-sources-side-panel-tab-cfbfdf69fccc.js.map
