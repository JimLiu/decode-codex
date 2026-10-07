import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let n = (0, c.c)(7),
    { entries: i } = e,
    { locale: a } = r(),
    o;
  if (n[0] !== i || n[1] !== a) {
    let e;
    n[3] === a
      ? (e = n[4])
      : ((e = (e, t) =>
          Number(!!e.isTeam) - Number(!!t.isTeam) ||
          Number(!!t.isOwner) - Number(!!e.isOwner) ||
          Number(!!t.isSelf) - Number(!!e.isSelf) ||
          e.label.localeCompare(t.label, a, { sensitivity: `base` })),
        (n[3] = a),
        (n[4] = e));
    let r = i.toSorted(e);
    ((o = r.map((e, n) =>
      (0, u.jsxs)(
        l.Fragment,
        {
          children: [
            e.isTeam &&
              n > 0 &&
              !r[n - 1].isTeam &&
              (0, u.jsx)(`div`, {
                className: `mt-2 text-sm font-medium text-secondary select-none`,
                children: (0, u.jsx)(t, {
                  id: `shareDialog.accessList.teams`,
                  defaultMessage: `Teams`,
                  description: `Subheading separating teams with access from individual people in a sharing dialog; shown only when both people and teams have access`,
                }),
              }),
            e.row,
          ],
        },
        e.id,
      ),
    )),
      (n[0] = i),
      (n[1] = a),
      (n[2] = o));
  } else o = n[2];
  let s;
  return (
    n[5] === o
      ? (s = n[6])
      : ((s = (0, u.jsx)(u.Fragment, { children: o })), (n[5] = o), (n[6] = s)),
    s
  );
}
var c, l, u;
function d() {
  return (d = e(() => {
    ((c = o()), (l = i()), n(), (u = a()));
  }))();
}
export { d as n, s as t };
//# sourceMappingURL=access-list-6a543ca3a14f.js.map
