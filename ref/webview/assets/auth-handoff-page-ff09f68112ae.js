import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./page-layout-6151cc34cfc5.js";
function l(e) {
  let r = (0, u.c)(15),
    { result: i, pending: a, onRetry: o, validateBeforeNavigate: s } = e,
    l;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, d.jsx)(n, {
        id: `browser.auth.handoff.title`,
        defaultMessage: `Continue to sign in`,
        description: `Heading while automatically continuing an authentication flow`,
      })),
      (r[0] = l))
    : (l = r[0]);
  let f;
  r[1] !== i || r[2] !== s
    ? ((f = i?.ok
        ? (0, d.jsx)(`a`, {
            ref: (e) => {
              e && s?.() !== !1 && window.location.replace(i.url);
            },
            href: i.url,
            children: (0, d.jsx)(n, {
              id: `browser.auth.handoff.continue`,
              defaultMessage: `Continue`,
              description: `Fallback link to continue authentication if automatic navigation did not occur`,
            }),
          })
        : null),
      (r[1] = i),
      (r[2] = s),
      (r[3] = f))
    : (f = r[3]);
  let p;
  r[4] !== a || r[5] !== i?.ok
    ? ((p =
        !i?.ok && a
          ? (0, d.jsx)(`p`, {
              role: `status`,
              children: (0, d.jsx)(n, {
                id: `browser.auth.login.pending`,
                defaultMessage: `Connecting…`,
                description: `Label while the ChatGPT browser login page waits for the selected authentication provider`,
              }),
            })
          : null),
      (r[4] = a),
      (r[5] = i?.ok),
      (r[6] = p))
    : (p = r[6]);
  let m;
  r[7] !== o || r[8] !== a || r[9] !== i?.ok
    ? ((m =
        !i?.ok && !a
          ? (0, d.jsxs)(d.Fragment, {
              children: [
                (0, d.jsx)(`p`, {
                  role: `alert`,
                  className: `text-sm text-danger`,
                  children: (0, d.jsx)(n, {
                    id: `browser.auth.handoff.failed`,
                    defaultMessage: `We couldn’t sign you in. Please try again`,
                    description: `Error after an automatic authentication handoff fails; the user can retry the same handoff`,
                  }),
                }),
                (0, d.jsx)(t, {
                  type: `button`,
                  color: `primary`,
                  size: `auth`,
                  onClick: o,
                  children: (0, d.jsx)(n, {
                    id: `browser.auth.handoff.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry the same authentication handoff after it fails`,
                  }),
                }),
              ],
            })
          : null),
      (r[7] = o),
      (r[8] = a),
      (r[9] = i?.ok),
      (r[10] = m))
    : (m = r[10]);
  let h;
  return (
    r[11] !== f || r[12] !== p || r[13] !== m
      ? ((h = (0, d.jsxs)(c, { title: l, children: [f, p, m] })),
        (r[11] = f),
        (r[12] = p),
        (r[13] = m),
        (r[14] = h))
      : (h = r[14]),
    h
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), i(), s(), (d = a()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=auth-handoff-page-ff09f68112ae.js.map
