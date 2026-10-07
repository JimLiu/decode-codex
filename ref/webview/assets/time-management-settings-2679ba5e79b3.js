import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Y5t as n,
  eln as r,
  n7t as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
function o() {
  let e = (0, s.c)(16),
    n = i(),
    r,
    a,
    o,
    l,
    u;
  if (e[0] !== n.search || e[1] !== n.state) {
    let i = new URLSearchParams(n.search);
    (i.get(`view`) !== `quiet-hours` &&
      i.get(`view`) !== `study-hours` &&
      i.set(`view`, `time-management`),
      (r = t),
      (l = !0),
      (u = n.state),
      (o = `/settings/safety`),
      (a = i.toString()),
      (e[0] = n.search),
      (e[1] = n.state),
      (e[2] = r),
      (e[3] = a),
      (e[4] = o),
      (e[5] = l),
      (e[6] = u));
  } else ((r = e[2]), (a = e[3]), (o = e[4]), (l = e[5]), (u = e[6]));
  let d = `?${a}`,
    f;
  e[7] !== n.hash || e[8] !== o || e[9] !== d
    ? ((f = { pathname: o, search: d, hash: n.hash }),
      (e[7] = n.hash),
      (e[8] = o),
      (e[9] = d),
      (e[10] = f))
    : (f = e[10]);
  let p;
  return (
    e[11] !== r || e[12] !== l || e[13] !== u || e[14] !== f
      ? ((p = (0, c.jsx)(r, { replace: l, state: u, to: f })),
        (e[11] = r),
        (e[12] = l),
        (e[13] = u),
        (e[14] = f),
        (e[15] = p))
      : (p = e[15]),
    p
  );
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = a()), n(), (c = r()));
  }))();
}
l();
export { o as ChatGptTimeManagementSettings };
//# sourceMappingURL=time-management-settings-2679ba5e79b3.js.map
