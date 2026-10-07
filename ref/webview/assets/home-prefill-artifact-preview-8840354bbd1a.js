import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  f7t as i,
  m7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  Fst as s,
  Ggn as c,
  Ist as l,
  e_n as u,
} from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n = (0, f.c)(5),
    { locationKey: r, previewFiles: i } = e,
    o = a(t),
    s = (0, p.useRef)(null),
    c,
    d;
  return (
    n[0] !== r || n[1] !== i || n[2] !== o
      ? ((c = () => {
          if (i.length === 0 || s.current === r) return;
          let e = o.get(u);
          s.current = r;
          for (let t of i) {
            let n = t.fsPath || t.path;
            n != null &&
              n.length !== 0 &&
              l(o, n, { hostId: e, title: t.label });
          }
        }),
        (d = [r, i, o]),
        (n[0] = r),
        (n[1] = i),
        (n[2] = o),
        (n[3] = c),
        (n[4] = d))
      : ((c = n[3]), (d = n[4])),
    (0, p.useEffect)(c, d),
    null
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = o()), i(), (p = r()), s(), n(), c());
  }))();
}
m();
export { d as HomePrefillArtifactPreview };
//# sourceMappingURL=home-prefill-artifact-preview-8840354bbd1a.js.map
