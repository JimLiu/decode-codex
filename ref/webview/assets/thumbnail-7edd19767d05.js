import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  Ao as a,
  GFn as o,
  I$t as s,
  KFn as c,
  L$t as l,
  Mo as u,
  No as d,
  Po as f,
  qFn as p,
} from "./app-initial-69cd8dbddec5.js";
import { n as m, s as h } from "./library-item-layout-4b6fd15870ae.js";
import { n as g, r as _ } from "./document-baf329830b4f.js";
function v(e) {
  let n = (0, S.c)(3),
    r = t(d, e.pageId) ? `cached` : `empty`,
    i;
  return (
    n[0] !== e || n[1] !== r
      ? ((i = (0, C.jsx)(y, { ...e }, r)), (n[0] = e), (n[1] = r), (n[2] = i))
      : (i = n[2]),
    i
  );
}
function y(e) {
  let n = (0, S.c)(10),
    {
      pageId: r,
      fallback: i,
      contentRef: a,
      isVisible: l,
      loadingFallback: d,
    } = e,
    p = t(u, r),
    { data: m, isPending: h, isError: _ } = t(l ? f : void 0, r) ?? {},
    v = l ? m : p;
  if ((h || v === void 0) && !_) {
    if (!l) return d ?? null;
    let e;
    return (
      n[0] === d
        ? (e = n[1])
        : ((e =
            d ??
            (0, C.jsxs)(`div`, {
              "aria-hidden": !0,
              className: `flex flex-col gap-4 p-5`,
              children: [
                (0, C.jsx)(o, { size: `lg`, widthPercent: 55 }),
                (0, C.jsx)(c, { lines: 5, seed: `page-thumbnail-preview` }),
              ],
            })),
          (n[0] = d),
          (n[1] = e)),
      e
    );
  }
  if (_ || v == null || v.kind === `metadata`) return i;
  if (v.kind === `native`) {
    let e;
    return (
      n[2] !== v.documentType || n[3] !== v.title
        ? ((e = (0, C.jsx)(s, {
            documentType: v.documentType,
            title: v.title,
            iconSize: 32,
            iconColor: `file-type`,
            children: x,
          })),
          (n[2] = v.documentType),
          (n[3] = v.title),
          (n[4] = e))
        : (e = n[4]),
      e
    );
  }
  if (v.document.units.every(b)) return i;
  let y;
  return (
    n[5] !== a || n[6] !== v.document || n[7] !== l || n[8] !== r
      ? ((y = (0, C.jsx)(g, {
          ref: a,
          document: v.document,
          pageId: r,
          imagesActive: l,
        })),
        (n[5] = a),
        (n[6] = v.document),
        (n[7] = l),
        (n[8] = r),
        (n[9] = y))
      : (y = n[9]),
    y
  );
}
function b(e) {
  return e.kind === `markdown` && e.markdown.trim() === ``;
}
function x(e) {
  let { icon: t } = e;
  return (0, C.jsx)(m, { artwork: t });
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = i()), r(), p(), h(), l(), _(), a(), (C = n()));
  }))();
}
w();
export { v as PageThumbnailPreview };
//# sourceMappingURL=thumbnail-7edd19767d05.js.map
