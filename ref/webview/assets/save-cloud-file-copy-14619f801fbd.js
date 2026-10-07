import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  EJt as r,
  I1t as i,
  O5t as a,
  Qht as o,
  UJt as s,
  WJt as c,
  Zht as l,
  eA as u,
  jJt as d,
  l$t as f,
  l0t as p,
  vYt as m,
  wJt as h,
} from "./app-shared-122c56612a72.js";
import { Cbn as g, Sbn as _ } from "./app-initial-69cd8dbddec5.js";
function v(e, t) {
  let n = t.environmentId,
    r = t.cwd;
  if (n == null) {
    let i = e.get(
      g,
      t.conversationId == null
        ? null
        : { kind: `app-server`, conversationId: a(t.conversationId) },
    );
    if (i?.hostId !== `durable`) throw Error(`Cloud environment unavailable`);
    ((n = i.environmentId), (r = i.cwd == null ? null : p(i.cwd)));
  }
  let i = t.path;
  if (!b.default.posix.isAbsolute(i)) {
    if (r == null || !b.default.posix.isAbsolute(r))
      throw Error(`Cloud working directory unavailable`);
    i = b.default.posix.resolve(r, i);
  }
  return { environmentId: n, cwd: r, path: i };
}
async function y(e, { environmentId: t, path: r }) {
  if (t == null || n.workspaceFiles.saveCopy == null)
    throw Error(`Cloud file download is unavailable`);
  let a = { environmentId: t, path: r },
    { dataBase64: c } = await d(s(e, i).sendRequest(`fs/readFile`, a)),
    l = o(c);
  if (l.byteLength > 268435456) throw Error(`File is too large to download`);
  return d(n.workspaceFiles.saveCopy({ bytes: l, fileName: h(r) }));
}
var b;
function x() {
  return (x = e(() => {
    ((b = t(f(), 1)), m(), c(), u(), _(), l(), r());
  }))();
}
export { x as n, y as r, v as t };
//# sourceMappingURL=save-cloud-file-copy-14619f801fbd.js.map
