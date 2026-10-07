import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./detail-section-state-29c2010a2f69.js";
function l(e) {
  let r = (0, u.c)(8),
    { children: i, loading: a, onRetry: o } = e,
    s;
  r[0] === i
    ? (s = r[1])
    : ((s =
        i ??
        (0, d.jsx)(n, {
          id: `workspaceAgents.detail.readError`,
          defaultMessage: `Unable to load this section`,
          description: `Error shown when a Workspace Agent detail tab cannot load`,
        })),
      (r[0] = i),
      (r[1] = s));
  let l;
  r[2] !== a || r[3] !== o
    ? ((l =
        o == null
          ? null
          : (0, d.jsx)(t, {
              color: `secondary`,
              size: `toolbar`,
              loading: a,
              onClick: o,
              children: (0, d.jsx)(n, {
                id: `workspaceAgents.detail.retry`,
                defaultMessage: `Try again`,
                description: `Button that retries loading a Workspace Agent detail section or memory file after a read fails`,
              }),
            })),
      (r[2] = a),
      (r[3] = o),
      (r[4] = l))
    : (l = r[4]);
  let f;
  return (
    r[5] !== s || r[6] !== l
      ? ((f = (0, d.jsxs)(c, { role: `alert`, children: [s, l] })),
        (r[5] = s),
        (r[6] = l),
        (r[7] = f))
      : (f = r[7]),
    f
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), i(), s(), (d = a()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=read-error-4f7c435c8492.js.map
