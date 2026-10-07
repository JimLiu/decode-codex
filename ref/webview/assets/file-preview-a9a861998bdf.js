import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ZS as t,
  Zft as n,
  cft as r,
  eC as i,
  eln as a,
  f7t as o,
  ikt as s,
  lkt as c,
  mkt as l,
  pkt as u,
  sfn as d,
  tC as f,
  y7t as p,
} from "./app-shared-122c56612a72.js";
import {
  QN as m,
  ZN as h,
  fh as g,
  mh as _,
} from "./app-initial-69cd8dbddec5.js";
import { i as v, r as y } from "./library-file-preview-kind-a6a214855dfa.js";
import { n as b, t as x } from "./cloud-file-preview.electron-8dd96c72489e.js";
function S(e) {
  "use forget";
  let r = (0, C.c)(21),
    {
      accountId: a,
      authenticatedAccountId: o,
      canFavorite: l,
      file: d,
      userId: f,
      onClose: m,
    } = e,
    _ = p(n),
    v = p(s),
    b = p(c),
    S = p(u);
  if (_ !== a || v !== o || b !== f || !S) return null;
  let T;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { "aria-describedby": void 0 }), (r[0] = T))
    : (T = r[0]);
  let E;
  r[1] === m
    ? (E = r[2])
    : ((E = (e) => {
        e || m();
      }),
      (r[1] = m),
      (r[2] = E));
  let D;
  r[3] === d.name
    ? (D = r[4])
    : ((D = (0, w.jsx)(i, { className: `sr-only`, children: d.name })),
      (r[3] = d.name),
      (r[4] = D));
  let O;
  r[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = {
        pathname: `/library`,
        routeKind: `other`,
        routeTemplate: `/library`,
      }),
      (r[5] = O))
    : (O = r[5]);
  let k;
  r[6] !== l ||
  r[7] !== d.category ||
  r[8] !== d.id ||
  r[9] !== d.mimeType ||
  r[10] !== d.name ||
  r[11] !== m
    ? ((k = () =>
        l
          ? (0, w.jsx)(g, {
              libraryFileId: d.id,
              surface:
                y({
                  file_name: d.name,
                  library_file_category: d.category,
                  mime_type: d.mimeType,
                }) === `image`
                  ? `image_lightbox`
                  : `file_preview`,
              onView: m,
            })
          : void 0),
      (r[6] = l),
      (r[7] = d.category),
      (r[8] = d.id),
      (r[9] = d.mimeType),
      (r[10] = d.name),
      (r[11] = m),
      (r[12] = k))
    : (k = r[12]);
  let A;
  r[13] !== d || r[14] !== m || r[15] !== k
    ? ((A = (0, w.jsx)(h, {
        route: O,
        children: (0, w.jsx)(x, {
          file: d,
          openTarget: `external-browser`,
          onClose: m,
          renderFavoriteAction: k,
        }),
      })),
      (r[13] = d),
      (r[14] = m),
      (r[15] = k),
      (r[16] = A))
    : (A = r[16]);
  let j;
  return (
    r[17] !== E || r[18] !== D || r[19] !== A
      ? ((j = (0, w.jsxs)(t, {
          contentProps: T,
          open: !0,
          showDialogClose: !1,
          size: `xxxwideTall`,
          variant: `chatgpt`,
          onOpenChange: E,
          children: [D, A],
        })),
        (r[17] = E),
        (r[18] = D),
        (r[19] = A),
        (r[20] = j))
      : (j = r[20]),
    j
  );
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = d()), o(), l(), r(), f(), _(), v(), b(), m(), (w = a()));
  }))();
}
T();
export { S as ChatGptSearchFilePreview };
//# sourceMappingURL=file-preview-a9a861998bdf.js.map
