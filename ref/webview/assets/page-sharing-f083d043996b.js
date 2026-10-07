import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  $R as a,
  A5t as o,
  D5t as s,
  FR as c,
  JR as l,
  PR as u,
  QR as d,
  R5t as f,
  XR as p,
  z5t as m,
} from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./sharing-dialog-94462863a6e6.js";
function _(e) {
  let n = (0, v.c)(19),
    r = t(o, e.pageId),
    { space: i, isDriveBacked: a, isSpaceRoot: s } = t(m, e.pageId),
    c = a === !0 ? (r?.drive_space_id ?? i?.id) : void 0,
    p = a == null,
    h;
  n[0] === p ? (h = n[1]) : ((h = { enabled: p }), (n[0] = p), (n[1] = h));
  let _ = t(f, e.pageId, h);
  if (a !== !0 || (c == null && r?.drive_scope !== `personal`)) {
    let t;
    n[2] === e.pageId
      ? (t = n[3])
      : ((t = (0, y.jsx)(u, { kind: `page`, id: e.pageId })),
        (n[2] = e.pageId),
        (n[3] = t));
    let r = !_?.isError && a == null,
      i;
    n[4] === _
      ? (i = n[5])
      : ((i = (0, y.jsx)(d, {
          isLoading: !1,
          onRetry: () => void _?.refetch(),
        })),
        (n[4] = _),
        (n[5] = i));
    let o;
    return (
      n[6] !== t || n[7] !== r || n[8] !== i
        ? ((o = (0, y.jsx)(l, { title: t, isLoading: r, children: i })),
          (n[6] = t),
          (n[7] = r),
          (n[8] = i),
          (n[9] = o))
        : (o = n[9]),
      o
    );
  }
  let b;
  n[10] !== c || n[11] !== s || n[12] !== e.pageId
    ? ((b =
        c != null && s === !0
          ? { type: `space`, id: c }
          : { type: `page`, id: e.pageId }),
      (n[10] = c),
      (n[11] = s),
      (n[12] = e.pageId),
      (n[13] = b))
    : (b = n[13]);
  let x;
  return (
    n[14] !== e.onClose ||
    n[15] !== e.pageId ||
    n[16] !== e.requestAccess ||
    n[17] !== b
      ? ((x = (0, y.jsx)(g, {
          target: b,
          pageId: e.pageId,
          requestAccess: e.requestAccess,
          onClose: e.onClose,
        })),
        (n[14] = e.onClose),
        (n[15] = e.pageId),
        (n[16] = e.requestAccess),
        (n[17] = b),
        (n[18] = x))
      : (x = n[18]),
    x
  );
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = i()), r(), h(), c(), s(), p(), a(), (y = n()));
  }))();
}
export { b as n, _ as t };
//# sourceMappingURL=page-sharing-f083d043996b.js.map
