import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let r = (0, c.c)(4),
    { onRetry: i } = e,
    a;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, l.jsx)(n, {
        id: `settings.consumerBilling.loadError`,
        defaultMessage: `Unable to load billing information. Please try again.`,
        description: `Error shown in a consumer Billing settings section when its data request fails. The adjacent Retry button retries that section.`,
      })),
      (r[0] = a))
    : (a = r[0]);
  let o;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, l.jsx)(n, {
        id: `settings.consumerBilling.retry`,
        defaultMessage: `Retry`,
        description: `Button that retries a failed request in consumer Billing settings`,
      })),
      (r[1] = o))
    : (o = r[1]);
  let s;
  return (
    r[2] === i
      ? (s = r[3])
      : ((s = (0, l.jsxs)(`div`, {
          className: `flex items-center gap-2 text-sm text-warning`,
          role: `alert`,
          children: [
            a,
            (0, l.jsx)(t, {
              color: `secondary`,
              size: `toolbar`,
              onClick: i,
              children: o,
            }),
          ],
        })),
        (r[2] = i),
        (r[3] = s)),
    s
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), r(), i(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=query-error-5f98ec41192d.js.map
