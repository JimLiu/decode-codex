import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  P8t as t,
  cfn as n,
  dE as r,
  eln as i,
  p8t as a,
  pE as o,
  sfn as s,
  vYt as c,
} from "./app-shared-122c56612a72.js";
import { _Ut as l, gUt as u } from "./app-initial-69cd8dbddec5.js";
import { n as d, t as f } from "./webview-381022d10d2d.js";
function p(e) {
  let n = (0, _.c)(7),
    { browserUseTabIdsKey: r, conversationId: i } = e,
    a;
  if (n[0] !== r || n[1] !== i) {
    let e;
    (n[3] === i
      ? (e = n[4])
      : ((e = (e) => (0, y.jsx)(m, { browserTabId: e, conversationId: i }, e)),
        (n[3] = i),
        (n[4] = e)),
      (a = r.split(`\0`).map(t).map(e)),
      (n[0] = r),
      (n[1] = i),
      (n[2] = a));
  } else a = n[2];
  let o;
  return (
    n[5] === a
      ? (o = n[6])
      : ((o = (0, y.jsx)(y.Fragment, { children: a })), (n[5] = a), (n[6] = o)),
    o
  );
}
function m(e) {
  let t = (0, _.c)(11),
    { browserTabId: n, conversationId: r } = e,
    i = o(),
    s = (0, v.useRef)(null),
    c;
  t[0] !== n || t[1] !== r
    ? ((c = () => u.getSnapshot(r, n)), (t[0] = n), (t[1] = r), (t[2] = c))
    : (c = t[2]);
  let l = (0, v.useSyncExternalStore)(u.subscribe, c, g),
    d;
  if (
    (t[3] !== n || t[4] !== r
      ? ((d = () => u.pages.hasPresentedMount(r, n) || u.isTabPresented(r, n)),
        (t[3] = n),
        (t[4] = r),
        (t[5] = d))
      : (d = t[5]),
    (0, v.useSyncExternalStore)(u.subscribe, d, h) ||
      (l != null && l.tabType !== a.WEB))
  )
    return null;
  let p = l == null || l.url.length === 0 ? `about:blank` : l.url,
    m;
  return (
    t[6] !== n || t[7] !== r || t[8] !== p || t[9] !== i
      ? ((m = (0, y.jsx)(f, {
          bounds: null,
          browserTabId: n,
          conversationId: r,
          hostKind: `hidden-browser-use`,
          initialUrl: p,
          isVisible: !1,
          scale: 1,
          shouldBootstrapWhenHidden: !0,
          shouldPaint: !1,
          webviewRef: s,
          windowZoom: i,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = p),
        (t[9] = i),
        (t[10] = m))
      : (m = t[10]),
    m
  );
}
function h() {
  return !1;
}
function g() {
  return null;
}
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = s()), c(), (v = n()), r(), l(), d(), (y = i()));
  }))();
}
b();
export { p as HiddenBrowserUseWebviewHost };
//# sourceMappingURL=hidden-browser-use-webview-host-c860372955df.js.map
