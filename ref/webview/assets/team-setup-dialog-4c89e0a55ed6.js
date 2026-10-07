const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./team-setup-dialog-828b90f5b419.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./availability-92d422dc61d1.js",
      "./setup-dialog-f9a35c0c90ef.js",
      "./team-dialogs-2232421f0684.js",
      "./team-avatar-fef5b0ac6318.js",
      "./state-d61d121cdc33.js",
      "./add-team-member-dialog-64d003bd0231.js",
      "./profile-avatar-b44e1907dc25.js",
      "./use-workspace-users-ee9dc4da333e.js",
      "./dialog-utils-21c4d759328d.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  TE as r,
  cfn as i,
  eln as a,
  f7t as o,
  ikt as s,
  mkt as c,
  sfn as l,
  wE as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import { n as f, t as p } from "./add-team-member-dialog-64d003bd0231.js";
function m(e) {
  let t = (0, h.c)(9),
    n = d(s),
    r = (0, g.useEffectEvent)(e.onClose),
    i;
  t[0] !== r || t[1] !== n || t[2] !== e.accountId
    ? ((i = () => {
        n !== e.accountId && r();
      }),
      (t[0] = r),
      (t[1] = n),
      (t[2] = e.accountId),
      (t[3] = i))
    : (i = t[3]);
  let a;
  if (
    (t[4] !== n || t[5] !== e.accountId
      ? ((a = [n, e.accountId]), (t[4] = n), (t[5] = e.accountId), (t[6] = a))
      : (a = t[6]),
    (0, g.useEffect)(i, a),
    n !== e.accountId)
  )
    return null;
  let o;
  return (
    t[7] === e
      ? (o = t[8])
      : ((o =
          v == null
            ? (0, _.jsx)(p, {
                accountId: e.accountId,
                teamId: e.team.id,
                onClose: e.onClose,
              })
            : (0, _.jsx)(v, { ...e })),
        (t[7] = e),
        (t[8] = o)),
    o
  );
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = l()),
      o(),
      (g = i()),
      c(),
      u(),
      f(),
      (_ = a()),
      t(),
      (v = r(() =>
        n(
          () =>
            import(`./team-setup-dialog-828b90f5b419.js`).then(
              (e) => e.TeamSetupDialog,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
          import.meta.url,
        ),
      )));
  }))();
}
y();
export { m as TeamSetupDialog };
//# sourceMappingURL=team-setup-dialog-4c89e0a55ed6.js.map
