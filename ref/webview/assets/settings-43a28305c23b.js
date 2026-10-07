import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Nin as n,
  Oin as r,
  eln as i,
  sfn as a,
  zT as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./billing-analytics-5aae9385f43f.js";
function l(e) {
  let r = (0, u.c)(4),
    { isPolling: i } = e,
    a = i === void 0 || i,
    o = t(),
    s;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, d.jsx)(`p`, {
        className: `text-sm text-secondary`,
        children: (0, d.jsx)(n, {
          id: `settings.usage.enterprise.consumerOverride.subtitle`,
          defaultMessage: `Restricted view used solely for OpenAI internal testing. Shows your real usage in this workspace.`,
          description: `Explains that this restricted consumer analytics view is only for OpenAI internal testing and shows the signed-in member's real usage in the active workspace`,
        }),
      })),
      (r[0] = s))
    : (s = r[0]);
  let l;
  return (
    r[1] !== a || r[2] !== o
      ? ((l = (0, d.jsxs)(d.Fragment, {
          children: [
            s,
            (0, d.jsx)(c, {
              isPolling: a,
              canViewCreditSettings: !1,
              reduceMotion: o,
              scope: `consumer`,
              workspaceTaskUsage: !0,
            }),
          ],
        })),
        (r[1] = a),
        (r[2] = o),
        (r[3] = l))
      : (l = r[3]),
    l
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = a()), r(), o(), s(), (d = i()));
  }))();
}
f();
export { l as ConsumerViewSettings };
//# sourceMappingURL=settings-43a28305c23b.js.map
