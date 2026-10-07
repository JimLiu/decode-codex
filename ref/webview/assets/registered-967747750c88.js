import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Dj as n,
  HA as r,
  P$ as i,
  ZA as a,
  cfn as o,
  eln as s,
  f7t as c,
  k$ as l,
  m7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import { n as f, t as p } from "./thumbnail-5c3da279c4ce.js";
function m(e) {
  let i = (0, h.c)(24),
    { icon: a, props: o, readState: s, title: c } = e,
    d = u(t),
    f;
  i[0] !== o.imageSourceContext?.conversationId ||
  i[1] !== o.sourceConversationId ||
  i[2] !== d
    ? ((f =
        o.sourceConversationId ??
        o.imageSourceContext?.conversationId ??
        l(d.value)),
      (i[0] = o.imageSourceContext?.conversationId),
      (i[1] = o.sourceConversationId),
      (i[2] = d),
      (i[3] = f))
    : (f = i[3]);
  let m = f,
    v;
  i[4] !== o.imageSourceContext || i[5] !== o.sourceConversationId || i[6] !== d
    ? ((v = () => {
        if (o.imageSourceContext != null) return o.imageSourceContext.hostId;
        if (
          o.sourceConversationId != null &&
          o.sourceConversationId !== l(d.value)
        )
          return r(d.get, o.sourceConversationId) ?? void 0;
        if (d.value.routeKind === `local-thread`)
          return d.value.hostId ?? r(d.get, d.value.conversationId) ?? void 0;
      }),
      (i[4] = o.imageSourceContext),
      (i[5] = o.sourceConversationId),
      (i[6] = d),
      (i[7] = v))
    : (v = i[7]);
  let [y] = (0, g.useState)(v),
    b;
  i[8] !== m ||
  i[9] !== o.attachmentSrc ||
  i[10] !== o.generatedImages ||
  i[11] !== o.initialImageId ||
  i[12] !== o.liveTailImagePolicy ||
  i[13] !== o.src ||
  i[14] !== s ||
  i[15] !== d
    ? ((b = () => {
        if (o.generatedImages == null) return [o.src, o.attachmentSrc];
        let e = s()?.activeImageId ?? o.initialImageId,
          t = o.generatedImages.find((t) => t.id === e);
        if (t != null) return [t.previewSrc, t.src];
        if (o.liveTailImagePolicy !== `follow` || m == null) return null;
        let r = d.get(n, m)?.images.find((t) => t.id === e);
        return r?.src == null ? null : [r.src];
      }),
      (i[8] = m),
      (i[9] = o.attachmentSrc),
      (i[10] = o.generatedImages),
      (i[11] = o.initialImageId),
      (i[12] = o.liveTailImagePolicy),
      (i[13] = o.src),
      (i[14] = s),
      (i[15] = d),
      (i[16] = b))
    : (b = i[16]);
  let [x] = (0, g.useState)(b),
    S;
  return (
    i[17] !== m ||
    i[18] !== y ||
    i[19] !== a ||
    i[20] !== o.imageAssetResolver ||
    i[21] !== x ||
    i[22] !== c
      ? ((S = (0, _.jsx)(p, {
          conversationId: m,
          icon: a,
          hostId: y,
          imageAssetResolver: o.imageAssetResolver,
          title: c,
          sources: x,
        })),
        (i[17] = m),
        (i[18] = y),
        (i[19] = a),
        (i[20] = o.imageAssetResolver),
        (i[21] = x),
        (i[22] = c),
        (i[23] = S))
      : (S = i[23]),
    S
  );
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = d()), c(), (g = o()), a(), i(), f(), (_ = s()));
  }))();
}
v();
export { m as CreateImageTabThumbnail };
//# sourceMappingURL=registered-967747750c88.js.map
