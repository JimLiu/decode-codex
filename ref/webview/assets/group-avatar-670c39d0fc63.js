import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  PG as n,
  S7 as r,
  _7t as i,
  eln as a,
  f7t as o,
  sfn as s,
  vtt as c,
} from "./app-shared-122c56612a72.js";
import {
  n as l,
  t as u,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import { n as d, t as f } from "./team-avatar-fef5b0ac6318.js";
function p(e) {
  let n = (0, m.c)(5),
    { groupId: a } = e,
    { accountId: o } = t(),
    { data: s } = i(l, o ?? ``, { enabled: o != null }) ?? {},
    c;
  n[0] !== a || n[1] !== s
    ? ((c = s?.find((e) => e.id === a)), (n[0] = a), (n[1] = s), (n[2] = c))
    : (c = n[2]);
  let u = c,
    d;
  return (
    n[3] === u
      ? (d = n[4])
      : ((d =
          u == null
            ? (0, h.jsx)(r, { className: `text-secondary` })
            : (0, h.jsx)(f, { avatar: u.avatar, size: `small` })),
        (n[3] = u),
        (n[4] = d)),
    d
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = s()), o(), u(), n(), c(), d(), (h = a()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=group-avatar-670c39d0fc63.js.map
