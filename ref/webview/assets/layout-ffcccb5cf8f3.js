import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(6),
    {
      header: n,
      headerPlacement: r,
      content: o,
      panels: s,
      renderLayout: c,
    } = e,
    l;
  return (
    t[0] !== o || t[1] !== n || t[2] !== r || t[3] !== s || t[4] !== c
      ? ((l =
          c == null
            ? (0, a.jsxs)(a.Fragment, { children: [n, o] })
            : c({ header: n, headerPlacement: r, content: o, panels: s })),
        (t[0] = o),
        (t[1] = n),
        (t[2] = r),
        (t[3] = s),
        (t[4] = c),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=layout-ffcccb5cf8f3.js.map
