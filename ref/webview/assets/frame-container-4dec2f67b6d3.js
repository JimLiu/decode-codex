import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Zb as t } from "./app-shared-122c56612a72.js";
function n(e) {
  return () => {
    if (typeof e.moveBefore == `function`)
      for (let n of e.querySelectorAll(`:scope > [data-mcp-app-frame]`))
        ((n.style.display = `none`), t().moveBefore(n, null));
  };
}
function r() {
  return (r = e(() => {}))();
}
export { n, r as t };
//# sourceMappingURL=frame-container-4dec2f67b6d3.js.map
