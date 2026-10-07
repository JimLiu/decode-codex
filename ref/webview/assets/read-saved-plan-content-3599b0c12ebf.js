import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n } from "./text-file-storage-a92c8291d09d.js";
async function r({ hostId: e, path: t, save: r }) {
  if (r != null && !(await r())) throw Error(`Could not save the edited plan`);
  return (await n({ filePath: t, hostId: e })).content;
}
function i() {
  return (i = e(() => {
    t();
  }))();
}
export { r as n, i as t };
//# sourceMappingURL=read-saved-plan-content-3599b0c12ebf.js.map
