import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as t, Ucn as n, eln as r } from "./app-shared-122c56612a72.js";
var i, a, o;
function s() {
  return (s = e(() => {
    (n(),
      (i = r()),
      (a = ({ className: e, onClick: n, ...r }) => {
        let a = n
          ? () => {
              let e = n;
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(e);
              });
            }
          : void 0;
        return (0, i.jsx)(`button`, {
          ...r,
          type: `button`,
          className: t(
            `interactive-button interactive-button-secondary interactive-outline-secondary flex min-h-9 w-full min-w-0 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-center text-sm leading-5 font-medium whitespace-normal select-none transition-colors disabled:cursor-not-allowed`,
            e,
          ),
          onClick: a,
        });
      }),
      (o = ({ children: e, className: n, columns: r = 1, ...a }) =>
        (0, i.jsx)(`div`, {
          ...a,
          className: t(
            `grid gap-2`,
            r === 2
              ? `grid-cols-2 [&>*:last-child:nth-child(odd)]:col-span-2`
              : `grid-cols-1`,
            n,
          ),
          children: e,
        })));
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=button-a9047f567576.js.map
