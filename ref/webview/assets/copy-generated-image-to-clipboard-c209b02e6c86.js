import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { hW as t, pW as n } from "./app-shared-122c56612a72.js";
import {
  hc as r,
  or as i,
  sr as a,
  vc as o,
} from "./app-initial-69cd8dbddec5.js";
function s() {
  return (
    typeof ClipboardItem < `u` &&
    typeof navigator.clipboard?.write == `function`
  );
}
function c({
  conversationId: e,
  environmentId: t,
  filename: i,
  hostId: o,
  imageAssetResolver: s,
  onCopySucceeded: c,
  onFailure: l,
  queryClient: u,
  src: d,
}) {
  let f = a({
    conversationId: e,
    environmentId: t,
    absoluteImageFilePath: n(d),
    hostId: o,
    imageAssetResolver: s,
    queryClient: u,
    src: d,
  }).then(async (e) => {
    if (e == null) throw Error(`Could not read image for clipboard copy`);
    let { file: t } = r(e, i);
    if (t.type === `image/png`) return t;
    let n = await createImageBitmap(t),
      a = document.createElement(`canvas`);
    ((a.width = n.width), (a.height = n.height));
    let o = a.getContext(`2d`);
    if (o == null)
      throw (n.close(), Error(`Could not create image clipboard canvas`));
    (o.drawImage(n, 0, 0), n.close());
    let s = await new Promise((e) => {
      a.toBlob(e, `image/png`);
    });
    if (s == null) throw Error(`Could not encode image for clipboard copy`);
    return s;
  });
  f.catch(() => void 0);
  try {
    navigator.clipboard
      .write([new ClipboardItem({ "image/png": f })])
      .then(c, l);
  } catch {
    l();
  }
}
function l() {
  return (l = e(() => {
    (t(), o(), i());
  }))();
}
export { c as n, l as r, s as t };
//# sourceMappingURL=copy-generated-image-to-clipboard-c209b02e6c86.js.map
