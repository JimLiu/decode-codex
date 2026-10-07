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
import { n as p, t as m } from "./thumbnail-7b3331a390c7.js";
function h(e) {
  let r = (0, g.c)(11),
    {
      hostId: i,
      icon: a,
      hideFilePath: o,
      path: l,
      readState: u,
      title: d,
    } = e,
    p = c(f),
    h;
  r[0] !== i || r[1] !== l || r[2] !== u || r[3] !== p.queryClient
    ? ((h = () => {
        let e = u(),
          r;
        r =
          e != null && `draft` in e
            ? e.draft
            : e?.markdownMode === `source`
              ? e.pierreDraft
              : (e?.textDraft ?? e?.pierreDraft);
        let a = p.queryClient.getQueryData(
          n(`read-file-metadata`, {
            hostId: i,
            path: l,
            contentSampleByteLimit: s,
            contentSampleMaxFileBytes: t,
          }),
        );
        return {
          hasUnsavedChanges:
            r != null &&
            (!(`document` in r) ||
              r.document.kind === `conflict` ||
              r.content !== r.document.baseContent),
          content:
            r?.content ??
            (a?.contentKind === `text`
              ? (p.queryClient.getQueryData(
                  n(`read-file`, { hostId: i, path: l }),
                )?.contents ?? null)
              : null),
        };
      }),
      (r[0] = i),
      (r[1] = l),
      (r[2] = u),
      (r[3] = p.queryClient),
      (r[4] = h))
    : (h = r[4]);
  let [y] = (0, _.useState)(h),
    b;
  return (
    r[5] !== o || r[6] !== a || r[7] !== l || r[8] !== y || r[9] !== d
      ? ((b = (0, v.jsx)(m, {
          title: d,
          path: l,
          icon: a,
          hideFilePath: o,
          ...y,
        })),
        (r[5] = o),
        (r[6] = a),
        (r[7] = l),
        (r[8] = y),
        (r[9] = d),
        (r[10] = b))
      : (b = r[10]),
    b
  );
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = l()), o(), u(), (_ = i()), d(), r(), p(), (v = a()));
  }))();
}
export { y as n, h as t };
//# sourceMappingURL=registered-8073c648988d.js.map
