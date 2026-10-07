import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Vht as t,
  Y$t as n,
  e1t as r,
  r1t as i,
  t1t as a,
} from "./app-shared-122c56612a72.js";
import { i as o, r as s } from "./mcp-sandbox-rpc-19a7a68f39a9.js";
import {
  a as c,
  r as l,
} from "./visualization-sandbox-runtime-30e5d8c64c31.js";
function u() {
  let e = null,
    t = null,
    n = null,
    r = () => {
      ((e = null), n?.(), (n = null), t?.dispose());
    },
    i = (r = !1) => {
      let a = e;
      if (a == null || t != null || n != null) return;
      let o = () => {
        if (e !== a || ((n = null), !a.container.isConnected)) return;
        let r = new f(a.locale, (n) => {
          t === n &&
            ((t = null),
            e === a &&
              !a.didRetryPreparation &&
              ((a.didRetryPreparation = !0), i(!0)));
        });
        ((t = r),
          r.prepare(a.container).catch(() => {
            r.dispose();
          }));
      };
      if (
        !r &&
        window.requestIdleCallback != null &&
        window.cancelIdleCallback != null
      ) {
        let e = window.requestIdleCallback(o, { timeout: 2e3 });
        n = () => window.cancelIdleCallback(e);
      } else {
        let e = globalThis.setTimeout(o, r ? 1e3 : 0);
        n = () => globalThis.clearTimeout(e);
      }
    };
  return {
    start(t, n) {
      r();
      let a = { container: t, locale: n, didRetryPreparation: !1 };
      return (
        (e = a),
        i(),
        () => {
          e === a && r();
        }
      );
    },
    claim(e) {
      let n = t;
      return n == null
        ? (i(), null)
        : n.locale === e
          ? n.isReady
            ? ((t = null), i(), n)
            : null
          : (n.dispose(), null);
    },
  };
}
var d, f;
function p() {
  return (p = e(() => {
    (i(),
      o(),
      c(),
      (d = u()),
      (f = class {
        locale;
        onDispose;
        element = document.createElement(`webview`);
        sandboxId = `visualization-${t(crypto.randomUUID())}`;
        sourceUrl;
        controller = new AbortController();
        api = null;
        handlers = null;
        consumerSignal = null;
        cacheState;
        activated = !1;
        disposed = !1;
        constructor(e, t) {
          ((this.locale = e),
            (this.onDispose = t),
            (this.sourceUrl = l({
              locale: e,
              scopeId: this.sandboxId,
              scheme: n,
            })),
            this.element.setAttribute(`partition`, r(this.sandboxId)),
            this.element.addEventListener(
              `render-process-gone`,
              this.handleGuestExit,
            ),
            this.element.addEventListener(`destroyed`, this.handleGuestExit));
        }
        get isReady() {
          return this.api != null && !this.controller.signal.aborted;
        }
        async prepare(e) {
          let t = a(this.sourceUrl);
          if (t == null) throw Error(`Invalid visualization sandbox origin`);
          let n = s({
            hostApiHandlers: {
              callMcp: (e) => this.activeHandlers().callMcp(e),
              callTool: (e, t) => this.activeHandlers().callTool(e, t),
              notifyAppBlockMessage: (e) =>
                this.handlers?.notifyAppBlockMessage?.(e),
              notifyBackgroundColor: (e) =>
                this.handlers?.notifyBackgroundColor(e),
              notifyEnvironmentError: (e) => {
                this.handlers == null
                  ? this.dispose()
                  : this.handlers.notifyEnvironmentError(e);
              },
              notifyIntrinsicHeight: (e) =>
                this.handlers?.notifyIntrinsicHeight(e),
              notifyIntrinsicWidth: (e) =>
                this.handlers?.notifyIntrinsicWidth(e),
              notifyNavigation: (e) => this.handlers?.notifyNavigation(e),
              notifySecurityPolicyViolation: (e) =>
                this.handlers?.notifySecurityPolicyViolation(e),
              openExternal: (e) => this.activeHandlers().openExternal(e),
              requestDisplayMode: (e) =>
                this.activeHandlers().requestDisplayMode(e),
              sendFollowUpMessage: (e) =>
                this.activeHandlers().sendFollowUpMessage(e),
              sendInstrument: (e) => this.handlers?.sendInstrument(e),
              updateWidgetState: (e, t) =>
                this.handlers?.updateWidgetState(e, t),
            },
            onSkybridgeCacheState: (e) => {
              this.cacheState = e;
            },
            origin: t,
            sandboxId: this.sandboxId,
            signal: this.controller.signal,
            sourceUrl: this.sourceUrl,
            webview: this.element,
          });
          e.appendChild(this.element);
          let r = await n;
          this.controller.signal.aborted || (this.api = r);
        }
        async activate({
          hostApiHandlers: e,
          signal: t,
          onSkybridgeCacheState: n,
        }) {
          if (
            this.activated ||
            this.controller.signal.aborted ||
            this.api == null
          )
            throw Error(`Prepared visualization sandbox is unavailable`);
          return (
            t.aborted && (this.dispose(), t.throwIfAborted()),
            (this.activated = !0),
            (this.handlers = e),
            (this.consumerSignal = t),
            t.addEventListener(`abort`, this.dispose, { once: !0 }),
            this.cacheState != null && n?.(this.cacheState),
            this.api
          );
        }
        dispose = () => {
          this.disposed ||
            ((this.disposed = !0),
            (this.handlers = null),
            this.activated &&
              this.api != null &&
              this.api
                .requestMcpAppsResourceTeardown({ timeoutMs: 500 })
                .catch(() => {}),
            (this.api = null),
            this.consumerSignal?.removeEventListener(`abort`, this.dispose),
            (this.consumerSignal = null),
            this.controller.abort(),
            this.element.removeEventListener(
              `render-process-gone`,
              this.handleGuestExit,
            ),
            this.element.removeEventListener(`destroyed`, this.handleGuestExit),
            this.element.remove(),
            this.element.destroy?.(),
            this.onDispose(this));
        };
        handleGuestExit = () => {
          this.activated || this.dispose();
        };
        activeHandlers() {
          if (this.handlers == null)
            throw Error(`Visualization sandbox is not active`);
          return this.handlers;
        }
      }));
  }))();
}
export { d as n, p as t };
//# sourceMappingURL=visualization-sandbox-broker-30740590b735.js.map
