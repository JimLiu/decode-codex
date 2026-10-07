import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { EJt as t, wJt as n } from "./app-shared-122c56612a72.js";
import {
  GTn as r,
  HTn as i,
  cTn as a,
  dTn as o,
  eTn as s,
  nTn as c,
  uTn as l,
} from "./app-initial-69cd8dbddec5.js";
async function u(e, t) {
  return s(
    await a(e, {
      browserLibraryFileId: e.browserLibraryFileId,
      showInline: !0,
    }),
    t,
  );
}
async function d(e, t) {
  return new TextDecoder().decode(await f(e, t));
}
async function f(e, t) {
  return new Uint8Array(await (await u(e, t)).arrayBuffer());
}
async function p(e) {
  let t = e.provider != null || i(e.file_id) != null ? await o(e) : e,
    n = await a(t, { browserLibraryFileId: e.browserLibraryFileId });
  if (n.requestHeaders == null) {
    h(n.downloadUrl, m(t));
    return;
  }
  let r = URL.createObjectURL(await s(n));
  (h(r, m(t)), window.setTimeout(() => URL.revokeObjectURL(r), 0));
}
function m(e) {
  return n(e.file_name) || e.file_name;
}
function h(e, t) {
  let n = document.createElement(`a`);
  ((n.href = e),
    (n.download = t),
    (n.rel = `noopener`),
    document.body.appendChild(n),
    n.click(),
    n.remove());
}
function g() {
  return (g = e(() => {
    (r(), c(), t(), l());
  }))();
}
export { g as a, d as i, u as n, f as r, p as t };
//# sourceMappingURL=library-file-download-16ba4737cabb.js.map
