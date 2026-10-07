import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ht as t,
  $k as n,
  AJt as r,
  Dqt as i,
  EJt as a,
  Hdn as o,
  Mw as s,
  Qht as c,
  Rdn as l,
  Zht as u,
  eA as d,
  kqt as f,
  qKt as p,
  udn as m,
} from "./app-shared-122c56612a72.js";
import { m as h, n as g, p as _, t as v } from "./workbook-6948ac8b06bb.js";
import {
  KCn as y,
  WCn as b,
  ann as x,
  inn as S,
  nnn as C,
  pKn as w,
  tnn as T,
  yKn as E,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as D,
  t as O,
} from "./artifact-preview-loaders.electron-4d51a0e3ea66.js";
import { r as k, t as A } from "./error-21e6fb16598c.js";
import { r as j, t as M } from "./snapshot-300cc4129e5d.js";
import { a as N, o as P, r as F } from "./references-17fe29b0c42e.js";
async function I({ outputDirectory: e, kind: a, signal: o }) {
  try {
    var s = p();
    if ((o.throwIfAborted(), a === `canvas`)) throw new A(`empty`);
    let l = s.u(
      await n.workspaceFiles.read({
        hostId: i,
        path: r(e, `page-artifact.json`),
        representation: `text`,
        maxBytes: 16384,
      }),
    );
    if ((o.throwIfAborted(), !(`text` in l))) throw new A(`empty`);
    let u;
    try {
      u = R.parse(JSON.parse(l.text));
    } catch {
      throw new A(`empty`);
    }
    let { title: d, fileName: f } = u,
      m = b(f);
    if (a === `canvas` ? !f.endsWith(`.whiteboard`) : m == null || F(f) !== a)
      throw new A(`empty`);
    let h = s.u(
      await n.workspaceFiles.read({
        hostId: i,
        path: r(e, f),
        representation: `blob`,
      }),
    );
    if ((o.throwIfAborted(), !(`blob` in h))) throw new A(`empty`);
    let g = c(h.blob);
    if (m == null) throw new A(`empty`);
    let y = await D(g, m);
    o.throwIfAborted();
    let x;
    switch (y.kind) {
      case `spreadsheet`: {
        let e = v.load(y.proto);
        try {
          x = S(e);
        } finally {
          e.getCrdtDoc().destroy();
        }
        break;
      }
      case `presentation`: {
        let e = _.load(y.proto);
        try {
          for (let n of e.getImageAssetItems())
            !n.uri &&
              n.dataByteLength > 0 &&
              (n.uri = `data:${n.contentType};base64,${t(n.data)}`);
          x = S(e);
        } finally {
          e.getCrdtDoc().destroy();
        }
        break;
      }
      case `document`: {
        let e = T(j(y.proto));
        try {
          x = w(e);
        } finally {
          e.destroy();
        }
        break;
      }
    }
    return {
      title: d,
      file: new File([g], f, {
        type: (0, L.lookup)(f) || `application/octet-stream`,
      }),
      documentType: P[a],
      initialUpdate: t(x),
    };
  } catch (e) {
    s.e = e;
  } finally {
    s.d();
  }
}
var L, R;
function z() {
  return (z = e(() => {
    (h(),
      g(),
      C(),
      x(),
      (L = s()),
      E(),
      m(),
      O(),
      y(),
      M(),
      k(),
      d(),
      f(),
      u(),
      a(),
      N(),
      (R = l({
        title: o().trim().min(1).max(200),
        fileName: o()
          .min(1)
          .max(255)
          .regex(/^[^/\\:\u0000-\u001f]+$/u),
      })));
  }))();
}
z();
export { I as loadNativePageArtifact };
//# sourceMappingURL=native-output-a55054eb2d44.js.map
