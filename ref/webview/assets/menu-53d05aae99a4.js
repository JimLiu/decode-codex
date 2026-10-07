import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cs as t,
  Nin as n,
  Oin as r,
  Qd as i,
  Zd as a,
  _E as o,
  cC as s,
  eln as c,
  f7t as l,
  hE as u,
  pC as d,
  sfn as f,
  ws as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import { n as h, r as g } from "./scope-57fe71b1fe81.js";
function _(e) {
  let t = (0, y.c)(6),
    { file: n, disabled: r, onSelect: i } = e,
    a = m(g);
  if (a == null || a.file.libraryFileId !== n.libraryFileId) return null;
  let o;
  t[0] !== a || t[1] !== i
    ? ((o = i ?? (() => a.open())), (t[0] = a), (t[1] = i), (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] !== r || t[4] !== o
      ? ((s = (0, b.jsx)(v, { disabled: r, onSelect: o })),
        (t[3] = r),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function v(e) {
  let r = (0, y.c)(5),
    { disabled: i, onSelect: o } = e,
    c;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, b.jsx)(u, { icon: { assets: { 16: t, 20: a } } })), (r[0] = c))
    : (c = r[0]);
  let l;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, b.jsx)(n, {
        id: `chatgptFilePreview.versionHistory.title`,
        defaultMessage: `Version history`,
        description: `Title-menu action that opens a side panel with a Library file's saved versions`,
      })),
      (r[1] = l))
    : (l = r[1]);
  let d;
  return (
    r[2] !== i || r[3] !== o
      ? ((d = (0, b.jsx)(s.Item, {
          disabled: i,
          leftIcon: c,
          onSelect: o,
          children: l,
        })),
        (r[2] = i),
        (r[3] = o),
        (r[4] = d))
      : (d = r[4]),
    d
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = f()), p(), i(), l(), r(), d(), o(), h(), (b = c()));
  }))();
}
export { _ as n, x as r, v as t };
//# sourceMappingURL=menu-53d05aae99a4.js.map
