import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  b7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { $In as a, HIn as o } from "./app-initial-69cd8dbddec5.js";
import { Ac as s, Oc as c } from "./app-primary-1a9a7a89414a.js";
function l(e) {
  let n = (0, u.c)(9),
    {
      clientThreadId: r,
      onLocalConversationCreated: i,
      registerSubmitHandler: a,
    } = e,
    s;
  n[0] === r
    ? (s = n[1])
    : ((s = {
        kind: `new`,
        entrypoint: `home`,
        browserTabMentionConversationId: r,
        routeConversationId: null,
        aeonStartTarget: `durable`,
      }),
      (n[0] = r),
      (n[1] = s));
  let l;
  n[2] !== r || n[3] !== i || n[4] !== a
    ? ((l = (0, d.jsx)(c, {
        browserConversationId: r,
        newConversationNavigation: `stay`,
        onLocalConversationCreated: i,
        registerSubmitHandler: a,
        selectedProject: null,
        showSurface: !1,
      })),
      (n[2] = r),
      (n[3] = i),
      (n[4] = a),
      (n[5] = l))
    : (l = n[5]);
  let f;
  return (
    n[6] !== s || n[7] !== l
      ? ((f = (0, d.jsx)(t, { scope: o, value: s, children: l })),
        (n[6] = s),
        (n[7] = l),
        (n[8] = f))
      : (f = n[8]),
    f
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), r(), s(), a(), (d = n()));
  }))();
}
f();
export { l as OrbitCreationStartup };
//# sourceMappingURL=creation-startup-101afc127865.js.map
