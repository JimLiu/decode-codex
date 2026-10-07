import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { nYt as t, tYt as n } from "./app-initial-69cd8dbddec5.js";
function r(e, n) {
  if (!e) return null;
  let r = i(e),
    a = t(e)[0];
  return a &&
    (a.additions > 0 || a.deletions > 0 || (r.added === 0 && r.deleted === 0))
    ? {
        added: a.additions,
        deleted: a.deletions,
        openLocation: {
          path: n,
          line: a.firstAdditionLine ?? a.firstDeletionLine ?? 1,
        },
      }
    : r.added === 0 && r.deleted === 0
      ? null
      : { ...r, openLocation: { path: n, line: 1 } };
}
function i(e) {
  let t = 0,
    n = 0;
  for (let r of e.split(/\r?\n/))
    r.startsWith(`+++`) ||
      r.startsWith(`---`) ||
      (r.startsWith(`+`) ? (t += 1) : r.startsWith(`-`) && (n += 1));
  return { added: t, deleted: n };
}
function a() {
  return (a = e(() => {
    n();
  }))();
}
export { a as n, r as t };
//# sourceMappingURL=patch-diff-stats-54921ab828f8.js.map
