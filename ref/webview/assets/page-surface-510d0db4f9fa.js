import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $l as n,
  F7t as r,
  GJt as i,
  HMt as a,
  KJt as o,
  Oin as s,
  Rin as c,
  WMt as l,
  _7t as u,
  cdn as d,
  cfn as f,
  dE as p,
  eA as m,
  eln as h,
  em as g,
  eu as _,
  f7t as v,
  iu as y,
  ldn as b,
  ndn as x,
  nu as S,
  pE as C,
  sfn as w,
  tdn as T,
  tm as E,
  tu as D,
} from "./app-shared-122c56612a72.js";
import {
  CFn as O,
  FUt as k,
  PUt as A,
  SFn as ee,
  _Ut as j,
  gUt as M,
  kUt as te,
  xUt as ne,
} from "./app-initial-69cd8dbddec5.js";
import { n as re, t as N } from "./observe-layout-motion-676fc3410cc0.js";
import {
  a as P,
  i as F,
  n as I,
  r as L,
} from "./navigation-toolbar-presentation-8fd9de1fa863.js";
import { n as ie, t as ae } from "./webview-381022d10d2d.js";
var R;
function z() {
  return (z = e(() => {
    (v(),
      m(),
      o(),
      (R = r(
        i,
        (e) => [],
        (e, { set: n }) => {
          let r = t?.browserHost;
          if (r == null) return;
          let i = !0,
            a = r.subscribePermissionPrompts(e, (e) => {
              i && n(e);
            });
          return (
            Promise.resolve(a).catch(() => {
              i && n([]);
            }),
            () => {
              ((i = !1), a[Symbol.dispose]());
            }
          );
        },
        { autoDispose: !0 },
      )));
  }))();
}
function B(e) {
  let n = (0, V.c)(6),
    { browserTabId: r, conversationId: i, children: a } = e,
    o;
  n[0] !== r || n[1] !== i
    ? ((o = { browserTabId: r, conversationId: i }),
      (n[0] = r),
      (n[1] = i),
      (n[2] = o))
    : (o = n[2]);
  let s = u(R, o)[0],
    c = t?.browserHost,
    l;
  return (
    n[3] !== a || n[4] !== s
      ? ((l =
          s == null || c == null
            ? (0, H.jsx)(H.Fragment, { children: a })
            : (0, H.jsx)(
                F,
                { prompt: s, browserHost: c, inAddressBar: !0 },
                s.id,
              )),
        (n[3] = a),
        (n[4] = s),
        (n[5] = l))
      : (l = n[5]),
    l
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = w()), v(), m(), P(), z(), (H = h()));
  }))();
}
function W(e) {
  let r = (0, K.c)(30),
    i = l(`3528415127`),
    a = c(),
    o = (0, q.useId)(),
    [s, u] = (0, q.useState)(!1),
    d;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { query: ``, matches: 0, activeMatchOrdinal: 0 }), (r[0] = d))
    : (d = r[0]);
  let [f, p] = (0, q.useState)(d),
    m;
  r[1] !== e.browserTabId || r[2] !== e.conversationId
    ? ((m = () => M.getSnapshot(e.conversationId, e.browserTabId)),
      (r[1] = e.browserTabId),
      (r[2] = e.conversationId),
      (r[3] = m))
    : (m = r[3]);
  let h = (0, q.useSyncExternalStore)(M.subscribe, m, G),
    g;
  r[4] !== e.browserTabId || r[5] !== e.conversationId
    ? ((g = () => M.pages.focusWebview(e.conversationId, e.browserTabId)),
      (r[4] = e.browserTabId),
      (r[5] = e.conversationId),
      (r[6] = g))
    : (g = r[6]);
  let _ = g,
    v = t.browserHost,
    { conversationId: b, browserTabId: x } = e,
    S,
    C;
  if (
    (r[7] !== x || r[8] !== b
      ? ((S = () => () => {
          v != null &&
            E(
              {
                conversationId: b,
                browserTabId: x,
                command: { type: `close-find` },
              },
              (e) => v.runPageCommand(e),
            );
        }),
        (C = [v, b, x]),
        (r[7] = x),
        (r[8] = b),
        (r[9] = S),
        (r[10] = C))
      : ((S = r[9]), (C = r[10])),
    (0, q.useEffect)(S, C),
    v == null)
  )
    return null;
  let w;
  r[11] === e ? (w = r[12]) : ((w = () => e), (r[11] = e), (r[12] = w));
  let T;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (e) => v.runPageCommand(e)), (r[13] = T))
    : (T = r[13]);
  let O;
  r[14] !== o || r[15] !== e
    ? ((O = (t) => {
        y(e, t) &&
          (u(!0),
          window.requestAnimationFrame(() => {
            let e = document.getElementById(o);
            e instanceof HTMLInputElement && (e.focus(), e.select());
          }));
      }),
      (r[14] = o),
      (r[15] = e),
      (r[16] = O))
    : (O = r[16]);
  let k;
  r[17] !== s ||
  r[18] !== f ||
  r[19] !== i ||
  r[20] !== _ ||
  r[21] !== o ||
  r[22] !== a ||
  r[23] !== h ||
  r[24] !== e
    ? ((k = (t) =>
        (0, J.jsxs)(J.Fragment, {
          children: [
            (0, J.jsx)(`div`, {
              className: `relative shrink-0`,
              children: (0, J.jsx)(I, {
                floating: i,
                backLabel: a.formatMessage({
                  id: `thread.browser.back`,
                  defaultMessage: `Back`,
                  description: `Button label for moving to the previous page in the inline browser's navigation history`,
                }),
                forwardLabel: a.formatMessage({
                  id: `thread.browser.next`,
                  defaultMessage: `Next`,
                  description: `Button label for moving forward to the next page in the inline browser's navigation history; paired with the Back button`,
                }),
                reloadLabel: a.formatMessage({
                  id: `thread.browser.reload`,
                  defaultMessage: `Reload page`,
                  description: `Tooltip text for reloading the browser page`,
                }),
                canGoBack: h?.canGoBack === !0,
                canGoForward: h?.canGoForward === !0,
                isLoading: h?.isLoading === !0,
                reloadDisabled: h == null,
                onBack: () =>
                  void t.runCommand({ ...e, command: { type: `go-back` } }),
                onForward: () =>
                  void t.runCommand({ ...e, command: { type: `go-forward` } }),
                onReload: () =>
                  void t.runCommand({ ...e, command: { type: `reload` } }),
                address: (0, J.jsx)(`span`, {
                  className: `min-w-0 flex-1 truncate text-center text-sm text-secondary`,
                  children: h?.url,
                }),
                trailing: (0, J.jsx)(B, { ...e, children: null }),
              }),
            }),
            s
              ? (0, J.jsx)(n, {
                  controller: t,
                  inputId: o,
                  target: e,
                  state: f,
                  onQueryChange: (e) =>
                    p({ query: e, matches: 0, activeMatchOrdinal: 0 }),
                  onClose: () => {
                    (u(!1),
                      p({ query: ``, matches: 0, activeMatchOrdinal: 0 }));
                  },
                  focusPage: _,
                })
              : null,
          ],
        })),
      (r[17] = s),
      (r[18] = f),
      (r[19] = i),
      (r[20] = _),
      (r[21] = o),
      (r[22] = a),
      (r[23] = h),
      (r[24] = e),
      (r[25] = k))
    : (k = r[25]);
  let A;
  return (
    r[26] !== w || r[27] !== O || r[28] !== k
      ? ((A = (0, J.jsx)(D, {
          getTarget: w,
          runCommand: T,
          onFindOpen: O,
          onFindStateChange: p,
          children: k,
        })),
        (r[26] = w),
        (r[27] = O),
        (r[28] = k),
        (r[29] = A))
      : (A = r[29]),
    A
  );
}
function G() {
  return null;
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = w()),
      (q = f()),
      s(),
      j(),
      L(),
      S(),
      _(),
      g(),
      U(),
      m(),
      a(),
      (J = h()));
  }))();
}
function oe(e) {
  let n = (0, X.c)(44),
    {
      conversationId: r,
      browserTabId: i,
      initialUrl: a,
      hostKind: o,
      isVisible: s,
    } = e,
    c = (0, Z.useRef)(null),
    l = (0, Z.useRef)(null),
    u;
  n[0] !== i || n[1] !== r
    ? ((u = () => ({ adoptionLease: A(r, i), adoptedWebContentsId: te(r, i) })),
      (n[0] = i),
      (n[1] = r),
      (n[2] = u))
    : (u = n[2]);
  let [d] = (0, Z.useState)(u),
    [f, p] = (0, Z.useState)(null),
    m = f != null,
    h = C(),
    { leftPanelAnimatedWidth: g, mainContentWidth: _ } = O(),
    v,
    y;
  (n[3] !== g || n[4] !== _ || n[5] !== h
    ? ((v = () => {
        let e = c.current;
        if (e == null) return;
        let t = () => {
            let t = e.getBoundingClientRect();
            p({
              x: t.x / h,
              y: t.y / h,
              width: t.width / h,
              height: t.height / h,
            });
          },
          n = re({ update: t, motionValues: [g, _] }),
          r = new ResizeObserver(n.scheduleUpdate);
        return (
          r.observe(e),
          window.addEventListener(`resize`, n.scheduleUpdate),
          t(),
          () => {
            (r.disconnect(),
              window.removeEventListener(`resize`, n.scheduleUpdate),
              n.disconnect());
          }
        );
      }),
      (y = [g, _, h]),
      (n[3] = g),
      (n[4] = _),
      (n[5] = h),
      (n[6] = v),
      (n[7] = y))
    : ((v = n[6]), (y = n[7])),
    (0, Z.useLayoutEffect)(v, y));
  let b, S;
  (n[8] !== f ||
  n[9] !== i ||
  n[10] !== r ||
  n[11] !== o ||
  n[12] !== s ||
  n[13] !== h
    ? ((b = () => {
        if (f == null) return;
        let e = M.pages.getHost(r, i),
          n = () => {
            t.browserHost
              ?.syncView({
                conversationId: r,
                browserTabId: i,
                hostKind: o,
                mountGeneration: M.pages.getMountGeneration(r, i),
                topContentInset: 0,
                presented: s,
                visible: s,
                bounds: {
                  x: f.x * h,
                  y: f.y * h,
                  width: f.width * h,
                  height: f.height * h,
                },
                viewportScale: h,
              })
              .catch(se);
          };
        if (e?.hasRegisteredNativeHost()) {
          n();
          return;
        }
        return e?.listenForDidRegister(n);
      }),
      (S = [f, i, r, o, s, h]),
      (n[8] = f),
      (n[9] = i),
      (n[10] = r),
      (n[11] = o),
      (n[12] = s),
      (n[13] = h),
      (n[14] = b),
      (n[15] = S))
    : ((b = n[14]), (S = n[15])),
    (0, Z.useLayoutEffect)(b, S));
  let w;
  n[16] !== d.adoptedWebContentsId ||
  n[17] !== i ||
  n[18] !== r ||
  n[19] !== m ||
  n[20] !== a
    ? ((w = () => {
        if (m)
          return M.pages.getHost(r, i)?.listenForDidRegister(() => {
            (d.adoptedWebContentsId ??
              x.dispatchMessage(`browser-sidebar-command`, {
                conversationId: r,
                browserTabId: i,
                command: {
                  type: `navigate`,
                  url: a,
                  source: `manual`,
                  initiator: `sites_library`,
                },
              }),
              ne(r, i));
          });
      }),
      (n[16] = d.adoptedWebContentsId),
      (n[17] = i),
      (n[18] = r),
      (n[19] = m),
      (n[20] = a),
      (n[21] = w))
    : (w = n[21]);
  let T;
  (n[22] !== d || n[23] !== i || n[24] !== r || n[25] !== m || n[26] !== a
    ? ((T = [d, r, i, a, m]),
      (n[22] = d),
      (n[23] = i),
      (n[24] = r),
      (n[25] = m),
      (n[26] = a),
      (n[27] = T))
    : (T = n[27]),
    (0, Z.useLayoutEffect)(w, T));
  let E;
  n[28] !== i || n[29] !== r
    ? ((E = (0, Q.jsx)(W, { conversationId: r, browserTabId: i })),
      (n[28] = i),
      (n[29] = r),
      (n[30] = E))
    : (E = n[30]);
  let D;
  n[31] !== d.adoptedWebContentsId ||
  n[32] !== d.adoptionLease ||
  n[33] !== f ||
  n[34] !== i ||
  n[35] !== r ||
  n[36] !== o ||
  n[37] !== a ||
  n[38] !== s ||
  n[39] !== h
    ? ((D = (0, Q.jsx)(`div`, {
        ref: c,
        className: `relative min-h-0 flex-1 overflow-hidden`,
        children: (0, Q.jsx)(ae, {
          adoptionLease: d.adoptionLease,
          adoptedWebContentsId: d.adoptedWebContentsId,
          bounds: f,
          browserTabId: i,
          conversationId: r,
          hostKind: o,
          initialUrl: a,
          isVisible: s,
          scale: 1,
          shouldBootstrapWhenHidden: !1,
          shouldPaint: s,
          webviewRef: l,
          windowZoom: h,
        }),
      })),
      (n[31] = d.adoptedWebContentsId),
      (n[32] = d.adoptionLease),
      (n[33] = f),
      (n[34] = i),
      (n[35] = r),
      (n[36] = o),
      (n[37] = a),
      (n[38] = s),
      (n[39] = h),
      (n[40] = D))
    : (D = n[40]);
  let k;
  return (
    n[41] !== E || n[42] !== D
      ? ((k = (0, Q.jsxs)(Q.Fragment, { children: [E, D] })),
        (n[41] = E),
        (n[42] = D),
        (n[43] = k))
      : (k = n[43]),
    k
  );
}
function se(e) {
  b.warning(`Failed to sync browser page viewport`, {
    safe: {},
    sensitive: { error: e },
  });
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = w()),
      (Z = f()),
      ee(),
      p(),
      j(),
      k(),
      Y(),
      ie(),
      T(),
      m(),
      d(),
      N(),
      (Q = h()));
  }))();
}
export { U as i, $ as n, B as r, oe as t };
//# sourceMappingURL=page-surface-510d0db4f9fa.js.map
