import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Qcn as t,
  cfn as n,
  eln as r,
  f7t as i,
  g7t as a,
  sfn as o,
  y7t as s,
} from "./app-shared-122c56612a72.js";
import {
  Fp as c,
  Fqt as l,
  Nqt as u,
  Pp as d,
  Xa as f,
  Za as p,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as m,
  t as h,
} from "./visualization-directive-renderer-f64835261f70.js";
function g(e) {
  let t = (0, v.c)(13),
    { frameKey: n } = e,
    r = a(c, n),
    i = s(r.view$),
    o = r.getContainer(),
    l,
    d;
  if (
    (t[0] === r
      ? ((l = t[1]), (d = t[2]))
      : ((l = () => r.mountRenderer()),
        (d = [r]),
        (t[0] = r),
        (t[1] = l),
        (t[2] = d)),
    (0, y.useLayoutEffect)(l, d),
    i == null || o == null)
  )
    return null;
  let f = i.usesInlineSource ? `inline` : `panel`,
    p;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { path: `site-preview.html` }), (t[3] = p))
    : (p = t[3]);
  let m = i.fillContainer || i.props.isActive !== !1,
    g;
  t[4] !== n ||
  t[5] !== f ||
  t[6] !== m ||
  t[7] !== i.fillContainer ||
  t[8] !== i.props
    ? ((g = (0, x.jsx)(
        h,
        {
          ...i.props,
          attributes: p,
          embeddedFrameKey: n,
          embeddedFillContainer: i.fillContainer,
          isActive: m,
          sharedFrame: void 0,
        },
        f,
      )),
      (t[4] = n),
      (t[5] = f),
      (t[6] = m),
      (t[7] = i.fillContainer),
      (t[8] = i.props),
      (t[9] = g))
    : (g = t[9]);
  let S;
  return (
    t[10] !== g || t[11] !== i.props.embeddedHtml
      ? ((S = (0, x.jsx)(u, {
          name: `SharedVisualizationFrame`,
          resetKey: i.props.embeddedHtml,
          fallback: _,
          children: g,
        })),
        (t[10] = g),
        (t[11] = i.props.embeddedHtml),
        (t[12] = S))
      : (S = t[12]),
    (0, b.createPortal)(S, o)
  );
}
function _(e) {
  return (0, x.jsx)(f, { onRetry: () => e.resetError() });
}
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = o()), i(), (y = n()), (b = t()), l(), p(), m(), d(), (x = r()));
  }))();
}
S();
export { g as SharedVisualizationFrame };
//# sourceMappingURL=frame-151d008b2e49.js.map
