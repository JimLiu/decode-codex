import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C$ as t,
  cfn as n,
  dE as r,
  eln as i,
  p8t as a,
  pE as o,
  sfn as s,
  vYt as c,
  y$ as l,
} from "./app-shared-122c56612a72.js";
import {
  FUt as u,
  MUt as d,
  Nj as f,
  Pj as p,
  _Ut as m,
  _rt as h,
  gUt as g,
  grt as _,
} from "./app-initial-69cd8dbddec5.js";
import { n as v, t as y } from "./webview-381022d10d2d.js";
import { n as b, t as x } from "./preload-59b493500f06.js";
function S(e) {
  let t = (0, C.c)(9),
    { browserTabId: n, conversationId: r, shouldDisposeOnUnmount: i } = e,
    a = (0, w.useRef)(null),
    s = o(),
    c;
  t[0] !== n || t[1] !== r
    ? ((c = d(r, n) ?? `about:blank`), (t[0] = n), (t[1] = r), (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== n || t[4] !== r || t[5] !== i || t[6] !== c || t[7] !== s
      ? ((l = (0, T.jsx)(y, {
          bounds: null,
          browserTabId: n,
          conversationId: r,
          initialUrl: c,
          isVisible: !1,
          scale: 1,
          shouldBootstrapWhenHidden: !0,
          shouldDisposeOnUnmount: i,
          shouldPaint: !1,
          webviewRef: a,
          windowZoom: s,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i),
        (t[6] = c),
        (t[7] = s),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = s()), (w = n()), r(), u(), v(), (T = i()));
  }))();
}
async function D(e) {
  let t = await b(e);
  if (t !== `prepared`) return t;
  let {
      scope: n,
      descriptor: r,
      signal: i,
      isDisconnected: o,
      render: s,
      shouldDisposeOnUnmount: c,
    } = e,
    u = h(r);
  if (u == null) return `ineligible`;
  let d = l(n);
  if (d == null) return `deferred`;
  if (g.isBrowserUseTab(d, u.browserTabId)) return `ineligible`;
  let p = g.pages.getHost(d, u.browserTabId),
    m = g.getSnapshot(d, u.browserTabId);
  if (
    (p ??
      s(
        (0, k.createElement)(S, {
          browserTabId: u.browserTabId,
          conversationId: d,
          shouldDisposeOnUnmount: c,
        }),
      ),
    !(await O(d, u.browserTabId, p == null ? m : null, i)) || o())
  )
    return `deferred`;
  let _ = await n.query.fetch(f, {
      conversationId: d,
      browserTabId: u.browserTabId,
    }),
    v = g.getSnapshot(d, u.browserTabId)?.tabType === a.NEW_TAB_PAGE;
  return o() || (_ == null && !v) ? `deferred` : `prepared`;
}
function O(e, t, n, r) {
  return new Promise((i) => {
    let a = !1,
      o = () => void 0,
      s = globalThis.setTimeout(() => c(!1), 15e3),
      c = (e) => {
        a ||
          ((a = !0),
          o(),
          globalThis.clearTimeout(s),
          r.removeEventListener(`abort`, l),
          i(e));
      },
      l = () => c(!1),
      u = () => {
        let r = g.getSnapshot(e, t);
        g.pages.getHost(e, t)?.hasRegisteredNativeHost() &&
          r != null &&
          (n == null || r !== n) &&
          !r.isLoading &&
          !r.isSuspended &&
          c(!0);
      };
    ((o = g.subscribe(u)),
      a && o(),
      r.addEventListener(`abort`, l, { once: !0 }),
      r.aborted ? c(!1) : u());
  });
}
var k;
function A() {
  return (A = e(() => {
    (c(), (k = n()), x(), m(), t(), _(), E(), p());
  }))();
}
A();
export { D as preloadBrowserTab };
//# sourceMappingURL=preload-5b23c2560c69.js.map
