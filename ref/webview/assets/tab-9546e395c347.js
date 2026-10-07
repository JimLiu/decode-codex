import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  eln as i,
  f7t as a,
  ikt as o,
  lkt as s,
  m7t as c,
  mkt as l,
  pkt as u,
  sfn as d,
  y7t as f,
} from "./app-shared-122c56612a72.js";
import {
  GAt as p,
  JAt as m,
  KAt as h,
  ff as g,
  lf as _,
  qAt as v,
  uf as y,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as b,
  n as x,
  r as S,
  t as C,
} from "./cloud-file-preview.electron-8dd96c72489e.js";
function w(e) {
  let n = (0, T.c)(33),
    { file: r, identity: i, onClose: a, tabId: l } = e,
    d = c(t),
    h = f(o),
    g = f(s),
    y = f(u),
    b = _(r),
    x =
      b != null && d.value.routeKind === `chatgpt-thread`
        ? d.value.conversationId
        : null,
    w = r.fileId,
    O;
  n[0] !== x ||
  n[1] !== w ||
  n[2] !== i.accountId ||
  n[3] !== i.userId ||
  n[4] !== d
    ? ((O = (e) => {
        if (e != null && x != null)
          return v(e, () => {
            d.get(o) === i.accountId &&
              d.get(s) === i.userId &&
              m(d, x, {
                mounted_library_file_id: w,
                interacted_since_last_turn: !0,
              });
          });
      }),
      (n[0] = x),
      (n[1] = w),
      (n[2] = i.accountId),
      (n[3] = i.userId),
      (n[4] = d),
      (n[5] = O))
    : (O = n[5]);
  let k = O,
    A;
  n[6] !== x || n[7] !== w || n[8] !== d
    ? ((A = () => {
        if (x != null)
          return () => {
            p(d, x, w);
          };
      }),
      (n[6] = x),
      (n[7] = w),
      (n[8] = d),
      (n[9] = A))
    : (A = n[9]);
  let j;
  (n[10] !== h ||
  n[11] !== y ||
  n[12] !== x ||
  n[13] !== w ||
  n[14] !== d ||
  n[15] !== g
    ? ((j = [d, x, w, h, g, y]),
      (n[10] = h),
      (n[11] = y),
      (n[12] = x),
      (n[13] = w),
      (n[14] = d),
      (n[15] = g),
      (n[16] = j))
    : (j = n[16]),
    (0, E.useEffect)(A, j));
  let [M, N] = (0, E.useState)(!1);
  if (h !== i.accountId || g !== i.userId || !y) return null;
  if (b != null && !M) {
    let e;
    n[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => N(!0)), (n[17] = e))
      : (e = n[17]);
    let t;
    return (
      n[18] !== r || n[19] !== i || n[20] !== a
        ? ((t = (0, D.jsx)(S, {
            file: r,
            identity: i,
            onClose: a,
            onPreview: e,
            preferDocumentBrowser: !0,
          })),
          (n[18] = r),
          (n[19] = i),
          (n[20] = a),
          (n[21] = t))
        : (t = n[21]),
      t
    );
  }
  let P;
  n[22] !== r.currentVersion ||
  n[23] !== r.fileId ||
  n[24] !== r.modifiedAt ||
  n[25] !== i
    ? ((P = JSON.stringify([i, r.fileId, r.currentVersion, r.modifiedAt])),
      (n[22] = r.currentVersion),
      (n[23] = r.fileId),
      (n[24] = r.modifiedAt),
      (n[25] = i),
      (n[26] = P))
    : (P = n[26]);
  let F;
  return (
    n[27] !== k || n[28] !== r || n[29] !== a || n[30] !== P || n[31] !== l
      ? ((F = (0, D.jsx)(
          C,
          { file: r, contentRef: k, tabId: l, onClose: a },
          P,
        )),
        (n[27] = k),
        (n[28] = r),
        (n[29] = a),
        (n[30] = P),
        (n[31] = l),
        (n[32] = F))
      : (F = n[32]),
    F
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = d()), a(), (E = r()), l(), n(), x(), g(), h(), y(), b(), (D = i()));
  }))();
}
O();
export { w as ConnectedFilePreview };
//# sourceMappingURL=tab-9546e395c347.js.map
