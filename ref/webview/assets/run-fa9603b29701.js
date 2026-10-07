const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-323090e530c9.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./dialog-498b292d2162.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt-ecosystem-widget-3680ccf27680.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./load-account-linking-6b9be3190a5b.js",
      "./chatgpt_finance-6f5d98dfb009.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./resource-27ea7383abad.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./frame-container-4dec2f67b6d3.js",
      "./open-button-5f6968470a3a.js",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
      "./chatgpt-ecosystem-widget-resource-60da0e38a037.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bdn as n,
  Gdn as r,
  Hdn as i,
  IKt as a,
  LKt as o,
  PKt as s,
  QMt as c,
  Qun as l,
  RKt as u,
  Rdn as d,
  Tdn as f,
  _dn as p,
  ikt as m,
  mkt as h,
  tNt as g,
  udn as _,
} from "./app-shared-122c56612a72.js";
import { Cet as v, xet as y } from "./app-initial-69cd8dbddec5.js";
function b(e, t) {
  let a = n(i(), r()).safeParse(t),
    o = x.safeParse(a.success ? a.data[e] : void 0);
  return !o.success || o.data.enabled === !1
    ? null
    : {
        host: o.data.host,
        template: o.data.template,
        viewParams: o.data.viewParams ?? {},
      };
}
var x;
function S() {
  return (S = e(() => {
    (_(),
      (x = d({
        enabled: f().nullish(),
        host: p([`health_onboarding`, `connector_widget`])
          .nullish()
          .catch(void 0),
        template: i()
          .trim()
          .regex(/^internal:\/\/[^/?#@]+(?:\/[^?#]*)?$/),
        viewParams: n(i(), r()).nullish(),
      })));
  }))();
}
async function C(e) {
  let {
    scope: t,
    accountId: n,
    connectorId: r,
    source: i,
    onBeforeLaunch: a,
  } = e;
  if (t.get(m) !== n) return !1;
  if (n == null) return !0;
  let c = b(r, t.get(g)?.getDynamicConfig(`3452582515`).get(`connectors`, {}));
  if (c == null) return !0;
  let d = w.get(t);
  if (d?.accountId === n)
    return d.connectorId === r ? d.task : (await d.task, C(e));
  let f = h(n, c),
    p = { accountId: n, connectorId: r, task: f };
  w.set(t, p);
  try {
    return await f;
  } finally {
    w.get(t) === p && w.delete(t);
  }
  async function h(e, n) {
    let c = new AbortController(),
      d = !1,
      f;
    try {
      let h =
        n.host === `health_onboarding`
          ? await v()
          : (
              await l(
                async () => {
                  let { ConnectorPostConnectDialog: e } = await import(
                    `./dialog-323090e530c9.js`
                  );
                  return { ConnectorPostConnectDialog: e };
                },
                __vite__mapDeps([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                  18, 19, 20, 21, 22, 23, 24,
                ]),
                import.meta.url,
              )
            ).ConnectorPostConnectDialog;
      if (t.get(m) !== e) return !1;
      try {
        await new Promise((l) => {
          (a?.(),
            u(t, h, {
              accountId: e,
              connectorId: r,
              widget: n,
              source: i,
              signal: c.signal,
              onClose: l,
            }),
            (f = t.watch((n) => {
              n.get(m) === e
                ? o(n, h) || l()
                : ((d = !0), c.abort(), s(t, h), l());
            })));
        });
      } finally {
        (f?.(), w.get(t) === p && s(t, h));
      }
    } catch {
    } finally {
      c.abort();
    }
    return !d && t.get(m) === e;
  }
}
var w;
function T() {
  return (T = e(() => {
    (y(), h(), a(), c(), S(), t(), (w = new WeakMap()));
  }))();
}
export { C as n, T as t };
//# sourceMappingURL=run-fa9603b29701.js.map
