import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { Gp as r, Wp as i } from "./app-initial-69cd8dbddec5.js";
function a(e) {
  let t = (0, o.c)(10),
    { avatarSeed: n, name: r, status: a } = e,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = (0, s.jsx)(i, { className: `size-6`, seed: n, "aria-hidden": !0 })),
      (t[0] = n),
      (t[1] = c));
  let l;
  t[2] === r
    ? (l = t[3])
    : ((l = (0, s.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = l));
  let u;
  t[4] === a
    ? (u = t[5])
    : ((u = (0, s.jsx)(`span`, {
        className: `shrink-0 text-xs text-codex-description`,
        children: a,
      })),
      (t[4] = a),
      (t[5] = u));
  let d;
  return (
    t[6] !== c || t[7] !== l || t[8] !== u
      ? ((d = (0, s.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1.5 text-sm leading-5`,
          children: [c, l, u],
        })),
        (t[6] = c),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = n()), r(), (s = t()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=subagent-row-dbf9cbf69a48.js.map
