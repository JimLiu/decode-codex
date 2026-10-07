import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  eln as t,
  f7t as n,
  sfn as r,
  y7t as i,
} from "./app-shared-122c56612a72.js";
import { Ii as a, Ri as o } from "./app-initial-69cd8dbddec5.js";
import { c as s, l as c, u as l } from "./panel-state-1e9acefa7a03.js";
import { r as u, t as d } from "./artifact-accessories-c70444a0fe5f.js";
import { n as f, r as p } from "./scope-57fe71b1fe81.js";
import { n as m, t as h } from "./execution-policy-status-2fbfef995a89.js";
import {
  n as g,
  t as _,
} from "./code-execution-account-policy-998131fa621e.js";
import { n as v, r as y, t as b } from "./document-c1dbf2188913.js";
function x(e) {
  let t = (0, S.c)(12),
    { fileName: n, content: r, sharedFrameKey: o } = e,
    s = i(_);
  if (s.status !== `allowed`) {
    let e;
    return (
      t[0] === s.status
        ? (e = t[1])
        : ((e = (0, C.jsx)(h, { status: s.status })),
          (t[0] = s.status),
          (t[1] = e)),
      e
    );
  }
  let c;
  t[2] === n ? (c = t[3]) : ((c = { path: n }), (t[2] = n), (t[3] = c));
  let l = s.networkAccessEnabled ? v : y,
    u;
  t[4] === o
    ? (u = t[5])
    : ((u = o == null ? void 0 : { key: o, surface: `panel` }),
      (t[4] = o),
      (t[5] = u));
  let d;
  return (
    t[6] !== r || t[7] !== n || t[8] !== c || t[9] !== l || t[10] !== u
      ? ((d = (0, C.jsx)(a, {
          attributes: c,
          embeddedHtml: r,
          embeddedFillContainer: !0,
          presentation: `app-block`,
          sandboxDocument: l,
          sharedFrame: u,
          onSendFollowUpMessage: null,
          title: n,
        })),
        (t[6] = r),
        (t[7] = n),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = r()), n(), m(), g(), o(), b(), (C = t()));
  }))();
}
function T(e) {
  let t = (0, E.c)(12),
    {
      accountId: n,
      children: r,
      fileInfoSource: a,
      ownerId: o,
      panelClearsHeader: l,
      userId: u,
    } = e,
    f = i(p),
    m = o;
  if (m == null && a != null) {
    let e;
    (t[0] === a ? (e = t[1]) : ((e = s(a)), (t[0] = a), (t[1] = e)), (m = e));
  } else if (m == null && f != null) {
    let e;
    (t[2] === f.file.libraryFileId
      ? (e = t[3])
      : ((e = c(f.file.libraryFileId)),
        (t[2] = f.file.libraryFileId),
        (t[3] = e)),
      (m = e));
  }
  let h = f ?? void 0,
    g;
  return (
    t[4] !== n ||
    t[5] !== r ||
    t[6] !== a ||
    t[7] !== m ||
    t[8] !== l ||
    t[9] !== h ||
    t[10] !== u
      ? ((g = (0, D.jsx)(d, {
          accountId: n,
          fileInfoSource: a,
          ownerId: m,
          panelClearsHeader: l,
          userId: u,
          versionHistory: h,
          children: r,
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = a),
        (t[7] = m),
        (t[8] = l),
        (t[9] = h),
        (t[10] = u),
        (t[11] = g))
      : (g = t[11]),
    g
  );
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = r()), n(), u(), l(), f(), (D = t()));
  }))();
}
export { w as i, O as n, x as r, T as t };
//# sourceMappingURL=accessories-layout-f12bf0046197.js.map
