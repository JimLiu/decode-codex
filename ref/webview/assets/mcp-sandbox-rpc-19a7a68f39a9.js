import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $$t as t,
  Kdn as n,
  Ndn as r,
  Rdn as i,
  Tdn as a,
  Wdn as o,
  X$t as s,
  Z$t as c,
  _dn as l,
  n1t as u,
  q$t as d,
  r1t as f,
  t1t as p,
  udn as m,
} from "./app-shared-122c56612a72.js";
import {
  Dpt as h,
  Ept as g,
  cPn as _,
  fPn as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e, n) {
  return { initId: t(n?.getAttribute(`src`) ?? void 0), sandboxId: e };
}
async function b({ hostApiHandlers: e, assertActive: t, ...n }) {
  let { ports: r, replyPort: i } = await x(n),
    a = y(n.sandboxId, n.webview),
    o = O(e, a, t);
  return (i.postMessage(o, Object.values(o)), i.start(), D(r, n.signal, a));
}
function x({
  onSkybridgeCacheState: e,
  origin: n,
  sandboxId: r,
  signal: i,
  sourceUrl: a,
  webview: o,
}) {
  let s = crypto.randomUUID();
  return new Promise((l, d) => {
    if (i.aborted) {
      d(M());
      return;
    }
    let f,
      m = () => {
        (window.removeEventListener(`message`, h),
          i.removeEventListener(`abort`, g),
          f != null && clearTimeout(f));
      },
      h = (i) => {
        let a = i.data;
        if (a?.type !== `init`) return;
        if (o instanceof HTMLIFrameElement) {
          let e = o.getAttribute(`src`) ?? void 0;
          if (
            o.contentWindow == null ||
            i.source !== o.contentWindow ||
            i.origin !== n ||
            p(e, { requireSkybridge: !0 }) !== n ||
            t(e) !== s
          )
            return;
          let r = C(a.ports);
          if (r == null || !E(a.replyPort)) return;
          (m(), l({ ports: r, replyPort: a.replyPort }));
          return;
        }
        if (
          a.origin !== n ||
          a.sandboxId !== r ||
          a.initId !== s ||
          !Array.isArray(a.portNames)
        )
          return;
        let c = a.portNames;
        if (!u(c) || i.ports.length !== c.length + 1) return;
        let d = S(c, i.ports);
        if (d == null) return;
        let f = i.ports[c.length];
        if (f == null) return;
        let h = W.safeParse(a.skybridgeCacheState);
        (h.success && e?.(h.data), m(), l({ ports: d, replyPort: f }));
      },
      g = () => {
        (m(), d(M()));
      };
    (window.addEventListener(`message`, h),
      i.addEventListener(`abort`, g, { once: !0 }),
      (f = setTimeout(() => {
        (m(), d(N()));
      }, V)));
    let _ = c({ initId: s, sandboxId: r, sourceUrl: a });
    o.getAttribute(`src`) !== _ && o.setAttribute(`src`, _);
  });
}
function S(e, t) {
  let n = {};
  for (let [r, i] of e.entries()) {
    let e = t[r];
    if (!E(e)) return null;
    n[i] = e;
  }
  return w(n) ? n : null;
}
function C(e) {
  if (!T(e)) return null;
  let t = d.filter((t) => Object.hasOwn(e, t));
  if (!u(t)) return null;
  let n = {};
  for (let r of t) {
    let t = e[r];
    if (!E(t)) return null;
    n[r] = t;
  }
  return w(n) ? n : null;
}
function w(e) {
  return U.every((t) => e[t] != null);
}
function T(e) {
  return typeof e == `object` && !!e;
}
function E(e) {
  return T(e)
    ? typeof e.postMessage == `function` && typeof e.start == `function`
    : !1;
}
function D(e, t, n) {
  let r = (e, r, i = !1) => {
    let a = P(r, i ? {} : { signal: t });
    return (r) =>
      v(
        { operation: `App request`, starting: `Sending app request` },
        { ...n, method: e },
        async () => a(r),
        {
          signal: i ? void 0 : t,
          quiet: e !== `requestMcpAppsResourceTeardown` && e !== `navigate`,
        },
      );
  };
  return {
    applyAutofillCandidate:
      e.applyAutofillCandidate == null
        ? void 0
        : r(`applyAutofillCandidate`, e.applyAutofillCandidate),
    getCurrentPath:
      e.getCurrentPath == null ? void 0 : r(`getCurrentPath`, e.getCurrentPath),
    navigate: r(`navigate`, e.navigate),
    notifyMcpAppsHostContext: r(
      `notifyMcpAppsHostContext`,
      e.notifyMcpAppsHostContext,
    ),
    notifyMcpAppsMcpNotification:
      e.notifyMcpAppsMcpNotification == null
        ? null
        : r(`notifyMcpAppsMcpNotification`, e.notifyMcpAppsMcpNotification),
    notifyMcpAppsToolCancelled: r(
      `notifyMcpAppsToolCancelled`,
      e.notifyMcpAppsToolCancelled,
    ),
    notifyMcpAppsToolInput: r(
      `notifyMcpAppsToolInput`,
      e.notifyMcpAppsToolInput,
    ),
    notifyMcpAppsToolResult: r(
      `notifyMcpAppsToolResult`,
      e.notifyMcpAppsToolResult,
    ),
    requestMcpAppsResourceTeardown: r(
      `requestMcpAppsResourceTeardown`,
      e.requestMcpAppsResourceTeardown,
      !0,
    ),
    runWidgetCode: I(e.runWidgetCode, t),
    setAdditionalGlobals: r(`setAdditionalGlobals`, e.setAdditionalGlobals),
    setSafeArea: r(`setSafeArea`, e.setSafeArea),
    setTheme: r(`setTheme`, e.setTheme),
    setWidgetData: r(`setWidgetData`, e.setWidgetData),
    setWidgetView: r(`setWidgetView`, e.setWidgetView),
  };
}
function O(e, t, n) {
  function r(e, n, r, i) {
    return k(
      (...i) =>
        v(
          {
            operation: `App request handling`,
            starting: `Handling app request`,
          },
          { ...t, method: e },
          async () => (r?.(), n(...i)),
          {
            quiet:
              e.startsWith(`notify`) ||
              e === `sendInstrument` ||
              e === `updateWidgetState`,
          },
        ),
      void 0,
      i,
    );
  }
  return {
    ...(e.notifyAutofillCandidates == null
      ? {}
      : {
          notifyAutofillCandidates: r(
            `notifyAutofillCandidates`,
            e.notifyAutofillCandidates,
            n,
          ),
        }),
    ...(e.openConversationOverlay == null
      ? {}
      : {
          openConversationOverlay: r(
            `openConversationOverlay`,
            e.openConversationOverlay,
            n,
          ),
        }),
    ...(e.openPromptInput == null
      ? {}
      : { openPromptInput: r(`openPromptInput`, e.openPromptInput, n) }),
    ...(e.setOpenInAppUrl == null
      ? {}
      : { setOpenInAppUrl: r(`setOpenInAppUrl`, e.setOpenInAppUrl, n) }),
    ...(e.downloadBlob == null
      ? {}
      : { downloadBlob: r(`downloadBlob`, e.downloadBlob, n) }),
    ...(e.triggerHaptic == null
      ? {}
      : { triggerHaptic: r(`triggerHaptic`, e.triggerHaptic, n) }),
    ...(e.uploadFile == null
      ? {}
      : { uploadFile: r(`uploadFile`, e.uploadFile, n) }),
    ...(e.getFileDownloadUrl == null
      ? {}
      : {
          getFileDownloadUrl: r(`getFileDownloadUrl`, e.getFileDownloadUrl, n),
        }),
    ...(e.getFileMetadata == null
      ? {}
      : { getFileMetadata: r(`getFileMetadata`, e.getFileMetadata, n) }),
    ...(e.selectFiles == null
      ? {}
      : { selectFiles: r(`selectFiles`, e.selectFiles, n) }),
    ...(e.share == null ? {} : { share: r(`share`, e.share, n) }),
    ...(e.notifyAppBlockMessage == null
      ? {}
      : {
          notifyAppBlockMessage: r(
            `notifyAppBlockMessage`,
            e.notifyAppBlockMessage,
          ),
        }),
    ...(e.requestTargetedReply == null
      ? {}
      : {
          requestTargetedReply: r(
            `requestTargetedReply`,
            e.requestTargetedReply,
            n,
          ),
        }),
    ...(e.requestFocusedObject == null
      ? {}
      : {
          requestFocusedObject: r(
            `requestFocusedObject`,
            e.requestFocusedObject,
            n,
          ),
        }),
    ...(e.requestCloseFocusedObject == null
      ? {}
      : {
          requestCloseFocusedObject: r(
            `requestCloseFocusedObject`,
            e.requestCloseFocusedObject,
            n,
          ),
        }),
    ...(e.requestModal == null
      ? {}
      : { requestModal: r(`requestModal`, e.requestModal, n) }),
    ...(e.requestCheckout == null
      ? {}
      : {
          requestCheckout: r(`requestCheckout`, e.requestCheckout, n, (e) =>
            e instanceof Error ? A(e) : e,
          ),
        }),
    ...(e.requestLinkToConnector == null
      ? {}
      : {
          requestLinkToConnector: r(
            `requestLinkToConnector`,
            e.requestLinkToConnector,
            n,
          ),
        }),
    ...(e.showToast == null
      ? {}
      : { showToast: r(`showToast`, e.showToast, n) }),
    ...(e.notifyEscapeKey == null
      ? {}
      : { notifyEscapeKey: r(`notifyEscapeKey`, e.notifyEscapeKey) }),
    ...(e.initializeMcpApp == null
      ? {}
      : { initializeMcpApp: r(`initializeMcpApp`, e.initializeMcpApp) }),
    callMcp: r(`callMcp`, e.callMcp, n),
    callTool: r(`callTool`, e.callTool, n),
    notifyBackgroundColor: r(`notifyBackgroundColor`, e.notifyBackgroundColor),
    notifyEnvironmentError: r(
      `notifyEnvironmentError`,
      e.notifyEnvironmentError,
    ),
    notifyIntrinsicHeight: r(`notifyIntrinsicHeight`, e.notifyIntrinsicHeight),
    notifyIntrinsicWidth: r(`notifyIntrinsicWidth`, e.notifyIntrinsicWidth),
    notifyNavigation: r(`notifyNavigation`, e.notifyNavigation),
    notifySecurityPolicyViolation: r(
      `notifySecurityPolicyViolation`,
      e.notifySecurityPolicyViolation,
    ),
    openExternal: r(`openExternal`, e.openExternal, n),
    ...(e.openPlaidLink == null
      ? {}
      : { openPlaidLink: r(`openPlaidLink`, e.openPlaidLink, n) }),
    ...(e.requestConnectPlugin == null
      ? {}
      : {
          requestConnectPlugin: r(
            `requestConnectPlugin`,
            e.requestConnectPlugin,
            n,
          ),
        }),
    ...(e.requestConnectSheet == null
      ? {}
      : {
          requestConnectSheet: r(
            `requestConnectSheet`,
            e.requestConnectSheet,
            n,
          ),
        }),
    ...(e.requestDeclinePluginSuggestions == null
      ? {}
      : {
          requestDeclinePluginSuggestions: r(
            `requestDeclinePluginSuggestions`,
            e.requestDeclinePluginSuggestions,
            n,
          ),
        }),
    requestDisplayMode: r(`requestDisplayMode`, e.requestDisplayMode, n),
    ...(e.requestClose == null
      ? {}
      : { requestClose: r(`requestClose`, e.requestClose, n) }),
    ...(e.requestOpenPlugin == null
      ? {}
      : { requestOpenPlugin: r(`requestOpenPlugin`, e.requestOpenPlugin, n) }),
    sendFollowUpMessage: r(`sendFollowUpMessage`, e.sendFollowUpMessage, n),
    sendInstrument: r(`sendInstrument`, e.sendInstrument),
    updateWidgetState: r(`updateWidgetState`, e.updateWidgetState, n),
  };
}
function k(e, t, n = A) {
  let { port1: r, port2: i } = new MessageChannel();
  return (
    (r.onmessage = async (r) => {
      let [i, ...a] = r.data,
        [o] = r.ports;
      if (i === L && o != null)
        try {
          (t?.(), o.postMessage([B, await e(...a)]));
        } catch (e) {
          o.postMessage([z, n(e)]);
        } finally {
          o.close();
        }
    }),
    r.start(),
    i
  );
}
function A(e) {
  return e instanceof Error
    ? {
        ...j(e),
        message: e.message || `MCP sandbox host call failed.`,
        name: e.name,
      }
    : typeof e == `object` &&
        e &&
        `message` in e &&
        typeof e.message == `string` &&
        e.message.length > 0
      ? { ...j(e), message: e.message }
      : { message: `MCP sandbox host call failed.` };
}
function j(e) {
  let t = o([
    i({
      code: l([
        `update_model_context_persistence_failed`,
        `model_context_conflict`,
      ]),
      retryable: a(),
    }),
    h,
  ]).safeParse(`data` in e ? e.data : void 0).data;
  return {
    ...(t == null ? {} : { data: t }),
    ...(`code` in e && typeof e.code == `number` ? { code: e.code } : {}),
    ...(`name` in e && typeof e.name == `string` ? { name: e.name } : {}),
  };
}
function M() {
  let e = Error(`MCP sandbox RPC aborted.`);
  return ((e.name = `AbortError`), e);
}
function N() {
  let e = Error(`MCP sandbox RPC timed out.`);
  return ((e.name = `TimeoutError`), e);
}
function P(e, t = {}) {
  return (
    e.start(),
    (n) =>
      new Promise((r, i) => {
        let a = t.signal,
          o = t.timeoutMs === void 0 ? H : t.timeoutMs;
        if (a?.aborted) {
          i(M());
          return;
        }
        let { port1: s, port2: c } = new MessageChannel(),
          l,
          u = !1,
          d = () => {
            (l != null && clearTimeout(l),
              a?.removeEventListener(`abort`, p),
              (s.onmessage = null),
              s.close());
          },
          f = (e, t) => {
            u || ((u = !0), d(), e(t));
          },
          p = () => {
            f(i, M());
          };
        ((s.onmessage = (e) => {
          let t = e.data;
          t[0] === B ? f(r, t[1]) : f(i, t[1]);
        }),
          a?.addEventListener(`abort`, p, { once: !0 }),
          o != null &&
            (l = setTimeout(() => {
              f(i, N());
            }, o)));
        try {
          e.postMessage([L, n], [c]);
        } catch (e) {
          f(i, e);
        }
      })
  );
}
function F(e) {
  return (t, n = {}) => P(t, { ...n, signal: e });
}
function I(e, t) {
  return (
    e.start(),
    async function* (n) {
      let { port1: r, port2: i } = new MessageChannel(),
        { port1: a, port2: o } = new MessageChannel(),
        { port1: s, port2: c } = new MessageChannel(),
        { port1: l, port2: u } = new MessageChannel(),
        d = F(t),
        f = d(r),
        p = d(a, { timeoutMs: null }),
        m = d(s),
        h = d(l);
      e.postMessage(
        [R, { asyncDispose: i, next: o, return: c, throw: u }, n],
        [i, o, c, u],
      );
      try {
        let e = await p(void 0);
        for (; !e.done; ) (yield e.value, (e = await p(void 0)));
        return e.value;
      } catch (e) {
        if (t.aborted) return;
        throw (await h(e).catch(() => {}), e);
      } finally {
        (t.aborted || (await Promise.allSettled([f(void 0), m(void 0)])),
          [r, a, s, l].forEach((e) => {
            e.close();
          }));
      }
    }
  );
}
var L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (f(),
      m(),
      g(),
      _(),
      (L = `CALL`),
      (R = `GENERATOR_GENERATE`),
      (z = `REJECT`),
      (B = `RESOLVE`),
      (V = 2e4),
      (H = 3e4),
      (U = s),
      (W = l([`cold`, `warming`, `warm`])),
      (G = i({ status: r(2), type: r(`environment_status`) }).loose()),
      (K = i({
        href: n({ protocol: /^(https|codex|codex-dev)$/ }),
        openMode: l([`tab`, `popup`]).optional(),
      })));
  }))();
}
export { K as a, q as i, y as n, G as o, b as r, x as t };
//# sourceMappingURL=mcp-sandbox-rpc-19a7a68f39a9.js.map
