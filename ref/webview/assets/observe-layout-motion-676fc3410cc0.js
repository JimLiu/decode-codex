import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { iin as t, oin as n, rin as r } from "./app-shared-122c56612a72.js";
function i({ update: e, motionValues: n }) {
  let i = () => {
      t.postRender(e);
    },
    a = n.map((e) => e?.on(`change`, i));
  return {
    scheduleUpdate: i,
    disconnect() {
      for (let e of a) e?.();
      r(e);
    },
  };
}
function a() {
  return (a = e(() => {
    n();
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=observe-layout-motion-676fc3410cc0.js.map
