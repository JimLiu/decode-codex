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
import {
  $un as t,
  Ldn as n,
  Q$t as r,
  Qun as i,
  Vht as a,
  r1t as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
import { Wi as c } from "./app-initial-69cd8dbddec5.js";
import { l, n as u } from "./visualization-sandbox-config-6b6f7f81aeb3.js";
import { a as d } from "./visualization-theme-5e6eb0bf8790.js";
function f({ locale: e, scopeId: t, scheme: n }) {
  return r({
    environment:
      window.location.hostname === `chatgpt-staging.com` ||
      window.location.hostname.endsWith(`.chatgpt-staging.com`)
        ? `staging`
        : `production`,
    locale: e,
    scheme: n,
    subdomain: `codex-inline-visualization-${a(t)}`,
  });
}
async function* p({
  allowAnnotations: e = !1,
  appBlockMessenger: t,
  treatment: n = !1,
  allowInteractions: r,
  canExpand: a,
  downloadCapability: o,
  document: s,
  fragment: c,
  locale: l,
  lockDocumentOverflow: d,
  maxHeight: f,
  maxWidth: p,
  sandboxApi: m,
  signal: y,
  styles: b,
  styleVariables: x,
  widgetId: S = crypto.randomUUID(),
  widgetState: C = null,
  widgetStatePersistence: w = `none`,
}) {
  let T = g(),
    E = s?.csp ?? u,
    D = {
      allowAnnotations: e,
      treatment: n,
      downloadCapability: o,
      initialGlobals: {
        statePersistence: w,
        stateModelContext: w === `none` ? `none` : `untrusted`,
        visualizationStyleVariables: x,
        visualizationTheme: T,
      },
      lockDocumentOverflow: d,
      styles: b,
    },
    O =
      s == null
        ? (
            await i(
              async () => {
                let { getVisualizationSandboxHtml: e } = await import(
                  `./visualization-sandbox-html-68f6d60df28a.js`
                );
                return { getVisualizationSandboxHtml: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).getVisualizationSandboxHtml(c, D)
        : await s.buildHtml(c, D, l);
  if (!y.aborted)
    for await (let e of m.runWidgetCode({
      appBlockMessenger: t,
      csp: E,
      displayMode: `inline`,
      features: [],
      hostHandlesFollowUpMessageAuthorization: !0,
      html: O,
      isFirstParty: !1,
      isSidebarOpen: !1,
      isTombstone: !1,
      maxHeight: f,
      maxWidth: p,
      measureWidth: !1,
      mcpApps: {
        hostCapabilities: r
          ? { openLinks: {}, message: {}, sandbox: { csp: E } }
          : { sandbox: { csp: E } },
        hostContext: h(p, l, T, f, a, `inline`),
        hostInfo: { name: `chatgpt` },
      },
      safeArea: _(),
      theme: T,
      toolInput: null,
      toolOutput: null,
      toolResponseMetadata: null,
      userAgent: v(),
      viewParams: null,
      widgetId: S,
      widgetState: C,
    })) {
      if (y.aborted) return;
      yield e;
    }
}
async function m({
  canExpand: e,
  contentWidth: t,
  displayMode: n,
  locale: r,
  maxHeight: i,
  sandboxApi: a,
  styleVariables: o,
  theme: s,
}) {
  await Promise.all([
    a.setTheme({ theme: s }),
    a.setAdditionalGlobals({
      additionalGlobals: {
        displayMode: n,
        maxHeight: i,
        maxWidth: t,
        visualizationStyleVariables: o,
        visualizationTheme: s,
      },
    }),
    a.notifyMcpAppsHostContext({ hostContext: h(t, r, s, i, e, n) }),
  ]);
}
function h(e, t, n, r, i, a) {
  let o = v();
  return {
    availableDisplayModes: i ? [`inline`, `fullscreen`] : [`inline`],
    containerDimensions: { maxHeight: r, maxWidth: e },
    deviceCapabilities: o.capabilities,
    displayMode: a,
    locale: t,
    platform: `desktop`,
    safeAreaInsets: _().insets,
    theme: n,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    userAgent: `chatgpt`,
  };
}
function g() {
  return document.documentElement.dataset.theme === `dark` ? `dark` : `light`;
}
function _() {
  return { insets: { bottom: 0, left: 0, right: 0, top: 0 } };
}
function v() {
  return {
    capabilities: {
      hover:
        window.matchMedia?.(`(any-hover: hover)`)?.matches ||
        window.matchMedia?.(`(hover: hover)`)?.matches ||
        !1,
      touch:
        window.matchMedia?.(`(any-pointer: coarse)`)?.matches ||
        window.matchMedia?.(`(pointer: coarse)`)?.matches ||
        !1,
    },
    device: { os: y(), platform: `native`, type: `desktop` },
  };
}
function y() {
  let e = window.navigator.platform.toLowerCase();
  return e.includes(`mac`)
    ? `macos`
    : e.includes(`win`)
      ? `windows`
      : `unknown`;
}
var b, x, S;
function C() {
  return (C = e(() => {
    (o(),
      s(),
      l(),
      d(),
      c(),
      t(),
      (b = 10),
      (x = 1e4),
      (S = n()
        .nonnegative()
        .transform((e) => Math.min(Math.ceil(e), x))));
  }))();
}
export { C as a, S as c, g as i, x as n, p as o, f as r, m as s, b as t };
//# sourceMappingURL=visualization-sandbox-runtime-30e5d8c64c31.js.map
