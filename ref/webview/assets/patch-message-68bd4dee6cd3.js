import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { fa as a, ha as o } from "./app-primary-1a9a7a89414a.js";
import { n as s, t as c } from "./summary-77a8ff76a235.js";
import { n as l, t as u } from "./content-reference-d0fd2830cddf.js";
function d(e) {
  let n = (0, f.c)(11),
    { result: r, turnContext: i } = e,
    a;
  n[0] !== r.libraryFileId || n[1] !== i.conversationId
    ? ((a = {
        conversationId: i.conversationId,
        libraryFileId: r.libraryFileId,
      }),
      (n[0] = r.libraryFileId),
      (n[1] = i.conversationId),
      (n[2] = a))
    : (a = n[2]);
  let s = t(o, a);
  if (s?.source == null) {
    let e;
    return (
      n[3] === r
        ? (e = n[4])
        : ((e = (0, p.jsx)(c, { result: r })), (n[3] = r), (n[4] = e)),
      e
    );
  }
  let l;
  n[5] === s.source
    ? (l = n[6])
    : ((l = { data: s.source }), (n[5] = s.source), (n[6] = l));
  let d;
  return (
    n[7] !== r || n[8] !== l || n[9] !== i
      ? ((d = (0, p.jsx)(u, { reference: l, patchResult: r, turnContext: i })),
        (n[7] = r),
        (n[8] = l),
        (n[9] = i),
        (n[10] = d))
      : (d = n[10]),
    d
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), r(), a(), s(), l(), (p = n()));
  }))();
}
m();
export { d as SitesPreviewPatchMessage };
//# sourceMappingURL=patch-message-68bd4dee6cd3.js.map
