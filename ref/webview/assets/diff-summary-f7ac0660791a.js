import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  let t = 0,
    n = 0;
  for (let r of e) ((t += r.additions), (n += r.deletions));
  return {
    fileCount: e.length,
    linesAdded: t,
    linesDeleted: n,
    hasChanges: t > 0 || n > 0,
  };
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=diff-summary-f7ac0660791a.js.map
