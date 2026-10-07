import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { i as a, n as o, r as s, t as c } from "./login-page-c671339faac6.js";
function l(e) {
  let n = (0, u.c)(6),
    { callbackPath: r } = e,
    i;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, d.jsx)(t, {
        id: `orbit.landing.loginDescription`,
        defaultMessage: `Use your ChatGPT account to get started with dots`,
        description: `Explanation on the dots landing sign-in screen. ChatGPT is a product name; dots is a common noun, lowercase except at the start of a sentence.`,
      })),
      (n[0] = i))
    : (i = n[0]);
  let a;
  n[1] === r
    ? (a = n[2])
    : ((a = (0, d.jsx)(c, {
        presentation: `focused`,
        callbackPath: r,
        screenHint: `login`,
        description: i,
      })),
      (n[1] = r),
      (n[2] = a));
  let o;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, d.jsx)(s, { placement: `inline` })), (n[3] = o))
    : (o = n[3]);
  let l;
  return (
    n[4] === a
      ? (l = n[5])
      : ((l = (0, d.jsxs)(`div`, {
          className: `flex h-full flex-col`,
          children: [a, o],
        })),
        (n[4] = a),
        (n[5] = l)),
    l
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), n(), a(), o(), (d = r()));
  }))();
}
f();
export { l as DotsLandingLoginPage };
//# sourceMappingURL=landing-login-page-59e092be96a9.js.map
