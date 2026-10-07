import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { GFn as r, qFn as i } from "./app-initial-69cd8dbddec5.js";
function a(e) {
  let t = (0, o.c)(5),
    { children: n } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, s.jsx)(`span`, { className: `opacity-0`, children: n })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, s.jsx)(`span`, {
        className: `absolute inset-0 flex items-center`,
        "aria-hidden": !0,
        children: (0, s.jsx)(r, {
          className: `w-full`,
          as: `span`,
          size: `sm`,
        }),
      })),
      (t[2] = a))
    : (a = t[2]);
  let c;
  return (
    t[3] === i
      ? (c = t[4])
      : ((c = (0, s.jsxs)(`span`, {
          className: `relative inline-block`,
          children: [i, a],
        })),
        (t[3] = i),
        (t[4] = c)),
    c
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = n()), i(), (s = t()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=loading-placeholder-5f99483dd3ce.js.map
