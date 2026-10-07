import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  WMt as n,
  _T as r,
  cfn as i,
  eln as a,
  iT as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  GTn as c,
  HTn as l,
  aTn as u,
  lTn as d,
  nTn as f,
  uTn as p,
} from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let t = (0, h.c)(15),
    { className: i, file: a, fallback: o } = e,
    s = n(`1490494395`),
    c = r({
      fileName: `name` in a ? a.name : a.file_name,
      mimeType: a.mime_type ?? void 0,
    }),
    f =
      !(`kind` in a && a.kind === `directory`) &&
      l(a.id) == null &&
      (a.library_file_category === `image` || c.isImageLike),
    p;
  t[0] === a.id
    ? (p = t[1])
    : ((p = [`library-picker-thumbnail`, a.id]), (t[0] = a.id), (t[1] = p));
  let m;
  t[2] !== a.id ||
  t[3] !== a.thumbnail_preview_url ||
  t[4] !== a.thumbnail_url ||
  t[5] !== s
    ? ((m = async () => ({
        kind: `available`,
        ...(await d(a.id, {
          fetchThumbnailUrl: s,
          thumbnailPreviewUrl: a.thumbnail_preview_url ?? null,
          thumbnailUrl: a.thumbnail_url ?? null,
        })),
      })),
      (t[2] = a.id),
      (t[3] = a.thumbnail_preview_url),
      (t[4] = a.thumbnail_url),
      (t[5] = s),
      (t[6] = m))
    : (m = t[6]);
  let v;
  t[7] !== p || t[8] !== m
    ? ((v = { cacheKey: p, resolveAsset: m }),
      (t[7] = p),
      (t[8] = m),
      (t[9] = v))
    : (v = t[9]);
  let { src: y } = u(f ? a.id : ``, v),
    [b, x] = (0, g.useState)(null),
    S;
  return (
    t[10] !== i || t[11] !== b || t[12] !== o || t[13] !== y
      ? ((S =
          y != null && y !== b
            ? (0, _.jsx)(`img`, {
                alt: ``,
                className: i,
                decoding: `async`,
                draggable: !1,
                loading: `lazy`,
                src: y,
                onError: () => x(y),
              })
            : (0, _.jsx)(_.Fragment, { children: o })),
        (t[10] = i),
        (t[11] = b),
        (t[12] = o),
        (t[13] = y),
        (t[14] = S))
      : (S = t[14]),
    S
  );
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = s()), o(), (g = i()), c(), p(), t(), f(), (_ = a()));
  }))();
}
export { v as n, m as t };
//# sourceMappingURL=library-file-thumbnail-821fa6e44ca1.js.map
