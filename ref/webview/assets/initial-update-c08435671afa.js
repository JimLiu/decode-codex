import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $ht as t, Zht as n } from "./app-shared-122c56612a72.js";
import { m as r, n as i, p as a, t as o } from "./workbook-6948ac8b06bb.js";
import {
  ann as s,
  pKn as c,
  snn as l,
  yKn as u,
} from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n;
  switch (e) {
    case `granola_workbook`:
      n = o.create();
      break;
    case `granola_presentation`:
      n = a.create();
      break;
    case `granola_whiteboard`:
      throw Error(`Unsupported native Page document type`);
  }
  try {
    (n instanceof o ? n.worksheets.add() : n instanceof a && n.slides.add(),
      n.hydrateCrdtFromProto());
    let r = n.getCrdtDoc();
    return { update: t(c(r)), schemaVersion: l(r, f[e]) };
  } finally {
    n.getCrdtDoc().destroy();
  }
}
var f;
function p() {
  return (p = e(() => {
    (r(),
      i(),
      s(),
      u(),
      n(),
      (f = {
        granola_workbook: `spreadsheet`,
        granola_presentation: `presentation`,
        granola_whiteboard: `whiteboard`,
      }));
  }))();
}
export { p as n, d as t };
//# sourceMappingURL=initial-update-c08435671afa.js.map
