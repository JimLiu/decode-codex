import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  CB as r,
  JB as i,
  YB as a,
  wB as o,
} from "./app-initial-69cd8dbddec5.js";
import { t as s } from "./app-info-b43c099f07b0.js";
function c(e) {
  let t = (0, l.c)(20),
    { app: n, area: r, onConnected: a, onOpenChange: c, reauthLinkId: d } = e,
    { handleAppConnected: f, handleAppConnectOAuthStarted: p } = o(),
    m;
  t[0] === n ? (m = t[1]) : ((m = s(n)), (t[0] = n), (t[1] = m));
  let h = d == null ? `missing_link` : `reauth_required`,
    g;
  t[2] !== d || t[3] !== h
    ? ((g = { authReason: h, linkId: d }), (t[2] = d), (t[3] = h), (t[4] = g))
    : (g = t[4]);
  let _ = d != null,
    v;
  t[5] !== n.id || t[6] !== f || t[7] !== a
    ? ((v = () => {
        (f(n.id), a());
      }),
      (t[5] = n.id),
      (t[6] = f),
      (t[7] = a),
      (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== r || t[10] !== p
    ? ((y = (e) => p({ ...e, pastedLinkProductExperience: r })),
      (t[9] = r),
      (t[10] = p),
      (t[11] = y))
    : (y = t[11]);
  let b;
  return (
    t[12] !== c ||
    t[13] !== d ||
    t[14] !== m ||
    t[15] !== g ||
    t[16] !== _ ||
    t[17] !== v ||
    t[18] !== y
      ? ((b = (0, u.jsx)(i, {
          app: m,
          connectorAuth: g,
          isReconnecting: _,
          onConnected: v,
          onOAuthStarted: y,
          onOpenChange: c,
          reauthLinkId: d,
        })),
        (t[12] = c),
        (t[13] = d),
        (t[14] = m),
        (t[15] = g),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y),
        (t[19] = b))
      : (b = t[19]),
    b
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = n()), r(), a(), (u = t()));
  }))();
}
d();
export { c as LibraryPastedLinkConnectModal };
//# sourceMappingURL=pasted-link-connect-modal-87a0379ff206.js.map
