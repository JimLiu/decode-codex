import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  cfn as r,
  eln as i,
  sfn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { do as s, po as c } from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./task-summary-8590231545b7.js";
function d(e) {
  let t = (0, f.c)(4),
    { attributes: n } = e,
    r = (0, p.useContext)(s),
    i;
  t[0] === n ? (i = t[1]) : ((i = h.safeParse(n)), (t[0] = n), (t[1] = i));
  let a = i;
  if (!a.success || r?.isReadOnly) return null;
  let o;
  return (
    t[2] === a.data.id
      ? (o = t[3])
      : ((o = (0, m.jsx)(u, { automationId: a.data.id, source: `cloud` })),
        (t[2] = a.data.id),
        (t[3] = o)),
    o
  );
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    ((f = a()),
      (p = r()),
      o(),
      c(),
      l(),
      (m = i()),
      (h = n({ id: t().min(1) })));
  }))();
}
g();
export { d as ScheduledTaskReceiptDirective };
//# sourceMappingURL=receipt-directive-356ee4f5c5f8.js.map
