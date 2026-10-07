import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  O7 as t,
  cfn as n,
  eln as r,
  sfn as i,
  vtt as a,
} from "./app-shared-122c56612a72.js";
import { JY as o, YY as s } from "./app-initial-69cd8dbddec5.js";
import { n as c, t as l } from "./generated-image-source-3981c1fd9c6a.js";
function u(e) {
  let n = (0, d.c)(11),
    {
      src: r,
      conversationId: i,
      hostId: a,
      imageAssetResolver: s,
      variant: l,
    } = e,
    u = l === void 0 ? `preview` : l,
    m = i ?? null,
    h;
  n[0] !== a || n[1] !== s || n[2] !== r || n[3] !== m
    ? ((h = {
        src: r,
        conversationId: m,
        hostId: a,
        imageAssetResolver: s,
        shouldLoadFileDataUrl: !1,
      }),
      (n[0] = a),
      (n[1] = s),
      (n[2] = r),
      (n[3] = m),
      (n[4] = h))
    : (h = n[4]);
  let { previewSrc: g } = c(h),
    [_, v] = (0, f.useState)(null),
    y;
  n[5] !== _ || n[6] !== g
    ? ((y =
        g == null || g === _
          ? (0, p.jsx)(t, {})
          : (0, p.jsx)(`img`, {
              alt: ``,
              className: `size-full shrink-0 rounded-[inherit] border border-default object-cover`,
              decoding: `async`,
              loading: `lazy`,
              referrerPolicy: `no-referrer`,
              src: g,
              onError: () => v(g),
            })),
      (n[5] = _),
      (n[6] = g),
      (n[7] = y))
    : (y = n[7]);
  let b;
  return (
    n[8] !== y || n[9] !== u
      ? ((b = (0, p.jsx)(o.ItemLeading, { variant: u, children: y })),
        (n[8] = y),
        (n[9] = u),
        (n[10] = b))
      : (b = n[10]),
    b
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = i()), (f = n()), a(), l(), s(), (p = r()));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=image-output-thumbnail-72c4bdd3d63c.js.map
