import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  Xln as r,
  Zln as i,
  eyn as a,
  tyn as o,
} from "./app-initial-69cd8dbddec5.js";
import { n as s, t as c } from "./lock-f46fa0889938.js";
function l(e) {
  let t = (0, u.c)(23),
    {
      accessMessage: n,
      description: i,
      learnMoreLabel: a,
      learnMoreUrl: s,
      title: l,
    } = e,
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, d.jsx)(c, { "aria-hidden": !0, className: `icon-sm` })),
      (t[0] = f))
    : (f = t[0]);
  let p;
  t[1] === n
    ? (p = t[2])
    : ((p = (0, d.jsxs)(`div`, {
        className: `flex items-center gap-2 text-base leading-6 text-secondary`,
        children: [f, n],
      })),
      (t[1] = n),
      (t[2] = p));
  let m;
  t[3] === l
    ? (m = t[4])
    : ((m = (0, d.jsx)(`h1`, {
        className: `heading-xl font-normal text-default`,
        children: l,
      })),
      (t[3] = l),
      (t[4] = m));
  let h;
  t[5] === i
    ? (h = t[6])
    : ((h = (0, d.jsx)(`p`, {
        className: `max-w-2xl text-base leading-6 text-secondary`,
        children: i,
      })),
      (t[5] = i),
      (t[6] = h));
  let g;
  t[7] === s
    ? (g = t[8])
    : ((g = (e) => {
        o({ event: e, href: s, initiator: `open_in_browser_bridge` });
      }),
      (t[7] = s),
      (t[8] = g));
  let _;
  t[9] === s
    ? (_ = t[10])
    : ((_ = (0, d.jsx)(r, { className: `icon-sm`, href: s })),
      (t[9] = s),
      (t[10] = _));
  let v;
  t[11] !== a || t[12] !== s || t[13] !== g || t[14] !== _
    ? ((v = (0, d.jsxs)(`a`, {
        className: `inline-flex cursor-interaction items-center gap-1 text-base leading-6 text-info hover:underline`,
        href: s,
        onClick: g,
        children: [a, _],
      })),
      (t[11] = a),
      (t[12] = s),
      (t[13] = g),
      (t[14] = _),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== m || t[17] !== h || t[18] !== v
    ? ((y = (0, d.jsxs)(`div`, {
        className: `flex flex-col items-center gap-4`,
        children: [m, h, v],
      })),
      (t[16] = m),
      (t[17] = h),
      (t[18] = v),
      (t[19] = y))
    : (y = t[19]);
  let b;
  return (
    t[20] !== p || t[21] !== y
      ? ((b = (0, d.jsx)(`main`, {
          className: `flex h-full min-h-0 flex-1 items-center justify-center px-panel`,
          children: (0, d.jsxs)(`div`, {
            className: `flex w-full max-w-3xl flex-col items-center gap-8 text-center select-none`,
            children: [p, y],
          }),
        })),
        (t[20] = p),
        (t[21] = y),
        (t[22] = b))
      : (b = t[22]),
    b
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = n()), a(), i(), s(), (d = t()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=access-splash-8a9159ea2403.js.map
