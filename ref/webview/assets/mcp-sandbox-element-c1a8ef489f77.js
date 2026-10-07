import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Kht as n,
  Rdn as r,
  Wht as i,
  cfn as a,
  e1t as o,
  sfn as s,
  udn as c,
  vYt as l,
} from "./app-shared-122c56612a72.js";
function u(e) {
  let t = (0, d.c)(7),
    n;
  t[0] === e ? (n = t[1]) : ((n = () => new p(e)), (t[0] = e), (t[1] = n));
  let [r] = (0, f.useState)(n),
    i = (0, f.useSyncExternalStore)(r.subscribe, r.getSnapshot, r.getSnapshot),
    a;
  return (
    t[2] !== i || t[3] !== r.cancel || t[4] !== r.confirm || t[5] !== r.request
      ? ((a = {
          cancel: r.cancel,
          confirmation: i,
          confirm: r.confirm,
          request: r.request,
        }),
        (t[2] = i),
        (t[3] = r.cancel),
        (t[4] = r.confirm),
        (t[5] = r.request),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = s()),
      (f = a()),
      (p = class {
        pendingRequest = null;
        confirmation = null;
        listeners = new Set();
        errors;
        constructor(e) {
          this.errors = e;
        }
        getSnapshot = () => this.confirmation;
        subscribe = (e) => (
          this.listeners.add(e),
          () => {
            (this.listeners.delete(e),
              this.listeners.size === 0 && this.cancel());
          }
        );
        request = (e) =>
          this.pendingRequest == null
            ? new Promise((t, n) => {
                ((this.pendingRequest = { reject: n, resolve: t }),
                  this.setConfirmation(e));
              })
            : Promise.reject(this.errors.createAlreadyPendingError());
        confirm = (e) => {
          let t = this.takePendingRequest();
          t != null && (this.setConfirmation(null), t.resolve(e));
        };
        cancel = () => {
          let e = this.takePendingRequest();
          e != null &&
            (this.setConfirmation(null),
            e.reject(this.errors.createCanceledError()));
        };
        setConfirmation(e) {
          this.confirmation = e;
          for (let e of this.listeners) e();
        }
        takePendingRequest() {
          let e = this.pendingRequest;
          return ((this.pendingRequest = null), e);
        }
      }));
  }))();
}
function h(e) {
  return n(e);
}
async function g(e, n, i, a) {
  let { text: o } = r({ text: t().min(1) }).parse(e),
    s = await i({ prompt: o });
  (a.throwIfAborted(), await n({ text: s }));
}
var _, v, y;
function b() {
  return (b = e(() => {
    (c(),
      i(),
      (_ = class extends Error {
        code = -32e3;
        constructor() {
          super(`Follow-up message was not confirmed`);
        }
      }),
      (v = class extends Error {
        code = -32e3;
        constructor() {
          super(`A follow-up message is already awaiting confirmation`);
        }
      }),
      (y = {
        createAlreadyPendingError: () => new v(),
        createCanceledError: () => new _(),
      }));
  }))();
}
function x(e, t, n = o(t)) {
  let r = document.createElement(e);
  if (r instanceof HTMLIFrameElement)
    (r.setAttribute(`sandbox`, `allow-scripts allow-same-origin`),
      r.setAttribute(`referrerpolicy`, `no-referrer`));
  else {
    let e = document.createElement(`style`);
    ((e.textContent = `iframe { border-radius: inherit; }`),
      r.shadowRoot?.append(e));
  }
  return (r.setAttribute(`partition`, n), r);
}
function S() {
  return (S = e(() => {
    l();
  }))();
}
export { h as a, u as c, y as i, S as n, g as o, b as r, m as s, x as t };
//# sourceMappingURL=mcp-sandbox-element-c1a8ef489f77.js.map
