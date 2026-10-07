import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  eln as n,
  gJt as r,
  hJt as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./thumbnail-af093facde19.js";
function c(e) {
  let t = (0, l.c)(5),
    { sessionId: n, title: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = () => r.getRenderedOutput(n)), (t[0] = n), (t[1] = a));
  let [o] = (0, u.useState)(a),
    c;
  return (
    t[2] !== o || t[3] !== i
      ? ((c = (0, d.jsx)(s, { title: i, outputTail: o })),
        (t[2] = o),
        (t[3] = i),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = a()), (u = t()), o(), i(), (d = n()));
  }))();
}
export { f as n, c as t };
//# sourceMappingURL=registered-8e451c18f24e.js.map
