import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  V8 as r,
  eln as i,
  sfn as a,
  vtt as o,
} from "./app-shared-122c56612a72.js";
import { XFt as s, YFt as c } from "./app-initial-69cd8dbddec5.js";
import { n as l, r as u } from "./messages-f72e9fa3ca82.js";
function d(e) {
  let n = (0, f.c)(7),
    { ref: i, credits: a, showRequirements: o } = e,
    s = o !== void 0 && o,
    l;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, p.jsx)(r, {})), (n[0] = l))
    : (l = n[0]);
  let u;
  n[1] !== a || n[2] !== s
    ? ((u = (0, p.jsxs)(`span`, {
        className: `inline-flex items-center gap-2 whitespace-normal`,
        children: [
          l,
          s
            ? (0, p.jsx)(t, {
                id: `plugins.incentive.installAndUseRewardBadge`,
                defaultMessage: `Get {credits, plural, one {# credit} other {# credits}} for installing and using`,
                description: `Reward badge on a plugin's own detail page. The page identifies the plugin, so its name is intentionally omitted. Installation and successful use are both required; credits is the server-provided reward amount.`,
                values: { credits: a },
              })
            : (0, p.jsx)(t, {
                id: `plugins.incentive.rewardBadge`,
                defaultMessage: `{credits, plural, one {# credit} other {# credits}}`,
                description: `Promotional workspace credit amount on a plugin offer pill; credits is the server-provided credit count`,
                values: { credits: a },
              }),
        ],
      })),
      (n[1] = a),
      (n[2] = s),
      (n[3] = u))
    : (u = n[3]);
  let d;
  return (
    n[4] !== i || n[5] !== u
      ? ((d = (0, p.jsx)(c, { ref: i, variant: `tip`, children: u })),
        (n[4] = i),
        (n[5] = u),
        (n[6] = d))
      : (d = n[6]),
    d
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = a()), n(), s(), o(), (p = i()));
  }))();
}
function h(e) {
  let n = (0, g.c)(5),
    { children: r, disabledReason: i } = e,
    a;
  n[0] === i ? (a = n[1]) : ((a = l(i)), (n[0] = i), (n[1] = a));
  let o = a,
    s;
  return (
    n[2] !== r || n[3] !== o
      ? ((s = o == null ? r : (0, _.jsx)(t, { ...o })),
        (n[2] = r),
        (n[3] = o),
        (n[4] = s))
      : (s = n[4]),
    s
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = a()), n(), u(), (_ = i()));
  }))();
}
export { m as i, v as n, d as r, h as t };
//# sourceMappingURL=plugin-disabled-reason-5d537fdb666d.js.map
