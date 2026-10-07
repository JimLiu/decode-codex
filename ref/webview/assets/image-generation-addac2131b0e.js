import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ejt as t,
  Gvt as n,
  Hdn as r,
  Rdn as i,
  Udn as a,
  Uvt as o,
  _dn as s,
  ckt as c,
  ikt as l,
  mkt as u,
  udn as d,
  wjt as f,
  zdt as p,
} from "./app-shared-122c56612a72.js";
import { hc as m, vc as h } from "./app-initial-69cd8dbddec5.js";
async function g({ scope: e, prompt: t, image: n, signal: r }) {
  r.throwIfAborted();
  let i = e.get(l),
    a = e.get(c);
  if (i == null || a == null)
    throw Error(`Note image generation requires a signed-in account`);
  let s = () => {
      if ((r.throwIfAborted(), e.get(l) !== i || e.get(c) !== a))
        throw new DOMException(`Note image identity changed`, `AbortError`);
    },
    u = await f.getInstance().sendRequest(`POST`, `/wham/images/edits`, {
      body: JSON.stringify({
        prompt: t,
        images: [{ image_url: await p(n) }],
      }),
      signal: r,
      expectedIdentity: { accountId: i, userId: a },
      assertRequestCurrent: s,
      headers: { ...o(`/wham/images/edits`), "ChatGPT-Account-ID": i },
      retry: `never`,
    });
  s();
  let d = _.parse(u.body),
    h = d.output_format ?? `png`;
  return m(`data:image/${h};base64,${d.data[0].b64_json}`, `note-image.${h}`)
    .file;
}
var _;
function v() {
  return (v = e(() => {
    (d(),
      u(),
      n(),
      h(),
      t(),
      (_ = i({
        data: a([i({ b64_json: r().min(1) })]),
        output_format: s([`png`, `jpeg`, `webp`]).nullish(),
      })));
  }))();
}
export { v as n, g as t };
//# sourceMappingURL=image-generation-addac2131b0e.js.map
