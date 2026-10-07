import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  JAn as t,
  UKt as n,
  YAn as r,
  lqt as i,
  uqt as a,
} from "./app-initial-69cd8dbddec5.js";
function o(e) {
  let t = e === `newThread` ? `newTask` : e;
  return c.find((e) => e.id === t) ?? null;
}
function s(e) {
  let t = /^recentThread([1-6])$/.exec(e);
  return t == null ? null : Number(t[1]) - 1;
}
var c;
function l() {
  return (l = e(() => {
    (n(),
      r(),
      (c = a.filter(
        (e) =>
          (e.kind === `webview` && i(e, `electron`)) ||
          (e.kind === `electron-only` && t(e.id)),
      )));
  }))();
}
export { l as i, o as n, s as r, c as t };
//# sourceMappingURL=codex-micro-commands-e7898d69f05d.js.map
