import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Atn as t,
  BT as n,
  eln as r,
  ktn as i,
  sfn as a,
  zT as o,
} from "./app-shared-122c56612a72.js";
import { bC as s, vC as c } from "./app-initial-69cd8dbddec5.js";
function l(e) {
  let t = (0, d.c)(5),
    { avatar: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, f.jsx)(`span`, {
        className: `flex size-9 shrink-0 items-center justify-center`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, f.jsxs)(`div`, {
          className: `inline-flex h-9 max-w-full min-w-0 items-center gap-1 overflow-hidden`,
          children: [i, r],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function u(e) {
  let r = (0, d.c)(3),
    { children: i } = e,
    a = t(),
    o = n();
  if (!a) return null;
  let s = !o,
    l;
  return (
    r[0] !== i || r[1] !== s
      ? ((l = (0, f.jsx)(c, {
          className: `max-w-[432px] min-w-0 truncate text-sm leading-5 tracking-[-0.14px] text-tertiary select-none`,
          active: s,
          children: i,
        })),
        (r[0] = i),
        (r[1] = s),
        (r[2] = l))
      : (l = r[2]),
    l
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = a()), i(), o(), s(), (f = r()));
  }))();
}
export { u as n, p as r, l as t };
//# sourceMappingURL=aeon-response-status-row-97d45d578583.js.map
