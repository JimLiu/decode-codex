import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { _F as a, gF as o } from "./app-initial-69cd8dbddec5.js";
import { r as s, t as c } from "./document-title-bf42f134362c.js";
function l() {
  let e = (0, u.c)(7),
    t = n(),
    r;
  e[0] === t
    ? (r = e[1])
    : ((r = t.formatMessage({
        id: `sidebarElectron.archivedTasks.title`,
        defaultMessage: `Archive`,
        description: `Title of the archived chats view`,
      })),
      (e[0] = t),
      (e[1] = r));
  let i;
  e[2] === r
    ? (i = e[3])
    : ((i = (0, d.jsx)(c, { title: r })), (e[2] = r), (e[3] = i));
  let a;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, d.jsx)(o, { layout: `page` })), (e[4] = a))
    : (a = e[4]);
  let s;
  return (
    e[5] === i
      ? (s = e[6])
      : ((s = (0, d.jsxs)(d.Fragment, { children: [i, a] })),
        (e[5] = i),
        (e[6] = s)),
    s
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), t(), s(), a(), (d = r()));
  }))();
}
f();
export { l as ArchivePage };
//# sourceMappingURL=page-41c9c903cc29.js.map
