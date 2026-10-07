import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  f7t as a,
  ikt as o,
  lkt as s,
  mkt as c,
  pkt as l,
  sfn as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import {
  Fj as f,
  GTn as p,
  HTn as m,
  Ij as h,
  UTn as g,
} from "./app-initial-69cd8dbddec5.js";
import { t as _ } from "./format-bytes-9f828acaa58f.js";
import { r as v, t as y } from "./file-type-6b06294a6ed3.js";
function b(e) {
  let n = (0, x.c)(19),
    { file: i, identity: a, icon: c, title: u } = e,
    p = r(),
    h = d(o),
    v = d(s),
    b = d(l);
  if (h !== a.accountId || v !== a.userId || !b) return null;
  let C;
  n[0] !== i.fileId || n[1] !== i.provider
    ? ((C = i.provider ?? m(i.fileId)),
      (n[0] = i.fileId),
      (n[1] = i.provider),
      (n[2] = C))
    : (C = n[2]);
  let w;
  n[3] === C ? (w = n[4]) : ((w = g(C)), (n[3] = C), (n[4] = w));
  let T;
  n[5] === i ? (T = n[6]) : ((T = y(i)), (n[5] = i), (n[6] = T));
  let E = i.sizeBytes != null,
    D;
  n[7] !== i.sizeBytes || n[8] !== p
    ? ((D = i.sizeBytes == null ? null : _(i.sizeBytes, p)),
      (n[7] = i.sizeBytes),
      (n[8] = p),
      (n[9] = D))
    : (D = n[9]);
  let O;
  n[10] !== T || n[11] !== E || n[12] !== D
    ? ((O = [
        {
          kind: `text`,
          lines: 1,
          variant: `caption`,
          content: (0, S.jsx)(t, {
            id: `tabThumbnail.connectedFile.description`,
            defaultMessage: `{type, select, document {Document} pdf {PDF} presentation {Slides} spreadsheet {Spreadsheet} audio {Audio} image {Image} text {Text file} video {Video} other {File}}{hasSize, select, true { · {size}} other {}}`,
            description: `Connected file type and optional known file size in a tab thumbnail`,
            values: { type: T, hasSize: E, size: D },
          }),
        },
      ]),
      (n[10] = T),
      (n[11] = E),
      (n[12] = D),
      (n[13] = O))
    : (O = n[13]);
  let k;
  return (
    n[14] !== c || n[15] !== w || n[16] !== O || n[17] !== u
      ? ((k = (0, S.jsx)(f, { title: u, icon: c, subtitle: w, sections: O })),
        (n[14] = c),
        (n[15] = w),
        (n[16] = O),
        (n[17] = u),
        (n[18] = k))
      : (k = n[18]),
    k
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = u()), a(), n(), h(), c(), p(), v(), (S = i()));
  }))();
}
C();
export { b as ConnectedFileThumbnail };
//# sourceMappingURL=thumbnail-3bb696f41cfd.js.map
