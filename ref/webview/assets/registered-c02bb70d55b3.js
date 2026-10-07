import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C8t as t,
  COt as n,
  EOt as r,
  cfn as i,
  eln as a,
  f7t as o,
  m0t as s,
  m7t as c,
  sfn as l,
  vYt as u,
} from "./app-shared-122c56612a72.js";
import { iKt as d, rKt as f } from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./format-468b1fa8d89e.js";
import { i as h, n as g, r as _, t as v } from "./thumbnail-5c3da279c4ce.js";
import { n as y, t as b } from "./registered-8073c648988d.js";
function x(e, r, i) {
  let a = e.getQueryData(
      n(`read-file-metadata`, {
        hostId: r,
        path: i,
        contentSampleByteLimit: s,
        contentSampleMaxFileBytes: t,
      }),
    ),
    o = JSON.stringify({ hostId: r, path: i });
  return {
    contentKind: a?.contentKind,
    sizeBytes:
      a?.sizeBytes ??
      e
        .getQueriesData({
          queryKey: n(`read-file-metadata`),
          predicate: (e) => e.queryKey.at(-1) === o,
        })
        .find(([, e]) => e?.sizeBytes != null)?.[1]?.sizeBytes ??
      null,
  };
}
function S() {
  return (S = e(() => {
    (u(), r());
  }))();
}
function C(e) {
  let t = (0, w.c)(29),
    {
      hostId: n,
      icon: r,
      path: i,
      readState: a,
      title: o,
      hideFilePath: s,
    } = e,
    l = c(f),
    u;
  t[0] !== n || t[1] !== i || t[2] !== a || t[3] !== l
    ? ((u = () => {
        if (i == null) return null;
        let e = x(l.queryClient, n, i);
        return {
          ...e,
          format: m({ path: i, contentKind: e.contentKind }),
          editor: a?.() ?? null,
        };
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = l),
      (t[4] = u))
    : (u = t[4]);
  let [d] = (0, T.useState)(u);
  if (d == null || i == null) return null;
  if (d.format === `image`) {
    let e;
    t[5] === i ? (e = t[6]) : ((e = [i]), (t[5] = i), (t[6] = e));
    let a;
    return (
      t[7] !== n ||
      t[8] !== r ||
      t[9] !== i ||
      t[10] !== d.sizeBytes ||
      t[11] !== e ||
      t[12] !== o
        ? ((a = (0, E.jsx)(v, {
            icon: r,
            hostId: n,
            title: o,
            path: i,
            sources: e,
            sizeBytes: d.sizeBytes,
          })),
          (t[7] = n),
          (t[8] = r),
          (t[9] = i),
          (t[10] = d.sizeBytes),
          (t[11] = e),
          (t[12] = o),
          (t[13] = a))
        : (a = t[13]),
      a
    );
  }
  if (d.contentKind === `text` || (d.contentKind == null && d.editor != null)) {
    let e;
    t[14] === d.editor
      ? (e = t[15])
      : ((e = () => d.editor), (t[14] = d.editor), (t[15] = e));
    let a;
    return (
      t[16] !== s ||
      t[17] !== n ||
      t[18] !== r ||
      t[19] !== i ||
      t[20] !== e ||
      t[21] !== o
        ? ((a = (0, E.jsx)(b, {
            icon: r,
            hideFilePath: s,
            hostId: n,
            title: o,
            path: i,
            readState: e,
          })),
          (t[16] = s),
          (t[17] = n),
          (t[18] = r),
          (t[19] = i),
          (t[20] = e),
          (t[21] = o),
          (t[22] = a))
        : (a = t[22]),
      a
    );
  }
  let p;
  return (
    t[23] !== r ||
    t[24] !== i ||
    t[25] !== d.format ||
    t[26] !== d.sizeBytes ||
    t[27] !== o
      ? ((p = (0, E.jsx)(_, {
          icon: r,
          path: i,
          title: o,
          format: d.format,
          sizeBytes: d.sizeBytes,
        })),
        (t[23] = r),
        (t[24] = i),
        (t[25] = d.format),
        (t[26] = d.sizeBytes),
        (t[27] = o),
        (t[28] = p))
      : (p = t[28]),
    p
  );
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = l()), o(), (T = i()), d(), g(), y(), S(), p(), h(), (E = a()));
  }))();
}
export { D as n, C as t };
//# sourceMappingURL=registered-c02bb70d55b3.js.map
