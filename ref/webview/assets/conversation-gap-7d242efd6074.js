import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(2),
    { variant: n } = e,
    r =
      (n === void 0 ? `item` : n) === `grouped`
        ? `var(--conversation-grouped-item-gap, 4px)`
        : `var(--conversation-item-gap, 16px)`,
    o;
  return (
    t[0] === r
      ? (o = t[1])
      : ((o = (0, a.jsx)(`div`, {
          "aria-hidden": !0,
          className: `w-full group-data-[spacing=grouped]/agent-activity:shrink-0`,
          style: { height: r },
        })),
        (t[0] = r),
        (t[1] = o)),
    o
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=conversation-gap-7d242efd6074.js.map
