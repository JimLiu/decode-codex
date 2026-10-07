import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { d as t, m as n } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as r, r as i } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { f as a, j as o, x as s } from "./chunk-WYO6CB5R-403bc397be3c.js";
async function c(e, t) {
  let i = e.getElementsByTagName(`img`);
  if (!i || i.length === 0) return;
  let o = t.replace(/<img[^>]*>/g, ``).trim() === ``;
  await Promise.all(
    [...i].map(
      (e) =>
        new Promise((t) => {
          function i() {
            if (
              ((e.style.display = `flex`),
              (e.style.flexDirection = `column`),
              o)
            ) {
              let t = s().fontSize
                  ? s().fontSize
                  : window.getComputedStyle(document.body).fontSize,
                [r = a.fontSize] = n(t),
                i = r * 5 + `px`;
              ((e.style.minWidth = i), (e.style.maxWidth = i));
            } else e.style.width = `100%`;
            t(e);
          }
          (r(i, `setupImage`),
            setTimeout(() => {
              e.complete && i();
            }),
            e.addEventListener(`error`, i),
            e.addEventListener(`load`, i));
        }),
    ),
  );
}
var l;
function u() {
  return (u = e(() => {
    (t(),
      o(),
      i(),
      (l = r(({ flowchart: e }) => {
        let t = e?.subGraphTitleMargin?.top ?? 0,
          n = e?.subGraphTitleMargin?.bottom ?? 0;
        return {
          subGraphTitleTopMargin: t,
          subGraphTitleBottomMargin: n,
          subGraphTitleTotalMargin: t + n,
        };
      }, `getSubGraphTitleMargins`)),
      r(c, `configureLabelImages`));
  }))();
}
export { l as n, u as r, c as t };
//# sourceMappingURL=chunk-OGEWGWER-f5d2871a29ec.js.map
