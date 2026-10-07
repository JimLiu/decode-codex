import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  F$ as n,
  ME as r,
  Nin as i,
  Oin as a,
  P$ as o,
  PE as s,
  d6 as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  vtt as p,
  y7t as m,
  z6 as h,
} from "./app-shared-122c56612a72.js";
import { $p as g, Zp as _, em as v } from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let a = (0, b.c)(8),
    { conversationId: o, handoff: s } = e,
    l = d(t),
    u = m(n),
    f = m(_);
  if (
    u ||
    !f ||
    l.value.routeKind !== `local-thread` ||
    l.value.conversationId !== o
  )
    return null;
  let p;
  a[0] !== s || a[1] !== l
    ? ((p = () => {
        v(l, void 0, { handoff: { ...s, requestId: crypto.randomUUID() } });
      }),
      (a[0] = s),
      (a[1] = l),
      (a[2] = p))
    : (p = a[2]);
  let g;
  a[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, x.jsx)(h, {})), (a[3] = g))
    : (g = a[3]);
  let y, S;
  a[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, x.jsx)(`span`, {
        className: `flex-1 text-start wrap-anywhere whitespace-normal`,
        children: (0, x.jsx)(i, {
          id: `restricted.aeon.computer.handoffOpen`,
          defaultMessage: `Open computer`,
          description: `Opens the dot's shared computer at the offered browser tab. Taking control is a separate action.`,
        }),
      })),
      (S = (0, x.jsx)(c, {})),
      (a[4] = y),
      (a[5] = S))
    : ((y = a[4]), (S = a[5]));
  let C;
  return (
    a[6] === p
      ? (C = a[7])
      : ((C = (0, x.jsxs)(r, {
          className: `w-fit max-w-full gap-2`,
          color: `secondary`,
          radius: `full`,
          size: `large`,
          onClick: p,
          children: [g, y, S],
        })),
        (a[6] = p),
        (a[7] = C)),
    C
  );
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = f()), u(), a(), s(), p(), o(), g(), (x = l()));
  }))();
}
export { S as n, y as t };
//# sourceMappingURL=handoff-7342c11163cb.js.map
