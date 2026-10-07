import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./sharing-dialog-94462863a6e6.js";
function a(e) {
  let t = (0, o.c)(8),
    { onClose: n, pageId: r, requestAccess: a, space: c } = e,
    l;
  t[0] === c.id
    ? (l = t[1])
    : ((l = { type: `space`, id: c.id }), (t[0] = c.id), (t[1] = l));
  let u = r ?? c.root_page_id,
    d = r == null ? c.id : void 0,
    f;
  return (
    t[2] !== n || t[3] !== a || t[4] !== l || t[5] !== u || t[6] !== d
      ? ((f = (0, s.jsx)(i, {
          target: l,
          pageId: u,
          copyLinkSpaceId: d,
          requestAccess: a,
          onClose: n,
        })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = l),
        (t[5] = u),
        (t[6] = d),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = n()), r(), (s = t()));
  }))();
}
c();
export { a as SpaceSharingContent };
//# sourceMappingURL=space-sharing-dialog-7b01b21c8aba.js.map
