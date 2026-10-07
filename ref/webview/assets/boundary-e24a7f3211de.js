import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Qcn as n,
  Ucn as r,
  cfn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./PlatformUIKitProvider-640386cd109b.js";
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = `_PortalBoundary_c81e4_2`),
      (u = `_PortalSurface_c81e4_2`),
      (d = { PortalBoundary: l, PortalSurface: u }));
  }))();
}
function p(e) {
  let n = (0, h.c)(15),
    { children: r, className: i, theme: a } = e,
    [o, c] = (0, g.useState)(null),
    l,
    u;
  (n[0] === o
    ? ((l = n[1]), (u = n[2]))
    : ((l = () => {
        if (o == null) return;
        let e = () => {
          let e = String(o.currentCSSZoom ?? 1);
          o.style.getPropertyValue(`--puik-portal-zoom`) !== e &&
            o.style.setProperty(`--puik-portal-zoom`, e);
        };
        e();
        let t = new MutationObserver(e);
        for (let e = o; e != null; e = e.parentElement)
          t.observe(e, { attributes: !0, attributeFilter: [`class`, `style`] });
        return () => t.disconnect();
      }),
      (u = [o]),
      (n[0] = o),
      (n[1] = l),
      (n[2] = u)),
    (0, g.useLayoutEffect)(l, u));
  let f;
  n[3] === i
    ? (f = n[4])
    : ((f = t(`relative`, d.PortalBoundary, i)), (n[3] = i), (n[4] = f));
  let p = o ?? void 0,
    m;
  n[5] !== r || n[6] !== o
    ? ((m = (0, v.jsx)(y.Provider, { value: o, children: r })),
      (n[5] = r),
      (n[6] = o),
      (n[7] = m))
    : (m = n[7]);
  let _;
  n[8] !== p || n[9] !== m
    ? ((_ = (0, v.jsx)(s, { radixPortalContainer: p, children: m })),
      (n[8] = p),
      (n[9] = m),
      (n[10] = _))
    : (_ = n[10]);
  let b;
  return (
    n[11] !== f || n[12] !== _ || n[13] !== a
      ? ((b = (0, v.jsx)(`div`, {
          ref: c,
          className: f,
          "data-theme": a,
          children: _,
        })),
        (n[11] = f),
        (n[12] = _),
        (n[13] = a),
        (n[14] = b))
      : (b = n[14]),
    b
  );
}
function m(e) {
  let t = (0, h.c)(12),
    { children: n, theme: r } = e,
    i = (0, g.useContext)(y),
    [a, o] = (0, g.useState)(null),
    c = a ?? void 0,
    l;
  t[0] !== n || t[1] !== a
    ? ((l = typeof n == `function` ? n(a) : n),
      (t[0] = n),
      (t[1] = a),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== c || t[4] !== l
    ? ((u = (0, v.jsx)(s, { radixPortalContainer: c, children: l })),
      (t[3] = c),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let f;
  t[6] !== i || t[7] !== r
    ? ((f =
        i != null &&
        (0, _.createPortal)(
          (0, v.jsx)(`div`, {
            ref: o,
            className: d.PortalSurface,
            "data-theme": r,
          }),
          i,
        )),
      (t[6] = i),
      (t[7] = r),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== u || t[10] !== f
      ? ((p = (0, v.jsxs)(v.Fragment, { children: [u, f] })),
        (t[9] = u),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((h = o()),
      c(),
      r(),
      (g = i()),
      (_ = n()),
      f(),
      (v = a()),
      (y = (0, g.createContext)(null)));
  }))();
}
export { m as n, b as r, p as t };
//# sourceMappingURL=boundary-e24a7f3211de.js.map
