import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { vtt as t, ytt as n } from "./app-initial-69cd8dbddec5.js";
function r(e, n = `dashboard`) {
  return `${t}/${encodeURIComponent(e)}/${n}`;
}
function i(e) {
  if (e === `chats` || e === `insights` || e === `products`) return e;
  for (let t of a) if (e === `edit/${t}`) return `edit/${t}`;
  return `dashboard`;
}
var a;
function o() {
  return (o = e(() => {
    (n(),
      (a = [
        `hours`,
        `contact`,
        `location`,
        `about`,
        `photos`,
        `delivery`,
        `returns`,
      ]));
  }))();
}
export { o as i, r as n, a as r, i as t };
//# sourceMappingURL=routing-13b3c62940f3.js.map
