import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  Nin as i,
  Oin as a,
  US as o,
  YS as s,
  ZS as c,
  eC as l,
  eln as u,
  sfn as d,
  tC as f,
} from "./app-shared-122c56612a72.js";
function p(e) {
  let a = (0, m.c)(6),
    { onClose: s } = e,
    u;
  a[0] === s
    ? (u = a[1])
    : ((u = (e) => {
        e || s();
      }),
      (a[0] = s),
      (a[1] = u));
  let d;
  a[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, h.jsx)(l, {
        children: (0, h.jsx)(i, {
          id: `chatgptConversations.preciseLocation.permissionDenied.title`,
          defaultMessage: `Turn on location access`,
          description: `Title of a dialog shown after ChatGPT cannot get precise location because browser permission was already blocked. It asks the user to enable this site's Location permission in their browser. Keep this headline concise.`,
        }),
      })),
      (a[2] = d))
    : (d = a[2]);
  let f;
  a[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, h.jsx)(o, {
        children: (0, h.jsx)(r, {
          children: (0, h.jsx)(n, {
            className: `select-none`,
            title: d,
            subtitle: (0, h.jsx)(t, {
              children: (0, h.jsx)(i, {
                id: `chatgptConversations.preciseLocation.permissionDenied.description`,
                defaultMessage: `Open your browser's site settings from the icon beside the address bar, set Location to Allow, then refresh the page`,
                description: `Instructions in a ChatGPT dialog shown when browser location permission was already blocked. Explain how to enable this site's Location permission using the browser's site-controls icon, then reload ChatGPT. This is plain text with no interactive link or placeholders.`,
              }),
            }),
          }),
        }),
      })),
      (a[3] = f))
    : (f = a[3]);
  let p;
  return (
    a[4] === u
      ? (p = a[5])
      : ((p = (0, h.jsx)(c, {
          open: !0,
          size: `compact`,
          onOpenChange: u,
          children: f,
        })),
        (a[4] = u),
        (a[5] = p)),
    p
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = d()), a(), f(), s(), (h = u()));
  }))();
}
g();
export { p as ChatGptLocationPermissionDeniedDialog };
//# sourceMappingURL=permission-denied-dialog-acdc0efbc1cd.js.map
