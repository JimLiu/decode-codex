import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import {
  JY as l,
  KHt as u,
  XHt as d,
  YY as f,
  bGt as p,
  qHt as m,
  vGt as h,
} from "./app-initial-69cd8dbddec5.js";
function g() {
  let e = (0, _.c)(6),
    n = o(t),
    r = c(d),
    i = (0, v.useContext)(h),
    a,
    s;
  (e[0] === n
    ? ((a = e[1]), (s = e[2]))
    : ((a = () => () => u(n)), (s = [n]), (e[0] = n), (e[1] = a), (e[2] = s)),
    (0, v.useLayoutEffect)(a, s));
  let f;
  return (
    e[3] !== i || e[4] !== r
      ? ((f =
          r == null
            ? null
            : (0, y.jsx)(y.Fragment, {
                children: [r, ...(r.overlay == null ? [] : [r.overlay])].map(
                  (e) =>
                    (0, y.jsx)(
                      l.Root,
                      {
                        animateOnMount: e.animateOnMount ?? !0,
                        fillHeight: !0,
                        fullWidth: e.isFullWidth,
                        fullWidthTransition: e.fullWidthTransition,
                        isPIPObstacle: !1,
                        portalContainer: i,
                        reserveToolbarSpace: e.reserveToolbarSpace ?? !0,
                        shouldHideInlineImmediately: !1,
                        shouldShow: !0,
                        width: e.width ?? 420,
                        children: (0, y.jsx)(l.Content, {
                          className: `h-full`,
                          "aria-label": e.label,
                          role: `complementary`,
                          scrollable: !1,
                          children: e.content,
                        }),
                      },
                      e.renderKey,
                    ),
                ),
              })),
        (e[3] = i),
        (e[4] = r),
        (e[5] = f))
      : (f = e[5]),
    f
  );
}
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = s()), a(), (v = r()), p(), n(), m(), f(), (y = i()));
  }))();
}
export { b as n, g as t };
//# sourceMappingURL=chatgpt-entity-panel-22ba63ae5371.js.map
