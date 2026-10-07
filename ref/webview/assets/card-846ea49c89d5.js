import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(5),
    { children: n, title: r } = e,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o =
        r == null
          ? null
          : (0, a.jsx)(`div`, {
              className: `mb-2 font-semibold text-default`,
              children: r,
            })),
      (t[0] = r),
      (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== o
      ? ((s = (0, a.jsxs)(`div`, {
          className: `my-3 max-w-[40rem] rounded-lg border border-subtle bg-surface-secondary/92 p-3 text-sm text-default`,
          "data-testid": `chatgpt-content-reference-card`,
          children: [o, n],
        })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=card-846ea49c89d5.js.map
