import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { SFt as r, gFt as i } from "./app-initial-69cd8dbddec5.js";
import { $y as a, Qy as o } from "./app-primary-1a9a7a89414a.js";
function s(e) {
  for (let [t, n] of e.entries()) {
    if (n.isEligible) return t;
    if (n.isLoading) return;
  }
  return null;
}
function c({ entries: e, trackVisibility: t = !0 }) {
  let n = (0, l.useRef)(void 0),
    r = n.current;
  if (r === void 0) {
    let t = s(e);
    t !== void 0 && ((n.current = t), (r = t));
  }
  if (r == null) return null;
  let a = e[r];
  if (a == null || a.isLoading || !a.isEligible || a.content == null)
    return null;
  let c =
    a.pageContextClaim == null
      ? a.content
      : (0, u.jsx)(o, { claim: a.pageContextClaim, children: a.content });
  return t ? (0, u.jsx)(o, { claim: i.HomeAnnouncement, children: c }) : c;
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = t()), a(), r(), (u = n()));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=home-announcement-slot-3d96dbc08657.js.map
