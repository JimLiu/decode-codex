import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  W7t as r,
  Xun as i,
  Zun as a,
  cfn as o,
  f7t as s,
  m7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
function u() {
  let e = (0, p.c)(7),
    n = c(t),
    r;
  e[0] === n ? (r = e[1]) : ((r = f(n, `nameToId`)), (e[0] = n), (e[1] = r));
  let i;
  e[2] === n ? (i = e[3]) : ((i = f(n, `widgetState`)), (e[2] = n), (e[3] = i));
  let a;
  return (
    e[4] !== r || e[5] !== i
      ? ((a = { useNameToIdStore: r, useWidgetStateStore: i }),
        (e[4] = r),
        (e[5] = i),
        (e[6] = a))
      : (a = e[6]),
    a
  );
}
function d(e, { useNameToIdStore: t, useWidgetStateStore: n }, r = {}) {
  return {
    activeBreakpoints: [],
    errorMode: `throw`,
    evaluate: () => void 0,
    flags: r,
    getActiveBreakpointValue: (e) => e.default,
    isPrimarilyTouchDevice: !1,
    mapboxAccessToken: null,
    onAction: async () => void 0,
    onError: () => void 0,
    onSoftFailure: () => void 0,
    onStateMutation: () => void 0,
    preferNativeControls: !1,
    setRootWidgetElement: () => void 0,
    showRenderFailureDebugInfo: !1,
    streaming: !1,
    theme: e,
    useNameToIdStore: t,
    usePointerDown: !1,
    useWidgetStateStore: n,
  };
}
function f(e, t) {
  let n = () => e.get(h)[t],
    r = { nameToId: {}, widgetState: {} }[t];
  function i(n, r = !1) {
    e.set(h, (e) => {
      let i = e[t],
        o = typeof n == `function` ? n(i) : n;
      return Object.is(o, i)
        ? e
        : a(e, (e) => {
            let n = e[t];
            if (r) for (let e of Object.keys(n)) delete n[e];
            Object.assign(n, o);
          });
    });
  }
  function o() {
    return r;
  }
  function s(r) {
    let i = n();
    return e.watch((e) => {
      let n = e.get(h)[t];
      if (Object.is(n, i)) return;
      let a = i;
      ((i = n), r(n, a));
    });
  }
  function c(e) {
    let t = (0, p.c)(4),
      r;
    t[0] === e
      ? (r = t[1])
      : ((r = () => (e == null ? n() : e(n()))), (t[0] = e), (t[1] = r));
    let i;
    return (
      t[2] === e
        ? (i = t[3])
        : ((i = () => (e == null ? o() : e(o()))), (t[2] = e), (t[3] = i)),
      (0, m.useSyncExternalStore)(s, r, i)
    );
  }
  return Object.assign(c, {
    getInitialState: o,
    getState: n,
    setState: i,
    subscribe: s,
  });
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = l()),
      i(),
      s(),
      (m = o()),
      n(),
      (h = r(t, () => ({ nameToId: {}, widgetState: {} }))));
  }))();
}
export { g as n, u as r, d as t };
//# sourceMappingURL=chart-stores-81adc4efef1b.js.map
