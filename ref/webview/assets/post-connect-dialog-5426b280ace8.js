import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { ipn as r } from "./app-initial-69cd8dbddec5.js";
import { n as i, t as a } from "./dialog-498b292d2162.js";
function o(e) {
  let t = (0, s.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ widget: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === r.viewParams
    ? (i = t[4])
    : ((i = { ...r.viewParams, enableHealthReconciliation: !0 }),
      (t[3] = r.viewParams),
      (t[4] = i));
  let o;
  t[5] !== i || t[6] !== r
    ? ((o = { ...r, viewParams: i }), (t[5] = i), (t[6] = r), (t[7] = o))
    : (o = t[7]);
  let l;
  return (
    t[8] !== n || t[9] !== o
      ? ((l = (0, c.jsx)(a, {
          ...n,
          widget: o,
          widgetOwnsCloseButton: !0,
          widthHint: 464,
        })),
        (t[8] = n),
        (t[9] = o),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = n()), i(), r(), (c = t()));
  }))();
}
l();
export { o as HealthPostConnectDialog };
//# sourceMappingURL=post-connect-dialog-5426b280ace8.js.map
