import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./page-24ede35ee13d.js";
import { n as a, t as o } from "./onboarding-24926115a4d5.js";
function s(e) {
  let t = (0, c.c)(5),
    { welcomeCard: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, l.jsx)(i, { welcomeCard: n })), (t[0] = n), (t[1] = r));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, l.jsx)(o, {})), (t[2] = a))
    : (a = t[2]);
  let s;
  return (
    t[3] === r
      ? (s = t[4])
      : ((s = (0, l.jsxs)(l.Fragment, { children: [r, a] })),
        (t[3] = r),
        (t[4] = s)),
    s
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = n()), r(), a(), (l = t()));
  }))();
}
u();
export { s as SpacesLandingRoute };
//# sourceMappingURL=landing-route-c0bedcccf036.js.map
