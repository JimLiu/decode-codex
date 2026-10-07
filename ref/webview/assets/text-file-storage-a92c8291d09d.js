import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EOt as t,
  GJt as n,
  I1t as r,
  KJt as i,
  P7t as a,
  Qht as o,
  SOt as s,
  Yht as c,
  ZA as l,
  Zht as u,
  bA as d,
  f7t as f,
  h0t as p,
  m0t as m,
  vYt as h,
} from "./app-shared-122c56612a72.js";
import { Cbn as g, Sbn as _ } from "./app-initial-69cd8dbddec5.js";
async function v({
  cloudFileAccess: e,
  filePath: t,
  hostId: n,
  maximumSizeBytes: r,
  requireTextContent: i = !1,
  signal: a,
}) {
  if (e != null) {
    let { environmentId: n, requestClient: s } = e;
    a?.throwIfAborted();
    let c = { environmentId: n, path: t },
      l = await s.sendRequest(`fs/getMetadata`, c);
    a?.throwIfAborted();
    let { dataBase64: u } = await s.sendRequest(`fs/readFile`, c);
    a?.throwIfAborted();
    let d = o(u);
    if (r != null && d.byteLength > r) throw Error(`File is too large`);
    if (i && (await p(d.subarray(0, 4096))) !== `text`)
      throw Error(`File is not text`);
    return {
      content: new TextDecoder().decode(d),
      mtimeMs: l.modifiedAtMs,
      sizeBytes: d.byteLength,
    };
  }
  let {
    contentKind: c,
    mtimeMs: l,
    sizeBytes: u,
  } = await s(`read-file-metadata`, {
    params: {
      ...(i ? { contentSampleByteLimit: m, contentSampleMaxFileBytes: r } : {}),
      hostId: n,
      path: t,
    },
    signal: a,
  });
  if (r != null && u != null && u > r) throw Error(`File is too large`);
  if (i && c !== `text`) throw Error(`File is not text`);
  let { contents: d } = await s(`read-file`, {
      params: { hostId: n, path: t },
      signal: a,
    }),
    f = r == null && u != null ? u : new Blob([d]).size;
  if (r != null && f > r) throw Error(`File is too large`);
  return { content: d, mtimeMs: l ?? null, sizeBytes: f };
}
async function y({
  cloudFileAccess: e,
  content: t,
  expectedMtimeMs: n,
  filePath: r,
  hostId: i,
}) {
  if (e != null) {
    let { environmentId: i, requestClient: a } = e,
      o = { environmentId: i, path: r },
      { modifiedAtMs: s } = await a.sendRequest(`fs/getMetadata`, o);
    return s === n
      ? (await a.sendRequest(`fs/writeFile`, { ...o, dataBase64: c(t) }),
        {
          mtimeMs: (await a.sendRequest(`fs/getMetadata`, o)).modifiedAtMs,
          outcome: `saved`,
        })
      : { mtimeMs: s, outcome: `conflict` };
  }
  return s(`write-file`, {
    params: { content: t, expectedMtimeMs: n, hostId: i, path: r },
  });
}
var b;
function x() {
  return (x = e(() => {
    (f(),
      h(),
      l(),
      i(),
      _(),
      u(),
      t(),
      (b = a(
        n,
        (e, { get: t }) => {
          if (e != null) {
            let n = t(g, { kind: `app-server`, conversationId: e });
            if (n?.hostId === `durable`)
              return { environmentId: n.environmentId, requestClient: t(d, r) };
          }
        },
        {
          isEqual: (e, t) =>
            e?.environmentId === t?.environmentId &&
            e?.requestClient === t?.requestClient,
        },
      )));
  }))();
}
export { y as i, x as n, v as r, b as t };
//# sourceMappingURL=text-file-storage-a92c8291d09d.js.map
