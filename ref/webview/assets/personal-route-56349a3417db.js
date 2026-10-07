const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./route-view-d334fd54f83f.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./actions-61ae8b004001.js",
      "./outgoing-chat-checkpoint-a83a053e5266.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./open-b0157c21e797.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  KF as n,
  Qun as r,
  TE as i,
  WF as a,
  Y5t as o,
  eln as s,
  f7t as c,
  n7t as l,
  sfn as u,
  wE as d,
  y7t as f,
} from "./app-shared-122c56612a72.js";
import { a5 as p, i5 as m } from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./personal-page-1cb312140986.js";
function _(e) {
  let t = (0, v.c)(7),
    r = f(p),
    i = f(n),
    { search: a, key: o } = l(),
    s;
  t[0] !== i || t[1] !== a
    ? ((s = i ? new URLSearchParams(a).get(`view`) : null),
      (t[0] = i),
      (t[1] = a),
      (t[2] = s))
    : (s = t[2]);
  let c = s,
    u;
  return (
    t[3] !== o || t[4] !== c || t[5] !== r
      ? ((u = r
          ? (0, y.jsx)(b, {
              navigationKey: o,
              target: {
                kind: `collection`,
                collection: c === `files` || c === `sites` ? c : `personal`,
              },
            })
          : (0, y.jsx)(g, {})),
        (t[3] = o),
        (t[4] = c),
        (t[5] = r),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = u()),
      c(),
      o(),
      d(),
      a(),
      h(),
      m(),
      (y = s()),
      t(),
      (b = i(
        async () =>
          (
            await r(
              async () => {
                let { SpacesWorkspaceContentRoute: e } = await import(
                  `./route-view-d334fd54f83f.js`
                );
                return { SpacesWorkspaceContentRoute: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              import.meta.url,
            )
          ).SpacesWorkspaceContentRoute,
      )));
  }))();
}
x();
export { _ as SpacesPersonalRoute };
//# sourceMappingURL=personal-route-56349a3417db.js.map
