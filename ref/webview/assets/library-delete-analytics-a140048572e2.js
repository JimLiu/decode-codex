import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Qpt as n,
  ZRt as r,
  iMt as i,
} from "./app-shared-122c56612a72.js";
import {
  Bat as a,
  Bun as o,
  Eat as s,
  Ih as c,
  Lh as l,
  Oat as u,
  Th as d,
  Tun as f,
  Vat as p,
  Vun as m,
  fdn as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e, n, r, c, u, p = s) {
  let h = n.filter((e) => !l(e) && (u || d(e)));
  if (h.length === 0) return;
  let g = Array.from(
      new Set(h.flatMap(({ node: e }) => (e.kind === `file` ? [e.id] : []))),
    ),
    _ = Array.from(
      new Set(
        h.flatMap(({ node: e }) => (e.kind === `directory` ? [e.id] : [])),
      ),
    ),
    v = {
      libraryFileIds: g.length > 0 ? g : void 0,
      folderIds: _.length > 0 ? _ : void 0,
    },
    y = new Set(h.map(({ node: e }) => a(e.id)));
  t(e, f, {
    ...r,
    interactionType: c,
    operation:
      !u && g.length > 0
        ? o.CHATGPT_FILE_LIBRARY_OPERATION_MOVE_TO_RECENTLY_DELETED
        : o.CHATGPT_FILE_LIBRARY_OPERATION_PERMANENT_DELETE,
    ...(JSON.stringify(v).length <= 2e3 ? v : {}),
    selectedCount: i(g.length),
    provider: y.size === 1 ? y.values().next().value : void 0,
    libraryOrigin: u
      ? m.CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN
      : p,
  });
}
function _() {
  return (_ = e(() => {
    (n(), h(), r(), u(), p(), c());
  }))();
}
export { g as n, _ as t };
//# sourceMappingURL=library-delete-analytics-a140048572e2.js.map
