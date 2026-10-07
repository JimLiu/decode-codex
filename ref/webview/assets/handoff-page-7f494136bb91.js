import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  NE as n,
  Nin as r,
  Oin as i,
  PE as a,
  Y5t as o,
  _7t as s,
  d7t as c,
  eln as l,
  f7t as u,
  ikt as d,
  lkt as f,
  mkt as p,
  n7t as m,
  sfn as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  $qt as _,
  Jp as v,
  Kp as y,
  Qqt as b,
  Yp as x,
  ctt as S,
  ltt as C,
} from "./app-initial-69cd8dbddec5.js";
function w() {
  let e = (0, D.c)(7),
    [t] = c(),
    i = g(d),
    a = g(f),
    o;
  e[0] === t ? (o = e[1]) : ((o = C(t)), (e[0] = t), (e[1] = o));
  let s = o,
    l;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, O.jsx)(`header`, {
        className: `flex shrink-0 justify-end p-4 select-none`,
        children: (0, O.jsx)(n, {
          to: `/`,
          color: `secondary`,
          size: `dialog`,
          replace: !0,
          children: (0, O.jsx)(r, {
            id: `restricted.aeon.computer.handoffReturnHome`,
            defaultMessage: `Return home`,
            description: `Leaves an unavailable computer handoff link and returns to the app home page`,
          }),
        }),
      })),
      (e[2] = l))
    : (l = e[2]);
  let u;
  return (
    e[3] !== i || e[4] !== s || e[5] !== a
      ? ((u = (0, O.jsxs)(`main`, {
          className: `flex h-dvh w-full flex-col bg-surface text-default`,
          children: [
            l,
            (0, O.jsx)(`div`, {
              className: `flex min-h-0 flex-1 flex-col text-secondary`,
              children:
                i == null || a == null || s == null
                  ? (0, O.jsx)(E, {})
                  : (0, O.jsx)(
                      T,
                      { target: s },
                      `${i}:${a}:${s.connectionThreadId}:${s.threadId}:${s.tabId}`,
                    ),
            }),
          ],
        })),
        (e[3] = i),
        (e[4] = s),
        (e[5] = a),
        (e[6] = u))
      : (u = e[6]),
    u
  );
}
function T(e) {
  let n = (0, D.c)(9),
    { target: r } = e,
    i = m(),
    { data: a, isPending: o } = s(y, r);
  if (o) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, O.jsx)(b, { debugName: `BrowserHandoffPage.orbit` })),
          (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  if (a == null) {
    let e;
    return (
      n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, O.jsx)(E, {})), (n[1] = e))
        : (e = n[1]),
      e
    );
  }
  let c;
  n[2] !== i.key || n[3] !== a || n[4] !== r
    ? ((c = v(a, r, i.key)), (n[2] = i.key), (n[3] = a), (n[4] = r), (n[5] = c))
    : (c = n[5]);
  let l = c,
    u;
  return (
    n[6] !== l.pathname || n[7] !== l.state
      ? ((u = (0, O.jsx)(t, { to: l.pathname, state: l.state, replace: !0 })),
        (n[6] = l.pathname),
        (n[7] = l.state),
        (n[8] = u))
      : (u = n[8]),
    u
  );
}
function E() {
  let e = (0, D.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, O.jsx)(`div`, {
          className: `grid size-full place-items-center`,
          children: (0, O.jsx)(r, {
            id: `restricted.aeon.computer.handoffLinkUnavailable`,
            defaultMessage: `This computer link is unavailable`,
            description: `Error when a computer handoff link has an invalid target, no authenticated identity, or no available owning dot`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = h()), u(), S(), i(), o(), p(), a(), _(), x(), (O = l()));
  }))();
}
k();
export { w as BrowserHandoffPage };
//# sourceMappingURL=handoff-page-7f494136bb91.js.map
