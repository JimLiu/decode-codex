import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  lkt as o,
  m7t as s,
  mkt as c,
  sfn as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  D5t as d,
  Jen as f,
  Yen as p,
  cTn as m,
  eTn as h,
  nTn as g,
  uTn as _,
} from "./app-initial-69cd8dbddec5.js";
import { Tr as v, wr as y } from "./app-primary-1a9a7a89414a.js";
import { i as b, r as x, t as S } from "./file-cbcfb28a111d.js";
function C(e) {
  let n = (0, E.c)(15),
    { entry: r, onClose: i } = e,
    a = s(t),
    c = u(f),
    l = u(o),
    d = (0, D.useSyncExternalStore)(r.subscribe, r.getSnapshot),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [`image`]), (n[0] = p))
    : (p = n[0]);
  let m = c == null || l == null || !d.editable,
    h;
  n[1] === r
    ? (h = n[2])
    : ((h = (e) => {
        (e.preventDefault(), r.onSelect());
      }),
      (n[1] = r),
      (n[2] = h));
  let g;
  n[3] === i
    ? (g = n[4])
    : ((g = (e) => {
        e || i();
      }),
      (n[3] = i),
      (n[4] = g));
  let _;
  n[5] !== c || n[6] !== r || n[7] !== a || n[8] !== l
    ? ((_ = (e) => {
        let [t] = e;
        t != null &&
          c != null &&
          l != null &&
          r.onInsertFile((e) =>
            T({ scope: a, accountId: c, userId: l, file: t, signal: e }),
          );
      }),
      (n[5] = c),
      (n[6] = r),
      (n[7] = a),
      (n[8] = l),
      (n[9] = _))
    : (_ = n[9]);
  let v;
  return (
    n[10] !== m || n[11] !== h || n[12] !== g || n[13] !== _
      ? ((v = (0, O.jsx)(y, {
          acceptsFile: w,
          attachmentTarget: `page`,
          categories: p,
          disabled: m,
          open: !0,
          selectionMode: `single`,
          onCloseAutoFocus: h,
          onOpenChange: g,
          onAttachFiles: _,
        })),
        (n[10] = m),
        (n[11] = h),
        (n[12] = g),
        (n[13] = _),
        (n[14] = v))
      : (v = n[14]),
    v
  );
}
function w(e) {
  return x({ name: e.file_name, type: e.mime_type ?? `` });
}
async function T({ scope: e, accountId: t, userId: n, file: r, signal: i }) {
  let a = p(e, t, n),
    o = AbortSignal.any([i, a.signal]);
  try {
    o.throwIfAborted();
    let e = await m({ file_id: r.id }, { showInline: !0, signal: o });
    o.throwIfAborted();
    let t = await h(e, o);
    o.throwIfAborted();
    let n = new File([t], r.file_name, { type: r.mime_type ?? t.type });
    if (!b(n)) throw Error(`The selected file is not a supported image.`);
    return n;
  } finally {
    a.stop();
  }
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = l()), a(), (D = r()), c(), _(), v(), S(), d(), n(), g(), (O = i()));
  }))();
}
k();
export { C as PageImagePicker };
//# sourceMappingURL=picker-b7c0d10187e6.js.map
