import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t = class extends Error {
      reason;
      constructor(e, t) {
        (super(`page_generation_${e}`, t),
          (this.reason = e),
          (this.name = `PageGenerationError`));
      }
    }),
      (n = class extends Error {
        constructor() {
          (super(`page_generation_task_uncertain`),
            (this.name = `PageGenerationTaskUncertainError`));
        }
      }));
  }))();
}
export { n, r, t };
//# sourceMappingURL=error-21e6fb16598c.js.map
