import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Ckn as a, Kwn as o, skn as s } from "./app-initial-69cd8dbddec5.js";
import { i as c, n as l, r as u, t as d } from "./inline-link-8e4462d9874b.js";
function f(e) {
  let t = (0, p.c)(13),
    { reference: r } = e,
    i = n(),
    a;
  t[0] === r ? (a = t[1]) : ((a = u(r)), (t[0] = r), (t[1] = a));
  let c = a,
    l;
  t[2] === r.provider
    ? (l = t[3])
    : ((l = o(r.provider)), (t[2] = r.provider), (t[3] = l));
  let f = l,
    v;
  t[4] !== i || t[5] !== f || t[6] !== r
    ? ((v =
        f === `google_maps`
          ? h
          : (s(r) ??
            i.formatMessage({
              id: `chatgpt.contentReferences.locationSearch.maps`,
              defaultMessage: `Maps`,
              description: `Fallback label for a location search citation link`,
            }))),
      (t[4] = i),
      (t[5] = f),
      (t[6] = r),
      (t[7] = v))
    : (v = t[7]);
  let y = v,
    b = `${g}${y}${_}`;
  if (c == null) {
    let e;
    return (
      t[8] === b
        ? (e = t[9])
        : ((e = (0, m.jsx)(`span`, { children: b })), (t[8] = b), (t[9] = e)),
      e
    );
  }
  let x;
  return (
    t[10] !== c || t[11] !== y
      ? ((x = (0, m.jsxs)(`span`, {
          children: [g, (0, m.jsx)(d, { href: c, children: y }), _],
        })),
        (t[10] = c),
        (t[11] = y),
        (t[12] = x))
      : (x = t[12]),
    x
  );
}
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((p = i()),
      a(),
      t(),
      c(),
      l(),
      (m = r()),
      (h = `Google Maps`),
      (g = ` (`),
      (_ = `) `));
  }))();
}
v();
export { f as ChatGptLocationSearch };
//# sourceMappingURL=location-search-7684b8b12d32.js.map
