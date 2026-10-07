import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  Ev as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { ah as a, ih as o } from "./app-initial-69cd8dbddec5.js";
import { n as s, t as c } from "./menu-items-e6f6a863c5c9.js";
import {
  a as l,
  i as u,
} from "./library-artifact-preview-chrome-e179db3a23d9.js";
function d(e) {
  let n = (0, f.c)(11),
    {
      entry: r,
      libraryFileId: i,
      menuItems: a,
      navigationDisabled: s,
      onClose: l,
      title: d,
    } = e,
    m = s !== void 0 && s,
    h;
  n[0] !== i || n[1] !== d
    ? ((h =
        i == null
          ? void 0
          : {
              identity: { type: `library`, libraryFileId: i },
              mimeType: `text/markdown`,
              name: d,
            }),
      (n[0] = i),
      (n[1] = d),
      (n[2] = h))
    : (h = n[2]);
  let g = h,
    _;
  return (
    n[3] !== r ||
    n[4] !== g ||
    n[5] !== i ||
    n[6] !== a ||
    n[7] !== m ||
    n[8] !== l ||
    n[9] !== d
      ? ((_ =
          r == null
            ? (0, p.jsx)(t, {
                title: d,
                mimeType: `text/markdown`,
                libraryBreadcrumb:
                  i == null
                    ? null
                    : (0, p.jsx)(o, { libraryFileId: i, onNavigate: l }),
                children: (0, p.jsx)(c, {
                  fileInfoSource: g,
                  libraryFileId: i,
                  onOpenLibrary: l,
                  children: a,
                }),
              })
            : (0, p.jsx)(u, {
                entry: r,
                mimeType: `text/markdown`,
                navigationDisabled: m,
                onOpenLibrary: l,
                children: a,
              })),
        (n[3] = r),
        (n[4] = g),
        (n[5] = i),
        (n[6] = a),
        (n[7] = m),
        (n[8] = l),
        (n[9] = d),
        (n[10] = _))
      : (_ = n[10]),
    _
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), s(), l(), a(), n(), (p = r()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=actions-menu-c5949a12269d.js.map
